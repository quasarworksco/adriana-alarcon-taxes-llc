/* Adriana Alarcon Taxes LLC. Sin GSAP o con "reducir movimiento" todo queda visible y quieto. */
(() => {
  window.__ok = true;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement, L = root.lang;
  const mov = root.classList.contains("mov") && window.gsap && window.ScrollTrigger;
  if (!mov) root.classList.remove("mov", "cine");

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

  const indice = $(".indice"), tope = $(".nav").offsetHeight + (indice ? indice.offsetHeight : 20);

  /* Scroll suave */
  let lenis = null;
  if (mov) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .12, anchors: { offset: -tope } });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((s) => lenis.raf(s * 1000)); gsap.ticker.lagSmoothing(0);
    }
  }

  /* Navegación y botón flotante */
  const nav = $(".nav"), flota = $(".flota"), burger = $(".burger"), menu = $("#menu"), rapida = $(".rapida"), hero = $(".hero"), fin = $(".cierre") || $(".pie");
  const alBajar = () => { nav.classList.toggle("baja", scrollY > 8); const v = (hero ? hero.getBoundingClientRect().bottom < innerHeight * .8 : scrollY > innerHeight * .6) && !(fin && fin.getBoundingClientRect().top < innerHeight * .75); flota.classList.toggle("ver", scrollY > innerHeight * .6); rapida.classList.toggle("ver", v); };
  addEventListener("scroll", alBajar, { passive: true }); alBajar();
  const abrir = (si) => {
    root.classList.toggle("abierto", si);
    burger.setAttribute("aria-expanded", si); burger.setAttribute("aria-label", si ? burger.dataset.cerrar : burger.dataset.abrir);
    $$("main,footer,.flota,.rapida").forEach((e) => (e.inert = si));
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

  /* LLC, S-Corp o C-Corp: pestañas en el celular */
  const pest = $(".pest");
  if (pest) {
    const mq = matchMedia("(max-width:900px)"), bs = $$("button", pest), tb = $(".comp table");
    const poner = () => (pest.hidden = !mq.matches); poner(); mq.addEventListener("change", poner);
    bs.forEach((b, i) => b.addEventListener("click", () => {
      if (tb.dataset.sel == i) return;
      bs.forEach((x, j) => x.setAttribute("aria-pressed", i === j)); pest.style.setProperty("--p", i); tb.dataset.sel = i;
      if (mov) gsap.fromTo($$("tbody tr", tb).map((r) => r.cells[i + 1]), { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: .32, ease: "power3.out", clearProps: "all", overwrite: true });
    }));
  }

  /* Galería: avance al deslizar */
  const fila = $(".quien__fila"), av = $(".quien__av i");
  const avance = (p) => (av.style.transform = `scaleX(${.2 + .8 * p})`);
  if (fila) fila.addEventListener("scroll", () => avance(fila.scrollLeft / Math.max(1, fila.scrollWidth - fila.clientWidth)), { passive: true });

  /* Índice de servicios: marca dónde estás */
  if (indice) {
    const ls = $$("a", indice), io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      ls.forEach((a) => { const si = a.hash === "#" + e.target.id; a.classList.toggle("on", si); if (si) { a.setAttribute("aria-current", "true"); indice.scrollTo({ left: a.offsetLeft - 20, behavior: mov ? "smooth" : "auto" }); } else a.removeAttribute("aria-current"); });
    }), { rootMargin: "-40% 0px -55%" });
    $$(".det").forEach((d) => io.observe(d));
  }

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
  /* Entrega en celular: abre el menú del teléfono (galería, WhatsApp...). Sin esa función, el enlace descarga la imagen */
  if (matchMedia("(hover:none) and (pointer:coarse)").matches && navigator.canShare?.({ files: [new File([""], "a.png", { type: "image/png" })] })) $$("[data-img]").forEach((a) => {
    const s = $("span", a), antes = s.textContent; let pide, foto, ocupado;
    const traer = () => (pide ??= fetch(a.href).then((r) => { if (!r.ok) throw Error(r.status); return r.blob(); }).then((b) => (foto = new File([b], a.href.split("/").pop().split("?")[0], { type: "image/png" }))).catch((e) => { pide = null; throw e; }));
    a.addEventListener("touchstart", () => traer().catch(() => {}), { passive: true });
    a.addEventListener("click", async (e) => {
      e.preventDefault(); if (ocupado) return; ocupado = true;
      try {
        if (!foto) { s.textContent = a.dataset.espera; await traer(); }
        await navigator.share({ files: [foto] }); s.textContent = antes;
      } catch (x) {
        s.textContent = x.name === "NotAllowedError" ? a.dataset.otra : antes;
        if (x.name !== "NotAllowedError" && x.name !== "AbortError") location.href = a.href;
      } finally { ocupado = false; }
    });
  });
  if (location.protocol === "https:") $("[data-https]")?.removeAttribute("hidden");

  if (!mov) return;

  /* Portada: las barras crecen y Austin aparece dentro */
  const sale = "expo.out", h = gsap.timeline({ defaults: { ease: sale } });
  gsap.set(".ln>span", { y: 0, yPercent: 112 });
  if ($(".hero")) {
    h.to(".hero", { "--g": 1, duration: 1.3 }, .05)
     .to(".ln>span", { yPercent: 0, duration: 1, stagger: .07 }, .1)
     .fromTo(".punto", { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: .6 }, .6);
    const o = { v: total + Math.min(40, total + 10) };
    h.to(o, { v: total, duration: 1.1, ease: "power3.out", onUpdate: () => (dias.textContent = Math.round(o.v)) }, .6);
  }
  h.fromTo("[data-h]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, stagger: .07 }, .35);

  /* Títulos por palabra */
  const partir = (el) => {
    const w = el.textContent.trim().split(/\s+/);
    el.innerHTML = w.map((x) => `<span class="pal"><span>${x}</span></span>`).join(" ");
    return $$(".pal>span", el);
  };

  /* Portada: al bajar, las barras se abren hasta llenar la pantalla con Austin */
  if ($(".hero") && root.classList.contains("cine")) {
    const ps = partir($(".hero__frase"));
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".hero", start: () => `top ${nav.offsetHeight}`, end: "bottom bottom", scrub: .3, invalidateOnRefresh: true } })
      .to(".hero__txt", { yPercent: -14, duration: .3 }, 0)
      .fromTo(".hero__txt", { opacity: 1, visibility: "visible" }, { opacity: 0, visibility: "hidden", duration: .22, immediateRender: false }, .02)
      .to(".hero", { "--e": 1, duration: .55, ease: "power1.inOut" }, 0)
      .to(".velo", { opacity: .6, duration: .2 }, .46)
      .set(".hero__frase", { visibility: "visible" }, .52)
      .fromTo(ps, { yPercent: 115 }, { yPercent: 0, duration: .16, stagger: .018, ease: "power2.out" }, .52)
      .to({}, { duration: .12 });
  }
  $$(".cab h2,.trato h2,.fechas h2,.cierre h2,.det h2,.razones h2,.pasos h2,.faq h2,.comp h2:not(.cab h2)").forEach((el) => {
    const ps = partir(el);
    gsap.fromTo(ps, { yPercent: 115 }, { yPercent: 0, duration: .8, ease: "power4.out", stagger: { amount: Math.min(.28, ps.length * .035) }, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  /* Por qué elegirnos: las barras suben y la foto se acomoda dentro */
  $$(".por__v").forEach((v, i) => {
    const fila4 = innerWidth > 1120;
    gsap.fromTo($("i", v), { yPercent: 101 }, { yPercent: 0, duration: 1.1, ease: "power4.out", delay: fila4 ? i * .09 : 0, scrollTrigger: { trigger: fila4 ? ".por__barras" : v, start: fila4 ? "top 68%" : "top 84%", once: true } });
    gsap.fromTo($("img", v), { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: v, start: "top bottom", end: "bottom top", scrub: true } });
  });

  const mm = gsap.matchMedia();
  /* Celular: las tarjetas de servicio se apilan; la de abajo se aleja */
  mm.add("(max-width:900px) and (min-height:560px)", () => {
    const li = $$(".serv__lista li");
    li.forEach((l, i) => {
      gsap.fromTo($("img", l), { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: l.parentElement, start: () => `top+=${i * l.offsetHeight} bottom`, end: () => `top+=${i * l.offsetHeight} top+=${nav.offsetHeight}`, scrub: true } });
      if (li[i + 1]) gsap.to($("a", l), { scale: .93, opacity: .45, ease: "none", scrollTrigger: { trigger: l.parentElement, start: () => `top+=${i * l.offsetHeight} top+=${nav.offsetHeight}`, end: () => `+=${l.offsetHeight}`, scrub: true } });
    });
  });
  mm.add("(min-width:901px)", () => {
    /* La foto de servicios también cambia al bajar */
    filas.forEach((a, i) => ScrollTrigger.create({ trigger: a, start: "top 52%", end: "bottom 52%", onToggle: (s) => s.isActive && a.dispatchEvent(new Event("focus")) }));
    const q = $(".quien");
    if (!q || innerHeight < 620) return;
    q.classList.add("quien--fija"); fila.scrollLeft = 0;
    const dx = () => Math.max(0, fila.scrollWidth - innerWidth);
    gsap.to(fila, { x: () => -dx(), ease: "none", scrollTrigger: { trigger: q, pin: true, start: "top top", end: () => `+=${dx() * 1.1}`, scrub: .4, invalidateOnRefresh: true, onUpdate: (s) => avance(s.progress) } });
    return () => q.classList.remove("quien--fija");
  });

  /* Fotos: cortina con la inclinación del logo, y parallax */
  const dets = $$(".det"), espejo = (f) => f.matches(".corte--izq") || (f.matches(".det__foto") && dets.indexOf(f.parentElement) % 2 === 1);
  $$("[data-corte]").forEach((f) => {
    if (getComputedStyle(f).clipPath === "none") { gsap.from(f, { clipPath: "inset(100% 0 0 0)", duration: 1.1, ease: "power4.out", clearProps: "clipPath", scrollTrigger: { trigger: f.parentElement, start: "top 70%", once: true } }); return; }
    const im = $("img", f);
    /* puntos en px al inicio y al final: el borde siempre conserva la inclinación */
    const w = f.offsetWidth, a = f.offsetHeight, c = Math.min(w, a * .374), P = (x) => `polygon(${x.map(([p, q]) => `${p}px ${q}px`).join(",")})`;
    const doble = f.matches(".corte-doble"), izq = espejo(f);
    const de = izq ? [[w - c, 0], [w, 0], [w, a], [w, a]] : [[0, 0], [0, 0], [c, a], [doble ? c : 0, a]];
    const ha = izq ? [[0, 0], [w, 0], [w, a], [c, a]] : [[0, 0], [w - c, 0], [w, a], [doble ? c : 0, a]];
    gsap.fromTo(f, { clipPath: P(de) }, { clipPath: P(ha), duration: 1.1, ease: "power4.out", clearProps: "clipPath", scrollTrigger: { trigger: f, start: "top 82%", once: true } });
    im.decode?.().catch(() => {});
  });
  $$("[data-par]").forEach((im) => gsap.fromTo(im, { yPercent: -13.8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

  addEventListener("load", () => {
    ScrollTrigger.refresh();
    const d = location.hash && document.getElementById(location.hash.slice(1));
    if (d && lenis) lenis.scrollTo(d, { offset: -tope, immediate: true });
  });
})();
