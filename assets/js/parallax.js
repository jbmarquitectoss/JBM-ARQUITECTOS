// JBM ARQUITECTOS — parallax y expansión de imágenes con GSAP + ScrollTrigger.
// Mejora progresiva: si GSAP no carga, el sitio funciona igual sin el efecto.
(function(){
  "use strict";
  if(!window.gsap||!window.ScrollTrigger)return;
  const {gsap,ScrollTrigger}=window;
  gsap.registerPlugin(ScrollTrigger);
  // En iPhone la barra de direcciones cambia la altura al desplazarse: no recalcular por eso.
  ScrollTrigger.config({ignoreMobileResize:true});

  const mm=gsap.matchMedia();

  mm.add({
    motion:"(prefers-reduced-motion: no-preference)",
    desktop:"(min-width: 861px)"
  },ctx=>{
    if(!ctx.conditions.motion)return;
    const desktop=ctx.conditions.desktop;
    document.documentElement.classList.add("gsap-on");

    /* 1. Imagen principal: se abre al cargar y se desplaza más lento que la página */
    const hero=document.querySelector(".hero-media");
    if(hero){
      const img=hero.querySelector("img");
      gsap.fromTo(hero,{clipPath:desktop?"inset(8% 0% 8% 14%)":"inset(6% 6% 6% 6%)"},
        {clipPath:"inset(0% 0% 0% 0%)",duration:1.6,ease:"expo.out",delay:.15});
      gsap.fromTo(img,{scale:1.25},{scale:1.08,duration:2,ease:"expo.out",delay:.15});
      gsap.to(img,{yPercent:12,ease:"none",
        scrollTrigger:{trigger:hero,start:"top top",end:"bottom top",scrub:true}});
    }

    /* 2. Imágenes del sitio: se expanden al entrar y hacen parallax mientras cruzan la pantalla */
    const frames=document.querySelectorAll(
      ".project-media, .studio-media, .quote-grid figure, .gallery .zoom, .process-grid .zoom"
    );
    frames.forEach(frame=>{
      const img=frame.querySelector("img");
      if(!img)return;
      const small=frame.closest(".process-grid");
      // Expansión: el marco pasa de recortado a completo.
      gsap.fromTo(frame,
        {clipPath:small?"inset(6% 6% 6% 6%)":desktop?"inset(14% 10% 14% 10%)":"inset(8% 6% 8% 6%)"},
        {clipPath:"inset(0% 0% 0% 0%)",ease:"none",
          scrollTrigger:{trigger:frame,start:"top 98%",end:desktop?"top 30%":"top 45%",scrub:1}});
      // Parallax: la foto se mueve dentro del marco.
      const shift=small?4:desktop?7:5;
      const endScale=1+shift*.02+.03; // margen para que el desplazamiento nunca muestre bordes
      gsap.fromTo(img,
        {scale:endScale+.2,yPercent:-shift},
        {scale:endScale,yPercent:shift,ease:"none",
          scrollTrigger:{trigger:frame,start:"top bottom",end:"bottom top",scrub:true}});
    });

    /* 3. Títulos grandes: deriva vertical muy ligera para dar profundidad */
    if(desktop){
      document.querySelectorAll(".project-meta h3, .next-project strong").forEach(el=>{
        gsap.fromTo(el,{yPercent:30},{yPercent:-10,ease:"none",
          scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:true}});
      });
    }

    // Las imágenes cargadas en diferido cambian alturas: recalcular posiciones.
    let timer;
    const refresh=()=>{clearTimeout(timer);timer=setTimeout(()=>ScrollTrigger.refresh(),200);};
    document.querySelectorAll("img[loading='lazy']").forEach(i=>{if(!i.complete)i.addEventListener("load",refresh,{once:true})});

    return()=>document.documentElement.classList.remove("gsap-on");
  });
})();
