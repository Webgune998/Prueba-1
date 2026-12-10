/* =====================================================================
   APARTADO · Hábitos
   ===================================================================== */
(function () {
  var editing = '', freq = 'd';
  var IDEAS = [['Beber agua', { goal: 8, unit: 'vasos' }], ['Ir al gimnasio', { fq: 'w', wn: 3 }], ['Meditar 10 minutos'], ['Dormir 8 horas'],
    ['Comer fruta', { goal: 3, unit: 'piezas' }], ['Estudiar 30 minutos', { days: [1, 2, 3, 4, 5] }], ['Salir a correr', { fq: 'w', wn: 2 }], ['Leer', { goal: 10, unit: 'páginas' }]];

  function byId(id) { return S.habits.filter(function (x) { return x.id === id; })[0]; }

  function dots(h) {
    return weekKeys().map(function (k, i) {
      var sch = h.fq === 'w' || hDays(h).indexOf(HWD[i][0]) > -1;
      return '<i class="' + (hDoneOn(h, k) ? 'ok' : '') + (sch ? '' : ' off') + (k === T ? ' td' : '') + '" title="' + HWD[i][1] + '">' + HWD[i][1] + '</i>';
    }).join('');
  }
  function card(h, today) {
    var g = hGoal(h), c = hCnt(h, T), d = c >= g, qty = g > 1, p = Math.min(100, Math.round(c / g * 100)), st = hStreak(h);
    var btn = !today ? '' : qty
      ? '<button class="hgo ring" style="--p:' + p + '" data-hp="' + h.id + '" aria-label="Sumar uno a ' + esc(h.name) + '"><span>' + (d ? '✓' : c + '<small>/' + g + '</small>') + '</span></button>'
      : '<button class="hgo' + (d ? ' on' : '') + '" data-ht="' + h.id + '" aria-pressed="' + d + '" aria-label="' + (d ? 'Desmarcar ' : 'Completar ') + esc(h.name) + '"><span>' + (d ? '✓' : '') + '</span></button>';
    var sub = hFreq(h) + (qty ? ' · ' + g + ' ' + esc(h.unit || 'veces') + ' al día' : '') + (today ? '' : ' · hoy no toca');
    var foot = h.fq === 'w' ? hWeek(h) + ' de ' + (h.wn || 3) + ' esta semana' : st ? plural(st, 'día seguido', 'días seguidos') : 'Empieza tu racha hoy';
    var ctl = today && qty ? '<div class="qty"><button data-hm="' + h.id + '" aria-label="Restar uno">−</button><b>' + c + ' de ' + g + ' <small>' + esc(h.unit || '') + '</small></b><button data-hp="' + h.id + '" aria-label="Sumar uno">+</button></div>' : '';
    return '<li class="hcard' + (today && d ? ' done' : '') + (today ? '' : ' later') + '" data-reveal>' +
      '<div class="htop"><div><h3>' + esc(h.name) + '</h3><p class="muted">' + sub + '</p></div>' + btn + '</div>' + ctl +
      '<div class="hfoot"><span class="dots">' + dots(h) + '</span><span class="hst' + (st >= 3 ? ' hot' : '') + '">' + foot + '</span></div>' +
      '<div class="hact"><button class="link" data-he="' + h.id + '">Editar</button><button class="link danger" data-hd="' + h.id + '">Borrar</button></div></li>';
  }

  function daysUI(dd) {
    $('hdays').innerHTML = HWD.map(function (w) { var on = dd.indexOf(w[0]) > -1; return '<button type="button" data-hdw="' + w[0] + '" aria-pressed="' + on + '">' + w[1] + '</button>'; }).join('');
  }
  function daysGet() { return $$('[data-hdw]').filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return +b.dataset.hdw; }); }
  function freqUI() {
    $$('[data-hf]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.hf === freq); });
    $('hdays').hidden = freq !== 'd'; $('hwrow').hidden = freq !== 'w';
  }
  function openForm(h) {
    editing = h ? h.id : ''; freq = h && h.fq === 'w' ? 'w' : 'd';
    $('hname').value = h ? h.name : ''; $('hgoal').value = h ? hGoal(h) : 1; $('hunit').value = h ? (h.unit || '') : ''; $('hwn').value = h ? (h.wn || 3) : 3;
    daysUI(h ? hDays(h) : [0, 1, 2, 3, 4, 5, 6]); freqUI();
    $('hadd').textContent = h ? 'Guardar' : 'Añadir';
    $('hcomp').hidden = false; $('hnew').setAttribute('aria-expanded', 'true');
    $('hname').focus();
  }
  function closeForm() { editing = ''; $('hcomp').hidden = true; $('hnew').setAttribute('aria-expanded', 'false'); }

  function add(name, pre) {
    name = (name || '').trim(); if (!name) { toast('Escribe el nombre del hábito.'); return; }
    var o = pre || { fq: freq, days: daysGet(), wn: clamp(parseInt($('hwn').value, 10) || 3, 1, 7),
      goal: clamp(parseInt($('hgoal').value, 10) || 1, 1, 100), unit: $('hunit').value.trim().slice(0, 14) };
    if (o.fq !== 'w' && o.days && !o.days.length) { toast('Elige al menos un día.'); return; }
    if (editing && !pre) {
      var h = byId(editing);
      if (h) { h.name = name; h.fq = o.fq; h.days = o.days; h.wn = o.wn; h.goal = o.goal; h.unit = o.unit; Store.save(); closeForm(); App.render(); toast('Hábito actualizado'); }
      return;
    }
    if (!PLUS && S.habits.length >= FREE_HABITS) { plusAsk('Con la versión gratis puedes tener 2 hábitos. Hazte Plus para tener todos los que quieras. Los que ya tienes se quedan.'); return; }
    S.habits.push({ id: uid(), name: name, emoji: '', done: '', fq: o.fq || 'd', days: o.days || [0, 1, 2, 3, 4, 5, 6], wn: o.wn || 3, goal: o.goal || 1, unit: o.unit || '', log: {} });
    Store.save(); closeForm(); App.render(); toast('Hábito añadido: ' + name);
  }

  function setCount(h, c, el) {
    var r = hSet(h, c);
    if (r === 'done') {
      var rc = el.getBoundingClientRect(); Celebrate.burst(rc.left + rc.width / 2, rc.top + rc.height / 2, 40);
      toast('¡Cumplido! +5 puntos' + (S.pb ? ' y +' + pbx(5) + ' monedas' : ''));
      var c21 = check21(h);
      if (c21) setTimeout(function () { Celebrate.show('🎓', 'Ya tienes el hábito de ' + h.name, 'Llevas 21 días seguidos. Nos alegra que sigas con nosotros, así que te damos ' + c21 + ' monedas para tu pueblo.'); }, 700);
    }
    Store.save(); App.render();
  }

  App.page('habitos', {
    render: function () {
      var sch = schedToday(), oth = S.habits.filter(function (h) { return !hToday(h); }), n = sch.length, dn = doneToday();
      $('hsub').textContent = restOn() ? 'Día de descanso: hoy todo cuenta como hecho.' : !S.habits.length ? 'Crea tu primer hábito. Cada uno que cumplas te da 5 puntos.'
        : n === 0 ? 'Hoy no te toca ningún hábito. ¡Disfruta!' : dn === n ? '¡Todo hecho hoy! Vuelve mañana.' : 'Te ' + (n - dn === 1 ? 'queda 1 hábito' : 'quedan ' + (n - dn) + ' hábitos') + ' por hacer hoy.';
      $('hpct').textContent = dn + ' de ' + n;
      $('hseg').innerHTML = n ? sch.map(function (h) { return '<i class="' + (hDoneOn(h, T) ? 'on' : '') + '" title="' + esc(h.name) + '"></i>'; }).join('') : '<i></i>';
      $('hnew').textContent = !PLUS && S.habits.length >= FREE_HABITS ? 'Nuevo hábito ✦ Plus' : 'Nuevo hábito';
      $('hideas').innerHTML = IDEAS.filter(function (p) { return !S.habits.some(function (h) { return h.name === p[0]; }); }).map(function (p, i) { return '<button type="button" class="pill" data-hi="' + IDEAS.indexOf(p) + '">' + p[0] + '</button>'; }).join('');
      $('hlist').innerHTML = S.habits.length
        ? (sch.length ? '<li class="hgrp">Para hoy</li>' + sch.map(function (h) { return card(h, true); }).join('') : '') +
          (oth.length ? '<li class="hgrp">Otros días</li>' + oth.map(function (h) { return card(h, false); }).join('') : '')
        : '<li class="empty">Aún no hay hábitos. Pulsa «Nuevo hábito» o toca una idea rápida.</li>';
      if (!S.habits.length && $('hcomp').hidden && !editing) openForm(null);
      Motion.reveal($('hlist'));
    }
  });

  $('hnew').addEventListener('click', function () {
    if ($('hcomp').hidden) { if (!PLUS && S.habits.length >= FREE_HABITS) { plusAsk('Con la versión gratis puedes tener 2 hábitos. Hazte Plus para tener todos los que quieras.'); return; } openForm(null); }
    else closeForm();
  });
  $('hcomp').addEventListener('submit', function (e) { e.preventDefault(); add($('hname').value); });
  $('hcancel').addEventListener('click', closeForm);
  $('s-habitos').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.hf) { freq = t.dataset.hf; freqUI(); return; }
    if (t.dataset.hdw !== undefined) { t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); return; }
    if (t.dataset.hi !== undefined) { var p = IDEAS[+t.dataset.hi]; editing = ''; add(p[0], Object.assign({ fq: 'd', days: [0, 1, 2, 3, 4, 5, 6], wn: 3, goal: 1, unit: '' }, p[1] || {})); return; }
    var h;
    if (t.dataset.ht && (h = byId(t.dataset.ht))) { setCount(h, hDoneOn(h, T) ? 0 : hGoal(h), t); return; }
    if (t.dataset.hp && (h = byId(t.dataset.hp))) { setCount(h, hCnt(h, T) + 1, t); return; }
    if (t.dataset.hm && (h = byId(t.dataset.hm))) { setCount(h, hCnt(h, T) - 1, t); return; }
    if (t.dataset.he && (h = byId(t.dataset.he))) { openForm(h); window.scrollTo({ top: $('hcomp').getBoundingClientRect().top + scrollY - 100, behavior: REDUCED ? 'auto' : 'smooth' }); return; }
    if (t.dataset.hd && (h = byId(t.dataset.hd))) {
      if (!confirm('¿Borrar «' + h.name + '»? Se pierde su historial.')) return;
      S.habits = S.habits.filter(function (x) { return x.id !== h.id; }); Store.save(); App.render(); toast('Hábito borrado');
    }
  });
})();
