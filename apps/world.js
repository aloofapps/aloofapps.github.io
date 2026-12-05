/* Aloof World — หน้าแอป (กระเป๋า XP · ร้าน · ตัวฉัน · บ้าน · ดวล · เพื่อน/ทีม) */
(function () {
  'use strict';
  var A = window.AloofApps, S = A.get(), D = null, TAB = 'home', SUB = {}, PLAY = null, BUSY = false;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString('th-TH'); };
  var RAR = { c: ['ธรรมดา', '#8C89A6', '#26243A'], r: ['หายาก', '#4EA8F2', '#14263F'], e: ['มหากาพย์', '#B074F5', '#2A1A45'], l: ['ตำนาน', '#F2C14E', '#3A2C0E'], x: ['ลิมิเต็ด', '#F2736B', '#3D1C22'], h: ['เกียรติยศ', '#3DD6B0', '#142E2A'], m: ['ตำนานสูงสุด', '#FF7AB6', '#33123A'] };
  var SHOPS = [['legend', 'หอตำนาน', '#FF7AB6'], ['fx', 'ร้านแสงสีเวทมนตร์', '#E879F9'], ['wear', 'ห้องเสื้อดาวตก', '#F2736B'], ['home', 'บ้านช่างไม้เมฆ', '#F2C14E'], ['pet', 'สัตว์วิเศษและพาหนะ', '#B074F5'], ['potion', 'ร้านยาวิเศษ', '#4EA8F2'], ['gacha', 'ตู้กาชาปอง', '#3DD6B0']];
  var LANGS = [['en', 'English', 'en-US'], ['zh', '中文', 'zh-CN'], ['ja', '日本語', 'ja-JP'], ['fr', 'Français', 'fr-FR']];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (localStorage.getItem('aw_still') === '1') document.documentElement.classList.add('still'); } catch (e) {}

  /* ---------------- ตัวละคร (SVG ซ้อนชั้น วาดเองทั้งหมด) ---------------- */
  var SKIN = { s1: '#FBE3CF', s2: '#F7DCC4', s3: '#E9BE9A', s4: '#C98E66', s5: '#8D5A3B' };
  var OUT = { o_tee_orange: ['#F2736B', '#C8453F'], o_tee_blue: ['#4EA8F2', '#185FA5'], o_hoodie: ['#7F77DD', '#534AB7', 'hood'], o_explorer: ['#1D9E75', '#0F6E56', 'pockets'], o_sailor: ['#F4F1FF', '#185FA5', 'sailor'],
    o_meteor: ['#3C3489', '#26215C', 'stars'], o_astro: ['#7F77DD', '#3C3489', 'planet'], o_king: ['#F2C14E', '#B8891F', 'royal'], o_krathong: ['#E24B4A', '#F2C14E', 'thai'], o_cosmos: ['#1B1650', '#FF7AB6', 'cosmos'] };
  var HAIR = { h_short: ['#2B1B4A', 's'], h_long: ['#7A3E1D', 'l'], h_bun: ['#1d1b33', 'b'], h_curly: ['#5A3A22', 'c'], h_rainbow: ['url(#rb)', 'l'] };
  function outfit(id) {
    var o = OUT[id] || OUT.o_tee_blue, deco = '';
    if (o[2] === 'stars') deco = '<path d="M86 196l3 6 6 1-4 4 1 6-6-3-5 3 1-6-4-4 6-1z" fill="#F2C14E"/><circle cx="114" cy="214" r="2.5" fill="#F7D98A"/><circle cx="100" cy="232" r="2" fill="#F7D98A"/>';
    if (o[2] === 'planet') deco = '<circle cx="100" cy="208" r="10" fill="#EEEDFE"/><ellipse cx="100" cy="208" rx="17" ry="4" fill="none" stroke="#F2C14E" stroke-width="2.5"/>';
    if (o[2] === 'royal') deco = '<path d="M100 178v62" stroke="#8C6512" stroke-width="3"/><circle cx="100" cy="196" r="4" fill="#E24B4A"/><circle cx="100" cy="214" r="4" fill="#4EA8F2"/><path d="M70 182q30 14 60 0" stroke="#fff" stroke-width="4" fill="none"/>';
    if (o[2] === 'thai') deco = '<path d="M76 190h48M78 206h44M80 222h40" stroke="#F2C14E" stroke-width="3" stroke-dasharray="4 4"/><path d="M100 178l8 10h-16z" fill="#F2C14E"/>';
    if (o[2] === 'sailor') deco = '<path d="M80 178l20 22 20-22" fill="#185FA5"/><path d="M96 200h8l-4 8z" fill="#E24B4A"/>';
    if (o[2] === 'pockets') deco = '<rect x="80" y="200" width="14" height="12" rx="2" fill="#0F6E56"/><rect x="106" y="200" width="14" height="12" rx="2" fill="#0F6E56"/><path d="M100 178v60" stroke="#9FE1CB" stroke-width="2"/>';
    if (o[2] === 'cosmos') deco = '<path class="shine" d="M66 236q34-40 68-50" stroke="#7F77DD" stroke-width="10" fill="none" opacity=".55"/><circle class="tw" cx="84" cy="200" r="3" fill="#fff"/><circle class="tw" cx="116" cy="222" r="2.5" fill="#F7D98A" style="animation-delay:.7s"/><circle class="tw" cx="98" cy="236" r="2" fill="#5FD4F5" style="animation-delay:1.3s"/><g class="spin"><circle cx="104" cy="206" r="7" fill="#F2C14E"/><ellipse cx="104" cy="206" rx="13" ry="3" fill="none" stroke="#FF7AB6" stroke-width="2"/></g>';
    if (o[2] === 'hood') deco = '<path d="M78 180q22 10 44 0" stroke="#3C3489" stroke-width="6" fill="none"/><path d="M96 186v16M104 186v16" stroke="#EEEDFE" stroke-width="2"/>';
    return '<path d="M58 252c3-50 18-82 42-82s39 32 42 82z" fill="' + o[0] + '"/><path d="M58 252c3-50 18-82 42-82" fill="none" stroke="' + o[1] + '" stroke-width="3"/><path d="M142 252c-3-50-18-82-42-82" fill="none" stroke="' + o[1] + '" stroke-width="3"/>' + deco;
  }
  function hairBack(id) { var h = HAIR[id]; if (!h) return ''; if (h[1] === 'l') return '<path d="M60 112c-6 30 0 62 10 76h60c10-14 16-46 10-76z" fill="' + h[0] + '"/>'; if (h[1] === 'c') return '<circle cx="64" cy="118" r="16" fill="' + h[0] + '"/><circle cx="136" cy="118" r="16" fill="' + h[0] + '"/>'; return ''; }
  function hairFront(id) {
    var h = HAIR[id]; if (!h) return ''; var c = h[0];
    if (h[1] === 'b') return '<circle cx="100" cy="58" r="16" fill="' + c + '"/><path d="M58 108c-4-42 88-46 84 0-10-18-24-24-42-24s-32 6-42 24z" fill="' + c + '"/>';
    if (h[1] === 'c') return '<path d="M56 108c-6-44 94-48 88 0-6-10-12-14-18-10-6-10-14-12-22-6-8-8-18-6-24 2-8-6-18-2-24 14z" fill="' + c + '"/><circle cx="70" cy="80" r="12" fill="' + c + '"/><circle cx="96" cy="70" r="13" fill="' + c + '"/><circle cx="124" cy="76" r="12" fill="' + c + '"/>';
    return '<path d="M56 110c-4-46 92-50 88 0-10-18-26-26-44-26s-34 8-44 26z" fill="' + c + '"/>';
  }
  function headItem(id) {
    switch (id) {
      case 'hd_cap': return '<path d="M58 86c4-30 80-30 84 0z" fill="#E24B4A"/><path d="M130 84q24 0 26 8h-30z" fill="#A32D2D"/>';
      case 'hd_pilot': return '<path d="M60 84l40-30 40 30z" fill="#F4F1FF" stroke="#BDB6E8" stroke-width="2"/><path d="M100 54v30" stroke="#BDB6E8" stroke-width="2"/>';
      case 'hd_flower': return '<path d="M60 84q40-18 80 0" stroke="#3E7D6B" stroke-width="5" fill="none"/>' + [70, 86, 100, 114, 130].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (78 - (i % 2) * 5) + '" r="7" fill="' + ['#F2736B', '#F2C14E', '#ED93B1', '#CFA8FA', '#F2736B'][i] + '"/><circle cx="' + x + '" cy="' + (78 - (i % 2) * 5) + '" r="2.5" fill="#FFF3C4"/>'; }).join('');
      case 'hd_wizard': return '<path d="M64 88l36-62 36 62z" fill="#3C3489"/><path d="M58 88h84" stroke="#26215C" stroke-width="6" stroke-linecap="round"/><path d="M100 46l3 6 6 1-4 4 1 6-6-3-5 3 1-6-4-4 6-1z" fill="#F2C14E"/>';
      case 'hd_halo': return '<ellipse class="glow" cx="100" cy="44" rx="34" ry="9" fill="none" stroke="#F2C14E" stroke-width="5"/>';
      case 'hd_crownfire': return '<path d="M70 80l10-26 12 16 8-24 8 24 12-16 10 26z" fill="#F2C14E" stroke="#B8891F" stroke-width="2"/><path class="flick" d="M92 46c4-10 12-10 8-22 10 8 12 18 4 26z" fill="#F2736B"/>';
    } return '';
  }
  function backItem(id) {
    switch (id) {
      case 'b_backpack': return '<rect x="64" y="176" width="72" height="62" rx="16" fill="#BA7517"/>';
      case 'b_cape': return '<path d="M66 178c-14 40-16 70-12 80h92c4-10 2-40-12-80z" fill="#C8453F"/>';
      case 'b_moonwings': return '<g class="wl"><path d="M80 190C30 160 24 110 44 92c26 26 42 56 50 92z" fill="#CFA8FA" opacity=".75"/></g><g class="wr"><path d="M120 190c50-30 56-80 36-98-26 26-42 56-50 92z" fill="#CFA8FA" opacity=".75"/></g>';
      case 'b_sagewings': return '<g class="wl"><path d="M80 190C30 170 20 120 36 100c30 22 46 50 54 88z" fill="#9FE1CB" opacity=".8"/><path d="M48 120l30 50M42 140l34 34" stroke="#F4F1FF" stroke-width="2"/></g><g class="wr"><path d="M120 190c50-20 60-70 44-90-30 22-46 50-54 88z" fill="#9FE1CB" opacity=".8"/><path d="M152 120l-30 50M158 140l-34 34" stroke="#F4F1FF" stroke-width="2"/></g>';
    } return '';
  }
  function pet(id, x, y, s) {
    s = s || 1; var g = '';
    if (id === 'p_cloudcat') g = '<ellipse cx="22" cy="42" rx="28" ry="20" fill="#E8EEFF"/><circle cx="22" cy="20" r="18" fill="#E8EEFF"/><path d="M8 8l2-12 8 8M36 8l-2-12-8 8" fill="#E8EEFF"/><circle class="blink" cx="16" cy="20" r="2.5" fill="#1d1b33"/><circle class="blink" cx="28" cy="20" r="2.5" fill="#1d1b33"/><path d="M19 27q3 2 6 0" stroke="#1d1b33" stroke-width="1.8" fill="none"/>';
    else if (id === 'p_fox') g = '<path d="M48 40c10 0 18-12 10-22-4 12-10 14-16 14z" fill="#F2736B"/><ellipse cx="24" cy="40" rx="24" ry="17" fill="#F2894E"/><path d="M6 20l4-18 10 12zM42 20l-4-18-10 12z" fill="#F2894E"/><circle cx="24" cy="22" r="16" fill="#F2894E"/><path d="M14 28q10 10 20 0" fill="#FFF3E6"/><circle class="blink" cx="18" cy="20" r="2.4" fill="#1d1b33"/><circle class="blink" cx="30" cy="20" r="2.4" fill="#1d1b33"/>';
    else if (id === 'p_turtle') g = '<ellipse cx="24" cy="36" rx="24" ry="16" fill="#1D9E75"/><path d="M10 34h28M16 26l16 18M32 26l-16 18" stroke="#9FE1CB" stroke-width="2"/><circle cx="50" cy="32" r="9" fill="#5DCAA5"/><circle class="blink" cx="53" cy="30" r="2" fill="#1d1b33"/>';
    else if (id === 'p_dragon') g = '<path d="M0 44c6-22 24-32 40-30 14 2 22 12 20 22-2 8-10 12-18 10 6-4 6-10 0-14-8-4-18 2-22 12-2 8-10 8-20 0z" fill="#F2C14E"/><circle cx="44" cy="18" r="12" fill="#F7D98A"/><path d="M38 8l-4-9 8 5M50 8l4-9-8 5" fill="#F7D98A"/><circle class="blink" cx="47" cy="18" r="2.4" fill="#2A1F05"/><path class="wl" d="M20 24c-6-16 2-24 12-24-2 8 0 14 4 18z" fill="#FFF3C4"/>';
    else return '';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="hop">' + g + '</g></g>';
  }
  /* ---------- ของสวยใหม่: ออร่า พาหนะ ท่าฉลอง กรอบ ฉายา (ไม่มีผลกับดวล) ---------- */
  function aura(id) {
    var c = '<g transform="translate(100 160)">', e = '</g>';
    switch (id) {
      case 'a_spark': return c + [[-70, -60], [66, -40], [-58, 40], [70, 50], [0, -100], [-80, -10]].map(function (p, i) { return '<path class="tw" style="animation-delay:' + (i * .35) + 's" d="M' + p[0] + ' ' + (p[1] - 8) + 'l3 5 5 3-5 3-3 5-3-5-5-3 5-3z" fill="#F7D98A"/>'; }).join('') + e;
      case 'a_bubble': return c + [[-66, 40, '#5FD4F5'], [70, 20, '#FF7AB6'], [-74, -30, '#F2C14E'], [60, -70, '#4ADE80'], [-20, -98, '#B074F5']].map(function (p, i) { return '<circle class="rise" style="animation-delay:' + (i * .6) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="none" stroke="' + p[2] + '" stroke-width="2.5"/>'; }).join('') + e;
      case 'a_aurora': return c + '<g class="spin"><circle r="92" fill="none" stroke="#5DCAA5" stroke-width="6" stroke-dasharray="40 18" opacity=".8"/></g><g class="spinr"><circle r="78" fill="none" stroke="#B074F5" stroke-width="4" stroke-dasharray="22 14" opacity=".8"/></g>' + e;
      case 'a_sakura': return c + '<g class="spin">' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<ellipse transform="rotate(' + a + ') translate(0 -88)" rx="7" ry="4.5" fill="#F4C0D1"/>'; }).join('') + '</g><g class="spinr">' + [30, 150, 270].map(function (a) { return '<ellipse transform="rotate(' + a + ') translate(0 -70)" rx="6" ry="4" fill="#ED93B1"/>'; }).join('') + '</g>' + e;
      case 'a_fire': return c + '<path class="flk" d="M-70 96q-22-60 6-96q2 34 18 44q-8-52 22-80q-4 50 24 72q10-24 4-46q34 40 14 106z" fill="#EF9F27" opacity=".75"/><path class="flk" style="animation-delay:.3s" d="M-46 96q-6-40 16-60q4 24 14 28q2-26 20-40q2 34 18 46q6 14 0 26z" fill="#FAC775" opacity=".85"/>' + e;
      case 'a_thunder': return c + '<circle class="glow" r="88" fill="#4EA8F2" opacity=".18"/><path class="zap" d="M-76-70l22 30-14 6 24 34" stroke="#8CC8F7" stroke-width="5" fill="none" stroke-linejoin="round"/><path class="zap" style="animation-delay:.5s" d="M74-60l-20 26 14 8-22 32" stroke="#E6F1FB" stroke-width="5" fill="none" stroke-linejoin="round"/>' + e;
      case 'a_galaxy': return c + '<circle r="96" fill="#2A1F6B" opacity=".55"/><g class="spin"><circle r="96" fill="none" stroke="#7F77DD" stroke-width="3" stroke-dasharray="4 12"/><circle cy="-96" r="6" fill="#F2C14E"/><circle cx="96" r="4.5" fill="#5FD4F5"/><circle cx="-96" r="4.5" fill="#FF7AB6"/></g><g class="spinr"><circle r="76" fill="none" stroke="#5FD4F5" stroke-width="2" stroke-dasharray="2 16"/><circle cy="76" r="4" fill="#fff"/></g>' +
        [[-60, -84], [70, -70], [84, 60], [-86, 50], [10, -108]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * .4) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="#fff"/>'; }).join('') + e;
    } return '';
  }
  function mount(id) {
    switch (id) {
      case 'm_cloud': return '<g class="bob2"><path d="M34 262q6-26 34-20q12-22 40-10q26-12 40 10q24-4 30 18q-2 10-12 10h-120q-14 0-12-8z" fill="#EEF4FF"/><path d="M40 262h140" stroke="#C9D8F7" stroke-width="3"/></g>';
      case 'm_carpet': return '<g class="bob2"><path d="M26 238l148 0l14 18l-148 0z" fill="#B8241F"/><path d="M34 242l136 0l9 10l-136 0z" fill="none" stroke="#F2C14E" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M26 238l-8 8M40 256l-8 8M174 238l8-6M188 256l8-6" stroke="#F2C14E" stroke-width="3"/></g>';
      case 'm_tuktuk': return '<rect x="30" y="196" width="150" height="58" rx="14" fill="#F2C14E"/><path d="M30 196q75-34 150 0z" fill="#B8891F"/><rect x="150" y="206" width="26" height="22" rx="4" fill="#8CC8F7"/><path class="shine" d="M40 214h100" stroke="#FFF3C4" stroke-width="3"/><circle cx="56" cy="256" r="12" fill="#26215C"/><circle cx="56" cy="256" r="5" fill="#C9C6DD"/><circle cx="158" cy="256" r="12" fill="#26215C"/><circle cx="158" cy="256" r="5" fill="#C9C6DD"/>';
      case 'm_longtail': return '<g class="bob2"><path d="M14 228q90 28 196-10l-12 26q-86 30-170 6z" fill="#B8891F"/><path d="M20 230q90 26 186-10" stroke="#FFF3C4" stroke-width="3" fill="none"/><path d="M200 220q10-30 2-44" stroke="#F2C14E" stroke-width="5" fill="none"/><path d="M196 178l14-8 2 14z" fill="#E24B4A"/><path d="M200 214l2-10M204 212l6-8" stroke="#4ADE80" stroke-width="3"/><path class="shine" d="M40 240q70 14 150-6" stroke="#FAC775" stroke-width="2.5" fill="none"/></g><path d="M0 262q30-8 60 0t60 0t60 0t60 0" stroke="#5FD4F5" stroke-width="3" fill="none" opacity=".7"/>';
      case 'm_cosmodragon': return '<g class="bob2"><path d="M4 250q40-40 96-30q56-10 96 30q-24 14-48 6q-24 16-48 4q-24 12-48-2q-24 8-48-8z" fill="#3C3489"/><path d="M190 238q34-6 44-40q-2 30-24 46z" fill="#3C3489"/><circle cx="226" cy="196" r="15" fill="#534AB7"/><circle cx="231" cy="193" r="3.5" fill="#F2C14E"/><path d="M218 184l-5-14 11 10zM232 182l5-14 1 15z" fill="#F2C14E"/><path class="wl" d="M70 226q-10-40 20-56q-2 26 14 44z" fill="#7F77DD"/><circle class="tw" cx="40" cy="244" r="2.5" fill="#F7D98A"/><circle class="tw" style="animation-delay:.8s" cx="150" cy="248" r="2.5" fill="#5FD4F5"/></g>';
    } return '';
  }
  var FRAME = { fr_mint: 'fr-mint', fr_rainbow: 'fr-rainbow', fr_gold: 'fr-gold', fr_diamond: 'fr-diamond' };
  function mini(look, size) { var e = (look && look.equip) || {}; size = size || 44;
    return '<span class="mini-av ' + (FRAME[e.frame] || '') + '" style="width:' + (size + 8) + 'px;height:' + (size + 8) + 'px">' + avatarSVG(look, { w: size, h: Math.round(size * 1.3), nopet: true, still: true, noaura: true }) + '</span>'; }
  var TITLE_C = { n_traveler: 'tt-purple', n_wordking: 'tt-gold', n_mathsage: 'tt-teal', n_andaman: 'tt-rainbow' };
  function nameHTML(name, look) { var t = ((look && look.equip) || {}).title, it = t && D.items[t];
    return '<b class="' + (TITLE_C[t] ? 'nm-' + TITLE_C[t] : '') + '">' + esc(name) + '</b>' + (it ? ' <span class="ttl ' + TITLE_C[t] + '">' + esc(it.tt || '') + '</span>' : ''); }
  function winFX(id) {
    var svg = function (inner) { return '<svg class="winfx" viewBox="0 0 320 200" aria-hidden="true">' + inner + '</svg>'; };
    switch (id) {
      case 'w_confetti': return svg([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<rect class="fall" style="animation-delay:' + (i * .18) + 's" x="' + (14 + i * 26) + '" y="0" width="8" height="12" rx="2" fill="' + ['#F2736B', '#F2C14E', '#5FD4F5', '#4ADE80', '#B074F5', '#FF7AB6'][i % 6] + '"/>'; }).join(''));
      case 'w_fireworks': return svg([[70, 60, '#FF7AB6', 0], [240, 70, '#F2C14E', .6], [160, 40, '#5FD4F5', 1.1]].map(function (f) { return '<circle class="fw" style="animation-delay:' + f[3] + 's" cx="' + f[0] + '" cy="' + f[1] + '" r="36" fill="none" stroke="' + f[2] + '" stroke-width="4" stroke-dasharray="3 7"/>'; }).join(''));
      case 'w_sakura': return svg([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<ellipse class="fall" style="animation-delay:' + (i * .3) + 's" cx="' + (20 + i * 31) + '" cy="0" rx="7" ry="4.5" fill="' + (i % 2 ? '#F4C0D1' : '#ED93B1') + '"/>'; }).join(''));
      case 'w_rainbow': return svg(['#F2736B', '#F2C14E', '#4ADE80', '#5FD4F5', '#B074F5'].map(function (c, i) { return '<path class="draw" style="animation-delay:' + (i * .12) + 's" d="M30 190a130 130 0 0 1 260 0" transform="translate(0 ' + (i * 9) + ')" stroke="' + c + '" stroke-width="8" fill="none"/>'; }).join(''));
      case 'w_dragon': return svg('<g class="fly"><path d="M10 120q60-50 120-30q40 10 50-10q-6 40-50 44q-60 6-120-4z" fill="#E24B4A"/><circle cx="182" cy="82" r="14" fill="#F2736B"/><circle cx="186" cy="78" r="3" fill="#2A1F05"/><path d="M60 100q-6-40 26-50q-4 26 10 40z" fill="#F2C14E"/></g><path class="flk" d="M196 86q40-6 70 10q-30 4-70 0z" fill="#F2C14E"/><text class="shine" x="300" y="160" text-anchor="end" fill="#FFF3C4" font-size="30" font-weight="700" font-family="Prompt">ชนะ</text>');
    } return '';
  }
  function avatarSVG(look, o) {
    o = o || {}; look = look || {}; var e = look.equip || {}, skin = SKIN[look.skin] || SKIN.s2, w = o.w || 200, h = o.h || 270;
    var body = '<g class="' + (o.still ? '' : 'bob') + '">' + backItem(e.back) + hairBack(e.hair) + outfit(e.outfit) +
      '<circle cx="100" cy="122" r="46" fill="' + skin + '"/>' + hairFront(e.hair) +
      '<g class="blink"><circle cx="84" cy="126" r="5.5" fill="#1d1b33"/><circle cx="116" cy="126" r="5.5" fill="#1d1b33"/></g><circle cx="86" cy="124" r="1.8" fill="#fff"/><circle cx="118" cy="124" r="1.8" fill="#fff"/>' +
      '<ellipse cx="76" cy="140" rx="7" ry="4.5" fill="#F2A1A1" opacity=".55"/><ellipse cx="124" cy="140" rx="7" ry="4.5" fill="#F2A1A1" opacity=".55"/><path d="M92 144q8 7 16 0" stroke="#1d1b33" stroke-width="3" fill="none" stroke-linecap="round"/>' + headItem(e.head) + '</g>';
    var petG = o.nopet ? '' : pet(e.pet, 150, 210, 0.95), au = o.noaura ? '' : aura(e.aura), mo = o.nopet ? '' : mount(e.mount);
    var vb = (au || mo) ? '-20 30 260 250' : '0 0 ' + (o.nopet ? 200 : 230) + ' 270';
    return '<svg viewBox="' + vb + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(o.label || 'อวาตาร์') + '"><defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#F2736B"/><stop offset=".33" stop-color="#F2C14E"/><stop offset=".66" stop-color="#5DCAA5"/><stop offset="1" stop-color="#7F77DD"/></linearGradient></defs>' +
      au + '<ellipse cx="100" cy="258" rx="58" ry="8" fill="#000" opacity=".25"/>' + body + mo + petG + '</svg>';
  }

  /* ---------------- บ้าน (ห้องสามมิติ) ---------------- */
  var THEME = { t_basic: ['#3A3566', '#2E2A57', '#7A5C46', 'plain'], t_paris: ['#6B4E5E', '#5A4050', '#9C7B5B', 'city'], t_krabi: ['#2E2864', '#251F55', '#6B4E3A', 'sea'], t_sakura: ['#5E3346', '#4E2A3B', '#B98B6A', 'sakura'], t_skylib: ['#1E2A5C', '#18224D', '#4A3C70', 'sky'] };
  var SLOTS = [[96, 250], [150, 278], [210, 300], [262, 270], [300, 240], [70, 196], [120, 170], [250, 180]];
  /* ---------------- ของแต่งบ้าน: ภาพสามมิติแบบมีด้านสว่าง/ด้านเงา ----------------
   * ib(a,b,h,z,…) = กล่องไอโซเมตริก ฐานกว้าง a (ตามแกน c) × b (ตามแกน r) สูง h ยกจากพื้น z
   * ของติดผนัง (wall) วาดหน้าตรง แล้วไปบิดตามแนวผนังตอนวางในห้อง */
  function ib(a, b, h, z, ct, cl, cr, extra) {
    z = z || 0; var P = function (x, y, up) { return (x).toFixed(1) + ' ' + (y - up).toFixed(1); };
    var bk = [-a / 2 + b / 2, -a / 4 - b / 4], rt = [a / 2 + b / 2, a / 4 - b / 4], fr = [a / 2 - b / 2, a / 4 + b / 4], lf = [-a / 2 - b / 2, -a / 4 + b / 4];
    var t = z + h;
    return '<path d="M' + P(lf[0], lf[1], z) + 'L' + P(fr[0], fr[1], z) + 'L' + P(fr[0], fr[1], t) + 'L' + P(lf[0], lf[1], t) + 'z" fill="' + cl + '"/>' +
      '<path d="M' + P(fr[0], fr[1], z) + 'L' + P(rt[0], rt[1], z) + 'L' + P(rt[0], rt[1], t) + 'L' + P(fr[0], fr[1], t) + 'z" fill="' + cr + '"/>' +
      '<path d="M' + P(bk[0], bk[1], t) + 'L' + P(rt[0], rt[1], t) + 'L' + P(fr[0], fr[1], t) + 'L' + P(lf[0], lf[1], t) + 'z" fill="' + ct + '"' + (extra || '') + '/>';
  }
  function legs(a, b, h, col) { var o = ''; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { var x = s[0] * a / 2 * .8 - s[1] * b / 2 * .8, y = (s[0] * a / 2 * .8 + s[1] * b / 2 * .8) / 2; o += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'v' + (-h) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>'; }); return o; }
  var FX = { // ของที่ใช้ได้: [ท่า, ข้อความ]
    f_bed: ['sleep', 'หลับฝันดี… Zz'], f_sofa: ['sit', 'นั่งพักสบายๆ'], f_cushion: ['sit', 'นั่งสมาธิ'], f_stool: ['sit', 'นั่งพัก'], f_throne: ['sit', 'นั่งบัลลังก์อย่างสง่า'],
    f_hammock: ['sleep', 'ไกวเปลเบาๆ'], f_desk: ['read', 'ตั้งใจทำการบ้าน'], f_books: ['read', 'อ่านเล่มโปรด'], f_bookcase: ['read', 'หยิบหนังสือมาอ่าน'], f_magicshelf: ['read', 'ท่องคาถาศัพท์ใหม่'],
    f_aquarium: ['look', 'ดูปลาว่ายน้ำ'], f_pond: ['look', 'ให้อาหารปลาคาร์ป'], f_piano: ['play', 'เล่นเปียโน ♪'], f_globe: ['look', 'หมุนหาประเทศไทย'], f_observatory: ['look', 'ส่องดาว'],
    f_teaset: ['sit', 'จิบชาอุ่นๆ'], f_swing: ['sit', 'ไกวชิงช้า'], f_bbq: ['look', 'ปิ้งหมูกระทะ'], f_mailbox: ['look', 'มีจดหมายจากเพื่อน'], f_waterfall: ['look', 'ฟังเสียงน้ำตก'],
    f_milkyway: ['look', 'นับดาว'], f_lighttree: ['look', 'ต้นไม้ส่องแสง'], f_flowerbed: ['look', 'รดน้ำดอกไม้']
  };
  var GLOW = { f_lamp: ['#FFD08A', 44], f_moonlamp: ['#F7D98A', 52], f_lanterns: ['#FF9C6E', 56], f_lighttree: ['#7BE8C6', 60], f_magicshelf: ['#F2C14E', 50], f_neon: ['#FF7AB6', 54], f_lampost: ['#FFE08A', 62], f_pond: ['#5FD4F5', 48], f_throne: ['#FF7AB6', 46], f_milkyway: ['#AFA9EC', 46] };
  function furni(id) {
    switch (id) {
      case 'f_bed': return ib(58, 34, 10, 0, '#8A6A4F', '#6B4E3A', '#4F3A2A') + ib(54, 30, 7, 10, '#F4F1FF', '#D9D3F5', '#BDB5EA') + ib(36, 30, 4, 17, '#7F77DD', '#6159C4', '#4A43A6') +
        ib(10, 22, 5, 17, '#FFFFFF', '#E9E6F7', '#D6D1EE', '') + '<g transform="translate(-20 -8)">' + ib(4, 34, 26, 0, '#9C7B5B', '#7A5C46', '#5A3A22') + '</g>';
      case 'f_desk': return legs(48, 24, 22, '#6B4E3A') + ib(50, 26, 4, 22, '#C9A06A', '#A87E4E', '#8A6438') + '<g transform="translate(-4 -30)">' + ib(14, 2, 10, 0, '#1E2A5C', '#2E3B73', '#14205A') + '</g><path d="M-8 -36l8-4 8 4-8 4z" fill="#4EA8F2" opacity=".9"/>' +
        '<g transform="translate(12 -26)">' + ib(8, 6, 3, 0, '#F2736B', '#D85A30', '#A9431F') + '</g><circle cx="-16" cy="-30" r="3" fill="#F2C14E"/>';
      case 'f_plant': return '<g class="sway">' + ib(14, 14, 14, 0, '#D9944A', '#BA7517', '#8C5410') + '<ellipse cx="0" cy="-15" rx="6" ry="3" fill="#4A2F17"/>' +
        '<path d="M0-14c-16-8-16-30 0-36 14 6 14 26 0 36z" fill="#3E9B7A"/><path d="M0-16c-20-2-26-16-18-24 12 2 16 12 18 24zM0-16c20-2 26-16 18-24-12 2-16 12-18 24z" fill="#2E7D63"/><path d="M0-14v-30" stroke="#1D5E49" stroke-width="1.5"/></g>';
      case 'f_rug': return '<ellipse cx="0" cy="2" rx="40" ry="20" fill="#B8432A"/><ellipse cx="0" cy="2" rx="34" ry="16" fill="#D85A30"/><ellipse cx="0" cy="2" rx="22" ry="10" fill="#F2C14E" opacity=".85"/><ellipse cx="0" cy="2" rx="10" ry="4.5" fill="#B8432A" opacity=".7"/>';
      case 'f_hammock': return '<path d="M-36 4v-40M36 4v-40" stroke="#6B4E3A" stroke-width="5" stroke-linecap="round"/><g class="sway"><path d="M-36-30q36 30 72 0" stroke="#F2736B" stroke-width="10" fill="none"/><path d="M-36-30q36 30 72 0" stroke="#F2C14E" stroke-width="3" fill="none" stroke-dasharray="6 6"/></g>';
      case 'f_aquarium': return ib(50, 22, 12, 0, '#3A2B1E', '#2A1F14', '#1E150C') + ib(48, 20, 30, 12, '#8CD8F7', '#4EA8F2', '#2A8FB8', ' opacity=".55"') +
        '<g class="swim"><path d="M-14-26l8-4v8z" fill="#F2736B"/><ellipse cx="-18" cy="-26" rx="6" ry="4" fill="#F2736B"/></g><g class="swim" style="animation-delay:-2s"><ellipse cx="10" cy="-20" rx="5" ry="3" fill="#F2C14E"/><path d="M14-20l6-3v6z" fill="#F2C14E"/></g>' +
        '<path d="M-10-12c2-8 6-8 3-16M12-12c-2-6-6-6-2-14" stroke="#3E9B7A" stroke-width="3" fill="none"/><circle class="rise" cx="4" cy="-30" r="1.6" fill="#E6F1FB"/>';
      case 'f_moonlamp': return ib(14, 14, 4, 0, '#C9C6DD', '#A5A1C4', '#837FA8') + '<path d="M0-4v-38" stroke="#C9C6DD" stroke-width="3"/><path d="M-13-44a15 15 0 1 0 26 0a11 11 0 1 1-26 0z" fill="#F7D98A"/><circle class="glow" cx="0" cy="-42" r="22" fill="#F2C14E" opacity=".25"/>';
      case 'f_observatory': return ib(40, 40, 18, 0, '#534AB7', '#3C3489', '#2B2470') + '<path d="M-20-18a20 16 0 0 1 40 0z" fill="#7F77DD"/><path d="M-20-18a20 16 0 0 1 40 0" fill="none" stroke="#AFA9EC" stroke-width="2"/><path d="M2-30l22-14" stroke="#EEEDFE" stroke-width="6" stroke-linecap="round"/><circle class="tw" cx="30" cy="-52" r="2.5" fill="#F7D98A"/>';
      case 'f_magicshelf': return ib(54, 16, 64, 0, '#6B4528', '#5A3A22', '#3D2616') + [0, 1, 2].map(function (k) { var y = -14 - k * 18; return '<path d="M-27 ' + (y + 6) + 'l27-13" stroke="#3D2616" stroke-width="2"/>' +
        [0, 1, 2, 3].map(function (j) { var x = -24 + j * 6, c = ['#B074F5', '#F2C14E', '#5FD4F5', '#FF7AB6'][(j + k) % 4]; return '<path d="M' + x + ' ' + (y + 4 - j * 3) + 'v-12l4-2v12z" fill="' + c + '"/>'; }).join(''); }).join('') + '<circle class="glow" cx="0" cy="-32" r="36" fill="#F2C14E" opacity=".16"/><path class="tw" d="M14-58l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#FFF3C4"/>';
      case 'f_lanterns': return '<path d="M-36-6v-44M36-6v-44" stroke="#6B4E3A" stroke-width="3"/><path d="M-36-48q36 14 72 0" stroke="#7A5C46" stroke-width="2" fill="none"/>' + [[-22, -38, '#F2736B'], [0, -34, '#F2C14E'], [22, -38, '#FF7AB6']].map(function (l, i) {
        return '<g class="sway" style="animation-delay:' + (i * .4) + 's"><ellipse cx="' + l[0] + '" cy="' + (l[1] + 10) + '" rx="8" ry="11" fill="' + l[2] + '"/><path d="M' + (l[0] - 8) + ' ' + (l[1] + 10) + 'h16" stroke="#00000033"/><circle class="glow" cx="' + l[0] + '" cy="' + (l[1] + 10) + '" r="15" fill="' + l[2] + '" opacity=".25"/></g>'; }).join('');
      case 'f_lighttree': return ib(18, 18, 10, 0, '#8A6A4F', '#6B4E3A', '#4F3A2A') + '<path d="M-4-10v-24h8v24z" fill="#5A3A22"/><circle cx="0" cy="-44" r="26" fill="#0F6E56"/><circle cx="-10" cy="-50" r="14" fill="#1D9E75"/><circle class="glow" cx="0" cy="-44" r="36" fill="#5DCAA5" opacity=".2"/>' +
        [[-12, -52], [10, -56], [14, -36], [-14, -34], [0, -66], [4, -44]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * .3) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="#C8FFEA"/>'; }).join('');
      case 'f_waterfall': return ib(56, 22, 66, 0, '#6E9A7E', '#5C7E68', '#45604F') + '<path d="M-30-60q10-8 22-4t20-6" stroke="#3E9B7A" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="18" cy="-40" r="5" fill="#3E9B7A"/><circle cx="22" cy="-20" r="4" fill="#2E7D63"/><circle cx="20" cy="-42" r="2" fill="#FF7AB6"/>' + '<path d="M-16-58l14-7v50l-14 7z" fill="#5FD4F5" opacity=".85"/><path class="flow" d="M-13-56v48M-9-58v48M-5-60v48" stroke="#E6F1FB" stroke-width="2" stroke-dasharray="6 6"/>' +
        '<ellipse cx="-6" cy="-2" rx="22" ry="6" fill="#9FE1CB" opacity=".8"/><circle class="rise" cx="-10" cy="-8" r="1.8" fill="#fff"/><circle class="rise" style="animation-delay:-1s" cx="0" cy="-8" r="1.4" fill="#fff"/>';
      case 'f_milkyway': return ib(30, 30, 8, 0, '#3C3489', '#2B2470', '#1E1854') + '<ellipse cx="0" cy="-34" rx="34" ry="22" fill="#1B1640"/><path class="shine" d="M-30-26q30-26 60-10" stroke="#AFA9EC" stroke-width="9" fill="none" opacity=".45"/>' +
        [[-20, -42], [6, -48], [22, -30], [-8, -24], [14, -50]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * .35) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="' + (i % 2 ? '#F7D98A' : '#fff') + '"/>'; }).join('');
      case 'f_throne': return '<circle class="glow" cx="0" cy="-28" r="42" fill="#FF7AB6" opacity=".18"/>' + ib(40, 30, 10, 0, '#F7D98A', '#F2C14E', '#C99A2E') + ib(30, 24, 8, 10, '#7F77DD', '#534AB7', '#3C3489') +
        '<path d="M-20-12v-44q20-18 40 0v44z" fill="#3C3489"/><path d="M-20-56q20-18 40 0" stroke="#F2C14E" stroke-width="4" fill="none"/><path class="tw" d="M0-66l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#FFF3C4"/><circle cx="-10" cy="-30" r="3" fill="#5FD4F5"/><circle cx="10" cy="-30" r="3" fill="#FF7AB6"/>';
      case 'f_cushion': return ib(26, 26, 8, 0, '#5FD4F5', '#2A8FB8', '#1F6E8E') + '<path d="M-10 -9q10-6 20 0" stroke="#E6F1FB" stroke-width="2" fill="none"/>';
      case 'f_cactus': return ib(14, 14, 10, 0, '#E8B07A', '#C98A50', '#A06830') + '<path d="M-4-10v-22a4 4 0 0 1 8 0v22z" fill="#3E9B7A"/><path d="M4-20h5v-8a3 3 0 0 1 6 0v10a4 4 0 0 1-4 4h-7z" fill="#2E7D63"/><circle cx="0" cy="-34" r="3" fill="#FF7AB6"/>';
      case 'f_books': return ib(22, 16, 5, 0, '#F2736B', '#D85A30', '#A9431F') + ib(20, 15, 5, 5, '#5FD4F5', '#2A8FB8', '#1F6E8E') + ib(22, 16, 5, 10, '#F2C14E', '#C99A2E', '#9C7418') + ib(18, 13, 4, 15, '#B074F5', '#8A52D8', '#6A3AB0');
      case 'f_stool': return legs(18, 18, 16, '#7A5C46') + ib(22, 22, 4, 16, '#C9A06A', '#A87E4E', '#8A6438');
      case 'f_teaset': return legs(30, 30, 12, '#6B4E3A') + ib(34, 34, 3, 12, '#C9A06A', '#A87E4E', '#8A6438') + '<ellipse cx="-4" cy="-19" rx="6" ry="5" fill="#F4F1FF"/><path d="M2-20l6-3" stroke="#F4F1FF" stroke-width="2"/><ellipse cx="9" cy="-15" rx="3" ry="2" fill="#F4F1FF"/>' +
        '<path class="steam" d="M-4-26q-3-5 0-10t0-10" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>';
      case 'f_lamp': return ib(14, 14, 3, 0, '#6B4E3A', '#5A3A22', '#3D2616') + '<path d="M0-3v-44" stroke="#3D2616" stroke-width="3"/><path d="M-12-44l4-16h16l4 16z" fill="#F7E7C4"/><path d="M-12-44h24" stroke="#D9C49A" stroke-width="2"/><circle class="glow" cx="0" cy="-48" r="18" fill="#FFD08A" opacity=".3"/>';
      case 'f_sofa': return ib(62, 26, 12, 0, '#E07A5F', '#C45C42', '#9E4430') + '<g transform="translate(-8 -4)">' + ib(62, 8, 24, 0, '#E89A80', '#C45C42', '#9E4430') + '</g>' +
        '<g transform="translate(-24 -12)">' + ib(8, 26, 18, 0, '#E89A80', '#C45C42', '#9E4430') + '</g><g transform="translate(24 12)">' + ib(8, 26, 18, 0, '#E89A80', '#C45C42', '#9E4430') + '</g>' + ib(26, 18, 4, 12, '#F2C14E', '#C99A2E', '#9C7418');
      case 'f_bookcase': return ib(48, 16, 58, 0, '#A87E4E', '#8A6438', '#6B4A26') + [0, 1, 2].map(function (k) { var y = -10 - k * 16; return '<path d="M-24 ' + (y + 6) + 'l24-12" stroke="#5A3A22" stroke-width="2"/>' +
        [0, 1, 2, 3, 4].map(function (j) { var x = -21 + j * 4.5, c = ['#F2736B', '#5FD4F5', '#F2C14E', '#3E9B7A', '#B074F5'][(j + k * 2) % 5]; return '<path d="M' + x + ' ' + (y + 4 - j * 2.2) + 'v-11l3.4-1.7v11z" fill="' + c + '"/>'; }).join(''); }).join('');
      case 'f_globe': return legs(16, 16, 10, '#6B4E3A') + ib(18, 18, 3, 10, '#A87E4E', '#8A6438', '#6B4A26') + '<path d="M0-13v-6" stroke="#C99A2E" stroke-width="3"/><g class="spinY"><circle cx="0" cy="-30" r="12" fill="#2A8FB8"/><path d="M-6-36q4 2 3 7t5 6M4-38q-2 4 2 8" stroke="#3E9B7A" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M-13-30a13 13 0 0 1 26 0" stroke="#F2C14E" stroke-width="2" fill="none"/>';
      case 'f_piano': return legs(50, 30, 16, '#1A1A1A') + ib(54, 34, 18, 16, '#2C2C2A', '#1A1A1A', '#0B0B0B') + '<path d="M-22 -30l26 13 4-2-26-13z" fill="#F4F1FF"/><path d="M-18-32l2 1M-12-29l2 1M-6-26l2 1M0-23l2 1" stroke="#1A1A1A" stroke-width="2"/>' +
        '<path d="M-26-34l30-15v-16l-30 15z" fill="#1A1A1A"/><path d="M-24-36l26-13" stroke="#F2C14E" stroke-width="1.5"/><text class="rise" x="14" y="-60" font-size="12" fill="#F7D98A">♪</text>';
      case 'f_flowerbed': return ib(44, 20, 8, 0, '#8A6A4F', '#6B4E3A', '#4F3A2A') + ib(40, 16, 2, 8, '#5A3A22', '#4A2F17', '#3D2616') + [[-14, -14, '#FF7AB6'], [-4, -12, '#F2C14E'], [6, -16, '#F2736B'], [14, -10, '#B074F5'], [-8, -18, '#fff']].map(function (f, i) {
        return '<g class="sway" style="animation-delay:' + (i * .3) + 's"><path d="M' + f[0] + ' ' + (f[1] + 6) + 'v-6" stroke="#2E7D63" stroke-width="2"/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="4" fill="' + f[2] + '"/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="1.5" fill="#F7D98A"/></g>'; }).join('');
      case 'f_mailbox': return '<path d="M0 0v-26" stroke="#6B4E3A" stroke-width="5"/>' + ib(16, 22, 14, 26, '#E24B4A', '#C0392B', '#922B21') + '<path d="M8-36v-12h6v4h-6" fill="#F2C14E" stroke="#C99A2E"/><rect x="-6" y="-40" width="8" height="3" fill="#2C2C2A"/>';
      case 'f_lampost': return ib(12, 12, 4, 0, '#2C2C2A', '#1A1A1A', '#0B0B0B') + '<path d="M0-4v-54" stroke="#2C2C2A" stroke-width="4"/><path d="M-8-58h16l-3-10h-10z" fill="#2C2C2A"/><rect x="-6" y="-66" width="12" height="9" fill="#FFE08A"/><circle class="glow" cx="0" cy="-62" r="16" fill="#FFE08A" opacity=".35"/>';
      case 'f_bbq': return legs(28, 22, 14, '#2C2C2A') + ib(32, 24, 10, 14, '#4A4A48', '#2C2C2A', '#1A1A1A') + '<path d="M-14-24l14 7 14-7-14-7z" fill="#E24B4A" opacity=".6"/><circle class="glow" cx="0" cy="-26" r="10" fill="#FF7A3A" opacity=".45"/>' +
        '<path class="steam" d="M-4-28q-3-6 0-12t0-12M6-28q-3-6 0-12" stroke="#D3D1C7" stroke-width="2" fill="none" opacity=".6"/>';
      case 'f_swing': return '<path d="M-34 4v-62M34 4v-62M-38-58h76" stroke="#7A5C46" stroke-width="5" stroke-linecap="round"/><g class="sway"><path d="M-14-58v40M14-58v40" stroke="#C9A06A" stroke-width="2"/>' + ib(30, 12, 4, 18, '#C9A06A', '#A87E4E', '#8A6438') + '</g>' +
        '<circle cx="-30" cy="-64" r="12" fill="#2E7D63"/><circle cx="30" cy="-66" r="14" fill="#3E9B7A"/>';
      case 'f_pond': return '<ellipse cx="0" cy="0" rx="40" ry="20" fill="#7A7972"/><ellipse cx="0" cy="0" rx="34" ry="16" fill="#2A8FB8"/><ellipse cx="0" cy="0" rx="34" ry="16" fill="#5FD4F5" opacity=".35" class="glow"/>' +
        '<g class="swim"><ellipse cx="-12" cy="0" rx="7" ry="3" fill="#F2736B"/><path d="M-5 0l5-3v6z" fill="#F2736B"/></g><g class="swim" style="animation-delay:-3s"><ellipse cx="10" cy="4" rx="6" ry="3" fill="#fff"/><circle cx="8" cy="3" r="1.5" fill="#F2736B"/></g>' +
        '<ellipse cx="18" cy="-6" rx="7" ry="3" fill="#3E9B7A"/><circle cx="18" cy="-8" r="2" fill="#FF7AB6"/>';
      // ของติดผนัง (วาดหน้าตรง ศูนย์กลาง 0,0)
      case 'f_frame': return '<rect x="-20" y="-15" width="40" height="30" rx="2" fill="#C99A2E"/><rect x="-16" y="-11" width="32" height="22" fill="#8CD8F7"/><path d="M-16 4l10-8 8 6 8-6 6 5v10h-32z" fill="#2E7D63"/><path d="M-16 8q8-3 16 0t16 0v3h-32z" fill="#2A8FB8"/><circle cx="10" cy="-5" r="3" fill="#FFF3C4"/>';
      case 'f_clock': return '<circle r="14" fill="#F4F1FF" stroke="#7A5C46" stroke-width="4"/><path d="M0 0v-9" stroke="#2C2C2A" stroke-width="2.5" stroke-linecap="round"/><path class="tick" d="M0 0l7 3" stroke="#E24B4A" stroke-width="2" stroke-linecap="round"/><circle r="2" fill="#2C2C2A"/>';
      case 'f_shelfw': return '<rect x="-24" y="4" width="48" height="5" fill="#A87E4E"/><path d="M-18 4c-6-8-2-16 4-14M-10 4v-12M8 4c-2-10 8-14 10-6M16 4l2-10" stroke="#3E9B7A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<rect x="-20" y="-2" width="8" height="6" fill="#D9944A"/><rect x="4" y="-2" width="8" height="6" fill="#5FD4F5"/><path class="sway" d="M18 9v14" stroke="#2E7D63" stroke-width="3"/>';
      case 'f_neon': return '<rect x="-30" y="-13" width="60" height="26" rx="6" fill="#1B1640"/><text class="neon" x="0" y="6" text-anchor="middle" font-size="16" font-weight="700" fill="#FF7AB6" font-family="Prompt">ขยัน</text><rect x="-30" y="-13" width="60" height="26" rx="6" fill="none" stroke="#5FD4F5" stroke-width="2" class="neon"/>';
      case 'f_starmap': return '<rect x="-30" y="-20" width="60" height="40" rx="3" fill="#1B1640" stroke="#AFA9EC" stroke-width="2"/><path d="M-20 8l10-12 12 6 14-14" stroke="#7F77DD" stroke-width="1.5" fill="none"/>' +
        [[-20, 8], [-10, -4], [2, 2], [16, -12], [-18, -12], [20, 10]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * .4) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#F7D98A"/>'; }).join('');
    } return '';
  }
  function roomSVG(h, o) {
    o = o || {}; var t = THEME[h.theme] || THEME.t_basic, view = '';
    if (t[3] === 'sea') view = '<path d="M226 150l22-22 16 16 24-26 26 28v54l-88-44z" fill="#3E7D6B"/><g class="wave"><path d="M226 160l88 44v10l-88-44z" fill="#2A8FB8"/></g><circle cx="292" cy="124" r="8" fill="#FFF3C4"/>';
    else if (t[3] === 'city') view = '<path d="M232 166v-30h10v34zM248 174v-46h12v52zM266 182v-36h10v42zM282 190v-54h4l4-12 4 12v62z" fill="#3A2B3E"/><circle class="tw" cx="252" cy="140" r="2" fill="#F7D98A"/>';
    else if (t[3] === 'sakura') view = '<circle cx="250" cy="140" r="20" fill="#ED93B1"/><circle cx="280" cy="150" r="22" fill="#F4C0D1"/><path d="M262 160v40" stroke="#5A3A22" stroke-width="4"/><circle class="tw" cx="296" cy="130" r="3" fill="#FBEAF0"/>';
    else if (t[3] === 'sky') view = '<circle class="tw" cx="244" cy="126" r="2.5" fill="#fff"/><circle class="tw" cx="270" cy="140" r="2" fill="#F7D98A"/><circle class="tw" cx="296" cy="150" r="2.5" fill="#fff"/><path d="M250 170a14 14 0 1 0 22 4a10 10 0 1 1-22-4z" fill="#FFF3C4"/>';
    var items = (h.slots || []).map(function (id, i) { if (!id || !SLOTS[i]) return ''; return '<g transform="translate(' + SLOTS[i][0] + ' ' + SLOTS[i][1] + ')"' + (o.edit ? ' data-slot="' + i + '" style="cursor:pointer"' : '') + '>' + furni(id) + '</g>'; }).join('');
    var empty = o.edit ? SLOTS.map(function (p, i) { return (h.slots || [])[i] ? '' : '<g data-slot="' + i + '" style="cursor:pointer"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#F2C14E" opacity=".25"/><path d="M' + (p[0] - 6) + ' ' + p[1] + 'h12M' + p[0] + ' ' + (p[1] - 6) + 'v12" stroke="#F2C14E" stroke-width="2.5"/></g>'; }).join('') : '';
    return '<svg viewBox="0 0 370 360" width="100%" role="img" aria-label="ห้องในบ้าน"><path d="M185 30L350 115V250L185 335L20 250V115Z" fill="#141033"/>' +
      '<path d="M185 30L20 115V250L185 165Z" fill="' + t[0] + '"/><path d="M185 30L350 115V250L185 165Z" fill="' + t[1] + '"/>' +
      '<path d="M20 250L185 165L350 250L185 335Z" fill="' + t[2] + '"/><path d="M61 271L226 186M102 292L267 207M144 313L309 228M61 229L226 314M102 208L267 293M144 186L309 271" stroke="#000" stroke-opacity=".12"/>' +
      '<path d="M226 96L314 141V214L226 169Z" fill="#7FC7E8"/>' + view + '<path d="M226 96L314 141V214L226 169Z" fill="none" stroke="#F2C14E" stroke-width="3"/>' + items + empty + '</svg>';
  }

  /* ---------------- ภาพย่อของ ---------------- */
  function thumb(id) {
    var it = D.items[id] || {}, sv = '';
    if (it.slot === 'outfit') sv = '<svg viewBox="50 160 100 100" width="56" height="56">' + outfit(id) + '</svg>';
    else if (it.slot === 'hair') sv = '<svg viewBox="40 40 120 120" width="56" height="56"><circle cx="100" cy="122" r="46" fill="' + SKIN.s2 + '"/>' + hairBack(id) + hairFront(id) + '</svg>';
    else if (it.slot === 'head') sv = '<svg viewBox="40 14 120 100" width="56" height="56">' + headItem(id) + '</svg>';
    else if (it.slot === 'back') sv = '<svg viewBox="20 80 160 180" width="56" height="56">' + backItem(id) + '</svg>';
    else if (it.slot === 'pet') sv = '<svg viewBox="-6 -10 70 70" width="56" height="56">' + pet(id, 0, 0, 1) + '</svg>';
    else if (it.slot === 'theme') { var t = THEME[id] || THEME.t_basic; sv = '<svg viewBox="0 0 56 56" width="56" height="56"><path d="M28 6L52 18V40L28 52L4 40V18Z" fill="' + t[2] + '"/><path d="M28 6L4 18V34L28 22Z" fill="' + t[0] + '"/><path d="M28 6L52 18V34L28 22Z" fill="' + t[1] + '"/></svg>'; }
    else if (it.slot === 'furni') sv = '<svg viewBox="-42 -46 84 84" width="56" height="56">' + furni(id) + '</svg>';
    else if (it.slot === 'aura') sv = '<svg viewBox="-10 50 220 220" width="56" height="56">' + aura(id) + '<circle cx="100" cy="150" r="26" fill="' + SKIN.s2 + '"/></svg>';
    else if (it.slot === 'mount') sv = '<svg viewBox="0 150 240 120" width="56" height="56">' + mount(id) + '</svg>';
    else if (it.slot === 'win') sv = winFX(id).replace('class="winfx" viewBox="0 0 320 200"', 'viewBox="0 0 320 200" width="56" height="56"');
    else if (it.slot === 'frame') sv = '<span class="mini-av ' + FRAME[id] + '" style="width:48px;height:48px"></span>';
    else if (it.slot === 'title') sv = '<span class="ttl big ' + TITLE_C[id] + '">' + esc(it.tt) + '</span>';
    else if (it.slot === 'use') sv = '<svg viewBox="0 0 56 56" width="56" height="56"><path d="M22 8h12v10l10 14v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V32l10-14z" fill="' + (id === 'c_boost2' ? '#B074F5' : '#4EA8F2') + '"/><path d="M22 8h12" stroke="#fff" stroke-width="3"/><path class="tw" d="M28 30l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFF3C4"/></svg>';
    return sv;
  }
  function reqTxt(it) { if (!it.req || D.test) return ''; var need = [];
    if (it.req.lv && D.me.lv < it.req.lv) need.push('เลเวล ' + it.req.lv); if (it.req.streak && (D.me.streak || 0) < it.req.streak) need.push('ไฟ ' + it.req.streak + ' วัน');
    return need.length ? 'ปลดล็อก: ' + need.join(' + ') : ''; }
  function itemCard(id, act) {
    var it = D.items[id], r = RAR[it.r], own = D.owned[id], st = D.stock[id], lock = !own && reqTxt(it);
    var price = it.shop === 'honor' ? 'ทำให้ได้เท่านั้น' : (own && it.slot !== 'use' ? 'มีแล้ว' : fmt(it.p) + ' XP');
    return '<button type="button" class="ic' + (it.r === 'm' ? ' myth' : '') + (lock ? ' lock' : '') + '" data-act="' + (act || 'item') + '" data-id="' + id + '" style="border-color:' + r[1] + ';background:' + r[2] + (it.r === 'l' ? ';box-shadow:0 0 18px rgba(242,193,78,.25)' : '') + '">' +
      '<span class="th">' + thumb(id) + '</span><b>' + esc(it.n) + '</b><small style="color:' + r[1] + '">' + r[0] + (st != null ? ' · เหลือ ' + st + '/' + it.stock : '') + '</small>' +
      (lock ? '<small class="lk">' + lock + '</small>' : '') + '<small class="pr">' + price + (own && it.slot === 'use' ? ' · มี ' + own : '') + '</small></button>';
  }

  /* ---------------- เรียก API ---------------- */
  function W(op, extra) {
    return A.api('world', Object.assign({ token: S.token, op: op }, extra || {})).then(function (r) {
      if (r && r.auth === false) { A.set(null); location.href = A.loginUrl('/apps/world.html'); throw new Error('auth'); }
      return r;
    });
  }
  /* ---------------- เสียงในบ้าน (สร้างจากโค้ด ไม่ต้องโหลดไฟล์) ---------------- */
  var SND = (function () {
    var C = null, M = null, on = true; try { on = localStorage.getItem('aw_snd') !== '0'; } catch (e) {}
    function ac() { if (!C) { var K = window.AudioContext || window.webkitAudioContext; if (!K) return null; C = new K(); M = C.createGain(); M.gain.value = 0.45; M.connect(C.destination); } if (C.state === 'suspended') C.resume(); return C; }
    function T(t) { return C.currentTime + t; }
    function tone(f, t, d, o) { o = o || {}; var x = C.createOscillator(), g = C.createGain(), v = o.v || 0.25; x.type = o.type || 'sine'; x.frequency.setValueAtTime(f, T(t)); if (o.f2) x.frequency.exponentialRampToValueAtTime(o.f2, T(t + d));
      g.gain.setValueAtTime(0, T(t)); g.gain.linearRampToValueAtTime(v, T(t + (o.at || 0.006))); g.gain.exponentialRampToValueAtTime(0.001, T(t + d)); x.connect(g); g.connect(M); x.start(T(t)); x.stop(T(t + d + 0.05)); }
    function noise(t, d, o) { o = o || {}; var n = Math.floor(C.sampleRate * d), b = C.createBuffer(1, n, C.sampleRate), a = b.getChannelData(0), fade = o.fade !== 0;
      for (var i = 0; i < n; i++) { var k = i / n; a[i] = (Math.random() * 2 - 1) * (fade ? 1 - k : Math.sin(Math.PI * k)); }
      var s = C.createBufferSource(); s.buffer = b; var f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.lp || 2000, T(t)); if (o.sw) f.frequency.exponentialRampToValueAtTime(o.sw, T(t + d));
      var h = C.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = o.hp || 20; var g = C.createGain(); g.gain.value = o.v || 0.2; s.connect(f); f.connect(h); h.connect(g); g.connect(M); s.start(T(t)); }
    function arp(fs, st, d, o) { fs.forEach(function (f, i) { tone(f, i * st, d, o); }); }
    function bub(n, t0, sp) { for (var i = 0; i < n; i++) { var f = 300 + Math.random() * 500; tone(f, t0 + i * sp + Math.random() * 0.04, 0.1, { f2: f * 2.4, v: 0.14 }); } }
    var P = 0, S = {
      cloudcat: function () { tone(700, 0, 0.45, { type: 'triangle', f2: 1150, v: 0.2, at: 0.08 }); tone(1100, 0.3, 0.35, { type: 'triangle', f2: 620, v: 0.18 }); for (var i = 0; i < 6; i++) noise(0.75 + i * 0.09, 0.07, { v: 0.08, lp: 300 }); },
      fox: function () { tone(900, 0, 0.25, { type: 'triangle', f2: 1400, v: 0.18, at: 0.04 }); tone(1300, 0.22, 0.2, { type: 'triangle', f2: 800, v: 0.15 }); noise(0.4, 0.5, { v: 0.15, lp: 3000, hp: 600, fade: 0 }); },
      turtle: function () { bub(5, 0, 0.11); tone(220, 0, 0.3, { f2: 260, v: 0.08 }); },
      dragon: function () { tone(90, 0, 0.9, { type: 'sawtooth', f2: 60, v: 0.16, at: 0.15 }); noise(0, 0.9, { v: 0.12, lp: 500, fade: 0 }); arp([1568, 2093, 2637], 0.12, 0.4, { v: 0.06 }); },
      pet: function () { tone(1200, 0, 0.12, { type: 'triangle', f2: 1700, v: 0.15 }); tone(1500, 0.14, 0.15, { type: 'triangle', f2: 1100, v: 0.13 }); },
      bed: function () { noise(0, 0.4, { v: 0.4, lp: 350 }); tone(95, 0, 0.35, { f2: 60, v: 0.2 }); },
      hammock: function () { [0, 0.7].forEach(function (t) { tone(500, t, 0.35, { type: 'triangle', f2: 380, v: 0.05, at: 0.12 }); noise(t, 0.6, { v: 0.08, lp: 900, fade: 0 }); }); },
      sofa: function () { noise(0, 0.35, { v: 0.35, lp: 420 }); tone(115, 0, 0.3, { f2: 75, v: 0.2 }); },
      cushion: function () { noise(0, 0.18, { v: 0.3, lp: 600 }); tone(180, 0, 0.15, { f2: 120, v: 0.12 }); },
      stool: function () { tone(420, 0, 0.12, { type: 'triangle', f2: 300, v: 0.25 }); noise(0, 0.05, { v: 0.2, lp: 2500 }); },
      rug: function () { noise(0, 0.45, { v: 0.12, lp: 1800, hp: 300, fade: 0 }); },
      desk: function () { for (var i = 0; i < 7; i++) noise(i * 0.07, 0.05, { v: 0.1, lp: 6000, hp: 2500 }); },
      books: function () { [0, 0.18, 0.36].forEach(function (t) { noise(t, 0.14, { v: 0.18, lp: 5000, hp: 1200, fade: 0 }); }); },
      bookcase: function () { noise(0, 0.25, { v: 0.15, lp: 1500, fade: 0 }); tone(200, 0.25, 0.1, { type: 'triangle', v: 0.2 }); },
      magicshelf: function () { arp([880, 1175, 1397, 1760, 2349], 0.07, 0.5, { type: 'triangle', v: 0.12 }); noise(0, 0.6, { v: 0.04, lp: 9000, hp: 4000, fade: 0 }); },
      globe: function () { for (var i = 0; i < 9; i++) tone(1800, i * 0.06 * (1 + i * 0.12), 0.03, { type: 'square', v: 0.05 }); },
      observatory: function () { tone(300, 0, 0.7, { type: 'sawtooth', f2: 500, v: 0.04, at: 0.1 }); tone(1320, 0.7, 0.3, { v: 0.12 }); },
      teaset: function () { noise(0, 0.6, { v: 0.1, lp: 3000, hp: 800, fade: 0 }); tone(2093, 0.65, 0.9, { v: 0.14 }); tone(3136, 0.65, 0.6, { v: 0.06 }); },
      bbq: function () { noise(0, 1.1, { v: 0.18, lp: 7000, hp: 2500 }); noise(0, 0.4, { v: 0.1, lp: 500 }); },
      piano: function () { P++; arp(P % 2 ? [523, 659, 784, 1046] : [392, 440, 523, 587, 523], P % 2 ? 0.13 : 0.15, 0.8, { type: 'triangle', v: 0.2 }); },
      lamp: function () { noise(0, 0.03, { v: 0.4, lp: 6000, hp: 1500 }); tone(1200, 0, 0.05, { type: 'square', v: 0.05 }); },
      moonlamp: function () { tone(1568, 0, 1.4, { v: 0.12 }); tone(2352, 0, 1, { v: 0.05 }); },
      lanterns: function () { noise(0, 0.8, { v: 0.06, lp: 1200, fade: 0 }); [1760, 2217, 1975, 2637].forEach(function (f, i) { tone(f, 0.1 + i * 0.17, 0.6, { v: 0.07 }); }); },
      neon: function () { tone(120, 0, 0.6, { type: 'sawtooth', v: 0.05 }); noise(0, 0.08, { v: 0.2, lp: 8000, hp: 2000 }); noise(0.15, 0.06, { v: 0.15, lp: 8000, hp: 2000 }); },
      lampost: function () { noise(0, 0.03, { v: 0.3, lp: 5000, hp: 1000 }); tone(1047, 0.05, 0.5, { v: 0.12 }); },
      lighttree: function () { for (var i = 0; i < 8; i++) tone(1500 + Math.random() * 1500, i * 0.07, 0.25, { v: 0.06 }); },
      frame: function () { noise(0, 1.2, { v: 0.14, lp: 900, sw: 300, fade: 0 }); },
      clock: function () { [0, 0.4, 0.8, 1.2].forEach(function (t, i) { tone(i % 2 ? 1600 : 2000, t, 0.04, { type: 'square', v: 0.08 }); }); },
      shelfw: function () { noise(0, 0.35, { v: 0.1, lp: 4000, hp: 1500, fade: 0 }); noise(0.3, 0.25, { v: 0.07, lp: 4000, hp: 1500, fade: 0 }); },
      starmap: function () { arp([1319, 1568, 1976], 0.09, 0.5, { v: 0.1 }); },
      aquarium: function () { bub(7, 0, 0.09); },
      pond: function () { tone(400, 0, 0.15, { f2: 1300, v: 0.25 }); noise(0.05, 0.3, { v: 0.15, lp: 1500 }); bub(3, 0.35, 0.1); },
      waterfall: function () { noise(0, 1.4, { v: 0.2, lp: 2500, hp: 200, fade: 0 }); },
      plant: function () { noise(0, 0.3, { v: 0.12, lp: 3000, hp: 900, fade: 0 }); },
      cactus: function () { tone(1760, 0, 0.2, { type: 'triangle', v: 0.15 }); },
      flowerbed: function () { tone(220, 0, 0.8, { type: 'sawtooth', f2: 240, v: 0.04, at: 0.1 }); tone(225, 0, 0.8, { type: 'sawtooth', v: 0.03, at: 0.1 }); },
      mailbox: function () { tone(300, 0, 0.08, { type: 'square', v: 0.08 }); arp([784, 1047], 0.12, 0.4, { v: 0.15 }); },
      swing: function () { [0, 0.6].forEach(function (t) { noise(t, 0.5, { v: 0.12, lp: 1200, hp: 200, fade: 0 }); }); tone(450, 0.25, 0.3, { type: 'triangle', f2: 350, v: 0.04 }); },
      door: function () { [0, 0.18].forEach(function (t) { tone(180, t, 0.08, { f2: 120, v: 0.4 }); noise(t, 0.05, { v: 0.25, lp: 1200 }); }); },
      milkyway: function () { tone(220, 0, 1.6, { v: 0.08, at: 0.4 }); tone(330, 0.2, 1.4, { v: 0.06, at: 0.4 }); arp([1760, 2093, 2637, 3136], 0.2, 0.6, { v: 0.05 }); },
      throne: function () { arp([523, 659, 784], 0.12, 0.25, { type: 'sawtooth', v: 0.08 }); tone(1047, 0.36, 0.8, { type: 'sawtooth', v: 0.1 }); },
      thing: function () { arp([1047, 1319], 0.08, 0.3, { type: 'triangle', v: 0.1 }); },
      place: function () { tone(600, 0, 0.1, { f2: 300, v: 0.25 }); },
      remove: function () { noise(0, 0.25, { v: 0.15, lp: 6000, sw: 500, fade: 0 }); },
      auto: function () { for (var i = 0; i < 10; i++) tone(800 + i * 120, i * 0.05, 0.15, { type: 'triangle', v: 0.08 }); },
      buy: function () { arp([1319, 1760], 0.08, 0.4, { type: 'square', v: 0.06 }); },
      star: function () { arp([784, 988, 1175, 1568], 0.07, 0.35, { type: 'triangle', v: 0.15 }); },
      quest: function () { arp([523, 523, 523, 659], 0.12, 0.2, { type: 'square', v: 0.06 }); tone(784, 0.5, 0.7, { type: 'square', v: 0.07 }); },
      tap: function () { tone(1400, 0, 0.05, { type: 'square', v: 0.06 }); },
      lvl: function () { arp([392, 523, 659, 784, 1047], 0.08, 0.3, { type: 'triangle', v: 0.14 }); }
    };
    function play(k) { if (!on || !S[k]) return; try { if (ac()) S[k](); } catch (e) {} }
    return {
      play: play,
      item: function (id) { var k = String(id || '').replace(/^[a-z]+_/, ''); play(S[k] ? k : (/^p_/.test(id) ? 'pet' : 'thing')); },
      on: function () { return on; },
      toggle: function () { on = !on; try { localStorage.setItem('aw_snd', on ? '1' : '0'); } catch (e) {} if (on) play('tap'); return on; }
    };
  })();
  /* หมวดของแต่งบ้าน: ใช้แยกในร้านและถาดของ */
  var HCAT = [['rest', 'ที่นอน ที่นั่ง', 'bed hammock sofa cushion stool rug'], ['study', 'หนังสือ เรียนรู้', 'desk books bookcase magicshelf globe observatory'], ['kitchen', 'ครัว ของกิน', 'teaset bbq'],
    ['music', 'ดนตรี', 'piano'], ['light', 'แสงไฟ', 'lamp moonlamp lanterns neon lampost lighttree'], ['wall', 'ของติดผนัง', 'frame clock shelfw starmap'],
    ['nature', 'น้ำ ต้นไม้', 'aquarium pond waterfall plant cactus flowerbed'], ['outdoor', 'นอกบ้าน', 'mailbox swing'], ['special', 'ของพิเศษ', 'milkyway throne']];
  function hcatOf(id) { var it = D.items[id] || {}; if (it.slot === 'theme') return 'theme'; var k = String(id).replace(/^[a-z]+_/, ''); for (var i = 0; i < HCAT.length; i++) if ((' ' + HCAT[i][2] + ' ').indexOf(' ' + k + ' ') >= 0) return HCAT[i][0];
    return it.wall ? 'wall' : it.light ? 'light' : it.out ? 'outdoor' : 'other'; }
  function hcatName(c) { if (c === 'theme') return 'ธีมห้อง'; if (c === 'other') return 'อื่นๆ'; for (var i = 0; i < HCAT.length; i++) if (HCAT[i][0] === c) return HCAT[i][1]; return c; }
  function hcatGroup(ids) { var order = HCAT.map(function (x) { return x[0]; }).concat(['theme', 'other']), g = {}; ids.forEach(function (id) { var c = hcatOf(id); (g[c] = g[c] || []).push(id); });
    return order.filter(function (c) { return g[c]; }).map(function (c) { return [c, g[c]]; }); }
  function toast(m, kind) { var t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600); }
  function burst(txt) { if (reduce) return toast(txt, 'ok'); var b = document.createElement('div'); b.className = 'burst'; b.innerHTML = '<span>' + esc(txt) + '</span>'; for (var i = 0; i < 14; i++) { var s = document.createElement('i'); s.style.setProperty('--a', (i * 360 / 14) + 'deg'); b.appendChild(s); } document.body.appendChild(b); setTimeout(function () { b.remove(); }, 1600); }
  function refresh() { return W('get').then(function (r) { if (!r.ok) { toast(r.msg || 'โหลดไม่สำเร็จ', 'err'); return; } D = r; if (r.got > 0) burst('+' + fmt(r.got) + ' XP จากการเรียน'); render(); }); }

  /* ---------------- หน้าต่างๆ ---------------- */
  function head() {
    return '<header class="top"><div class="me">' + mini(D.me.look, 44) + '<div><span>' + nameHTML(D.me.name, D.me.look) + '</span><small>เลเวล ' + D.me.lv + ' · ไฟ ' + (D.me.streak || 0) + ' วัน</small></div></div>' +
      (D.test ? '<span class="pill teal" style="margin-left:auto;margin-right:6px">โหมดทดสอบ</span>' : '') + '<div class="wal"><svg width="16" height="16" viewBox="0 0 24 24" fill="#F2C14E" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg><span>' + fmt(D.bal) + '</span></div></header>';
  }
  function vHome() {
    var pk = D.perk, pct = Math.round(pk.pct * 100);
    return '<section class="hero"><div class="scene">' + sceneSVG() + '</div>' +
      '<div class="pill-row"><span class="pill gold">XP ใช้ได้ ' + fmt(D.bal) + '</span><span class="pill">XP สะสม ' + fmt(D.me.xp) + '</span><span class="pill teal">พลัง +' + pct + '%</span></div></section>' +
      '<div class="grid2">' +
      '<button type="button" class="tile" data-go="shop"><b>ถนนช้อปปิ้ง</b><small>7 ร้าน มีหอตำนานด้วย</small></button>' +
      '<button type="button" class="tile" data-go="duel"><b>ลานดวล</b><small>' + (D.duels.filter(function (d) { return d.status !== 'done' && d.status !== 'cancel' && (!d.me || !d.me.done); }).length || 'ท้าเพื่อน') + (D.duels.length ? ' ดวลที่รออยู่' : '') + '</small></button>' +
      '<button type="button" class="tile" data-go="house"><b>บ้านของฉัน</b><small>ความงาม ' + fmt(D.me.beauty) + ' · ' + (D.likes || 0) + ' ถูกใจ</small></button>' +
      '<button type="button" class="tile" data-go="friends"><b>เพื่อนและทีม</b><small>' + D.friends.length + ' เพื่อน · โค้ด ' + esc(D.code) + '</small></button></div>' +
      '<section class="card"><div class="row"><b>XP จากการเรียนวันนี้</b><b class="gold-t">' + fmt(D.today) + '/' + fmt(D.dayCap) + '</b></div><div class="bar"><i style="width:' + Math.min(100, Math.round(D.today / D.dayCap * 100)) + '%"></i></div>' +
      '<p class="mut">รับได้วันละไม่เกิน ' + fmt(D.dayCap) + ' XP เพื่อให้ทุกคนเรียนสม่ำเสมอ' + (D.pending ? ' · ยังมี ' + fmt(D.pending) + ' XP รอเข้ากระเป๋าวันถัดไป ไม่หายไปไหน' : '') + '</p></section>' +
      (D.gachaFree ? (D.today >= D.gachaNeed ? '<button type="button" class="cta teal" data-act="gacha">หมุนกาชาปองฟรีวันนี้</button>' : '<p class="mut center">เรียนให้ได้ ' + D.gachaNeed + ' XP วันนี้ แล้วหมุนกาชาปองฟรีได้ 1 ครั้ง (ตอนนี้ ' + D.today + ')</p>') : '') +
      '<section class="card"><h3>พลังที่ใช้อยู่</h3>' + (pk.parts.length ? pk.parts.map(function (p) { return '<div class="row"><span>' + esc(p[0]) + '</span><b class="teal-t">+' + Math.round(p[1] * 100) + '%</b></div>'; }).join('') : '<p class="mut">ยังไม่มี — ใส่สัตว์เลี้ยงหรือวางของพลังในบ้าน แล้วเรียนจะได้ XP มากขึ้น</p>') +
      '<p class="mut">พลังรวมสูงสุด +30% (ไม่นับยา) · ช่วยการเรียนเท่านั้น ไม่มีผลกับการดวล</p></section>' +
      '<section class="card"><h3>สมุดสะสมเซ็ต</h3>' + D.sets.map(function (s) { return '<div class="setrow"><div class="row"><span>' + esc(s.n) + '</span><b>' + s.have + '/' + s.items.length + '</b></div><div class="bar"><i style="width:' + Math.round(s.have / s.items.length * 100) + '%"></i></div><small class="mut">ครบเซ็ต: XP ทุกอย่าง +' + Math.round(s.bonus * 100) + '% ถาวร · ' + s.items.map(function (id) { return (D.owned[id] ? '✓ ' : '') + esc(D.items[id].n); }).join(' · ') + '</small></div>'; }).join('') + '</section>' +
      '<section class="card"><h3>ได้ XP อย่างไร</h3><p class="mut">เรียนใน English Step หรือ Math Quest แล้วกลับมาที่นี่ XP จะเข้ากระเป๋าอัตโนมัติ · XP สะสมบอกเลเวลและไม่มีวันลด ส่วน XP ใช้ได้คือเงินในกระเป๋า</p><div class="grid2"><a class="tile sm" href="/english-step/?app=1"><b>English Step</b><small>ทบทวนคำ ผ่านบทเรียน</small></a><a class="tile sm" href="/mathquest/"><b>Math Quest</b><small>เหรียญ 1 = 5 XP</small></a></div>' +
      '<label class="chk"><input type="checkbox" data-act="still"' + (document.documentElement.classList.contains('still') ? ' checked' : '') + '> โหมดประหยัด (หยุดภาพเคลื่อนไหว)</label></section>';
  }
  function sceneSVG() {
    return '<svg viewBox="0 0 360 300" width="100%" role="img" aria-label="ตัวละครของคุณในโลก Aloof"><rect width="360" height="190" fill="#1E2A5C"/><circle cx="300" cy="50" r="18" fill="#FFF3C4"/><circle class="glow" cx="300" cy="50" r="36" fill="#FFF3C4" opacity=".3"/>' +
      '<g class="tw"><path d="M50 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#F7D98A"/></g><g class="tw" style="animation-delay:1s"><path d="M160 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F7D98A"/></g><g class="tw" style="animation-delay:.5s"><circle cx="230" cy="80" r="2.5" fill="#fff"/></g>' +
      '<path d="M0 170l40-40 30 30 40-60 40 50 30-20 40 40 50-30 40 40 50-20v40H0z" fill="#3E7D6B" opacity=".85"/><g class="wave"><path d="M0 178c40-10 60 10 100 0s60-10 100 0 60 10 100 0 40-8 80 0v14H0z" fill="#2A8FB8"/></g>' +
      '<rect y="190" width="360" height="110" fill="#6B4E3A"/><ellipse cx="160" cy="286" rx="80" ry="10" fill="#3D2A1E"/>' +
      avatarSVG(D.me.look, { w: 205, h: 240 }).replace('<svg ', '<svg x="78" y="50" ') + '</svg>';
  }
  function vShop() {
    var cur = SUB.shop || 'wear';
    var tabs = '<div class="tabs">' + SHOPS.map(function (s) { return '<button type="button" data-shop="' + s[0] + '" class="' + (s[0] === cur ? 'on' : '') + '" style="--c:' + s[2] + '">' + s[1] + '</button>'; }).join('') + '</div>';
    if (cur === 'gacha') {
      var tot = D.gachaOdds.reduce(function (a, g) { return a + g.w; }, 0);
      return tabs + '<section class="card center"><h3>ตู้กาชาปองนักเรียนขยัน</h3><svg viewBox="0 0 120 150" width="140" aria-hidden="true"><rect x="20" y="10" width="80" height="80" rx="40" fill="#14302A" stroke="#3DD6B0" stroke-width="3"/><circle class="tw" cx="44" cy="44" r="10" fill="#F2736B"/><circle class="tw" cx="70" cy="38" r="10" fill="#F2C14E" style="animation-delay:.4s"/><circle class="tw" cx="60" cy="64" r="10" fill="#B074F5" style="animation-delay:.8s"/><rect x="26" y="88" width="68" height="52" rx="10" fill="#3DD6B0"/><circle cx="60" cy="112" r="10" fill="#142E2A"/></svg>' +
        (!D.gachaFree ? '<p class="mut">วันนี้หมุนแล้ว มาใหม่พรุ่งนี้</p>' : D.today >= D.gachaNeed ? '<button type="button" class="cta teal" data-act="gacha">หมุนฟรี</button>' : '<p class="mut">เรียนให้ได้ ' + D.gachaNeed + ' XP วันนี้ก่อน (ตอนนี้ ' + D.today + ') แล้วกลับมาหมุนฟรี</p>') +
        '<p class="mut">หมุนฟรีวันละ 1 ครั้งเท่านั้น ใช้ XP หมุนไม่ได้</p><div class="odds">' + D.gachaOdds.map(function (g) { return '<span>' + (g.item ? 'ของธรรมดา 1 ชิ้น' : '+' + g.xp + ' XP') + ' <b>' + Math.round(g.w / tot * 100) + '%</b></span>'; }).join('') + '</div></section>';
    }
    var intro = cur === 'legend' ? '<section class="card myth-card"><h3>หอตำนาน</h3><p class="mut">ของระดับตำนานสูงสุดมีชิ้นละ 50 ชิ้นในโลก หมดแล้วหมดเลย ไม่ผลิตเพิ่ม ทุกชิ้นมีเลขประจำ และชื่อเจ้าของขึ้นหอเกียรติยศ · ต้องเลเวล 30 และเรียนต่อเนื่อง 30 วันจึงซื้อได้</p></section>'
      : cur === 'fx' ? '<p class="mut center">ของในร้านนี้เพื่อความสวยและความเท่เท่านั้น ไม่เพิ่มคะแนนดวล · เพื่อนเห็นในลีก ห้องดวล และตอนมาเยี่ยมบ้าน</p>' : '';
    var fame = cur === 'legend' ? '<section class="card"><h3>หอเกียรติยศ</h3>' + (SUB.fame ? (SUB.fame.length ? SUB.fame.map(function (f) { var rr = RAR[f.r]; return '<div class="row"><span><b style="color:' + rr[1] + '">' + esc(f.n) + (f.no ? ' #' + String(f.no).padStart(3, '0') : '') + '</b><br><small class="mut">' + esc(f.name) + ' · ' + new Date(f.t).toLocaleDateString('th-TH') + '</small></span></div>'; }).join('') : '<p class="mut">ยังไม่มีใครเป็นเจ้าของ คนแรกจะได้เลข #001</p>') : '<p class="mut">กำลังโหลด…</p>') + '</section>' : '';
    if (cur === 'legend' && !SUB.fame && !SUB.fameLoading) { SUB.fameLoading = true; W('fame').then(function (r) { SUB.fameLoading = false; SUB.fame = (r && r.list) || []; if (TAB === 'shop' && SUB.shop === 'legend') render(); }); }
    var ids = Object.keys(D.items).filter(function (id) { var it = D.items[id]; return it.shop === cur && it.p > 0; }).sort(function (a, b) { return D.items[a].p - D.items[b].p; });
    var lim = Object.keys(D.stock || {}).filter(function (id) { return D.items[id].shop === cur; });
    return tabs + intro + (lim.length && cur !== 'legend' ? '<div class="limited">' + lim.map(function (id) { return '<span><b>ลิมิเต็ด</b> ' + esc(D.items[id].n) + ' เหลือ ' + D.stock[id] + '/' + D.items[id].stock + ' ชิ้น</span>'; }).join('') + '</div>' : '') +
      (cur === 'home' ? (function () { var gs = hcatGroup(ids), f = SUB.hcat && gs.some(function (g) { return g[0] === SUB.hcat; }) ? SUB.hcat : 'all';
        return '<div class="chips hcats"><button type="button" class="chip' + (f === 'all' ? ' on' : '') + '" data-hcat="all">ทั้งหมด ' + ids.length + '</button>' + gs.map(function (g) { return '<button type="button" class="chip' + (f === g[0] ? ' on' : '') + '" data-hcat="' + g[0] + '">' + esc(hcatName(g[0])) + ' ' + g[1].length + '</button>'; }).join('') + '</div>' +
          gs.filter(function (g) { return f === 'all' || f === g[0]; }).map(function (g) { return '<h3 class="hcath">' + esc(hcatName(g[0])) + ' <small class="mut">' + g[1].length + ' ชิ้น</small></h3><div class="items">' + g[1].map(function (id) { return itemCard(id); }).join('') + '</div>'; }).join(''); })()
        : '<div class="items">' + ids.map(function (id) { return itemCard(id); }).join('') + '</div>') +
      fame + (cur === 'potion' && D.boost && new Date(D.boost.until) > new Date() ? '<p class="mut center">กำลังออกฤทธิ์: ' + esc(D.boost.n) + ' ถึง ' + new Date(D.boost.until).toLocaleString('th-TH') + '</p>' : '');
  }
  function vMe() {
    var cur = SUB.me || 'outfit';
    var slots = [['outfit', 'ชุด'], ['hair', 'ผม'], ['head', 'หัว'], ['back', 'หลัง'], ['pet', 'สัตว์'], ['aura', 'ออร่า'], ['mount', 'พาหนะ'], ['frame', 'กรอบ'], ['title', 'ฉายา'], ['win', 'ท่าฉลอง']];
    var owned = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === cur; });
    var winPrev = cur === 'win' && (D.equip || {}).win ? '<section class="card center winbox">' + winFX(D.equip.win) + '<p class="mut">คู่ดวลจะเห็นท่านี้ตอนคุณชนะ</p></section>' : '';
    var framePrev = (cur === 'frame' || cur === 'title') ? '<section class="card center">' + mini(D.me.look, 60) + '<div style="margin-top:6px">' + nameHTML(D.me.name, D.me.look) + '</div><p class="mut">แบบที่เพื่อนเห็นในลีกและรายชื่อเพื่อน</p></section>' : '';
    return '<section class="dress">' + avatarSVG(D.me.look, { w: 220, h: 260 }) + '</section>' + winPrev + framePrev +
      '<div class="skins">' + Object.keys(SKIN).map(function (k) { return '<button type="button" aria-label="สีผิว ' + k + '" data-skin="' + k + '" class="' + (D.me.look.skin === k ? 'on' : '') + '" style="background:' + SKIN[k] + '"></button>'; }).join('') + '</div>' +
      '<div class="tabs">' + slots.map(function (s) { return '<button type="button" data-me="' + s[0] + '" class="' + (s[0] === cur ? 'on' : '') + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<div class="items">' + (cur !== 'outfit' ? '<button type="button" class="ic" data-act="wear" data-id=""><span class="th"></span><b>ไม่ใส่</b><small>&nbsp;</small><small>&nbsp;</small></button>' : '') +
      owned.map(function (id) { return itemCard(id, 'wear').replace('class="ic"', 'class="ic' + ((D.equip || {})[cur] === id ? ' on' : '') + '"'); }).join('') + '</div>' +
      '<button type="button" class="cta" data-go="shop">ไปร้านหาของใหม่</button>';
  }
  /* ---------------- บ้านหลายห้อง: หน้าบ้าน + ห้องแบบเดินได้ ----------------
   * แสงตามเวลาจริง (กลางวันมีแดดส่องจากหน้าต่าง กลางคืนของที่มีแสงจะส่องสว่าง) · วอลเปเปอร์ตามธีม
   * ของติดผนัง: ผนังซ้าย {c:-1, r:0–5} · ผนังขวา {r:-1, c:0,1,5} (ช่อง 2–4 เป็นหน้าต่าง) */
  var HG = 6, TW = 27, TH = 13.5, OX = 185, OY = 150, WALK = { c: 2, r: 3 }, WALL_R = [0, 1, 5];
  var OUTDOOR = { garden: ['#4C9A68', '#468F60', 'grass'], beach: ['#F0DCAE', '#E8D09E', 'sand'] };
  var WP = { plain: ['#ffffff', 'stripe'], city: ['#F7D98A', 'dot'], sea: ['#9FE1CB', 'wave'], sakura: ['#FBEAF0', 'petal'], sky: ['#F7D98A', 'star'] };
  var ROOM_MAX = 18;
  function tileXY(c, r) { return [OX + (c - r) * TW, OY + (c + r + 1) * TH]; }
  function wallXY(c, r) { if (c === -1) { var p = tileXY(0, r); return [p[0] - TW / 2, p[1] - TH / 2 - 52, 'L']; } var q = tileXY(c, 0); return [q[0] + TW / 2, q[1] - TH / 2 - 52, 'R']; }
  function dayPart() { var h = new Date().getHours(); return h >= 6 && h < 17 ? 'day' : h >= 17 && h < 19 ? 'dusk' : 'night'; }
  function skyFill(p) { return p === 'day' ? '#8CC8F7' : p === 'dusk' ? '#F2A65A' : '#1B1650'; }
  function stars(n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="tw" style="animation-delay:' + (i * .37 % 2).toFixed(2) + 's" cx="' + ((i * 97) % 360 + 5) + '" cy="' + ((i * 53) % 90 + 8) + '" r="' + (i % 3 ? 1.5 : 2.2) + '" fill="#fff"/>'; return s; }
  function walker(look, c, r, cls) { var p = tileXY(c, r);
    return '<g class="' + cls + '" style="transform:translate(' + p[0] + 'px,' + p[1] + 'px)"><ellipse cx="0" cy="2" rx="13" ry="4" fill="#000" opacity=".3"/>' +
      '<g class="hpose"><svg x="-26" y="-64" width="52" height="68" overflow="visible">' + avatarSVG(look, { w: 52, h: 68, nopet: true, noaura: true }).replace(/^<svg /, '<svg x="0" y="0" ') + '</svg></g></g>'; }
  function petWalker(id, c, r) { if (!id) return ''; var p = tileXY(c, r); return '<g class="hpet" data-pet="' + id + '" style="transform:translate(' + (p[0] + 22) + 'px,' + (p[1] + 4) + 'px)"><g class="hop"><g transform="scale(.55)">' + pet(id, 0, -20, 1) + '</g></g></g>'; }
  function isWall(id) { return !!(D.items[id] || {}).wall; }
  function wallItem(x, o) { var w = wallXY(x.c, x.r), m = w[2] === 'L' ? '1,-0.5,0,1,' : '1,0.5,0,1,', sel = o.sel === x.id;
    return '<g data-hsel="' + x.id + '" style="cursor:pointer" transform="matrix(' + m + w[0].toFixed(1) + ',' + w[1].toFixed(1) + ') scale(.85)">' + (sel ? '<rect x="-34" y="-24" width="68" height="48" rx="6" fill="#F2C14E" opacity=".45"/>' : '') + furni(x.id) + '</g>'; }
  function wallSpots(items) { var used = {}; items.forEach(function (x) { used[x.c + ',' + x.r] = 1; }); var out = [];
    for (var r = 0; r < HG; r++) out.push([-1, r]); WALL_R.forEach(function (c) { out.push([c, -1]); });
    return out.filter(function (p) { return !used[p[0] + ',' + p[1]]; }); }
  function roomPats(key) { var o = '';
    Object.keys(WP).forEach(function (k) { var c = WP[k][0], t = WP[k][1], body = t === 'stripe' ? '<rect width="6" height="24" fill="' + c + '" opacity=".07"/>' : t === 'dot' ? '<circle cx="6" cy="6" r="1.6" fill="' + c + '" opacity=".22"/>' :
      t === 'wave' ? '<path d="M0 8q6-6 12 0t12 0" stroke="' + c + '" stroke-width="1.2" fill="none" opacity=".25"/>' : t === 'petal' ? '<circle cx="6" cy="6" r="2.4" fill="' + c + '" opacity=".22"/><circle cx="18" cy="16" r="1.6" fill="' + c + '" opacity=".18"/>' :
      '<path d="M8 4l1.2 2.6 2.8.4-2 2 .5 2.8L8 10.4 5.5 11.8 6 9 4 7l2.8-.4z" fill="' + c + '" opacity=".25"/>';
      o += '<pattern id="wp_' + k + '" width="' + (t === 'stripe' ? 12 : 24) + '" height="24" patternUnits="userSpaceOnUse">' + body + '</pattern>'; });
    Object.keys(GLOW).forEach(function (id) { o += '<radialGradient id="lg_' + id + '"><stop offset="0" stop-color="' + GLOW[id][0] + '" stop-opacity=".55"/><stop offset="1" stop-color="' + GLOW[id][0] + '" stop-opacity="0"/></radialGradient>'; });
    return '<defs>' + o + '<radialGradient id="sunpatch"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".45"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient></defs>'; }
  function roomScene(home, key, o) {
    o = o || {}; var R = (home.rooms || {})[key] || { theme: 't_basic', items: [] }, out = OUTDOOR[key], t = THEME[R.theme] || THEME.t_basic, part = dayPart(), svg = roomPats(key);
    var items = (R.items || []).slice(), floorIt = items.filter(function (x) { return !isWall(x.id); }), wallIt = items.filter(function (x) { return isWall(x.id); });
    if (out) {
      svg += '<rect width="370" height="330" fill="' + skyFill(part) + '"/>' + (part === 'night' ? stars(18) + '<circle cx="320" cy="44" r="14" fill="#F7E7A8"/>' : '<circle cx="320" cy="44" r="18" fill="' + (part === 'day' ? '#FFF3C4' : '#FFD08A') + '"/>');
      if (part === 'day') svg += '<g class="cloud"><ellipse cx="80" cy="50" rx="26" ry="10" fill="#fff" opacity=".85"/><ellipse cx="98" cy="44" rx="18" ry="10" fill="#fff" opacity=".85"/></g>';
      if (key === 'beach') svg += '<path d="M0 120h370v40H0z" fill="#2A8FB8"/><g class="wave"><path d="M0 150q30-8 60 0t60 0t60 0t60 0t60 0t60 0v12H0z" fill="#5FD4F5"/></g><rect y="160" width="370" height="170" fill="#F0DCAE"/><path d="M300 130q10-30 30-36M300 130q4-24-10-34" stroke="#3E7D6B" stroke-width="4" fill="none"/>';
      else svg += '<rect y="150" width="370" height="180" fill="#4C9A68"/><path d="M0 150q90-40 185-10t185 0v20H0z" fill="#2F6B4F"/><circle cx="40" cy="132" r="18" fill="#1D9E75"/><circle cx="58" cy="138" r="12" fill="#0F6E56"/><circle cx="330" cy="128" r="22" fill="#1D9E75"/><circle cx="306" cy="136" r="12" fill="#0F6E56"/>' +
        '<path d="M8 240l15-9M347 231l15 9" stroke="#F4E4C9" stroke-width="4"/>' + [20, 60, 300, 340].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (300 + (i % 2) * 8) + '" r="4" fill="' + ['#FF7AB6', '#F2C14E', '#F2736B', '#fff'][i] + '"/>'; }).join('');
    } else {
      var wp = 'url(#wp_' + t[3] + ')';
      svg += '<rect width="370" height="330" fill="#141033"/><path d="M185 150L23 231V121L185 40Z" fill="' + t[0] + '"/><path d="M185 150L23 231V121L185 40Z" fill="' + wp + '"/><path d="M185 150L347 231V121L185 40Z" fill="' + t[1] + '"/><path d="M185 150L347 231V121L185 40Z" fill="' + wp + '"/>' +
        '<path d="M185 40v110" stroke="#000" stroke-opacity=".18" stroke-width="2"/>' +
        '<path d="M236 106l70 35v52l-70-35z" fill="' + skyFill(part) + '"/>' + (part === 'night' ? '<circle cx="290" cy="146" r="7" fill="#F7E7A8"/><circle class="tw" cx="252" cy="122" r="2" fill="#fff"/><circle class="tw" cx="276" cy="140" r="1.6" fill="#fff" style="animation-delay:.8s"/>' : part === 'day' ? '<ellipse cx="262" cy="124" rx="12" ry="5" fill="#fff" opacity=".8"/>' : '') +
        '<path d="M236 106l70 35v52l-70-35z" fill="none" stroke="#F2C14E" stroke-width="3"/><path d="M271 124v52M236 132l70 35" stroke="#F2C14E" stroke-width="1.5"/>' +
        '<path d="M228 100l10 5v60l-10-5z" fill="' + shade(t[1], 40) + '"/><path d="M304 139l10 5v60l-10-5z" fill="' + shade(t[1], 40) + '"/><path d="M226 98l90 45" stroke="#7A5C46" stroke-width="3"/>';
    }
    var fc = out ? out : [t[2], shade(t[2], -8)], tiles = '';
    for (var r = 0; r < HG; r++) for (var c = 0; c < HG; c++) { var p = tileXY(c, r);
      tiles += '<path class="ht" data-tile="' + c + ',' + r + '" d="M' + p[0] + ' ' + (p[1] - TH) + 'L' + (p[0] + TW) + ' ' + p[1] + 'L' + p[0] + ' ' + (p[1] + TH) + 'L' + (p[0] - TW) + ' ' + p[1] + 'z" fill="' + ((c + r) % 2 ? fc[0] : fc[1]) + '" stroke="#000" stroke-opacity="' + (o.edit ? '.3' : '.08') + '"/>'; }
    svg += tiles;
    if (!out) { svg += '<path d="M23 231L185 150L347 231" stroke="' + shade(t[2], -30) + '" stroke-width="5" fill="none"/>';
      if (part === 'day') svg += '<ellipse cx="236" cy="214" rx="64" ry="26" fill="url(#sunpatch)" pointer-events="none"/>'; }
    if (out && key === 'garden') svg += '<path d="M23 231L185 150L347 231" stroke="#F4E4C9" stroke-width="3" fill="none" stroke-dasharray="2 6"/>' + [[4, 4], [5, 5], [3, 5]].map(function (q) { var p = tileXY(q[0], q[1]); return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="4" fill="#C9C6B8" opacity=".55" pointer-events="none"/>'; }).join('');
    svg += wallIt.map(function (x) { return wallItem(x, o); }).join('');
    if (o.edit && o.wallMode) svg += wallSpots(wallIt).map(function (q) { var w = wallXY(q[0], q[1]); return '<g data-wall="' + q[0] + ',' + q[1] + '" style="cursor:pointer"><circle cx="' + w[0] + '" cy="' + w[1] + '" r="13" fill="#F2C14E" opacity=".35"/><path d="M' + (w[0] - 6) + ' ' + w[1] + 'h12M' + w[0] + ' ' + (w[1] - 6) + 'v12" stroke="#F2C14E" stroke-width="2.5"/></g>'; }).join('');
    floorIt.sort(function (a, b) { return (a.c + a.r) - (b.c + b.r); });
    var who = !o.edit && o.look ? WALK : null, drawn = false, body = '';
    floorIt.forEach(function (x) { if (who && !drawn && x.c + x.r > who.c + who.r) { body += petWalker(o.pet, who.c, who.r) + walker(o.look, who.c, who.r, 'hwalk'); drawn = true; }
      var p = tileXY(x.c, x.r), sel = o.sel === x.id;
      body += '<g data-hsel="' + x.id + '" style="cursor:pointer" transform="translate(' + p[0] + ' ' + (p[1] - 2) + ') scale(' + (x.rot ? -0.8 : 0.8) + ' 0.8)">' + (sel ? '<ellipse rx="34" ry="17" fill="#F2C14E" opacity=".5"/>' : '<ellipse cx="0" cy="3" rx="26" ry="10" fill="#000" opacity=".22"/>') + furni(x.id) + '</g>'; });
    if (who && !drawn) body += petWalker(o.pet, who.c, who.r) + walker(o.look, who.c, who.r, 'hwalk');
    svg += body;
    if (part !== 'day') { svg += '<rect width="370" height="330" fill="#0B0830" opacity="' + (part === 'night' ? (out ? '.32' : '.38') : '.15') + '" pointer-events="none"/>';
      svg += items.filter(function (x) { return GLOW[x.id]; }).map(function (x) { var p = isWall(x.id) ? wallXY(x.c, x.r) : tileXY(x.c, x.r), g = GLOW[x.id], rr = g[1] * (part === 'night' ? 1.25 : .9);
        return '<circle class="lit" cx="' + p[0] + '" cy="' + (p[1] - (isWall(x.id) ? 0 : 22)) + '" r="' + rr + '" fill="url(#lg_' + x.id + ')" pointer-events="none"/>'; }).join('');
      if (!out) svg += '<path d="M236 106l70 35v52l-70-35z" fill="#F7E7A8" opacity=".06" pointer-events="none"/>'; }
    return '<svg class="hroom" viewBox="0 0 370 330" width="100%" role="img" aria-label="' + esc(D.roomNames[key] || '') + '">' + svg + '</svg>';
  }
  function shade(hex, d) { var n = parseInt(hex.slice(1), 16), f = function (v) { return Math.max(0, Math.min(255, v + d)); };
    return '#' + ((1 << 24) + (f(n >> 16) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1); }
  function exterior(home, o) {
    var lv = home.lvl || 1, part = dayPart(), lit = part !== 'day' ? '#F7D98A' : '#BFE3F7', s = '<rect width="370" height="300" fill="' + skyFill(part) + '"/>' + (part === 'night' ? stars(22) + '<circle cx="318" cy="40" r="15" fill="#F7E7A8"/>' : '<circle cx="318" cy="40" r="18" fill="' + (part === 'day' ? '#FFF3C4' : '#FFD08A') + '"/>');
    if (part === 'day') s += '<g class="cloud"><ellipse cx="70" cy="46" rx="28" ry="10" fill="#fff" opacity=".9"/><ellipse cx="90" cy="40" rx="18" ry="10" fill="#fff" opacity=".9"/></g><g class="cloud" style="animation-delay:-14s"><ellipse cx="220" cy="64" rx="22" ry="8" fill="#fff" opacity=".8"/></g>';
    if (lv >= 4) s += '<path d="M0 214h370v30H0z" fill="#2A8FB8"/><g class="wave"><path d="M0 236q30-6 60 0t60 0t60 0t60 0t60 0t60 0v8H0z" fill="#5FD4F5"/></g><path d="M0 244h370v56H0z" fill="#E8CF9A"/>';
    else s += '<path d="M0 226q90-14 185-4t185-2v80H0z" fill="#2F6B4F"/><path d="M0 238h370v62H0z" fill="#3E8E5E"/>';
    var win = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + lit + '"/>' + (part !== 'day' ? '<rect class="lit" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="8" fill="#F7D98A" opacity=".18"/>' : '') +
      '<path d="M' + (x + w / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + (y + h / 2) + 'h' + w + '" stroke="#8C6512" stroke-width="2.5"/><path d="M' + (x - 3) + ' ' + (y + h) + 'h' + (w + 6) + '" stroke="#5A3A22" stroke-width="4"/>' +
      '<circle cx="' + (x + 6) + '" cy="' + (y + h + 4) + '" r="3" fill="#FF7AB6"/><circle cx="' + (x + w - 6) + '" cy="' + (y + h + 4) + '" r="3" fill="#F2C14E"/>'; };
    var door = function (x, y) { return '<g data-room="living" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="38" height="58" rx="4" fill="#7A4A2A"/><rect x="' + (x + 5) + '" y="' + (y + 6) + '" width="28" height="20" rx="3" fill="#8A5A36"/><circle cx="' + (x + 30) + '" cy="' + (y + 32) + '" r="3" fill="#F2C14E"/>' +
      '<rect x="' + (x - 14) + '" y="' + (y - 14) + '" width="66" height="12" rx="6" fill="#F2C14E"/><text x="' + (x + 19) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="#2A1F05">แตะเพื่อเข้าบ้าน</text>' +
      '<path d="M' + (x + 4) + ' ' + (y + 58) + 'l-14 42h52l-14-42z" fill="#C9B79A"/>' + [0, 1, 2].map(function (k) { return '<ellipse cx="' + (x + 19) + '" cy="' + (y + 68 + k * 12) + '" rx="' + (10 + k * 3) + '" ry="3.5" fill="#E8DCC4"/>'; }).join('') + '</g>'; };
    var smoke = '<g class="smoke"><circle cx="0" cy="0" r="6" fill="#E6E4DC" opacity=".55"/><circle cx="6" cy="-10" r="8" fill="#E6E4DC" opacity=".4"/><circle cx="2" cy="-24" r="10" fill="#E6E4DC" opacity=".25"/></g>';
    if (lv === 1) s += '<rect x="226" y="104" width="14" height="30" fill="#7A5C46"/><g transform="translate(233 96)">' + smoke + '</g><path d="M104 152L185 94L266 152z" fill="#B8241F"/><path d="M104 152L185 94L266 152" stroke="#8C1A16" stroke-width="5" fill="none"/><rect x="122" y="150" width="126" height="90" fill="#F4E4C9"/><rect x="122" y="150" width="126" height="8" fill="#000" opacity=".08"/>' + win(136, 170, 34, 30) + door(194, 182);
    else if (lv === 2) s += '<rect x="236" y="80" width="16" height="34" fill="#7A5C46"/><g transform="translate(244 72)">' + smoke + '</g><path d="M58 138L185 64L312 138z" fill="#B8241F"/><path d="M58 138L185 64L312 138" stroke="#8C1A16" stroke-width="5" fill="none"/><rect x="80" y="136" width="210" height="104" fill="#F4E4C9"/>' + win(96, 156, 44, 38) + win(230, 156, 44, 38) + door(166, 182);
    else if (lv === 3) s += '<path d="M64 94L185 34L306 94z" fill="#534AB7"/><path d="M64 94L185 34L306 94" stroke="#3C3489" stroke-width="5" fill="none"/><rect x="84" y="92" width="202" height="148" fill="#F4E4C9"/><path d="M84 160h202" stroke="#C9A77E" stroke-width="4"/>' + win(100, 104, 40, 36) + win(230, 104, 40, 36) + '<circle cx="185" cy="122" r="12" fill="' + lit + '" stroke="#8C6512" stroke-width="3"/>' + win(100, 176, 40, 36) + win(230, 176, 40, 36) + door(166, 182) + '<path d="M84 160h-14v-6h230v6h-14" fill="#7A5C46"/>';
    else s += '<path d="M40 104L185 40L330 104z" fill="#F2C14E"/><rect x="56" y="102" width="258" height="136" fill="#FFF7E8"/><rect x="40" y="96" width="22" height="142" fill="#E8DCC4"/><rect x="308" y="96" width="22" height="142" fill="#E8DCC4"/>' +
      [76, 124, 222, 270].map(function (x) { return win(x, 114, 32, 34) + win(x, 172, 32, 34); }).join('') + '<path class="shine" d="M150 60h70" stroke="#FFF3C4" stroke-width="3"/>' + door(166, 180) + '<path d="M26 238q10-50 24-60M344 238q-10-50-24-60" stroke="#5A3A22" stroke-width="5" fill="none"/><path d="M50 178q-20-6-30 6M50 178q-10-14-26-12M320 178q20-6 30 6M320 178q10-14 26-12" stroke="#3E7D6B" stroke-width="5" fill="none"/>';
    // รั้ว พุ่มไม้ ตู้จดหมาย เสาไฟ
    var fence = ''; for (var fx = 6; fx < 120; fx += 14) fence += '<path d="M' + fx + ' 262v-20l4-5 4 5v20z" fill="#F4F1E8"/>'; for (fx = 252; fx < 366; fx += 14) fence += '<path d="M' + fx + ' 262v-20l4-5 4 5v20z" fill="#F4F1E8"/>';
    s += fence + '<path d="M4 252h118M250 252h118" stroke="#E0DCCF" stroke-width="4"/>' +
      '<circle cx="74" cy="236" r="14" fill="#1D9E75"/><circle cx="92" cy="240" r="10" fill="#0F6E56"/><circle cx="296" cy="236" r="13" fill="#1D9E75"/><circle cx="72" cy="230" r="2.5" fill="#FF7AB6"/><circle cx="300" cy="230" r="2.5" fill="#F2C14E"/>' +
      '<path d="M140 262v-28" stroke="#6B4E3A" stroke-width="4"/><rect x="130" y="220" width="20" height="14" rx="5" fill="#E24B4A"/><path d="M150 222v-10h6" stroke="#F2C14E" stroke-width="2.5" fill="none"/>' +
      '<path d="M326 266v-50" stroke="#2C2C2A" stroke-width="4"/><rect x="319" y="206" width="14" height="12" rx="3" fill="' + (part === 'day' ? '#D3D1C7' : '#FFE08A') + '"/>' + (part !== 'day' ? '<circle class="lit" cx="326" cy="212" r="26" fill="#FFE08A" opacity=".22"/>' : '');
    if (o && o.look) s += '<svg x="34" y="208" width="56" height="72" overflow="visible">' + avatarSVG(o.look, { w: 56, h: 72, nopet: true, noaura: true }).replace(/^<svg /, '<svg x="0" y="0" ') + '</svg>';
    if (part === 'night') s += '<rect width="370" height="300" fill="#0B0830" opacity=".18" pointer-events="none"/>';
    return '<svg class="hroom" viewBox="0 0 370 300" width="100%" role="img" aria-label="หน้าบ้าน">' + s + '</svg>';
  }
  /* ---------- ดาวประจำห้อง (สูตรเดียวกับหลังบ้าน) ---------- */
  var RV = { c: 10, r: 60, e: 250, l: 900, x: 500, h: 400, m: 2500 };
  function roomInfo(R) { var it = (R.items || []).map(function (x) { return D.items[x.id]; }).filter(Boolean), n = it.length, sc = 0;
    it.forEach(function (x) { sc += RV[x.r] || 0; }); var th = D.items[R.theme]; if (th) sc += RV[th.r] || 0;
    var light = it.some(function (x) { return x.light; }), wall = it.some(function (x) { return x.wall; });
    var st = n >= 11 && sc >= 3000 && light && wall ? 5 : n >= 8 && sc >= 800 && light ? 4 : n >= 5 && sc >= 100 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0, need = [];
    if (st === 0) need.push('วางของ 1 ชิ้น'); else if (st === 1) need.push('วางของอีก ' + (3 - n) + ' ชิ้น');
    else if (st === 2) { if (n < 5) need.push('วางของอีก ' + (5 - n) + ' ชิ้น'); if (sc < 100) need.push('ความงามห้องอีก ' + (100 - sc)); }
    else if (st === 3) { if (n < 8) need.push('วางของอีก ' + (8 - n) + ' ชิ้น'); if (sc < 800) need.push('ความงามห้องอีก ' + fmt(800 - sc)); if (!light) need.push('ของที่มีแสง 1 ชิ้น'); }
    else if (st === 4) { if (n < 11) need.push('วางของอีก ' + (11 - n) + ' ชิ้น'); if (sc < 3000) need.push('ความงามห้องอีก ' + fmt(3000 - sc)); if (!wall) need.push('ของติดผนัง 1 ชิ้น'); }
    return { stars: st, score: sc, n: n, need: need }; }
  function starRow(R) { var f = roomInfo(R), s = ''; for (var i = 1; i <= 5; i++) s += '<span class="hst' + (i <= f.stars ? ' on' : '') + '">★</span>';
    return '<div class="hstars"><div>' + s + '<b>' + f.stars + ' ดาว</b></div><small>' + (f.stars >= 5 ? 'ห้องสวยสุดยอด! ความงามห้อง ' + fmt(f.score) : 'ดาวถัดไป: ' + esc(f.need.join(' · '))) + '</small></div>'; }
  /* ---------- จัดห้องอัตโนมัติ ---------- */
  var ROLE = { f_bed: 'back', f_desk: 'back', f_bookcase: 'back', f_magicshelf: 'back', f_aquarium: 'back', f_waterfall: 'back', f_piano: 'back', f_sofa: 'back', f_observatory: 'back', f_milkyway: 'back', f_hammock: 'back', f_swing: 'back', f_bbq: 'back',
    f_rug: 'center', f_throne: 'center', f_teaset: 'center', f_pond: 'center', f_cushion: 'near', f_stool: 'near', f_books: 'near', f_globe: 'near', f_mailbox: 'near',
    f_plant: 'corner', f_cactus: 'corner', f_lamp: 'corner', f_moonlamp: 'corner', f_lighttree: 'corner', f_lanterns: 'corner', f_lampost: 'corner', f_flowerbed: 'edge' };
  var FIRST = { living: ['f_sofa', 'f_rug', 'f_teaset', 'f_lamp', 'f_aquarium', 'f_throne'], bed: ['f_bed', 'f_lamp', 'f_moonlamp', 'f_rug', 'f_cushion'], study: ['f_desk', 'f_bookcase', 'f_magicshelf', 'f_globe', 'f_books', 'f_lamp'],
    balcony: ['f_observatory', 'f_milkyway', 'f_hammock', 'f_moonlamp', 'f_lanterns'], hall: ['f_throne', 'f_piano', 'f_waterfall', 'f_lighttree', 'f_rug'], garden: ['f_swing', 'f_pond', 'f_bbq', 'f_flowerbed', 'f_lampost', 'f_mailbox'], beach: ['f_hammock', 'f_bbq', 'f_lanterns', 'f_pond'] };
  var OUT_OK = { f_plant: 1, f_cactus: 1, f_hammock: 1, f_lanterns: 1, f_lighttree: 1, f_waterfall: 1, f_throne: 1, f_observatory: 1, f_moonlamp: 1, f_stool: 1, f_cushion: 1, f_teaset: 1, f_rug: 1 };
  var STYLES = [['balance', 'สมดุล'], ['cozy', 'อบอุ่น'], ['open', 'โล่งกว้าง'], ['all', 'ใช้ของทุกชิ้น']];
  function autoDecor(room, style, seed) {
    var out = !!OUTDOOR[room], home = D.house, taken = {};
    Object.keys(home.rooms).forEach(function (k) { if (k !== room) (home.rooms[k].items || []).forEach(function (x) { taken[x.id] = 1; }); });
    var pool = Object.keys(D.owned).filter(function (id) { var it = D.items[id]; if (!it || it.slot !== 'furni') return false; if (taken[id] && style !== 'all') return false;
      if (out) return !it.wall && (it.out || OUT_OK[id]); return !it.out; });
    var pr = FIRST[room] || [], val = function (id) { var k = pr.indexOf(id); return (k >= 0 ? 10000 - k * 100 : 0) + (RV[D.items[id].r] || 0); };
    pool.sort(function (a, b) { return val(b) - val(a); });
    var max = style === 'open' ? 6 : style === 'cozy' ? 10 : style === 'all' ? ROOM_MAX : 12; pool = pool.slice(0, max);
    var rnd = (function (s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })(seed || 1);
    var mix = function (a) { return seed ? a.slice().sort(function () { return rnd() - .5; }) : a; };
    var used = {}, res = [], free = function (c, r) { return !used[c + ',' + r]; }, put = function (id, c, r) { used[c + ',' + r] = 1; res.push({ id: id, c: c, r: r, rot: 0 }); return true; };
    var walk = { '4,4': 1, '4,3': 1, '3,4': 1, '5,5': out ? 0 : 1 };
    var spots = {
      back: mix(out ? [[0, 1], [1, 0], [0, 3], [3, 0], [0, 5], [5, 0]] : [[0, 1], [0, 3], [1, 0], [3, 0], [0, 5], [2, 0], [4, 0], [0, 2]]),
      center: style === 'cozy' ? [[2, 2], [1, 2], [2, 1], [3, 2]] : [[2, 2], [3, 3], [2, 3], [3, 2]],
      corner: mix([[0, 0], [5, 0], [0, 5], [5, 2], [2, 5], [5, 5]]), edge: mix([[0, 2], [2, 0], [0, 4], [4, 0], [1, 5], [5, 1]])
    };
    var any = []; for (var r = 0; r < HG; r++) for (var c = 0; c < HG; c++) any.push([c, r]);
    any.sort(function (a, b) { var da = Math.abs(a[0] - 1.5) + Math.abs(a[1] - 1.5), db = Math.abs(b[0] - 1.5) + Math.abs(b[1] - 1.5); return style === 'cozy' ? da - db : (a[0] + a[1]) - (b[0] + b[1]); });
    var walls = mix([[-1, 2], [1, -1], [-1, 4], [5, -1], [-1, 0], [0, -1], [-1, 1], [-1, 3], [-1, 5]]);
    pool.forEach(function (id) { var it = D.items[id];
      if (it.wall) { for (var i = 0; i < walls.length; i++) { var w = walls[i]; if (free(w[0], w[1])) return put(id, w[0], w[1]); } return; }
      var role = ROLE[id] || 'near', list = (spots[role] || []).concat(role === 'near' ? res.filter(function (x) { return x.r >= 0 && x.c >= 0; }).map(function (x) { return [Math.min(5, x.c + 1), x.r]; }) : []).concat(any);
      for (var j = 0; j < list.length; j++) { var p = list[j]; if (free(p[0], p[1]) && !walk[p[0] + ',' + p[1]]) return put(id, p[0], p[1]); }
      for (j = 0; j < any.length; j++) { p = any[j]; if (free(p[0], p[1])) return put(id, p[0], p[1]); } });
    return res;
  }
  function houseView(home, opt) {
    ROOM_MAX = D.roomMax || 18; var defs = D.houseDefs, lvl = home.lvl || 1, rooms = defs[lvl - 1].rooms, nx = defs[lvl], cur = SUB.room || 'ext', E = SUB.hedit;
    if (cur !== 'ext' && rooms.indexOf(cur) < 0) cur = 'ext';
    var tabs = '<div class="tabs hrt"><button type="button" data-room="ext" class="' + (cur === 'ext' ? 'on' : '') + '">หน้าบ้าน</button>' + rooms.map(function (k) { var st = roomInfo(home.rooms[k] || {}).stars;
      return '<button type="button" data-room="' + k + '" class="' + (cur === k ? 'on' : '') + '">' + esc(D.roomNames[k]) + (st ? ' <small class="gold-t">' + st + '★</small>' : '') + '</button>'; }).join('') +
      (nx && !opt.visit ? nx.rooms.filter(function (k) { return rooms.indexOf(k) < 0; }).map(function (k) { return '<button type="button" class="lockd" data-room="ext">🔒 ' + esc(D.roomNames[k]) + '</button>'; }).join('') : '') + '</div>' +
      '<div class="hsndr"><small class="mut">แตะของหรือสัตว์เลี้ยงเพื่อฟังเสียง</small><button type="button" class="mini hsnd" data-act="snd" aria-label="เปิดปิดเสียง">' + (SND.on() ? '🔊 เสียงเปิด' : '🔇 เสียงปิด') + '</button></div>';
    var look = opt.look, scene, below = '';
    if (cur === 'ext') {
      scene = exterior(home, { look: look });
      below = '<p class="mut center">' + esc(defs[lvl - 1].n) + ' · ท้องฟ้าเปลี่ยนตามเวลาจริง · แตะประตูเพื่อเข้าบ้าน</p>';
      if (nx && !opt.visit) { var need = !D.test && D.me.lv < nx.lv, poor = !D.test && D.bal < nx.p;
        below += '<section class="card up-card"><b>อัปเกรดเป็น ' + esc(nx.n) + '</b><small>ได้เพิ่ม: ' + nx.rooms.filter(function (k) { return rooms.indexOf(k) < 0; }).map(function (k) { return D.roomNames[k]; }).join(' · ') + '</small>' +
          '<small>ราคา ' + fmt(nx.p) + ' XP · ต้องเลเวล ' + nx.lv + (need ? ' (ตอนนี้ ' + D.me.lv + ')' : '') + '</small>' +
          '<button type="button" class="cta' + (need || poor ? ' ghost' : '') + '" data-act="houseUp">' + (D.test ? 'อัปเกรด (โหมดทดสอบ)' : need ? 'ต้องเลเวล ' + nx.lv + ' ก่อน' : poor ? 'ขาดอีก ' + fmt(nx.p - D.bal) + ' XP' : 'อัปเกรดบ้าน ' + fmt(nx.p) + ' XP') + '</button></section>'; }
    } else {
      var R = E && E.room === cur ? E : home.rooms[cur], ed = !!(E && E.room === cur), wallMode = ed && ((SUB.hpick && isWall(SUB.hpick)) || (SUB.hsel && isWall(SUB.hsel)));
      scene = roomScene({ rooms: (function () { var o = {}; o[cur] = R; return o; })() }, cur, { edit: ed, wallMode: wallMode, sel: SUB.hsel, look: look, pet: look && look.equip && look.equip.pet });
      if (ed) {
        var inRoom = {}; E.items.forEach(function (x) { inRoom[x.id] = 1; });
        var elsewhere = {}; Object.keys(home.rooms).forEach(function (k) { if (k !== cur) (home.rooms[k].items || []).forEach(function (x) { elsewhere[x.id] = D.roomNames[k]; }); });
        var out = !!OUTDOOR[cur], furn = Object.keys(D.owned).filter(function (id) { var it = D.items[id]; return it && it.slot === 'furni' && !inRoom[id] && !(out && it.wall) && !(!out && it.out); });
        furn.sort(function (a, b) { return (elsewhere[a] ? 1 : 0) - (elsewhere[b] ? 1 : 0) || (RV[D.items[b].r] || 0) - (RV[D.items[a].r] || 0); });
        var themes = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === 'theme'; });
        var tag = function (it) { return it.wall ? '<small class="htag">ติดผนัง</small>' : it.out ? '<small class="htag">ในสวน</small>' : it.light ? '<small class="htag">มีแสง</small>' : ''; };
        var selBar = SUB.hsel ? '<div class="hbar"><b>' + esc(D.items[SUB.hsel].n) + '</b><span class="mut">' + (isWall(SUB.hsel) ? 'แตะจุดบนผนังเพื่อย้าย' : 'แตะช่องพื้นเพื่อย้าย') + '</span>' + (isWall(SUB.hsel) ? '' : '<button type="button" class="mini" data-act="hRot">หมุน</button>') + '<button type="button" class="mini" data-act="hStore">เก็บ</button></div>'
          : SUB.hpick ? '<div class="hbar"><b>' + esc(D.items[SUB.hpick].n) + '</b><span class="mut">' + (isWall(SUB.hpick) ? 'แตะจุดสีทองบนผนังเพื่อแขวน' : 'แตะช่องพื้นว่างเพื่อวาง') + '</span><button type="button" class="mini" data-act="hUnpick">ยกเลิก</button></div>'
          : '<p class="mut center">แตะของในห้องเพื่อย้าย หมุน หรือเก็บ · เลือกของด้านล่างแล้วแตะพื้น (ห้องละไม่เกิน ' + ROOM_MAX + ' ชิ้น)</p>';
        var auto = '<section class="card hauto"><div class="row"><b>✨ จัดห้องอัตโนมัติ</b><small class="mut">ใช้ของที่มีอยู่</small></div><div class="chips">' + STYLES.map(function (s) { return '<button type="button" class="chip' + ((SUB.hstyle || 'balance') === s[0] ? ' on' : '') + '" data-act="hStyle" data-v="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
          '<div class="grid2"><button type="button" class="cta" data-act="hAuto">จัดให้สวย</button><button type="button" class="cta ghost" data-act="hAuto" data-v="re">สุ่มแบบใหม่</button></div>' + (SUB.hprev ? '<button type="button" class="mini" data-act="hUndo">↶ ย้อนกลับแบบก่อนหน้า</button>' : '') + '</section>';
        below = starRow(E) + selBar + auto + '<h3>ของที่มี</h3>' + (furn.length ? hcatGroup(furn).map(function (g) { return '<div class="htcat">' + esc(hcatName(g[0])) + ' · ' + g[1].length + '</div><div class="htray">' + g[1].map(function (id) { return '<button type="button" class="ic' + (SUB.hpick === id ? ' on' : '') + '" data-hpick="' + id + '"><span class="th">' + thumb(id) + '</span><b>' + esc(D.items[id].n) + '</b>' + tag(D.items[id]) + (elsewhere[id] ? '<small class="mut">อยู่ใน' + esc(elsewhere[id]) + '</small>' : '') + '</button>'; }).join('') + '</div>'; }).join('') : '<div class="htray">' + '<p class="mut">ไม่มีของเหลือ ไปช้อปของแต่งบ้านได้เลย</p>' + '</div>') + '' +
          (OUTDOOR[cur] ? '' : '<h3>ธีมห้อง</h3><div class="items">' + themes.map(function (id) { return itemCard(id, 'hTheme').replace('class="ic', 'class="ic' + (E.theme === id ? ' on' : '')); }).join('') + '</div>') +
          '<div class="grid2"><button type="button" class="cta ghost" data-act="hCancel">ยกเลิก</button><button type="button" class="cta" data-act="hSave">บันทึกห้อง</button></div>';
      } else below = starRow(home.rooms[cur] || {}) + '<p class="mut center">แตะพื้นเพื่อเดิน · แตะเฟอร์นิเจอร์เพื่อใช้งาน' + (opt.visit ? '' : ' · ' + ((home.rooms[cur].items || []).length) + '/' + ROOM_MAX + ' ชิ้น') + '</p>' + (opt.visit ? '' : '<button type="button" class="cta" data-act="hEdit">จัด' + esc(D.roomNames[cur]) + '</button>');
    }
    return tabs + '<div class="hwrap">' + scene + '</div>' + below;
  }
  function houseGoals() {
    var hq = D.hq || [], ready = hq.filter(function (q) { return q.ready; }).length, done = hq.filter(function (q) { return q.done; }).length;
    var quests = '<section class="card hq"><div class="row"><b>ภารกิจแต่งบ้าน</b><small class="gold-t">' + done + '/' + hq.length + (ready ? ' · รับรางวัลได้ ' + ready : '') + '</small></div>' + hq.map(function (q) { var it = D.items[q.gift] || {};
      return '<div class="hqr' + (q.done ? ' done' : '') + '"><span class="th">' + thumb(q.gift) + '</span><span class="hqt"><b>' + esc(q.n) + '</b><small>รางวัล: ' + esc(it.n || q.gift) + '</small></span>' +
        (q.done ? '<span class="ok">✓ รับแล้ว</span>' : q.ready ? '<button type="button" class="mini gold" data-act="hq" data-id="' + q.id + '">รับรางวัล</button>' : '<span class="mut">ยังไม่ครบ</span>') + '</div>'; }).join('') + '</section>';
    var sets = (D.sets || []).map(function (s) { var pct = Math.round(s.have / s.items.length * 100);
      return '<div class="hset"><div class="row"><b>' + esc(s.n) + '</b><small>' + s.have + '/' + s.items.length + (s.have === s.items.length ? ' · ครบแล้ว! โบนัส XP +' + Math.round(s.bonus * 100) + '%' : ' · ครบชุดได้โบนัส XP +' + Math.round(s.bonus * 100) + '%') + '</small></div><div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="hsetI">' + s.items.map(function (id) { return '<span class="' + (D.owned[id] ? 'have' : '') + '" title="' + esc((D.items[id] || {}).n || '') + '">' + thumb(id) + '</span>'; }).join('') + '</div></div>'; }).join('');
    var top = SUB.htop, tl = top ? (top.list.length ? top.list.slice(0, 5).map(function (x, i) { return '<div class="htop"><span class="rk r' + (i + 1) + '">' + (i + 1) + '</span><b>' + esc(x.name) + (x.u === D.me.u ? ' (ฉัน)' : '') + '</b><small>❤ ' + x.n + ' · ความงาม ' + fmt(x.beauty) + '</small></div>'; }).join('')
      : '<p class="mut">สัปดาห์นี้ยังไม่มีใครได้ตรา ชวนเพื่อนมาเยี่ยมบ้านสิ</p>') : '<p class="mut">กำลังโหลด…</p>';
    var guests = (D.guests || []).length ? D.guests.map(function (g) { return '<div class="hgb"><span class="stp">' + esc(g.s) + '</span><b>' + esc(g.name) + '</b><small>' + esc(g.d) + '</small></div>'; }).join('') : '<p class="mut">ยังไม่มีเพื่อนมาเยี่ยม ส่งรหัสเพื่อนให้เพื่อนแล้วชวนมาประทับตรา</p>';
    return quests + (sets ? '<section class="card"><b>ชุดของสะสม</b>' + sets + '</section>' : '') +
      '<section class="card"><div class="row"><b>🏆 บ้านสวยประจำสัปดาห์</b><small class="mut">นับจากตราที่เพื่อนประทับ</small></div>' + tl + '<p class="mut center">บ้านฉันสัปดาห์นี้ได้ ❤ ' + (D.weekLikes || 0) + '</p></section>' +
      '<section class="card"><b>สมุดเยี่ยมบ้าน</b>' + guests + '</section>';
  }
  function vHouse() {
    if (SUB.visit) { var v = SUB.visit;
      return '<button type="button" class="back" data-act="unvisit">← กลับบ้านตัวเอง</button><section class="card"><div class="row"><b>บ้านของ ' + esc(v.who.name) + '</b><span class="gold-t">ความงาม ' + fmt(v.beauty) + '</span></div>' +
        houseView(v.house, { visit: true, look: { equip: v.equip, skin: v.skin } }) +
        (v.stampedToday ? '<p class="mut center">วันนี้ประทับตราบ้านนี้แล้ว ❤</p>' : '<p class="mut center">ประทับตราให้กำลังใจ (วันละ 1 ครั้ง)</p><div class="stamps">' + D.stampWords.map(function (w, i) { return '<button type="button" data-act="stamp" data-i="' + i + '">' + esc(w) + '</button>'; }).join('') + '</div>') +
        '<p class="mut center">ตราที่ได้: ' + Object.keys(v.stamps || {}).map(function (k) { return esc(k) + ' ' + v.stamps[k]; }).join(' · ') + '</p></section>'; }
    if (!SUB.htop && !SUB.htopBusy) { SUB.htopBusy = 1; W('houseTop').then(function (r) { SUB.htopBusy = 0; if (r && r.ok) { SUB.htop = r; if (TAB === 'house') render(); } }).catch(function () { SUB.htopBusy = 0; }); }
    return '<section class="card"><div class="row"><b>บ้านของฉัน</b><span class="gold-t">ความงาม ' + fmt(D.me.beauty) + '</span></div>' + houseView(D.house, { look: D.me.look }) +
      (SUB.hedit ? '' : '<div class="grid2"><button type="button" class="cta ghost" data-go="friends">เยี่ยมบ้านเพื่อน</button><button type="button" class="cta ghost" data-go="shop">ช้อปของแต่งบ้าน</button></div>') + '</section>' +
      (SUB.hedit ? '' : houseGoals());
  }
  function hWalk(c, r, cb) { WALK = { c: c, r: r }; var p = tileXY(c, r), w = document.querySelector('.hwalk'), pt = document.querySelector('.hpet');
    if (w) { w.classList.remove('sit', 'sleep', 'read', 'play', 'look'); w.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)'; } if (pt) pt.style.transform = 'translate(' + (p[0] + 22) + 'px,' + (p[1] + 4) + 'px)';
    var b = document.querySelector('.hbub'); if (b) b.remove(); if (cb) setTimeout(cb, 950); }
  function hUse(x) { var f = FX[x.id], it = D.items[x.id] || {};
    var tc = isWall(x.id) ? (x.c === -1 ? [0, x.r] : [x.c, 0]) : [x.c, x.r], adj = [[tc[0], tc[1] + 1], [tc[0] + 1, tc[1]], [tc[0], tc[1] - 1], [tc[0] - 1, tc[1]]].filter(function (p) { return p[0] >= 0 && p[0] < HG && p[1] >= 0 && p[1] < HG; });
    var onTop = f && /sit|sleep/.test(f[0]) && !isWall(x.id), dest = onTop ? tc : adj[0] || tc;
    hWalk(dest[0], dest[1], function () { var w = document.querySelector('.hwalk'), sv = document.querySelector('.hroom'); if (!w || !sv) return;
      if (f) w.classList.add(f[0]); SND.item(x.id); var p = tileXY(dest[0], dest[1]), msg = f ? f[1] : (it.light ? 'ไฟสวยจัง' : 'สวยจัง ' + (it.n || ''));
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'hbub'); g.setAttribute('transform', 'translate(' + p[0] + ' ' + (p[1] - 78) + ')');
      var wdt = Math.min(170, 18 + msg.length * 8.5); g.innerHTML = '<g class="hbin"><rect x="' + (-wdt / 2) + '" y="-14" width="' + wdt + '" height="24" rx="12" fill="#FFF7E8"/><path d="M-5 9l5 7 5-7z" fill="#FFF7E8"/><text x="0" y="3" text-anchor="middle" font-size="11" font-weight="700" fill="#2A1F05" font-family="Prompt">' + esc(msg) + '</text>' +
        (f && f[0] === 'sleep' ? '<text class="zz" x="' + (wdt / 2 - 6) + '" y="-18" font-size="12" fill="#AFA9EC">z</text>' : '') + '</g>';
      sv.appendChild(g); setTimeout(function () { if (g.parentNode) g.remove(); }, 3200); }); }
  function hTile(c, r) { var E = SUB.hedit;
    if (!E || E.room !== (SUB.room || 'ext')) return hWalk(c, r);
    var taken = E.items.filter(function (x) { return x.c === c && x.r === r; })[0];
    if (SUB.hsel) { if (isWall(SUB.hsel)) return toast('ของชิ้นนี้ต้องแขวนบนผนัง แตะจุดสีทองบนผนัง'); if (taken && taken.id !== SUB.hsel) return toast('ช่องนี้มีของแล้ว'); E.items.forEach(function (x) { if (x.id === SUB.hsel) { x.c = c; x.r = r; } }); SUB.hsel = null; SND.play('place'); return render(); }
    if (SUB.hpick) { if (isWall(SUB.hpick)) return toast('ของชิ้นนี้ต้องแขวนบนผนัง แตะจุดสีทองบนผนัง'); if (taken) return toast('ช่องนี้มีของแล้ว'); if (E.items.length >= ROOM_MAX) return toast('ห้องนี้วางได้สูงสุด ' + ROOM_MAX + ' ชิ้น'); E.items.push({ id: SUB.hpick, c: c, r: r, rot: 0 }); SUB.hpick = null; SND.play('place'); return render(); }
    if (taken) { SUB.hsel = taken.id; return render(); }
  }
  function hWallTap(c, r) { var E = SUB.hedit; if (!E) return;
    if (SUB.hsel && isWall(SUB.hsel)) { E.items.forEach(function (x) { if (x.id === SUB.hsel) { x.c = c; x.r = r; } }); SUB.hsel = null; SND.play('place'); return render(); }
    if (SUB.hpick && isWall(SUB.hpick)) { if (E.items.length >= ROOM_MAX) return toast('ห้องนี้วางได้สูงสุด ' + ROOM_MAX + ' ชิ้น'); E.items.push({ id: SUB.hpick, c: c, r: r, rot: 0 }); SUB.hpick = null; SND.play('place'); return render(); } }
  function vDuel() {
    if (PLAY) return vPlay();
    var g = D.games, lv = D.me.lv, n = SUB.new;
    var list = D.duels.map(function (d) {
      var mine = d.me, wait = d.status === 'open' || d.status === 'full', res = d.result;
      var myRank = res && res.ranks ? res.ranks.filter(function (x) { return x.u === D.me.u; })[0] : null;
      var st = d.status === 'done' ? (res && res.refund ? 'คืนค่าเข้า' : res && res.draw ? 'เสมอ' : myRank ? 'อันดับ ' + myRank.place + (myRank.amt ? ' +' + myRank.amt : '') : (res && res.winners.indexOf(D.me.u) >= 0 ? 'ชนะ +' + res.prize : 'แพ้')) : d.status === 'cancel' ? 'ยกเลิก' : (mine && mine.done ? 'รอคนอื่นเล่น' : mine ? 'ถึงตาคุณ' : 'ได้รับคำเชิญ');
      var act = !mine && wait ? '<button type="button" class="mini gold" data-act="join" data-code="' + d.code + '">รับคำท้า</button>' : mine && !mine.done && wait ? '<button type="button" class="mini gold" data-act="play" data-id="' + d.id + '">เล่น</button>' : '';
      var host = d.host === D.me.u && wait;
      return '<div class="duel"><div><b>' + esc(d.gn) + (d.game !== 'math' ? ' · ' + esc(langName(d.lang)) : '') + '</b><small>ห้อง ' + d.code + ' · ' + d.players.length + '/' + d.max + ' คน · ' + (d.fee ? 'ค่าเข้า ' + d.fee + ' · กองกลาง ' + d.pot : 'เล่นเพื่อสนุก') + '</small><small>' + d.players.map(function (p) { return esc(p.name) + (p.score != null ? ' ' + p.score : p.done ? ' ✓' : ''); }).join(' · ') + '</small></div><div class="dr"><span class="st">' + st + '</span>' + act +
        (host && d.players.length >= 2 ? '<button type="button" class="mini" data-act="close" data-id="' + d.id + '">ปิดรับคน</button>' : '') + (host && d.players.length < 2 ? '<button type="button" class="mini" data-act="cancel" data-id="' + d.id + '">ยกเลิก</button>' : '') + '</div></div>';
    }).join('') || '<p class="mut center">ยังไม่มีการดวล ท้าเพื่อนเลย</p>';
    var games = Object.keys(g).map(function (k) { var x = g[k], lock = lv < x.lv && !D.test; return '<button type="button" class="game' + (x.soon || lock ? ' off' : '') + (n && n.game === k ? ' on' : '') + '" data-game="' + k + '"><b>' + esc(x.n) + '</b><small>' + (x.soon ? 'เร็วๆ นี้' : lock ? 'ปลดล็อกเลเวล ' + x.lv : (x.q ? x.q + ' ข้อ' : x.words ? x.words + ' คำ' : '') + (x.sec ? ' · ' + x.sec + ' วิ' : '') + (x.maxP ? ' · สูงสุด ' + x.maxP + ' คน' : '')) + '</small><span class="fee">' + x.fee + ' XP</span></button>'; }).join('');
    var form = '';
    if (n) { var x = g[n.game];
      form = '<section class="card"><h3>ตั้งห้อง ' + esc(x.n) + '</h3>' + (!x.math ? '<div class="seg">' + LANGS.filter(function (l) { return !x.langs || x.langs.indexOf(l[0]) >= 0; }).map(function (l) { return '<button type="button" data-lang="' + l[0] + '" class="' + (n.lang === l[0] ? 'on' : '') + '">' + l[1] + '</button>'; }).join('') + '</div>' : '<div class="seg">' + (x.lvls || [[1, 'ป.ต้น'], [2, 'ป.ปลาย'], [3, 'มัธยม']]).map(function (m) { return '<button type="button" data-mlv="' + m[0] + '" class="' + (n.mlv === m[0] ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>') +
        '<div class="row"><span>จำนวนผู้เล่น</span><div class="seg">' + (x.maxP ? [3, 4, 5, 6, 8] : [2, 3, 4, 6]).map(function (k) { return '<button type="button" data-max="' + k + '" class="' + (n.max === k ? 'on' : '') + '">' + k + '</button>'; }).join('') + '</div></div>' +
        '<h4>ชวนเพื่อน</h4><div class="seg wrap">' + (D.friends.length ? D.friends.map(function (f) { return '<button type="button" data-inv="' + esc(f.u) + '" class="' + ((n.invite || []).indexOf(f.u) >= 0 ? 'on' : '') + '">' + esc(f.name) + '</button>'; }).join('') : '<span class="mut">ยังไม่มีเพื่อน ส่งรหัสห้องให้เพื่อนเข้าแทนได้</span>') + '</div>' +
        '<label class="chk"><input type="checkbox" data-act="fun"' + (n.fun || D.fun || D.test ? ' checked' : '') + (D.fun || D.test ? ' disabled' : '') + '> เล่นเพื่อสนุก ไม่มีค่าเข้า</label>' +
        (n.game === 'iq180' ? '<p class="mut">กติกาแบบรายการ 180 IQ: เลขโดด 5 ตัวไม่ซ้ำ ใช้ครบทุกตัว ตัวละครั้งเดียว · คิดทีละคู่ พักผลไว้แล้วค่อยรวมทีหลังได้ · ใช้ + − × ÷ ยกกำลัง √ ! ได้ทุกระดับ · เซียน ข้อ 3–5 คำตอบ 3 หลัก ถ้าคำตอบ 200 ขึ้นไปได้เลข 100 เพิ่มเป็นตัวที่ 6 (ต้องใช้ครบ 6 ตัว) · ตรงเป้า 10 แต้ม ห่าง 1–5 ได้ 5–1 แต้ม · 5 ข้อใน 5 นาที แต้มเท่ากันใครเร็วกว่าชนะ · ข้ามข้อบวกเวลา 30 วินาที</p>'
          : n.game === 'target' ? '<p class="mut">ตัวเลข 6 ตัวกับเลขเป้าหมาย ใช้ + − × ÷ ไม่ต้องใช้ครบทุกตัว · 3 ข้อ ข้อละ 90 วินาที · ตรงเป้า 10 แต้ม ห่างไม่เกิน 5 ได้ 7 ห่างไม่เกิน 10 ได้ 5 · แต้มเท่ากันใครเร็วกว่าชนะ</p>'
          : n.game === 'legend' ? '<p class="mut">อ่าน 10 ข้อ + ฟัง 10 ข้อ ภายใน 150 วินาที · 5 คนขึ้นไป: อันดับ 1–3 ได้ 50/30/20% ของกองกลางหลังหัก 10% · 3–4 คน: อันดับ 1–2 ได้ 65/35% · คะแนนเท่ากันใครเร็วกว่าชนะ</p>'
          : n.game === 'crossword' ? '<p class="mut">เติมคำศัพท์ลงตาราง คำใบ้เป็นภาษาไทย · ถูกมากสุดชนะ คะแนนเท่ากันใครเร็วกว่าชนะ · ผู้ชนะได้ 90% ของกองกลาง</p>'
          : '<p class="mut">ผู้ชนะได้ 90% ของกองกลาง · 10% เข้ากองทุนอีเวนต์ · เสมอคืนค่าเข้า · ไม่เล่นใน 48 ชม. ถือว่าแพ้</p>') + '<button type="button" class="cta" data-act="create">สร้างห้อง' + (n.fun || D.fun || D.test ? '' : ' · จ่าย ' + x.fee + ' XP') + '</button></section>'; }
    return '<section class="card"><div class="row"><h3>เข้าห้องด้วยรหัส</h3></div><div class="join"><input id="jcode" maxlength="4" placeholder="รหัส 4 ตัว" autocapitalize="characters"><button type="button" class="cta sm" data-act="joinCode">เข้า</button></div></section>' +
      '<a class="wtcard" href="/apps/wordtiles.html"><b>ต่อคำทอง</b><small>เกมต่อคำบนกระดาน 11×11 / 15×15 · คนเดียว ดวล หลายคน ทีม · เรียลไทม์</small><span>เล่นเลย →</span></a>' +
      '<h3 class="h3">เลือกเกม</h3><div class="games">' + games + '</div>' + form + '<h3 class="h3">การดวลของฉัน</h3>' + list;
  }
  function langName(k) { var l = LANGS.filter(function (x) { return x[0] === k; })[0]; return l ? l[1] : k; }
  function vPlay() {
    var P = PLAY;
    if (P.result) { var r = P.result, d = r.duel, res = d.result;
      var mr = res && res.ranks ? res.ranks.filter(function (x) { return x.u === D.me.u; })[0] : null;
      var head = d.status === 'done' && mr ? 'อันดับ ' + mr.place + ' จาก ' + res.ranks.length + (mr.amt ? ' +' + mr.amt + ' XP' : '') : d.status === 'done' ? (res && res.draw ? 'เสมอ คืนค่าเข้า' : res && res.winners && res.winners.indexOf(D.me.u) >= 0 ? 'ชนะ! +' + res.prize + ' XP' : res && res.refund ? 'คืนค่าเข้า' : 'แพ้ไปนิดเดียว') : 'ส่งคำตอบแล้ว รอคนอื่นเล่น';
      var wl = res && res.winners && !res.draw ? d.players.filter(function (p) { return res.winners.indexOf(p.u) >= 0 && p.look && p.look.equip && p.look.equip.win; })[0] : null;
      return '<section class="card center' + (wl ? ' winbox' : '') + '">' + (wl ? winFX(wl.look.equip.win) + '<p class="mut">ท่าฉลองของ ' + esc(wl.name) + '</p>' : '') + '<h2 class="big">' + head + '</h2><p class="score">' + r.score + '/' + r.total + '</p>' +
        d.players.map(function (p) { return '<div class="row"><span class="lm">' + (p.look ? mini(p.look, 28) : '') + nameHTML(p.name, p.look) + '</span><b>' + (p.score != null ? p.score : p.done ? '✓' : 'ยังไม่เล่น') + '</b></div>'; }).join('') +
        (r.wrong.length ? '<h3>คำที่ควรทบทวน</h3>' + r.wrong.map(function (w) { return '<div class="row"><span>' + esc(w.w) + (w.rd && w.rd !== w.w ? ' <small class="mut">' + esc(w.rd) + '</small>' : '') + '</span><b>' + esc(w.ok) + '</b></div>'; }).join('') : '<p class="teal-t">ถูกทุกข้อ ยอดเยี่ยม</p>') +
        '<button type="button" class="cta" data-act="donePlay">กลับลานดวล</button></section>';
    }
    if (P.cw) return vCross();
    if (P.num) return vNum();
    var q = P.qs[P.i], listen = P.game === 'listen' || q.m === 'l', left = P.sec ? Math.max(0, P.sec - Math.floor((Date.now() - P.t0) / 1000)) : 0;
    return '<section class="card play"><div class="row"><span>ข้อ ' + (P.i + 1) + '/' + P.qs.length + '</span>' + (P.sec ? '<b class="timer">' + left + ' วิ</b>' : '') + '</div><div class="bar"><i style="width:' + Math.round(P.i / P.qs.length * 100) + '%"></i></div>' +
      (listen ? '<button type="button" class="speak" data-act="speak" aria-label="ฟังอีกครั้ง"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg><span>แตะเพื่อฟัง</span></button>' :
        '<div class="qw">' + esc(q.w) + '</div>' + (q.rd && q.rd !== q.w ? '<div class="qr">' + esc(q.rd) + '</div>' : '')) +
      countRow(q.w, P.i) +
      '<div class="opts">' + q.o.map(function (o, i) { var c = thImg(o); return '<button type="button" data-ans="' + i + '"' + (c ? ' class="wimg"' : '') + '>' + (c ? '<img src="/english-step/img/e/' + c + '.svg" width="34" height="34" alt="" loading="lazy">' : '') + '<span>' + esc(o) + '</span></button>'; }).join('') + '</div></section>';
  }
  /* รูปประกอบ: ความหมายภาษาไทย → รูป (ใช้ชุดรูปเดียวกับ English Step) */
  function imgH(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); }
  function thImg(t) { var I = window.ES_IMG; if (!I || /^-?\d+$/.test(String(t))) return ''; var k = String(t || '').replace(/\([^)]*\)/g, '').split('/')[0].split(',')[0].split('·')[0].trim(), i = I.m[imgH('t:' + k)]; return i == null ? '' : I.c[i]; }
  /* โจทย์บวกลบเลขเล็ก: วาดของให้นับ */
  var CNT = ['1f34e', '1f34c', '1f353', '2b50', '1f41f', '1f388', '1f36a', '1f697'];
  function countRow(w, qi) { var m = /^(\d+) ([+−]) (\d+)$/.exec(String(w || '')); if (!m) return ''; var x = +m[1], y = +m[3], minus = m[2] === '−';
    if (minus ? x > 10 : (x > 10 || y > 10)) return ''; var c = CNT[qi % CNT.length], im = function (cls) { return '<img class="' + cls + '" src="/english-step/img/e/' + c + '.svg" width="30" height="30" alt="">'; }, rep = function (n, cls) { var o = ''; for (var i = 0; i < n; i++) o += im(cls || ''); return o; };
    return '<div class="cnt" aria-hidden="true">' + (minus ? '<span>' + rep(x - y) + rep(y, 'gone') + '</span>' : '<span>' + rep(x) + '</span><b>+</b><span>' + rep(y) + '</span>') + '</div>'; }
  function vFriends() {
    var L = SUB.league;
    return '<section class="card"><h3>โค้ดเพื่อนของฉัน</h3><div class="code">' + esc(D.code) + '</div><button type="button" class="cta ghost sm" data-act="copy">คัดลอกโค้ด</button>' +
      '<div class="join"><input id="fcode" maxlength="8" placeholder="ใส่โค้ดเพื่อน AL-XXXXX" autocapitalize="characters"><button type="button" class="cta sm" data-act="addFriend">เพิ่ม</button></div><p class="mut">เป็นเพื่อนกันได้ด้วยโค้ดเท่านั้น ไม่มีแชต ส่งได้แค่ตราประทับ</p></section>' +
      (function () { var on = D.friends.filter(function (f) { return f.on; }), off = D.friends.filter(function (f) { return !f.on; }).sort(function (a, b) { return (b.last || 0) - (a.last || 0); });
        return '<h3 class="h3">เพื่อน ' + D.friends.length + ' คน</h3>' + (D.friends.length ? '<div class="fsec on"><i></i>ออนไลน์ตอนนี้ · ' + on.length + '</div>' + (on.map(friendRow).join('') || '<p class="mut">ยังไม่มีเพื่อนออนไลน์ตอนนี้</p>') +
          (off.length ? '<div class="fsec">ออฟไลน์ · ' + off.length + '</div>' + off.map(friendRow).join('') : '') : '<p class="mut center">ยังไม่มีเพื่อน แลกโค้ดกันได้เลย</p>'); })() +
      '<h3 class="h3">ทีมและลีกประจำสัปดาห์</h3>' + (L ? vLeague(L) : '<p class="mut center">กำลังโหลด…</p>');
  }
  function ago(t) { if (!t) return 'ยังไม่เคยออนไลน์'; var m = Math.max(1, Math.round((Date.now() - t) / 60000)); if (m < 60) return 'ออนไลน์ล่าสุด ' + m + ' นาทีที่แล้ว'; var h = Math.round(m / 60); if (h < 24) return 'ออนไลน์ล่าสุด ' + h + ' ชม.ที่แล้ว'; var d = Math.round(h / 24); return d === 1 ? 'ออนไลน์ล่าสุด เมื่อวาน' : d < 30 ? 'ออนไลน์ล่าสุด ' + d + ' วันที่แล้ว' : 'ไม่ได้ออนไลน์นานแล้ว'; }
  function onlineN() { return D && D.friends ? D.friends.filter(function (f) { return f.on; }).length : 0; }
  window.addEventListener('aloof:online', function (e) { var r = e.detail || {}, on = r.on || {}; if (!D || !D.friends) return; var ch = false;
    D.friends.forEach(function (f) { var now = Object.prototype.hasOwnProperty.call(on, f.u); if (now !== !!f.on || (now && on[f.u] !== f.app)) { ch = true; if (f.on && !now) f.last = Date.now(); f.on = now; if (now) { f.app = on[f.u]; f.last = Date.now(); } } });
    if (!ch) return; var ae = document.activeElement; if (TAB === 'friends' && !PLAY && !(ae && ae.tagName === 'INPUT')) return render();
    var nb = document.querySelector('.nav [data-tab=friends]'); if (nb) { var b = nb.querySelector('.nbadge'), n = onlineN(); if (!n && b) b.remove(); else if (n) { if (!b) { b = document.createElement('b'); b.className = 'nbadge'; nb.appendChild(b); } b.textContent = n; } } });
  function friendRow(f) { return '<div class="friend' + (f.on ? ' fon' : ' foff') + '"><span class="fav">' + (f.look ? mini(f.look, 40) : '') + '<i class="fdot"></i></span><div><span>' + nameHTML(f.name, f.look) + '</span><small class="fst">' + (f.on ? (f.app ? 'กำลังใช้ ' + esc(f.app) : 'ออนไลน์อยู่') : ago(f.last)) + '</small><small>เลเวล ' + (f.lv || 1) + ' · ไฟ ' + (f.streak || 0) + ' วัน · บ้าน ' + fmt(f.beauty || 0) + '</small></div><button type="button" class="mini" data-act="visit" data-u="' + esc(f.u) + '">เยี่ยมบ้าน</button><button type="button" class="mini gold" data-act="challenge" data-u="' + esc(f.u) + '">ท้าดวล</button></div>'; }
  function vLeague(L) {
    var mine = L.mine;
    return (mine ? '<section class="card goldc"><div class="row"><b>' + esc(mine.name) + '</b><span class="gold-t">อันดับ ' + L.rank + '</span></div><p class="mut">โค้ดทีม <b>' + esc(L.code) + '</b> · ' + mine.n + '/6 คน · แต้ม ' + fmt(mine.pts) + '</p>' +
      mine.members.map(function (m) { return '<div class="row"><span class="lm">' + (m.look ? mini(m.look, 28) : '') + nameHTML(m.name, m.look) + '</span><b>' + fmt(m.pts) + '</b></div>'; }).join('') + '<button type="button" class="mini" data-act="leaveTeam">ออกจากทีม</button></section>'
      : '<section class="card"><div class="join"><input id="tname" maxlength="30" placeholder="ชื่อทีมใหม่"><button type="button" class="cta sm" data-act="newTeam">สร้าง</button></div><div class="join"><input id="tcode" maxlength="5" placeholder="โค้ดทีม" autocapitalize="characters"><button type="button" class="cta sm ghost" data-act="joinTeam">เข้าทีม</button></div></section>') +
      '<section class="card"><div class="row"><b>อันดับลีก</b><small class="mut">จบ ' + new Date(L.ends).toLocaleDateString('th-TH') + '</small></div>' +
      (L.board.map(function (t, i) { return '<div class="row' + (t.mine ? ' gold-t' : '') + '"><span>' + (i + 1) + '. ' + esc(t.name) + ' (' + t.n + ')</span><b>' + fmt(t.pts) + '</b></div>'; }).join('') || '<p class="mut">ยังไม่มีทีม</p>') +
      '<p class="mut">แต้มทีม = XP ที่สมาชิกเรียนได้ในสัปดาห์ + ชนะดวลครั้งละ 50 · อันดับ 1–3 ได้คนละ ' + L.prizes.join(' / ') + ' XP</p></section>';
  }

  /* ---------------- เกมตัวเลข: 180 IQ / ปริศนาเลขเป้าหมาย — แบบเดียวกับ 180IQ "คิดทีละขั้น" ในแอปคณิต ----------------
   * แตะเลข → เครื่องหมาย → เลข ได้ป้ายผลลัพธ์สีม่วง (มีสูตรเล็กกำกับ) ซึ่ง "พักไว้" ไปคิดคู่อื่นก่อนแล้วค่อยกลับมารวมได้
   * √ และ ! ใช้กับเลขตัวเดียว · กระดาษทด ①②③ + ปุ่มย้อน · ระหว่างทางเป็นเศษส่วนได้ (180 IQ) ผลสุดท้ายต้องเป็นจำนวนเต็ม */
  var NOPS = { '+': '+', '-': '−', '*': '×', '/': '÷', '^': '^', r: '√', '!': '!' };
  var NOPL = { '+': ['บวก', '#2B8A3E'], '-': ['ลบ', '#1971C2'], '*': ['คูณ', '#E8590C'], '/': ['หาร', '#9C36B5'], '^': ['ยกกำลัง', '#C2255C'], r: ['ถอดราก', '#0C8599'], '!': ['แฟกทอเรียล', '#5C940D'] };
  var FACT = [1, 1, 2, 6, 24, 120, 720, 5040, 40320], CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫';
  function nAllow() { return PLAY.game === 'target' ? '+-*/' : '+-*/^r!'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function nF(n, d) { d = d == null ? 1 : d; if (!d || !isFinite(n)) return null; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return Math.abs(n) <= 1e9 && d <= 1e6 ? { n: n, d: d } : null; }
  function nS(f) { return f.d === 1 ? String(f.n) : f.n + '/' + f.d; }
  function nBin(a, op, b, intOnly) { var v = null;
    if (op === '+') v = nF(a.n * b.d + b.n * a.d, a.d * b.d); else if (op === '-') v = nF(a.n * b.d - b.n * a.d, a.d * b.d); else if (op === '*') v = nF(a.n * b.n, a.d * b.d);
    else if (op === '/') v = b.n !== 0 ? nF(a.n * b.d, a.d * b.n) : null;
    else if (op === '^') v = b.d === 1 && b.n >= 0 && b.n <= 10 && Math.abs(a.n) <= 100 && a.d <= 100 ? nF(Math.pow(a.n, b.n), Math.pow(a.d, b.n)) : null;
    return v && intOnly && v.d !== 1 ? null : v; }
  function nUn(a, op) { if (op === 'r') { var p = Math.round(Math.sqrt(a.n)), q = Math.round(Math.sqrt(a.d)); return a.n >= 0 && p * p === a.n && q * q === a.d ? nF(p, q) : null; }
    if (op === '!') return a.d === 1 && a.n >= 0 && a.n <= 8 ? nF(FACT[a.n]) : null; return null; }
  function nWrap(e) { return /[ ]/.test(e) ? '(' + e + ')' : e; }
  function nStart(i) { var P = PLAY; P.i = i; P.pool = P.qs[i].d.map(function (x) { return { v: nF(x), e: String(x), base: true }; }); P.steps = []; P.hist = []; P.snap = []; P.sel = null; P.op = null; P.qt0 = Date.now(); P.msg = ''; P.fin = null; nProg(); }
  function nNext(ans) { var P = PLAY; P.ans[P.i] = ans; if (P.i < P.qs.length - 1) { nStart(P.i + 1); render(); } else { nProg(P.qs.length); submit(); } }
  function nProg(force) { var P = PLAY; if (!P || !P.num) return; W('duelProg', { id: P.id, n: force != null ? force : P.i }).then(function (r) { if (r && r.ok && PLAY === P) { P.prog = r.prog; var el = document.getElementById('nrace'); if (el) el.innerHTML = nRace(); } }).catch(function () {}); }
  function nRace() { var P = PLAY, tot = P.qs.length; return (P.prog || []).map(function (p) { var n = p.n < 0 ? tot : p.n, me = p.u === D.me.u;
    return '<div class="ln"><span>' + (me ? 'คุณ' : esc(p.name)) + '</span><div class="nbar"><i style="width:' + Math.round(n / tot * 100) + '%;background:' + (me ? '#F2C14E' : '#FF7AB6') + '"></i></div><span>' + (p.n < 0 ? 'เสร็จ' : n + '/' + tot) + '</span></div>'; }).join(''); }
  function nOpBtn(o, attr, dis, sel) { var L = NOPL[o];
    return '<button type="button" class="nob' + (sel ? ' sel' : '') + '" ' + attr + '="' + o + '"' + (dis ? ' disabled' : '') + ' style="--c:' + L[1] + '"><b>' + (o === '^' ? 'x<sup>y</sup>' : NOPS[o]) + '</b><small>' + L[0] + '</small></button>'; }
  function nPts(v, t) { var d = Math.abs(v - t); return d === 0 ? 10 : d <= 5 ? 6 - d : 0; }
  function vNum() {
    var P = PLAY, q = P.qs[P.i], iq = P.game === 'iq180', allow = nAllow(), tot = P.qs.length;
    var left = iq ? Math.max(0, P.sec - Math.floor((Date.now() - P.t0) / 1000)) : Math.max(0, 90 - Math.floor((Date.now() - P.qt0) / 1000));
    var bins = ['+', '-', '*', '/', '^'].filter(function (o) { return allow.indexOf(o) >= 0; }), uns = ['r', '!'].filter(function (o) { return allow.indexOf(o) >= 0; });
    var best = null; if (!iq) P.pool.forEach(function (x) { if (x.v.d === 1 && (best == null || Math.abs(x.v.n - q.t) < Math.abs(best - q.t))) best = x.v.n; });
    var one = P.pool.length === 1 ? P.pool[0] : null, oneInt = one && one.v.d === 1, pts = oneInt ? nPts(one.v.n, q.t) : 0;
    return '<section class="card play num"><div class="row"><span>' + esc(D.games[P.game].n) + ' · ข้อ ' + (P.i + 1) + '/' + tot + '</span><b class="timer" id="ntimer">' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + '</b></div>' +
      '<div id="nrace" class="nrace">' + nRace() + '</div>' +
      '<div class="ntg"><small>เลขเป้าหมาย</small><b>' + q.t + '</b><small>' + (iq ? 'ใช้ตัวเลขครบทั้ง ' + q.d.length + ' ตัว ตัวละครั้ง · ใช้ + − × ÷ ยกกำลัง รูท แฟกทอเรียล ได้หมด · ห่างไม่เกิน ±5 ยังได้แต้ม' : 'ไม่ต้องใช้ครบ ได้ตรงหรือใกล้ที่สุดชนะ') + '</small></div>' +
      '<div class="nnums">' + P.pool.map(function (x, k) { return '<button type="button" data-nn="' + k + '" class="' + (x.base ? '' : 'res ') + (P.sel === k ? 'sel' : '') + '">' + nS(x.v) + (x.base ? '' : '<small>' + esc(x.e) + '</small>') + '</button>'; }).join('') + '</div>' +
      '<p class="nstep">' + (P.fin ? 'เยี่ยม!' : P.sel == null ? 'แตะตัวเลขเพื่อเริ่ม' : P.op == null ? 'เลือกเครื่องหมาย (√ ! กดได้เลย)' : 'แตะตัวเลขอีกตัว') + '</p>' + (P.pool.some(function (x) { return !x.base; }) && P.pool.length > 1 ? '<p class="mut center">ป้ายสีม่วงคือผลที่พักไว้ ไปคิดคู่อื่นก่อนแล้วค่อยกลับมารวมได้</p>' : '') +
      '<div class="nops">' + bins.map(function (o) { return nOpBtn(o, 'data-nop', P.sel == null, P.op === o); }).join('') + uns.map(function (o) { return nOpBtn(o, 'data-nun', P.sel == null, false); }).join('') + '<button type="button" class="nob nundo" data-act="nUndo"' + (P.steps.length ? '' : ' disabled') + '><b>↶</b><small>ย้อน</small></button></div>' +
      '<div class="nhist"><div class="nh-t"><span>กระดาษทด</span></div>' +
      (P.hist.length ? P.hist.map(function (h, k) { return '<div>' + CIRC.charAt(k) + ' ' + h + '</div>'; }).join('') : '<div class="mut">แตะเลข → เครื่องหมาย → เลข · √ ! แตะเลขตัวเดียวแล้วกดได้เลย</div>') +
      (P.steps.length ? '<div class="neq">สมการตอนนี้: ' + P.pool.map(function (x) { return esc(x.e); }).join(' &nbsp;·&nbsp; ') + '</div>' : '') + '</div>' +
      (P.fin ? '<div class="nmsg win">' + P.fin + '</div>' : P.msg ? '<div class="nmsg">' + P.msg + '</div>' : '') +
      '<div class="acts"><button type="button" class="mini" data-act="nReset">เริ่มข้อนี้ใหม่</button>' +
      (iq ? (one && !P.fin && oneInt && pts > 0 ? '<button type="button" class="cta" data-act="nSend">ส่ง ' + one.v.n + ' (ได้ ' + pts + ' แต้ม)</button>' : '') + '<button type="button" class="mini" data-act="nSkip">ข้ามข้อ (+30 วิ)</button>'
        : '<button type="button" class="cta" data-act="nPick">ส่ง ' + (P.sel != null && P.pool[P.sel].v.d === 1 ? P.pool[P.sel].v.n : best) + ' (ห่าง ' + Math.abs((P.sel != null && P.pool[P.sel].v.d === 1 ? P.pool[P.sel].v.n : best) - q.t) + ')</button>') + '</div></section>';
  }
  function nPush(step, newPool, line) { var P = PLAY; P.snap.push({ pool: P.pool, sel: P.sel }); P.steps.push(step); P.hist.push(line); P.pool = newPool; P.op = null; P.msg = ''; nCheck(); render(); }
  function nTapNum(k) { var P = PLAY; if (P.fin) return; if (P.sel == null || P.op == null) { P.sel = P.sel === k ? null : k; P.op = null; return render(); }
    if (k === P.sel) { P.sel = null; P.op = null; return render(); }
    var A = P.pool[P.sel], B = P.pool[k], v = nBin(A.v, P.op, B.v, P.game !== 'iq180');
    if (v == null) { P.msg = P.op === '/' ? (B.v.n === 0 ? 'หารด้วย 0 ไม่ได้' : 'หารไม่ลงตัว ลองแบบอื่น') : P.op === '^' ? 'ยกกำลังได้ไม่เกิน 10 (เลขชี้กำลังต้องเป็นจำนวนเต็ม)' : 'ตัวเลขใหญ่เกินไป ลองแบบอื่น'; P.op = null; return render(); }
    var e = nWrap(A.e) + ' ' + NOPS[P.op] + ' ' + nWrap(B.e), keep = P.pool.filter(function (x, n) { return n !== P.sel && n !== k; });
    keep.push({ v: v, e: e }); var line = nS(A.v) + ' ' + NOPS[P.op] + ' ' + nS(B.v) + ' = <b>' + nS(v) + '</b>'; var st = { i: P.sel, op: P.op, j: k }; P.sel = keep.length - 1; nPush(st, keep, line); }
  function nTapUn(op) { var P = PLAY; if (P.fin) return; if (P.sel == null) { P.msg = 'เลือกเลขก่อน แล้วค่อยกด ' + NOPS[op]; return render(); } var A = P.pool[P.sel], v = nUn(A.v, op);
    if (v == null) { P.msg = op === 'r' ? nS(A.v) + ' ถอดรากที่สองไม่ลงตัว' : 'แฟกทอเรียลใช้ได้กับ 0–8'; return render(); }
    var e = op === 'r' ? '√' + nWrap(A.e) : nWrap(A.e) + '!', np = P.pool.slice(); np[P.sel] = { v: v, e: e }; nPush({ i: P.sel, op: op }, np, (op === 'r' ? '√' + nS(A.v) : nS(A.v) + '!') + ' = <b>' + nS(v) + '</b>'); }
  function nUndo() { var P = PLAY, s = P.snap.pop(); if (!s) return; P.pool = s.pool; P.sel = s.sel; P.steps.pop(); P.hist.pop(); P.op = null; P.msg = ''; P.fin = null; render(); }
  function nCheck() { var P = PLAY, q = P.qs[P.i]; if (P.game !== 'iq180' || P.pool.length !== 1) return; var x = P.pool[0];
    if (x.v.d !== 1) { P.msg = 'ได้ ' + nS(x.v) + ' ยังเป็นเศษส่วน กด "↶ ย้อน" แล้วลองใหม่'; return; }
    if (x.v.n === q.t) { P.fin = 'ถูกต้อง! ' + esc(x.e) + ' = ' + q.t + ' · ใช้ ' + Math.round((Date.now() - P.qt0) / 1000) + ' วินาที'; var st = P.steps.slice(); setTimeout(function () { if (PLAY === P && P.fin) nNext({ steps: st }); }, 1400); }
    else { var p = nPts(x.v.n, q.t); P.msg = 'ได้ ' + x.v.n + ' ห่างเป้า ' + Math.abs(x.v.n - q.t) + (p ? ' · ส่งได้ ' + p + ' แต้ม หรือย้อนไปหาให้ตรงเป้า (10 แต้ม)' : ' · ห่างเกิน 5 ไม่ได้แต้ม กด "↶ ย้อน" ลองใหม่'); } }
  function nBestAns() { var P = PLAY, q = P.qs[P.i], k = -1; P.pool.forEach(function (x, n) { if (x.v.d === 1 && (k < 0 || Math.abs(x.v.n - q.t) < Math.abs(P.pool[k].v.n - q.t))) k = n; }); return { steps: P.steps.slice(), pick: P.sel != null && P.pool[P.sel].v.d === 1 ? P.sel : k }; }
  function nTick() { var P = PLAY; if (!P || !P.num || P.result) return; var iq = P.game === 'iq180';
    var left = iq ? P.sec - Math.floor((Date.now() - P.t0) / 1000) : 90 - Math.floor((Date.now() - P.qt0) / 1000), t = document.getElementById('ntimer');
    if (t) t.textContent = Math.floor(Math.max(0, left) / 60) + ':' + String(Math.max(0, left) % 60).padStart(2, '0');
    if (left <= 0) { if (iq) { if (!P.ans[P.i] && P.pool.length === 1 && P.pool[0].v.d === 1) P.ans[P.i] = { steps: P.steps.slice() }; for (var k = P.i; k < P.qs.length; k++) if (!P.ans[k]) P.ans[k] = { skip: 1 }; return submit(); } nNext(nBestAns()); }
    if (!P.lastProg || Date.now() - P.lastProg > 3000) { P.lastProg = Date.now(); nProg(); }
    setTimeout(nTick, 500); }
  /* ---------------- ครอสเวิร์ด ---------------- */
  function cwCells(i) { var w = PLAY.cw.words[i], out = []; for (var k = 0; k < w.len; k++) out.push((w.x + (w.dir === 'a' ? k : 0)) + ',' + (w.y + (w.dir === 'd' ? k : 0))); return out; }
  function cwWord(i) { return cwCells(i).map(function (c) { return PLAY.grid[c] || ' '; }).join(''); }
  function vCross() {
    var P = PLAY, C = P.cw, sel = cwCells(P.sel), cur = sel[P.pos], used = {}, nums = {};
    C.words.forEach(function (w, i) { cwCells(i).forEach(function (c) { used[c] = 1; }); nums[w.x + ',' + w.y] = w.no; });
    var size = Math.floor(Math.min(40, (Math.min(window.innerWidth, 520) - 72 - 3 * (C.w - 1)) / C.w));
    var cells = ''; for (var y = 0; y < C.h; y++) for (var x = 0; x < C.w; x++) { var k = x + ',' + y;
      cells += used[k] ? '<button type="button" class="cwc' + (sel.indexOf(k) >= 0 ? ' in' : '') + (k === cur ? ' cur' : '') + '" data-cell="' + k + '">' + (nums[k] ? '<i>' + nums[k] + '</i>' : '') + esc(P.grid[k] || '') + '</button>' : '<span></span>'; }
    var w = C.words[P.sel], left = P.sec ? Math.max(0, P.sec - Math.floor((Date.now() - P.t0) / 1000)) : 0;
    var list = function (dir, t) { return '<h4>' + t + '</h4>' + C.words.map(function (x, i) { if (x.dir !== dir) return ''; var done = cwWord(i).indexOf(' ') < 0; return '<button type="button" class="clue' + (i === P.sel ? ' on' : '') + (done ? ' done' : '') + '" data-clue="' + i + '"><b>' + x.no + '</b> ' + esc(x.clue) + ' <small>(' + x.len + ')</small></button>'; }).join(''); };
    var keys = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map(function (row, ri) { return '<div class="kr">' + row.split('').map(function (ch) { return '<button type="button" data-key="' + ch + '">' + ch + '</button>'; }).join('') + (ri === 2 ? '<button type="button" class="wide" data-key="DEL" aria-label="ลบ">⌫</button>' : '') + '</div>'; }).join('');
    var filled = C.words.filter(function (x, i) { return cwWord(i).indexOf(' ') < 0; }).length;
    return '<section class="card play"><div class="row"><span>เติมแล้ว ' + filled + '/' + C.words.length + ' คำ</span>' + (P.sec ? '<b class="timer">' + left + ' วิ</b>' : '<small class="mut">ถ้าคะแนนเท่ากัน ใครเร็วกว่าชนะ</small>') + '</div>' +
      '<div class="cwg" style="grid-template-columns:repeat(' + C.w + ',' + size + 'px);grid-auto-rows:' + size + 'px;font-size:' + Math.round(size * 0.55) + 'px">' + cells + '</div>' +
      '<div class="cwclue"><b>' + w.no + (w.dir === 'a' ? ' แนวนอน' : ' แนวตั้ง') + '</b> ' + esc(w.clue) + ' · ' + w.len + ' ตัวอักษร</div>' +
      '<div class="kb">' + keys + '</div>' +
      '<button type="button" class="cta" data-act="cwSubmit">ส่งคำตอบ</button>' +
      '<div class="clues">' + list('a', 'แนวนอน') + list('d', 'แนวตั้ง') + '</div></section>';
  }
  function cwTap(k) { var P = PLAY, hits = []; P.cw.words.forEach(function (w, i) { var j = cwCells(i).indexOf(k); if (j >= 0) hits.push([i, j]); });
    if (!hits.length) return; var same = hits.filter(function (h) { return h[0] === P.sel; })[0];
    var pick = same && cwCells(P.sel)[P.pos] === k && hits.length > 1 ? hits.filter(function (h) { return h[0] !== P.sel; })[0] : same || hits[0];
    P.sel = pick[0]; P.pos = pick[1]; render(); }
  function cwKey(ch) { var P = PLAY, cells = cwCells(P.sel);
    if (ch === 'DEL') { if (!P.grid[cells[P.pos]] && P.pos > 0) P.pos--; delete P.grid[cells[P.pos]]; }
    else { P.grid[cells[P.pos]] = ch; if (P.pos < cells.length - 1) P.pos++; else { var nx = P.cw.words.map(function (w, i) { return i; }).filter(function (i) { return cwWord(i).indexOf(' ') >= 0; })[0]; if (nx != null && nx !== P.sel) { P.sel = nx; P.pos = cwWord(nx).indexOf(' '); } } }
    render(); }
  /* ---------------- วาดหน้า ---------------- */
  var NAV = [['home', 'โลก', 'M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z'], ['shop', 'ร้าน', 'M4 7h16l-1 13H5zM9 7a3 3 0 016 0'], ['me', 'ตัวฉัน', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 4-7 8-7s7 2 8 7'], ['house', 'บ้าน', 'M4 20V10l8-6 8 6v10zM10 20v-6h4v6'], ['duel', 'ดวล', 'M5 19l9-9M14 5l5 5-9 9H5v-5zM15 15l4 4'], ['friends', 'เพื่อน', 'M8 11a3 3 0 100-6 3 3 0 000 6zM16 11a3 3 0 100-6 3 3 0 000 6zM2 20c1-4 3-5 6-5s5 1 6 5M14 15c3 0 5 1 6 5']];
  function render() {
    if (!D) return; var v = TAB === 'shop' ? vShop() : TAB === 'me' ? vMe() : TAB === 'house' ? vHouse() : TAB === 'duel' ? vDuel() : TAB === 'friends' ? vFriends() : vHome();
    $('#app').innerHTML = head() + '<main>' + v + '</main><nav class="nav">' + NAV.map(function (n) { return '<button type="button" data-tab="' + n[0] + '" class="' + (TAB === n[0] ? 'on' : '') + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + n[2] + '"/></svg><span>' + n[1] + '</span>' + (n[0] === 'friends' && onlineN() ? '<b class="nbadge">' + onlineN() + '</b>' : '') + '</button>'; }).join('') + '</nav>';
    if (TAB === 'friends' && !SUB.league) W('league').then(function (r) { if (r.ok) { SUB.league = r; if (TAB === 'friends') render(); } });
  }
  function go(t) { TAB = t; PLAY = null; window.scrollTo(0, 0); render(); }

  /* ---------------- การกด ---------------- */
  function busy(p) { if (BUSY) return Promise.resolve(); BUSY = true; document.body.classList.add('busy'); return p.finally(function () { BUSY = false; document.body.classList.remove('busy'); }); }
  function act(r, okMsg) { if (!r || !r.ok) { toast((r && r.msg) || 'ทำไม่สำเร็จ', 'err'); return false; } if (okMsg) toast(okMsg, 'ok'); return true; }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button, a, input[type=checkbox], g[data-slot], g[data-room], g[data-hsel], g[data-wall], g[data-pet], path[data-tile]'); if (!b) return; var ds = b.dataset || {};
    if (ds.pet) { SND.item(ds.pet); var hp = b.querySelector('.hop'); if (hp) { hp.classList.remove('hjump'); void hp.getBBox(); hp.classList.add('hjump'); } return; }
    if (ds.wall) { var wc = ds.wall.split(','); return hWallTap(+wc[0], +wc[1]); }
    if (ds.room) { SUB.room = ds.room; SUB.hsel = SUB.hpick = null; if (SUB.hedit && SUB.hedit.room !== ds.room) SUB.hedit = null; return render(); }
    if (ds.tile) { var tc = ds.tile.split(','); return hTile(+tc[0], +tc[1]); }
    if (ds.hsel) { if (SUB.hedit && SUB.hedit.room === SUB.room) { SUB.hsel = SUB.hsel === ds.hsel ? null : ds.hsel; SUB.hpick = null; return render(); }
      var hit = ((SUB.visit ? SUB.visit.house : D.house).rooms[SUB.room] || { items: [] }).items.filter(function (x) { return x.id === ds.hsel; })[0]; if (hit) hUse(hit); return; }
    if (ds.hpick) { SUB.hpick = SUB.hpick === ds.hpick ? null : ds.hpick; SUB.hsel = null; return render(); }
    if (ds.tab) return go(ds.tab);
    if (ds.go) { if (ds.go === 'shop') SUB.shop = SUB.shop || 'wear'; return go(ds.go); }
    if (ds.shop) { SUB.shop = ds.shop; return render(); }
    if (ds.hcat) { SUB.hcat = ds.hcat; return render(); }
    if (ds.me) { SUB.me = ds.me; return render(); }
    if (ds.skin) return busy(W('equip', { skin: ds.skin }).then(function (r) { if (act(r)) { D.me.look.skin = r.skin; render(); } }));
    if (ds.game) { var g = D.games[ds.game]; if (g.soon) return toast('เกมนี้กำลังจะเปิดเร็วๆ นี้'); if (D.me.lv < g.lv && !D.test) return toast('ต้องเลเวล ' + g.lv + ' ขึ้นไป'); SUB.new = { game: ds.game, lang: (g.langs && g.langs.indexOf('en') < 0 ? g.langs[0] : 'en'), max: g.maxP ? 8 : 2, mlv: 2, invite: SUB.inviteOne ? [SUB.inviteOne] : [] }; SUB.inviteOne = null; return render(); }
    if (ds.lang && SUB.new) { SUB.new.lang = ds.lang; return render(); }
    if (ds.mlv && SUB.new) { SUB.new.mlv = +ds.mlv; return render(); }
    if (ds.max && SUB.new) { SUB.new.max = +ds.max; return render(); }
    if (ds.inv && SUB.new) { var I = SUB.new.invite, k = I.indexOf(ds.inv); if (k >= 0) I.splice(k, 1); else I.push(ds.inv); return render(); }
    if (ds.ans != null && PLAY) return answer(+ds.ans);
    if (ds.nn != null && PLAY && PLAY.num) return nTapNum(+ds.nn);
    if (ds.nop && PLAY && PLAY.num) { if (PLAY.sel == null) { PLAY.msg = 'เลือกเลขตัวแรกก่อน'; return render(); } PLAY.op = PLAY.op === ds.nop ? null : ds.nop; PLAY.msg = ''; return render(); }
    if (ds.nun && PLAY && PLAY.num) return nTapUn(ds.nun);
    if (ds.cell && PLAY && PLAY.cw) return cwTap(ds.cell);
    if (ds.key && PLAY && PLAY.cw) return cwKey(ds.key);
    if (ds.clue != null && PLAY && PLAY.cw) { PLAY.sel = +ds.clue; var ww = cwWord(PLAY.sel); PLAY.pos = Math.max(0, ww.indexOf(' ')); return render(); }
    if (ds.slot != null && SUB.edit) { var i = +ds.slot; if (SUB.edit.slots[i]) { SUB.edit.slots[i] = ''; SUB.pick = null; } else SUB.pick = i; return render(); }
    var a = ds.act; if (!a) return;
    switch (a) {
      case 'item': { var id = ds.id, it = D.items[id]; if (D.owned[id] && it.slot !== 'use') { if (it.slot === 'theme' || it.slot === 'furni') { TAB = 'house'; SUB.room = (SUB.room && SUB.room !== 'ext') ? SUB.room : 'living'; var R0 = D.house.rooms[SUB.room]; SUB.hedit = { room: SUB.room, theme: it.slot === 'theme' ? id : R0.theme, items: JSON.parse(JSON.stringify(R0.items || [])) }; SUB.hsel = null; SUB.hpick = it.slot === 'furni' && !R0.items.some(function (x) { return x.id === id; }) ? id : null; return render(); } SUB.me = it.slot; return go('me'); }
        if (it.slot === 'use' && D.owned[id]) { if (!confirm('ใช้ ' + it.n + ' ตอนนี้เลยไหม')) return; return busy(W('use', { id: id }).then(function (r) { if (act(r, 'ใช้ยาแล้ว')) refresh(); })); }
        if (reqTxt(it)) return toast(reqTxt(it) + ' · เรียนสม่ำเสมอแล้วกลับมานะ');
        if (!D.test && D.bal < it.p) return toast('ขาดอีก ' + fmt(it.p - D.bal) + ' XP · ไปเรียนต่อแล้วกลับมาซื้อ');
        if (!confirm(D.test ? 'รับ ' + it.n + ' (โหมดทดสอบ ไม่หัก XP) ?' : 'ซื้อ ' + it.n + ' ' + fmt(it.p) + ' XP ?')) return;
        return busy(W('buy', { id: id }).then(function (r) { if (act(r)) { SND.play('buy'); burst(r.msg); D.bal = r.bal; D.owned = r.owned; refresh(); } })); }
      case 'wear': { var e = {}; e[SUB.me || 'outfit'] = ds.id || ''; return busy(W('equip', { equip: e }).then(function (r) { if (act(r)) { D.equip = r.equip; D.me.look.equip = r.equip; D.perk = r.perk; render(); } })); }
      case 'gacha': return busy(W('gacha').then(function (r) { if (act(r)) { SND.play('star'); burst(r.item ? 'ได้ ' + r.n : '+' + r.xp + ' XP'); refresh(); } }));
      case 'still': { var on = b.checked; document.documentElement.classList.toggle('still', on); try { localStorage.setItem('aw_still', on ? '1' : '0'); } catch (x) {} return; }
      case 'hEdit': { var RR = D.house.rooms[SUB.room]; SUB.hedit = { room: SUB.room, theme: RR.theme, items: JSON.parse(JSON.stringify(RR.items || [])) }; SUB.hsel = SUB.hpick = null; return render(); }
      case 'hCancel': SUB.hedit = null; SUB.hsel = SUB.hpick = SUB.hprev = null; return render();
      case 'hStyle': SUB.hstyle = ds.v; return render();
      case 'snd': SND.toggle(); toast(SND.on() ? 'เปิดเสียงในบ้านแล้ว' : 'ปิดเสียงในบ้านแล้ว'); return render();
      case 'hAuto': { var EE = SUB.hedit; if (!EE) return; SUB.hprev = JSON.parse(JSON.stringify({ items: EE.items, theme: EE.theme })); SUB.hseed = ds.v === 're' ? ((SUB.hseed || 1) * 7 + 13) % 99991 : 0;
        var lay = autoDecor(EE.room, SUB.hstyle || 'balance', SUB.hseed); if (!lay.length) { SUB.hprev = null; return toast('ยังไม่มีของที่วางในห้องนี้ได้ ไปช้อปของแต่งบ้านก่อนนะ'); }
        EE.items = lay; if (!OUTDOOR[EE.room] && (!EE.theme || EE.theme === 't_basic')) { var tb = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === 'theme'; }).sort(function (a, b) { return (RV[D.items[b].r] || 0) - (RV[D.items[a].r] || 0); })[0]; if (tb) EE.theme = tb; }
        SUB.hsel = SUB.hpick = null; SND.play('auto'); render(); return toast('จัดห้องให้แล้ว ' + lay.length + ' ชิ้น · ' + roomInfo(EE).stars + ' ดาว — ชอบแล้วกดบันทึกห้อง'); }
      case 'hUndo': if (SUB.hprev && SUB.hedit) { SUB.hedit.items = SUB.hprev.items; SUB.hedit.theme = SUB.hprev.theme; SUB.hprev = null; } return render();
      case 'hq': return busy(W('hquest', { id: ds.id }).then(function (r) { if (act(r, r.msg)) { SND.play('quest'); D.owned = r.owned || D.owned; if (r.bal != null) D.bal = r.bal; D.hq = r.hq; render(); } }));
      case 'hUnpick': SUB.hpick = null; return render();
      case 'hRot': SUB.hedit.items.forEach(function (x) { if (x.id === SUB.hsel) x.rot = x.rot ? 0 : 1; }); return render();
      case 'hStore': SND.play('remove'); SUB.hedit.items = SUB.hedit.items.filter(function (x) { return x.id !== SUB.hsel; }); SUB.hsel = null; return render();
      case 'hTheme': SUB.hedit.theme = ds.id; return render();
      case 'hSave': return busy(W('house', { house: SUB.hedit }).then(function (r) { if (act(r, 'บันทึกห้องแล้ว')) { SND.play('star'); D.house = r.house; D.me.beauty = r.beauty; D.perk = r.perk || D.perk; if (r.hq) D.hq = r.hq; SUB.hedit = null; SUB.hprev = null; SUB.hsel = SUB.hpick = null; render(); } }));
      case 'houseUp': { var nx = D.houseDefs[(D.house.lvl || 1)]; if (!nx) return; if (!D.test && D.me.lv < nx.lv) return toast('ต้องเลเวล ' + nx.lv + ' ก่อน เรียนต่ออีกนิดนะ'); if (!D.test && D.bal < nx.p) return toast('ขาดอีก ' + fmt(nx.p - D.bal) + ' XP');
        if (!confirm(D.test ? 'อัปเกรดเป็น ' + nx.n + ' (โหมดทดสอบ)?' : 'อัปเกรดเป็น ' + nx.n + ' ' + fmt(nx.p) + ' XP ?')) return;
        return busy(W('houseUp').then(function (r) { if (act(r)) { SND.play('lvl'); D.house = r.house; D.bal = r.bal; burst(r.msg); render(); } })); }
      case 'cancelEdit': SUB.edit = null; SUB.pick = null; return render();
      case 'place': if (SUB.pick != null) { SUB.edit.slots[SUB.pick] = ds.id; SUB.pick = null; } return render();
      case 'theme': SUB.edit.theme = ds.id; return render();
      case 'saveHouse': return busy(W('house', { house: SUB.edit }).then(function (r) { if (act(r, 'บันทึกบ้านแล้ว')) { SUB.edit = null; refresh(); } }));
      case 'visit': return busy(W('visit', { who: ds.u }).then(function (r) { if (act(r)) { SUB.visit = r; go('house'); } }));
      case 'unvisit': SUB.visit = null; return render();
      case 'stamp': return busy(W('stamp', { who: SUB.visit.who.u, i: +ds.i }).then(function (r) { if (act(r, 'ประทับตราแล้ว')) { SUB.visit.stampedToday = true; SUB.visit.stamps = r.stamps; render(); } }));
      case 'copy': try { navigator.clipboard.writeText(D.code); toast('คัดลอกแล้ว', 'ok'); } catch (x) { toast(D.code); } return;
      case 'addFriend': return busy(W('friendAdd', { code: $('#fcode').value }).then(function (r) { if (act(r, 'เพิ่มเพื่อนแล้ว')) refresh(); }));
      case 'challenge': SUB.inviteOne = ds.u; SUB.new = null; toast('เลือกเกมที่จะท้าดวล'); return go('duel');
      case 'fun': SUB.new.fun = b.checked; return render();
      case 'create': { var n = SUB.new; return busy(W('duelNew', { game: n.game, lang: n.lang, max: n.max, mlv: n.mlv, invite: n.invite, fun: !!n.fun }).then(function (r) { if (act(r)) { SUB.new = null; toast('สร้างห้องแล้ว รหัส ' + r.duel.code, 'ok'); D.bal = r.bal; startPlay(r.duel.id); } })); }
      case 'joinCode': return join($('#jcode').value);
      case 'join': return join(ds.code);
      case 'play': return startPlay(ds.id);
      case 'close': return busy(W('duelClose', { id: ds.id }).then(function (r) { if (act(r, 'ปิดรับคนแล้ว')) refresh(); }));
      case 'cancel': return busy(W('duelCancel', { id: ds.id }).then(function (r) { if (act(r, 'ยกเลิกแล้ว คืนค่าเข้า')) refresh(); }));
      case 'speak': return speak();
      case 'nReset': nStart(PLAY.i); return render();
      case 'nUndo': return nUndo();
      case 'nSend': if (PLAY.pool.length === 1) return nNext({ steps: PLAY.steps.slice() }); return;
      case 'nSkip': if (!confirm('ข้ามข้อนี้? จะถูกบวกเวลา 30 วินาที')) return; return nNext({ skip: 1 });
      case 'nPick': return nNext(nBestAns());
      case 'cwSubmit': { var empty = PLAY.cw.words.filter(function (w, i) { return cwWord(i).indexOf(' ') >= 0; }).length; if (empty && !confirm('ยังเติมไม่ครบ ' + empty + ' คำ ส่งเลยไหม')) return; return submit(); }
      case 'donePlay': PLAY = null; return refresh();
      case 'newTeam': return busy(W('teamNew', { name: $('#tname').value }).then(function (r) { if (act(r, 'สร้างทีมแล้ว')) { SUB.league = null; render(); } }));
      case 'joinTeam': return busy(W('teamJoin', { code: $('#tcode').value }).then(function (r) { if (act(r, 'เข้าทีมแล้ว')) { SUB.league = null; render(); } }));
      case 'leaveTeam': if (!confirm('ออกจากทีมใช่ไหม')) return; return busy(W('teamLeave').then(function (r) { if (act(r)) { SUB.league = null; render(); } }));
    }
  });
  function join(code) { code = String(code || '').trim().toUpperCase(); if (code.length < 4) return toast('ใส่รหัสห้อง 4 ตัว'); return busy(W('duelJoin', { code: code }).then(function (r) { if (act(r)) { D.bal = r.bal != null ? r.bal : D.bal; startPlay(r.duel.id); } })); }
  function startPlay(id) { return busy(W('duelPlay', { id: id }).then(function (r) { if (!act(r)) return refresh(); PLAY = { id: id, game: r.game, lang: r.lang, qs: r.qs, sec: r.sec, i: 0, ans: [], t0: Date.now(), cw: r.cw || null, grid: {}, sel: 0, pos: 0, num: !!(r.qs[0] && r.qs[0].d), lvl: r.lvl || 2 }; TAB = 'duel'; if (PLAY.num) { nStart(0); render(); return nTick(); } render(); if (needSpeak()) setTimeout(speak, 400); tick(); })); }
  function tick() { if (!PLAY || !PLAY.sec || PLAY.result) return; var left = PLAY.sec - Math.floor((Date.now() - PLAY.t0) / 1000); var t = $('.timer'); if (t) t.textContent = Math.max(0, left) + ' วิ'; if (left <= 0) return submit(); setTimeout(tick, 500); }
  function needSpeak() { return PLAY && !PLAY.cw && (PLAY.game === 'listen' || (PLAY.qs[PLAY.i] && PLAY.qs[PLAY.i].m === 'l')); }
  function speak() { if (!PLAY) return; var q = PLAY.qs[PLAY.i]; try { var ss = speechSynthesis; ss.cancel(); var u = new SpeechSynthesisUtterance(q.w); var L = LANGS.filter(function (l) { return l[0] === PLAY.lang; })[0]; u.lang = L ? L[2] : 'en-US'; u.rate = 0.85; ss.speak(u); } catch (e) { toast('เครื่องนี้เล่นเสียงไม่ได้'); } }
  function answer(i) {
    var P = PLAY; if (!P || P.result) return; P.ans[P.i] = i;
    var btn = document.querySelectorAll('.opts button')[i]; if (btn) btn.classList.add('pick');
    setTimeout(function () { if (P.i < P.qs.length - 1) { P.i++; render(); if (needSpeak()) speak(); } else submit(); }, reduce ? 0 : 160);
  }
  function submit() { var P = PLAY; if (!P || P.sending) return; P.sending = true; busy(W('duelSubmit', { id: P.id, ans: P.cw ? P.cw.words.map(function (w, i) { return cwWord(i); }) : P.ans, ms: Date.now() - P.t0 }).then(function (r) { if (!act(r)) { PLAY = null; return refresh(); } P.result = r; var rr = r.duel.result, mr = rr && rr.ranks ? rr.ranks.filter(function (x) { return x.u === D.me.u; })[0] : null;
      if (r.duel.status === 'done' && mr && mr.amt) burst('อันดับ ' + mr.place + ' +' + mr.amt + ' XP'); else if (r.duel.status === 'done' && rr && rr.winners && rr.winners.indexOf(D.me.u) >= 0 && !rr.draw) burst('ชนะ! +' + rr.prize + ' XP'); render(); })); }

  /* ---------------- เริ่ม ---------------- */
  if (!S || !S.token) { location.href = A.loginUrl('/apps/world.html'); return; }
  var q = new URLSearchParams(location.search); if (q.get('tab')) TAB = q.get('tab');
  refresh().catch(function (e) { if (String(e && e.message) !== 'auth') $('#app').innerHTML = '<p class="center mut" style="padding:40px">เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง</p>'; });
})();
