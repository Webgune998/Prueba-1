/* =====================================================================
   APARTADO · Tienda
   ===================================================================== */
(function () {
  function note(it, o) {
    if (it.rest && restOn()) return 'Activo hasta ' + restEnd();
    if (it.box) return S.boxDay === T ? 'Ya lo has abierto hoy. Vuelve mañana.' : (o ? 'Abiertos: ' + o : '');
    if (it.once && o) return 'Conseguida ✓ · +5 extra cada día';
    if (it.frz) return (S.freeze || 0) ? 'Tienes ' + S.freeze + ' de 3' : '';
    return o ? 'Canjeado ' + plural(o, 'vez', 'veces') : '';
  }

  App.page('tienda', {
    render: function () {
      $('tsub').textContent = 'Tienes ' + plural(S.points || 0, 'punto', 'puntos') + '. Ganas puntos entrando cada día y cumpliendo hábitos.';
      var items = ITEMS.filter(function (i) { return !i.st; }).sort(function (a, b) { return a.c - b.c; });
      $('shop').innerHTML = items.map(function (it) {
        var o = S.owned[it.id] || 0, so = soldOut(it), can = S.points >= it.c && !so, p = so ? 100 : Math.min(100, Math.round(S.points / it.c * 100));
        return '<article class="item' + (can ? ' can' : '') + (it.once ? ' gold' : '') + '" data-reveal>' +
          '<div class="ie" aria-hidden="true">' + it.e + '</div><h3>' + it.n + '</h3><p class="muted">' + it.d + '</p>' +
          '<div class="ifoot"><span class="price">' + it.c + ' puntos</span><span class="muted small">' + note(it, o) + '</span></div>' +
          '<div class="bar"><i style="width:' + p + '%"></i></div>' +
          '<button class="btn' + (can ? ' accent' : ' ghost') + '" data-buy="' + it.id + '"' + (can ? '' : ' disabled') + '>' +
          (so ? (it.box ? 'Mañana otra vez' : it.once ? 'Conseguida' : 'No disponible') : can ? 'Canjear' : 'Te faltan ' + (it.c - S.points)) + '</button></article>';
      }).join('');
      Motion.reveal($('shop'));
    }
  });

  /* Comprar: lo usan la tienda y los estilos */
  window.buyItem = function (it) {
    if (!it || soldOut(it) || S.points < it.c) return false;
    S.points -= it.c; S.owned[it.id] = (S.owned[it.id] || 0) + 1;
    var title = '¡' + it.n + '!', text = 'Te lo has ganado con tu constancia. Has gastado ' + it.c + ' puntos.';
    if (it.frz) { S.freeze = (S.freeze || 0) + 1; text = 'Si un día se te olvida entrar, tu racha queda a salvo. Has gastado ' + it.c + ' puntos.'; }
    if (it.rest) { S.rest = { until: Date.now() + 864e5, d: {} }; var gg = applyRest(); title = '¡Día de descanso!'; text = 'Es tu día de descanso, tómatelo para ti. Durante 24 horas todo cuenta como hecho' + (gg ? ' y ya has sumado +' + gg + ' puntos.' : '.'); }
    if (it.box) { var pz = boxRoll(); S.points += pz; S.boxDay = T; title = '¡Cofre abierto!'; text = '¡Te han tocado ' + pz + ' puntos!' + (pz > it.c ? ' Has ganado ' + (pz - it.c) + ' más de lo que costaba.' : ' Mañana puedes volver a probar.'); }
    if (it.once) text = 'Ya luce junto a tu nombre y desde hoy ganas +5 puntos extra cada día que entres.';
    if (it.st) { title = '¡Estilo ' + it.n + '!'; text = 'Ya es tuyo. Lo hemos puesto en toda la web.'; }
    Store.save(); App.render(); Celebrate.show(it.e, title, text);
    return true;
  };

  $('shop').addEventListener('click', function (e) {
    var b = e.target.closest('[data-buy]'); if (!b) return;
    buyItem(itemById(b.dataset.buy));
  });
})();
