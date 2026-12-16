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

    /* 1b. Del trazo a la obra: sección fija; el boceto se dibuja y da paso a la fotografía */
    const trace=document.querySelector(".trace");
    if(trace){
      const frame=trace.querySelector(".trace-frame");
      const photo=trace.querySelector(".trace-photo");
      const svg=trace.querySelector(".sketch-svg");
      const grid=trace.querySelector(".trace-grid");
      const steps=[...trace.querySelectorAll(".trace-steps li")];
      const draw=sel=>{
        const paths=[...svg.querySelectorAll(sel+" path")];
        paths.forEach(p=>{const l=Math.ceil(p.getTotalLength())+2;gsap.set(p,{strokeDasharray:l,strokeDashoffset:l});});
        return paths;
      };
      const guides=draw(".sk-guides"),main=draw(".sk-main"),hatch=draw(".sk-hatch"),notes=draw(".sk-notes");
      gsap.set(photo,{clipPath:"inset(100% 0% 0% 0%)",scale:1.06});
      gsap.set(svg,{color:"#141412",opacity:1});
      let current=-1;
      const setStep=i=>{
        if(i===current)return;current=i;
        steps.forEach((li,k)=>li.classList.toggle("is-active",k===i));
        frame.dataset.step=String(i+1);
      };
      setStep(0);
      const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{
        trigger:trace,start:"top top",end:desktop?"+=240%":"+=200%",
        pin:true,scrub:.8,anticipatePin:1,invalidateOnRefresh:true,
        onUpdate:self=>{const t=self.progress*tl.duration();setStep(t<2.6?0:t<3.7?1:2);}
      }});
      tl.to(guides,{strokeDashoffset:0,duration:1,stagger:.08},0)
        .to(main,{strokeDashoffset:0,duration:2.2,stagger:.05,ease:"power1.inOut"},.3)
        .to(hatch,{strokeDashoffset:0,duration:.5,stagger:.08},2.1)
        .to(notes,{strokeDashoffset:0,duration:.6},2.7)
        .to(grid,{opacity:1,duration:.6},2.7)
        .to(photo,{clipPath:"inset(0% 0% 0% 0%)",duration:1.6,ease:"power2.inOut"},3.7)
        .to(photo,{scale:1,duration:2.2},3.7)
        .to(grid,{opacity:0,duration:.6},3.9)
        .to(svg,{color:"#ffffff",duration:.8},3.9)
        .to(svg,{opacity:0,duration:.9},5)
        .to({},{duration:.4});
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

    return()=>{
      document.documentElement.classList.remove("gsap-on");
      document.querySelectorAll(".trace-steps li").forEach((li,k)=>li.classList.toggle("is-active",k===0));
      document.querySelector(".trace-frame")?.removeAttribute("data-step");
    };
  });
})();
