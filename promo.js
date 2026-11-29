/* ตัวนับสิทธิ์โปรเปิดตัว — ดึงยอดจริงจากระบบ ถ้าดึงไม่ได้จะไม่แสดงอะไร (หน้าเว็บยังเหมือนเดิม) */
(function () {
  'use strict';
  var API = 'https://script.google.com/macros/s/AKfycbw3ify1S1DyG8fmm-xuDuEoTY7_vl6caAjlpnt5RNU-1I3lB6N5h8bWbz1-Jfxv3eU1/exec';
  var cards = document.querySelectorAll('[data-promo]');
  if (!cards.length || !window.fetch) return;
  fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'promoStatus' }) })
    .then(function (r) { return r.json(); })
    .then(function (r) {
      if (!r || !r.ok) return;
      var st = document.querySelector('[data-stat="learners"]');
      if (st && r.stats && r.stats.learners >= 20) { st.querySelector('b').textContent = Number(r.stats.learners).toLocaleString('th-TH') + '+'; st.hidden = false; }
      if (!r.promo) return;
      Array.prototype.forEach.call(cards, function (el) {
        var p = r.promo[el.getAttribute('data-promo')];
        if (!p || !p.limit) return;
        if (p.open) {
          var pct = Math.max(0, Math.min(100, Math.round(p.sold / p.limit * 100)));
          var box = document.createElement('div');
          box.className = 'pc';
          box.innerHTML = '<div class="r"><span class="l">🔥 เหลืออีก ' + p.left + ' สิทธิ์</span><span class="s">ขายแล้ว ' + p.sold + '/' + p.limit + '</span></div><div class="b"><i style="width:' + pct + '%"></i></div>';
          var pm = el.querySelector('.pm');
          (pm || el.querySelector('.pp')).insertAdjacentElement('afterend', box);
        } else {
          var chip = el.querySelector('.chip'), pp = el.querySelector('.pp'), pm2 = el.querySelector('.pm');
          if (chip) { chip.textContent = 'โปรเปิดตัวหมดแล้ว'; chip.style.background = '#888780'; }
          if (pp) pp.textContent = el.getAttribute('data-full') || pp.textContent;
          if (pm2) pm2.textContent = pm2.textContent.replace('โปรเปิดตัว 100 คนแรก · ', '');
        }
      });
    })
    .catch(function () {});
})();
