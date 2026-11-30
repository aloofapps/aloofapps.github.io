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
  function furni(id) {
    switch (id) {
      case 'f_bed': return '<path d="M-34 6l34-17 34 17-34 17z" fill="#EEEDFE"/><path d="M-34 6v10l34 17v-10zM34 6v10l-34 17v-10z" fill="#7F77DD"/><path d="M-26 2l14-7 10 5-14 7z" fill="#fff"/>';
      case 'f_desk': return '<path d="M-26 0l26-13 26 13-26 13z" fill="#B9895E"/><path d="M-24 2v18M24 2v18M0 14v18" stroke="#7A5C46" stroke-width="3"/><rect x="-6" y="-12" width="12" height="8" fill="#4EA8F2"/>';
      case 'f_plant': return '<path d="M-10 6h20l-3 16h-14z" fill="#BA7517"/><path d="M0 6c-14-10-12-26 0-30 12 4 14 20 0 30zM0 4c-18-2-22-14-16-20 10 2 14 10 16 20zM0 4c18-2 22-14 16-20-10 2-14 10-16 20z" fill="#3E7D6B"/>';
      case 'f_rug': return '<ellipse cx="0" cy="8" rx="38" ry="16" fill="#D85A30"/><ellipse cx="0" cy="8" rx="26" ry="10" fill="#F2C14E" opacity=".8"/>';
      case 'f_hammock': return '<path d="M-36-30v40M36-30v40" stroke="#7A5C46" stroke-width="4"/><path d="M-36-20q36 36 72 0" stroke="#F2736B" stroke-width="8" fill="none"/>';
      case 'f_aquarium': return '<path d="M-30-24h60v34h-60z" fill="#4EA8F2" opacity=".55"/><path d="M-30-24h60v34h-60z" fill="none" stroke="#8CC8F7" stroke-width="2"/><path d="M-32 10h64v8h-64z" fill="#14263F"/><circle class="tw" cx="-10" cy="-8" r="3" fill="#F2736B"/><circle class="tw" cx="10" cy="-14" r="2.5" fill="#F2C14E"/><path d="M-20 10c2-8 6-8 4-16" stroke="#3E7D6B" stroke-width="3" fill="none"/>';
      case 'f_moonlamp': return '<path d="M0 20v-46M-8 20h16" stroke="#C9C6DD" stroke-width="3"/><path d="M-12-34a14 14 0 1 0 24 0a10 10 0 1 1-24 0z" fill="#F2C14E"/><circle class="glow" cx="0" cy="-30" r="22" fill="#F2C14E" opacity=".25"/>';
      case 'f_observatory': return '<path d="M-24 18v-22h48v22z" fill="#3C3489"/><path d="M-24-4a24 24 0 0 1 48 0z" fill="#7F77DD"/><path d="M4-18l22-14" stroke="#EEEDFE" stroke-width="5"/><circle class="tw" cx="30" cy="-40" r="2.5" fill="#F7D98A"/>';
      case 'f_magicshelf': return '<path d="M-28 22v-60h56v60z" fill="#5A3A22"/><path d="M-28-18h56M-28 2h56" stroke="#3D2616" stroke-width="3"/><path d="M-22-36h6v16h-6zM-14-34h6v14h-6zM-4-37h6v17h-6zM6-35h6v15h-6zM16-36h6v16h-6z" fill="#B074F5"/><path d="M-22-16h6v16h-6zM-12-14h6v14h-6zM0-15h6v15h-6zM12-16h6v16h-6z" fill="#F2C14E"/><circle class="glow" cx="0" cy="-10" r="34" fill="#F2C14E" opacity=".18"/>';
      case 'f_lanterns': return '<path d="M-36-40q36 14 72 0" stroke="#7A5C46" stroke-width="2" fill="none"/>' + [[-24, -30, '#F2736B'], [0, -24, '#F2C14E'], [24, -30, '#FF7AB6']].map(function (l, i) { return '<g class="sway" style="animation-delay:' + (i * .4) + 's"><ellipse cx="' + l[0] + '" cy="' + (l[1] + 12) + '" rx="8" ry="11" fill="' + l[2] + '"/><circle class="glow" cx="' + l[0] + '" cy="' + (l[1] + 12) + '" r="14" fill="' + l[2] + '" opacity=".25"/></g>'; }).join('');
      case 'f_lighttree': return '<path d="M-4 22v-30h8v30z" fill="#5A3A22"/><circle cx="0" cy="-18" r="26" fill="#0F6E56"/><circle class="glow" cx="0" cy="-18" r="34" fill="#5DCAA5" opacity=".2"/>' + [[-12, -26], [10, -30], [14, -10], [-14, -8], [0, -40]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * .3) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#C8FFEA"/>'; }).join('');
      case 'f_waterfall': return '<path d="M-26 20v-58h52v58z" fill="#5F5E5A"/><path d="M-14-38h28v56h-28z" fill="#5FD4F5" opacity=".75"/><path class="flow" d="M-8-36v52M0-38v54M8-36v52" stroke="#E6F1FB" stroke-width="2.5" stroke-dasharray="6 6"/><ellipse cx="0" cy="22" rx="30" ry="6" fill="#9FE1CB" opacity=".7"/>';
      case 'f_milkyway': return '<ellipse cx="0" cy="-10" rx="40" ry="26" fill="#1B1640"/><path class="shine" d="M-36 0q36-30 72-12" stroke="#AFA9EC" stroke-width="9" fill="none" opacity=".4"/>' + [[-22, -20], [6, -26], [24, -8], [-8, 2], [16, -30]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * .35) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="' + (i % 2 ? '#F7D98A' : '#fff') + '"/>'; }).join('');
      case 'f_throne': return '<circle class="glow" cx="0" cy="-16" r="40" fill="#FF7AB6" opacity=".18"/><path d="M-22 22v-54q22-20 44 0v54z" fill="#3C3489"/><path d="M-22-32q22-20 44 0" stroke="#F2C14E" stroke-width="4" fill="none"/><path d="M-26 22v-18h52v18z" fill="#F2C14E"/><path class="tw" d="M0-48l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#FFF3C4"/><circle cx="-12" cy="-10" r="3" fill="#5FD4F5"/><circle cx="12" cy="-10" r="3" fill="#FF7AB6"/>';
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
      '<div class="items">' + ids.map(function (id) { return itemCard(id); }).join('') + '</div>' +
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
  /* ---------------- บ้านหลายห้อง: หน้าบ้าน + ห้องแบบเดินได้ ---------------- */
  var HG = 6, TW = 27, TH = 13.5, OX = 185, OY = 150, WALK = { c: 2, r: 3 };
  var OUTDOOR = { garden: ['#3E8E5E', '#367F53', 'grass'], beach: ['#E8CF9A', '#DDBF86', 'sand'] };
  function tileXY(c, r) { return [OX + (c - r) * TW, OY + (c + r + 1) * TH]; }
  function dayPart() { var h = new Date().getHours(); return h >= 6 && h < 17 ? 'day' : h >= 17 && h < 19 ? 'dusk' : 'night'; }
  function skyFill(p) { return p === 'day' ? '#8CC8F7' : p === 'dusk' ? '#F2A65A' : '#1B1650'; }
  function stars(n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="tw" style="animation-delay:' + (i * .37 % 2).toFixed(2) + 's" cx="' + ((i * 97) % 360 + 5) + '" cy="' + ((i * 53) % 90 + 8) + '" r="' + (i % 3 ? 1.5 : 2.2) + '" fill="#fff"/>'; return s; }
  function walker(look, c, r, cls) { var p = tileXY(c, r);
    return '<g class="' + cls + '" style="transform:translate(' + p[0] + 'px,' + p[1] + 'px)"><ellipse cx="0" cy="2" rx="13" ry="4" fill="#000" opacity=".3"/>' +
      '<svg x="-26" y="-64" width="52" height="68" overflow="visible">' + avatarSVG(look, { w: 52, h: 68, nopet: true, noaura: true }).replace(/^<svg /, '<svg x="0" y="0" ') + '</svg></g>'; }
  function petWalker(id, c, r) { if (!id) return ''; var p = tileXY(c, r); return '<g class="hpet" style="transform:translate(' + (p[0] + 22) + 'px,' + (p[1] + 4) + 'px)"><g transform="scale(.55)">' + pet(id, 0, -20, 1) + '</g></g>'; }
  function roomScene(home, key, o) {
    o = o || {}; var R = (home.rooms || {})[key] || { theme: 't_basic', items: [] }, out = OUTDOOR[key], t = THEME[R.theme] || THEME.t_basic, part = dayPart(), svg = '';
    if (out) {
      svg += '<rect width="370" height="330" fill="' + skyFill(part) + '"/>' + (part === 'night' ? stars(18) : '<circle cx="320" cy="44" r="18" fill="' + (part === 'day' ? '#FFF3C4' : '#FFD08A') + '"/>');
      if (key === 'beach') svg += '<path d="M0 120h370v40H0z" fill="#2A8FB8"/><g class="wave"><path d="M0 150q30-8 60 0t60 0t60 0t60 0t60 0t60 0v12H0z" fill="#5FD4F5"/></g><rect y="160" width="370" height="170" fill="#F0DCAE"/>';
      else svg += '<rect y="150" width="370" height="180" fill="#4C9A68"/><path d="M0 150q90-40 185-10t185 0v20H0z" fill="#2F6B4F"/><circle cx="40" cy="132" r="18" fill="#1D9E75"/><circle cx="330" cy="128" r="22" fill="#1D9E75"/>';
    } else {
      svg += '<rect width="370" height="330" fill="#141033"/><path d="M185 150L23 231V121L185 40Z" fill="' + t[0] + '"/><path d="M185 150L347 231V121L185 40Z" fill="' + t[1] + '"/>' +
        '<path d="M236 106l70 35v52l-70-35z" fill="' + skyFill(part) + '"/>' + (part === 'night' ? '<circle class="tw" cx="262" cy="128" r="2" fill="#fff"/><circle class="tw" cx="286" cy="142" r="1.6" fill="#fff" style="animation-delay:.8s"/>' : '') +
        '<path d="M236 106l70 35v52l-70-35z" fill="none" stroke="#F2C14E" stroke-width="3"/><path d="M271 124v52M236 132l70 35" stroke="#F2C14E" stroke-width="1.5"/>' +
        '<path d="M70 168l40-20v34l-40 20z" fill="#00000022"/><path d="M74 170l32-16v26l-32 16z" fill="#F7D98A" opacity=".55"/>';
    }
    var fc = out ? out : [t[2], shade(t[2], -12)], tiles = '';
    for (var r = 0; r < HG; r++) for (var c = 0; c < HG; c++) { var p = tileXY(c, r);
      tiles += '<path class="ht" data-tile="' + c + ',' + r + '" d="M' + p[0] + ' ' + (p[1] - TH) + 'L' + (p[0] + TW) + ' ' + p[1] + 'L' + p[0] + ' ' + (p[1] + TH) + 'L' + (p[0] - TW) + ' ' + p[1] + 'z" fill="' + ((c + r) % 2 ? fc[0] : fc[1]) + '" stroke="#000" stroke-opacity="' + (o.edit ? '.35' : '.12') + '"/>'; }
    svg += tiles;
    if (out && key === 'garden') svg += '<path d="M23 231L185 150L347 231" stroke="#F4E4C9" stroke-width="3" fill="none" stroke-dasharray="2 6"/>';
    var items = (R.items || []).slice().sort(function (a, b) { return (a.c + a.r) - (b.c + b.r); });
    svg += items.map(function (x) { var p = tileXY(x.c, x.r), sel = o.sel === x.id;
      return '<g data-hsel="' + x.id + '" style="cursor:' + (o.edit ? 'pointer' : 'default') + '" transform="translate(' + p[0] + ' ' + (p[1] - 2) + ') scale(' + (x.rot ? -0.8 : 0.8) + ' 0.8)">' + (sel ? '<ellipse rx="34" ry="17" fill="#F2C14E" opacity=".45"/>' : '') + furni(x.id) + '</g>'; }).join('');
    if (!o.edit && o.look) svg += petWalker(o.pet, WALK.c, WALK.r) + walker(o.look, WALK.c, WALK.r, 'hwalk');
    if (part === 'night' && !out) svg += '<rect width="370" height="330" fill="#0B0830" opacity=".28" pointer-events="none"/>';
    return '<svg class="hroom" viewBox="0 0 370 330" width="100%" role="img" aria-label="' + esc(D.roomNames[key] || '') + '">' + svg + '</svg>';
  }
  function shade(hex, d) { var n = parseInt(hex.slice(1), 16), f = function (v) { return Math.max(0, Math.min(255, v + d)); };
    return '#' + ((1 << 24) + (f(n >> 16) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1); }
  function exterior(home, o) {
    var lv = home.lvl || 1, part = dayPart(), lit = part !== 'day' ? '#F7D98A' : '#BFE3F7', s = '<rect width="370" height="300" fill="' + skyFill(part) + '"/>' + (part === 'night' ? stars(22) + '<circle cx="318" cy="40" r="15" fill="#F7E7A8"/>' : '<circle cx="318" cy="40" r="18" fill="' + (part === 'day' ? '#FFF3C4' : '#FFD08A') + '"/>');
    if (lv >= 4) s += '<path d="M0 214h370v30H0z" fill="#2A8FB8"/><g class="wave"><path d="M0 236q30-6 60 0t60 0t60 0t60 0t60 0t60 0v8H0z" fill="#5FD4F5"/></g><path d="M0 244h370v56H0z" fill="#E8CF9A"/>';
    else s += '<path d="M0 238h370v62H0z" fill="#2F6B4F"/>';
    var win = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + lit + '"/><path d="M' + (x + w / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + (y + h / 2) + 'h' + w + '" stroke="#8C6512" stroke-width="2.5"/>'; };
    var door = function (x, y) { return '<g data-room="living" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="38" height="58" rx="4" fill="#7A4A2A"/><circle cx="' + (x + 30) + '" cy="' + (y + 32) + '" r="3" fill="#F2C14E"/>' +
      '<rect x="' + (x - 14) + '" y="' + (y - 14) + '" width="66" height="12" rx="6" fill="#F2C14E"/><text x="' + (x + 19) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="#2A1F05">แตะเพื่อเข้าบ้าน</text></g>'; };
    if (lv === 1) s += '<path d="M110 150L185 96L260 150z" fill="#B8241F"/><rect x="122" y="148" width="126" height="92" fill="#F4E4C9"/>' + win(136, 170, 34, 30) + door(194, 182);
    else if (lv === 2) s += '<path d="M64 136L185 66L306 136z" fill="#B8241F"/><rect x="80" y="134" width="210" height="106" fill="#F4E4C9"/><rect x="236" y="80" width="16" height="34" fill="#7A5C46"/>' + win(96, 156, 44, 38) + win(230, 156, 44, 38) + door(166, 182) + '<circle cx="54" cy="226" r="20" fill="#1D9E75"/><circle cx="320" cy="224" r="16" fill="#1D9E75"/><circle cx="48" cy="218" r="3" fill="#FF7AB6"/>';
    else if (lv === 3) s += '<path d="M70 92L185 36L300 92z" fill="#534AB7"/><rect x="84" y="90" width="202" height="150" fill="#F4E4C9"/><path d="M84 160h202" stroke="#C9A77E" stroke-width="4"/>' + win(100, 104, 40, 36) + win(230, 104, 40, 36) + '<rect x="160" y="108" width="50" height="40" rx="3" fill="#B8241F" opacity=".25"/>' + win(100, 176, 40, 36) + win(230, 176, 40, 36) + door(166, 182) + '<path d="M84 160h-14v-6h230v6h-14" fill="#7A5C46"/>';
    else s += '<path d="M40 104L185 40L330 104z" fill="#F2C14E"/><rect x="56" y="102" width="258" height="136" fill="#FFF7E8"/><rect x="40" y="96" width="22" height="142" fill="#E8DCC4"/><rect x="308" y="96" width="22" height="142" fill="#E8DCC4"/>' +
      [76, 124, 222, 270].map(function (x) { return win(x, 114, 32, 34) + win(x, 172, 32, 34); }).join('') + '<path class="shine" d="M150 60h70" stroke="#FFF3C4" stroke-width="3"/>' + door(166, 180) + '<path d="M26 238q10-50 24-60M344 238q-10-50-24-60" stroke="#5A3A22" stroke-width="5" fill="none"/><path d="M50 178q-20-6-30 6M50 178q-10-14-26-12M320 178q20-6 30 6M320 178q10-14 26-12" stroke="#3E7D6B" stroke-width="5" fill="none"/>';
    if (o && o.look) s += '<svg x="40" y="200" width="56" height="72" overflow="visible">' + avatarSVG(o.look, { w: 56, h: 72, nopet: true, noaura: true }).replace(/^<svg /, '<svg x="0" y="0" ') + '</svg>';
    return '<svg class="hroom" viewBox="0 0 370 300" width="100%" role="img" aria-label="หน้าบ้าน">' + s + '</svg>';
  }
  function houseView(home, opt) {
    var defs = D.houseDefs, lvl = home.lvl || 1, rooms = defs[lvl - 1].rooms, nx = defs[lvl], cur = SUB.room || 'ext', E = SUB.hedit;
    if (cur !== 'ext' && rooms.indexOf(cur) < 0) cur = 'ext';
    var tabs = '<div class="tabs hrt"><button type="button" data-room="ext" class="' + (cur === 'ext' ? 'on' : '') + '">หน้าบ้าน</button>' + rooms.map(function (k) { return '<button type="button" data-room="' + k + '" class="' + (cur === k ? 'on' : '') + '">' + esc(D.roomNames[k]) + '</button>'; }).join('') +
      (nx && !opt.visit ? nx.rooms.filter(function (k) { return rooms.indexOf(k) < 0; }).map(function (k) { return '<button type="button" class="lockd" data-room="ext">🔒 ' + esc(D.roomNames[k]) + '</button>'; }).join('') : '') + '</div>';
    var look = opt.look, scene, below = '';
    if (cur === 'ext') {
      scene = exterior(home, { look: look });
      below = '<p class="mut center">' + esc(defs[lvl - 1].n) + ' · ท้องฟ้าเปลี่ยนตามเวลาจริง · แตะประตูเพื่อเข้าบ้าน</p>';
      if (nx && !opt.visit) { var need = !D.test && D.me.lv < nx.lv, poor = !D.test && D.bal < nx.p;
        below += '<section class="card up-card"><b>อัปเกรดเป็น ' + esc(nx.n) + '</b><small>ได้เพิ่ม: ' + nx.rooms.filter(function (k) { return rooms.indexOf(k) < 0; }).map(function (k) { return D.roomNames[k]; }).join(' · ') + '</small>' +
          '<small>ราคา ' + fmt(nx.p) + ' XP · ต้องเลเวล ' + nx.lv + (need ? ' (ตอนนี้ ' + D.me.lv + ')' : '') + '</small>' +
          '<button type="button" class="cta' + (need || poor ? ' ghost' : '') + '" data-act="houseUp">' + (D.test ? 'อัปเกรด (โหมดทดสอบ)' : need ? 'ต้องเลเวล ' + nx.lv + ' ก่อน' : poor ? 'ขาดอีก ' + fmt(nx.p - D.bal) + ' XP' : 'อัปเกรดบ้าน ' + fmt(nx.p) + ' XP') + '</button></section>'; }
    } else {
      var R = E && E.room === cur ? E : home.rooms[cur];
      scene = roomScene({ rooms: (function () { var o = {}; o[cur] = R; return o; })() }, cur, { edit: !!(E && E.room === cur), sel: SUB.hsel, look: look, pet: look && look.equip && look.equip.pet });
      if (E && E.room === cur) {
        var inRoom = {}; E.items.forEach(function (x) { inRoom[x.id] = 1; });
        var elsewhere = {}; Object.keys(home.rooms).forEach(function (k) { if (k !== cur) (home.rooms[k].items || []).forEach(function (x) { elsewhere[x.id] = D.roomNames[k]; }); });
        var furn = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === 'furni' && !inRoom[id]; });
        var themes = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === 'theme'; });
        var selBar = SUB.hsel ? '<div class="hbar"><b>' + esc(D.items[SUB.hsel].n) + '</b><span class="mut">แตะช่องพื้นเพื่อย้าย</span><button type="button" class="mini" data-act="hRot">หมุน</button><button type="button" class="mini" data-act="hStore">เก็บ</button></div>'
          : SUB.hpick ? '<div class="hbar"><b>' + esc(D.items[SUB.hpick].n) + '</b><span class="mut">แตะช่องพื้นว่างเพื่อวาง</span><button type="button" class="mini" data-act="hUnpick">ยกเลิก</button></div>'
          : '<p class="mut center">แตะของในห้องเพื่อย้าย หมุน หรือเก็บ · เลือกของด้านล่างแล้วแตะพื้นเพื่อวาง (ห้องละไม่เกิน 14 ชิ้น)</p>';
        below = selBar + '<h3>ของที่มี</h3><div class="htray">' + (furn.map(function (id) { return '<button type="button" class="ic' + (SUB.hpick === id ? ' on' : '') + '" data-hpick="' + id + '"><span class="th">' + thumb(id) + '</span><b>' + esc(D.items[id].n) + '</b>' + (elsewhere[id] ? '<small class="mut">อยู่ใน' + esc(elsewhere[id]) + '</small>' : '') + '</button>'; }).join('') || '<p class="mut">ไม่มีของเหลือ ไปช้อปที่บ้านช่างไม้เมฆ</p>') + '</div>' +
          (OUTDOOR[cur] ? '' : '<h3>ธีมห้อง</h3><div class="items">' + themes.map(function (id) { return itemCard(id, 'hTheme').replace('class="ic', 'class="ic' + (E.theme === id ? ' on' : '')); }).join('') + '</div>') +
          '<div class="grid2"><button type="button" class="cta ghost" data-act="hCancel">ยกเลิก</button><button type="button" class="cta" data-act="hSave">บันทึกห้อง</button></div>';
      } else below = '<p class="mut center">แตะพื้นเพื่อเดิน' + (opt.visit ? '' : ' · ' + ((home.rooms[cur].items || []).length) + '/14 ชิ้น') + '</p>' + (opt.visit ? '' : '<button type="button" class="cta" data-act="hEdit">จัด' + esc(D.roomNames[cur]) + '</button>');
    }
    return tabs + '<div class="hwrap">' + scene + '</div>' + below;
  }
  function vHouse() {
    if (SUB.visit) { var v = SUB.visit;
      return '<button type="button" class="back" data-act="unvisit">← กลับบ้านตัวเอง</button><section class="card"><div class="row"><b>บ้านของ ' + esc(v.who.name) + '</b><span class="gold-t">ความงาม ' + fmt(v.beauty) + '</span></div>' +
        houseView(v.house, { visit: true, look: { equip: v.equip, skin: v.skin } }) +
        (v.stampedToday ? '<p class="mut center">วันนี้ประทับตราแล้ว</p>' : '<div class="stamps">' + D.stampWords.map(function (w, i) { return '<button type="button" data-act="stamp" data-i="' + i + '">' + esc(w) + '</button>'; }).join('') + '</div>') +
        '<p class="mut center">ตราที่ได้: ' + Object.keys(v.stamps || {}).map(function (k) { return esc(k) + ' ' + v.stamps[k]; }).join(' · ') + '</p></section>'; }
    return '<section class="card"><div class="row"><b>บ้านของฉัน</b><span class="gold-t">ความงาม ' + fmt(D.me.beauty) + '</span></div>' + houseView(D.house, { look: D.me.look }) +
      (SUB.hedit ? '' : '<div class="grid2"><button type="button" class="cta ghost" data-go="friends">เยี่ยมบ้านเพื่อน</button><button type="button" class="cta ghost" data-go="shop">ช้อปของแต่งบ้าน</button></div>') +
      '<p class="mut center">ตราที่ได้รับ: ' + (Object.keys(D.stamps || {}).map(function (k) { return esc(k) + ' ' + D.stamps[k]; }).join(' · ') || 'ยังไม่มี ชวนเพื่อนมาเยี่ยม') + '</p></section>';
  }
  function hWalk(c, r) { WALK = { c: c, r: r }; var p = tileXY(c, r), w = document.querySelector('.hwalk'), pt = document.querySelector('.hpet');
    if (w) w.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)'; if (pt) pt.style.transform = 'translate(' + (p[0] + 22) + 'px,' + (p[1] + 4) + 'px)'; }
  function hTile(c, r) { var E = SUB.hedit;
    if (!E || E.room !== (SUB.room || 'ext')) return hWalk(c, r);
    var taken = E.items.filter(function (x) { return x.c === c && x.r === r; })[0];
    if (SUB.hsel) { if (taken && taken.id !== SUB.hsel) return toast('ช่องนี้มีของแล้ว'); E.items.forEach(function (x) { if (x.id === SUB.hsel) { x.c = c; x.r = r; } }); SUB.hsel = null; return render(); }
    if (SUB.hpick) { if (taken) return toast('ช่องนี้มีของแล้ว'); if (E.items.length >= 14) return toast('ห้องนี้วางได้สูงสุด 14 ชิ้น'); E.items.push({ id: SUB.hpick, c: c, r: r, rot: 0 }); SUB.hpick = null; return render(); }
    if (taken) { SUB.hsel = taken.id; return render(); }
  }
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
      '<div class="opts">' + q.o.map(function (o, i) { return '<button type="button" data-ans="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div></section>';
  }
  function vFriends() {
    var L = SUB.league;
    return '<section class="card"><h3>โค้ดเพื่อนของฉัน</h3><div class="code">' + esc(D.code) + '</div><button type="button" class="cta ghost sm" data-act="copy">คัดลอกโค้ด</button>' +
      '<div class="join"><input id="fcode" maxlength="8" placeholder="ใส่โค้ดเพื่อน AL-XXXXX" autocapitalize="characters"><button type="button" class="cta sm" data-act="addFriend">เพิ่ม</button></div><p class="mut">เป็นเพื่อนกันได้ด้วยโค้ดเท่านั้น ไม่มีแชต ส่งได้แค่ตราประทับ</p></section>' +
      '<h3 class="h3">เพื่อน ' + D.friends.length + ' คน</h3>' + (D.friends.map(function (f) { return '<div class="friend">' + (f.look ? mini(f.look, 40) : '') + '<div><span>' + nameHTML(f.name, f.look) + '</span><small>เลเวล ' + (f.lv || 1) + ' · ไฟ ' + (f.streak || 0) + ' วัน · บ้าน ' + fmt(f.beauty || 0) + '</small></div><button type="button" class="mini" data-act="visit" data-u="' + esc(f.u) + '">เยี่ยมบ้าน</button><button type="button" class="mini gold" data-act="challenge" data-u="' + esc(f.u) + '">ท้าดวล</button></div>'; }).join('') || '<p class="mut center">ยังไม่มีเพื่อน แลกโค้ดกันได้เลย</p>') +
      '<h3 class="h3">ทีมและลีกประจำสัปดาห์</h3>' + (L ? vLeague(L) : '<p class="mut center">กำลังโหลด…</p>');
  }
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
    $('#app').innerHTML = head() + '<main>' + v + '</main><nav class="nav">' + NAV.map(function (n) { return '<button type="button" data-tab="' + n[0] + '" class="' + (TAB === n[0] ? 'on' : '') + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + n[2] + '"/></svg><span>' + n[1] + '</span></button>'; }).join('') + '</nav>';
    if (TAB === 'friends' && !SUB.league) W('league').then(function (r) { if (r.ok) { SUB.league = r; if (TAB === 'friends') render(); } });
  }
  function go(t) { TAB = t; PLAY = null; window.scrollTo(0, 0); render(); }

  /* ---------------- การกด ---------------- */
  function busy(p) { if (BUSY) return Promise.resolve(); BUSY = true; document.body.classList.add('busy'); return p.finally(function () { BUSY = false; document.body.classList.remove('busy'); }); }
  function act(r, okMsg) { if (!r || !r.ok) { toast((r && r.msg) || 'ทำไม่สำเร็จ', 'err'); return false; } if (okMsg) toast(okMsg, 'ok'); return true; }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button, a, input[type=checkbox], g[data-slot], g[data-room], g[data-hsel], path[data-tile]'); if (!b) return; var ds = b.dataset || {};
    if (ds.room) { SUB.room = ds.room; SUB.hsel = SUB.hpick = null; if (SUB.hedit && SUB.hedit.room !== ds.room) SUB.hedit = null; return render(); }
    if (ds.tile) { var tc = ds.tile.split(','); return hTile(+tc[0], +tc[1]); }
    if (ds.hsel) { if (SUB.hedit && SUB.hedit.room === SUB.room) { SUB.hsel = SUB.hsel === ds.hsel ? null : ds.hsel; SUB.hpick = null; return render(); }
      var hit = ((SUB.visit ? SUB.visit.house : D.house).rooms[SUB.room] || { items: [] }).items.filter(function (x) { return x.id === ds.hsel; })[0]; if (hit) hWalk(hit.c, Math.min(5, hit.r + 1)); return; }
    if (ds.hpick) { SUB.hpick = SUB.hpick === ds.hpick ? null : ds.hpick; SUB.hsel = null; return render(); }
    if (ds.tab) return go(ds.tab);
    if (ds.go) { if (ds.go === 'shop') SUB.shop = SUB.shop || 'wear'; return go(ds.go); }
    if (ds.shop) { SUB.shop = ds.shop; return render(); }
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
        return busy(W('buy', { id: id }).then(function (r) { if (act(r)) { burst(r.msg); D.bal = r.bal; D.owned = r.owned; refresh(); } })); }
      case 'wear': { var e = {}; e[SUB.me || 'outfit'] = ds.id || ''; return busy(W('equip', { equip: e }).then(function (r) { if (act(r)) { D.equip = r.equip; D.me.look.equip = r.equip; D.perk = r.perk; render(); } })); }
      case 'gacha': return busy(W('gacha').then(function (r) { if (act(r)) { burst(r.item ? 'ได้ ' + r.n : '+' + r.xp + ' XP'); refresh(); } }));
      case 'still': { var on = b.checked; document.documentElement.classList.toggle('still', on); try { localStorage.setItem('aw_still', on ? '1' : '0'); } catch (x) {} return; }
      case 'hEdit': { var RR = D.house.rooms[SUB.room]; SUB.hedit = { room: SUB.room, theme: RR.theme, items: JSON.parse(JSON.stringify(RR.items || [])) }; SUB.hsel = SUB.hpick = null; return render(); }
      case 'hCancel': SUB.hedit = null; SUB.hsel = SUB.hpick = null; return render();
      case 'hUnpick': SUB.hpick = null; return render();
      case 'hRot': SUB.hedit.items.forEach(function (x) { if (x.id === SUB.hsel) x.rot = x.rot ? 0 : 1; }); return render();
      case 'hStore': SUB.hedit.items = SUB.hedit.items.filter(function (x) { return x.id !== SUB.hsel; }); SUB.hsel = null; return render();
      case 'hTheme': SUB.hedit.theme = ds.id; return render();
      case 'hSave': return busy(W('house', { house: SUB.hedit }).then(function (r) { if (act(r, 'บันทึกห้องแล้ว')) { D.house = r.house; D.me.beauty = r.beauty; D.perk = r.perk || D.perk; SUB.hedit = null; SUB.hsel = SUB.hpick = null; render(); } }));
      case 'houseUp': { var nx = D.houseDefs[(D.house.lvl || 1)]; if (!nx) return; if (!D.test && D.me.lv < nx.lv) return toast('ต้องเลเวล ' + nx.lv + ' ก่อน เรียนต่ออีกนิดนะ'); if (!D.test && D.bal < nx.p) return toast('ขาดอีก ' + fmt(nx.p - D.bal) + ' XP');
        if (!confirm(D.test ? 'อัปเกรดเป็น ' + nx.n + ' (โหมดทดสอบ)?' : 'อัปเกรดเป็น ' + nx.n + ' ' + fmt(nx.p) + ' XP ?')) return;
        return busy(W('houseUp').then(function (r) { if (act(r)) { D.house = r.house; D.bal = r.bal; burst(r.msg); render(); } })); }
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
