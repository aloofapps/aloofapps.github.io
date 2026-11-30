/* ห้องแปลภาษา — พิมพ์/พูดไทย แปลเป็นภาษาที่กำลังเรียน (โหมดแชต) และโหมดล่ามคุยสองฝั่ง
   ชั้นที่ 1: ค้นประโยคจากบทเรียน (ตรวจแล้ว มีคำอ่านไทย) · ชั้นที่ 2: แปลอัตโนมัติผ่านเซิร์ฟเวอร์ (Google แปลภาษา ฟรี มีโควตาต่อวัน) */
(function(){
const SKEY='es_tr_msgs_',CKEY='es_tr_cache';
const TAPS={en:'Tap the mic and speak English',zh:'点击麦克风说中文',ja:'マイクを押して日本語で話してください',fr:'Touchez le micro et parlez français',ko:'마이크를 누르고 한국어로 말하세요'};
const THEIR={en:'Your side',zh:'您这边',ja:'あなた側',fr:'Votre côté',ko:'상대방'};
let MODE='chat',MSGS=[],BANK=null,BANKL='',liveT=null,liveSeq=0,busy=false;
const st=document.createElement('style');st.textContent=`
.trw{display:flex;flex-direction:column;gap:10px;margin:8px 0 120px}
.trme{align-self:flex-end;background:#534AB7;color:#fff;border-radius:16px 16px 4px 16px;padding:9px 13px;max-width:85%;font-size:16px;white-space:pre-wrap}
.trbot{align-self:flex-start;background:#fff;border:1.5px solid #CECBF6;border-radius:16px 16px 16px 4px;padding:11px 13px;width:92%;max-width:560px}
.trbot .tx{font-size:19px;font-weight:700;color:#1d1b33;margin-top:4px;word-break:break-word}
.trbot .rr{color:#534AB7;font-size:15px;margin-top:2px}.trbot .py{color:#6B6890;font-size:14px}
.trsrc{display:inline-flex;gap:4px;align-items:center;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:600}
.trw2{display:inline-block;background:#EEEDFE;color:#3C3489;border-radius:7px;padding:2px 7px;margin:4px 4px 0 0;font-size:13px}
.trbt{display:inline-flex;align-items:center;gap:4px;border:1.5px solid #CECBF6;background:#fff;color:#534AB7;border-radius:10px;padding:5px 10px;font:inherit;font-size:13px;margin:8px 6px 0 0;cursor:pointer}
.trbt.on{background:#FAEEDA;border-color:#EF9F27;color:#633806}
.trbar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1.5px solid #EEEDFE;padding:8px 10px calc(8px + env(safe-area-inset-bottom));z-index:30}
.trbar .in{max-width:720px;margin:0 auto}.trlive{font-size:13px;color:#6B6890;min-height:18px;margin:0 4px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.trrow{display:flex;gap:8px;align-items:flex-end}.trrow textarea{flex:1;border:1.5px solid #CECBF6;border-radius:20px;padding:9px 14px;font:inherit;font-size:16px;resize:none;max-height:110px;min-height:42px}
.trmic{width:44px;height:44px;border-radius:50%;border:0;background:#EF9F27;color:#fff;font-size:20px;flex:none;cursor:pointer}.trmic.rec{background:#D85A30;animation:trp 1s infinite}
.trsend{width:44px;height:44px;border-radius:50%;border:0;background:#534AB7;color:#fff;font-size:18px;flex:none;cursor:pointer}
@keyframes trp{50%{transform:scale(1.08)}}
.trmode{display:flex;gap:6px;margin:6px 0}.trmode button{flex:1;border:1.5px solid #CECBF6;background:#fff;border-radius:12px;padding:8px;font:inherit;font-weight:600;color:#534AB7;cursor:pointer}.trmode button.on{background:#534AB7;color:#fff;border-color:#534AB7}
.trip{display:flex;flex-direction:column;min-height:calc(100vh - 170px);border-radius:18px;overflow:hidden;border:1.5px solid #CECBF6}
.trip .top{background:#26215C;color:#fff;transform:rotate(180deg);flex:1;padding:16px;display:flex;flex-direction:column;gap:8px}
.trip .bot{background:#fff;flex:1;padding:16px;display:flex;flex-direction:column;gap:8px}
.trip .big{font-size:24px;font-weight:700;line-height:1.35;word-break:break-word}.trip .lab{font-size:12px;opacity:.75}
.trip .mid{text-align:center;font-size:12px;color:#6B6890;padding:5px;border-top:1.5px dashed #CECBF6;border-bottom:1.5px dashed #CECBF6;background:#F9F8FF}
.trip .row2{display:flex;gap:8px;align-items:center;margin-top:auto}`;document.head.appendChild(st);

/* ---------- ตัวช่วย ---------- */
const $=s=>document.querySelector(s);
const thClean=s=>String(s||'').replace(/[\s\u200b?!.,"'“”‘’…:;()\-]/g,'');
function thNorm(s){let t=thClean(s);for(let k=0;k<3;k++)t=t.replace(/(ครับผม|ครับ|ค่ะ|คะ|ค่า|นะคะ|นะครับ|นะ|จ้ะ|จ้า|จ๊ะ|หน่อย)$/,'');return t}
const fgNorm=s=>(CJK?normC(s):String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,''));
function cacheGet(k){try{const c=JSON.parse(localStorage.getItem(CKEY)||'{}');return c[k]}catch(e){return null}}
function cachePut(k,v){try{const c=JSON.parse(localStorage.getItem(CKEY)||'{}');c[k]=v;const ks=Object.keys(c);if(ks.length>300)ks.slice(0,ks.length-300).forEach(x=>delete c[x]);localStorage.setItem(CKEY,JSON.stringify(c))}catch(e){}}
function saveMsgs(){try{sessionStorage.setItem(SKEY+LANG,JSON.stringify(MSGS.slice(-40)))}catch(e){}}
function loadMsgs(){try{MSGS=JSON.parse(sessionStorage.getItem(SKEY+LANG)||'[]')||[]}catch(e){MSGS=[]}}
const phr=()=>{const p=P();return p.phr||(p.phr=[])};

/* ---------- คลังประโยคจากบทเรียน ---------- */
function bank(){if(BANK&&BANKL===LANG+ALL.length)return BANK;BANKL=LANG+ALL.length;const th=new Map(),fg=new Map(),wd=new Map();
 for(const e of ALL){if(e.ex&&e.exth){const k=thNorm(e.exth);if(k&&!th.has(k))th.set(k,e);const f=fgNorm(e.ex);if(f&&!fg.has(f))fg.set(f,e)}
  String(e.th||'').split(/[,;\/(（]/).map(x=>thNorm(x)).filter(x=>x.length>=2).forEach(k=>{if(!wd.has(k))wd.set(k,e)})}
 return BANK={th,fg,wd}}
function fromBank(text){const b=bank(),k=thNorm(text);if(!k)return null;const e=b.th.get(k);
 if(e)return{src:'bank',text:e.ex,rd:e.srd||'',py:CJK?(e.expy||''):'',th:e.exth};
 const w=b.wd.get(k);if(w)return{src:'bank',word:true,text:w.w,rd:w.rd||'',py:CJK?(w.py||w.kana||''):'',th:w.th,ex:w.ex,exth:w.exth};return null}

/* ---------- พจนานุกรมใหญ่ (ใช้สร้างคำอ่าน) ---------- */
const DC={};function dj(p){return DC[p]||(DC[p]=fetch('dict/'+p+'?v=1').then(r=>r.ok?r.json():[]).catch(()=>{delete DC[p];return []}))}
let JM=null;async function jmap(){if(JM)return JM;const J=await dj('ja/all.json');JM=new Map();for(const r of J){if(!JM.has(r[0]))JM.set(r[0],[r[1],r[2]])}return JM}

const XRD={be:'บี',as:'แอซ',by:'บาย',an:'แอน',would:'วุด',up:'อัพ',out:'เอาท์',which:'วิช',into:'อิน-ทู',could:'คุด',its:'อิทซ',over:'โอ-เวอร์',these:'ดีซ',been:'บีน',has:'แฮซ',should:'ชุด',might:'ไมท์',must:'มัสท์',shall:'แชล',"can't":'แคนท์',"don't":'โดนท์',"won't":'โวนท์',"isn't":'อิซ-เซินท์',"aren't":'อาร์นท์',"didn't":'ดิด-เดินท์',"doesn't":'ดัซ-เซินท์',"i'm":'ไอม์',"you're":'ยัวร์',"it's":'อิทซ',"that's":'แดทซ',"let's":'เลทซ',little:'ลิท-เทิล',thanks:'แธงคซ',hi:'ไฮ',bye:'บาย',whose:'ฮูซ',"i'll":'ไอล์',"we're":'เวียร์',"they're":'แดร์',"he's":'ฮีซ',"she's":'ชีซ'};
/* ---------- สร้างคำอ่าน + ความหมายรายคำ จากประโยคที่แปลอัตโนมัติ ---------- */
async function analyse(text){const words=[];
 if(LANG==='ko'){const rd=LP.readText?LP.readText(text):'';
  // หาความหมายรายคำ: ตัดคำช่วยท้ายออกทีละตัวจนเจอในคลังศัพท์
  String(text).split(/\s+/).forEach(t=>{const c=t.replace(/[^가-힣]/g,'');for(let L=c.length;L>=1&&words.length<10;L--){const k=c.slice(0,L),e=BYW[k]||BYW[k+'다'];if(e&&e.th){if(!words.some(x=>x.w===e.w))words.push({w:e.w,th:String(e.th).split(/[,;\/]/)[0].trim()});break}}});
  return{rd,py:'',words}}
 if(LANG==='en'||LANG==='fr'){const parts=String(text).match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?|[^\p{L}\p{N}]+/gu)||[];const rd=[];
  for(let p of parts){if(!/[\p{L}\p{N}]/u.test(p)){continue}
   let seg=[p];if(LANG==='fr'){const m=p.match(/^([cdjlmnst]|qu)['’](.+)$/i);if(m)seg=[m[1]+"'",m[2]]}
   for(const s of seg){const lw=s.toLowerCase().replace('’',"'");const cand=[lw,lw.replace(/'s$/,''),lw.replace(/(ies)$/,'y'),lw.replace(/(es|s)$/,''),lw.replace(/ed$/,''),lw.replace(/ed$/,'e'),lw.replace(/ing$/,''),lw.replace(/ing$/,'e'),lw.replace(/er$/,''),lw.replace(/est$/,''),lw.replace(/ly$/,''),lw.replace(/(.)\1(er|est|ed|ing)$/,'$1'),lw.replace(/ier$/,'y'),lw.replace(/n't$/,'')];
    let r=LANG==='en'?(XRD[lw]||''):'',th='';for(const c of cand){const e=BYW[c];if(!r&&(RDALL[c]||(e&&e.rd)))r=RDALL[c]||e.rd;if(!th&&e&&e.th)th=e.th;if(r&&th)break}
    rd.push(r||s);if(th&&words.length<10&&!words.some(x=>x.w===s))words.push({w:s,th:String(th).split(/[,;\/]/)[0].trim()})}}
  return{rd:rd.join(' '),py:'',words}}
 const chars=[...String(text)],toks=[];let i=0;
 if(LANG==='zh'){while(i<chars.length){const c=chars[i];if(!/[\u3400-\u9fff]/.test(c)){toks.push({t:c});i++;continue}
   let best=null;for(let L=Math.min(6,chars.length-i);L>=1&&!best;L--){const w=chars.slice(i,i+L).join(''),e=BYW[w],d=(LP.DICT||{})[w];if(e&&e.py)best={t:w,py:e.py,th:e.th};else if(d)best={t:w,py:d[0],th:d[1]}}
   if(!best){const rest=chars.slice(i).join('');const R=await dj('zh/h'+(c.codePointAt(0)%160).toString(16).padStart(2,'0')+'.json');let bl=0;for(const r of R)if(r[0].length>bl&&rest.startsWith(r[0])){bl=r[0].length;best={t:r[0],py:r[1]}}}
   if(!best)best={t:c};toks.push(best);i+=[...best.t].length}
  const py=toks.filter(t=>t.py).map(t=>t.py).join(' ');let rd='';try{rd=LP.readSentence(py,toks.filter(t=>t.py).map(t=>t.t).join(''))}catch(e){}
  toks.forEach(t=>{if(t.th&&words.length<10)words.push({w:t.t,th:String(t.th).split(/[,;\/]/)[0].trim()})});return{rd,py,words}}
 if(LANG==='ja'){const M=await jmap();const isK=c=>/[\u3040-\u30ff\u3400-\u9fffー]/.test(c);
  while(i<chars.length){const c=chars[i];if(!isK(c)){toks.push({t:c});i++;continue}let best=null;
   for(let L=Math.min(8,chars.length-i);L>=1&&!best;L--){const w=chars.slice(i,i+L).join('');if(L===1&&/[\u3040-\u30ff]/.test(w))break;const e=BYW[w],d=(LP.DICT||{})[w],m=M.get(w);
    if(e&&e.kana)best={t:w,k:e.kana,th:e.th};else if(d)best={t:w,k:d[0],th:d[1]};else if(m)best={t:w,k:m[0]}}
   if(!best)best={t:c,k:/[\u3040-\u30ff]/.test(c)?c:''};toks.push(best);i+=[...best.t].length}
  toks.forEach((t,k)=>{if((t.t==='は'||t.t==='へ')&&k>0&&toks[k-1].k)t.k=t.t==='は'?'わ':'え'});
  const kana=toks.filter(t=>t.k).map(t=>String(t.k).replace(/\s/g,'')).join(' ');let rd='';try{rd=LP.readSentence(kana)}catch(e){}
  toks.forEach(t=>{if(t.th&&words.length<10)words.push({w:t.t,th:String(t.th).split(/[,;\/]/)[0].trim()})});return{rd,py:kana,words}}
 return{rd:'',py:'',words}}

/* ---------- แปลอัตโนมัติ ---------- */
async function mt(text,from,to){const k=from+'>'+to+':'+text;const c=cacheGet(k);if(c)return{ok:true,text:c};
 if(!AUTH)return{ok:false,msg:'เข้าสู่ระบบก่อน จึงจะใช้การแปลอัตโนมัติได้ (ประโยคจากบทเรียนใช้ได้เลย)'};
 if(!navigator.onLine)return{ok:false,msg:'ไม่มีอินเทอร์เน็ต ตอนนี้ใช้ได้เฉพาะประโยคจากบทเรียน'};
 try{const r=await api('translate',{token:AUTH.token,text,from,to});if(r&&r.auth===false){return{ok:false,msg:'กรุณาเข้าสู่ระบบใหม่'}}
  if(r&&r.ok&&r.text){cachePut(k,r.text);return{ok:true,text:r.text}}return{ok:false,msg:(r&&r.msg)||'แปลไม่สำเร็จ ลองใหม่อีกครั้ง'}}
 catch(e){return{ok:false,msg:'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง'}}}
async function fill(b){if(!b.rd&&b.text){try{const a=await analyse(b.text);b.rd=a.rd;if(!b.word&&!(b.words||[]).length)b.words=a.words}catch(e){}}return b}
async function toTarget(text){const b=fromBank(text);if(b)return fill(b);const r=await mt(text,'th',LANG);if(!r.ok)return{src:'err',msg:r.msg};
 const fb=bank().fg.get(fgNorm(r.text));if(fb)return fill({src:'bank',text:fb.ex,rd:fb.srd||'',py:CJK?(fb.expy||''):'',th:fb.exth});
 const a=await analyse(r.text);return{src:'mt',text:r.text,rd:a.rd,py:a.py,words:a.words,th:text}}
async function toThai(text){const fb=bank().fg.get(fgNorm(text));if(fb)return{src:'bank',th:fb.exth};const r=await mt(text,LANG,'th');return r.ok?{src:'mt',th:r.text}:{src:'err',msg:r.msg}}

/* ---------- เสียง ---------- */
let thVoice=null;function sayTh(t){if(!('speechSynthesis' in window))return;const ss=speechSynthesis;if(!thVoice)thVoice=ss.getVoices().find(v=>/^th/i.test(v.lang))||null;
 const u=new SpeechSynthesisUtterance(t);u.lang='th-TH';if(thVoice)u.voice=thVoice;u.rate=0.95;ss.cancel();setTimeout(()=>ss.speak(u),60)}
let REC=null;function rec(lang,onText,onEnd,btn){if(!SR){alertBox('เครื่องหรือเบราว์เซอร์นี้ยังไม่รองรับการพูดใส่ไมค์ แนะนำให้เปิดด้วย Chrome หรือพิมพ์แทน');return}
 if(REC){try{REC.stop()}catch(e){}REC=null;if(btn)btn.classList.remove('rec');return}
 const r=new SR();r.lang=lang;r.interimResults=true;r.maxAlternatives=1;let fin='';REC=r;if(btn)btn.classList.add('rec');
 r.onresult=e=>{let s='';for(const x of e.results)s+=x[0].transcript;fin=s;onText(s,false)};
 r.onerror=e=>{if(e.error==='not-allowed')alertBox('ใช้ไมโครโฟนไม่ได้ กรุณากดอนุญาตไมค์ที่เบราว์เซอร์');else if(e.error==='no-speech')alertBox('ไม่ได้ยินเสียง ลองพูดใหม่อีกครั้ง')};
 r.onend=()=>{REC=null;if(btn)btn.classList.remove('rec');if(fin.trim())onEnd(fin.trim())};try{r.start()}catch(e){REC=null;if(btn)btn.classList.remove('rec')}}

/* ---------- ฝึกพูดตามประโยค ---------- */
function practice(text,btn){if(!SR)return alertBox('เครื่องนี้ยังไม่รองรับการฝึกพูด แนะนำให้เปิดด้วย Chrome');const old=btn.innerHTML;btn.innerHTML='กำลังฟัง…';
 listen(alts=>{btn.innerHTML=old;const heard=alts[0]?alts[0].t:'';let sc;
  if(CJK){const a=[...normC(text)],h=normC(heard)+normC(typeof toKana==='function'?toKana(heard):'');sc=a.length?Math.round(100*a.filter(c=>h.includes(c)).length/a.length):0}
  else{const tw=fgNorm(text)&&text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z']+/g)||[];const hw=heard.normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z']+/g)||[];sc=tw.length?Math.round(100*tw.filter(w=>hw.includes(w)).length/tw.length):0}
  const n=document.createElement('div');n.className='note';n.style.cssText='margin-top:8px;background:'+(sc>=70?'#E1F5EE;color:#085041':'#FAEEDA;color:#633806');
  n.textContent=(sc>=70?'ดีมาก! ':'ลองอีกครั้ง · ')+'ตรง '+sc+'% · ระบบได้ยินว่า: '+(heard||'-');btn.closest('.trbot').appendChild(n);try{FX.sfx&&(sc>=70?FX.sfx.ok():FX.sfx.bad())}catch(e){}},
 err=>{btn.innerHTML=old;alertBox(err)})}

/* ---------- โหมดแชต ---------- */
function bubble(m,i){if(m.me)return `<div class="trme">${esc(m.th)}</div>`;
 if(m.src==='err')return `<div class="trbot"><span class="trsrc" style="background:#FCEBEB;color:#791F1F">แปลไม่ได้</span><div style="margin-top:6px">${esc(m.msg)}</div></div>`;
 const tag=m.src==='bank'?`<span class="trsrc" style="background:#E1F5EE;color:#085041">✓ จากบทเรียน${m.word?' · คำศัพท์':''}</span>`:`<span class="trsrc" style="background:#FAEEDA;color:#633806">แปลอัตโนมัติ · ตรวจกับครูได้ถ้าสำคัญ</span>`;
 const saved=phr().some(p=>p.t===m.text);
 return `<div class="trbot" data-i="${i}">${tag}<div class="tx">${esc(m.text)}</div>${m.py&&LANG!=='fr'&&LANG!=='ko'?`<div class="py">${esc(m.py)}</div>`:''}${m.rd&&D.showRD!==false?`<div class="rr">${rdHTML(m.rd)}</div>`:''}
 ${m.word&&m.th?`<div class="mut" style="margin-top:3px">${esc(m.th)}</div>`:''}${m.word&&m.ex?`<div style="margin-top:6px;font-size:14px"><b>${esc(m.ex)}</b><br><span class="mut">${esc(m.exth||'')}</span></div>`:''}
 ${(m.words||[]).length?`<div>${m.words.map(w=>`<span class="trw2">${esc(w.w)} = ${esc(w.th)}</span>`).join('')}</div>`:''}
 <div><button class="trbt" data-a="say">🔊 ฟัง</button><button class="trbt" data-a="slow">🐢 ช้า</button><button class="trbt" data-a="prac">🎙 ฝึกพูด</button><button class="trbt ${saved?'on':''}" data-a="star">${saved?'★ เก็บแล้ว':'☆ เก็บ'}</button></div></div>`}
function chat(){const cnt=phr().length;
 app.innerHTML=`<h1>ห้องแปลภาษา · ${esc(LP.thName)}</h1>
 <div class="trmode"><button class="on" id="trC">💬 แชตแปล</button><button id="trI">🤝 โหมดล่าม</button></div>
 <div class="mut">พิมพ์หรือพูดภาษาไทย ระบบแปลเป็น${esc(LP.thName)} พร้อมคำอ่านไทยและเสียง${cnt?` · <a href="#" id="trSv" style="color:#534AB7;font-weight:600">ประโยคที่เก็บไว้ (${cnt})</a>`:''}</div>
 <div class="trw" id="trList">${MSGS.length?MSGS.map(bubble).join(''):`<div class="note">ลองพิมพ์ เช่น “ห้องน้ำอยู่ที่ไหน” “อันนี้ราคาเท่าไหร่” หรือ “ขอบคุณมาก” · ประโยคที่มีในบทเรียนจะได้ป้ายสีเขียว แม่นยำ 100%</div>`}</div>
 <div class="trbar"><div class="in"><div class="trlive" id="trLive"></div><div class="trrow"><button class="trmic" id="trMic" aria-label="พูดภาษาไทย">🎤</button><textarea id="trIn" rows="1" placeholder="พิมพ์ภาษาไทย…" maxlength="300"></textarea><button class="trsend" id="trGo" aria-label="แปล">➤</button></div></div></div>`;
 const inp=$('#trIn'),live=$('#trLive');
 $('#trI').onclick=()=>{MODE='ip';render()};const sv=$('#trSv');if(sv)sv.onclick=e=>{e.preventDefault();savedList()};
 inp.oninput=()=>{inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,110)+'px';const v=inp.value.trim();clearTimeout(liveT);const my=++liveSeq;
  if(!v){live.textContent='';return}const b=fromBank(v);if(b){live.innerHTML='✓ <b style="color:#0F6E56">'+esc(b.text)+'</b>';return}
  live.textContent='…';liveT=setTimeout(async()=>{const k='th>'+LANG+':'+v,c=cacheGet(k);if(c){if(my===liveSeq)live.innerHTML='<span style="color:#534AB7">'+esc(c)+'</span>';return}
   if(v.length<3||!AUTH){live.textContent='';return}const r=await mt(v,'th',LANG);if(my===liveSeq)live.innerHTML=r.ok?'<span style="color:#534AB7">'+esc(r.text)+'</span>':''},1100)};
 inp.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}};
 $('#trGo').onclick=send;
 $('#trMic').onclick=function(){rec('th-TH',t=>{inp.value=t;inp.oninput()},t=>{inp.value=t;send()},this)};
 bindList();scrollEnd()}
function bindList(){document.querySelectorAll('#trList .trbot[data-i]').forEach(el=>{const m=MSGS[+el.dataset.i];el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
 if(a==='say')say(m.text);else if(a==='slow')say(m.text,CJK?0.55:0.6);else if(a==='prac')practice(m.text,b);
 else if(a==='star'){const L=phr(),k=L.findIndex(p=>p.t===m.text);if(k>=0)L.splice(k,1);else L.unshift({t:m.text,th:m.th||'',r:m.rd||'',p:m.py||''});if(L.length>200)L.length=200;save(D);b.classList.toggle('on',k<0);b.textContent=k<0?'★ เก็บแล้ว':'☆ เก็บ'}})})}
function scrollEnd(){setTimeout(()=>window.scrollTo(0,document.body.scrollHeight),30)}
async function send(){const inp=$('#trIn');if(!inp||busy)return;const v=inp.value.trim();if(!v)return;inp.value='';inp.style.height='auto';$('#trLive').textContent='';clearTimeout(liveT);liveSeq++;
 busy=true;MSGS.push({me:1,th:v});const L=$('#trList');if(MSGS.length===1)L.innerHTML='';L.insertAdjacentHTML('beforeend',bubble(MSGS[MSGS.length-1])+'<div class="mut" id="trWait">กำลังแปล…</div>');scrollEnd();
 try{await loadAll()}catch(e){}const r=await toTarget(v);busy=false;const w=$('#trWait');if(w)w.remove();MSGS.push(r);saveMsgs();
 L.insertAdjacentHTML('beforeend',bubble(r,MSGS.length-1));bindList();scrollEnd();if(r.text)setTimeout(()=>say(r.text),150);try{touch()}catch(e){}}
function savedList(){const L=phr();app.innerHTML=`<button class="back" id="trBk">‹ ห้องแปลภาษา</button><h1 style="margin-top:6px">ประโยคที่เก็บไว้ (${L.length})</h1>
 ${L.length?L.map((p,i)=>`<div class="item" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><span><b style="font-size:17px">${esc(p.t)}</b>${p.p&&LANG!=='fr'&&LANG!=='ko'?`<br><span class="mut">${esc(p.p)}</span>`:''}${p.r?`<br><span style="color:#534AB7">${rdHTML(p.r)}</span>`:''}<br><span class="mut">${esc(p.th)}</span></span>
 <span style="display:flex;flex-direction:column;gap:6px"><button class="trbt" data-s="${i}" style="margin:0">🔊</button><button class="trbt" data-d="${i}" style="margin:0">ลบ</button></span></div></div>`).join(''):'<div class="note">ยังไม่มีประโยคที่เก็บไว้ กด ☆ เก็บ ใต้คำแปลเพื่อเก็บไว้ทบทวน</div>'}`;
 $('#trBk').onclick=()=>render();app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>say(L[+b.dataset.s].t));
 app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{L.splice(+b.dataset.d,1);save(D);savedList()})}

/* ---------- โหมดล่าม ---------- */
function interp(){app.innerHTML=`<div class="trmode"><button id="trC">💬 แชตแปล</button><button class="on" id="trI">🤝 โหมดล่าม</button></div>
 <div class="trip"><div class="top"><div class="lab">${esc(THEIR[LANG]||'')} · ${esc(LP.label)}</div><div class="big" id="ipTop">${esc(TAPS[LANG]||'')}</div><div class="lab" id="ipTopSub"></div>
  <div class="row2"><button class="trmic" id="ipMicT" style="background:#EF9F27">🎤</button><span class="lab" id="ipTopHint">${esc(TAPS[LANG]||'')}</span></div></div>
 <div class="mid">วางมือถือไว้ตรงกลาง · ฝั่งบนให้ชาวต่างชาติอ่าน ฝั่งล่างของเรา</div>
 <div class="bot"><div class="lab" style="color:#6B6890">ฝั่งเรา · ภาษาไทย</div><div class="big" id="ipBot" style="color:#1d1b33">กดไมค์ม่วงแล้วพูดไทย ระบบจะพูด${esc(LP.thName)}ให้อีกฝ่ายฟัง</div><div id="ipBotSub" class="mut"></div>
  <div class="row2"><button class="trmic" id="ipMicB" style="background:#534AB7">🎤</button><input id="ipIn" placeholder="หรือพิมพ์ภาษาไทย แล้วกด Enter" style="flex:1;border:1.5px solid #CECBF6;border-radius:20px;padding:10px 14px;font:inherit;font-size:16px"></div></div></div>
 <div class="mut" style="margin-top:8px">เสียงพูดใส่ไมค์ใช้ได้ดีที่สุดใน Chrome · ประโยคที่ไม่มีในบทเรียนจะแปลอัตโนมัติ อาจไม่สมบูรณ์ 100%</div>`;
 $('#trC').onclick=()=>{MODE='chat';render()};
 const top=$('#ipTop'),tops=$('#ipTopSub'),bot=$('#ipBot'),bots=$('#ipBotSub');
 const ours=async t=>{bot.textContent=t;bots.textContent='กำลังแปล…';try{await loadAll()}catch(e){}const r=await toTarget(t);
  if(r.src==='err'){bots.textContent=r.msg;return}top.textContent=r.text;tops.textContent=(r.py&&LANG!=='fr'&&LANG!=='ko'?r.py:'');bots.innerHTML='พูดให้แล้ว: <b>'+esc(r.text)+'</b>'+(r.rd?'<br><span style="color:#534AB7">'+rdHTML(r.rd)+'</span>':'');say(r.text)};
 const theirs=async t=>{top.textContent=t;tops.textContent='…';const r=await toThai(t);tops.textContent='';
  if(r.src==='err'){bot.textContent='(แปลไม่ได้) '+t;bots.textContent=r.msg;return}bot.textContent=r.th;bots.innerHTML='อีกฝ่ายพูดว่า: '+esc(t);sayTh(r.th)};
 $('#ipMicB').onclick=function(){rec('th-TH',t=>{bot.textContent=t},ours,this)};
 $('#ipMicT').onclick=function(){rec(LP.tts,t=>{top.textContent=t},theirs,this)};
 $('#ipIn').onkeydown=e=>{if(e.key==='Enter'){const v=e.target.value.trim();if(v){e.target.value='';ours(v)}}}}

function render(){window.scrollTo(0,0);if(MODE==='ip')interp();else chat()}
window.translator=function(arg){if(arg==='ip')MODE='ip';loadMsgs();render();loadAll().then(()=>bank()).catch(()=>{})};
window.trCardHTML=function(){return `<button class="item" id="trHome" style="background:#FAEEDA;border-color:#FAC775"><span><b style="color:#633806">ห้องแปลภาษา · ${esc(LP.thName)}</b><br><span class="mut">พิมพ์หรือพูดไทย ได้คำแปล คำอ่านไทย และเสียง · มีโหมดล่ามคุยกับชาวต่างชาติ</span></span><span class="tag" style="background:#EF9F27;color:#fff">เปิด</span></button>`};
window.trBind=function(){const b=document.getElementById('trHome');if(b)b.onclick=()=>go('translator')};
})();
