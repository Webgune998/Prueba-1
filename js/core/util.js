/* =====================================================================
   CORE · utilidades puras (sin estado, sin DOM salvo $)
   ===================================================================== */
var MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
var DAYS = ['D','L','M','X','J','V','S'];

function $(id) { return document.getElementById(id); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

function esc(t) {
  return String(t).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* Fechas en formato AAAA-MM-DD, en la hora local del usuario */
function ds(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function ago(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }
function pd(k) { return new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)); }
function fmtDay(k) { return parseInt(k.slice(8), 10) + ' de ' + MES[+k.slice(5, 7) - 1]; }

var T = ds(), Y = ds(ago(1));
/* Si la pestaña queda abierta pasada la medianoche, el día cambia */
function refreshToday() { var t = ds(); if (t !== T) { T = t; Y = ds(ago(1)); return true; } return false; }

function rnd01() {
  try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }
  catch (e) { return Math.random(); }
}
function uid() { return Math.random().toString(36).slice(2); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
