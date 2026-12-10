/* =====================================================================
   APP · navegación, transiciones y pintado general
   Cada apartado se registra con App.page(id, { render, enter }).
   ===================================================================== */
var App = (function () {
  var pages = {}, cur, busy = false, booted = false;
  var ROUTES = [
    { id: 'hoy', n: 'Hoy', d: 'Tu día de un vistazo' },
    { id: 'habitos', n: 'Hábitos', d: 'Lo que haces cada día', ext: 'habitos' },
    { id: 'racha', n: 'Racha', d: 'Días seguidos sin fallar' },
    { id: 'pueblo', n: 'Pueblo', d: 'Tu pueblo crece contigo', ext: 'pueblo' },
    { id: 'tienda', n: 'Tienda', d: 'Gasta tus puntos' },
    { id: 'extensiones', n: 'Extensiones', d: 'Activa lo que uses' }
  ];
  function page(id, def) { pages[id] = def; }
  function route(id) { return ROUTES.filter(function (r) { return r.id === id; })[0]; }
  function enabled(r) { return !r.ext || extOn(r.ext); }
  function status(t, good) { var e = $('cst'); if (!e) return; e.textContent = t || ''; e.hidden = !t; e.classList.toggle('bad', !good); }

  /* tick diario: se ejecuta en cada pintado */
  function daily() {
    if (refreshToday()) fixStreak();
    var changed = false;
    if (restOn() && applyRest()) changed = true;
    if (S.pb && typeof pbDaily === 'function') {
      var nw = pbDaily();
      if (nw) { changed = true; setTimeout(function () { toast('Ha llegado ' + nw.p.n + ' desde ' + nw.p.c + ' al pueblo (+' + nw.inc + ' monedas)'); }, 900); }
    }
    trackDay();
    if (changed) Store.save();
  }

  function chrome() {
    $('tpoints').textContent = S.points || 0;
    $$('[data-account]').forEach(function (b) { b.textContent = USER ? 'Salir' : 'Entrar'; });
    $('muser').textContent = USER ? (UL || 'Sesión iniciada') : 'Sin cuenta: tus datos solo están en este dispositivo';
    var vis = ROUTES.filter(enabled);
    $('links').innerHTML = vis.filter(function (r) { return r.id !== 'extensiones'; }).map(function (r) {
      return '<a href="#' + r.id + '"' + (cur === r.id ? ' aria-current="page"' : '') + '>' + r.n + '</a>';
    }).join('');
    $('mlist').innerHTML = [{ id: '', n: 'Portada', d: 'Volver al principio' }].concat(vis).map(function (r) {
      return '<li><a href="#' + r.id + '" data-go="' + r.id + '"' + ((cur || '') === r.id ? ' aria-current="page"' : '') + '><span class="mn">' + r.n + '</span><span class="md">' + r.d + '</span></a></li>';
    }).join('');
    $$('[data-dock]').forEach(function (a) {
      var r = route(a.dataset.dock); a.hidden = !!r && !enabled(r);
      if (a.dataset.dock === cur) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function render() {
    if (!booted) return;
    daily(); chrome();
    var p = pages[cur || 'home']; if (p && p.render) p.render();
  }

  function target() {
    var h = (location.hash || '').slice(1), r = route(h);
    if (!r) return null;
    return enabled(r) ? h : 'extensiones';
  }
  function show(id) {
    var key = id || 'home';
    $$('.page').forEach(function (s) {
      var on = s.dataset.page === key;
      if (!on && !s.hidden) $$('[data-photo]', s).forEach(function (f) { f.classList.remove('in'); });
      s.classList.toggle('on', on); s.hidden = !on;
    });
    document.body.dataset.route = key; cur = id;
    var sec = $('s-' + key), h = sec && sec.querySelector('.ttl'); if (h && !h.querySelector('#rnum')) Motion.split(h);
    window.scrollTo(0, 0);
    render();
    if (pages[key] && pages[key].enter) pages[key].enter();
    Photos.scan(sec); Motion.reveal(sec);
    requestAnimationFrame(function () {
      document.body.classList.remove('leaving'); document.body.classList.add('entering');
      setTimeout(function () { document.body.classList.remove('entering'); }, 1600);
    });
    document.title = id ? route(id).n + ' · Anprovilla' : 'Anprovilla';
    onScroll();
  }
  function go() {
    var id = target();
    if (id === cur && booted) { closeMenu(); return; }
    closeMenu();
    if (!booted || REDUCED) { show(id); return; }
    if (busy) return; busy = true;
    document.body.classList.add('leaving');
    setTimeout(function () { busy = false; show(id); }, 460);
  }
  function nav(id) { location.hash = id ? '#' + id : ''; if (!id) go(); }

  function openMenu() {
    $('menu').hidden = false; requestAnimationFrame(function () { document.body.classList.add('menu-open'); });
    $('mbtn').setAttribute('aria-expanded', 'true');
    setTimeout(function () { var a = $('mlist').querySelector('a'); if (a) a.focus(); }, 60);
  }
  function closeMenu() {
    if (!document.body.classList.contains('menu-open')) return;
    document.body.classList.remove('menu-open'); $('mbtn').setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!document.body.classList.contains('menu-open')) $('menu').hidden = true; }, 500);
  }
  function onScroll() {
    document.body.classList.toggle('scrolled', scrollY > 40);
    if (!cur) {
      var st = $('hstage'), p = clamp(scrollY / (st.offsetHeight - innerHeight), 0, 1);
      $('hphoto').style.setProperty('--hp', p.toFixed(3)); $('hcopy').style.setProperty('--hp', p.toFixed(3));
      document.querySelector('.scrollhint').style.setProperty('--hp', p.toFixed(3));
      Background.dim(.55 + p * .45);
    } else Background.dim(1);
  }

  function boot() {
    booted = true;
    window.addEventListener('hashchange', go);
    $('mbtn').addEventListener('click', function () { document.body.classList.contains('menu-open') ? closeMenu() : openMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-go]'); if (a && a.getAttribute('href') === (location.hash || '#')) closeMenu(); });
    $('menu').addEventListener('click', function (e) { if (e.target.id === 'menu') closeMenu(); });
    function mprev(e) { var a = e.target.closest && e.target.closest('[data-go]'); if (!a) return; $$('#menu .mbg img').forEach(function (i) { i.classList.toggle('on', i.dataset.for === a.dataset.go); }); }
    $('mlist').addEventListener('pointerover', mprev); $('mlist').addEventListener('focusin', mprev);
    window.addEventListener('scroll', onScroll, { passive: true });
    go();
  }
  return { page: page, render: render, nav: nav, boot: boot, status: status, current: function () { return cur; } };
})();
function render() { App.render(); }
