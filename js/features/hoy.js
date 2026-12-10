/* =====================================================================
   APARTADO · Hoy: tu día de un vistazo
   ===================================================================== */
(function () {
  var editWhy = false;
  function greet() {
    var h = new Date().getHours();
    return h < 6 ? 'Buenas noches' : h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
  }
  function week() {
    var out = '';
    for (var i = 6; i >= 0; i--) {
      var d = ago(i), k = ds(d), hd = (S.hd || {})[k], full = hd && hd[1] && hd[0] >= hd[1];
      var inn = (S.hist || []).indexOf(k) > -1;
      out += '<li class="' + (inn ? 'in' : '') + (full ? ' full' : '') + (k === T ? ' today' : '') + '"><i></i><span>' + DAYS[d.getDay()] + '</span><span class="sr">' +
        (inn ? 'entraste' : 'no entraste') + (full ? ', todo hecho' : '') + '</span></li>';
    }
    return out;
  }

  App.page('hoy', {
    render: function () {
      var now = new Date();
      $('igreet').textContent = greet() + (UL ? ', ' + UL.split('@')[0] : '') + '. ' + (restOn() ? 'Hoy es tu día de descanso: tómatelo para ti.' : 'Esto es lo que tienes hoy.');
      $('idate').textContent = DIAS[now.getDay()] + ', ' + now.getDate() + ' de ' + MES[now.getMonth()];
      var inn = S.last === T;
      $('ichead').textContent = inn ? 'Ya has entrado hoy' : 'Todavía no has entrado hoy';
      $('ictext').textContent = inn
        ? (S.streak > 1 ? 'Llevas ' + S.streak + ' días seguidos. Vuelve mañana para sumar otro.' : 'Has empezado tu racha. Vuelve mañana para sumar otro día.')
        : 'Entra cada día para sumar puntos y no perder tu racha' + (S.streak ? ' de ' + S.streak + ' días' : '') + '.';
      var b = $('icheck'); b.disabled = inn; b.textContent = inn ? 'Hoy ya has entrado ✓' : 'Entrar hoy · +' + bonus() + ' puntos';
      $('iweek').innerHTML = week();

      var sch = schedToday(), dn = doneToday(), n = sch.length;
      $('iring').style.setProperty('--p', n ? Math.round(dn / n * 100) : 0);
      $('ipct').textContent = n ? dn + '/' + n : '–';
      $('ihsub').textContent = !S.habits.length ? 'Aún no tienes hábitos.' : n === 0 ? 'Hoy no te toca ninguno.' : dn === n ? '¡Todo hecho hoy!' : 'Te ' + (n - dn === 1 ? 'queda 1' : 'quedan ' + (n - dn)) + ' por hacer.';
      $('ihab').innerHTML = sch.slice(0, 5).map(function (h) {
        var d = hDoneOn(h, T), g = hGoal(h);
        return '<li class="' + (d ? 'done' : '') + '"><button class="tick" data-ih="' + h.id + '" aria-pressed="' + d + '" aria-label="' + (d ? 'Desmarcar ' : 'Completar ') + esc(h.name) + '">' + (d ? '✓' : '') + '</button><span>' + esc(h.name) + (g > 1 ? ' <small>' + hCnt(h, T) + '/' + g + '</small>' : '') + '</span></li>';
      }).join('') || '';
      $('ihabt').hidden = !extOn('habitos');

      var pb = $('ipb'); pb.hidden = !extOn('pueblo');
      pb.innerHTML = S.pb
        ? '<h2>Tu pueblo</h2><p class="muted">Gobierna ' + esc(S.pb.mayor || 'el alcalde') + '. Cada día que entras llega un vecino.</p><div class="kpis"><div><b>' + S.pb.people.length + '</b><span>vecinos</span></div><div><b>' + S.pb.coins + '</b><span>monedas</span></div><div><b>' + S.pb.b.length + '</b><span>edificios</span></div></div><a class="more" href="#pueblo">Ir al pueblo</a>'
        : '<h2>Tu pueblo</h2><p class="muted">Todavía no has fundado tu pueblo. Elige alcalde y partido, y cada día que entres llegará un vecino.</p><a class="more" href="#pueblo">Fundar mi pueblo</a>';

      $('iwhy').innerHTML = S.why && !editWhy
        ? '<h2>Por qué empezaste</h2><blockquote>«' + esc(S.why) + '»</blockquote><button class="link" id="iwhyed">Cambiar mi porqué</button>'
        : '<h2>¿Por qué estás aquí?</h2><p class="muted">Escribe en una frase por qué quieres ser constante. Te lo recordaremos cuando cueste.</p><div class="row"><input type="text" id="iwhyin" maxlength="140" placeholder="Por ejemplo: quiero sentirme mejor conmigo" aria-label="Tu porqué" value="' + esc(S.why || '') + '"><button class="btn" id="iwhyok">Guardar</button></div>';
    }
  });

  $('s-hoy').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.id === 'icheck') { doCheckIn(t); return; }
    if (t.dataset.ih) {
      var h = S.habits.filter(function (x) { return x.id === t.dataset.ih; })[0]; if (!h) return;
      var r = hSet(h, hDoneOn(h, T) ? 0 : hCnt(h, T) + 1);
      if (r === 'done') { var rc = t.getBoundingClientRect(); Celebrate.burst(rc.left + 14, rc.top + 14, 30); toast('¡Cumplido! +5 puntos' + (S.pb ? ' y +' + pbx(5) + ' monedas' : '')); }
      Store.save(); App.render(); return;
    }
    if (t.id === 'iwhyok') {
      var v = ($('iwhyin').value || '').trim();
      if (v.length < 3) { toast('Escribe un poco más'); return; }
      S.why = v.slice(0, 140); editWhy = false; Store.save(); App.render(); toast('Guardado. Te lo recordaremos.'); return;
    }
    if (t.id === 'iwhyed') { editWhy = true; App.render(); setTimeout(function () { var i = $('iwhyin'); if (i) i.focus(); }, 30); }
  });
})();
