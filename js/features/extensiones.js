/* =====================================================================
   APARTADO · Extensiones, cuenta y copias de seguridad
   ===================================================================== */
(function () {
  function when(t) { var d = new Date(t); return fmtDay(ds(d)) + ' a las ' + d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }); }
  function summary(d) {
    return plural(d.points || 0, 'punto', 'puntos') + ', ' + plural((d.habits || []).length, 'hábito', 'hábitos') + ', racha de ' + (d.streak || 0) +
      (d.pb ? ' y un pueblo con ' + plural((d.pb.people || []).length, 'vecino', 'vecinos') : '');
  }
  function restore(d, label) {
    if (!d) return;
    if (!confirm('Vas a sustituir tus datos actuales por ' + label + ' (' + summary(d) + '). ¿Continuar?')) return;
    Store.backup(S, 'antes de recuperar');
    var cv = S.covers; Store.replace(d, { dirty: true }); if (cv && !S.covers) S.covers = cv; delete S.u; delete S.bkwhy;
    fixStreak(); Store.save(); App.render(); toast('¡Datos recuperados!'); App.nav('inicio');
  }

  App.page('extensiones', {
    render: function () {
      $('xlist').innerHTML = EXT.map(function (x) {
        var on = x.ready && extOn(x.id);
        return '<li class="xitem' + (x.ready ? '' : ' soon') + '" data-reveal><div><h3>' + x.n + '</h3><p class="muted">' + x.d + '</p>' +
          (x.ready ? '' : '<p class="small soonl">Llega en la próxima versión. Tus datos de ' + x.n + ' siguen guardados.</p>') + '</div>' +
          '<button class="switch" role="switch" aria-checked="' + on + '" aria-label="' + x.n + '" data-ext="' + x.id + '"' + (x.ready ? '' : ' disabled') + '><i></i></button></li>';
      }).join('');
      $('xacc').textContent = USER
        ? 'Has iniciado sesión como ' + (UL || USER) + '. ' + (Cloud.enabled() ? 'Tus datos se guardan en la nube y cada día se hace una copia de seguridad.' : 'Tus datos se guardan en este dispositivo.')
        : 'No has iniciado sesión: tus datos solo están en este dispositivo. Entra con una cuenta para guardarlos en la nube.';
      $('xcloud').hidden = !(USER && Cloud.enabled());
      var lb = Store.lastBackup();
      $('xlocal').hidden = !lb;
      $('xbk').textContent = lb ? 'Copia de este dispositivo: ' + when(lb.t) + ' (' + summary(lb.d) + ').' : '';
      Motion.reveal($('xlist'));
    }
  });

  $('s-extensiones').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ext) {
      var id = b.dataset.ext; S.ext = S.ext || {}; S.ext[id] = !extOn(id);
      Store.save(); App.render();
      var x = EXT.filter(function (q) { return q.id === id; })[0];
      toast(x.n + (extOn(id) ? ' activado' : ' desactivado')); return;
    }
    if (b.id === 'xlocal') { var lb = Store.lastBackup(); if (lb) restore(lb.d, 'la copia del ' + when(lb.t)); return; }
    if (b.id === 'xcloud') {
      b.disabled = true;
      Cloud.lastCloudBackup().then(function (r) {
        if (!r) { toast('Todavía no hay copia en la nube. Se hará la próxima vez que entres.'); return; }
        restore(r.d, 'la copia de la nube del ' + fmtDay(r.day));
      }, function () { toast('No se puede leer la copia: revisa la regla «bk» en Firebase.'); })
      .then(function () { b.disabled = false; });
    }
  });
})();
