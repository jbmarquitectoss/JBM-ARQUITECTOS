// JBM ARQUITECTOS — interacción del sitio (sin dependencias)
(function(){
  "use strict";
  const doc=document.documentElement;
  const body=document.body;
  doc.classList.add("js");

  /* Encabezado y barra móvil al desplazarse */
  const header=document.querySelector("[data-header]");
  const mobileBar=document.querySelector(".mobile-bar");
  const onScroll=()=>{
    const y=window.scrollY;
    header?.classList.toggle("scrolled",y>30);
    mobileBar?.classList.toggle("show",y>window.innerHeight*.5);
  };
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();

  /* Menú móvil */
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.getElementById("main-menu");
  const setMenu=open=>{
    body.classList.toggle("menu-open",open);
    body.classList.toggle("no-scroll",open);
    header?.classList.toggle("menu-open",open);
    toggle?.setAttribute("aria-expanded",String(open));
    if(toggle)toggle.querySelector(".sr-only").textContent=open?"Cerrar menú":"Abrir menú";
  };
  toggle?.addEventListener("click",()=>setMenu(!body.classList.contains("menu-open")));
  nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&body.classList.contains("menu-open")){setMenu(false);toggle?.focus();}});
  window.matchMedia("(min-width:861px)").addEventListener?.("change",e=>{if(e.matches)setMenu(false)});

  /* Aparición discreta de elementos */
  const reveals=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("visible");io.unobserve(entry.target);}
    }),{threshold:.1,rootMargin:"0px 0px -40px"});
    reveals.forEach(el=>io.observe(el));
  }else{
    reveals.forEach(el=>el.classList.add("visible"));
  }

  /* Año actual */
  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());

  /* Visor de galería */
  const triggers=[...document.querySelectorAll(".zoom")];
  const lightbox=document.querySelector(".lightbox");
  if(triggers.length&&lightbox){
    const img=lightbox.querySelector("img");
    const caption=lightbox.querySelector("figcaption");
    let current=0,lastFocus=null,startX=0;
    const show=i=>{
      current=(i+triggers.length)%triggers.length;
      const t=triggers[current];
      img.src=t.dataset.image||t.querySelector("img").src;
      img.alt=t.querySelector("img")?.alt||"";
      caption.textContent=t.dataset.caption||"";
    };
    const open=i=>{
      lastFocus=document.activeElement;show(i);
      lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");
      body.classList.add("no-scroll");lightbox.querySelector(".lb-close").focus();
    };
    const close=()=>{
      lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");
      body.classList.remove("no-scroll");lastFocus?.focus();
    };
    triggers.forEach((t,i)=>t.addEventListener("click",()=>open(i)));
    lightbox.querySelector(".lb-close").addEventListener("click",close);
    lightbox.querySelector(".lb-prev").addEventListener("click",()=>show(current-1));
    lightbox.querySelector(".lb-next").addEventListener("click",()=>show(current+1));
    lightbox.addEventListener("click",e=>{if(e.target===lightbox||e.target.tagName==="FIGURE")close();});
    document.addEventListener("keydown",e=>{
      if(!lightbox.classList.contains("open"))return;
      if(e.key==="Escape")close();
      if(e.key==="ArrowLeft")show(current-1);
      if(e.key==="ArrowRight")show(current+1);
    });
    lightbox.addEventListener("touchstart",e=>{startX=e.changedTouches[0].clientX},{passive:true});
    lightbox.addEventListener("touchend",e=>{
      const d=e.changedTouches[0].clientX-startX;
      if(Math.abs(d)>50)show(current+(d<0?1:-1));
    },{passive:true});
  }

  /* Formulario de contacto → WhatsApp */
  const form=document.getElementById("contact-form");
  const status=document.getElementById("form-status");
  form?.addEventListener("submit",event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const v=name=>(data.get(name)||"").toString().trim();
    const lines=[
      "Hola JBM ARQUITECTOS, quiero solicitar información para un proyecto.",
      "",
      `Nombre: ${v("nombre")}`,
      `Teléfono: ${v("telefono")}`,
      `Correo: ${v("correo")}`,
      `Ciudad: ${v("ciudad")||"No indicada"}`,
      `Tipo de proyecto: ${v("tipo")||"No indicado"}`,
      `Etapa actual: ${v("etapa")||"No indicada"}`,
      "",
      "Mensaje:",
      v("mensaje")
    ];
    const url=`https://wa.me/524423218552?text=${encodeURIComponent(lines.join("\n"))}`;
    if(status)status.textContent="Abriendo WhatsApp con tu solicitud…";
    const win=window.open(url,"_blank");
    if(win)win.opener=null;
    else window.location.href=url; // Safari en iPhone puede bloquear la ventana nueva
  });
})();
