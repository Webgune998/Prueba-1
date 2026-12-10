/* =====================================================================
   CORE · nube (Firebase) y cuentas
   Mismas rutas que la web anterior:
     users/<uid>   = { d: JSON del estado, u: marca de tiempo }
     bk/<uid>/<día> = última copia de seguridad diaria
     premium/<uid> = true  o  { until: milisegundos }
   Sin Firebase (sin conexión), las cuentas funcionan en este dispositivo.
   ===================================================================== */
var FBCFG = {
  apiKey: 'AIzaSyBBQfw2vkS6842XZMQoeBLUzf3SDdywkm0',
  authDomain: 'anprovilla-f99da.firebaseapp.com',
  projectId: 'anprovilla-f99da',
  storageBucket: 'anprovilla-f99da.firebasestorage.app',
  messagingSenderId: '255337287867',
  appId: '1:255337287867:web:762c73f079809cb5ca599e',
  databaseURL: 'https://anprovilla-f99da-default-rtdb.europe-west1.firebasedatabase.app'
};

var Cloud = (function () {
  var auth = null, db = null, on = false, ok = false, pend = false, pushT = 0, unsub = null, plusOff = null, reason = '';

  try {
    if (!window.firebase || !window.firebase.auth) reason = 'no se pudo cargar Firebase (sin conexión o bloqueado)';
    else { firebase.initializeApp(FBCFG); auth = firebase.auth(); db = firebase.database ? firebase.database() : null; on = true; }
  } catch (e) { on = false; reason = String((e && e.message) || e); }

  function status(t, good) { App.status(t, good); }
  function timeout(p, ms) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () { rej({ code: 'tiempo agotado' }); }, ms);
      p.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); });
    });
  }

  /* ---------- escribir ---------- */
  function write() {
    var c = Object.assign({}, S); delete c.covers;
    return timeout(db.ref('users/' + USER).set({ d: JSON.stringify(c), u: S.u || 0 }), 8000)
      .then(function () { status('Guardado en la nube', true); },
            function (e) { status('No se guarda en la nube'); throw e; });
  }
  function push() {
    if (!on || !USER || !ok || Store.isApplying()) return;
    clearTimeout(pushT); pend = true;
    pushT = setTimeout(function () { pend = false; write().catch(function (e) { toast('No se pudo guardar en la nube: ' + ((e && e.code) || 'error')); }); }, 500);
  }
  function flush() {
    if (!on || !USER || !ok || !pend) return Promise.resolve();
    clearTimeout(pushT); pend = false;
    return write().catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
  window.addEventListener('pagehide', flush);

  /* ---------- escuchar cambios de otros dispositivos ---------- */
  function listen(id) {
    if (unsub) unsub();
    var ref = db.ref('users/' + id), cb = function (sn) {
      var d = sn.val(); if (!d || !d.d || (d.u || 0) <= (S.u || 0)) return;
      try {
        var n = JSON.parse(d.d);
        if (Store.score(S) > Store.score(n)) Store.backup(S, 'antes de sincronizar');
        Store.replace(n, { u: d.u, silent: true }); Store.save(); App.render();
      } catch (e) {}
    };
    ref.on('value', cb, function () {});
    unsub = function () { ref.off('value', cb); };
  }

  /* ---------- copia diaria en la nube (solo la última) ---------- */
  function dailyBackup(id, rv) {
    try {
      var f = 'anprovilla-cbk-' + id; if (localStorage.getItem(f) === T) return;
      db.ref('bk/' + id + '/' + T).set({ d: rv.d, u: rv.u || 0, t: Date.now() }).then(function () {
        localStorage.setItem(f, T);
        db.ref('bk/' + id).once('value').then(function (sn) {
          Object.keys(sn.val() || {}).sort().reverse().slice(1).forEach(function (k) { db.ref('bk/' + id + '/' + k).remove().catch(function () {}); });
        });
      }).catch(function () {});
    } catch (e) {}
  }
  function lastCloudBackup() {
    if (!on || !USER || !db) return Promise.reject({ code: 'sin sesión' });
    return db.ref('bk/' + USER).once('value').then(function (sn) {
      var v = sn.val() || {}, k = Object.keys(v).sort().reverse()[0];
      if (!k) return null;
      return { day: k, d: JSON.parse(v[k].d) };
    });
  }

  /* ---------- Plus ---------- */
  function listenPlus(id) {
    stopPlus(); if (!db) return;
    var r = db.ref('premium/' + id), cb = function (sn) {
      var v = sn.val();
      PLUS = !!(v === true || (v && typeof v === 'object' && (v.on === true || (v.until && v.until > Date.now()))));
      App.render();
    };
    r.on('value', cb, function () { PLUS = false; });
    plusOff = function () { r.off('value', cb); };
  }
  function stopPlus() { if (plusOff) { plusOff(); plusOff = null; } PLUS = false; }

  /* ---------- entrar y salir ---------- */
  function signedIn(u) {
    var guest = S, wasGuest = !USER;
    USER = u.uid; UL = u.email || u.displayName || 'usuario'; Store.setKey('anprovilla-u-' + u.uid); ok = false;
    App.render();
    if (!db) { Store.replace(null); Store.load(); App.render(); status('Falta la base de datos'); return; }
    status('Conectando…', true);
    timeout(db.ref('users/' + u.uid).once('value'), 8000).then(function (sn) {
      Store.setApplying(true);
      var local = null; try { local = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
      var rv = sn.val(), ex = !!(rv && rv.d), cu = ex ? (rv.u || 0) : -1;
      if (ex) dailyBackup(u.uid, rv);
      if (ex && !(local && (local.u || 0) > cu)) {
        var cs = null; try { cs = JSON.parse(rv.d); } catch (e) {}
        if (local && cs && Store.score(local) > Store.score(cs)) Store.backup(local, 'antes de cargar la nube');
        Store.replace(cs, { u: cu, silent: true });
      } else {
        Store.replace(local || (wasGuest ? guest : {}), { dirty: true, silent: true });
      }
      fixStreak();
      Store.setApplying(false); ok = true; status('Sincronizado', true);
      Store.save(); App.render(); listen(u.uid); listenPlus(u.uid);
    }).catch(function (e) {
      Store.setApplying(false); ok = false; Store.replace(null); Store.load(); App.render();
      status('No se puede leer la nube');
      toast('No se pudo leer la nube (' + ((e && e.code) || 'error') + '). Se muestran los datos de este dispositivo.');
    });
  }
  function signedOut() {
    if (unsub) { unsub(); unsub = null; }
    stopPlus(); ok = false; USER = ''; UL = ''; Store.setKey(GUEST); status('');
    Store.replace(null); Store.load(); fixStreak(); App.render();
  }
  if (on) auth.onAuthStateChanged(function (u) { if (u) signedIn(u); else if (USER) signedOut(); });

  /* ---------- cuentas locales (cuando Firebase no está disponible) ---------- */
  function accts() { try { return JSON.parse(localStorage.getItem(AK)) || {}; } catch (e) { return {}; } }
  function hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  function hashPw(pw, salt) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' }, k, 256); })
      .then(hex);
  }
  function localSwitch(email) {
    USER = email; Store.setKey(email ? 'anprovilla-u-' + email : GUEST);
    try { if (email) localStorage.setItem(SK, email); else localStorage.removeItem(SK); } catch (e) {}
    Store.replace(null); Store.load(); fixStreak(); Store.save(); App.render();
  }
  if (!on) { try { var sv = localStorage.getItem(SK); if (sv && accts()[sv]) { USER = sv; KEY = 'anprovilla-u-' + sv; } } catch (e) {} }

  var ERR = { 'auth/email-already-in-use': 'Ya existe una cuenta con ese correo. Inicia sesión.', 'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/wrong-password': 'Contraseña incorrecta.', 'auth/user-not-found': 'No existe ninguna cuenta con ese correo.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.', 'auth/invalid-email': 'Escribe un correo válido.',
    'auth/network-request-failed': 'Sin conexión. Inténtalo de nuevo.', 'auth/too-many-requests': 'Demasiados intentos. Espera un poco.',
    'auth/unauthorized-domain': 'Esta web no está autorizada en Firebase (Authentication > Configuración > Dominios autorizados).' };
  function errText(e) { return ERR[e && e.code] || ('Error: ' + ((e && e.code) || 'desconocido')); }

  /* Entrar o crear cuenta con correo. Devuelve una promesa */
  function email(mode, em, pw) {
    if (on) return (mode === 'up' ? auth.createUserWithEmailAndPassword(em, pw) : auth.signInWithEmailAndPassword(em, pw)).catch(function (e) { throw errText(e); });
    if (!window.crypto || !crypto.subtle) return Promise.reject('Tu navegador no permite crear cuentas aquí.');
    var A = accts();
    if (mode === 'up') {
      if (A[em]) return Promise.reject('Ya existe una cuenta con ese correo. Inicia sesión.');
      var salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      return hashPw(pw, salt).then(function (h) { A[em] = { s: salt, h: h }; localStorage.setItem(AK, JSON.stringify(A)); localSwitch(em); });
    }
    if (!A[em]) return Promise.reject('No existe ninguna cuenta con ese correo.');
    return hashPw(pw, A[em].s).then(function (h) { if (h !== A[em].h) throw 'Contraseña incorrecta.'; localSwitch(em); });
  }
  function google() {
    if (!on) return Promise.reject('Google no está disponible ahora mismo: ' + (reason || 'sin conexión'));
    var gp = new firebase.auth.GoogleAuthProvider();
    return auth.signInWithPopup(gp).catch(function (e) {
      var c = e && e.code;
      if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment') { auth.signInWithRedirect(gp); return; }
      if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return;
      throw errText(e);
    });
  }
  function signOut() {
    if (on) return flush().then(function () { return auth.signOut(); });
    localSwitch(''); return Promise.resolve();
  }

  return { push: push, flush: flush, email: email, google: google, signOut: signOut,
           lastCloudBackup: lastCloudBackup, enabled: function () { return on; } };
})();
