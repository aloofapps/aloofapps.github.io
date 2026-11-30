/* ต่อคำทอง — เกมต่อคำบนกระดาน (หน้าเว็บ) · คลังคำ SCOWL ดูเครดิตในคู่มือ */
(function () {
  'use strict';
  var A = window.AloofApps, S = A.get(), C = null, G = null, MEAN = {}, VIEW = 'lobby', F = { mode: 'duel', size: 15, rt: true, max: 4, fun: false };
  var PEND = [], SEL = null, SWAP = null, ZOOM = false, BUSY = false, POLL = null, LISTT = null, CHECK = null, TICK = null, LASTV = 0;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString('th-TH'); };
  var VAL = { A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 3, H: 3, I: 1, J: 9, K: 4, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 2, V: 4, W: 3, X: 8, Y: 3, Z: 10 };
  var LAYOUT = { 15: { W3: [[0, 3], [3, 7]], W2: [[1, 1], [2, 2], [4, 4], [5, 5]], L3: [[1, 5], [6, 6]], L2: [[0, 0], [2, 6], [4, 7], [3, 3]] }, 11: { W3: [[0, 2], [2, 5]], W2: [[1, 1], [3, 3]], L3: [[1, 4], [4, 4]], L2: [[0, 0], [2, 2]] } };
  var PRN = { W3: 'คำ×3', W2: 'คำ×2', L3: 'อักษร×3', L2: 'อักษร×2' }, PRS = { W3: 'ค3', W2: 'ค2', L3: 'อ3', L2: 'อ2' };
  var MODE = { solo: 'ท้าทายรายวัน', duel: 'ดวล 1:1', multi: 'หลายคน', team: 'ทีม 2:2' };
  var EMO = ['👍', '😮', '😂', '🔥', '👏', '🤔', 'สู้ๆ', 'เก่งมาก'];

  function premium(n) { var m = {}, L = LAYOUT[n], q = n - 1;
    Object.keys(L).forEach(function (k) { L[k].forEach(function (p) { var a = p[0], b = p[1];
      [[a, b], [b, a], [q - a, b], [b, q - a], [a, q - b], [q - b, a], [q - a, q - b], [q - b, q - a]].forEach(function (x) { m[x[0] * n + x[1]] = k; }); }); });
    m[(q / 2) * n + q / 2] = 'W2'; return m; }
  /* ---------- คลังคำ (โหลดทีละตัวอักษร) ---------- */
  var DICT = {};
  function dictLoad(L) { if (DICT[L]) return DICT[L]; DICT[L] = fetch('/apps/wt/d/' + L + '.txt').then(function (r) { return r.text(); }).then(function (t) { return '\n' + t + '\n'; }).catch(function () { delete DICT[L]; return null; }); return DICT[L]; }
  function isWord(w) { w = w.toLowerCase(); return dictLoad(w[0]).then(function (t) { return t == null ? null : t.indexOf('\n' + w + '\n') >= 0; }); }
  /* ---------- ตรวจและคิดคะแนน (สูตรเดียวกับเซิร์ฟเวอร์) ---------- */
  function evaluate(g, tiles) {
    var n = g.size, B = g.board, at = function (r, c) { return r < 0 || c < 0 || r >= n || c >= n ? null : (B[r * n + c] || null); };
    if (!tiles.length) return { err: '' };
    var put = {}; tiles.forEach(function (t) { put[t.r * n + t.c] = t; });
    var ps = tiles, rows = {}, cols = {}; ps.forEach(function (p) { rows[p.r] = 1; cols[p.c] = 1; });
    var horiz = Object.keys(rows).length === 1 && (ps.length > 1 || at(ps[0].r, ps[0].c - 1) || at(ps[0].r, ps[0].c + 1)), vert = Object.keys(cols).length === 1;
    if (!horiz && !vert) return { err: 'ต้องวางเรียงแถวเดียวกันหรือคอลัมน์เดียวกัน' };
    var cell = function (r, c) { return put[r * n + c] ? put[r * n + c].ch : (at(r, c) ? at(r, c).toUpperCase() : null); };
    var dr = horiz ? 0 : 1, dc = horiz ? 1 : 0, lo = 99, hi = -1; ps.forEach(function (p) { var v = horiz ? p.c : p.r; lo = Math.min(lo, v); hi = Math.max(hi, v); });
    for (var k = lo; k <= hi; k++) { if (!cell(horiz ? ps[0].r : k, horiz ? k : ps[0].c)) return { err: 'ตัวอักษรต้องติดกัน ห้ามเว้นช่อง' }; }
    var empty = B.every(function (x) { return !x; }), mid = (n - 1) / 2;
    if (empty && !put[mid * n + mid]) return { err: 'คำแรกต้องผ่านช่องดาวตรงกลาง' };
    var prem = premium(n);
    var wordAt = function (r, c, wr, wc) { while (cell(r - wr, c - wc)) { r -= wr; c -= wc; } var cs = []; while (cell(r, c)) { cs.push([r, c]); r += wr; c += wc; } return cs; };
    var score = function (cs) { var s = 0, mul = 1, txt = ''; cs.forEach(function (x) { var kk = x[0] * n + x[1], p = put[kk], ch = cell(x[0], x[1]); txt += ch;
        var blank = p ? p.blank : (B[kk] && B[kk] === B[kk].toLowerCase()), v = blank ? 0 : VAL[ch];
        if (p) { var q = prem[kk]; if (q === 'L2') v *= 2; if (q === 'L3') v *= 3; if (q === 'W2') mul *= 2; if (q === 'W3') mul *= 3; } s += v; });
      return { w: txt, pts: s * mul }; };
    var words = [], main = wordAt(ps[0].r, ps[0].c, dr, dc); if (main.length >= 2) words.push(score(main));
    ps.forEach(function (p) { var cw = wordAt(p.r, p.c, dc, dr); if (cw.length >= 2) words.push(score(cw)); });
    if (!words.length) return { err: 'ต้องเป็นคำอย่างน้อย 2 ตัวอักษร' };
    if (!empty) { var touch = main.some(function (x) { return !put[x[0] * n + x[1]]; }) || ps.some(function (p) { return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { return at(p.r + d[0], p.c + d[1]); }); });
      if (!touch) return { err: 'คำใหม่ต้องต่อกับตัวอักษรบนกระดาน' }; }
    var bingo = ps.length === 7 ? (n === 15 ? 50 : 35) : 0;
    return { ok: true, words: words, pts: words.reduce(function (a, w) { return a + w.pts; }, 0) + bingo, bingo: bingo };
  }
  /* ---------- API ---------- */
  function T(wop, extra) { return A.api('wt', Object.assign({ token: S.token, wop: wop }, extra || {})).then(function (r) { if (r && r.auth === false) { A.set(null); location.href = A.loginUrl('/apps/wordtiles.html'); throw new Error('auth'); } return r; }); }
  function toast(m, kind) { var t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function busy(p) { if (BUSY) return Promise.resolve(); BUSY = true; document.body.classList.add('busy'); return p.catch(function () { toast('เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง', 'err'); }).finally(function () { BUSY = false; document.body.classList.remove('busy'); }); }
  function act(r, okMsg) { if (!r || !r.ok) { toast((r && r.msg) || 'ทำไม่สำเร็จ', 'err'); return false; } if (okMsg) toast(okMsg, 'ok'); return true; }
  function me() { return S.user && S.user.username; }

  /* ---------- หน้าล็อบบี้ ---------- */
  function seg(name, opts, cur) { return '<div class="seg">' + opts.map(function (o) { return '<button type="button" data-f="' + name + '" data-v="' + o[0] + '" class="' + (String(cur) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function vLobby() {
    var games = (C && C.games) || [], mine = games.filter(function (g) { return g.status !== 'done'; }), done = games.filter(function (g) { return g.status === 'done'; });
    var row = function (g) { var myTurn = g.status === 'play' && g.turn === me();
      var sc = g.mode === 'team' ? teamScores(g).join(' : ') : g.players.map(function (p) { return esc(p.name) + ' ' + p.score; }).join(' · ');
      var st = g.status === 'open' ? 'รอคนเข้า ' + g.players.length + '/' + g.max + ' · รหัส ' + g.code : g.status === 'play' ? (myTurn ? 'ถึงตาคุณ' : 'ตาของ ' + esc(nameOf(g, g.turn))) : resultTxt(g);
      return '<button type="button" class="gm' + (myTurn ? ' my' : '') + '" data-open="' + g.id + '"><span><b>' + MODE[g.mode] + ' · ' + g.size + '×' + g.size + (g.rt ? ' · เรียลไทม์' : '') + '</b><small>' + sc + '</small></span><em>' + st + '</em></button>'; };
    var create = '<section class="card"><h3>สร้างห้องใหม่</h3>' +
      '<div class="lbl">โหมด</div>' + seg('mode', [['duel', 'ดวล 1:1'], ['multi', 'หลายคน 3–4'], ['team', 'ทีม 2:2']], F.mode) +
      (F.mode === 'multi' ? '<div class="lbl">จำนวนผู้เล่นสูงสุด</div>' + seg('max', [[3, '3 คน'], [4, '4 คน']], F.max) : '') +
      '<div class="lbl">ขนาดกระดาน</div>' + seg('size', [[11, '11×11 เกมสั้น'], [15, '15×15 มาตรฐาน']], F.size) +
      '<div class="lbl">ความเร็ว</div>' + seg('rt', [['1', 'เรียลไทม์ ตาละ 2 นาที'], ['0', 'ตามสะดวก ตาละ 24 ชม.']], F.rt ? '1' : '0') +
      '<label class="chk"><input type="checkbox" data-f="fun"' + (F.fun ? ' checked' : '') + '> เล่นเพื่อสนุก ไม่มีค่าเข้า</label>' +
      '<p class="mut">' + (F.fun ? 'ไม่เสีย XP ไม่มีรางวัล เล่นได้ทุกเลเวล' : 'ค่าเข้า ' + ((C && C.fee) || 150) + ' XP ต่อคน (เลเวล ' + ((C && C.lv) || 6) + ' ขึ้นไป) · ผู้ชนะได้ 90% ของกองกลาง · เสมอคืนค่าเข้า') + '</p>' +
      '<button type="button" class="cta" data-act="new">สร้างห้อง</button></section>';
    var solo = '<section class="card goldc"><h3>ท้าทายรายวัน (เล่นคนเดียว)</h3><p class="mut">ทุกคนได้ชุดตัวอักษรเดียวกันในวันนั้น ทำคะแนนให้สูงสุดใน ' + ((C && C.soloTurns) || 10) + ' ตา แล้วดูอันดับกับเพื่อน</p>' +
      '<div class="grid2"><button type="button" class="cta ghost" data-act="solo" data-size="11">11×11</button><button type="button" class="cta" data-act="solo" data-size="15">15×15</button></div>' +
      (C && C.daily && C.daily.top.length ? '<h4>อันดับวันนี้ (15×15)</h4>' + C.daily.top.slice(0, 5).map(function (x, i) { return '<div class="row"><span>' + (i + 1) + '. ' + esc(x.name) + '</span><b>' + x.score + '</b></div>'; }).join('') : '') + '</section>';
    var join = '<section class="card"><h3>เข้าห้องด้วยรหัส</h3><div class="joinrow"><input id="code" maxlength="4" autocapitalize="characters" placeholder="รหัส 4 ตัว" inputmode="text"><button type="button" class="cta sm" data-act="join">เข้า</button></div></section>';
    return '<button type="button" class="guide-btn" data-view="guide">📖 อ่านคู่มือการเล่น</button>' +
      (mine.length ? '<section class="card"><h3>เกมของฉัน</h3>' + mine.map(row).join('') + '</section>' : '') + solo + create + join +
      (done.length ? '<section class="card"><h3>เกมที่จบแล้ว</h3>' + done.map(row).join('') + '</section>' : '');
  }
  function nameOf(g, u) { var p = g.players.filter(function (x) { return x.u === u; })[0]; return p ? p.name : u; }
  function teamScores(g) { return [0, 1].map(function (t) { return g.players.filter(function (p) { return p.team === t; }).reduce(function (a, p) { return a + p.score; }, 0); }); }
  function resultTxt(g) { var r = g.result || {}; if (g.mode === 'solo') return 'ได้ ' + (r.score || 0) + ' แต้ม'; if (r.draw) return 'เสมอ';
    return (r.winners || []).indexOf(me()) >= 0 ? 'ชนะ' + (r.prize ? ' +' + r.prize + ' XP' : '') : 'แพ้'; }

  /* ---------- หน้ากระดาน ---------- */
  function vGame() {
    var g = G, n = g.size, prem = premium(n), myTurn = g.status === 'play' && g.turn === me();
    var last = {}; var lm = (g.moves || []).filter(function (m) { return m.type === 'play'; }).pop(); if (lm) lm.tiles.forEach(function (t) { last[t[0] * n + t[1]] = 1; });
    var pend = {}; PEND.forEach(function (p) { pend[p.r * n + p.c] = p; });
    var cs = ZOOM ? 36 : Math.floor((Math.min(window.innerWidth, 520) - 28 - (n - 1)) / n);
    var cells = ''; for (var i = 0; i < n * n; i++) { var ch = g.board[i], p = pend[i], q = prem[i], r = Math.floor(i / n), c = i % n, star = r === (n - 1) / 2 && c === (n - 1) / 2;
      if (ch) cells += '<div class="cl t' + (last[i] ? ' last' : '') + '">' + ch.toUpperCase() + '<i>' + (ch === ch.toLowerCase() ? '' : VAL[ch]) + '</i></div>';
      else if (p) cells += '<button type="button" class="cl t pend" data-back="' + i + '">' + p.ch + '<i>' + (p.blank ? '' : VAL[p.ch]) + '</i></button>';
      else cells += '<button type="button" class="cl ' + (q ? q : '') + (star ? ' star' : '') + '" data-cell="' + i + '">' + (star ? '★' : q ? PRS[q] : '') + '</button>'; }
    var board = '<div class="bwrap' + (ZOOM ? ' zoom' : '') + '"><div class="board" style="grid-template-columns:repeat(' + n + ',' + cs + 'px);grid-auto-rows:' + cs + 'px;font-size:' + Math.max(10, Math.round(cs * 0.5)) + 'px">' + cells + '</div></div>';
    var players = g.mode === 'team' ? [0, 1].map(function (t) { var ps = g.players.filter(function (p) { return p.team === t; });
        return '<div class="tm t' + t + '"><small>ทีม' + (t ? 'ชมพู' : 'ฟ้า') + ' · ' + ps.map(function (p) { return esc(p.name) + (p.u === g.turn ? ' ●' : ''); }).join(' + ') + '</small><b>' + teamScores(g)[t] + '</b></div>'; }).join('')
      : g.players.map(function (p) { return '<div class="tm' + (p.u === g.turn && g.status === 'play' ? ' on' : '') + (p.resigned ? ' out' : '') + '"><small>' + esc(p.name) + (p.u === me() ? ' (คุณ)' : '') + '</small><b>' + p.score + '</b></div>'; }).join('');
    var info = g.status === 'open' ? '<section class="card goldc center"><h3>รอเพื่อนเข้าห้อง ' + g.players.length + '/' + g.max + '</h3><div class="code">' + g.code + '</div><p class="mut">ส่งรหัสนี้ให้เพื่อน แล้วให้เพื่อนกด "เข้าห้องด้วยรหัส"' + (g.mode === 'team' ? ' · ครบ 4 คนเริ่มเอง ระบบจัดทีมสลับกัน' : g.mode === 'duel' ? ' · ครบ 2 คนเริ่มเอง' : '') + '</p>' +
        '<button type="button" class="cta ghost" data-act="share">ส่งรหัสให้เพื่อน</button>' + (g.host === me() ? (g.mode === 'multi' && g.players.length >= 2 ? '<button type="button" class="cta" data-act="start">เริ่มเลย (' + g.players.length + ' คน)</button>' : '') + '<button type="button" class="cta ghost" data-act="cancel">ยกเลิกห้อง</button>' : '') + '</section>' : '';
    var status = g.status === 'play' ? (myTurn ? '<b class="gold-t">ถึงตาคุณ!</b>' : 'ตาของ ' + esc(nameOf(g, g.turn))) + '<span id="clock">' + clockTxt() + '</span>' : g.status === 'done' ? '<b>' + resultTxt(g) + '</b>' : '';
    var rack = g.rack.map(function (ch, i) { var used = PEND.some(function (p) { return p.ri === i; }); if (used) return '<span class="rt ghost"></span>';
      var sw = SWAP && SWAP[i]; return '<button type="button" class="rt' + (SEL === i ? ' sel' : '') + (sw ? ' sw' : '') + '" data-rack="' + i + '">' + (ch === '?' ? '★' : ch) + '<i>' + (ch === '?' ? '0' : VAL[ch]) + '</i></button>'; }).join('');
    var ctrl = '';
    if (g.status === 'play' && g.players.some(function (p) { return p.u === me(); })) {
      if (SWAP) ctrl = '<p class="mut center">แตะตัวที่อยากเปลี่ยน แล้วกดยืนยัน (เสียตานี้)</p><div class="grid2"><button type="button" class="cta ghost" data-act="swapCancel">ยกเลิก</button><button type="button" class="cta" data-act="swapGo">สลับ ' + Object.keys(SWAP).length + ' ตัว</button></div>';
      else ctrl = '<div id="preview" class="preview">' + (PEND.length ? 'กำลังตรวจ…' : myTurn ? 'แตะตัวอักษรในถาด แล้วแตะช่องบนกระดานเพื่อวาง' : 'รอเพื่อนลงคำ…') + '</div>' +
        '<div class="acts"><button type="button" class="cta" data-act="play"' + (myTurn && PEND.length ? '' : ' disabled') + '>ส่งคำ</button><button type="button" class="mini" data-act="recall">เก็บคืน</button><button type="button" class="mini" data-act="shuffle">สลับลำดับ</button></div>' +
        '<div class="acts"><button type="button" class="mini" data-act="swap"' + (myTurn ? '' : ' disabled') + '>เปลี่ยนตัว</button><button type="button" class="mini" data-act="pass"' + (myTurn ? '' : ' disabled') + '>ผ่าน</button><button type="button" class="mini" data-act="zoom">' + (ZOOM ? 'ย่อกระดาน' : 'ขยายกระดาน') + '</button><button type="button" class="mini red" data-act="resign">ยอมแพ้</button></div>';
    }
    var emo = g.mode !== 'solo' && g.status !== 'done' ? '<div class="emo">' + EMO.map(function (e, i) { return '<button type="button" data-emo="' + i + '">' + e + '</button>'; }).join('') + '</div>' + ((g.emotes || []).slice(-3).map(function (e) { return '<small class="mut">' + esc(nameOf(g, e.u)) + ': ' + esc(e.e) + '</small>'; }).join(' · ')) : '';
    var log = (g.moves || []).slice().reverse().slice(0, 12).map(function (m) { var who = esc(nameOf(g, m.u));
      if (m.type === 'play') return '<div class="mv"><span>' + who + '</span><span>' + m.words.map(function (w) { var mm = MEAN[w.w.toLowerCase()]; return '<b>' + w.w + '</b> ' + w.pts + (mm ? ' <small>' + esc(mm) + '</small>' : ''); }).join(' · ') + (m.bingo ? ' <em>ครบ 7 ตัว +' + m.bingo + '</em>' : '') + '</span><b>+' + m.pts + '</b></div>';
      return '<div class="mv"><span>' + who + '</span><span class="mut">' + ({ pass: 'ผ่าน', swap: 'เปลี่ยน ' + m.n + ' ตัว', timeout: 'หมดเวลา ข้ามตา', resign: 'ยอมแพ้' }[m.type] || '') + '</span><b></b></div>'; }).join('');
    var head = '<div class="ghead"><button type="button" class="mini" data-view="lobby">← ห้องเกม</button><span>' + MODE[g.mode] + ' · ' + n + '×' + n + (g.rt ? ' · เรียลไทม์' : ' · ตามสะดวก') + '</span><span class="mut">ถุง ' + g.bag + (g.mode === 'solo' ? ' · ตา ' + Math.min(g.soloTurns + 1, g.soloMax) + '/' + g.soloMax : '') + '</span></div>';
    return head + info + '<div class="players">' + players + '</div><div class="status">' + status + '</div>' + board +
      '<div class="legend">' + Object.keys(PRN).map(function (k) { return '<span><em class="' + k + '"></em>' + PRN[k] + '</span>'; }).join('') + '<span>★ จุดเริ่ม</span></div>' +
      (g.rack.length && g.status !== 'done' ? '<div class="rack">' + rack + '</div>' : '') + ctrl + emo +
      (g.status === 'done' ? endCard() : '') + (log ? '<section class="card"><h3>คำที่ลงแล้ว</h3>' + log + '</section>' : '');
  }
  function endCard() { var g = G, r = g.result || {}, words = {}; (g.moves || []).forEach(function (m) { (m.words || []).forEach(function (w) { words[w.w] = 1; }); });
    return '<section class="card goldc center"><h2>' + resultTxt(g) + '</h2>' + (g.mode === 'team' ? '<p>ทีมฟ้า ' + teamScores(g)[0] + ' : ' + teamScores(g)[1] + ' ทีมชมพู</p>' : '') +
      '<h4>ศัพท์จากเกมนี้</h4><div class="wl">' + Object.keys(words).map(function (w) { var mm = MEAN[w.toLowerCase()]; return '<span><b>' + w + '</b>' + (mm ? ' ' + esc(mm) : '') + '</span>'; }).join('') + '</div>' +
      '<button type="button" class="cta" data-view="lobby">กลับห้องเกม</button></section>'; }
  function clockTxt() { if (!G || G.status !== 'play' || G.mode === 'solo') return ''; var s = Math.max(0, Math.floor((new Date(G.deadline) - Date.now()) / 1000));
    return G.rt ? ' · เหลือ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : ' · เหลือ ' + Math.ceil(s / 3600) + ' ชม.'; }

  /* ---------- คู่มือการเล่น ---------- */
  function vGuide() {
    var vals = Object.keys(VAL).map(function (k) { return '<span class="rt small">' + k + '<i>' + VAL[k] + '</i></span>'; }).join('');
    var sec = function (n, t, body) { return '<section class="card guide"><h3><span class="num">' + n + '</span>' + t + '</h3>' + body + '</section>'; };
    return '<div class="ghead"><button type="button" class="mini" data-view="lobby">← ห้องเกม</button><span>คู่มือการเล่น ต่อคำทอง</span><span></span></div>' +
      sec(1, 'เป้าหมายของเกม', '<p>ผลัดกันวางตัวอักษรบนกระดานให้เป็นคำภาษาอังกฤษที่ไขว้กันเหมือนครอสเวิร์ด ทุกคำที่วางได้คะแนน ใครมีคะแนนรวมมากที่สุดตอนจบเกมเป็นผู้ชนะ</p>') +
      sec(2, 'เลือกแบบที่จะเล่น', '<ul><li><b>ท้าทายรายวัน</b> เล่นคนเดียว 10 ตา ทุกคนได้ตัวอักษรชุดเดียวกันในวันนั้น เทียบอันดับกับเพื่อน</li><li><b>ดวล 1:1</b> สองคนผลัดกันลง</li><li><b>หลายคน</b> 3–4 คน ผลัดกันลงตามลำดับ</li><li><b>ทีม 2:2</b> สองทีม ทีมละ 2 คน ลงสลับกันทีละทีม คะแนนของสองคนในทีมรวมกัน</li></ul>' +
        '<p><b>กระดาน 11×11</b> เกมสั้น ตัวอักษรในถุง 67 ตัว · <b>15×15</b> เกมมาตรฐาน ตัวอักษร 100 ตัว</p><p><b>เรียลไทม์</b> ทุกคนเปิดเกมพร้อมกัน ตาละ 2 นาที หน้าจออัปเดตเองภายในไม่กี่วินาที · <b>ตามสะดวก</b> ตาละไม่เกิน 24 ชั่วโมง ลงคำแล้วปิดแอปได้ ถึงตาเมื่อไหร่ค่อยเข้ามาเล่น</p>') +
      sec(3, 'วิธีลงคำทีละขั้น', '<ol><li>ดูตัวอักษร 7 ตัวในถาดด้านล่างกระดาน</li><li>แตะตัวอักษรในถาด (ตัวจะยกขึ้น) แล้วแตะช่องว่างบนกระดานเพื่อวาง</li><li>ทำซ้ำจนได้คำ ถ้าวางผิดแตะตัวบนกระดานเพื่อเก็บคืน หรือกด "เก็บคืน" ทั้งหมด</li><li>ใต้กระดานจะบอกทันทีว่าเป็นคำที่ถูกไหม และได้กี่แต้ม</li><li>กด <b>ส่งคำ</b> ระบบให้ตัวอักษรใหม่จนครบ 7 ตัว แล้วถึงตาคนต่อไป</li></ol>') +
      sec(4, 'กติกาการวาง', '<ul><li>คำแรกของเกมต้องผ่านช่อง <b>★ ตรงกลาง</b> และยาวอย่างน้อย 2 ตัว</li><li>ทุกตาวางเป็นแถวเดียวกัน (แนวนอน) หรือคอลัมน์เดียวกัน (แนวตั้ง) เท่านั้น</li><li>ตัวที่วางต้องติดกัน ห้ามเว้นช่องว่าง (ช่องที่มีตัวอักษรอยู่แล้วนับรวมได้)</li><li>คำใหม่ต้องต่อหรือไขว้กับตัวอักษรที่อยู่บนกระดานแล้ว</li><li>ทุกคำที่เกิดขึ้น ทั้งคำหลักและคำที่ไขว้ ต้องมีในคลังคำ ถ้ามีคำผิดระบบจะไม่รับ และให้แก้ใหม่โดยไม่เสียตา</li><li>ชื่อคน ชื่อสถานที่ และคำย่อ ใช้ไม่ได้</li></ul>') +
      sec(5, 'ช่องพิเศษ', '<div class="legend big">' + Object.keys(PRN).map(function (k) { return '<span><em class="' + k + '"></em>' + PRN[k] + '</span>'; }).join('') + '</div><ul><li><b>อักษร×2 / ×3</b> คูณแต้มเฉพาะตัวอักษรที่วางบนช่องนั้น</li><li><b>คำ×2 / ×3</b> คูณแต้มทั้งคำ ถ้าคำเดียวโดนสองช่องก็คูณทั้งสองช่อง</li><li>ช่องพิเศษใช้ได้ครั้งเดียว คือตาที่มีคนวางทับเท่านั้น</li><li>ช่อง ★ ตรงกลางนับเป็นคำ×2</li></ul>') +
      sec(6, 'การนับคะแนน', '<p>ตัวอักษรแต่ละตัวมีแต้มตามตัวเลขมุมขวาล่าง ตัวที่ใช้บ่อยได้น้อย ตัวที่ใช้ยากได้มาก</p><div class="vals">' + vals + '</div>' +
        '<ul><li><b>★ ตัวว่าง</b> เลือกเป็นตัวอะไรก็ได้ตอนวาง แต่ได้ 0 แต้ม</li><li>ถ้าวางแล้วเกิดหลายคำในตาเดียว ได้แต้มทุกคำรวมกัน</li><li><b>ใช้ครบ 7 ตัวในตาเดียว</b> ได้โบนัส +50 (กระดาน 11×11 ได้ +35)</li></ul><p class="ex">ตัวอย่าง: วาง CAT ผ่านช่อง ★ → C3 + A1 + T1 = 5 × 2 (คำ×2) = <b>10 แต้ม</b></p>') +
      sec(7, 'เปลี่ยนตัว ผ่าน และหมดเวลา', '<ul><li><b>เปลี่ยนตัว</b> คืนตัวที่ไม่ชอบกลับถุงแล้วจับใหม่ เสียตานั้นไป (ทำได้เมื่อในถุงเหลือ 7 ตัวขึ้นไป)</li><li><b>ผ่าน</b> ไม่ลงคำในตานี้</li><li><b>หมดเวลา</b> ระบบผ่านตาให้อัตโนมัติ</li><li><b>ยอมแพ้</b> ออกจากเกม ถ้าเป็นโหมดทีม เพื่อนร่วมทีมยังเล่นต่อได้</li></ul>') +
      sec(8, 'เกมจบเมื่อไหร่', '<ul><li>ตัวอักษรในถุงหมด และมีคนลงจนถาดว่าง: คนนั้นได้แต้มของตัวที่เหลือในถาดคนอื่นเพิ่ม ส่วนคนอื่นถูกหักแต้มตัวที่เหลือ</li><li>ทุกคนผ่าน เปลี่ยนตัว หรือหมดเวลาติดกันครบ 2 รอบ: ทุกคนถูกหักแต้มตัวที่เหลือในถาด</li><li>ท้าทายรายวัน: ครบ 10 ตา</li></ul>') +
      sec(9, 'XP และรางวัล', '<ul><li><b>เล่นเพื่อสนุก</b> ไม่เสีย XP เล่นได้ทุกเลเวล</li><li><b>แบบมีค่าเข้า</b> คนละ ' + ((C && C.fee) || 150) + ' XP (เลเวล ' + ((C && C.lv) || 6) + ' ขึ้นไป) ผู้ชนะได้ 90% ของกองกลาง อีก 10% เข้ากองทุนอีเวนต์ ถ้าเสมอคืนค่าเข้าทุกคน</li><li>โหมดทีม ทีมที่ชนะแบ่งรางวัลกันคนละครึ่ง</li><li>ท้าทายรายวันไม่มีค่าเข้า ได้ขึ้นตารางอันดับประจำวัน</li></ul>') +
      sec(10, 'เคล็ดลับ', '<ul><li>คำสั้นๆ ที่วางบนช่องคำ×3 มักได้แต้มมากกว่าคำยาว</li><li>ตัว J Q X Z แต้มสูง ลองวางบนช่องอักษร×2 หรือ×3</li><li>เติม S ท้ายคำเดิมทำให้ได้แต้มคำเดิมอีกรอบ</li><li>ดูความหมายภาษาไทยของคำในรายการ "คำที่ลงแล้ว" เพื่อจำศัพท์ใหม่</li></ul>') +
      '<p class="mut center credit">คลังคำ ~61,000 คำจาก SCOWL © 2000–2016 Kevin Atkinson ใช้ตามสัญญาอนุญาตของผู้จัดทำ (<a href="/apps/wt/d/COPYRIGHT-SCOWL.txt">อ่านประกาศ</a>) · ต่อคำทองเป็นเกมที่ Aloof Apps ออกแบบเอง ไม่เกี่ยวข้องกับเกมกระดานยี่ห้อใด</p>';
  }

  /* ---------- วาดหน้า ---------- */
  function render() {
    var body = VIEW === 'guide' ? vGuide() : VIEW === 'game' && G ? vGame() : vLobby();
    $('#app').innerHTML = '<header class="top"><a class="mini" href="/apps/world.html">← World</a><b>ต่อคำทอง</b><button type="button" class="mini" data-view="guide">คู่มือ</button></header><main>' + body + '</main>';
    if (VIEW === 'game') { runCheck(); }
  }
  function runCheck() {
    var el = $('#preview'); if (!el || !PEND.length || !G) return; var e = evaluate(G, PEND);
    if (!e.ok) { el.innerHTML = '<span class="bad">' + esc(e.err) + '</span>'; return; }
    var id = Date.now(); CHECK = id; el.textContent = 'กำลังตรวจคำ…';
    Promise.all(e.words.map(function (w) { return isWord(w.w); })).then(function (res) { if (CHECK !== id) return; var el2 = $('#preview'); if (!el2) return;
      var bad = e.words.filter(function (w, i) { return res[i] === false; });
      el2.innerHTML = bad.length ? '<span class="bad">ไม่มีคำนี้ในคลังคำ: ' + bad.map(function (w) { return w.w; }).join(', ') + '</span>'
        : e.words.map(function (w) { return '<b>' + w.w + '</b> ' + w.pts; }).join(' + ') + (e.bingo ? ' + ครบ 7 ตัว ' + e.bingo : '') + ' = <b class="gold-t">' + e.pts + ' แต้ม</b>'; });
  }
  /* ---------- ซิงก์เกือบเรียลไทม์: เช็กเวอร์ชันทุก 2.5 วิ (โหลดทั้งเกมเมื่อมีอะไรเปลี่ยน) ---------- */
  function startPoll() {
    stopPoll(); if (!G || G.status === 'done') return;
    var every = G.rt || G.status === 'open' ? 2500 : 10000;
    POLL = setInterval(function () { if (document.hidden || BUSY || !G) return;
      A.api('wtPoll', { id: G.id }).then(function (r) { if (r && r.v && r.v !== LASTV) openGame(G.id, true); }).catch(function () {}); }, every);
    TICK = setInterval(function () { var c = $('#clock'); if (c) c.textContent = clockTxt(); }, 1000);
  }
  function stopPoll() { if (POLL) clearInterval(POLL); if (TICK) clearInterval(TICK); POLL = TICK = null; }
  function openGame(id, quiet) {
    var p = T('get', { id: id }).then(function (r) { if (!act(r)) return; var was = G && G.id === id ? G.turn : null; G = r.game; MEAN = r.meanings || {}; LASTV = G.v;
      if (!quiet) { PEND = []; SEL = null; SWAP = null; } else if (G.turn !== me()) { PEND = []; SEL = null; }
      VIEW = 'game'; render(); startPoll(); if (quiet && was !== G.turn && G.turn === me() && G.status === 'play') { toast('ถึงตาคุณแล้ว!', 'ok'); try { navigator.vibrate && navigator.vibrate(120); } catch (e) {} } });
    return quiet ? p : busy(p);
  }
  function loadLobby() { return T('list').then(function (r) { if (!act(r)) return; C = Object.assign(C || {}, r);
      return T('daily', { size: 15 }).then(function (d) { if (d && d.ok) C.daily = d; }); }).then(function () { if (VIEW === 'lobby') render(); }); }

  /* ---------- การแตะ ---------- */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button, a[data-view], input[type=checkbox]'); if (!b) return; var ds = b.dataset || {};
    if (ds.view) { ev.preventDefault(); VIEW = ds.view; if (VIEW === 'lobby') { stopPoll(); G = null; loadLobby(); } render(); window.scrollTo(0, 0); return; }
    if (ds.f) { var v = b.type === 'checkbox' ? b.checked : ds.v; if (ds.f === 'size' || ds.f === 'max') v = +v; if (ds.f === 'rt') v = v === '1'; F[ds.f] = v; return render(); }
    if (ds.open) return openGame(ds.open);
    if (ds.rack != null) { var i = +ds.rack; if (SWAP) { if (SWAP[i]) delete SWAP[i]; else SWAP[i] = 1; return render(); } SEL = SEL === i ? null : i; return render(); }
    if (ds.cell != null) { if (!G || G.turn !== me() || SEL == null) { if (G && G.turn === me()) toast('แตะตัวอักษรในถาดก่อน'); return; }
      var k = +ds.cell, ch = G.rack[SEL], put = function (letter, blank) { PEND.push({ r: Math.floor(k / G.size), c: k % G.size, ch: letter, blank: blank, ri: SEL }); SEL = null; render(); };
      if (ch === '?') return pickBlank(put); return put(ch, false); }
    if (ds.back != null) { var kk = +ds.back; PEND = PEND.filter(function (p) { return p.r * G.size + p.c !== kk; }); return render(); }
    if (ds.emo != null) { T('emote', { id: G.id, i: +ds.emo }).then(function () { toast('ส่ง ' + EMO[+ds.emo] + ' แล้ว', 'ok'); }); return; }
    switch (ds.act) {
      case 'new': return busy(T('new', { mode: F.mode, size: F.size, rt: F.rt, max: F.max, fun: F.fun }).then(function (r) { if (act(r)) { G = r.game; LASTV = G.v; VIEW = 'game'; PEND = []; render(); startPoll(); } }));
      case 'solo': return busy(T('new', { mode: 'solo', size: +ds.size }).then(function (r) { if (act(r)) { G = r.game; LASTV = G.v; VIEW = 'game'; PEND = []; render(); } }));
      case 'join': { var code = ($('#code').value || '').trim().toUpperCase(); if (code.length !== 4) return toast('ใส่รหัส 4 ตัว'); return busy(T('join', { code: code }).then(function (r) { if (act(r)) openGame(r.game.id); })); }
      case 'start': return busy(T('start', { id: G.id }).then(function (r) { if (act(r)) openGame(G.id); }));
      case 'cancel': if (!confirm('ยกเลิกห้องนี้? คืนค่าเข้าให้ทุกคน')) return; return busy(T('cancel', { id: G.id }).then(function (r) { if (act(r, 'ยกเลิกแล้ว')) { VIEW = 'lobby'; G = null; stopPoll(); loadLobby(); } }));
      case 'share': { var txt = 'มาเล่นต่อคำทองกัน! รหัสห้อง ' + G.code + ' https://aloofapps.github.io/apps/wordtiles.html'; if (navigator.share) navigator.share({ text: txt }).catch(function () {}); else { try { navigator.clipboard.writeText(txt); toast('คัดลอกแล้ว', 'ok'); } catch (e) {} } return; }
      case 'recall': PEND = []; SEL = null; return render();
      case 'shuffle': { if (PEND.length) return toast('เก็บคืนก่อนแล้วค่อยสลับลำดับ'); for (var a = G.rack.length - 1; a > 0; a--) { var j = Math.floor(Math.random() * (a + 1)), t = G.rack[a]; G.rack[a] = G.rack[j]; G.rack[j] = t; } SEL = null; return render(); }
      case 'zoom': ZOOM = !ZOOM; return render();
      case 'play': { var e = evaluate(G, PEND); if (!e.ok) return toast(e.err || 'ยังไม่ได้วางตัวอักษร', 'err');
        return busy(T('play', { id: G.id, tiles: PEND.map(function (p) { return { r: p.r, c: p.c, ch: p.ch, blank: p.blank }; }) }).then(function (r) {
          if (!act(r)) return; toast('+' + r.pts + ' แต้ม · ' + r.words.map(function (w) { return w.w; }).join(', '), 'ok'); G = r.game; MEAN = r.meanings || MEAN; LASTV = G.v; PEND = []; SEL = null; render(); startPoll(); })); }
      case 'pass': if (!confirm('ผ่านตานี้?')) return; return busy(T('pass', { id: G.id }).then(function (r) { if (act(r)) { G = r.game; LASTV = G.v; PEND = []; render(); startPoll(); } }));
      case 'swap': PEND = []; SEL = null; SWAP = {}; return render();
      case 'swapCancel': SWAP = null; return render();
      case 'swapGo': { var letters = Object.keys(SWAP).map(function (i) { return G.rack[+i]; }); if (!letters.length) return toast('เลือกตัวที่จะเปลี่ยนก่อน');
        return busy(T('swap', { id: G.id, letters: letters }).then(function (r) { if (act(r, 'เปลี่ยนตัวแล้ว')) { G = r.game; LASTV = G.v; SWAP = null; render(); startPoll(); } })); }
      case 'resign': if (!confirm('ยอมแพ้เกมนี้?' + (G.fee ? ' ค่าเข้าจะไม่ได้คืน' : ''))) return; return busy(T('resign', { id: G.id }).then(function (r) { if (act(r)) { G = r.game; LASTV = G.v; render(); } }));
    }
  });
  function pickBlank(cb) {
    var d = document.createElement('div'); d.className = 'modal';
    d.innerHTML = '<div class="sheet"><h3>ตัวว่าง ★ จะเป็นตัวอะไร</h3><div class="az">' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (c) { return '<button type="button" data-bl="' + c + '">' + c + '</button>'; }).join('') + '</div><button type="button" class="cta ghost" data-bl="">ยกเลิก</button></div>';
    d.addEventListener('click', function (e) { var x = e.target.closest('[data-bl]'); if (!x) return; d.remove(); if (x.dataset.bl) cb(x.dataset.bl, true); }); document.body.appendChild(d);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && VIEW === 'game' && G) openGame(G.id, true); else if (!document.hidden && VIEW === 'lobby') loadLobby(); });

  /* ---------- เริ่ม ---------- */
  if (!S || !S.token) { location.href = A.loginUrl('/apps/wordtiles.html'); return; }
  var q = new URLSearchParams(location.search);
  if (q.get('guide')) VIEW = 'guide';
  render(); loadLobby().then(function () { if (q.get('g')) openGame(q.get('g')); });
  LISTT = setInterval(function () { if (VIEW === 'lobby' && !document.hidden) loadLobby(); }, 20000);
})();
