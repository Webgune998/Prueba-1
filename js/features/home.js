/* =====================================================================
   APARTADO · Portada
   ===================================================================== */
App.page('home', {
  render: function () {
    var n = schedToday().length, d = doneToday(), s = S.streak || 0;
    $('hstat').innerHTML = '<span><b>' + plural(s, 'día', 'días') + '</b> de racha</span>' +
      (extOn('habitos') ? '<span><b>' + d + ' de ' + n + '</b> hábitos hoy</span>' : '') +
      '<span><b>' + (S.points || 0) + '</b> puntos</span>';
    var b = $('hcheck'); b.disabled = S.last === T; b.textContent = S.last === T ? 'Hoy ya has entrado' : 'Entrar hoy · +' + bonus() + ' puntos';
    $('shoy').textContent = S.last === T ? 'Ya has entrado hoy. Mira qué te queda por hacer y sigue a tu ritmo.' : 'Entra cada día para sumar puntos y mantener tu racha. Un minuto basta.';
    $('shab').textContent = !S.habits.length ? 'Crea tu primer hábito. Cada uno que cumplas te da 5 puntos.' : n ? 'Hoy llevas ' + d + ' de ' + n + '. Cada hábito cumplido suma 5 puntos.' : 'Hoy no te toca ninguno. Mañana más.';
    $('snum').textContent = s; $('sdias').textContent = s === 1 ? 'día' : 'días';
    $('spb').textContent = S.pb ? 'Tu pueblo ya tiene ' + plural(S.pb.people.length, 'vecino', 'vecinos') + ' y ' + plural(S.pb.coins, 'moneda', 'monedas') + '.' : 'Funda tu pueblo, elige alcalde y míralo crecer cada día que entres.';
    $('stie').textContent = 'Tienes ' + plural(S.points || 0, 'punto', 'puntos') + '. Cámbialos por recompensas que tú eliges: una noche de película, un capricho o un día de descanso.';
    $('spb').closest('.story').hidden = !extOn('pueblo');
    $('shab').closest('.story').hidden = !extOn('habitos');
  }
});

/* Entrar hoy: lo usan la portada, Hoy y Racha */
function doCheckIn(btn) {
  var b = checkIn(); if (!b) return;
  Store.save(); App.render();
  var r = btn && btn.getBoundingClientRect();
  if (r) Celebrate.burst(r.left + r.width / 2, r.top + r.height / 2, 60);
  toast(S.streak > 1 ? '¡Racha de ' + S.streak + ' días! +' + b + ' puntos' : '¡Empiezas tu racha! +' + b + ' puntos');
}
$('hcheck').addEventListener('click', function () { doCheckIn(this); });
