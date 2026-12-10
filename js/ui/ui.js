/* =====================================================================
   UI · piezas compartidas: aviso, ventanas, celebración, Plus y cuenta
   ===================================================================== */
var toast = (function () {
  var t = 0;
  return function (m) {
    var el = $('toast'); el.textContent = m; el.classList.add('show');
    clearTimeout(t); t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  };
})();

var Modal = (function () {
  var open = null, back = null;
  function show(id) {
    if (open) hide();
    back = document.activeElement; open = $(id); open.hidden = false;
    requestAnimationFrame(function () { open.classList.add('in'); });
    var f = open.querySelector('[data-autofocus]') || open.querySelector('button, input');
    if (f) setTimeout(function () { f.focus(); }, 60);
  }
  function hide() {
    if (!open) return; var el = open; open = null; el.classList.remove('in');
    setTimeout(function () { el.hidden = true; }, REDUCED ? 0 : 260);
    if (back && back.focus) back.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) hide(); });
  document.addEventListener('click', function (e) {
    if (e.target.classList && e.target.classList.contains('dlg')) hide();
    if (e.target.closest && e.target.closest('[data-close]')) hide();
  });
  return { show: show, hide: hide };
})();

/* ---------- celebración: confeti + ventana ---------- */
var Celebrate = (function () {
  var cv, g, P = [], raf = 0;
  function size() { var r = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; g.setTransform(r, 0, 0, r, 0, 0); }
  function tick() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    P = P.filter(function (p) {
      p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= .009;
      if (p.l <= 0 || p.y > innerHeight + 20) return false;
      g.save(); g.globalAlpha = Math.min(1, p.l * 2); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
      return true;
    });
    raf = P.length ? requestAnimationFrame(tick) : 0;
  }
  function burst(x, y, n) {
    if (REDUCED) return;
    if (!cv) { cv = $('fx'); g = cv.getContext('2d'); }
    size();
    var css = getComputedStyle(document.documentElement), cols = [css.getPropertyValue('--sun'), css.getPropertyValue('--pri'), css.getPropertyValue('--ok'), '#ffffff'];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, v = 5 + Math.random() * 10;
      P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, w: 5 + Math.random() * 7, h: 3 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length].trim(), l: 1 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function show(icon, title, text) {
    $('wg').textContent = icon; $('wt').textContent = title; $('wd').textContent = text;
    Modal.show('win'); burst(innerWidth / 2, innerHeight * .42, 140);
  }
  return { show: show, burst: burst };
})();

/* ---------- Plus ---------- */
var PAYPAL_LINK = ''; /* Pega aquí tu enlace de PayPal, por ejemplo: 'https://paypal.me/tunombre' */
var PLUS_PRICES = [['m', '1,99 €', 'al mes', '1.99'], ['y', '14,99 €', 'al año', '14.99'], ['f', '9,99 €', 'Pase Fundador, para siempre', '9.99']];
var Plus = (function () {
  var sel = 'f';
  function cur() { return PLUS_PRICES.filter(function (p) { return p[0] === sel; })[0]; }
  function draw() {
    $('plprices').innerHTML = PLUS_PRICES.map(function (p) {
      return '<button type="button" data-plp="' + p[0] + '" aria-pressed="' + (p[0] === sel) + '"><b>' + p[1] + '</b><small>' + p[2] + '</small></button>';
    }).join('');
    $('plbuy').textContent = 'Pagar ' + cur()[1] + ' con PayPal';
  }
  function msg(m) { var e = $('plmsg'); e.innerHTML = m; e.hidden = !m; }
  function url() {
    var u = (PAYPAL_LINK || '').trim(); if (!u) return '';
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    if (/paypal\.me\/|paypalme\//i.test(u) && !/\/[0-9.]+(EUR)?\/?$/i.test(u)) u = u.replace(/\/+$/, '') + '/' + cur()[3] + 'EUR';
    return u;
  }
  function pay() {
    if (!(Cloud.enabled() && USER)) { msg('Primero <b>inicia sesión</b>. El Plus va unido a tu cuenta para que no lo pierdas.'); return; }
    var u = url();
    if (!u) { msg('Los pagos con PayPal se abrirán muy pronto. ¡Vuelve en unos días!'); return; }
    msg('Se ha abierto PayPal. Paga <b>' + cur()[1] + '</b> y escribe tu código en la nota. Activaremos tu Plus en menos de 24 horas.');
    var w = window.open(u, '_blank'); if (w) { try { w.opener = null; } catch (x) {} } else location.href = u;
  }
  function ask(why) {
    $('plwhy').textContent = PLUS ? 'Ya eres Plus. ¡Gracias por apoyar Anprovilla!' : (why || 'Desbloquea todo Anprovilla y apoya el proyecto.');
    draw(); msg(''); $('plbuy').hidden = PLUS; $('plprices').hidden = PLUS;
    $('plcode').innerHTML = USER && Cloud.enabled()
      ? 'Al pagar, <b>escribe este código en la nota del pago de PayPal</b>:<br><code>' + esc(USER) + '</code> <button type="button" class="link" id="plcopy">Copiar</button>'
      : '';
    Modal.show('plusw');
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var p = t.closest('[data-plp]'); if (p) { sel = p.dataset.plp; draw(); return; }
    if (t.id === 'plbuy') { pay(); return; }
    if (t.id === 'plcopy') { try { navigator.clipboard.writeText(USER); toast('Código copiado'); } catch (x) { toast('Copia el código a mano'); } return; }
    var b = t.closest('[data-plus]'); if (b) ask(b.dataset.plus || '');
  });
  return { ask: ask };
})();
function plusAsk(why) { Plus.ask(why); } /* lo usa el motor del pueblo */

/* ---------- Cuenta ---------- */
var Account = (function () {
  var mode = 'in';
  function setMode(m) {
    mode = m;
    $$('[data-amode]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.amode === m); });
    $('ago').textContent = m === 'up' ? 'Crear cuenta' : 'Entrar';
    $('apw').autocomplete = m === 'up' ? 'new-password' : 'current-password';
    $('aerr').textContent = '';
  }
  function open() {
    if (USER) {
      Cloud.signOut().then(function () { toast('Sesión cerrada'); });
      return;
    }
    setMode('in'); Modal.show('auth');
  }
  function go() {
    var em = $('aem').value.trim().toLowerCase(), pw = $('apw').value, er = $('aerr');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { er.textContent = 'Escribe un correo válido.'; return; }
    if (pw.length < 6) { er.textContent = 'La contraseña debe tener al menos 6 caracteres.'; return; }
    $('ago').disabled = true;
    Cloud.email(mode, em, pw).then(function () {
      Modal.hide(); $('apw').value = ''; toast(mode === 'up' ? 'Cuenta creada. ¡Bienvenido!' : 'Sesión iniciada');
    }, function (m) { er.textContent = m; }).then(function () { $('ago').disabled = false; });
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('[data-account]')) { open(); return; }
    var m = t.closest('[data-amode]'); if (m) { setMode(m.dataset.amode); return; }
    if (t.id === 'ago') { go(); return; }
    if (t.id === 'agg') { $('aerr').textContent = ''; Cloud.google().then(function (r) { if (r) { Modal.hide(); toast('Sesión iniciada'); } }, function (m) { $('aerr').textContent = m; }); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'apw') go(); });
  return { open: open };
})();
