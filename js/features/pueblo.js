/* =====================================================================
   APARTADO · Pueblo (conecta el motor del juego con la app)
   ===================================================================== */
App.page('pueblo', {
  render: function () { renderPueblo(); },
  enter: function () { pbStart(); }
});
document.addEventListener('visibilitychange', function () { if (!document.hidden && App.current() === 'pueblo') pbStart(); });
