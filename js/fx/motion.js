/* =====================================================================
   FX · movimiento de la interfaz
   - Títulos que entran letra a letra
   - Elementos que aparecen al hacer scroll
   - Scroll suave con rueda (solo escritorio)
   - Botones magnéticos y cursor con anillo
   Todo se apaga si el usuario pide menos movimiento.
   ===================================================================== */
var Motion = (function () {
  var io = null;

  /* Divide un título en palabras y letras para animarlo */
  function split(el) {
    if (!el || el.dataset.split === el.textContent) return;
    var txt = el.textContent, i = 0;
    el.setAttribute('aria-label', txt);
    el.innerHTML = txt.split(' ').map(function (w) {
      return '<span class="w" aria-hidden="true">' + w.split('').map(function (c) {
        return '<span class="c" style="--i:' + (i++) + '">' + esc(c) + '</span>';
      }).join('') + '</span>';
    }).join(' ');
    el.dataset.split = txt;
  }

  /* Aparición al entrar en pantalla */
  function reveal(root) {
    var els = $$('[data-reveal]', root);
    if (REDUCED || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    if (!io) io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e, k) {
      if (e.classList.contains('is-in')) return;
      e.style.setProperty('--d', (Math.min(k, 8) * 60) + 'ms'); io.observe(e);
    });
  }

  /* Scroll suave con la rueda del ratón */
  function smooth() {
    if (REDUCED || !window.matchMedia('(pointer:fine)').matches) return;
    var y = scrollY, cur = scrollY, run = false;
    function scrollable(el) {
      for (; el && el !== document.body; el = el.parentElement) {
        var s = getComputedStyle(el).overflowY;
        if ((s === 'auto' || s === 'scroll') && el.scrollHeight > el.clientHeight) return true;
      }
      return false;
    }
    window.addEventListener('wheel', function (e) {
      if (e.defaultPrevented || e.ctrlKey || document.body.classList.contains('lock') || scrollable(e.target)) return;
      e.preventDefault();
      if (!run) { y = cur = scrollY; }
      var max = document.documentElement.scrollHeight - innerHeight;
      y = clamp(y + (e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY), 0, max);
      if (!run) { run = true; requestAnimationFrame(step); }
    }, { passive: false });
    function step() {
      cur += (y - cur) * .12;
      if (Math.abs(y - cur) < .5) { cur = y; run = false; }
      window.scrollTo(0, cur);
      if (run) requestAnimationFrame(step);
    }
    window.addEventListener('scroll', function () { if (!run) y = cur = scrollY; }, { passive: true });
  }

  /* Cursor con anillo y botones magnéticos */
  function cursor() {
    if (REDUCED || !window.matchMedia('(pointer:fine)').matches) return;
    var ring = $('cursor'); ring.hidden = false;
    var x = -100, y = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      var it = e.target.closest && e.target.closest('a,button,[data-magnetic],input,select,label,canvas#world');
      ring.classList.toggle('big', !!it && !(it.tagName === 'CANVAS' && it.style.cursor !== 'pointer'));
      var m = e.target.closest && e.target.closest('[data-magnetic]');
      $$('[data-magnetic].mg').forEach(function (b) { if (b !== m) { b.classList.remove('mg'); b.style.transform = ''; } });
      if (m) {
        var r = m.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        m.classList.add('mg'); m.style.transform = 'translate(' + dx * .22 + 'px,' + dy * .3 + 'px)';
      }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { ring.style.opacity = 0; });
    document.addEventListener('pointerenter', function () { ring.style.opacity = ''; });
    (function loop() {
      rx += (x - rx) * .2; ry += (y - ry) * .2;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* Números que cuentan hasta su valor */
  function count(el, to) {
    var from = +(el.dataset.v || 0); el.dataset.v = to;
    if (REDUCED || from === to) { el.textContent = to; return; }
    var t0 = performance.now(), d = 700;
    (function f(n) {
      var k = Math.min(1, (n - t0) / d), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  return { split: split, reveal: reveal, smooth: smooth, cursor: cursor, count: count };
})();
