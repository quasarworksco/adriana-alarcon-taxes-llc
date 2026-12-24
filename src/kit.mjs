// Genera el kit de marca de /entrega (PDF con sangrado, PNG y vistas previas), el QR y las capturas del sitio.
// Necesita: playwright, qrcode, pdf-lib y ImageMagick.   NODE_PATH=<node_modules> node src/kit.mjs
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const req = createRequire(import.meta.url);
import { coleccion, cssColeccion } from "./flyers.mjs";
const { chromium } = req("playwright"), QR = req("qrcode"), { PDFDocument } = req("pdf-lib");
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), out = (f) => join(root, "assets/entrega", f);
const WEB = "adrianaalarcon.dgp-link.com", TEL = "(346) 873-9722", MAIL = "adrianalarcontaxes@gmail.com";

const op = { errorCorrectionLevel: "M", margin: 0, color: { dark: "#001f4b", light: "#ffffff" } };
writeFileSync(out("qr.svg"), await QR.toString("https://" + WEB, { ...op, type: "svg" }));
await QR.toFile(out("qr-adriana-alarcon-taxes.png"), "https://" + WEB, { ...op, margin: 4, width: 1200 });

const ventana = `<div class="ventana"><div class="barra barra--1"><img src="/assets/img/austin-1800.webp"></div><div class="barra barra--2"><img src="/assets/img/austin-1800.webp"></div></div>`;
const qr = `<div class="qr"><img src="/assets/entrega/qr.svg"></div>`;
const piezas = (L) => {
  const t = (a, b) => (L === "es" ? a : b);
  const serv = t(["Impuestos personales", "Impuestos corporativos", "Número ITIN", "LLC, S-Corp y C-Corp", "Asesoría y convenios con el IRS", "Planificación fiscal estratégica"], ["Personal taxes", "Business taxes", "ITIN number", "LLC, S-Corp and C-Corp", "IRS guidance and payment agreements", "Strategic tax planning"]);
  const pie = (txt) => `<footer><div><b>${txt}</b><strong>${TEL}</strong><span>${MAIL}</span><span>${WEB}</span></div>${qr}</footer>`;
  return {
    [t("tarjeta-frente", "card-front")]: [3.5, 2, `<div class="t1">${ventana}<img class="logo-i" src="/assets/logo/logo.svg"></div>`],
    [t("tarjeta-reverso", "card-back")]: [3.5, 2, `<div class="t2"><div class="tt"><h1>Adriana Alarcon Taxes LLC</h1><p>${t("Impuestos personales y corporativos en Austin, Texas", "Personal and business taxes in Austin, Texas")}</p></div><div class="td"><strong>${TEL}</strong><span>${MAIL}</span><span>${WEB}</span></div>${qr}</div>`],
    [t("flyer-1-servicios", "flyer-1-services")]: [8.5, 11, `<div class="f1">${ventana}<img class="logo-i" src="/assets/logo/logo.svg"><h1>${t("Impuestos claros<br>para tu familia<br>y tu negocio", "Clear taxes<br>for your family<br>and your business")}</h1><ul>${serv.map((s) => `<li>${s}</li>`).join("")}</ul>${pie(t("Escríbenos por WhatsApp o llama", "Message us on WhatsApp or call"))}</div>`],
    [t("flyer-2-convenios-irs", "flyer-2-irs-agreements")]: [8.5, 11, `<div class="f2"><div class="foto"><img src="/assets/img/irs-1200.webp"></div><img class="logo-i" src="/assets/logo/logo.svg"><h1>${t("¿Te llegó una carta del IRS?", "Got a letter from the IRS?")}</h1><p>${t("La leemos contigo, revisamos el monto y buscamos un convenio de pago que puedas cumplir.", "We read it with you, check the amount and look for a payment agreement you can keep.")}</p><p class="s">${t("Atención personalizada. Confidencialidad garantizada.", "Personal service. Confidentiality guaranteed.")}</p>${pie(t("Escríbenos hoy por WhatsApp", "Message us on WhatsApp today"))}</div>`],
    [t("flyer-3-contacto", "flyer-3-contact")]: [8.5, 11, `<div class="f3"><div class="foto"><img src="/assets/img/lago-1800.webp"></div><div class="panel"></div><h1>${t("Hablemos de tus impuestos", "Let’s talk about your taxes")}</h1><div class="caja">${qr}<p>${t("Escanea para ver los servicios y escribirnos", "Scan to see our services and message us")}</p></div><div class="datos"><span>${t("WhatsApp y llamadas", "WhatsApp and calls")}</span><strong>${TEL}</strong><span>${t("Correo", "Email")}</span><b>${MAIL}</b><span>${t("Sitio web", "Website")}</span><b>${WEB}</b><span>${t("Atendemos en", "Serving")}</span><b>Austin, Texas</b></div><img class="logo-i" src="/assets/logo/logo-blanco.svg"></div>`],
    ...coleccion(t, { TEL, WEB, qr }),
  };
};
// Medidas en pulgadas; cada pieza se dibuja con 0.125 in de sangrado por lado
const css = `*{-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{padding:0;background:#fff}body{overflow:hidden}
.pz{position:relative;overflow:hidden}.pz>div{position:absolute;inset:0}
h1{text-wrap:balance;line-height:1}.pz .ventana{height:auto;right:auto;bottom:auto}.logo-i{position:absolute}
.qr{background:#fff}.qr img{width:100%}.pz span,.pz strong,.pz b{display:block}
.t1 .ventana{width:2.55in;left:1.72in;top:-.08in}.t1 .logo-i{width:1.5in;left:.4in;top:.74in}
.t2{background:var(--marino);color:#fff}.t2 .tt{position:absolute;left:.375in;top:.4in;width:3in}.t2 h1{font-size:15.5pt}.t2 p{font-size:8pt;line-height:1.35;margin-top:.06in;color:var(--cielo)}
.t2 .td{position:absolute;left:.375in;bottom:.375in;font-size:7.6pt;line-height:1.5}.t2 strong{font:400 14pt/1.25 var(--t)}.t2 .qr{position:absolute;right:.375in;bottom:.375in;width:.92in;padding:.08in}
.ventana{position:absolute;aspect-ratio:1.06}.ventana .barra{position:absolute;inset:0}.ventana .barra img{transform:none;width:100%;height:100%;object-fit:cover;object-position:78% 50%}.ventana .barra--1{clip-path:polygon(22.6% 0,58% 100%,31% 100%,8.4% 36%)}.ventana .barra--2{clip-path:polygon(54.6% 0,90% 100%,63% 100%,40.4% 36%)}
.f1 .ventana{width:7.26in;left:4.25in;top:1.9in}.f1 .logo-i,.f2 .logo-i{width:1.95in;left:.675in;top:.65in}.f1 h1{position:absolute;left:.675in;top:2.15in;font-size:43pt;white-space:nowrap}
.f1 ul{position:absolute;left:.675in;top:4.6in;width:3.05in}.f1 li{font-size:13.5pt;font-weight:500;line-height:1.25;padding:.105in 0 .105in .22in;border-top:1px solid var(--linea);position:relative}.f1 li:before{content:"";position:absolute;left:.03in;top:.15in;width:.05in;height:.15in;background:var(--azul);transform:skewX(20.5deg)}
.pz footer{position:absolute;left:0;right:0;bottom:0;height:2.5in;background:var(--azul);color:#fff;padding:.42in .675in 0;display:flex;justify-content:space-between}.pz footer b{font-weight:600;font-size:13pt}.pz footer strong{font:400 35pt/1.15 var(--t);margin:.02in 0 .06in}.pz footer span{font-size:12pt;line-height:1.45}.pz footer .qr{width:1.5in;height:1.5in;padding:.12in}
.f2 .foto{position:absolute;right:0;top:0;width:6.1in;height:4.9in;clip-path:polygon(0 0,100% 0,100% 100%,1.833in 100%)}.foto img{width:100%;height:100%;object-fit:cover}.f2 h1{position:absolute;left:.675in;top:5.2in;width:7.2in;font-size:52pt}.f2 p{position:absolute;left:.675in;top:6.95in;width:6.3in;font-size:17pt;line-height:1.42;color:var(--pizarra)}.f2 .s{top:8.05in;font-size:13pt;font-weight:600;color:var(--azul)}
.f3{background:var(--marino);color:#fff}.f3 .foto{position:absolute;inset:0 0 auto;height:5.3in}.f3 .foto img{object-position:50% 35%}.f3 .panel{position:absolute;left:0;top:3.35in;bottom:0;width:100%;background:var(--azul);clip-path:polygon(0 0,5.75in 0,100% calc(3in*2.674),100% 100%,0 100%)}
.f3 h1{position:absolute;left:.675in;top:3.85in;width:4.7in;font-size:44pt}.f3 .caja{position:absolute;left:.675in;top:5.75in;width:3in}.f3 .qr{padding:.2in}.f3 .caja p{margin-top:.14in;font-size:12pt;line-height:1.35}.f3 .datos{position:absolute;left:4.1in;top:6.3in;width:4in;font-size:10.5pt;color:#dfe5ff}.f3 .datos b,.f3 .datos strong{color:#fff;font:600 13pt/1.3 Hanken;margin:.01in 0 .13in}.f3 .datos strong{font:400 27pt/1.1 var(--t)}.f3 .logo-i{width:1.75in;left:.675in;bottom:.5in}`;

// SOLO=texto genera solo las piezas cuyo nombre lo contiene (y no repite las capturas del sitio)
const SOLO = process.env.SOLO;
const html = (w, h, c) => `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/assets/css/estilos.css"><style>@page{size:${w + .25}in ${h + .25}in;margin:0}${css}${cssColeccion}.pz{width:${w + .25}in;height:${h + .25}in}</style><div class="pz">${c}</div>`;
const todas = Object.fromEntries(["es", "en"].flatMap((L) => Object.entries(piezas(L))).filter(([n]) => !SOLO || new RegExp(SOLO).test(n)));
const tipo = { ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".js": "text/javascript", ".html": "text/html", ".woff2": "font/woff2" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (u.startsWith("/pz/")) { r.setHeader("content-type", "text/html"); return r.end(html(...todas[u.slice(4)])); }
  const f = join(root, u.endsWith("/") ? u + "index.html" : u);
  if (!existsSync(f)) { r.statusCode = 404; return r.end(); }
  r.setHeader("content-type", tipo[extname(f)] || "application/octet-stream"); r.end(readFileSync(f));
}).listen(0);
const B = `http://localhost:${srv.address().port}`, b = await chromium.launch();
const webp = (de, a, w) => { execFileSync("convert", [de, "-resize", String(w), "-quality", "84", out(a)]); };
await Promise.all(Object.entries(todas).map(async ([n, [w, h]]) => {
  const card = w < 5, p = await b.newPage({ viewport: { width: Math.ceil((w + .25) * 96), height: Math.ceil((h + .25) * 96) }, deviceScaleFactor: card ? 4 : 2 });
  await p.goto(`${B}/pz/${n}`, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready);
  const png = out(`${n}.png`);
  await p.screenshot({ path: png, clip: { x: 12, y: 12, width: w * 96, height: h * 96 } });
  const doc = await PDFDocument.load(await p.pdf({ preferCSSPageSize: true, printBackground: true }));
  const pg = doc.getPages(); if (pg.length !== 1) throw Error(`${n}: ${pg.length} páginas`);
  pg[0].setTrimBox(9, 9, w * 72, h * 72); pg[0].setBleedBox(0, 0, (w + .25) * 72, (h + .25) * 72);
  doc.setTitle(`Adriana Alarcon Taxes LLC: ${n}`); writeFileSync(out(`${n}.pdf`), await doc.save());
  webp(png, `${n}.webp`, card ? 900 : 760); await p.close();
}));
if (!SOLO) for (const [L, r] of [["es", "/"], ["en", "/en/"]]) for (const [n, w, h, s] of [["pc", 1440, 900, 1300], ["cel", 390, 844, 480]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await p.goto(B + r, { waitUntil: "networkidle" }); const f = out(`tmp-${n}-${L}.png`); await p.screenshot({ path: f }); webp(f, `sitio-${n}-${L}.webp`, s); rmSync(f); await p.close();
}
await b.close(); srv.close(); console.log("Kit listo:", Object.keys(todas).length, "piezas");
