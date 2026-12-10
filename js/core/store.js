/* =====================================================================
   CORE · estado y almacenamiento
   El formato de datos es EL MISMO que el de la web anterior, para que
   nadie pierda nada: mismas claves de localStorage y mismos campos.
   Los campos que esta versión todavía no usa (notas, lectura, etc.)
   se conservan tal cual al guardar.
   ===================================================================== */
var GUEST = 'anprovilla-v2', OLD = 'anprovilla-v1';
var SK = 'anprovilla-session', AK = 'anprovilla-accts', STK = 'anprovilla-style';
var KEY = GUEST, USER = '', UL = '';

function defaults() {
  return { streak: 0, best: 0, points: 0, last: '', hist: [], habits: [], owned: {}, reads: [], dl: [],
           notes: {}, ext: {}, extOrder: [], freeze: 0, hd: {}, ach: {} };
}
var S = defaults();

var Store = (function () {
  var lastJ = '', applying = false;

  function sjson() { var c = Object.assign({}, S); delete c.u; return JSON.stringify(c); }

  function load() {
    try {
      var r = localStorage.getItem(KEY);
      if (r) { S = Object.assign(defaults(), JSON.parse(r)); return; }
      var o = KEY === GUEST ? localStorage.getItem(OLD) : null;
      if (o) { /* datos de la primera versión de la web */
        var p = JSON.parse(o);
        S.streak = p.streak || 0; S.best = S.streak; S.points = p.points || 0; S.last = p.last || '';
        S.owned = p.owned || {};
        S.habits = (p.habits || []).map(function (h) { return { id: uid(), name: h.name, emoji: '🎯', done: h.done || '' }; });
        if (S.last) S.hist = [S.last];
      }
    } catch (e) {}
  }

  /* Cuánto "contenido" tiene un estado: sirve para no pisar datos buenos con datos vacíos */
  function score(d) {
    if (!d || typeof d !== 'object') return 0;
    return (d.points || 0) + (d.habits || []).length * 20 + (d.hist || []).length * 3 +
           (d.pb ? (d.pb.people || []).length * 5 + (d.pb.b || []).length * 5 : 0) + Object.keys(d.owned || {}).length * 10;
  }

  /* Copia local: solo se guarda la última */
  function backup(o, why) {
    try {
      if (!o || score(o) <= 0) return;
      var ks = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('anprovilla-backup-') === 0) ks.push(k); }
      ks.forEach(function (k) { localStorage.removeItem(k); });
      var c = Object.assign({}, o); c.bkwhy = why || '';
      localStorage.setItem('anprovilla-backup-' + Date.now(), JSON.stringify(c));
    } catch (e) {}
  }
  function lastBackup() {
    var best = null;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('anprovilla-backup-') === 0 && (!best || k > best.k)) best = { k: k, t: +k.slice(18), d: JSON.parse(localStorage.getItem(k)) };
      }
    } catch (e) {}
    return best;
  }

  function save() {
    try {
      var bd = 'anprovilla-bkday-' + KEY;
      if (localStorage.getItem(bd) !== T && score(S) > 0) { backup(S, 'diaria'); localStorage.setItem(bd, T); }
    } catch (e) {}
    if (!applying) { var j = sjson(); if (j !== lastJ) { S.u = Date.now(); lastJ = j; } }
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    if (window.Cloud) Cloud.push();
  }

  /* Sustituye todo el estado (al iniciar sesión, al sincronizar o al recuperar una copia) */
  function replace(data, opts) {
    opts = opts || {};
    applying = !!opts.silent;
    S = Object.assign(defaults(), data || {});
    if (opts.u !== undefined) S.u = opts.u;
    lastJ = opts.dirty ? '' : sjson();
    applying = false;
  }

  function setKey(k) { KEY = k; }

  return { load: load, save: save, score: score, backup: backup, lastBackup: lastBackup,
           replace: replace, setKey: setKey, sjson: sjson,
           setApplying: function (v) { applying = v; }, isApplying: function () { return applying; },
           markClean: function () { lastJ = sjson(); } };
})();

/* Atajos globales: el motor del pueblo usa save() y render() directamente */
function save() { Store.save(); }
