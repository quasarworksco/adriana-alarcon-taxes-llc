/* Adriana Alarcon Taxes LLC. Sin GSAP o con "reducir movimiento" todo queda visible y quieto. */
(() => {
  window.__ok = true;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement, L = root.lang;
  const mov = root.classList.contains("mov") && window.gsap && window.ScrollTrigger;
  if (!mov) root.classList.remove("mov");

  /* Fechas al día */
  const fmt = new Intl.DateTimeFormat(L === "es" ? "es-US" : "en-US", { day: "numeric", month: "long", timeZone: "UTC" });
  const lista = $("[data-fechas]"), dias = $("[data-dias]");
  let total = 0;
  if (lista && dias) {
    const T = JSON.parse($("#textos-fechas").textContent), F = window.Fechas.proximas(5);
    total = F[0].dias;
    dias.textContent = total;
    const x = $("[data-dias-txt]"); x.textContent = total === 1 ? x.dataset.s : x.dataset.p;
    $("[data-dias-fecha]").textContent = fmt.format(F[0].fecha);
    $$("li", lista).forEach((li, i) => {
      const f = F[i], t = $("time", li);
      t.textContent = fmt.format(f.fecha); t.dateTime = f.fecha.toISOString().slice(0, 10);
      $("strong", li).textContent = T[f.id][0]; $("span", li).textContent = T[f.id][1];
    });
  }

  /* Scroll suave */
  let lenis = null;
  if (mov) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .12, anchors: { offset: -($(".nav").offsetHeight + 20) } });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((s) => lenis.raf(s * 1000)); gsap.ticker.lagSmoothing(0);
    }
  }

  /* Navegación y botón flotante */
  const nav = $(".nav"), flota = $(".flota"), burger = $(".burger"), menu = $("#menu");
  const alBajar = () => { nav.classList.toggle("baja", scrollY > 8); flota.classList.toggle("ver", scrollY > innerHeight * .6); };
  addEventListener("scroll", alBajar, { passive: true }); alBajar();
  const abrir = (si) => {
    root.classList.toggle("abierto", si);
    burger.setAttribute("aria-expanded", si); burger.setAttribute("aria-label", si ? burger.dataset.cerrar : burger.dataset.abrir);
    $$("main,footer,.flota").forEach((e) => (e.inert = si));
    if (lenis) si ? lenis.stop() : lenis.start();
  };
  burger.addEventListener("click", () => abrir(!root.classList.contains("abierto")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("abierto")) { abrir(false); burger.focus(); } });
  matchMedia("(min-width:901px)").addEventListener("change", (e) => e.matches && abrir(false));
  menu.addEventListener("click", (e) => e.target.closest("a") && abrir(false));

  /* Servicios: la foto cambia con la fila */
  const fotos = $$(".serv__marco img"), filas = $$(".serv__lista a");
  filas.forEach((a, i) => ["pointerenter", "focus"].forEach((ev) => a.addEventListener(ev, () => {
    if (fotos[i].classList.contains("on")) return;
    [fotos, filas].forEach((g) => g.forEach((e, j) => e.classList.toggle("on", i === j)));
  })));

  /* Formulario: arma el mensaje y abre WhatsApp */
  const form = $(".form");
  if (form) {
    const n = form.nombre, err = $("#e-nombre");
    const revisar = () => { const mal = !n.value.trim(); n.setAttribute("aria-invalid", mal); err.hidden = !mal; return !mal; };
    n.addEventListener("input", () => err.hidden || revisar());
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!revisar()) return n.focus();
      const m = form.mensaje.value.trim();
      const txt = (L === "es" ? `Hola, Adriana. Soy ${n.value.trim()}. Necesito ayuda con: ${form.servicio.value}.` : `Hi Adriana, I'm ${n.value.trim()}. I need help with: ${form.servicio.value}.`) + (m ? `\n\n${m}` : "");
      window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
    });
  }

  /* Entrega: copiar enlace y candado (solo si de verdad se abrió con https) */
  $$("[data-copiar]").forEach((b) => {
    const s = $("span", b), antes = s.textContent; let t;
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(b.dataset.copiar); }
      catch { const i = document.createElement("textarea"); i.value = b.dataset.copiar; document.body.append(i); i.select(); document.execCommand("copy"); i.remove(); b.focus(); }
      s.textContent = b.dataset.ok; clearTimeout(t); t = setTimeout(() => (s.textContent = antes), 2200);
    });
  });
  if (location.protocol === "https:") $("[data-https]")?.removeAttribute("hidden");

  if (!mov) return;

  /* Portada: las barras crecen y Austin aparece dentro */
  const sale = "expo.out", h = gsap.timeline({ defaults: { ease: sale } });
  gsap.set(".ln>span", { y: 0, yPercent: 112 });
  if ($(".hero")) {
    h.to(".barra--1", { clipPath: "polygon(22.6% 0%,58% 100%,31% 100%,8.4% 36%,8.4% 36%)", duration: 1.3 }, .05)
     .to(".barra--2", { clipPath: "polygon(54.6% 0%,90% 100%,63% 100%,40.4% 36%,40.4% 36%)", duration: 1.3 }, .17)
     .from(".barra img", { scale: 1.12, duration: 1.7 }, .05)
     .to(".ln>span", { yPercent: 0, duration: 1, stagger: .07 }, .1)
     .fromTo(".punto", { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: .6 }, .6);
    const o = { v: total + Math.min(40, total + 10) };
    h.to(o, { v: total, duration: 1.1, ease: "power3.out", onUpdate: () => (dias.textContent = Math.round(o.v)) }, .6);
  }
  h.fromTo("[data-h]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, stagger: .07 }, .35);

  /* Por qué elegirnos: las barras suben con el scroll */
  $$(".por__barras i").forEach((b, i) => gsap.from(b, { scale: .12, ease: "none", scrollTrigger: { trigger: innerWidth > 560 ? ".por__barras" : b, start: innerWidth > 560 ? `top ${88 - i * 5}%` : "top 96%", end: innerWidth > 560 ? `top ${50 - i * 5}%` : "top 66%", scrub: .4 } }));

  /* Fotos: cortina con la inclinación del logo, y parallax */
  $$("[data-corte]").forEach((f) => {
    const im = $("img", f);
    gsap.from(f, { clipPath: getComputedStyle(f).clipPath.replace(/polygon\(.*/, () => { const c = f.offsetHeight * .374; return `polygon(0px 0px, 0px 0px, ${c}px 100%, 0px 100%)`; }), duration: 1.1, ease: "power4.out", clearProps: "clipPath", scrollTrigger: { trigger: f, start: "top 82%", once: true } });
    im.decode?.().catch(() => {});
  });
  $$("[data-par]").forEach((im) => gsap.fromTo(im, { yPercent: -13.8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

  addEventListener("load", () => {
    ScrollTrigger.refresh();
    const d = location.hash && document.getElementById(location.hash.slice(1));
    if (d && lenis) lenis.scrollTo(d, { offset: -(nav.offsetHeight + 20), immediate: true });
  });
})();
