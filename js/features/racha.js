/* =====================================================================
   APARTADO · Racha
   ===================================================================== */
(function () {
  var GOALS = [3, 7, 14, 21, 30, 50, 100, 200, 365];

  function heat() {
    var weeks = innerWidth < 700 ? 15 : 26, today = new Date(), wd = (today.getDay() + 6) % 7;
    var start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - wd - (weeks - 1) * 7), html = '', inn = 0;
    var hist = {}; (S.hist || []).forEach(function (k) { hist[k] = 1; });
    for (var w = 0; w < weeks; w++) {
      html += '<div class="col">';
      for (var d = 0; d < 7; d++) {
        var dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d), k = ds(dt);
        if (dt > today) { html += '<i class="fut"></i>'; continue; }
        var hd = (S.hd || {})[k], full = hd && hd[1] && hd[0] >= hd[1], on = !!hist[k]; if (on) inn++;
        html += '<i class="' + (on ? 'on' : '') + (full ? ' full' : '') + (k === T ? ' td' : '') + '" title="' + fmtDay(k) + (on ? ': entraste' : '') + (full ? ', todo hecho' : '') + '"></i>';
      }
      html += '</div>';
    }
    $('rheat').innerHTML = html;
    $('rheat').setAttribute('aria-label', 'Entraste ' + inn + ' días en las últimas ' + weeks + ' semanas');
  }

  App.page('racha', {
    render: function () {
      var s = S.streak || 0, inn = S.last === T;
      Motion.count($('rnum'), s);
      $('rdays').textContent = s === 1 ? 'Día seguido' : 'Días seguidos';
      $('rbest').textContent = Math.max(S.best || 0, s);
      $('rfrz').textContent = S.freeze || 0;
      $('rsub').textContent = inn ? 'Hoy ya cuenta. Vuelve mañana para que tu hoguera siga creciendo.'
        : s ? 'Entra hoy para no perder tus ' + s + ' días.' : 'Entra hoy para encender tu hoguera.';
      var b = $('rcheck'); b.disabled = inn; b.textContent = inn ? 'Hoy ya has entrado ✓' : 'Entrar hoy · +' + bonus() + ' puntos';
      var next = GOALS.filter(function (g) { return g > s; }).slice(0, 3), prev = GOALS.filter(function (g) { return g <= s; }).slice(-1)[0] || 0;
      $('rgoals').innerHTML = next.map(function (g, i) {
        var from = i === 0 ? prev : next[i - 1], p = i === 0 ? Math.round((s - from) / (g - from) * 100) : 0;
        return '<li><div class="row between"><b>' + plural(g, 'día', 'días') + '</b><span class="muted">' + (g - s === 1 ? 'Te falta 1 día' : 'Te faltan ' + (g - s) + ' días') + '</span></div><div class="bar"><i style="width:' + p + '%"></i></div></li>';
      }).join('');
      heat();
    }
  });
  $('rcheck').addEventListener('click', function () { doCheckIn(this); });
})();
