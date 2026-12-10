/* =====================================================================
   FX · fotos animadas
   Cada foto con data-photo se descubre al entrar en pantalla, se mueve
   un poco al hacer scroll y puede tener un efecto (data-fx):
     mist   niebla que pasa y luz de amanecer
     steam  vapor que sube (data-x, data-y = dónde está la taza)
     flame  la llama tiembla y suelta chispas (data-x, data-y)
     lights las luces del pueblo y las estrellas parpadean
     sweep  un reflejo de luz cruza despacio
     video  reproduce un vídeo una vez y se queda en el último fotograma
   ===================================================================== */
var Photos = (function () {
  var items = [], io = null, raf = 0;

  /* De coordenadas de la foto (0..1) a píxeles del lienzo, con object-fit: cover */
  function mapper(it) {
    var el = it.el, img = it.img, W = el.clientWidth, H = el.clientHeight;
    var iw = img.naturalWidth || 16, ih = img.naturalHeight || 9, s = Math.max(W / iw, H / ih) * (it.el.classList.contains('in') ? 1.08 : 1.2);
    var py = parseFloat(el.style.getPropertyValue('--py')) || 0, ox = (W - iw * s) / 2, oy = (H - ih * s) / 2 + py;
    return { W: W, H: H, s: s, x: function (fx) { return ox + fx * iw * s; }, y: function (fy) { return oy + fy * ih * s; } };
  }
  function fit(it) {
    var c = it.cv; if (!c) return;
    var d = Math.min(2, window.devicePixelRatio || 1), W = it.el.clientWidth, H = it.el.clientHeight;
    if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
    it.g.setTransform(d, 0, 0, d, 0, 0);
  }
  function glow(g, x, y, r, c, a) {
    var q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(' + c + ',' + a + ')'); q.addColorStop(1, 'rgba(' + c + ',0)');
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  /* ---------- efectos ---------- */
  var FX = {
    steam: function (it, t, dt, m) {
      var g = it.g, cx = m.x(+it.el.dataset.x || .3), cy = m.y(+it.el.dataset.y || .55), sc = m.s / 1.4;
      it.p = it.p || [];
      if (it.p.length < 40 && Math.random() < .6) it.p.push({ y: 0, x: (Math.random() - .5) * 30, l: 0, sp: 18 + Math.random() * 16, ph: Math.random() * 6, r: 6 + Math.random() * 6 });
      g.clearRect(0, 0, m.W, m.H);
      it.p = it.p.filter(function (p) {
        p.l += dt / 4.5; p.y -= p.sp * dt;
        if (p.l >= 1) return false;
        var x = cx + (p.x + Math.sin(p.ph + p.l * 6) * 14 * p.l) * sc, y = cy + p.y * sc, a = Math.sin(p.l * Math.PI) * .3;
        glow(g, x, y, (p.r + p.l * 30) * sc, '255,255,255', a); return true;
      });
    },
    flame: function (it, t, dt, m) {
      var g = it.g, cx = m.x(+it.el.dataset.x || .3), cy = m.y(+it.el.dataset.y || .4), sc = m.s;
      var fl = .78 + Math.sin(t * 9) * .09 + Math.sin(t * 23 + 1) * .06 + Math.sin(t * 3.1) * .08;
      g.clearRect(0, 0, m.W, m.H);
      g.fillStyle = 'rgba(0,0,0,' + Math.max(0, .32 - fl * .32).toFixed(3) + ')'; g.fillRect(0, 0, m.W, m.H);
      g.globalCompositeOperation = 'lighter';
      glow(g, cx, cy, 300 * sc * fl, '255,140,40', .26 * fl);
      glow(g, cx + Math.sin(t * 7) * 2 * sc, cy - 10 * sc, 60 * sc, '255,200,120', .22 * fl);
      it.p = it.p || [];
      if (it.p.length < 18 && Math.random() < .18) it.p.push({ x: cx + (Math.random() - .5) * 8 * sc, y: cy - 110 * sc, vx: (Math.random() - .5) * 14, vy: -24 - Math.random() * 30, l: 0 });
      it.p = it.p.filter(function (p) {
        p.l += dt / 2.6; p.x += p.vx * dt * sc; p.y += p.vy * dt * sc; if (p.l >= 1) return false;
        g.fillStyle = 'rgba(255,190,110,' + (1 - p.l).toFixed(2) + ')'; g.fillRect(p.x, p.y, 1.8 * sc + .6, 1.8 * sc + .6); return true;
      });
      g.globalCompositeOperation = 'source-over';
    },
    lights: function (it, t, dt, m) {
      var g = it.g; g.clearRect(0, 0, m.W, m.H);
      if (!it.pts) it.pts = findLights(it.img);
      g.globalCompositeOperation = 'lighter';
      it.pts.forEach(function (p, i) {
        var x = m.x(p.x), y = m.y(p.y);
        if (p.star) { var a = .25 + .5 * Math.max(0, Math.sin(t * (.8 + p.k) + i)); g.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')'; g.fillRect(x, y, 1.4, 1.4); return; }
        var f = .55 + .45 * Math.sin(t * (1.2 + p.k * 2) + i * 1.7);
        glow(g, x, y, (12 + p.k * 16) * m.s, '255,180,90', .55 * f);
      });
      g.globalCompositeOperation = 'source-over';
    },
    sweep: function (it, t, dt, m) {
      var g = it.g; g.clearRect(0, 0, m.W, m.H);
      var k = (t % 7) / 7, x = -m.W * .5 + k * m.W * 2;
      var q = g.createLinearGradient(x - 200, 0, x + 200, m.H * .4);
      q.addColorStop(0, 'rgba(255,240,220,0)'); q.addColorStop(.5, 'rgba(255,240,220,.18)'); q.addColorStop(1, 'rgba(255,240,220,0)');
      g.fillStyle = q; g.fillRect(0, 0, m.W, m.H);
    },
    mist: function (it, t, dt, m) {
      var g = it.g; g.clearRect(0, 0, m.W, m.H);
      for (var i = 0; i < 4; i++) {
        var y = m.y(.56 + i * .045), x = ((t * (8 + i * 4) + i * 400) % (m.W + 800)) - 400;
        var q = g.createRadialGradient(x, y, 0, x, y, m.W * .35);
        q.addColorStop(0, 'rgba(255,236,214,' + (.2 - i * .03) + ')'); q.addColorStop(1, 'rgba(255,236,214,0)');
        g.save(); g.scale(1, .25); g.fillStyle = q; g.beginPath(); g.arc(x, y * 4, m.W * .35, 0, 7); g.fill(); g.restore();
      }
      glow(g, m.x(.12), m.y(.58), m.W * .35, '255,190,140', .10 + Math.sin(t * .6) * .03);
    }
  };

  /* Busca los puntos de luz cálida de la foto del pueblo y añade estrellas en el cielo */
  function findLights(img) {
    var pts = [], i;
    try {
      var w = 224, h = Math.round(w * img.naturalHeight / img.naturalWidth), c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h); var d = x.getImageData(0, 0, w, h).data, cand = [];
      for (var y = 0; y < h; y++) for (var xx = 0; xx < w; xx++) {
        var o = (y * w + xx) * 4, r = d[o], gg = d[o + 1], b = d[o + 2];
        if (r > 215 && gg > 150 && b < 170 && r - b > 70) cand.push({ x: xx / w, y: y / h });
      }
      for (i = cand.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tt = cand[i]; cand[i] = cand[j]; cand[j] = tt; }
      cand.forEach(function (p) { if (pts.length < 70 && !pts.some(function (q) { return Math.abs(q.x - p.x) < .02 && Math.abs(q.y - p.y) < .02; })) pts.push({ x: p.x, y: p.y, k: Math.random() }); });
    } catch (e) {}
    if (!pts.length) for (i = 0; i < 40; i++) pts.push({ x: Math.random(), y: .55 + Math.random() * .4, k: Math.random() });
    for (i = 0; i < 60; i++) pts.push({ x: Math.random(), y: Math.random() * .38, k: Math.random(), star: 1 });
    return pts;
  }

  /* ---------- vídeo: se reproduce una vez y se queda en el final ---------- */
  function playVideo(it) {
    var v = it.el.querySelector('video'); if (!v || it.played) return;
    var list = (v.dataset.src || '').split('|').filter(Boolean), k = 0; if (!list.length) return;
    it.played = true;
    function next() { if (k >= list.length) { it.el.classList.add('novideo'); return; } v.src = list[k++]; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    v.addEventListener('error', next);
    v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true });
    v.addEventListener('ended', function () { v.pause(); });
    next();
  }

  /* ---------- bucle ---------- */
  var last = 0;
  function loop(ts) {
    raf = 0; var dt = Math.min(.05, last ? (ts - last) / 1000 : .016); last = ts; var t = ts / 1000, any = false;
    var vh = innerHeight;
    items.forEach(function (it) {
      if (!it.vis || !it.el.offsetParent) return;
      var r = it.el.getBoundingClientRect();
      if (!REDUCED) it.el.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * -.06).toFixed(1) + 'px');
      if (it.cv && FX[it.fx] && it.img.complete) { fit(it); FX[it.fx](it, t, dt, mapper(it)); }
      any = true;
    });
    if (any) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }

  function scan(root) {
    $$('[data-photo], .hero-photo', root).forEach(function (el) {
      if (el._ph) return;
      var it = { el: el, img: el.querySelector('img'), cv: el.querySelector('canvas.ov'), fx: el.dataset.fx || (el.querySelector('canvas.ov') || {}).dataset && el.querySelector('canvas.ov').dataset.fx, vis: false };
      if (it.cv) it.g = it.cv.getContext('2d');
      el._ph = it; items.push(it);
      if (io) io.observe(el); else { el.classList.add('in'); it.vis = true; }
    });
    kick();
  }
  function init() {
    if ('IntersectionObserver' in window) io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var it = e.target._ph; it.vis = e.isIntersecting;
        if (e.isIntersecting) { e.target.classList.add('in'); if (it.fx === 'video') playVideo(it); kick(); }
      });
    }, { threshold: .18 });
    scan(document);
    window.addEventListener('scroll', kick, { passive: true });
  }
  return { init: init, scan: scan, kick: kick };
})();
