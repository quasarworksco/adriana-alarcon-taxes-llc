// Genera el sitio en español (raíz) e inglés (/en/).   node src/build.mjs
// Los textos van juntos: t("español", "english"). No edites los index.html a mano.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import "../assets/js/fechas.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://adrianaalarcon.dgp-link.com";
const C = { nombre: "Adriana Alarcon Taxes LLC", tel: "(346) 873-9722", telUrl: "+13468739722", wa: "13468739722", correo: "adrianalarcontaxes@gmail.com" };
const ver = (f) => `/${f}?v=${createHash("md5").update(readFileSync(join(root, f))).digest("hex").slice(0, 8)}`;
const svgLogo = readFileSync(join(root, "assets/logo/logo.svg"), "utf8");
const barras = svgLogo.match(/<path fill="#0b0b9a" d="([^"]+)"/)[1];
const letras = svgLogo.match(/scale\(\.25\)" d="([^"]+)"/)[1];
const marca = `<path class="m-b" d="${barras}"/><circle class="m-p" cx="46.5" cy="178.5" r="46"/>`;
const logoH = `<svg class="logo" viewBox="0 0 960 224" aria-hidden="true"><g>${marca}</g><path class="m-p" fill-rule="evenodd" transform="translate(250 80) scale(.3)" d="${letras}"/></svg>`;

const ic = {
  wa: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23s8.23 3.69 8.23 8.23-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.28Z"/></svg>`,
  tel: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5h4l1.6 4.6-2.3 1.7a13 13 0 0 0 5.9 5.9l1.7-2.3 4.6 1.6v4c0 .8-.7 1.5-1.5 1.5C10.700 20.500 3.500 13.300 3.500 5c0-.8.7-1.500 1.500-1.500Z"/></svg>`,
  fl: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg>`,
};

const FECHA = {
  q4: ["Cuarto pago estimado del año anterior", "Fourth estimated payment for the prior year", "Independientes y dueños de negocio", "Self-employed and business owners"],
  w2: ["Entrega de formularios W-2 y 1099-NEC", "W-2 and 1099-NEC forms due", "Negocios con empleados o contratistas", "Businesses with employees or contractors"],
  pass: ["Declaraciones 1120-S y 1065", "Forms 1120-S and 1065", "S-Corp y LLC con socios", "S-Corps and multi-member LLCs"],
  abril: ["Declaraciones 1040 y 1120, y primer pago estimado", "Forms 1040 and 1120, plus first estimated payment", "Personas, independientes y C-Corp", "Individuals, self-employed and C-Corps"],
  texas: ["Reporte anual de Franchise Tax de Texas", "Texas annual Franchise Tax report", "LLC y corporaciones registradas en Texas", "LLCs and corporations registered in Texas"],
  q2: ["Segundo pago estimado", "Second estimated payment", "Independientes y dueños de negocio", "Self-employed and business owners"],
  sept: ["Tercer pago estimado y prórrogas de 1120-S y 1065", "Third estimated payment, extended 1120-S and 1065", "Independientes, S-Corp y LLC con socios", "Self-employed, S-Corps and multi-member LLCs"],
  oct: ["Prórrogas de 1040 y 1120", "Extended 1040 and 1120 returns", "Quien pidió extensión en abril", "Anyone who filed an extension in April"],
};

const paginas = (L) => {
  const t = (es, en) => (L === "es" ? es : en);
  const U = t({ inicio: "/", servicios: "/servicios/", nosotros: "/nosotros/", contacto: "/contacto/", entrega: "/entrega/" }, { inicio: "/en/", servicios: "/en/services/", nosotros: "/en/about/", contacto: "/en/contact/", entrega: "/en/entrega/" });
  const wa = (m) => `https://wa.me/${C.wa}?text=${encodeURIComponent(m)}`;
  const waHola = wa(t("Hola, Adriana. Quiero información sobre mis impuestos.", "Hi Adriana, I'd like some information about my taxes."));
  const DIM = { austin: [1800, 1000, 1125], lago: [1800, 900, 1440], capitolio: [1200, 700, 1500], consulta: [1800, 900, 1200], personales: [1200, 700, 800], corporativos: [1200, 700, 1800], itin: [1200, 700, 801], empresas: [1200, 700, 801], irs: [1200, 700, 800], planificacion: [1200, 700, 800], escucha: [1200, 700, 800], independiente: [1200, 700, 800], ...Object.fromEntries(["familia", "obra", "limpieza", "cafe", "entregas", "hogar", "acuerdo", "papeles", "duenos"].map((k) => [k, [1100, 640, 1375]])) };
  const img = (n, alt, sizes, extra = "") => { const [a, b, h] = DIM[n]; return `<img src="/assets/img/${n}-${b}.webp" srcset="/assets/img/${n}-${b}.webp ${b}w, /assets/img/${n}-${a}.webp ${a}w" sizes="${sizes}" width="${a}" height="${h}" alt="${alt}" ${extra || 'loading="lazy" decoding="async"'}>`; };
  const btnWa = (txt, cls = "") => `<a class="btn ${cls}" href="${waHola}" target="_blank" rel="noopener">${ic.wa}<span>${txt}</span></a>`;
  const fmt = (d) => new Intl.DateTimeFormat(t("es-US", "en-US"), { day: "numeric", month: "long", timeZone: "UTC" }).format(d);

  const S = [
    { id: "personales", img: "personales", n: t("Impuestos personales", "Personal taxes"), c: t("Tu declaración federal, con cada crédito y deducción que te corresponde.", "Your federal return, with every credit and deduction you qualify for."),
      p: t("Preparamos tu declaración 1040 si trabajas con W-2, si cobras con 1099 o si tienes las dos cosas. Revisamos tu situación familiar y tus gastos antes de enviar, para que no dejes dinero sobre la mesa.", "We prepare your 1040 whether you work on a W-2, get paid on a 1099, or both. We go over your family situation and expenses before filing, so you don't leave money on the table."),
      l: t(["Empleados, independientes y familias", "Créditos por hijos, educación e ingresos del trabajo", "Declaraciones de años anteriores y enmiendas"], ["Employees, self-employed people and families", "Child, education and earned income credits", "Prior-year returns and amendments"]), alt: t("Formulario 1040 y calculadora sobre una mesa", "Form 1040 and a calculator on a table") },
    { id: "corporativos", img: "corporativos", n: t("Impuestos corporativos", "Business taxes"), c: t("Declaraciones para LLC, S-Corp y C-Corp, presentadas a tiempo.", "Returns for LLCs, S-Corps and C-Corps, filed on time."),
      p: t("Cada tipo de empresa declara con un formulario y una fecha distinta. Preparamos el que te toca, organizamos tus ingresos y gastos, y te explicamos el resultado antes de presentarlo.", "Each type of company files a different form on a different date. We prepare the one that applies to you, organize your income and expenses, and explain the result before it's filed."),
      l: t(["Formularios 1120, 1120-S, 1065 y Schedule C", "Deducciones propias de tu actividad", "Franchise Tax de Texas"], ["Forms 1120, 1120-S, 1065 and Schedule C", "Deductions specific to your line of work", "Texas Franchise Tax"]), alt: t("Manos con calculadora y documentos junto a una laptop", "Hands with a calculator and paperwork beside a laptop") },
    { id: "itin", img: "itin", n: t("Número ITIN", "ITIN number"), c: t("Para declarar impuestos si no tienes Seguro Social.", "To file taxes if you don't have a Social Security number."),
      p: t("El ITIN es el número que da el IRS a quien necesita declarar y no puede obtener un Seguro Social. Te ayudamos a llenar la solicitud, a reunir lo que pide el IRS y a enviarla junto con tu declaración.", "The ITIN is the number the IRS issues to people who need to file and can't get a Social Security number. We help you complete the application, gather what the IRS asks for, and send it with your return."),
      l: t(["Solicitud por primera vez con el formulario W-7", "Renovación de un ITIN vencido", "ITIN para cónyuge y dependientes, si aplica"], ["First-time application with Form W-7", "Renewal of an expired ITIN", "ITINs for spouse and dependents, when eligible"]), alt: t("Dos personas revisan un formulario sobre una mesa blanca", "Two people reviewing a form on a white table") },
    { id: "empresas", img: "empresas", n: "LLC, S-Corp y C-Corp".replace(" y ", t(" y ", " and ")), c: t("Elige la estructura correcta y ábrela con orden desde el inicio.", "Choose the right structure and set it up properly from day one."),
      p: t("La estructura de tu empresa decide cuánto pagas, qué formulario presentas y cómo te pagas a ti. Te ayudamos a compararlas con tus propios números y a dejar tu empresa lista para operar.", "Your company's structure decides how much you pay, which form you file and how you pay yourself. We help you compare them using your own numbers and get your company ready to operate."),
      l: t(["Apertura de LLC y corporaciones", "Número de empleador (EIN)", "Elección de S-Corp con el formulario 2553"], ["LLC and corporation setup", "Employer Identification Number (EIN)", "S-Corp election with Form 2553"]), alt: t("Dueña de una tienda revisa papeles entre cajas y ropa", "Shop owner checking papers among boxes and clothing") },
    { id: "irs", img: "irs", n: t("Asesoría y convenios con el IRS", "IRS guidance and payment agreements"), c: t("Si debes o te llegó una carta, hay un camino para resolverlo.", "If you owe or got a letter, there's a way to resolve it."),
      p: t("Una carta del IRS se responde mejor pronto y con los papeles en orden. Leemos la notificación contigo, revisamos si el monto es correcto y buscamos el convenio que puedas cumplir.", "An IRS letter is best answered early and with your paperwork in order. We read the notice with you, check whether the amount is right, and look for an agreement you can keep."),
      l: t(["Lectura y respuesta de cartas del IRS", "Convenios de pago a plazos", "Declaraciones atrasadas"], ["Reading and answering IRS letters", "Installment payment agreements", "Back tax returns"]), alt: t("Una persona entrega un documento y un bolígrafo para firmar", "A person handing over a document and a pen to sign") },
    { id: "planificacion", img: "planificacion", n: t("Planificación fiscal estratégica", "Strategic tax planning"), c: t("Decisiones durante el año que bajan lo que pagas en abril.", "Decisions during the year that lower what you pay in April."),
      p: t("En abril ya no se puede cambiar lo que pasó en el año. Por eso revisamos tus números antes: cuánto apartar, qué gastos registrar y cuándo conviene invertir, contratar o cambiar de estructura.", "By April you can't change what happened during the year. That's why we look at your numbers earlier: how much to set aside, which expenses to record, and when it makes sense to invest, hire or change structure."),
      l: t(["Cálculo de pagos estimados", "Salario y retiros del dueño", "Proyección de impuestos antes de cerrar el año"], ["Estimated payment calculations", "Owner's salary and draws", "Tax projection before year-end"]), alt: t("Dos personas señalan gráficos en un reporte", "Two people pointing at charts in a report") },
  ];
  const POR = [
    [t("Maximizas tus créditos y deducciones", "You get the most from credits and deductions"), t("Revisamos tu caso completo para incluir todo lo que la ley te permite.", "We go through your whole case to include everything the law allows."), "hogar"],
    [t("Evitas multas e intereses del IRS", "You avoid IRS penalties and interest"), t("Presentamos a tiempo y te avisamos antes de cada fecha.", "We file on time and remind you ahead of each date."), "papeles"],
    [t("Mantienes tu historial fiscal en buen estado", "You keep your tax record in good standing"), t("Un historial limpio ayuda cuando pides un crédito, una hipoteca o un trámite.", "A clean record helps when you apply for a loan, a mortgage or other paperwork."), "escucha"],
    [t("Planificas mejor tu economía y el crecimiento del negocio", "You plan your finances and business growth better"), t("Con números claros decides cuándo ahorrar, invertir o contratar.", "With clear numbers you decide when to save, invest or hire."), "duenos"],
  ];
  const fechas = globalThis.Fechas.proximas(5);
  const prox = fechas[0];
  const filas = fechas.map((f, i) => `<li class="fecha${i ? "" : " es-prox"}"><time datetime="${f.fecha.toISOString().slice(0, 10)}">${fmt(f.fecha)}</time><div><strong>${t(FECHA[f.id][0], FECHA[f.id][1])}</strong><span>${t(FECHA[f.id][2], FECHA[f.id][3])}</span></div></li>`).join("");

  const cierre = `<section class="cierre"><div class="cierre__foto">${img("lago", t("Centro de Austin reflejado en el lago Lady Bird", "Downtown Austin reflected in Lady Bird Lake"), "100vw", 'loading="lazy" decoding="async" data-par')}</div><div class="cierre__panel"><h2>${t("Cuéntanos tu caso y te decimos por dónde empezar.", "Tell us your situation and we'll tell you where to start.")}</h2><p>${t("Escribe o llama. Atendemos a personas y negocios en Austin, Texas.", "Write or call. We serve individuals and businesses in Austin, Texas.")}</p><div class="acciones">${btnWa(t("Escribir por WhatsApp", "Message on WhatsApp"), "btn--blanco")}<a class="enlace enlace--claro" href="tel:${C.telUrl}">${C.tel}</a></div></div></section>`;

  const tabla = [
    [t("Cómo paga impuestos", "How it's taxed"), t("La ganancia pasa a tu declaración personal.", "Profit passes through to your personal return."), t("La ganancia pasa a los dueños. Quien trabaja en ella cobra un salario razonable.", "Profit passes through to the owners. Those who work in it take a reasonable salary."), t("La empresa paga 21 % federal. Los dividendos pagan impuesto aparte.", "The company pays 21% federal tax. Dividends are taxed separately.")],
    [t("Qué presenta", "What it files"), t("Schedule C con un solo dueño, 1065 con socios", "Schedule C with one owner, 1065 with partners"), t("1120-S y un K-1 por cada dueño", "1120-S and a K-1 for each owner"), "1120"],
    [t("Quién puede ser dueño", "Who can own it"), t("Una o más personas, residentes o extranjeras", "One or more people, residents or foreigners"), t("Hasta 100 accionistas, ciudadanos o residentes", "Up to 100 shareholders, citizens or residents"), t("Sin límite, residentes o extranjeros", "No limit, residents or foreigners")],
    [t("Suele convenir si", "Often a good fit if"), t("Empiezas y quieres algo simple", "You're starting out and want something simple"), t("Ya tienes ganancias estables", "You already have steady profits"), t("Buscas inversionistas o reinvertir la ganancia", "You want investors or plan to reinvest profits")],
  ];

  const QUIEN = [
    ["familia", t("Familias", "Families"), t("W-2, hijos y créditos", "W-2s, children and credits"), t("Familia con tres hijos en un parque", "Family with three children in a park")],
    ["obra", t("Contratistas", "Contractors"), t("Ingresos 1099 y gastos del trabajo", "1099 income and work expenses"), t("Trabajador de construcción con chaleco y casco en la mano", "Construction worker in a vest holding a hard hat")],
    ["limpieza", t("Empresas de limpieza", "Cleaning companies"), t("LLC, equipo y pagos estimados", "LLC, crew and estimated payments"), t("Equipo de limpieza con aspiradora en una sala", "Cleaning crew with a vacuum in a living room")],
    ["cafe", t("Cafés y tiendas", "Cafés and shops"), t("Ventas, nómina y deducciones", "Sales, payroll and deductions"), t("Dueña de un café sonríe en la puerta de su local", "Café owner smiling at her shop door")],
    ["entregas", t("Transporte y entregas", "Transport and delivery"), t("Millas, combustible y vehículo", "Mileage, fuel and vehicle"), t("Repartidor descarga cajas de una furgoneta", "Delivery worker unloading boxes from a van")],
  ];

  const inicio = `
<section class="hero"><div class="hero__esc">
  <div class="hero__txt">
    <h1><span class="ln"><span>${t("Impuestos claros", "Clear taxes")}</span></span> <span class="ln"><span>${t("para tu familia", "for your family")}</span></span> <span class="ln"><span>${t("y tu negocio", "and your business")}</span></span> <span class="ln"><span>${t("en Austin", "in Austin")}</span></span></h1>
    <p data-h>${t("Taxes personales y corporativos, ITIN, apertura de empresas y convenios con el IRS, con atención personalizada y confidencial.", "Personal and business taxes, ITIN, company setup and IRS agreements, with personal and confidential service.")}</p>
    <div class="acciones" data-h>${btnWa(t("Escribir por WhatsApp", "Message on WhatsApp"))}<a class="enlace" href="#servicios">${t("Ver servicios", "See services")}</a></div>
  </div>
    <div class="barra barra--1">${img("austin", t("Centro de Austin, Texas, al anochecer sobre el río Colorado", "Downtown Austin, Texas, at dusk over the Colorado River"), "(max-width:900px) 200vw, 100vw", 'fetchpriority="high"')}</div>
    <div class="barra barra--2">${img("austin", "", "(max-width:900px) 200vw, 100vw", "aria-hidden=\"true\"")}</div>
    <div class="velo"></div>
    <h2 class="hero__frase">${t("Todo lo que el IRS te pide, resuelto en un solo lugar.", "Everything the IRS asks of you, handled in one place.")}</h2>
    <a class="punto" href="#fechas"><b data-dias>${prox.dias}</b><span data-dias-txt data-s="${t("día para el", "day until")}" data-p="${t("días para el", "days until")}">${prox.dias === 1 ? t("día para el", "day until") : t("días para el", "days until")}</span><time data-dias-fecha>${fmt(prox.fecha)}</time><small>${t("Próxima fecha de impuestos", "Next tax date")}</small></a>
</div></section>

<section class="serv" id="servicios">
  <div class="serv__cols">
    <div class="serv__marco" aria-hidden="true">${S.map((s, i) => img(s.img, "", "(max-width:900px) 1px, 38vw", `loading="lazy" decoding="async"${i ? "" : ' class="on"'}`)).join("")}</div>
    <ul class="serv__lista">${S.map((s, i) => `<li><a href="${U.servicios}#${s.id}"${i ? "" : ' class="on"'}><div class="serv__img">${img(s.id === "irs" ? "acuerdo" : s.img, "", "(max-width:900px) 100vw, 1px")}</div><div class="serv__t"><h3>${s.n}</h3><p>${s.c}</p>${ic.fl}</div></a></li>`).join("")}</ul>
  </div>
</section>

<section class="por" id="${t("por-que", "why-us")}">
  <div class="cab cab--claro"><h2>${t("Por qué hacer tus taxes con nosotros", "Why do your taxes with us")}</h2></div>
  <ol class="por__barras">${POR.map(([a, b, f]) => `<li><div class="por__v" aria-hidden="true"><i>${img(f, "", "(max-width:900px) 60vw, 30vw")}</i></div><div class="por__t"><h3>${a}</h3><p>${b}</p></div></li>`).join("")}</ol>
</section>

<section class="quien">
  <div class="cab"><h2>${t("Hacemos los taxes de gente que trabaja como tú", "We do taxes for people who work like you")}</h2></div>
  <ul class="quien__fila" tabindex="0" aria-label="${t("A quién ayudamos", "Who we help")}">${QUIEN.map(([f, a, b, alt]) => `<li><div class="quien__foto">${img(f, alt, "(max-width:900px) 78vw, 32vw")}</div><h3>${a}</h3><p>${b}</p></li>`).join("")}</ul>
  <div class="quien__av" aria-hidden="true"><i></i></div>
</section>

<section class="trato">
  <div class="trato__foto corte" data-corte>${img("consulta", t("Asesora conversa con una clienta en su oficina", "Advisor talking with a client in her office"), "(max-width:900px) 100vw, 58vw", 'loading="lazy" decoding="async" data-par')}</div>
  <div class="trato__txt">
    <h2>${t("Atención profesional y personalizada", "Professional, personal service")}</h2>
    <p>${t("Hablas con quien prepara tu declaración. Te explicamos cada número en palabras sencillas y te decimos qué hacer después.", "You talk to the person who prepares your return. We explain every number in plain words and tell you what to do next.")}</p>
    <h2>${t("Confidencialidad garantizada", "Confidentiality guaranteed")}</h2>
    <p>${t("Tu información se usa solo para tu trámite. Nunca te pediremos tu Seguro Social ni tu ITIN por este sitio.", "Your information is used only for your case. We will never ask for your Social Security number or ITIN on this site.")}</p>
    <a class="enlace" href="${U.nosotros}">${t("Conocer cómo trabajamos", "See how we work")}</a>
  </div>
</section>

<section class="comp">
  <div class="cab"><h2>${t("LLC, S-Corp o C-Corp: en qué se diferencian", "LLC, S-Corp or C-Corp: how they differ")}</h2><p>${t("Una guía rápida. La mejor opción depende de tus números, y eso lo vemos contigo.", "A quick guide. The best option depends on your numbers, and we go over that with you.")}</p></div>
  <div class="pest" hidden role="group" aria-label="${t("Elige una estructura", "Choose a structure")}">${["LLC", "S-Corp", "C-Corp"].map((x, i) => `<button type="button" aria-pressed="${!i}">${x}</button>`).join("")}<i aria-hidden="true"></i></div>
  <table data-sel="0"><thead><tr><td></td><th scope="col">LLC</th><th scope="col">S-Corp</th><th scope="col">C-Corp</th></tr></thead><tbody>${tabla.map((r) => `<tr><th scope="row">${r[0]}</th><td data-c="LLC">${r[1]}</td><td data-c="S-Corp">${r[2]}</td><td data-c="C-Corp">${r[3]}</td></tr>`).join("")}</tbody></table>
  <a class="enlace" href="${wa(t("Hola, Adriana. Quiero saber qué estructura le conviene a mi negocio.", "Hi Adriana, I'd like to know which structure fits my business."))}" target="_blank" rel="noopener">${t("Preguntar cuál me conviene", "Ask which one fits me")}</a>
</section>

<section class="fechas" id="fechas">
  <div class="fechas__foto corte corte--izq" data-corte>${img("capitolio", t("Capitolio de Texas en Austin con las banderas de Estados Unidos y Texas", "Texas Capitol in Austin with the United States and Texas flags"), "(max-width:900px) 100vw, 40vw", 'loading="lazy" decoding="async" data-par')}</div>
  <div class="fechas__txt"><h2>${t("Las próximas fechas de impuestos", "Upcoming tax dates")}</h2><ol data-fechas>${filas}</ol><p class="nota">${t("Fechas generales. La tuya puede cambiar por extensiones o por el año fiscal de tu empresa.", "General dates. Yours may differ due to extensions or your company's fiscal year.")}</p></div>
</section>
${cierre}`;

  const phero = (h, p, im, alt) => `<section class="phero"><div class="phero__txt"><h1>${h}</h1><p data-h>${p}</p></div><div class="phero__foto corte corte--izq">${img(im, alt, "(max-width:900px) 100vw, 50vw", 'fetchpriority="high"')}</div></section>`;

  const servicios = `${phero(t("Servicios de impuestos para personas y empresas", "Tax services for individuals and companies"), t("Seis servicios que se conectan: lo que decides para tu empresa cambia tu declaración personal, y al revés.", "Six services that connect: what you decide for your company changes your personal return, and vice versa."), "escucha", t("Asesor escucha mientras un cliente toma notas", "Advisor listening while a client takes notes"))}
<nav class="indice" aria-label="${t("Servicios en esta página", "Services on this page")}">${S.map((s) => `<a href="#${s.id}">${s.n}</a>`).join("")}</nav>
${S.map((s) => `<section class="det" id="${s.id}"><div class="det__foto corte" data-corte>${img(s.img, s.alt, "(max-width:900px) 100vw, 45vw", 'loading="lazy" decoding="async" data-par')}</div><div class="det__txt"><h2>${s.n}</h2><p>${s.p}</p><ul>${s.l.map((x) => `<li>${x}</li>`).join("")}</ul><a class="enlace" href="${wa(t(`Hola, Adriana. Quiero información sobre: ${s.n}.`, `Hi Adriana, I'd like information about: ${s.n}.`))}" target="_blank" rel="noopener">${t("Consultar este servicio", "Ask about this service")}</a></div></section>`).join("\n")}
${cierre}`;

  const pasos = [
    [t("Nos cuentas tu caso", "You tell us your situation"), t("Por WhatsApp o llamada: si eres empleado, independiente o tienes empresa, y qué te preocupa.", "By WhatsApp or phone: whether you're an employee, self-employed or own a company, and what worries you.")],
    [t("Reunimos tus documentos", "We gather your documents"), t("Te damos la lista exacta de lo que hace falta, para que no busques de más.", "We give you the exact list of what's needed, so you don't look for extra papers.")],
    [t("Preparamos y te explicamos", "We prepare and explain"), t("Ves el resultado antes de enviarlo y preguntas todo lo que quieras.", "You see the result before it's filed and ask anything you want.")],
    [t("Presentamos y seguimos contigo", "We file and stay with you"), t("Si llega una carta o cambia tu situación, ya conocemos tu historia.", "If a letter arrives or your situation changes, we already know your history.")],
  ];
  const nosotros = `${phero(t("Un trato cercano para un tema que pone nervioso", "A personal approach to a stressful subject"), t("Adriana Alarcon Taxes ayuda a personas y negocios de Austin a cumplir con el IRS sin sorpresas, y a usar mejor lo que ganan.", "Adriana Alarcon Taxes helps people and businesses in Austin stay right with the IRS, without surprises, and make better use of what they earn."), "independiente", t("Trabajadora independiente toma notas frente a su laptop", "Self-employed worker taking notes at her laptop"))}
<section class="razones razones--foto"><div><h2>${t("Lo que ganas con nuestro servicio", "What you gain with our service")}</h2><div class="razones__foto" data-corte>${img("familia", t("Familia con tres hijos en un parque", "Family with three children in a park"), "(max-width:900px) 100vw, 36vw")}</div></div><ul>${POR.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ul></section>
<section class="trato"><div class="trato__foto corte" data-corte>${img("consulta", t("Asesora conversa con una clienta en su oficina", "Advisor talking with a client in her office"), "(max-width:900px) 100vw, 58vw", 'loading="lazy" decoding="async" data-par')}</div><div class="trato__txt"><h2>${t("Atención profesional y personalizada", "Professional, personal service")}</h2><p>${t("No eres un número de expediente. Tomamos el tiempo de entender tu trabajo, tu familia y tu negocio.", "You're not a file number. We take the time to understand your work, your family and your business.")}</p><h2>${t("Confidencialidad garantizada", "Confidentiality guaranteed")}</h2><p>${t("Lo que compartes con nosotros se queda con nosotros y se usa solo para tu trámite.", "What you share with us stays with us and is used only for your case.")}</p></div></section>
<section class="pasos"><h2>${t("Así trabajamos", "How we work")}</h2><ol>${pasos.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ol></section>
${cierre}`;

  const faq = t([
    ["¿Qué necesito para hacer mis taxes personales?", "Por lo general, una identificación, tus formularios W-2 o 1099 y los comprobantes de gastos o créditos. Al escribirnos te damos la lista para tu caso."],
    ["¿Puedo declarar si no tengo Seguro Social?", "Sí. Se declara con un ITIN, y podemos ayudarte a solicitarlo junto con tu declaración."],
    ["No declaré en años anteriores. ¿Qué hago?", "Lo mejor es ponerse al día cuanto antes. Preparamos las declaraciones atrasadas y, si debes, revisamos un convenio de pago con el IRS."],
    ["¿Me conviene una LLC o una S-Corp?", "Depende de tu ganancia y de cómo te pagas. Con tus números te mostramos la diferencia antes de decidir."],
  ], [
    ["What do I need to do my personal taxes?", "Usually an ID, your W-2 or 1099 forms, and proof of expenses or credits. When you write to us, we'll give you the list for your case."],
    ["Can I file without a Social Security number?", "Yes. You file with an ITIN, and we can help you apply for it along with your return."],
    ["I didn't file in past years. What should I do?", "It's best to catch up as soon as possible. We prepare back returns and, if you owe, look at a payment agreement with the IRS."],
    ["Should I have an LLC or an S-Corp?", "It depends on your profit and how you pay yourself. We use your numbers to show you the difference before you decide."],
  ]);
  const contacto = `
<section class="cont">
  <div class="cont__txt"><h1>${t("Hablemos de tus impuestos", "Let's talk about your taxes")}</h1><p data-h>${t("Escríbenos con una idea de lo que necesitas. Si tienes una carta del IRS, menciónalo para verla primero.", "Write to us with an idea of what you need. If you have an IRS letter, mention it so we look at it first.")}</p>
  <dl data-h><div><dt>WhatsApp</dt><dd><a href="${waHola}" target="_blank" rel="noopener">${C.tel}</a></dd></div><div><dt>${t("Llamadas", "Phone")}</dt><dd><a href="tel:${C.telUrl}">${C.tel}</a></dd></div><div><dt>${t("Correo", "Email")}</dt><dd><a href="mailto:${C.correo}">${C.correo}</a></dd></div><div><dt>${t("Zona", "Area")}</dt><dd>Austin, Texas</dd></div></dl></div>
  <form class="form" data-wa="${C.wa}" novalidate>
    <h2>${t("Prepara tu mensaje", "Prepare your message")}</h2>
    <div class="campo"><label for="f-nombre">${t("Tu nombre", "Your name")}</label><input id="f-nombre" name="nombre" autocomplete="name" required aria-describedby="e-nombre"><p class="error" id="e-nombre" hidden>${t("Escribe tu nombre para saber quién nos contacta.", "Enter your name so we know who's writing.")}</p></div>
    <div class="campo"><label for="f-serv">${t("¿Qué necesitas?", "What do you need?")}</label><select id="f-serv" name="servicio">${S.map((s) => `<option>${s.n}</option>`).join("")}<option>${t("No estoy seguro todavía", "I'm not sure yet")}</option></select></div>
    <div class="campo"><label for="f-msj">${t("Cuéntanos un poco más (opcional)", "Tell us a little more (optional)")}</label><textarea id="f-msj" name="mensaje" rows="4"></textarea></div>
    <p class="nota">${t("No escribas aquí tu Seguro Social, tu ITIN ni datos bancarios.", "Don't enter your Social Security number, ITIN or bank details here.")}</p>
    <button class="btn" type="submit">${ic.wa}<span>${t("Abrir en WhatsApp", "Open in WhatsApp")}</span></button>
  </form>
</section>
<section class="franja"><div class="corte-doble" data-corte>${img("lago", t("Centro de Austin reflejado en el lago Lady Bird", "Downtown Austin reflected in Lady Bird Lake"), "100vw", 'loading="lazy" decoding="async" data-par')}</div></section>
<section class="faq"><h2>${t("Preguntas frecuentes", "Common questions")}</h2><div>${faq.map(([q, a]) => `<details><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("")}</div></section>`;

  const e404 = `<section class="nada"><h1>${t("Esta página no existe", "This page doesn't exist")}</h1><p>${t("Puede que el enlace haya cambiado. Vuelve al inicio o escríbenos.", "The link may have changed. Go back home or write to us.")}</p><div class="acciones"><a class="btn" href="${U.inicio}"><span>${t("Ir al inicio", "Go home")}</span></a><a class="enlace" href="${U.contacto}">${t("Contacto", "Contact")}</a></div></section>`;

  // Página de entrega (noindex, fuera del menú y del sitemap). El kit se genera con src/kit.mjs
  const E = "/assets/entrega/", hay = existsSync(join(root, "assets/entrega/qr.svg"));
  const dgp = "https://wa.me/12398231738?text=" + encodeURIComponent(t("Hola, DGP. Escribo por el sitio web de Adriana Alarcon Taxes.", "Hi DGP, I'm writing about the Adriana Alarcon Taxes website."));
  const PRECIO = "$145", MES = "$25";
  const activar = "https://wa.me/12398231738?text=" + encodeURIComponent(t(`Hola, DGP. Quiero activar el sitio web de Adriana Alarcon Taxes (${PRECIO}). ¿Me envían la factura?`, `Hi DGP, I want to activate the Adriana Alarcon Taxes website (${PRECIO}). Could you send me the invoice?`));
  const pieza = (f, n, d, w, h) => `<li class="pieza"><img src="${E}${f}.webp" width="${w}" height="${h}" alt="${n}" loading="lazy" decoding="async"><div><h3>${n}</h3><p>${d}</p><div class="acciones"><a class="btn btn--chico guardar" href="${E}${f}.png" download data-img data-espera="${t("Preparando imagen", "Preparing image")}" data-otra="${t("Toca otra vez para guardar", "Tap again to save")}" aria-label="${t("Guardar imagen", "Save image")}: ${n}"><span aria-live="polite">${t("Guardar imagen", "Save image")}</span></a><a class="btn btn--chico pdf" href="${E}${f}.pdf" download aria-label="${t("Descargar PDF", "Download PDF")}: ${n}"><span>${t("Descargar PDF", "Download PDF")}</span></a><a class="enlace png" href="${E}${f}.png" download aria-label="${t("Descargar imagen PNG", "Download PNG image")}: ${n}">${t("Descargar PNG", "Download PNG")}</a></div></div></li>`;
  const lista = (x) => `<ul>${x.map((i) => `<li${i[2] ? ` ${i[2]}` : ""}><h3>${i[0]}</h3><p>${i[1]}</p></li>`).join("")}</ul>`;
  const copiar = `<button class="enlace copiar" type="button" data-copiar="${SITE}" data-ok="${t("Enlace copiado", "Link copied")}"><span aria-live="polite">${t("Copiar enlace", "Copy link")}</span></button>`;
  const entrega = !hay ? "" : `
<section class="ent">
  <div class="ent__txt"><h1>${t("El demo de tu sitio web está listo", "Your website demo is ready")}</h1><p data-h>${t("Adriana, esta es una vista previa de la página de Adriana Alarcon Taxes LLC. Recórrela con calma y, cuando quieras que sea tuya, la activamos.", "Adriana, this is a preview of the Adriana Alarcon Taxes LLC website. Take your time looking around and, when you want to make it yours, we'll activate it.")}</p><div class="acciones" data-h><a class="btn" href="${SITE}${t("", "/en/")}" target="_blank" rel="noopener"><span>${t("Ver el demo", "View the demo")}</span>${ic.fl}</a>${copiar}</div></div>
  <div class="ent__vista"><img class="pc" src="${E}sitio-pc-${L}.webp" width="1300" height="813" alt="${t("El sitio en una computadora", "The site on a computer")}"><img class="cel" src="${E}sitio-cel-${L}.webp" width="480" height="1039" alt="${t("El sitio en un celular", "The site on a phone")}"></div>
</section>
<section class="activar" id="${t("activar", "activate")}"><div class="activar__precio"><b>${PRECIO}</b><span>${t("para activar tu sitio", "to activate your site")}</span></div><div><h2>${t("Por ahora es un demo. Actívalo cuando puedas.", "For now it's a demo. Activate it when you can.")}</h2><p>${t("Todavía no tienes que pagar nada. El sitio cuesta " + PRECIO + " y pasa a ser tuyo cuando decidas activarlo.", "You don't have to pay anything yet. The site costs " + PRECIO + " and becomes yours when you decide to activate it.")}</p><dl><div><dt>${t("Hoy", "Today")}</dt><dd>$0</dd></div><div><dt>${t("Al activar, con el primer mes de hosting incluido", "On activation, first month of hosting included")}</dt><dd>${PRECIO}</dd></div><div><dt>${t("Desde el segundo mes, por mantenimiento y hosting", "From the second month, for maintenance and hosting")}</dt><dd>${MES}<small>${t("al mes", "a month")}</small></dd></div></dl><ol><li>${t("Revisa el demo y anota lo que quieras cambiar.", "Look over the demo and note anything you'd like to change.")}</li><li>${t("Escríbenos por WhatsApp cuando quieras activarlo.", "Message us on WhatsApp when you want to activate it.")}</li><li>${t("Te enviamos la factura por WhatsApp y, con tu pago, activamos el sitio.", "We send your invoice on WhatsApp and, once you pay, we activate the site.")}</li></ol><a class="btn" href="${activar}" target="_blank" rel="noopener">${ic.wa}<span>${t("Quiero activar mi sitio", "I want to activate my site")}</span></a></div></section>
<section class="razones"><h2>${t("Lo que incluye tu sitio", "What your site includes")}</h2>${lista([
    [t("Cuatro páginas en español e inglés", "Four pages in Spanish and English"), t("Inicio, Servicios, Por qué elegirnos y Contacto, con un botón para cambiar de idioma.", "Home, Services, Why us and Contact, with a button to switch languages.")],
    [t("Tus seis servicios explicados", "Your six services explained"), S.map((s) => s.n).join(", ") + "."],
    [t("WhatsApp a un toque", "WhatsApp in one tap"), t("Botones en todo el sitio y un formulario que deja el mensaje escrito y lo abre en tu WhatsApp.", "Buttons across the site and a form that writes the message and opens it in your WhatsApp.")],
    [t("Fechas de impuestos que se actualizan solas", "Tax dates that update themselves"), t("La cuenta regresiva y la lista de próximas fechas avanzan cada día sin que hagas nada.", "The countdown and the list of upcoming dates move forward every day on their own.")],
    [t("Tu logo en alta calidad", "Your logo in high quality"), t("Lo redibujamos en vector para que se vea nítido en cualquier tamaño.", "We redrew it as a vector so it looks sharp at any size.") + ` <a href="/assets/logo/logo.svg" download>${t("Descargar logo", "Download logo")}</a>`],
  ])}</section>
<section class="listo"><h2>${t("Ya está preparado", "Already set up")}</h2>${lista([
    [t("Conexión segura", "Secure connection"), t("El candado (https) protege a quien visita tu sitio.", "The padlock (https) protects everyone who visits your site."), "data-https hidden"],
    [t("Adaptado al celular", "Built for phones"), t("Se lee y se usa bien en teléfono, tableta y computadora.", "Easy to read and use on phones, tablets and computers.")],
    [t("Preparado para Google", "Ready for Google"), t("Título y descripción en cada página, mapa del sitio y datos del negocio.", "A title and description on every page, a sitemap and your business details.")],
    [t("Vista previa al compartir", "Preview when shared"), t("Al enviar el enlace por WhatsApp o redes aparece una imagen con tu marca.", "Sending the link on WhatsApp or social media shows an image with your brand.")],
    [t("Ícono en el navegador", "Browser icon"), t("Tu logo identifica la pestaña y el acceso directo en el celular.", "Your logo marks the browser tab and the phone shortcut.")],
  ])}</section>
<section class="codigo"><div class="codigo__qr"><img src="${E}qr.svg" width="400" height="400" alt="${t("Código QR que abre adrianaalarcon.dgp-link.com", "QR code that opens adrianaalarcon.dgp-link.com")}"></div><div><h2>${t("Tu código QR", "Your QR code")}</h2><p>${t("Cuando actives el sitio, ponlo en tu oficina, en tus tarjetas o en un mensaje. Quien lo escanea llega directo a tu página.", "Once your site is active, put it in your office, on your cards or in a message. Anyone who scans it goes straight to your page.")}</p><div class="acciones"><a class="btn btn--blanco" href="${E}qr-adriana-alarcon-taxes.png" download data-img data-espera="${t("Preparando imagen", "Preparing image")}" data-otra="${t("Toca otra vez para guardar", "Tap again to save")}"><span>${t("Descargar QR", "Download QR")}</span></a>${copiar.replace("enlace copiar", "enlace enlace--claro copiar")}</div></div></section>
<section class="colec" id="${t("flyers", "flyers")}"><div class="cab"><h2>${t("Seis flyers para atraer clientes", "Six flyers to bring in clients")}</h2><p>${t("Cada uno habla de una sola necesidad, para que lo compartas en el momento justo. Son tamaño carta: el PDF va a la imprenta y la imagen PNG a WhatsApp y redes.", "Each one speaks to a single need, so you can share it at the right moment. They are letter size: the PDF goes to the print shop and the PNG image to WhatsApp and social media.")}</p></div>
<ul class="colec__lista" tabindex="0" aria-label="${t("Colección de flyers", "Flyer collection")}">${[
    [t("flyer-15-de-abril", "flyer-april-15"), t("Antes del 15 de abril", "Before April 15"), t("Para la temporada de taxes.", "For tax season.")],
    [t("flyer-familias", "flyer-families"), t("Familias con hijos", "Families with children"), t("Para padres que quieren revisar sus créditos.", "For parents who want their credits reviewed.")],
    [t("flyer-itin", "flyer-itin-number"), t("Número ITIN", "ITIN number"), t("Para quien declara sin Seguro Social.", "For people filing without a Social Security number.")],
    [t("flyer-1099", "flyer-1099-contractors"), t("Trabajadores 1099", "1099 workers"), t("Para contratistas e independientes.", "For contractors and the self-employed.")],
    [t("flyer-carta-irs", "flyer-irs-letter"), t("Carta del IRS", "IRS letter"), t("Para quien recibió un aviso o debe impuestos.", "For anyone who got a notice or owes taxes.")],
    [t("flyer-abre-tu-empresa", "flyer-start-your-company"), t("LLC, S-Corp o C-Corp", "LLC, S-Corp or C-Corp"), t("Para quien va a abrir su empresa.", "For anyone starting a company.")],
  ].map((x) => pieza(...x, 760, 984)).join("")}</ul></section>
<section class="kit"><div class="cab"><h2>${t("Kit de marca para imprimir y compartir", "Brand kit to print and share")}</h2><p>${t("Viene con tu sitio y te recomendamos usarlo cuando esté activo. El PDF es para la imprenta: tiene el tamaño exacto y sangrado de 0.125 pulgadas. El PNG es para WhatsApp y redes.", "It comes with your site, and we suggest using it once the site is active. The PDF is for the print shop: exact size with a 0.125-inch bleed. The PNG is for WhatsApp and social media.")}</p></div>
<ul class="kit__tarjetas">${pieza(t("tarjeta-frente", "card-front"), t("Tarjeta, frente", "Business card, front"), "3.5 × 2 in", 900, 514)}${pieza(t("tarjeta-reverso", "card-back"), t("Tarjeta, reverso", "Business card, back"), "3.5 × 2 in", 900, 514)}</ul>
<ul class="kit__flyers">${pieza(t("flyer-1-servicios", "flyer-1-services"), t("Flyer de servicios", "Services flyer"), t("Presenta el negocio y los seis servicios.", "Introduces the business and all six services."), 760, 984)}${pieza(t("flyer-2-convenios-irs", "flyer-2-irs-agreements"), t("Flyer de convenios con el IRS", "IRS agreements flyer"), t("Para quien recibió una carta o debe impuestos.", "For anyone who got a letter or owes taxes."), 760, 984)}${pieza(t("flyer-3-contacto", "flyer-3-contact"), t("Flyer de contacto", "Contact flyer"), t("Con el QR grande, para la oficina o un mostrador.", "With a large QR, for the office or a counter."), 760, 984)}</ul></section>
<section class="razones razones--fin"><h2>${t("Qué hacer cuando lo actives", "What to do once it's active")}</h2>${lista([
    [t("Comparte el enlace", "Share the link"), t("Ponlo en la bio de Instagram, en tus redes y en tu estado de WhatsApp.", "Add it to your Instagram bio, your social media and your WhatsApp status.")],
    [t("Agrégalo a tu perfil de Google Business", "Add it to your Google Business profile"), t("Así te encuentran quienes buscan taxes en Austin.", "That's how people searching for taxes in Austin find you.")],
    [t("Pide reseñas a tus clientes", "Ask your clients for reviews"), t("Hazlo al terminar cada declaración, cuando la buena experiencia está fresca.", "Ask right after each return, while the good experience is fresh.")],
  ])}</section>
<section class="apoyo"><div><h2>${t("¿Cambios o dudas? Escríbenos", "Changes or questions? Write to us")}</h2><p>${t("El equipo de DGP Global Group te ayuda con tu sitio.", "The DGP Global Group team is here to help with your site.")}</p><div class="acciones"><a class="btn btn--blanco" href="${dgp}" target="_blank" rel="noopener">${ic.wa}<span>+1 (239) 823-1738</span></a><a class="enlace enlace--claro" href="mailto:info@dgpglobalgroup.com">info@dgpglobalgroup.com</a></div></div><div><h2>${t("¿Te gustó el resultado?", "Happy with the result?")}</h2><p>${t("Tu opinión ayuda a otros negocios a encontrarnos.", "Your opinion helps other businesses find us.")}</p><a class="enlace enlace--claro" href="https://g.page/r/CbcyuFX7hqvuEAI/review" target="_blank" rel="noopener">${t("Déjanos tu reseña en Google", "Leave us a Google review")}</a></div></section>`;

  const P = [
    ["inicio", inicio, t("Taxes, ITIN y LLC en Austin, TX | Adriana Alarcon Taxes", "Taxes, ITIN and LLC in Austin, TX | Adriana Alarcon Taxes"), t("Impuestos personales y corporativos, ITIN, LLC, S-Corp, C-Corp, convenios con el IRS y planificación fiscal en Austin, Texas. Escríbenos por WhatsApp.", "Personal and business taxes, ITIN, LLC, S-Corp, C-Corp, IRS payment agreements and tax planning in Austin, Texas. Message us on WhatsApp.")],
    ["servicios", servicios, t("Servicios de impuestos en Austin, TX | Adriana Alarcon Taxes", "Tax services in Austin, TX | Adriana Alarcon Taxes"), t("Declaraciones personales y de empresas, ITIN, apertura de LLC y corporaciones, convenios con el IRS y planificación fiscal estratégica.", "Personal and business returns, ITIN, LLC and corporation setup, IRS agreements and strategic tax planning.")],
    ["nosotros", nosotros, t("Por qué elegirnos | Adriana Alarcon Taxes, Austin", "Why choose us | Adriana Alarcon Taxes, Austin"), t("Atención profesional y personalizada, confidencialidad garantizada y un plan claro para cumplir con el IRS en Austin, Texas.", "Professional, personal service, guaranteed confidentiality and a clear plan to stay right with the IRS in Austin, Texas.")],
    ["contacto", contacto, t("Contacto | Adriana Alarcon Taxes, Austin, TX", "Contact | Adriana Alarcon Taxes, Austin, TX"), t(`Escribe por WhatsApp o llama al ${C.tel}. Impuestos personales y de empresas en Austin, Texas.`, `Message us on WhatsApp or call ${C.tel}. Personal and business taxes in Austin, Texas.`)],
  ];
  P.push(["entrega", entrega, t("Demo de tu sitio web | Adriana Alarcon Taxes", "Your website demo | Adriana Alarcon Taxes"), t("Vista previa del sitio web de Adriana Alarcon Taxes LLC. Recórrela y actívala cuando quieras.", "Preview of the Adriana Alarcon Taxes LLC website. Look around and activate it whenever you like.")]);
  if (L === "es") P.push(["404", e404, "Página no encontrada | Adriana Alarcon Taxes", ""]);

  const NAV = [["servicios", t("Servicios", "Services")], ["nosotros", t("Por qué elegirnos", "Why us")], ["contacto", t("Contacto", "Contact")]];
  const OTRO = t({ inicio: "/en/", servicios: "/en/services/", nosotros: "/en/about/", contacto: "/en/contact/", entrega: "/en/entrega/", 404: "/en/" }, { inicio: "/", servicios: "/servicios/", nosotros: "/nosotros/", contacto: "/contacto/", entrega: "/entrega/" });
  const idioma = (id) => { const a = `<b aria-current="true">${t("ES", "EN")}</b>`, b = `<a href="${OTRO[id]}" hreflang="${t("en", "es")}" lang="${t("en", "es")}" aria-label="${t("View in English", "Ver en español")}">${t("EN", "ES")}</a>`; return `<div class="idioma">${L === "es" ? a + b : b + a}</div>`; };
  const ld = { "@context": "https://schema.org", "@type": "AccountingService", "@id": SITE + "/#negocio", name: C.nombre, url: SITE + "/", logo: SITE + "/assets/logo/icono-512.png", image: SITE + "/assets/og.jpg", telephone: C.telUrl, email: C.correo, address: { "@type": "PostalAddress", addressLocality: "Austin", addressRegion: "TX", addressCountry: "US" }, areaServed: { "@type": "City", name: "Austin" }, hasOfferCatalog: { "@type": "OfferCatalog", name: t("Servicios", "Services"), itemListElement: S.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.n, description: s.c } })) } };

  return P.map(([id, cuerpo, titulo, desc]) => {
    const url = id === "404" || id === "entrega" ? null : SITE + U[id], es = L === "es" ? url : url && SITE + OTRO[id], en = L === "en" ? url : url && SITE + OTRO[id];
    // Vista previa al compartir (WhatsApp, Facebook, Instagram, LinkedIn y X)
    const foto = SITE + ver("assets/og.jpg"), altFoto = t("Adriana Alarcon Taxes LLC, impuestos en Austin, Texas", "Adriana Alarcon Taxes LLC, taxes in Austin, Texas");
    const social = `<meta property="og:type" content="website">
<meta property="og:site_name" content="${C.nombre}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE + (U[id] || "/")}">
<meta property="og:locale" content="${t("es_US", "en_US")}">
<meta property="og:locale:alternate" content="${t("en_US", "es_US")}">
<meta property="og:image" content="${foto}">
<meta property="og:image:secure_url" content="${foto}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${altFoto}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${titulo}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${foto}">
<meta name="twitter:image:alt" content="${altFoto}">`;
    const html = `<!doctype html>
<!-- Generado por src/build.mjs. Edita ese archivo, no este. -->
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
${url ? `<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${es}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="x-default" href="${es}">
${social}
<script type="application/ld+json">${JSON.stringify(ld)}</script>` : `<meta name="robots" content="noindex">${id === "entrega" ? `\n<meta name="description" content="${desc}">\n${social}` : ""}`}
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/logo/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/logo/favicon-48.png" sizes="48x48">
<link rel="apple-touch-icon" href="/assets/logo/icono-180.png">
<link rel="preload" href="/assets/fonts/belleza.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("mov");innerHeight>=560&&document.documentElement.classList.add("cine");setTimeout(function(){window.__ok||document.documentElement.classList.remove("mov","cine")},3000)}</script>
<link rel="stylesheet" href="${ver("assets/css/estilos.css")}">
</head>
<body class="p-${id}">
<a class="saltar" href="#contenido">${t("Saltar al contenido", "Skip to content")}</a>
<header class="nav">
  <a class="nav__logo" href="${U.inicio}" aria-label="${C.nombre}, ${t("inicio", "home")}">${logoH}</a>
  <nav class="nav__menu" id="menu" aria-label="${t("Principal", "Main")}">
    ${NAV.map(([k, n]) => `<a href="${U[k]}"${k === id ? ' aria-current="page"' : ""}>${n}</a>`).join("\n    ")}
    <a class="nav__tel" href="tel:${C.telUrl}">${C.tel}</a>
    ${idioma(id)}
  </nav>
  ${btnWa("WhatsApp", "btn--nav")}
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${t("Abrir menú", "Open menu")}" data-abrir="${t("Abrir menú", "Open menu")}" data-cerrar="${t("Cerrar menú", "Close menu")}"><i></i><i></i></button>
</header>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie">
  <div class="pie__cols">
    <svg class="pie__logo" viewBox="0 0 590 304" role="img" aria-label="Adriana Alarcon"><g transform="translate(185 0)">${marca}</g><path class="m-p" fill-rule="evenodd" transform="translate(-11.5 236) scale(.25)" d="${letras}"/></svg>
    <ul>${S.map((s) => `<li><a href="${U.servicios}#${s.id}">${s.n}</a></li>`).join("")}</ul>
    <ul><li><a href="${waHola}" target="_blank" rel="noopener">WhatsApp ${C.tel}</a></li><li><a href="mailto:${C.correo}">${C.correo}</a></li><li>Austin, Texas</li><li><a href="${U.nosotros}">${t("Por qué elegirnos", "Why us")}</a></li><li><a href="${U.contacto}">${t("Contacto", "Contact")}</a></li></ul>
  </div>
  <div class="pie__fin"><p>© ${new Date().getFullYear()} ${C.nombre}</p><p>${t("La información de este sitio es general y no reemplaza una asesoría sobre tu caso.", "The information on this site is general and does not replace advice about your case.")}</p><p>${t("Diseñado por", "Designed by")} <a href="https://dgpglobalgroup.com" target="_blank" rel="noopener">DGP Global Group</a></p></div>
</footer>
<div class="rapida"><a href="tel:${C.telUrl}">${ic.tel}<span>${t("Llamar", "Call")}</span></a><a class="rapida__wa" href="${waHola}" target="_blank" rel="noopener">${ic.wa}<span>WhatsApp</span></a></div>
<a class="flota" href="${waHola}" target="_blank" rel="noopener" aria-label="${t("Escribir por WhatsApp", "Message on WhatsApp")}">${ic.wa}</a>
${["assets/vendor/gsap.min.js", "assets/vendor/ScrollTrigger.min.js", "assets/vendor/lenis.min.js", "assets/js/fechas.js", "assets/js/main.js"].map((f) => `<script src="${ver(f)}" defer></script>`).join("\n")}
<script type="application/json" id="textos-fechas">${JSON.stringify(Object.fromEntries(Object.entries(FECHA).map(([k, v]) => [k, L === "es" ? [v[0], v[2]] : [v[1], v[3]]])))}</script>
</body>
</html>
`;
    const f = id === "404" ? "404.html" : (U[id].slice(1) + "index.html");
    mkdirSync(dirname(join(root, f)), { recursive: true });
    writeFileSync(join(root, f), html);
    return url;
  }).filter(Boolean);
};

const urls = [...paginas("es"), ...paginas("en")];
writeFileSync(join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log("Listo:", urls.length, "páginas");
