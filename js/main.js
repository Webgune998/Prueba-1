/* =====================================================================
   ARRANQUE
   ===================================================================== */
(function () {
  try { document.documentElement.removeAttribute('data-style'); } catch (e) {}
  Store.load();
  var saved = fixStreak();
  if (saved) setTimeout(function () { toast('Tu protector de racha ha salvado tu racha (' + plural(saved, 'día', 'días') + ')'); }, 1600);
  Background.init();
  Photos.init();
  Motion.smooth();

  /* Pantalla de carga: solo la primera vez en cada sesión */
  var L = $('loader'), first = true;
  try { first = !sessionStorage.getItem('anprovilla-intro'); sessionStorage.setItem('anprovilla-intro', '1'); } catch (e) {}
  if (!first || REDUCED) { L.hidden = true; document.body.classList.add('ready', 'quick'); App.boot(); return; }
  setTimeout(function () { L.classList.add('out'); document.body.classList.add('ready'); App.boot(); setTimeout(function () { L.hidden = true; }, 900); }, 1700);
})();
