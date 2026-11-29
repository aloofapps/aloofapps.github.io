/* กล่องลองเล่น — ฟัง ดูคำอ่าน และลองพูด ไม่ต้องสมัคร (คำตัวอย่างจากบทเรียนจริงระดับเริ่มต้น) */
(function () {
  'use strict';
  var root = document.getElementById('demo');
  if (!root) return;
  var W = {
    en: { tts: 'en-US', sr: 'en-US', items: [
      ['how much', 'ฮาว-มัช', 'เท่าไหร่ (ราคา)', 'How much is this?', '', 'อันนี้ราคาเท่าไหร่'],
      ['toilet', 'ทอย-เล็ท', 'ห้องน้ำ', 'Where is the toilet?', '', 'ห้องน้ำอยู่ที่ไหน'],
      ['delicious', 'ดิ-ลิ-{ชัส}', 'อร่อย', 'The food is delicious.', '', 'อาหารอร่อย'],
      ['help', 'เฮลพ์', 'ช่วย', 'Can you help me?', '', 'คุณช่วยฉันได้ไหม'],
      ['friend', 'เฟรน{ดฺ}', 'เพื่อน', 'He is my best friend.', '', 'เขาเป็นเพื่อนสนิทของฉัน']] },
    zh: { tts: 'zh-CN', sr: 'zh-CN', items: [
      ['你好', 'หนี-เห่า', 'สวัสดี', '你好，我是小明。', 'หนี เห่า, หว่อ {ซื่อ} เสี่ยว หมิง', 'สวัสดี ฉันชื่อเสี่ยวหมิง', 'nǐ hǎo'],
      ['谢谢', 'เซี่ย-เซีย', 'ขอบคุณ', '谢谢你！', 'เซี่ย-เซีย หนี่', 'ขอบคุณนะ', 'xièxie'],
      ['厕所', '{เช่อ}-สั่ว', 'ห้องน้ำ', '请问，厕所在哪儿？', 'ฉิ่ง-เวิ่น, {เช่อ}-สั่ว {ไจ้} หน่า-ร์', 'ขอถามหน่อย ห้องน้ำอยู่ไหน', 'cèsuǒ'],
      ['好吃', 'เห่า-{ชือ}', 'อร่อย', '这个菜很好吃。', '{เจ้อ}-เกอ {ไช่} เหิน เห่า-{ชือ}', 'กับข้าวนี้อร่อยมาก', 'hǎochī'],
      ['水', '{สุ่ย}', 'น้ำ', '请给我一杯水。', 'ฉิง เก๋ย หว่อ อี้ เปย {สุ่ย}', 'ขอน้ำหนึ่งแก้ว', 'shuǐ']] },
    ja: { tts: 'ja-JP', sr: 'ja-JP', items: [
      ['こんにちは', 'คน-นิ-ชิ-วะ', 'สวัสดี (กลางวัน)', 'こんにちは、田中です。', 'คน-นิ-ชิ-วะ, ทา-นา-คะ เดส', 'สวัสดีครับ ผมทานากะ'],
      ['ありがとう', 'อา-ริ-กา-โท', 'ขอบคุณ', '手伝ってくれてありがとう。', 'เท-{สึ}-ดัต-เทะ คุ-เร-เทะ อา-ริ-กา-โท', 'ขอบคุณที่ช่วยนะ'],
      ['いくら', 'อิ-คุ-ระ', 'เท่าไร (ราคา)', 'これはいくらですか。', 'โค-เระ วะ อิ-คุ-ระ เดส คะ', 'อันนี้เท่าไรครับ'],
      ['トイレ', 'โท-อิ-เระ', 'ห้องน้ำ', 'トイレはあちらです。', 'โท-อิ-เระ วะ อา-ชิ-ระ เดส', 'ห้องน้ำอยู่ทางโน้น'],
      ['おいしい', 'โอ-อิ-ชี', 'อร่อย', 'このラーメンはおいしいです。', 'โค-โนะ รา-เมง วะ โอ-อิ-ชี เดส', 'ราเมงนี้อร่อย']] },
    fr: { tts: 'fr-FR', sr: 'fr-FR', items: [
      ['bonjour', 'บง-ฌูร์', 'สวัสดี (กลางวัน)', 'Bonjour, madame !', 'บง-ฌูร์ มา-ดาม', 'สวัสดีค่ะ คุณผู้หญิง'],
      ['merci', 'แมร์-ซี', 'ขอบคุณ', 'Merci beaucoup !', 'แมร์-ซี โบ-กู', 'ขอบคุณมาก'],
      ['combien', 'กง-บิแย็ง', 'เท่าไร / กี่', "C'est combien ?", 'เซ กง-บิแย็ง', 'อันนี้เท่าไร'],
      ['toilettes', 'ตัว-แล็ต', 'ห้องน้ำ', 'Où sont les toilettes ?', 'อู ซง เล ตัว-แล็ต', 'ห้องน้ำอยู่ที่ไหน'],
      ['délicieux', 'เด-ลี-ซิเยอ', 'อร่อย', "C'est délicieux !", 'เซ เด-ลี-ซิเยอ', 'อร่อยมาก']] }
  };
  var TAB = [['en', 'English'], ['zh', '中文'], ['ja', '日本語'], ['fr', 'Français']];
  var lang = 'en', i = 0, tried = {};
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rd(s) { return esc(s).replace(/\{([^}]*)\}/g, '<u title="เสียงที่ไม่มีในภาษาไทย">$1</u>'); }
  function say(t, slow) {
    try {
      var ss = window.speechSynthesis; if (!ss) return msg('เครื่องนี้ยังเล่นเสียงไม่ได้ ลองเปิดด้วย Chrome หรือ Safari', 'w');
      ss.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = W[lang].tts; u.rate = slow ? 0.6 : 0.9;
      var v = ss.getVoices().filter(function (x) { return x.lang && x.lang.replace('_', '-').indexOf(W[lang].tts.slice(0, 2)) === 0; });
      if (v.length) u.voice = v[0]; ss.speak(u);
    } catch (e) {}
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]/gu, ''); }
  function sim(a, b) {
    a = norm(a); b = norm(b); if (!a || !b) return 0;
    var m = a.length, n = b.length, d = [], x, y;
    for (x = 0; x <= m; x++) { d[x] = [x]; }
    for (y = 1; y <= n; y++) d[0][y] = y;
    for (x = 1; x <= m; x++) for (y = 1; y <= n; y++) d[x][y] = Math.min(d[x - 1][y] + 1, d[x][y - 1] + 1, d[x - 1][y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1));
    return Math.max(0, Math.round((1 - d[m][n] / Math.max(m, n)) * 100));
  }
  function msg(t, k) { var m = root.querySelector('.dm'); if (m) { m.className = 'dm ' + (k || ''); m.innerHTML = t; } }
  function listen() {
    if (!SR) return msg('เครื่องนี้ยังไม่รองรับการฟังเสียงพูด ลองเปิดด้วย Chrome ในมือถือหรือคอม', 'w');
    var it = W[lang].items[i], r = new SR(); r.lang = W[lang].sr; r.interimResults = false; r.maxAlternatives = 3;
    msg('<b>กำลังฟัง…</b> พูดว่า “' + esc(it[0]) + '”', 'l');
    var done = false;
    r.onresult = function (e) {
      done = true; var best = 0, heard = '';
      for (var k = 0; k < e.results[0].length; k++) { var t = e.results[0][k].transcript, s = Math.max(sim(t, it[0]), sim(t, it[3]) ); if (s >= best) { best = s; heard = t; } }
      tried[lang + i] = 1;
      var face = best >= 80 ? '🎉 เยี่ยมมาก' : best >= 50 ? '👍 ใกล้แล้ว' : '💪 ลองอีกครั้ง';
      msg('<b>' + face + ' ' + best + ' คะแนน</b><br>ระบบได้ยินว่า “' + esc(heard) + '”', best >= 80 ? 'ok' : best >= 50 ? 'mid' : 'w');
      cta();
    };
    r.onerror = function (e) { done = true; msg(e.error === 'not-allowed' ? 'ต้องอนุญาตให้ใช้ไมค์ก่อน แล้วกดลองพูดอีกครั้ง' : 'ไม่ได้ยินเสียง ลองกดแล้วพูดใกล้ไมค์อีกครั้ง', 'w'); };
    r.onend = function () { if (!done) msg('ไม่ได้ยินเสียง ลองกดแล้วพูดใกล้ไมค์อีกครั้ง', 'w'); };
    try { r.start(); } catch (e) { msg('เปิดไมค์ไม่ได้ ลองใหม่อีกครั้ง', 'w'); }
  }
  function cta() { var c = root.querySelector('.dcta'); if (c && Object.keys(tried).length >= 1) c.style.display = ''; }
  function draw() {
    var L = W[lang], it = L.items[i];
    root.innerHTML =
      '<div class="dtabs">' + TAB.map(function (t) { return '<button type="button" data-l="' + t[0] + '" class="' + (t[0] === lang ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="dcard"><div class="dno">คำที่ ' + (i + 1) + ' / ' + L.items.length + '</div>' +
      '<div class="dw">' + esc(it[0]) + '</div>' + (it[6] ? '<div class="dpy">' + esc(it[6]) + '</div>' : '') +
      '<div class="drd">' + rd(it[1]) + '</div><div class="dth">' + esc(it[2]) + '</div>' +
      '<div class="dex"><b>' + esc(it[3]) + '</b>' + (it[4] ? '<span class="drd2">' + rd(it[4]) + '</span>' : '') + '<span>' + esc(it[5]) + '</span></div>' +
      '<div class="dbtn"><button type="button" data-a="say">🔊 ฟัง</button><button type="button" data-a="slow">🐢 ช้า</button><button type="button" data-a="ex">💬 ประโยค</button><button type="button" data-a="mic" class="pri">🎤 ลองพูด</button></div>' +
      '<div class="dm">กด <b>ฟัง</b> แล้วลอง <b>พูดตาม</b> ระบบจะให้คะแนนการออกเสียง</div>' +
      '<div class="dnav"><button type="button" data-a="prev"' + (i ? '' : ' disabled') + '>← ก่อนหน้า</button><span>' + L.items.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</span><button type="button" data-a="next"' + (i < L.items.length - 1 ? '' : ' disabled') + '>ถัดไป →</button></div></div>' +
      '<div class="dcta" style="' + (Object.keys(tried).length ? '' : 'display:none') + '">ชอบไหม? ในแอปจริงมีให้ฝึกกว่า 12,000 คำ พร้อมเกม ไวยากรณ์ และห้องแปล<br><a href="https://line.me/R/ti/p/@187pvxcf" target="_blank" rel="noopener">รับโค้ดทดลองฟรี 7 วัน</a></div>';
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) { lang = b.dataset.l; i = 0; draw(); return; }
    var it = W[lang].items[i], a = b.dataset.a;
    if (a === 'say') say(it[0]); else if (a === 'slow') say(it[0], true); else if (a === 'ex') say(it[3]);
    else if (a === 'mic') listen(); else if (a === 'prev' && i) { i--; draw(); } else if (a === 'next' && i < W[lang].items.length - 1) { i++; draw(); }
  });
  try { window.speechSynthesis && window.speechSynthesis.getVoices(); } catch (e) {}
  draw();
})();
