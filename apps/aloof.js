/* Aloof Apps — ตัวช่วยกลางของระบบบัญชี v2 (ใช้ร่วมทุกแอป)
 * - รหัสผ่านไม่เคยออกจากเครื่องตรงๆ: แปลงด้วย PBKDF2-SHA256 150,000 รอบก่อนส่ง แล้วหลังบ้านแปลงซ้ำอีกชั้น
 * - รหัสเครื่อง (device id) สุ่มเก็บในเครื่อง ใช้จำกัดจำนวนเครื่องต่อบัญชี
 * - ถอดรหัสเนื้อหา AES-256-GCM ด้วยกุญแจที่ได้หลังเข้าสู่ระบบ */
(function(){
'use strict';
var API='https://script.google.com/macros/s/AKfycbw3ify1S1DyG8fmm-xuDuEoTY7_vl6caAjlpnt5RNU-1I3lB6N5h8bWbz1-Jfxv3eU1/exec';
var TURNSTILE_SITEKEY='0x4AAAAAAGYJCMOy9UjIbRMT';   // ใส่เมื่อเปิดใช้ Cloudflare Turnstile
var KEY='aloof_apps_auth',DEV='aloof_device';
var AV={rocket:['#7F77DD','ti-rocket'],cat:['#5DCAA5','ti-cat'],paw:['#F0997B','ti-paw'],star:['#EF9F27','ti-star'],heart:['#D4537E','ti-heart'],bolt:['#378ADD','ti-bolt'],leaf:['#639922','ti-leaf'],music:['#993556','ti-music']};
var TYPE={tester:['ผู้ทดสอบ','#EEEDFE','#3C3489'],trial:['ทดลองใช้','#FAEEDA','#633806'],paid:['สมาชิก','#FBEAF0','#72243E'],staff:['ทีมงาน','#E1F5EE','#085041']};
var APPS={english:{name:'English Step',desc:'ฝึกภาษาอังกฤษ จีน ญี่ปุ่น',url:'/english-step/',color:'#EF9F27',icon:'ti-language'},math:{name:'Math Quest',desc:'คณิตผจญภัย อนุบาล–มหาวิทยาลัย',url:'/mathquest/',color:'#4338CA',icon:'ti-calculator'}};
try{var st=document.createElement('style');st.textContent='.ti-calculator{--ti:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M4 3m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z%22/%3E%3Cpath d=%22M8 7m0 1a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1z%22/%3E%3Cpath d=%22M8 14l0 .01M12 14l0 .01M16 14l0 .01M8 17l0 .01M12 17l0 .01M16 17l0 .01%22/%3E%3C/svg%3E")}';(document.head||document.documentElement).appendChild(st)}catch(e){}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function get(){try{return JSON.parse(ls(KEY)||'null')}catch(e){return null}}
function set(v){ls(KEY,v?JSON.stringify(v):null)}
function device(){var d=ls(DEV);if(!d||d.length<20){var a=new Uint8Array(16);crypto.getRandomValues(a);d=Array.prototype.map.call(a,function(x){return ('0'+x.toString(16)).slice(-2)}).join('');ls(DEV,d)}return d}
function agent(){var u=navigator.userAgent||'';var m=u.match(/(iPhone|iPad|Android[^;)]*|Windows NT [\d.]+|Mac OS X [\d_]+|CrOS)/);var b=u.match(/(Edg|Chrome|Firefox|Safari)\/[\d]+/);return ((m?m[1]:'?')+' · '+(b?b[0]:'')).slice(0,80)}
function api(action,body){return fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action:action,device:device(),agent:agent()},body||{}))}).then(function(r){return r.json()})}
function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
/** แปลงรหัสผ่านในเครื่อง (ช้าโดยตั้งใจ ~0.3 วินาที) */
function derive(username,password){var enc=new TextEncoder();
 return crypto.subtle.importKey('raw',enc.encode(String(password).normalize('NFC')),'PBKDF2',false,['deriveBits']).then(function(k){
  return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('aloofapps|'+String(username).trim().toLowerCase()),iterations:150000},k,256)}).then(hex)}
function b64(s){var bin=atob(s),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a}
/** ถอดรหัสไฟล์เนื้อหา: base64( iv[12] + ciphertext+tag ) */
function decrypt(keyB64,dataB64){var raw=b64(dataB64.trim());return crypto.subtle.importKey('raw',b64(keyB64),'AES-GCM',false,['decrypt']).then(function(k){
  return crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},k,raw.slice(12))}).then(function(b){return new TextDecoder().decode(b)})}
function avatar(id,size){var a=AV[id]||AV.rocket;size=size||40;return '<span style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+a[0]+';color:#fff;display:inline-flex;align-items:center;justify-content:center;flex:none;font-size:'+Math.round(size*.55)+'px"><i class="ti '+a[1]+'" aria-hidden="true"></i></span>'}
function loginUrl(next){return '/apps/?next='+encodeURIComponent(next||location.pathname+location.search)}
/* Turnstile (ถ้าเปิดใช้) */
var tsP=null;function turnstile(el){if(!TURNSTILE_SITEKEY)return Promise.resolve('');
 tsP=tsP||new Promise(function(res){var s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=res;document.head.appendChild(s)});
 return tsP.then(function(){return new Promise(function(res){el.innerHTML='';window.turnstile.render(el,{sitekey:TURNSTILE_SITEKEY,callback:res,'error-callback':function(){res('')}})})})}
/* สถานะออนไลน์: ส่งสัญญาณทุก 1 นาทีขณะเปิดแอปอยู่ แล้วแจ้งจำนวนเพื่อนออนไลน์ผ่านอีเวนต์ aloof:online */
var PAPP=/english-step/.test(location.pathname)?'english':/mathquest/.test(location.pathname)?'math':/\/apps\/(world|wordtiles)/.test(location.pathname)?'world':'hub';
function ping(){var a=get();if(!a||!a.token||document.hidden||/\/apps\/admin/.test(location.pathname))return;
 api('ping',{token:a.token,app:PAPP}).then(function(r){if(r&&r.ok){window.AloofApps.online=r;try{window.dispatchEvent(new CustomEvent('aloof:online',{detail:r}))}catch(e){}}}).catch(function(){})}
setTimeout(ping,1200);setInterval(ping,60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)ping()});
window.AloofApps={API:API,KEY:KEY,AV:AV,TYPE:TYPE,APPS:APPS,get:get,set:set,api:api,avatar:avatar,loginUrl:loginUrl,derive:derive,decrypt:decrypt,device:device,turnstile:turnstile,hasTurnstile:!!TURNSTILE_SITEKEY,
 logout:function(next){var a=get();if(a&&a.token)api('logout',{token:a.token}).catch(function(){});set(null);location.href=loginUrl(next||'/apps/')}};
})();
