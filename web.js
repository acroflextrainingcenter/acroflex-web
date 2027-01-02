// Datos y piezas compartidas de la web de Acroflex: horarios, mensualidades, pestañas y menú.
// Para cambiar un horario o un precio, se cambia aquí y se actualiza en todas las páginas.

const COMPRAR = "https://acroflex-reservas.vercel.app/comprar/";
const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const NOMBRES = { adultos: "Acroflex Jóvenes y Adultos", flexipower: "FlexiPower", teens: "Acroflex Teens", acrodance: "Acrodance", base: "Base Atleta" };

// Horarios vigentes desde el 4 de enero de 2027 (los mismos de _fuente/verano-turnos.json y del panel). Cada turno: [día 0=lunes, "inicio", "fin", intensivo?]
const HORARIOS = {
  adultos: {
    info: "<span><b>Acroflex Jóvenes y Adultos</b> · desde 14 años</span><span>Clases de <b>1 h 25 min</b> · intensivos de <b>2 h</b></span>",
    turnos: [
      [0, "8:30 am", "9:55 am"], [0, "11:30 am", "12:55 pm"], [0, "6:30 pm", "7:55 pm"],
      [1, "6:30 am", "7:55 am"], [1, "11:30 am", "12:55 pm"], [1, "7:00 pm", "8:25 pm"], [1, "8:30 pm", "9:55 pm"],
      [2, "8:30 am", "9:55 am"], [2, "11:30 am", "12:55 pm"], [2, "6:30 pm", "7:55 pm"],
      [3, "6:30 am", "7:55 am"], [3, "11:30 am", "12:55 pm"], [3, "7:00 pm", "8:25 pm"], [3, "8:30 pm", "9:55 pm"],
      [4, "11:30 am", "12:55 pm"],
      [5, "7:30 am", "8:55 am"], [5, "10:30 am", "11:55 am"], [5, "6:00 pm", "7:25 pm"],
      [6, "9:30 am", "11:30 am", true], [6, "11:30 am", "1:30 pm", true],
    ],
  },
  flexipower: {
    info: "<span><b>FlexiPower</b> · desde 15 años</span><span>Clases de <b>55 min</b> · intensivo los sábados</span>",
    turnos: [
      [0, "8:00 pm", "8:55 pm"],
      [1, "6:00 pm", "6:55 pm"],
      [2, "9:00 am", "9:55 am"], [2, "8:00 pm", "8:55 pm"],
      [3, "6:00 pm", "6:55 pm"],
      [4, "9:00 am", "9:55 am"],
      [5, "12:00 pm", "1:25 pm", true],
    ],
  },
  teens: {
    info: "<span><b>Acroflex Teens</b> · de 7 a 13 años</span><span>Clases de <b>1 h 25 min</b></span>",
    turnos: [
      [0, "10:00 am", "11:25 am"], [0, "5:00 pm", "6:25 pm"],
      [1, "10:00 am", "11:25 am"], [1, "4:30 pm", "5:55 pm"],
      [2, "10:00 am", "11:25 am"], [2, "5:00 pm", "6:25 pm"],
      [3, "10:00 am", "11:25 am"], [3, "4:30 pm", "5:55 pm"],
      [4, "10:00 am", "11:25 am"],
      [5, "9:00 am", "10:25 am"], [5, "4:30 pm", "5:55 pm"],
    ],
  },
  // en estos dos, cada turno es para una edad (último dato)
  acrodance: {
    info: "<span><b>Acrodance</b> · niños, jóvenes y adultos</span><span>Clases de <b>1 h 25 min</b></span>",
    turnos: [
      [0, "9:00 pm", "10:25 pm", false, "Jóvenes y adultos (14+)"],
      [1, "3:00 pm", "4:25 pm", false, "Niños (7 a 13 años)"],
      [2, "9:00 pm", "10:25 pm", false, "Jóvenes y adultos (14+)"],
      [3, "3:00 pm", "4:25 pm", false, "Niños (7 a 13 años)"],
      [4, "6:30 pm", "7:55 pm", false, "Mixto: niños, jóvenes y adultos"],
    ],
  },
  base: {
    info: "<span><b>Base Atleta</b> · niños, jóvenes y adultos</span><span>Clases de <b>55 min</b></span>",
    turnos: [
      [0, "4:00 pm", "4:55 pm", false, "Niños (7 a 13 años)"],
      [1, "8:00 am", "8:55 am", false, "Jóvenes y adultos (14+)"],
      [2, "4:00 pm", "4:55 pm", false, "Niños (7 a 13 años)"],
      [3, "8:00 am", "8:55 am", false, "Jóvenes y adultos (14+)"],
      [6, "8:30 am", "9:25 am", false, "Jóvenes y adultos (14+)"],
    ],
  },
};

// Estos horarios son de enero y febrero; desde marzo pueden cambiar (Camila, 1-ene-2027). El aviso se retira solo al terminar febrero.
const AVISO_MESES = Date.now() <= Date.parse("2027-02-28T23:59:59-05:00")
  ? '<p class="meses"><b>📅 Horarios de enero y febrero</b><span>Desde marzo pueden cambiar.</span></p>' : "";

const PRECIOS = {
  adultos: {
    planes: [
      { slug: "acroflex-4", n: 4, precio: 190, freq: "1 vez por semana" },
      { slug: "acroflex-8", n: 8, precio: 330, freq: "2 veces por semana", top: true },
      { slug: "acroflex-12", n: 12, precio: 470, freq: "3 veces por semana" },
    ],
    suelta: { slug: "clase-suelta-acroflex", precio: 55, dura: "1 h 25 min" },
    extra: { titulo: "Intensivo de domingo", dura: "2 horas", precio: 260, suelta: 70, slug: "acroflex-intensivo-4", slug2: "clase-suelta-acroflex-intensivo" },
  },
  flexipower: {
    planes: [
      { slug: "flexipower-4", n: 4, precio: 170, freq: "1 vez por semana" },
      { slug: "flexipower-8", n: 8, precio: 290, freq: "2 veces por semana", top: true },
      { slug: "flexipower-12", n: 12, precio: 420, freq: "3 veces por semana" },
    ],
    suelta: { slug: "clase-suelta-flexipower", precio: 45, dura: "55 min" },
    extra: { titulo: "Intensivo de sábado", dura: "1 h 25 min", precio: 250, suelta: 65, slug: "flexipower-intensivo-4", slug2: "clase-suelta-flexipower-intensivo" },
  },
  teens: {
    planes: [
      { slug: "teens-4", n: 4, precio: 190, freq: "1 vez por semana" },
      { slug: "teens-8", n: 8, precio: 330, freq: "2 veces por semana", top: true },
      { slug: "teens-12", n: 12, precio: 470, freq: "3 veces por semana" },
    ],
    suelta: { slug: "clase-suelta-teens", precio: 55, dura: "1 h 25 min" },
  },
};

const hoy = (new Date().getDay() + 6) % 7; // 0 = lunes

// Cyber Wow (nov 2026): se prende y se apaga sola por fecha, hora Lima. Para verla antes: ?cyber=1 o #cyber=1
const CYBER = { inicio: "2026-11-03T20:00:00-05:00", fin: "2026-11-06T23:59:59-05:00", finTexto: "viernes 6 de noviembre" };
const enCyber = (() => {
  if (/cyber=1/.test(location.search + location.hash)) return true;
  const ahora = Date.now();
  return ahora >= Date.parse(CYBER.inicio) && ahora <= Date.parse(CYBER.fin);
})();
// descuento para estudiantes antiguos: 4 clases → S/ 15; 8 o 12 → S/ 25
const dctoCyber = (n) => (n >= 8 ? 25 : n >= 4 ? 15 : 0);

// Precios según quién mira: "nuevo" (paga matrícula la 1.ª vez) o "estudiante". Por defecto, nuevo.
let modo = "nuevo";
const MATRICULA = 50;
try { if (localStorage.getItem("af-modo") === "estudiante") modo = "estudiante"; } catch (e) {}
function htmlModo() {
  const b = (m, txt) => `<button type="button" data-modo="${m}" aria-pressed="${modo === m}">${txt}</button>`;
  return `<div class="modo" role="group" aria-label="¿Ya entrenas en Acroflex?">${b("nuevo", "Es mi primera vez")}${b("estudiante", "Ya soy estudiante")}</div>`;
}

// Packs de verano: son precios de cada curso, no un curso más (Camila, 1-ene-2027). Mismas reglas que verano.html y el sistema de compra.
const antesDe = (f) => Date.now() <= Date.parse(f + "T23:59:59-05:00");
const PACK_PROMO = antesDe("2027-01-03");
// 0 = clase suelta: va al final porque es la que menos queremos incentivar (Camila, 1-ene-2027)
const MESES = [1].concat(antesDe("2027-02-28") ? 2 : [], antesDe("2027-01-31") ? 3 : [], 0);
let meses = 1;
function dctoPack(n) {
  if (!PACK_PROMO) return 0;
  const tres = meses === 3;
  if (modo === "nuevo") return n === 4 ? (tres ? 10 : 0) : tres ? 20 : 10;
  return n === 4 ? (tres ? 40 : 20) : tres ? 60 : 40;
}
// total y ahorro de un pack (n = clases al mes)
function packDe(monto, n) {
  const nuevo = modo === "nuevo";
  const mat = nuevo && !PACK_PROMO ? MATRICULA : 0;
  const total = monto * meses - dctoPack(n) + mat;
  const regular = monto * meses + (nuevo ? MATRICULA : 0);
  return { total, regular, ahorro: regular - total, mat: !nuevo ? "" : mat ? `incluye matrícula S/ ${mat}` : "matrícula S/ 0" };
}
const urlPack = (slug) => `${COMPRAR}pack-${meses}-${slug}${modo === "nuevo" ? "?primera=1" : ""}`;
function htmlMeses() {
  return `<div class="af-meses"><div role="group" aria-label="¿Cuánto quieres comprar?">${MESES.map((m) => `<button type="button" data-meses="${m}" aria-pressed="${m === meses}">${m ? `${m} ${m === 1 ? "mes" : "meses"}` : "1 clase"}${m > 1 ? "<small>Pack verano</small>" : ""}</button>`).join("")}</div>
    <p class="af-meses-nota"${meses < 2 ? " hidden" : ""}>${PACK_PROMO ? "🔥 <b>Preventa hasta el domingo 3 de enero</b> · " : ""}Pago completo por adelantado</p></div>`;
}

function soles(n) { return "S/ " + (Number.isInteger(n) ? n : n.toFixed(2)); }

function htmlHorario(curso) {
  const h = HORARIOS[curso];
  const dias = DIAS.map((dia, i) => {
    const turnos = h.turnos.filter((t) => t[0] === i);
    if (!turnos.length) return ""; // solo los días con clase
    const horas = turnos.map((t) => `<button type="button" class="hora${t[3] ? " int" : ""}" data-curso="${curso}" data-dia="${dia}" data-hora="${t[1]}" data-fin="${t[2]}"${t[3] ? " data-int" : ""}>${t[1]}<small>${t[3] ? "Intensivo · " : ""}hasta ${t[2]}${t[4] ? `<em>${t[4]}</em>` : ""}</small></button>`).join("");
    return `<div class="dia${i === hoy ? " hoy" : ""}"><h4 role="heading" aria-level="3">${dia}${i === hoy ? "<small>Hoy</small>" : ""}</h4><div class="horas">${horas}</div></div>`;
  }).join("");
  return `${AVISO_MESES}<p class="horario-info">${h.info}</p><div class="semana">${dias}</div>`;
}

// Un solo selector (1 mes · 2 · 3 meses · 1 clase) cambia las mismas tarjetas: así los packs de verano no suman más información.
function precioPlan(pl) {
  if (meses > 1) {
    const p = packDe(pl.precio, pl.n);
    return `<div class="precio"><small>S/</small>${p.total}</div>
      <p class="cy-nuevo">total por ${meses} meses${p.mat ? ` · ${p.mat}` : ""}</p>
      ${p.ahorro > 0 ? `<span class="xclase">Ahorras S/ ${p.ahorro} <s>S/ ${p.regular}</s></span>` : ""}`;
  }
  if (modo === "estudiante") return enCyber
    ? `<div class="precio"><small>S/</small>${pl.precio - dctoCyber(pl.n)}<s class="cy-tach">S/ ${pl.precio}</s></div>
      <span class="cy-eti">🔥 Precio Cyber para estudiantes</span>`
    : `<div class="precio"><small>S/</small>${pl.precio}</div>
      <span class="xclase">${soles(Math.round(pl.precio / pl.n * 100) / 100)} por clase</span>`;
  return enCyber
    ? `<div class="precio"><small>S/</small>${pl.precio}<s class="cy-tach">S/ ${pl.precio + MATRICULA}</s></div>
      <span class="cy-eti">🔥 Matrícula gratis (antes S/ ${MATRICULA})</span>`
    : `<div class="precio"><small>S/</small>${pl.precio + MATRICULA}</div>
      <p class="cy-nuevo">S/ ${pl.precio} + matrícula S/ ${MATRICULA} (solo la primera vez)</p>`;
}
function htmlSuelta(titulo, sub, precio, slug) {
  return `
    <div class="plan suelta">
      <h3>${titulo}</h3>
      <div class="freq">${sub}</div>
      <div class="precio"><small>S/</small>${precio}</div>
      <span class="xclase" style="background:rgba(255,255,255,.12);color:#fff">Sin matrícula</span>
      <ul><li>15 días para usarla, desde tu compra</li></ul>
      <a class="btn" href="${COMPRAR + slug}">Comprar</a>
    </div>`;
}
function htmlPrecios(curso) {
  const p = PRECIOS[curso], x = p.extra;
  const cyber = enCyber
    ? `<div class="cy-aviso"><b>🔥 Cyber Wow · hasta el ${CYBER.finTexto}</b><span>${modo === "nuevo"
      ? "Tu matrícula <s>S/ 50</s> <b>S/ 0</b> en cualquier paquete."
      : "−S/ 15 en 4 clases y −S/ 25 en 8 o 12."} Se aplica solo al pagar.</span></div>`
    : "";
  const arriba = htmlModo() + cyber + htmlMeses();
  if (meses === 0) return `${arriba}<div class="planes">${htmlSuelta("Clase suelta", `⏱ 1 clase de <b>${p.suelta.dura}</b>`, p.suelta.precio, p.suelta.slug)}${x ? htmlSuelta(x.titulo, `⏱ 1 clase de <b>${x.dura}</b>`, x.suelta, x.slug2) : ""}</div>`;
  const plan = (pl) => `
    <div class="plan${pl.top ? " top-pick" : ""}">
      ${pl.top ? '<span class="tag">El más elegido</span>' : ""}
      <h3>${pl.titulo || `${pl.n} clases${meses > 1 ? " al mes" : ""}`}</h3>
      <div class="freq">${pl.freq}</div>
      ${precioPlan(pl)}
      <ul><li>${meses > 1 ? `${pl.n * meses} clases en total` : "Eliges tus horarios"}</li><li>${meses > 1 ? `${meses} meses desde tu 1.ª clase (máximo 31 de marzo)` : "1 mes desde tu 1.ª clase"}</li></ul>
      <a class="btn btn-orange" href="${meses > 1 ? urlPack(pl.slug) : COMPRAR + pl.slug}">Comprar</a>
    </div>`;
  const planes = x ? p.planes.concat({ titulo: x.titulo, slug: x.slug, n: 4, precio: x.precio, freq: `4 clases al mes de ${x.dura}` }) : p.planes;
  return `${arriba}<div class="planes">${planes.map(plan).join("")}</div>`;
}

// minutos desde las 0:00 de "8:30 pm"
function minutos(hora) {
  const [, h, m, ap] = hora.match(/(\d+):(\d+) (am|pm)/);
  return (Number(h) % 12 + (ap === "pm" ? 12 : 0)) * 60 + Number(m);
}

// Turnos que empiezan desde las 6 pm, para destacar que se puede entrenar después del trabajo.
function htmlNoche(cursos) {
  const abrev = DIAS.map((d) => d.slice(0, 3));
  let ultima = 0;
  const filas = cursos.map((curso) => {
    const porHora = {};
    HORARIOS[curso].turnos.filter((t) => minutos(t[1]) >= 18 * 60).forEach((t) => {
      ultima = Math.max(ultima, minutos(t[2]));
      (porHora[t[1]] = porHora[t[1]] || []).push(abrev[t[0]]);
    });
    const horas = Object.keys(porHora).sort((a, b) => minutos(a) - minutos(b))
      .map((h) => `<span><b>${h}</b> ${porHora[h].join(" · ")}</span>`).join("");
    return `<div class="noche-curso"><small>${NOMBRES[curso]}</small><div class="noche-horas">${horas}</div></div>`;
  }).join("");
  const fin = `${Math.floor(ultima / 60) % 12}:${String(ultima % 60).padStart(2, "0")} pm`;
  return `<p class="noche-titulo">🌙 Clases de noche hasta las <b>${fin}</b></p>${filas}<a class="noche-link" href="horarios.html">Ver todos los horarios →</a>`;
}

// <div data-bloque="horario|precio" data-curso="adultos" [data-tabs]></div>
// <div data-bloque="noche" data-curso="adultos,flexipower"></div>
function montarBloque(el) {
  const tipo = el.dataset.bloque;
  if (tipo === "noche") { el.innerHTML = htmlNoche(el.dataset.curso.split(",")); return; }
  let actual = el.dataset.curso || "adultos";
  const pintar = (curso) => { actual = curso; cuerpo.innerHTML = tipo === "horario" ? htmlHorario(curso) : htmlPrecios(curso); };
  const cuerpo = document.createElement("div");
  if (el.hasAttribute("data-tabs")) {
    const tabs = document.createElement("div");
    tabs.className = "tabs";
    tabs.setAttribute("role", "tablist");
    tabs.innerHTML = Object.keys(NOMBRES).map((c) =>
      `<button class="tab" role="tab" data-curso="${c}" aria-selected="${c === el.dataset.curso}">${NOMBRES[c]}</button>`).join("");
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab");
      if (!b) return;
      tabs.querySelectorAll(".tab").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      pintar(b.dataset.curso);
    });
    el.appendChild(tabs);
  }
  el.appendChild(cuerpo);
  el.repintar = () => pintar(actual);
  pintar(actual);
}

document.querySelectorAll("[data-bloque]").forEach(montarBloque);

function cuentaRegresiva(el) {
  const pintar = () => {
    const ms = Math.max(0, Date.parse(CYBER.fin) - Date.now());
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    el.textContent = ms ? `${d ? d + " d " : ""}${h} h ${String(m).padStart(2, "0")} min` : "¡Último momento!";
  };
  pintar();
  setInterval(pintar, 30000);
}

if (enCyber) {
  document.body.classList.add("cyber");
  const barra = document.createElement("a");
  barra.className = "cy-barra";
  barra.href = "paquetes.html";
  barra.innerHTML = `🔥 <b>CYBER WOW</b> · Nuevos: matrícula S/ 0 · Estudiantes: hasta −S/ 25 · Termina en <span data-cuenta></span> <u>Ver precios</u>`;
  document.body.prepend(barra);
  const portada = document.getElementById("cyber-portada");
  if (portada) portada.hidden = false;
  document.querySelectorAll("[data-cuenta]").forEach(cuentaRegresiva);
  // reloj grande de la portada: segundo a segundo
  document.querySelectorAll("[data-reloj]").forEach((reloj) => {
    const u = (k) => reloj.querySelector(`[data-u="${k}"]`);
    const dos = (n) => String(n).padStart(2, "0");
    const tic = () => {
      const ms = Math.max(0, Date.parse(CYBER.fin) - Date.now());
      const t = { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
      for (const k in t) {
        const el = u(k), v = dos(t[k]);
        if (el.textContent !== v) { el.textContent = v; el.classList.remove("cambia"); void el.offsetWidth; el.classList.add("cambia"); }
      }
      reloj.classList.toggle("ultimo-dia", ms < 864e5);
    };
    tic();
    setInterval(tic, 1000);
  });
}

// Tienda (Precios y horarios): cada paquete grupal muestra el precio según "nuevo" o "estudiante".
const tarjetas = [...document.querySelectorAll(".af-card")].map((card) => {
  const a = card.querySelector('a[href*="/comprar/"]');
  const slug = a ? a.href.split("/comprar/")[1] : "";
  const m = slug.match(/-(\d+)$/);
  const precio = card.querySelector(".af-precio");
  if (!m || !precio || /^(clase-suelta|1a1|particular|matricula)/.test(slug)) return null;
  const meta = card.querySelector(".af-meta");
  return { card, precio, a, slug, n: Number(m[1]), meta, metaOriginal: meta ? meta.innerHTML : "", original: precio.innerHTML, monto: Number(precio.textContent.replace(/[^0-9]/g, "")), dcto: dctoCyber(Number(m[1])) };
}).filter(Boolean);
function pintarPack(x) {
  const p = packDe(x.monto, x.n);
  x.precio.innerHTML = `S/ ${p.total}<small>total por ${meses} meses</small>`;
  const partes = [`${x.n * meses} clases en total`].concat(p.mat || []);
  x.precio.insertAdjacentHTML("afterend", `<p class="cy-tienda">${p.ahorro > 0 ? `<b>Ahorras S/ ${p.ahorro}</b> <s>S/ ${p.regular}</s><br>` : ""}${partes.join(" · ")}</p>`);
  if (x.meta) x.meta.textContent = `Vigencia: ${meses} meses desde tu primera clase (máximo 31 de marzo)`;
  x.a.href = urlPack(x.slug);
}
function pintarTienda() {
  document.querySelectorAll(".af-meses button").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.meses) === meses)));
  document.querySelectorAll(".af-meses-nota").forEach((p) => { p.hidden = meses < 2; });
  document.querySelectorAll(".af-card.es-suelta").forEach((c) => { c.hidden = meses !== 0; });
  tarjetas.forEach((x) => {
    x.card.hidden = meses === 0;
    x.card.querySelector(".cy-tienda")?.remove();
    x.precio.innerHTML = x.original;
    x.a.href = COMPRAR + x.slug;
    if (x.meta) x.meta.innerHTML = x.metaOriginal;
    if (meses > 1) return pintarPack(x);
    if (modo === "estudiante") {
      if (!enCyber || !x.dcto) return;
      x.precio.innerHTML = `S/ ${x.monto - x.dcto}<s class="cy-tach">S/ ${x.monto}</s>`;
      x.precio.insertAdjacentHTML("afterend", `<p class="cy-tienda">🔥 <b>Precio Cyber para estudiantes</b></p>`);
    } else if (enCyber) {
      x.precio.innerHTML = `S/ ${x.monto}<s class="cy-tach">S/ ${x.monto + MATRICULA}</s>`;
      x.precio.insertAdjacentHTML("afterend", `<p class="cy-tienda">🔥 <b>Matrícula gratis</b> (antes S/ ${MATRICULA})</p>`);
    } else {
      x.precio.innerHTML = `S/ ${x.monto + MATRICULA}<small>soles</small>`;
      x.precio.insertAdjacentHTML("afterend", `<p class="cy-tienda">S/ ${x.monto} + matrícula S/ ${MATRICULA} (solo la primera vez)</p>`);
    }
  });
}
if (tarjetas.length) {
  const primero = document.querySelector(".af-grupo");
  primero.insertAdjacentHTML("beforebegin", htmlModo());
  new Set(tarjetas.map((x) => x.card.closest(".af-grid"))).forEach((g) => g.insertAdjacentHTML("beforebegin",
    htmlMeses()));
  pintarTienda();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest(".af-meses [data-meses]");
  if (!b) return;
  // los botones se repiten en cada curso: lo tocado no se mueve de su sitio aunque cambie lo de arriba
  const y = b.getBoundingClientRect().top, conTeclado = b.matches(":focus-visible");
  meses = Number(b.dataset.meses);
  const bloque = b.closest('[data-bloque="precio"]');
  document.querySelectorAll('[data-bloque="precio"]').forEach((el) => el.repintar());
  pintarTienda();
  const nuevo = bloque ? bloque.querySelector(`[data-meses="${meses}"]`) : b; // en la página del curso el bloque se vuelve a dibujar
  if (bloque) nuevo.focus({ preventScroll: true, focusVisible: conTeclado });
  scrollBy({ top: nuevo.getBoundingClientRect().top - y, behavior: "instant" });
});

document.addEventListener("click", (e) => {
  const b = e.target.closest(".modo [data-modo]");
  if (!b || b.dataset.modo === modo) return;
  modo = b.dataset.modo;
  try { localStorage.setItem("af-modo", modo); } catch (err) {}
  document.querySelectorAll('[data-bloque="precio"]').forEach((el) => el.repintar && el.repintar());
  document.querySelectorAll(".modo [data-modo]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.modo === modo)));
  pintarTienda();
});

// Al tocar un horario: comprar o escribir por WhatsApp con ese horario ya escrito.
const PAGINA_CURSO = { adultos: "curso-jovenes-adultos.html", flexipower: "curso-flexipower.html", teens: "curso-teens.html", acrodance: "verano.html#acro", base: "verano.html#base" };
const NOMBRE_LARGO = { adultos: "Acroflex Jóvenes y Adultos", flexipower: "FlexiPower", teens: "Acroflex Teens", acrodance: "Acrodance", base: "Base Atleta" };

function urlComprar(curso) {
  if (document.querySelector(`.af-grupo#${curso}`)) return `#${curso}`; // en Precios y horarios: los paquetes están en la misma sección
  const aqui = document.querySelector(`[data-bloque="precio"][data-curso="${curso}"]`);
  return aqui && !aqui.hasAttribute("data-tabs") ? "#precios" : PAGINA_CURSO[curso].includes("#") ? PAGINA_CURSO[curso] : PAGINA_CURSO[curso] + "#precios";
}

function abrirHorario(b) {
  const curso = b.dataset.curso;
  const texto = `${NOMBRE_LARGO[curso]} · ${b.dataset.dia} ${b.dataset.hora}${b.hasAttribute("data-int") ? " (intensivo)" : ""}`;
  const wa = "https://wa.me/51993813336?text=" + encodeURIComponent(`Hola Acroflex 🤸 Me interesa el horario de ${texto}. ¿Hay cupo?`);
  let hoja = document.getElementById("hoja-horario");
  if (!hoja) {
    hoja = document.createElement("div");
    hoja.id = "hoja-horario";
    hoja.className = "hoja";
    hoja.setAttribute("role", "dialog");
    hoja.setAttribute("aria-modal", "true");
    document.body.appendChild(hoja);
    hoja.addEventListener("click", (e) => { if (e.target === hoja || e.target.closest("[data-cerrar]")) cerrarHoja(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarHoja(); });
  }
  hoja.innerHTML = `<div class="hoja-in">
      <button type="button" class="hoja-x" data-cerrar aria-label="Cerrar">×</button>
      <span class="kicker">Te interesa este horario</span>
      <h3>${NOMBRE_LARGO[curso]}</h3>
      <p class="hoja-hora">${b.dataset.dia} · ${b.dataset.hora} a ${b.dataset.fin}${b.hasAttribute("data-int") ? " · Intensivo" : ""}</p>
      <a class="btn btn-orange" href="${urlComprar(curso)}" data-cerrar>Ver precios y comprar</a>
      <a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener">Escribir por WhatsApp</a>
      <p class="hoja-nota">Al comprar tu paquete, eliges este horario al agendar tus clases.</p>
    </div>`;
  hoja.classList.add("abierta");
  hoja.querySelector(".btn-orange").focus();
}

function cerrarHoja() {
  const hoja = document.getElementById("hoja-horario");
  if (hoja) hoja.classList.remove("abierta");
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button.hora");
  if (b) abrirHorario(b);
});

// precios: al elegir la edad sale la lista de TODOS los cursos para esa edad; al tocar uno, se ve solo ese.
// Acrodance y Base Atleta tienen sus precios en verano.html, ya filtrados por curso.
const filtroEdad = document.querySelector("[data-edad]");
if (filtroEdad) {
  const ACRO = ["verano.html#acro", "Acrodance", "Nuevo · acrobacia y baile", "img/curso-acrodance.jpg"];
  const BASE = ["verano.html#base", "Base Atleta", "Nuevo · fuerza y movilidad", "img/curso-base-atleta-balon.jpg"];
  const COMUNES = [["#1a1", "Clases 1:1", "Solo tú con tu entrenadora", "img/g-asiste.jpg"]];
  const cursos = {
    teens: [["#teens", "Acroflex Teens", "Acrobacias desde cero", "img/tn-4.jpg"], ACRO, BASE, ...COMUNES],
    adultos: [["#adultos", "Acroflex Jóvenes y Adultos", "Acrobacias desde cero", "img/curso-adultos.jpg"], ["#flexipower", "FlexiPower", "Flexibilidad y fuerza · desde 15 años", "img/curso-flexipower.jpg"], ACRO, BASE, ...COMUNES],
  };
  const nota = filtroEdad.querySelector(".edad-nota");
  const lista = document.createElement("div");
  lista.className = "edad-cursos";
  lista.hidden = true;
  nota.before(lista);
  const volver = document.createElement("button");
  volver.type = "button";
  volver.className = "edad-volver";
  volver.textContent = "← Ver todos los cursos";
  let edad = "todo";
  const irA = (el) => el.scrollIntoView({ behavior: "smooth", block: "start" });
  const pintar = (curso) => {
    const ids = edad === "todo" ? null : cursos[edad].map((c) => c[0].slice(1)).concat("matricula");
    document.querySelectorAll(".af-grupo").forEach((g) => {
      g.hidden = curso ? g.id !== curso && g.id !== "matricula" : !!ids && !ids.includes(g.id);
    });
    document.querySelectorAll("[data-solo]").forEach((c) => { c.hidden = edad !== "todo" && c.dataset.solo !== edad; });
    if (curso) document.getElementById(curso).prepend(volver);
    else volver.remove();
  };
  const ver = (e) => {
    edad = e;
    filtroEdad.querySelectorAll("button[data-ver]").forEach((b) => {
      b.classList.toggle("activo", b.dataset.ver === edad);
      b.setAttribute("aria-pressed", b.dataset.ver === edad);
    });
    lista.hidden = nota.hidden = edad === "todo";
    if (edad !== "todo") {
      lista.innerHTML = `<p>${edad === "teens" ? "Cursos de 7 a 13 años" : "Cursos desde 14 años"}</p>` +
        cursos[edad].map(([h, n, t, f]) => `<a href="${h}"><img src="${f}" alt="" /><b>${n}</b><span>${t}</span></a>`).join("");
    }
    pintar();
  };
  filtroEdad.addEventListener("click", (e) => {
    const c = e.target.closest(".edad-cursos a");
    if (c) {
      const id = c.getAttribute("href");
      if (id[0] !== "#") return;
      e.preventDefault();
      pintar(id.slice(1));
      irA(document.getElementById(id.slice(1)));
      return;
    }
    const b = e.target.closest("[data-ver]");
    if (!b) return;
    e.preventDefault();
    ver(b.dataset.ver);
    if (edad !== "todo") irA(lista);
  });
  volver.addEventListener("click", () => { pintar(); irA(edad === "todo" ? filtroEdad : lista); });
}

// "Cada clase, paso a paso": foto grande que avanza sola, como las historias (Camila, 1-ene-2027).
// Sin JS quedan las cuatro tarjetas de siempre. La barra marca el tiempo: al terminar su animación, pasa al siguiente paso.
document.querySelectorAll(".clase-pasos").forEach((caja) => {
  const pasos = [...caja.querySelectorAll(".clase-paso")].map((p) => ({ foto: p.dataset.foto, t: p.querySelector("b").textContent, d: p.querySelector("span").textContent }));
  if (pasos.some((p) => !p.foto)) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  caja.className = "clase-viva";
  caja.innerHTML = `<div class="h-foto">${pasos.map((p, i) => `<figure><img src="${p.foto}" alt="" loading="lazy" decoding="async" /><figcaption><i aria-hidden="true">${i + 1}</i><b>${p.t}</b><span>${p.d}</span></figcaption></figure>`).join("")}
    ${quieto ? "" : '<button type="button" class="h-pausa" aria-label="Pausar"></button>'}<button type="button" class="h-sig" aria-label="Siguiente paso"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div>
    <div class="h-pasos" role="group" aria-label="Pasos de la clase">${pasos.map((p, i) => `<button type="button" aria-label="Paso ${i + 1}: ${p.t}"><em><u></u></em><b>${i + 1}. ${p.t}</b><span>${p.d}</span></button>`).join("")}</div>`;
  const fotos = [...caja.querySelectorAll("figure")], botones = [...caja.querySelectorAll(".h-pasos button")];
  let actual = -1, pausa = quieto;
  const ir = (n) => {
    actual = (n + pasos.length) % pasos.length;
    fotos.forEach((f, i) => { f.classList.toggle("ve", i === actual); f.setAttribute("aria-hidden", i !== actual); });
    botones.forEach((b, i) => {
      b.setAttribute("aria-pressed", i === actual);
      b.classList.toggle("hecho", i < actual);
      if (i === actual) { const u = b.querySelector("u"); u.style.animation = "none"; void u.offsetWidth; u.style.animation = ""; }
    });
  };
  const corre = (ve) => caja.classList.toggle("corre", ve && !pausa);
  let aLaVista = false;
  botones.forEach((b, i) => { b.addEventListener("click", () => ir(i)); b.addEventListener("animationend", () => ir(i + 1)); });
  caja.querySelector(".h-sig").addEventListener("click", () => ir(actual + 1));
  caja.querySelector(".h-pausa")?.addEventListener("click", (e) => {
    pausa = !pausa;
    caja.classList.toggle("en-pausa", pausa);
    e.currentTarget.setAttribute("aria-label", pausa ? "Continuar" : "Pausar");
    corre(aLaVista);
  });
  // tocar la foto pasa al siguiente; deslizar, al anterior o al siguiente
  const marco = caja.querySelector(".h-foto");
  let x0 = null;
  marco.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  marco.addEventListener("pointerup", (e) => {
    if (x0 === null || e.target.closest("button")) return;
    ir(actual + (e.clientX - x0 > 40 ? -1 : 1));
    x0 = null;
  });
  marco.addEventListener("pointercancel", () => { x0 = null; });
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; corre(aLaVista); }, { threshold: 0.35 }).observe(marco);
  ir(0);
});

// links con ancla a un curso (paquetes.html#teens, #horario-teens): los horarios se arman con JS y mueven la página,
// así que se vuelve a ubicar la sección sin animación (al cargar y otra vez cuando terminan de cargar las fotos)
const idAncla = location.hash && CSS.escape(decodeURIComponent(location.hash.slice(1)));
const ancla = idAncla && document.querySelector(`.af-grupo#${idAncla}, .af-horario#${idAncla}`);
if (ancla) {
  const ir = () => {
    document.documentElement.style.scrollBehavior = "auto";
    ancla.scrollIntoView({ block: "start" });
    document.documentElement.style.scrollBehavior = "";
  };
  ir();
  addEventListener("load", ir);
  setTimeout(ir, 800);
}

// menú en celular
const botonMenu = document.querySelector(".menu-btn");
if (botonMenu) {
  botonMenu.addEventListener("click", () => {
    const abierto = document.body.classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });
}

// avisos con fecha de fin: solo se ven hasta data-hasta (sin esto quedan ocultos)
document.querySelectorAll("[data-hasta]").forEach((el) => {
  el.hidden = Date.now() > Date.parse(el.dataset.hasta);
});

// Precios en pausa (Camila, 31-dic-2026): se esconden precios y botones de compra mientras se revisan.
// Para volver a mostrarlos: false aquí, y COMPRA_PAUSADA = false en acroflex-reservas (src/lib/compra-pausada.ts).
const PRECIOS_PAUSADOS = false;
if (PRECIOS_PAUSADOS) {
  const esconder = '[data-bloque="precio"],#v-chips-p,#v-precios .modo,#v-aviso,#v-tabla,#v-precios .nota,.v-curso em,.af-grupo .af-grid,#packs .packs';
  const css = document.createElement("style");
  css.textContent = `${esconder}{display:none!important}.pausa{background:#fff4e8;border:1px solid #ffd8a8;border-radius:16px;padding:18px 20px;margin:14px 0;color:#10142f}.pausa b{display:block;font-size:1.1rem;margin-bottom:4px}.pausa .btn{margin-top:12px}`;
  document.head.appendChild(css);
  const aviso = `<div class="pausa"><b>Estamos actualizando nuestros precios</b>Por ahora las compras por la web están en pausa. Escríbenos y te ayudamos a inscribirte.<br><a class="btn btn-orange" target="_blank" rel="noopener" href="https://wa.me/51993813336?text=${encodeURIComponent("Hola Acroflex 🤸 Quiero información de precios para inscribirme")}">Escribir por WhatsApp</a></div>`;
  const primerGrupo = document.querySelector(".af-grupo");
  if (primerGrupo) {
    primerGrupo.insertAdjacentHTML("beforebegin", aviso);
    if (primerGrupo.previousElementSibling?.previousElementSibling?.classList.contains("modo")) primerGrupo.previousElementSibling.previousElementSibling.remove();
  }
  document.querySelectorAll('[data-bloque="precio"],#v-tabla,#packs .packs').forEach((el) => el.insertAdjacentHTML("beforebegin", aviso));
}

/* ---------- Animaciones al bajar (Camila, 1-ene-2027) ----------
   Cada bloque entra cuando aparece en pantalla. Solo se esconde lo que está más abajo de lo visible; si el equipo pide
   menos movimiento, o el navegador es antiguo, la página se ve completa y quieta. */
(() => {
  if (!("IntersectionObserver" in window) || !Element.prototype.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ENTRADAS = {
    sube: { opacity: 0, translate: "0 56px" },
    dato: { translate: "0 34px" }, // precios y horarios: se mueven, pero nunca se esconden
    izq: { opacity: 0, translate: "-64px 0" },
    der: { opacity: 0, translate: "64px 0" },
    crece: { opacity: 0, scale: "0.86" },
    foto: { opacity: 0, scale: "1.12", clipPath: "inset(18% 12% 18% 12% round 28px)" },
  };
  const PIEZAS = {
    sube: ".sec-head,.curso,.resena,.v-cursos>*,.v-cgc>*,.af-grupo>h2,.af-note,.af-pago,.etapa,.clase-paso,.faq>details,.reglas,.extra,.local-datos,.cierre .wrap>*",
    dato: ".meses,.v-semana,.v-aviso,.v-precios,.v-chips,.af-card,.af-horario,[data-horario],[data-precios]",
    izq: ".cuidado,.ubica-card,.hero-2da .hero-in>div:first-child>:not(.logros-grid),.check-list>li",
    der: ".mapa,.hero-2da .hero-pics",
    crece: ".logro,.progreso-flecha",
    foto: ".local-galeria>figure,.aprende-fotos>figure,.seguro-pics>*",
  };
  const entra = (el, tipo, espera) => el.animate([ENTRADAS[tipo], {}], { duration: 750, delay: espera, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });

  const pendientes = new Map();
  const mira = new IntersectionObserver((vistas) => {
    vistas.filter((v) => v.isIntersecting && pendientes.has(v.target)).forEach((v, i) => {
      const el = v.target, tipo = pendientes.get(el);
      pendientes.delete(el); mira.unobserve(el);
      entra(el, tipo, Math.min(i, 5) * 95);
      el.classList.remove("an-espera");
    });
  }, { rootMargin: "0px 0px -9% 0px" });
  for (const [tipo, sel] of Object.entries(PIEZAS)) {
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      // lo que ya se ve, o lo que va dentro de otra pieza, no se esconde
      if (pendientes.has(el) || (r.height && r.top < innerHeight) || el.parentElement.closest(".an-espera")) continue;
      pendientes.set(el, tipo); if (tipo !== "dato") el.classList.add("an-espera"); mira.observe(el);
    }
  }
  addEventListener("beforeprint", () => { for (const el of pendientes.keys()) el.classList.remove("an-espera"); });

  // La portada entra al abrir la página
  const portada = document.querySelector(".ver:not([hidden])");
  if (portada && scrollY < 50) {
    // el título y la foto se mueven sin desaparecer, para que la portada se lea desde el primer instante
    portada.querySelector("h1")?.animate([{ translate: "0 44px", scale: "0.94" }, {}], { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" });
    portada.querySelector(".ver-foto")?.animate([{ scale: "1.1" }, {}], { duration: 1600, easing: "cubic-bezier(.2,.8,.2,1)" });
    portada.querySelectorAll(".ver-chip,.ver-lead,.ver-promo,.hero-ctas,.ver-lugar").forEach((el, i) => entra(el, "sube", 120 + i * 90));
    portada.querySelectorAll(".ver-cursos a").forEach((el, i) => entra(el, "sube", 450 + i * 80));
  }

  // Lo que se mueve junto con el dedo: barra de avance, título y fotos de la portada
  const barra = document.createElement("div");
  barra.className = "an-avance"; barra.setAttribute("aria-hidden", "true"); document.body.append(barra);
  const titulo = portada?.querySelector("h1"), anio = titulo?.querySelector("span"), fotoVer = portada?.querySelector(".ver-foto img");
  const fotos = [...document.querySelectorAll(".hero-pics figure,.p-hero-foto")];
  let pedido = 0;
  const mueve = () => {
    pedido = 0;
    const y = scrollY, alto = document.documentElement.scrollHeight - innerHeight;
    barra.style.scale = `${alto > 0 ? Math.min(1, y / alto) : 0} 1`;
    if (portada && y < portada.offsetHeight + 100) {
      const p = Math.min(1, y / portada.offsetHeight);
      if (titulo) titulo.style.translate = `${-p * 50}px 0`;
      if (anio) anio.style.translate = `${p * 130}px 0`;
      if (fotoVer) fotoVer.style.scale = String(1 + p * 0.28);
      portada.style.setProperty("--an-sol", `${p * 190}px`);
    }
    fotos.forEach((f, i) => {
      const r = f.getBoundingClientRect();
      if (r.bottom > -80 && r.top < innerHeight + 80) f.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) / innerHeight * (i % 2 ? -34 : 26)).toFixed(1)}px`;
    });
  };
  addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(mueve); }, { passive: true });
  mueve();
})();
