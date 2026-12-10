/* =====================================================================
   CORE · reglas del juego (sin DOM)
   Puntos, racha, día de descanso, hábitos, tienda y Plus.
   ===================================================================== */

/* ---------- Plus ---------- */
var PLUS = false;                       /* lo activa la nube (premium/<uid>) */
function pbx(n) { return PLUS ? n * 2 : n; } /* Plus gana el doble de monedas en el pueblo */

/* ---------- Tienda ---------- */
var ITEMS = [
  { id: 'a', e: '🏅', n: 'Insignia Constante', d: 'Luce la insignia dorada junto a tu nombre y gana +5 puntos extra cada día que entres. Para siempre.', c: 275, once: true },
  { id: 'b', e: '🍫', n: 'Capricho dulce', d: 'Date un gusto sin remordimientos.', c: 100 },
  { id: 'c', e: '🎬', n: 'Noche de película', d: 'Una noche libre para ver lo que quieras.', c: 125 },
  { id: 'f', e: '🧊', n: 'Protector de racha', d: 'Si un día se te olvida entrar, tu racha no se pierde. Se gasta solo. Puedes guardar hasta 3.', c: 80, frz: true },
  { id: 'g', e: '📚', n: 'Libro nuevo', d: 'Ese libro que tienes ganas de leer. Elígelo y estrénalo.', c: 50 },
  { id: 'j', e: '😴', n: 'Dormir sin despertador', d: 'Un día del fin de semana te levantas cuando tu cuerpo quiera.', c: 150 },
  { id: 'i', e: '📦', n: 'Cofre misterioso', d: 'Ábrelo y gana entre 10 y 150 puntos al azar. Uno al día.', c: 40, box: true },
  { id: 'h', e: '🎳', n: 'Plan con amigos', d: 'Una tarde de bolos, cine o lo que elijáis juntos.', c: 350 },
  { id: 'd', e: '🛋️', n: 'Día de descanso', d: '24 horas con todo hecho: los hábitos y la entrada diaria cuentan como cumplidos y te dan sus puntos.', c: 250, rest: true },
  { id: 'e', e: '🎁', n: 'Regalo sorpresa', d: 'Un regalo que tú eliges para ti.', c: 400 },
  { id: 'st_neon', e: '💠', n: 'Neón', d: 'Cyberpunk con brillo neón.', c: 25, st: 'neon' },
  { id: 'st_aurora', e: '🌌', n: 'Aurora', d: 'Cristal translúcido y luces de aurora.', c: 25, st: 'aurora' },
  { id: 'st_terminal', e: '💻', n: 'Terminal', d: 'Verde hacker con cursor parpadeante.', c: 25, st: 'terminal' },
  { id: 'st_synth', e: '🌇', n: 'Synthwave', d: 'Atardecer retrofuturista rosa y cian.', c: 25, st: 'synth' },
  { id: 'st_chrome', e: '🔷', n: 'Cromo', d: 'El único claro: azul eléctrico y metal.', c: 25, st: 'chrome' },
  { id: 'st_plasma', e: '🔥', n: 'Plasma', d: 'Panel de mandos naranja y rojo.', c: 25, st: 'plasma' }
];
var STYLE_NAMES = { '': 'Anochecer', neon: 'Neón', aurora: 'Aurora', terminal: 'Terminal', synth: 'Synthwave', chrome: 'Cromo', plasma: 'Plasma' };
var STYLE_PAL = { '': ['#10162e', '#ffb547', '#58c48c'], neon: ['#060a18', '#00e5ff', '#ff2bd6'], aurora: ['#0b0a1f', '#9d8cff', '#5ef2c0'],
  terminal: ['#03060a', '#b6ff3c', '#ffb000'], synth: ['#13002e', '#ff3d9a', '#2de2e6'], chrome: ['#e9eef7', '#2a5cff', '#ff5a1f'],
  plasma: ['#0a0605', '#ff6a00', '#ff2d3d'] };

var BOXP = [[10, 18], [15, 16], [25, 16], [30, 14], [50, 12], [60, 10], [75, 7], [100, 5], [150, 2]];
function boxRoll() { var r = rnd01() * 100; for (var i = 0; i < BOXP.length; i++) { r -= BOXP[i][1]; if (r < 0) return BOXP[i][0]; } return BOXP[0][0]; }

function itemById(id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; }
function soldOut(it) {
  return !!((it.once && S.owned[it.id]) || (it.frz && (S.freeze || 0) >= 3) || (it.rest && restOn()) || (it.box && S.boxDay === T));
}

/* ---------- Racha y entrada diaria ---------- */
function bonus() { return S.owned && S.owned.a ? 15 : 10; }

/* Al abrir la web: si faltaste días, se gastan protectores o la racha vuelve a 0 */
function fixStreak() {
  if (!S.last || S.last === T || S.last === Y) return 0;
  var miss = Math.round((pd(T) - pd(S.last)) / 864e5) - 1, f = S.freeze || 0;
  if (S.streak > 0 && miss > 0 && f >= miss) { S.freeze = f - miss; S.last = Y; return miss; }
  S.streak = 0; return 0;
}
function markDay() {
  S.streak = S.last === Y ? S.streak + 1 : 1;
  S.best = Math.max(S.best, S.streak);
  S.last = T;
  if (S.hist.indexOf(T) < 0) S.hist.push(T);
  S.hist = S.hist.slice(-400);
  S.tin = (S.tin || 0) + 1;
  var b = bonus(); S.points += b; return b;
}
function checkIn() { if (S.last === T) return 0; return markDay(); }

/* ---------- Día de descanso ---------- */
function restOn() { return !!(S.rest && Date.now() < S.rest.until); }
function restEnd() {
  var e = new Date(S.rest.until);
  return (ds(e) === ds() ? 'hoy' : 'mañana') + ' a las ' + e.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}
function applyRest() {
  if (!restOn()) return 0;
  var g = 0, dd = S.rest.d = S.rest.d || {};
  if (S.last !== T) g += markDay();
  schedToday().forEach(function (h) {
    if (!hDoneOn(h, T)) { (h.log = h.log || {})[T] = hGoal(h); h.done = T; S.points += 5; g += 5; if (S.pb) S.pb.coins += pbx(5); }
  });
  if (!dd[T]) dd[T] = 1;
  return g;
}

/* ---------- Hábitos ---------- */
var HWD = [[1, 'L'], [2, 'M'], [3, 'X'], [4, 'J'], [5, 'V'], [6, 'S'], [0, 'D']];
var FREE_HABITS = 2;
function hGoal(h) { return h.goal || 1; }
function hCnt(h, d) { return (h.log && h.log[d] !== undefined) ? h.log[d] : (h.done === d ? hGoal(h) : 0); }
function hDoneOn(h, d) { return hCnt(h, d) >= hGoal(h); }
function weekKeys() {
  var d = new Date(), wd = (d.getDay() + 6) % 7, r = [];
  for (var i = 0; i < 7; i++) r.push(ds(new Date(d.getFullYear(), d.getMonth(), d.getDate() - wd + i)));
  return r;
}
function hWeek(h) { return weekKeys().filter(function (k) { return hDoneOn(h, k); }).length; }
function hDays(h) { return h.days || [0, 1, 2, 3, 4, 5, 6]; }
function hToday(h) {
  if (h.fq === 'w') return hWeek(h) < (h.wn || 3) || hDoneOn(h, T);
  return hDays(h).indexOf(new Date().getDay()) > -1;
}
function schedToday() { return S.habits.filter(hToday); }
function doneToday() { return schedToday().filter(function (h) { return hDoneOn(h, T); }).length; }
function hStreak(h) {
  if (h.fq === 'w') return 0;
  var n = 0, i = hDoneOn(h, T) ? 0 : 1, dd = hDays(h);
  for (var g = 0; g < 400; g++, i++) {
    var d = ago(i); if (dd.indexOf(d.getDay()) < 0) continue;
    if (hDoneOn(h, ds(d))) n++; else break;
  }
  return n;
}
function hFreq(h) {
  if (h.fq === 'w') return (h.wn || 3) + ' veces por semana';
  var dd = hDays(h);
  if (dd.length === 7) return 'Todos los días';
  if (dd.length === 5 && dd.indexOf(0) < 0 && dd.indexOf(6) < 0) return 'De lunes a viernes';
  return HWD.filter(function (w) { return dd.indexOf(w[0]) > -1; }).map(function (w) { return w[1]; }).join(', ');
}
/* Cambia el recuento de hoy. Devuelve 'done', 'undone' o '' */
function hSet(h, c) {
  var g = hGoal(h), was = hDoneOn(h, T);
  c = clamp(c, 0, g * 3); h.log = h.log || {}; h.log[T] = c;
  var ks = Object.keys(h.log);
  if (ks.length > 420) { ks.sort(); ks.slice(0, ks.length - 420).forEach(function (k) { delete h.log[k]; }); }
  var now = hDoneOn(h, T);
  if (now && !was) { h.done = T; S.points += 5; if (S.pb) S.pb.coins += pbx(5); return 'done'; }
  if (was && !now) { h.done = ''; S.points = Math.max(0, S.points - 5); if (S.pb) S.pb.coins = Math.max(0, S.pb.coins - pbx(5)); return 'undone'; }
  return '';
}
/* Diploma de los 21 días: 250 monedas (el doble con Plus) */
function check21(h) {
  if (h.g21 || hStreak(h) < 21) return 0;
  h.g21 = T; var c = pbx(250);
  if (S.pb) S.pb.coins += c; else S.pbBank = (S.pbBank || 0) + c;
  return c;
}
function trackDay() {
  var s = schedToday().length, d = doneToday(); S.hd = S.hd || {}; var o = S.hd[T];
  if ((s || o) && (!o || o[0] !== d || o[1] !== s)) {
    S.hd[T] = [d, s];
    var ks = Object.keys(S.hd); if (ks.length > 800) { ks.sort(); delete S.hd[ks[0]]; }
  }
}

/* ---------- Extensiones ---------- */
var EXT = [
  { id: 'habitos', n: 'Hábitos', d: 'Crear y marcar hábitos. Cada hábito cumplido da 5 puntos.', ready: true },
  { id: 'pueblo', n: 'Pueblo', d: 'Construye un pueblo: cada día que entras llega un vecino y tus hábitos dan monedas.', ready: true },
  { id: 'lectura', n: 'Lectura', d: 'Registro de páginas leídas.', ready: false },
  { id: 'duolingo', n: 'Duolingo', d: 'Registro de lecciones de idiomas.', ready: false },
  { id: 'notas', n: 'Notas', d: 'Notas estilo iPhone, con fijadas, listas y contraseña. ✦ Plus', ready: false },
  { id: 'terminal', n: 'Terminal y juegos', d: 'Una terminal al estilo Windows con minijuegos.', ready: false },
  { id: 'futbol', n: 'Fútbol', d: 'Sigue a tu equipo y sus partidos.', ready: false }
];
function extOn(id) {
  return (id === 'terminal' || id === 'futbol') ? !!(S.ext && S.ext[id]) : (!S.ext || S.ext[id] !== false);
}
