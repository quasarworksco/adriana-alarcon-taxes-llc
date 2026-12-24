// Colección de flyers 3D de /entrega. Medidas en pulgadas sobre la hoja con sangrado (8.75 x 11.25).
// Los fondos de assets/entrega/arte salen de src/escenas.py (Blender); aquí van las personas recortadas y el texto, que queda vectorial.
export const coleccion = (t, { TEL, WEB, qr }) => {
  const A = (n) => `/assets/entrega/arte/${n}.webp`;
  const F = (c, fondo, claro, h1, resto, pie, cta) => [8.5, 11, `<div class="v ${c}${claro ? " v--claro" : ""}"><img class="v__f" src="${A(fondo)}"><img class="v__l" src="/assets/logo/logo${claro ? "" : "-blanco"}.svg"><h1>${h1}</h1>${resto}<footer class="v__p"><div><p>${pie}</p><b>${cta}</b><strong>${TEL}</strong><span>${WEB}</span></div>${qr}</footer></div>`];
  const wa = t("Escríbenos por WhatsApp o llama", "Message us on WhatsApp or call");
  return {
    [t("flyer-15-de-abril", "flyer-april-15")]: F("v-abril", t("abril", "april"), 0, t("Tu declaración,<br>lista antes del<br>15 de abril", "Your tax return,<br>ready before<br>April 15"), "", t("Preparamos tus impuestos personales y corporativos en Austin, Texas.", "We prepare personal and business taxes in Austin, Texas."), wa),
    [t("flyer-familias", "flyer-families")]: F("v-familia", "familia", 0, t("Cada hijo cuenta<br>en tus taxes", "Every child counts<br>on your taxes"), `<img class="v__q" src="${A("papa")}">`, t("Revisamos tu caso completo para incluir todos los créditos que la ley te permite.", "We review your whole case to include every credit the law allows you."), wa),
    [t("flyer-itin", "flyer-itin-number")]: F("v-itin", "itin", 1, t("Sin Seguro Social<br>también declaras", "No Social Security?<br>You can still file"), `<img class="v__q" src="${A("clienta")}">`, t("Te ayudamos a tramitar tu número ITIN junto con tu declaración.", "We help you apply for your ITIN together with your tax return."), wa),
    [t("flyer-1099", "flyer-1099-contractors")]: F("v-mil", "mil", 0, t("¿Trabajas por<br>tu cuenta?", "Work for<br>yourself?"), `<img class="v__q" src="${A("obra")}">`, t("Sumamos los gastos de tu trabajo, calculamos tus pagos estimados y presentamos tu declaración.", "We add up your work expenses, figure your estimated payments and file your return."), wa),
    [t("flyer-carta-irs", "flyer-irs-letter")]: F("v-carta", "carta", 1, t("¿Te escribió<br>el IRS?", "Did the IRS<br>write to you?"), "", t("Leemos la carta contigo, revisamos el monto y buscamos un convenio que puedas cumplir.", "We read the letter with you, check the amount and look for an agreement you can keep."), t("Escríbenos hoy por WhatsApp", "Message us on WhatsApp today")),
    [t("flyer-abre-tu-empresa", "flyer-start-your-company")]: F("v-torres", "torres", 1, t("¿Cuál le conviene<br>a tu negocio?", "Which one fits<br>your business?"), "", t("Cada una paga impuestos distinto. Vemos tus números, elegimos contigo y la abrimos.", "Each one is taxed differently. We look at your numbers, choose with you and set it up."), wa),
  };
};
export const cssColeccion = `@font-face{font-family:HankenX;src:url(/assets/fonts/hanken-grotesk.woff2);font-weight:100 900}.v{background:#0b0b9a;color:#fff}.v--claro{color:var(--marino)}.v__f{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.v__l{position:absolute;left:.625in;top:.55in;width:1.55in}
.v h1{position:absolute;left:.6in;top:1.5in;font:900 62pt/.96 HankenX;letter-spacing:-.045em;white-space:nowrap;text-wrap:nowrap}.v--claro h1{color:var(--azul)}
.v__q{position:absolute}
.pz .v__p{left:0;right:0;bottom:0;height:2.6in;padding:0 .625in .6in;background:none;color:inherit;align-items:flex-end;gap:.4in}
.v__p p{font-size:14pt;line-height:1.34;max-width:5.3in;margin-bottom:.15in;text-wrap:balance}.pz .v__p b{font-size:10.5pt;font-weight:600}.pz .v__p strong{font:900 34pt/1.05 HankenX;letter-spacing:-.035em;margin:.02in 0 .05in;white-space:nowrap}.pz .v__p span{font-size:12pt;font-weight:600}
.pz .v__p .qr{flex:none;width:1.42in;height:1.42in;padding:.11in;border-radius:.1in}
.v-familia .v__p,.v-mil .v__p,.v-itin .v__p{height:2.95in;clip-path:polygon(0 .55in,100% 0,100% 100%,0 100%)}
.pz .v-familia .v__p,.pz .v-mil .v__p{background:#fff;color:var(--marino)}.v-familia .v__p strong,.v-mil .v__p strong{color:var(--azul)}.pz .v-itin .v__p{background:var(--azul);color:#fff}
.v-familia .qr,.v-mil .qr{box-shadow:0 0 0 1px var(--linea)}
.v-familia .v__q{width:6.35in;left:0;top:2.1in}.v-itin .v__q{width:9.6in;left:-.5in;top:4.5in}.v-mil .v__q{width:5in;left:1.9in;top:4.7in}
.v-familia h1{font-size:66pt}.v-mil h1{font-size:70pt;top:1.4in}.v-carta h1{font-size:82pt;top:1.4in}.v-torres h1{font-size:60pt;top:1.45in}`;
