/* Aloof World — หน้าแอป (กระเป๋า XP · ร้าน · ตัวฉัน · บ้าน · ดวล · เพื่อน/ทีม) */
(function () {
  'use strict';
  var A = window.AloofApps, S = A.get(), D = null, TAB = 'home', SUB = {}, PLAY = null, BUSY = false;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString('th-TH'); };
  var RAR = { c: ['ธรรมดา', '#8C89A6', '#26243A'], r: ['หายาก', '#4EA8F2', '#14263F'], e: ['มหากาพย์', '#B074F5', '#2A1A45'], l: ['ตำนาน', '#F2C14E', '#3A2C0E'], x: ['ลิมิเต็ด', '#F2736B', '#3D1C22'], h: ['เกียรติยศ', '#3DD6B0', '#142E2A'] };
  var SHOPS = [['wear', 'ห้องเสื้อดาวตก', '#F2736B'], ['home', 'บ้านช่างไม้เมฆ', '#F2C14E'], ['pet', 'ฟาร์มสัตว์วิเศษ', '#B074F5'], ['potion', 'ร้านยาวิเศษ', '#4EA8F2'], ['gacha', 'ตู้กาชาปอง', '#3DD6B0']];
  var LANGS = [['en', 'English', 'en-US'], ['zh', '中文', 'zh-CN'], ['ja', '日本語', 'ja-JP'], ['fr', 'Français', 'fr-FR']];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (localStorage.getItem('aw_still') === '1') document.documentElement.classList.add('still'); } catch (e) {}

  /* ---------------- ตัวละคร (SVG ซ้อนชั้น วาดเองทั้งหมด) ---------------- */
  var SKIN = { s1: '#FBE3CF', s2: '#F7DCC4', s3: '#E9BE9A', s4: '#C98E66', s5: '#8D5A3B' };
  var OUT = { o_tee_orange: ['#F2736B', '#C8453F'], o_tee_blue: ['#4EA8F2', '#185FA5'], o_hoodie: ['#7F77DD', '#534AB7', 'hood'], o_explorer: ['#1D9E75', '#0F6E56', 'pockets'], o_sailor: ['#F4F1FF', '#185FA5', 'sailor'],
    o_meteor: ['#3C3489', '#26215C', 'stars'], o_astro: ['#7F77DD', '#3C3489', 'planet'], o_king: ['#F2C14E', '#B8891F', 'royal'], o_krathong: ['#E24B4A', '#F2C14E', 'thai'] };
  var HAIR = { h_short: ['#2B1B4A', 's'], h_long: ['#7A3E1D', 'l'], h_bun: ['#1d1b33', 'b'], h_curly: ['#5A3A22', 'c'], h_rainbow: ['url(#rb)', 'l'] };
  function outfit(id) {
    var o = OUT[id] || OUT.o_tee_blue, deco = '';
    if (o[2] === 'stars') deco = '<path d="M86 196l3 6 6 1-4 4 1 6-6-3-5 3 1-6-4-4 6-1z" fill="#F2C14E"/><circle cx="114" cy="214" r="2.5" fill="#F7D98A"/><circle cx="100" cy="232" r="2" fill="#F7D98A"/>';
    if (o[2] === 'planet') deco = '<circle cx="100" cy="208" r="10" fill="#EEEDFE"/><ellipse cx="100" cy="208" rx="17" ry="4" fill="none" stroke="#F2C14E" stroke-width="2.5"/>';
    if (o[2] === 'royal') deco = '<path d="M100 178v62" stroke="#8C6512" stroke-width="3"/><circle cx="100" cy="196" r="4" fill="#E24B4A"/><circle cx="100" cy="214" r="4" fill="#4EA8F2"/><path d="M70 182q30 14 60 0" stroke="#fff" stroke-width="4" fill="none"/>';
    if (o[2] === 'thai') deco = '<path d="M76 190h48M78 206h44M80 222h40" stroke="#F2C14E" stroke-width="3" stroke-dasharray="4 4"/><path d="M100 178l8 10h-16z" fill="#F2C14E"/>';
    if (o[2] === 'sailor') deco = '<path d="M80 178l20 22 20-22" fill="#185FA5"/><path d="M96 200h8l-4 8z" fill="#E24B4A"/>';
    if (o[2] === 'pockets') deco = '<rect x="80" y="200" width="14" height="12" rx="2" fill="#0F6E56"/><rect x="106" y="200" width="14" height="12" rx="2" fill="#0F6E56"/><path d="M100 178v60" stroke="#9FE1CB" stroke-width="2"/>';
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
  function avatarSVG(look, o) {
    o = o || {}; look = look || {}; var e = look.equip || {}, skin = SKIN[look.skin] || SKIN.s2, w = o.w || 200, h = o.h || 270;
    var body = '<g class="' + (o.still ? '' : 'bob') + '">' + backItem(e.back) + hairBack(e.hair) + outfit(e.outfit) +
      '<circle cx="100" cy="122" r="46" fill="' + skin + '"/>' + hairFront(e.hair) +
      '<g class="blink"><circle cx="84" cy="126" r="5.5" fill="#1d1b33"/><circle cx="116" cy="126" r="5.5" fill="#1d1b33"/></g><circle cx="86" cy="124" r="1.8" fill="#fff"/><circle cx="118" cy="124" r="1.8" fill="#fff"/>' +
      '<ellipse cx="76" cy="140" rx="7" ry="4.5" fill="#F2A1A1" opacity=".55"/><ellipse cx="124" cy="140" rx="7" ry="4.5" fill="#F2A1A1" opacity=".55"/><path d="M92 144q8 7 16 0" stroke="#1d1b33" stroke-width="3" fill="none" stroke-linecap="round"/>' + headItem(e.head) + '</g>';
    var petG = o.nopet ? '' : pet(e.pet, 150, 210, 0.95);
    return '<svg viewBox="0 0 ' + (o.nopet ? 200 : 230) + ' 270" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(o.label || 'อวาตาร์') + '"><defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#F2736B"/><stop offset=".33" stop-color="#F2C14E"/><stop offset=".66" stop-color="#5DCAA5"/><stop offset="1" stop-color="#7F77DD"/></linearGradient></defs>' +
      '<ellipse cx="100" cy="258" rx="58" ry="8" fill="#000" opacity=".25"/>' + body + petG + '</svg>';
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
    else if (it.slot === 'use') sv = '<svg viewBox="0 0 56 56" width="56" height="56"><path d="M22 8h12v10l10 14v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V32l10-14z" fill="' + (id === 'c_boost2' ? '#B074F5' : '#4EA8F2') + '"/><path d="M22 8h12" stroke="#fff" stroke-width="3"/><path class="tw" d="M28 30l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFF3C4"/></svg>';
    return sv;
  }
  function itemCard(id, act) {
    var it = D.items[id], r = RAR[it.r], own = D.owned[id], st = D.stock[id];
    var price = it.shop === 'honor' ? 'ทำให้ได้เท่านั้น' : (own && it.slot !== 'use' ? 'มีแล้ว' : fmt(it.p) + ' XP');
    return '<button type="button" class="ic" data-act="' + (act || 'item') + '" data-id="' + id + '" style="border-color:' + r[1] + ';background:' + r[2] + (it.r === 'l' ? ';box-shadow:0 0 18px rgba(242,193,78,.25)' : '') + '">' +
      '<span class="th">' + thumb(id) + '</span><b>' + esc(it.n) + '</b><small style="color:' + r[1] + '">' + r[0] + (st != null ? ' · เหลือ ' + st : '') + '</small><small class="pr">' + price + (own && it.slot === 'use' ? ' · มี ' + own : '') + '</small></button>';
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
    return '<header class="top"><div class="me">' + avatarSVG(D.me.look, { w: 44, h: 58, nopet: true, still: true }) + '<div><b>' + esc(D.me.name) + '</b><small>เลเวล ' + D.me.lv + ' · ไฟ ' + (D.me.streak || 0) + ' วัน</small></div></div>' +
      '<div class="wal"><svg width="16" height="16" viewBox="0 0 24 24" fill="#F2C14E" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg><span>' + fmt(D.bal) + '</span></div></header>';
  }
  function vHome() {
    var pk = D.perk, pct = Math.round(pk.pct * 100);
    return '<section class="hero"><div class="scene">' + sceneSVG() + '</div>' +
      '<div class="pill-row"><span class="pill gold">XP ใช้ได้ ' + fmt(D.bal) + '</span><span class="pill">XP สะสม ' + fmt(D.me.xp) + '</span><span class="pill teal">พลัง +' + pct + '%</span></div></section>' +
      '<div class="grid2">' +
      '<button type="button" class="tile" data-go="shop"><b>ถนนช้อปปิ้ง</b><small>5 ร้าน ของใหม่ทุกสัปดาห์</small></button>' +
      '<button type="button" class="tile" data-go="duel"><b>ลานดวล</b><small>' + (D.duels.filter(function (d) { return d.status !== 'done' && d.status !== 'cancel' && (!d.me || !d.me.done); }).length || 'ท้าเพื่อน') + (D.duels.length ? ' ดวลที่รออยู่' : '') + '</small></button>' +
      '<button type="button" class="tile" data-go="house"><b>บ้านของฉัน</b><small>ความงาม ' + fmt(D.me.beauty) + ' · ' + (D.likes || 0) + ' ถูกใจ</small></button>' +
      '<button type="button" class="tile" data-go="friends"><b>เพื่อนและทีม</b><small>' + D.friends.length + ' เพื่อน · โค้ด ' + esc(D.code) + '</small></button></div>' +
      (D.gachaFree ? '<button type="button" class="cta teal" data-act="gacha">หมุนกาชาปองฟรีวันนี้</button>' : '') +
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
        (D.gachaFree ? '<button type="button" class="cta teal" data-act="gacha">หมุนฟรี</button>' : '<p class="mut">วันนี้หมุนแล้ว มาใหม่พรุ่งนี้</p>') +
        '<p class="mut">หมุนฟรีวันละ 1 ครั้งเท่านั้น ใช้ XP หมุนไม่ได้</p><div class="odds">' + D.gachaOdds.map(function (g) { return '<span>' + (g.item ? 'ของธรรมดา 1 ชิ้น' : '+' + g.xp + ' XP') + ' <b>' + Math.round(g.w / tot * 100) + '%</b></span>'; }).join('') + '</div></section>';
    }
    var ids = Object.keys(D.items).filter(function (id) { var it = D.items[id]; return it.shop === cur && it.p > 0; }).sort(function (a, b) { return D.items[a].p - D.items[b].p; });
    var lim = Object.keys(D.stock || {}).filter(function (id) { return D.items[id].shop === cur; });
    return tabs + (lim.length ? '<div class="limited">' + lim.map(function (id) { return '<span><b>ลิมิเต็ด</b> ' + esc(D.items[id].n) + ' เหลือ ' + D.stock[id] + '/' + D.items[id].stock + ' ชิ้น</span>'; }).join('') + '</div>' : '') +
      '<div class="items">' + ids.map(function (id) { return itemCard(id); }).join('') + '</div>' +
      (cur === 'potion' && D.boost && new Date(D.boost.until) > new Date() ? '<p class="mut center">กำลังออกฤทธิ์: ' + esc(D.boost.n) + ' ถึง ' + new Date(D.boost.until).toLocaleString('th-TH') + '</p>' : '');
  }
  function vMe() {
    var cur = SUB.me || 'outfit';
    var slots = [['outfit', 'ชุด'], ['hair', 'ผม'], ['head', 'หัว'], ['back', 'หลัง'], ['pet', 'สัตว์']];
    var owned = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === cur; });
    return '<section class="dress">' + avatarSVG(D.me.look, { w: 220, h: 260 }) + '</section>' +
      '<div class="skins">' + Object.keys(SKIN).map(function (k) { return '<button type="button" aria-label="สีผิว ' + k + '" data-skin="' + k + '" class="' + (D.me.look.skin === k ? 'on' : '') + '" style="background:' + SKIN[k] + '"></button>'; }).join('') + '</div>' +
      '<div class="tabs">' + slots.map(function (s) { return '<button type="button" data-me="' + s[0] + '" class="' + (s[0] === cur ? 'on' : '') + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<div class="items">' + (cur !== 'outfit' ? '<button type="button" class="ic" data-act="wear" data-id=""><span class="th"></span><b>ไม่ใส่</b><small>&nbsp;</small><small>&nbsp;</small></button>' : '') +
      owned.map(function (id) { return itemCard(id, 'wear').replace('class="ic"', 'class="ic' + ((D.equip || {})[cur] === id ? ' on' : '') + '"'); }).join('') + '</div>' +
      '<button type="button" class="cta" data-go="shop">ไปร้านหาของใหม่</button>';
  }
  function vHouse() {
    if (SUB.visit) { var v = SUB.visit;
      return '<button type="button" class="back" data-act="unvisit">← กลับบ้านตัวเอง</button><section class="card"><div class="row"><b>บ้านของ ' + esc(v.who.name) + '</b><span class="gold-t">ความงาม ' + fmt(v.beauty) + '</span></div>' + roomSVG(v.house) +
        '<div class="center">' + avatarSVG({ equip: v.equip, skin: v.skin }, { w: 120, h: 150 }) + '</div>' +
        (v.stampedToday ? '<p class="mut center">วันนี้ประทับตราแล้ว</p>' : '<div class="stamps">' + D.stampWords.map(function (w, i) { return '<button type="button" data-act="stamp" data-i="' + i + '">' + esc(w) + '</button>'; }).join('') + '</div>') +
        '<p class="mut center">ตราที่ได้: ' + Object.keys(v.stamps || {}).map(function (k) { return esc(k) + ' ' + v.stamps[k]; }).join(' · ') + '</p></section>'; }
    var h = SUB.edit || D.house, editing = !!SUB.edit;
    var themes = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === 'theme'; });
    var furn = Object.keys(D.owned).filter(function (id) { return D.items[id] && D.items[id].slot === 'furni'; });
    return '<section class="card"><div class="row"><b>บ้านของฉัน · ' + esc((D.items[h.theme] || {}).n || '') + '</b><span class="gold-t">ความงาม ' + fmt(D.me.beauty) + '</span></div>' + roomSVG(h, { edit: editing }) +
      (editing ? '<p class="mut center">แตะวงกลม + เพื่อวางของ แตะของเพื่อเอาออก</p>' + (SUB.pick != null ? '<div class="items">' + furn.filter(function (id) { return (h.slots || []).indexOf(id) < 0; }).map(function (id) { return itemCard(id, 'place'); }).join('') + '</div>' : '') +
        '<h3>ธีมห้อง</h3><div class="items">' + themes.map(function (id) { return itemCard(id, 'theme').replace('class="ic"', 'class="ic' + (h.theme === id ? ' on' : '') + '"'); }).join('') + '</div>' +
        '<div class="grid2"><button type="button" class="cta ghost" data-act="cancelEdit">ยกเลิก</button><button type="button" class="cta" data-act="saveHouse">บันทึกบ้าน</button></div>'
        : '<div class="grid2"><button type="button" class="cta ghost" data-go="friends">เยี่ยมบ้านเพื่อน</button><button type="button" class="cta" data-act="edit">จัดห้อง</button></div>') +
      '<p class="mut center">ตราที่ได้รับ: ' + (Object.keys(D.stamps || {}).map(function (k) { return esc(k) + ' ' + D.stamps[k]; }).join(' · ') || 'ยังไม่มี ชวนเพื่อนมาเยี่ยม') + '</p></section>';
  }
  function vDuel() {
    if (PLAY) return vPlay();
    var g = D.games, lv = D.me.lv, n = SUB.new;
    var list = D.duels.map(function (d) {
      var mine = d.me, wait = d.status === 'open' || d.status === 'full', res = d.result;
      var st = d.status === 'done' ? (res && res.refund ? 'คืนค่าเข้า' : res && res.draw ? 'เสมอ' : (res && res.winners.indexOf(D.me.u) >= 0 ? 'ชนะ +' + res.prize : 'แพ้')) : d.status === 'cancel' ? 'ยกเลิก' : (mine && mine.done ? 'รอคนอื่นเล่น' : mine ? 'ถึงตาคุณ' : 'ได้รับคำเชิญ');
      var act = !mine && wait ? '<button type="button" class="mini gold" data-act="join" data-code="' + d.code + '">รับคำท้า</button>' : mine && !mine.done && wait ? '<button type="button" class="mini gold" data-act="play" data-id="' + d.id + '">เล่น</button>' : '';
      var host = d.host === D.me.u && wait;
      return '<div class="duel"><div><b>' + esc(d.gn) + (d.game !== 'math' ? ' · ' + esc(langName(d.lang)) : '') + '</b><small>ห้อง ' + d.code + ' · ' + d.players.length + '/' + d.max + ' คน · ' + (d.fee ? 'ค่าเข้า ' + d.fee + ' · กองกลาง ' + d.pot : 'เล่นเพื่อสนุก') + '</small><small>' + d.players.map(function (p) { return esc(p.name) + (p.score != null ? ' ' + p.score : p.done ? ' ✓' : ''); }).join(' · ') + '</small></div><div class="dr"><span class="st">' + st + '</span>' + act +
        (host && d.players.length >= 2 ? '<button type="button" class="mini" data-act="close" data-id="' + d.id + '">ปิดรับคน</button>' : '') + (host && d.players.length < 2 ? '<button type="button" class="mini" data-act="cancel" data-id="' + d.id + '">ยกเลิก</button>' : '') + '</div></div>';
    }).join('') || '<p class="mut center">ยังไม่มีการดวล ท้าเพื่อนเลย</p>';
    var games = Object.keys(g).map(function (k) { var x = g[k], lock = lv < x.lv; return '<button type="button" class="game' + (x.soon || lock ? ' off' : '') + (n && n.game === k ? ' on' : '') + '" data-game="' + k + '"><b>' + esc(x.n) + '</b><small>' + (x.soon ? 'เร็วๆ นี้' : lock ? 'ปลดล็อกเลเวล ' + x.lv : (x.q ? x.q + ' ข้อ' : '') + (x.sec ? ' · ' + x.sec + ' วิ' : '')) + '</small><span class="fee">' + x.fee + ' XP</span></button>'; }).join('');
    var form = '';
    if (n) { var x = g[n.game];
      form = '<section class="card"><h3>ตั้งห้อง ' + esc(x.n) + '</h3>' + (n.game !== 'math' ? '<div class="seg">' + LANGS.map(function (l) { return '<button type="button" data-lang="' + l[0] + '" class="' + (n.lang === l[0] ? 'on' : '') + '">' + l[1] + '</button>'; }).join('') + '</div>' : '<div class="seg">' + [[1, 'ป.ต้น'], [2, 'ป.ปลาย'], [3, 'มัธยม']].map(function (m) { return '<button type="button" data-mlv="' + m[0] + '" class="' + (n.mlv === m[0] ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>') +
        '<div class="row"><span>จำนวนผู้เล่น</span><div class="seg">' + [2, 3, 4, 6].map(function (k) { return '<button type="button" data-max="' + k + '" class="' + (n.max === k ? 'on' : '') + '">' + k + '</button>'; }).join('') + '</div></div>' +
        '<h4>ชวนเพื่อน</h4><div class="seg wrap">' + (D.friends.length ? D.friends.map(function (f) { return '<button type="button" data-inv="' + esc(f.u) + '" class="' + ((n.invite || []).indexOf(f.u) >= 0 ? 'on' : '') + '">' + esc(f.name) + '</button>'; }).join('') : '<span class="mut">ยังไม่มีเพื่อน ส่งรหัสห้องให้เพื่อนเข้าแทนได้</span>') + '</div>' +
        '<label class="chk"><input type="checkbox" data-act="fun"' + (n.fun || D.fun ? ' checked' : '') + (D.fun ? ' disabled' : '') + '> เล่นเพื่อสนุก ไม่มีค่าเข้า</label>' +
        '<p class="mut">ผู้ชนะได้ 90% ของกองกลาง · 10% เข้ากองทุนอีเวนต์ · เสมอคืนค่าเข้า · ไม่เล่นใน 48 ชม. ถือว่าแพ้</p><button type="button" class="cta" data-act="create">สร้างห้อง' + (n.fun || D.fun ? '' : ' · จ่าย ' + x.fee + ' XP') + '</button></section>'; }
    return '<section class="card"><div class="row"><h3>เข้าห้องด้วยรหัส</h3></div><div class="join"><input id="jcode" maxlength="4" placeholder="รหัส 4 ตัว" autocapitalize="characters"><button type="button" class="cta sm" data-act="joinCode">เข้า</button></div></section>' +
      '<h3 class="h3">เลือกเกม</h3><div class="games">' + games + '</div>' + form + '<h3 class="h3">การดวลของฉัน</h3>' + list;
  }
  function langName(k) { var l = LANGS.filter(function (x) { return x[0] === k; })[0]; return l ? l[1] : k; }
  function vPlay() {
    var P = PLAY;
    if (P.result) { var r = P.result, d = r.duel, res = d.result;
      var head = d.status === 'done' ? (res && res.draw ? 'เสมอ คืนค่าเข้า' : res && res.winners && res.winners.indexOf(D.me.u) >= 0 ? 'ชนะ! +' + res.prize + ' XP' : res && res.refund ? 'คืนค่าเข้า' : 'แพ้ไปนิดเดียว') : 'ส่งคำตอบแล้ว รอคนอื่นเล่น';
      return '<section class="card center"><h2 class="big">' + head + '</h2><p class="score">' + r.score + '/' + r.total + '</p>' +
        d.players.map(function (p) { return '<div class="row"><span>' + esc(p.name) + '</span><b>' + (p.score != null ? p.score : p.done ? '✓' : 'ยังไม่เล่น') + '</b></div>'; }).join('') +
        (r.wrong.length ? '<h3>คำที่ควรทบทวน</h3>' + r.wrong.map(function (w) { return '<div class="row"><span>' + esc(w.w) + (w.rd && w.rd !== w.w ? ' <small class="mut">' + esc(w.rd) + '</small>' : '') + '</span><b>' + esc(w.ok) + '</b></div>'; }).join('') : '<p class="teal-t">ถูกทุกข้อ ยอดเยี่ยม</p>') +
        '<button type="button" class="cta" data-act="donePlay">กลับลานดวล</button></section>';
    }
    var q = P.qs[P.i], listen = P.game === 'listen', left = P.sec ? Math.max(0, P.sec - Math.floor((Date.now() - P.t0) / 1000)) : 0;
    return '<section class="card play"><div class="row"><span>ข้อ ' + (P.i + 1) + '/' + P.qs.length + '</span>' + (P.sec ? '<b class="timer">' + left + ' วิ</b>' : '') + '</div><div class="bar"><i style="width:' + Math.round(P.i / P.qs.length * 100) + '%"></i></div>' +
      (listen ? '<button type="button" class="speak" data-act="speak" aria-label="ฟังอีกครั้ง"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg><span>แตะเพื่อฟัง</span></button>' :
        '<div class="qw">' + esc(q.w) + '</div>' + (q.rd && q.rd !== q.w ? '<div class="qr">' + esc(q.rd) + '</div>' : '')) +
      '<div class="opts">' + q.o.map(function (o, i) { return '<button type="button" data-ans="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div></section>';
  }
  function vFriends() {
    var L = SUB.league;
    return '<section class="card"><h3>โค้ดเพื่อนของฉัน</h3><div class="code">' + esc(D.code) + '</div><button type="button" class="cta ghost sm" data-act="copy">คัดลอกโค้ด</button>' +
      '<div class="join"><input id="fcode" maxlength="8" placeholder="ใส่โค้ดเพื่อน AL-XXXXX" autocapitalize="characters"><button type="button" class="cta sm" data-act="addFriend">เพิ่ม</button></div><p class="mut">เป็นเพื่อนกันได้ด้วยโค้ดเท่านั้น ไม่มีแชต ส่งได้แค่ตราประทับ</p></section>' +
      '<h3 class="h3">เพื่อน ' + D.friends.length + ' คน</h3>' + (D.friends.map(function (f) { return '<div class="friend">' + (f.look ? avatarSVG(f.look, { w: 40, h: 52, nopet: true, still: true }) : '') + '<div><b>' + esc(f.name) + '</b><small>เลเวล ' + (f.lv || 1) + ' · ไฟ ' + (f.streak || 0) + ' วัน · บ้าน ' + fmt(f.beauty || 0) + '</small></div><button type="button" class="mini" data-act="visit" data-u="' + esc(f.u) + '">เยี่ยมบ้าน</button><button type="button" class="mini gold" data-act="challenge" data-u="' + esc(f.u) + '">ท้าดวล</button></div>'; }).join('') || '<p class="mut center">ยังไม่มีเพื่อน แลกโค้ดกันได้เลย</p>') +
      '<h3 class="h3">ทีมและลีกประจำสัปดาห์</h3>' + (L ? vLeague(L) : '<p class="mut center">กำลังโหลด…</p>');
  }
  function vLeague(L) {
    var mine = L.mine;
    return (mine ? '<section class="card goldc"><div class="row"><b>' + esc(mine.name) + '</b><span class="gold-t">อันดับ ' + L.rank + '</span></div><p class="mut">โค้ดทีม <b>' + esc(L.code) + '</b> · ' + mine.n + '/6 คน · แต้ม ' + fmt(mine.pts) + '</p>' +
      mine.members.map(function (m) { return '<div class="row"><span>' + esc(m.name) + '</span><b>' + fmt(m.pts) + '</b></div>'; }).join('') + '<button type="button" class="mini" data-act="leaveTeam">ออกจากทีม</button></section>'
      : '<section class="card"><div class="join"><input id="tname" maxlength="30" placeholder="ชื่อทีมใหม่"><button type="button" class="cta sm" data-act="newTeam">สร้าง</button></div><div class="join"><input id="tcode" maxlength="5" placeholder="โค้ดทีม" autocapitalize="characters"><button type="button" class="cta sm ghost" data-act="joinTeam">เข้าทีม</button></div></section>') +
      '<section class="card"><div class="row"><b>อันดับลีก</b><small class="mut">จบ ' + new Date(L.ends).toLocaleDateString('th-TH') + '</small></div>' +
      (L.board.map(function (t, i) { return '<div class="row' + (t.mine ? ' gold-t' : '') + '"><span>' + (i + 1) + '. ' + esc(t.name) + ' (' + t.n + ')</span><b>' + fmt(t.pts) + '</b></div>'; }).join('') || '<p class="mut">ยังไม่มีทีม</p>') +
      '<p class="mut">แต้มทีม = XP ที่สมาชิกเรียนได้ในสัปดาห์ + ชนะดวลครั้งละ 50 · อันดับ 1–3 ได้คนละ ' + L.prizes.join(' / ') + ' XP</p></section>';
  }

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
    var b = ev.target.closest('button, a, input[type=checkbox], g[data-slot]'); if (!b) return; var ds = b.dataset || {};
    if (ds.tab) return go(ds.tab);
    if (ds.go) { if (ds.go === 'shop') SUB.shop = SUB.shop || 'wear'; return go(ds.go); }
    if (ds.shop) { SUB.shop = ds.shop; return render(); }
    if (ds.me) { SUB.me = ds.me; return render(); }
    if (ds.skin) return busy(W('equip', { skin: ds.skin }).then(function (r) { if (act(r)) { D.me.look.skin = r.skin; render(); } }));
    if (ds.game) { var g = D.games[ds.game]; if (g.soon) return toast('เกมนี้กำลังจะเปิดเร็วๆ นี้'); if (D.me.lv < g.lv) return toast('ต้องเลเวล ' + g.lv + ' ขึ้นไป'); SUB.new = { game: ds.game, lang: 'en', max: 2, mlv: 2, invite: SUB.inviteOne ? [SUB.inviteOne] : [] }; SUB.inviteOne = null; return render(); }
    if (ds.lang && SUB.new) { SUB.new.lang = ds.lang; return render(); }
    if (ds.mlv && SUB.new) { SUB.new.mlv = +ds.mlv; return render(); }
    if (ds.max && SUB.new) { SUB.new.max = +ds.max; return render(); }
    if (ds.inv && SUB.new) { var I = SUB.new.invite, k = I.indexOf(ds.inv); if (k >= 0) I.splice(k, 1); else I.push(ds.inv); return render(); }
    if (ds.ans != null && PLAY) return answer(+ds.ans);
    if (ds.slot != null && SUB.edit) { var i = +ds.slot; if (SUB.edit.slots[i]) { SUB.edit.slots[i] = ''; SUB.pick = null; } else SUB.pick = i; return render(); }
    var a = ds.act; if (!a) return;
    switch (a) {
      case 'item': { var id = ds.id, it = D.items[id]; if (D.owned[id] && it.slot !== 'use') { if (it.slot === 'theme' || it.slot === 'furni') { TAB = 'house'; SUB.edit = JSON.parse(JSON.stringify(D.house)); SUB.edit.slots = SUB.edit.slots || []; return render(); } SUB.me = it.slot; return go('me'); }
        if (it.slot === 'use' && D.owned[id]) { if (!confirm('ใช้ ' + it.n + ' ตอนนี้เลยไหม')) return; return busy(W('use', { id: id }).then(function (r) { if (act(r, 'ใช้ยาแล้ว')) refresh(); })); }
        if (D.bal < it.p) return toast('ขาดอีก ' + fmt(it.p - D.bal) + ' XP · ไปเรียนต่อแล้วกลับมาซื้อ');
        if (!confirm('ซื้อ ' + it.n + ' ' + fmt(it.p) + ' XP ?')) return;
        return busy(W('buy', { id: id }).then(function (r) { if (act(r)) { burst(r.msg); D.bal = r.bal; D.owned = r.owned; refresh(); } })); }
      case 'wear': { var e = {}; e[SUB.me || 'outfit'] = ds.id || ''; return busy(W('equip', { equip: e }).then(function (r) { if (act(r)) { D.equip = r.equip; D.me.look.equip = r.equip; D.perk = r.perk; render(); } })); }
      case 'gacha': return busy(W('gacha').then(function (r) { if (act(r)) { burst(r.item ? 'ได้ ' + r.n : '+' + r.xp + ' XP'); refresh(); } }));
      case 'still': { var on = b.checked; document.documentElement.classList.toggle('still', on); try { localStorage.setItem('aw_still', on ? '1' : '0'); } catch (x) {} return; }
      case 'edit': SUB.edit = JSON.parse(JSON.stringify(D.house)); SUB.edit.slots = SUB.edit.slots || []; SUB.pick = null; return render();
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
      case 'donePlay': PLAY = null; return refresh();
      case 'newTeam': return busy(W('teamNew', { name: $('#tname').value }).then(function (r) { if (act(r, 'สร้างทีมแล้ว')) { SUB.league = null; render(); } }));
      case 'joinTeam': return busy(W('teamJoin', { code: $('#tcode').value }).then(function (r) { if (act(r, 'เข้าทีมแล้ว')) { SUB.league = null; render(); } }));
      case 'leaveTeam': if (!confirm('ออกจากทีมใช่ไหม')) return; return busy(W('teamLeave').then(function (r) { if (act(r)) { SUB.league = null; render(); } }));
    }
  });
  function join(code) { code = String(code || '').trim().toUpperCase(); if (code.length < 4) return toast('ใส่รหัสห้อง 4 ตัว'); return busy(W('duelJoin', { code: code }).then(function (r) { if (act(r)) { D.bal = r.bal != null ? r.bal : D.bal; startPlay(r.duel.id); } })); }
  function startPlay(id) { return busy(W('duelPlay', { id: id }).then(function (r) { if (!act(r)) return refresh(); PLAY = { id: id, game: r.game, lang: r.lang, qs: r.qs, sec: r.sec, i: 0, ans: [], t0: Date.now() }; TAB = 'duel'; render(); if (r.game === 'listen') setTimeout(speak, 400); tick(); })); }
  function tick() { if (!PLAY || !PLAY.sec || PLAY.result) return; var left = PLAY.sec - Math.floor((Date.now() - PLAY.t0) / 1000); var t = $('.timer'); if (t) t.textContent = Math.max(0, left) + ' วิ'; if (left <= 0) return submit(); setTimeout(tick, 500); }
  function speak() { if (!PLAY) return; var q = PLAY.qs[PLAY.i]; try { var ss = speechSynthesis; ss.cancel(); var u = new SpeechSynthesisUtterance(q.w); var L = LANGS.filter(function (l) { return l[0] === PLAY.lang; })[0]; u.lang = L ? L[2] : 'en-US'; u.rate = 0.85; ss.speak(u); } catch (e) { toast('เครื่องนี้เล่นเสียงไม่ได้'); } }
  function answer(i) {
    var P = PLAY; if (!P || P.result) return; P.ans[P.i] = i;
    var btn = document.querySelectorAll('.opts button')[i]; if (btn) btn.classList.add('pick');
    setTimeout(function () { if (P.i < P.qs.length - 1) { P.i++; render(); if (P.game === 'listen') speak(); } else submit(); }, reduce ? 0 : 160);
  }
  function submit() { var P = PLAY; if (!P || P.sending) return; P.sending = true; busy(W('duelSubmit', { id: P.id, ans: P.ans, ms: Date.now() - P.t0 }).then(function (r) { if (!act(r)) { PLAY = null; return refresh(); } P.result = r; if (r.duel.status === 'done' && r.duel.result && r.duel.result.winners && r.duel.result.winners.indexOf(D.me.u) >= 0 && !r.duel.result.draw) burst('ชนะ! +' + r.duel.result.prize + ' XP'); render(); })); }

  /* ---------------- เริ่ม ---------------- */
  if (!S || !S.token) { location.href = A.loginUrl('/apps/world.html'); return; }
  var q = new URLSearchParams(location.search); if (q.get('tab')) TAB = q.get('tab');
  refresh().catch(function (e) { if (String(e && e.message) !== 'auth') $('#app').innerHTML = '<p class="center mut" style="padding:40px">เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง</p>'; });
})();
