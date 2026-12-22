/* Fechas de impuestos: se calculan solas cada año (mueven fines de semana y feriados).
   Lo usan el navegador y src/build.mjs. */
(function (g) {
  var D = function (y, m, d) { return new Date(Date.UTC(y, m, d)); };
  // Día de la Emancipación (Washington D. C.): mueve la fecha de abril
  function emancipacion(y) { var d = D(y, 3, 16), w = d.getUTCDay(); return D(y, 3, w === 6 ? 15 : w === 0 ? 17 : 16).getTime(); }
  // Día de Martin Luther King: tercer lunes de enero
  function mlk(y) { var w = D(y, 0, 1).getUTCDay(); return D(y, 0, 1 + ((8 - w) % 7) + 14).getTime(); }
  function habil(d) {
    var y = d.getUTCFullYear();
    while (d.getUTCDay() % 6 === 0 || d.getTime() === emancipacion(y) || d.getTime() === mlk(y)) d = new Date(d.getTime() + 864e5);
    return d;
  }
  var REGLAS = [[0, 15, "q4"], [0, 31, "w2"], [2, 15, "pass"], [3, 15, "abril"], [4, 15, "texas"], [5, 15, "q2"], [8, 15, "sept"], [9, 15, "oct"]];
  function hoy() { // fecha de Austin
    var p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date()).split("-");
    return D(+p[0], p[1] - 1, +p[2]);
  }
  function proximas(n, desde) {
    var h = desde || hoy(), out = [], y = h.getUTCFullYear();
    for (var a = y; a < y + 2; a++) REGLAS.forEach(function (r) {
      var f = habil(D(a, r[0], r[1]));
      if (f >= h) out.push({ id: r[2], fecha: f, dias: Math.round((f - h) / 864e5) });
    });
    return out.slice(0, n);
  }
  g.Fechas = { proximas: proximas };
})(typeof window !== "undefined" ? window : globalThis);
