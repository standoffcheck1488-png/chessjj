'use strict';
function buildSw(){var w=$('swatch'),A=['#f5c542','#ff5c7f','#3ae37f','#39f0ff','#c06bff','#ff9d4d','#ffd75e','#7fe0c4','#ff6b3a','#9fb2c8'];w.innerHTML='';
A.forEach(function(c){var e=document.createElement('i');e.className=(c===accent)?'on':'';e.style.background=c;
e.onclick=function(){accent=c;set('accent',c);buildSw();themeApply();};w.appendChild(e);});}
function buildPrev(){var g=$('skinPrev');if(!g)return;g.innerHTML='';var h=HF();
['w','b'].forEach(function(c){var row=document.createElement('div');row.className='prow';
['q','r','b','n','p'].forEach(function(t){var s=document.createElement('span');s.textContent=SKINS[skin].g[t];
if(h.c){var col=(c==='w')?h.c:h.d,out=(c==='w')?h.d:'#e6d3a3';s.style.color=col;
s.style.textShadow='-1px -1px 0 '+out+',1px -1px 0 '+out+',-1px 1px 0 '+out+',1px 1px 0 '+out+(glowOn?',0 0 6px '+col:'');}
else if(c==='b'){s.style.color='#221026';s.style.textShadow='0 0 3px #e6d3a3';}
row.appendChild(s);});g.appendChild(row);});}
function buildSkins(){var g=$('skinGrid');g.innerHTML='';Object.keys(SKINS).forEach(function(id){var s=SKINS[id];
if(s.lock&&!isAdmin())return;
var e=document.createElement('div');e.className='skin'+((id===skin)?' on':'');
e.innerHTML='<div class="sn">'+s.n+(s.lock?' 🔒':'')+'</div><div class="sp">'+['q','r','b','n','p'].map(function(t){return s.g[t];}).join('')+'</div>';
e.onclick=function(){skin=id;set('skin',id);buildSkins();rebuild();rCaps();vib(10);};g.appendChild(e);});buildPrev();}
function buildHeroes(){var g=$('heroGrid');g.innerHTML='';HEROES.forEach(function(h){var e=document.createElement('div');e.className='hero'+((h.id===hero)?' on':'');
var c=h.c||'#f8ecd2';e.innerHTML='<div class="he" style="color:'+c+';text-shadow:0 0 8px '+c+'">'+h.e+'</div><div class="hn">'+h.n+'</div><div class="hs">часть 3</div>';
e.onclick=function(){hero=h.id;set('hero',h.id);buildHeroes();buildPrev();rebuild();vib(10);};g.appendChild(e);});}
function buildCards(){var g=$('standCards');g.innerHTML='';KP.forEach(function(k){if(k.hid&&!grants.stands)return;
var e=document.createElement('div');e.className='scard'+((kings[side]===k.id)?' sel':'');
e.innerHTML=(k.tg?'<span class="tag">🎯</span>':'')+'<div class="top"><span class="em">'+k.e+'</span><span class="nm">'+k.n+'</span><span class="cdb">'+k.ch+'</span><button class="ib">i</button></div><div class="det"><b>'+k.n+'</b> · КД '+k.ch+'<br>'+k.ad+'</div>';
e.querySelector('.ib').onclick=function(ev){ev.stopPropagation();e.classList.toggle('open');};
e.onclick=function(){kings[side]=k.id;set('kings',kings);buildCards();labels();rebuild();S.ev('select');vib(8);};g.appendChild(e);});}
function labels(){var a=KS(W),b=KS(B);$('pW').innerHTML='<span>'+a.e+' Джостары</span>';$('pB').innerHTML='<span>'+b.e+' Замок DIO</span>';if(sel===null&&!pend)info0();ui();}
function showPromo(c,cb){var b=$('promoO');b.innerHTML='';['q','r','b','n'].forEach(function(t){var o=document.createElement('button');o.className='o '+((c===W)?'ow':'ob');
o.innerHTML='<span class="oe">'+GF(t)+'</span><span class="on">'+ROLE[t]+'</span><span class="ol">'+HINT[t]+'</span>';
o.onclick=function(){$('mPromo').classList.remove('show');cb(t);};b.appendChild(o);});$('mPromo').classList.add('show');}
function showCards(c,cb){var b=$('cardO');b.innerHTML='';var pl=['q','r','b','n'],a=pl[(Math.random()*4)|0],d=pl[(Math.random()*4)|0];if(d===a)d=pl[(pl.indexOf(a)+1)%4];
[[a,'Левая'],[d,'Правая']].forEach(function(p){var o=document.createElement('button');o.className='o '+((c===W)?'ow':'ob');
o.innerHTML='<span class="oe">'+GF(p[0])+'</span><span class="on">'+ROLE[p[0]]+'</span><span class="ol">'+p[1]+' карта</span>';
o.onclick=function(){$('mCard').classList.remove('show');cb(p[0]);};b.appendChild(o);});$('mCard').classList.add('show');}
function helpRows(){var keys=['k','q','r','b','n','p'],html='';
for(var i=0;i<keys.length;i++){var t=keys[i];
var l=(t==='k')?'<span style="font-size:16px">'+KS(W).e+'</span>':'<span style="font-size:18px;color:#f8ecd2">'+GF(t)+'</span>';
var rr=(t==='k')?'<span style="font-size:16px">'+KS(B).e+'</span>':'<span style="font-size:18px;color:#221026;text-shadow:0 0 3px #e6d3a3">'+GF(t)+'</span>';
html+='<div style="display:flex;padding:6px 2px;border-bottom:1px dashed rgba(255,255,255,.12);font-size:12px"><div style="width:62px;color:#9f83c9;font-size:10px;text-align:right">'+ROLE[t]+'</div><div style="flex:1;text-align:center">'+l+'</div><div style="flex:1;text-align:center">'+rr+'</div></div>';}
$('helpRows').innerHTML=html;}
function syncMute(){$('muteB').textContent=soundOn?'🔊':'🔇';$('muteB').classList.toggle('off',!soundOn);$('tgSnd').classList.toggle('on',soundOn);}
function myName(){var v=null;try{v=localStorage.getItem('jc_name');}catch(e){}if(v)return v;if(TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user)return TG.initDataUnsafe.user.first_name||'Игрок';return 'Игрок';}
window.introVoice=function(){if(!soundOn)return;
try{if(window.speechSynthesis){var u=new SpeechSynthesisUtterance('Стенд Чесс! Джостары против замка Дио! Готов ли ты?');u.lang='ru-RU';u.rate=.95;u.pitch=.7;u.volume=Math.max(.2,vol);speechSynthesis.cancel();speechSynthesis.speak(u);return;}}catch(e){}
S.ev('win');};
function renderFriends(){var g=$('friendList');g.innerHTML='';
if(!friends.length){g.innerHTML='<div class="nt">Пока пусто. Добавь друга по ID.</div>';return;}
friends.forEach(function(f){var row=document.createElement('div');row.className='frow';
row.innerHTML='<span class="dot'+(online[f.id]?' on':'')+'"></span><div class="fn"><b></b><small></small></div>';
row.querySelector('b').textContent=f.name||('Друг '+f.id.slice(1,5));
row.querySelector('small').textContent=f.id+(online[f.id]?' · онлайн':' · офлайн');
var c=document.createElement('button');c.textContent='⚔';c.onclick=function(){Link.challenge(f.id);};row.appendChild(c);
var r=document.createElement('button');r.className='rm';r.textContent='✖';r.onclick=function(){friends=friends.filter(function(x){return x.id!==f.id;});set('friends',friends);Link.unwatch(f.id);renderFriends();};row.appendChild(r);
g.appendChild(row);});}
function copyTxt(s){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){toast('Скопировано 📋');}).catch(function(){fbCopy(s);});}else fbCopy(s);}
function fbCopy(s){var t=document.createElement('textarea');t.value=s;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast('Скопировано 📋');}catch(e){}t.parentNode.removeChild(t);}
function loadGrants(){try{var s=localStorage.getItem('jc_grants_me');if(s)grants=JSON.parse(s);}catch(e){}}
function applyGrants(g){grants={skins:!!g.skins,sounds:!!g.sounds,stands:!!g.stands};try{localStorage.setItem('jc_grants_me',JSON.stringify(grants));}catch(e){}buildSkins();buildCards();toast('🎁 Выдачи обновлены!');}
function registry(){try{var s=localStorage.getItem('jc_grants');return s?JSON.parse(s):{};}catch(e){return {};}}
function setRegistry(r){try{localStorage.setItem('jc_grants',JSON.stringify(r));}catch(e){}}
function renderGrants(){var g=$('grantList'),r=registry(),k=Object.keys(r);g.innerHTML='';
if(!k.length){g.innerHTML='<div class="nt">Пока пусто.</div>';return;}
k.forEach(function(id){var row=document.createElement('div');row.className='grow';var t='';
if(r[id].skins)t+='<span class="tag">скины</span>';if(r[id].sounds)t+='<span class="tag">звуки</span>';if(r[id].stands)t+='<span class="tag">стенды</span>';
row.innerHTML='<span class="gid">'+id+'</span><span>'+t+'</span>';
var b=document.createElement('button');b.textContent='✖';b.onclick=function(){delete r[id];setRegistry(r);Link.grant(id,{skins:0,sounds:0,stands:0});if(id===UID)applyGrants({});renderGrants();};
row.appendChild(b);g.appendChild(row);});}
var aSel={skins:0,sounds:0,stands:0};
function initAdmin(){
$('admGo').onclick=function(){var l=$('admLogin').value.trim(),p=$('admPass').value.trim();
if(l==='admin'&&(p==='Jojo2026'||p==='jojo2026'||p==='JOJO-2026')){try{sessionStorage.setItem('jc_adm','1');}catch(e){}
$('admBox').hidden=true;$('admPanel').hidden=false;renderGrants();buildSkins();toast('🛡 Админ вошёл');}else toast('Неверный логин или пароль');};
$('admLogout').onclick=function(){try{sessionStorage.removeItem('jc_adm');}catch(e){}$('admBox').hidden=false;$('admPanel').hidden=true;buildSkins();toast('Вы вышли');};
$('admSelf').onclick=function(){$('admTarget').value=UID;};
function tg(b,k){b.onclick=function(){aSel[k]=aSel[k]?0:1;b.classList.toggle('on',!!aSel[k]);};}
tg($('gSkins'),'skins');tg($('gSounds'),'sounds');tg($('gStands'),'stands');
$('admGrant').onclick=function(){var id=$('admTarget').value.trim();if(!/^u[a-z0-9]{6,}$/i.test(id)){toast('Неверный ID');return;}
var r=registry();r[id]={skins:aSel.skins,sounds:aSel.sounds,stands:aSel.stands};setRegistry(r);Link.grant(id,r[id]);
if(id===UID)applyGrants(r[id]);renderGrants();toast('✅ Выдано '+id);};
if(isAdmin()){$('admBox').hidden=true;$('admPanel').hidden=false;renderGrants();}}
var AC=null,SND={},LOC={},S={ev:function(){},stand:function(){},unlock:function(){}};
var EV=['move','cap','check','win','lose','draw','select','promo'];
function ac(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C();}if(AC&&AC.state==='suspended')AC.resume();}catch(e){}}
function tone(f,d,t,v,sl){if(!soundOn)return;ac();try{if(!AC)return;var o=AC.createOscillator(),g=AC.createGain();
o.type=t||'square';o.frequency.value=f;if(sl)o.frequency.exponentialRampToValueAtTime(sl,AC.currentTime+d);
g.gain.value=(v||.12)*vol;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);
o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function burstS(n,f,d,t,v){for(var i=0;i<n;i++)(function(j){setTimeout(function(){tone(f*(1+j*.04),d,t,v);},j*d*700);})(i);}
var SYN={move:function(){tone(340,.07,'triangle',.1);},cap:function(){tone(150,.16,'sawtooth',.16);},
check:function(){tone(660,.12,'square',.12);setTimeout(function(){tone(500,.18,'square',.12);},110);},
select:function(){tone(460,.05,'triangle',.07);},promo:function(){tone(700,.1,'triangle',.1);},
win:function(){[523,659,784,1046].forEach(function(f,i){setTimeout(function(){tone(f,.18,'triangle',.14);},i*130);});},
lose:function(){tone(200,.4,'sawtooth',.14);},draw:function(){tone(300,.3,'sine',.1);},
extra:function(){tone(70,.5,'sawtooth',.18,40);setTimeout(function(){tone(1200,.05,'square',.1);},400);},
crimson:function(){tone(160,.35,'sawtooth',.16,60);},undo:function(){tone(900,.4,'sine',.12,120);},
revive:function(){tone(300,.3,'sine',.12,600);},swap:function(){tone(500,.1,'square',.1);setTimeout(function(){tone(700,.1,'square',.1);},120);},
freeze:function(){tone(1400,.3,'sine',.1,300);},bubble:function(){tone(400,.3,'sine',.1,800);},
pull:function(){tone(200,.3,'sawtooth',.12,60);},clone:function(){burstS(3,800,.05,'square',.08);},
portal:function(){tone(600,.2,'sine',.1,1400);},disc:function(){tone(700,.2,'sine',.12,300);},
pawns:function(){burstS(4,300,.06,'triangle',.1);},virus:function(){tone(120,.4,'sawtooth',.14,60);},
ice:function(){tone(1600,.3,'sine',.14,400);setTimeout(function(){tone(2200,.2,'sine',.1,900);},90);},
mark:function(){tone(1000,.08,'triangle',.1);},block:function(){burstS(4,500,.04,'square',.08);},
cards:function(){tone(700,.15,'sine',.1);},mine:function(){tone(300,.4,'sine',.1,100);},
sha:function(){tone(90,.5,'sawtooth',.2,40);burstS(8,900,.04,'square',.1);},
wall:function(){tone(220,.2,'square',.14);setTimeout(function(){tone(180,.15,'square',.12);},90);},
chariot:function(){burstS(5,1200,.04,'triangle',.1);},cmoon:function(){tone(150,.5,'sawtooth',.14,60);},
mih:function(){tone(200,1.2,'sawtooth',.14,2400);},soul:function(){tone(500,.5,'sine',.12,120);},
ora:function(){burstS(8,760,.05,'square',.1);},timestop:function(){tone(70,.6,'sawtooth',.2,38);setTimeout(function(){tone(1500,.06,'square',.09);},500);},
resume:function(){tone(180,.3,'sine',.12,900);},arm:function(){tone(300,.16,'sawtooth',.11,90);}};
function sndNames(){var s={};EV.forEach(function(n){s[n]=1;});KP.forEach(function(k){s[k.id]=1;});return Object.keys(s);}
function playSnd(n){if(!soundOn||!n)return false;var e=SND[n];
if(e&&e.ok&&e.au){try{e.au.currentTime=0;e.au.volume=vol;var p=e.au.play();if(p&&p.catch)p.catch(function(){});return true;}catch(x){}}return false;}
function renderTable(){var g=$('idTable');if(!g)return;g.innerHTML='';
KP.forEach(function(k){var r=document.createElement('div');r.className='idrow';
r.innerHTML='<span>'+k.e+'</span><span class="iid">'+k.id+'</span><span class="inm">'+k.n+'</span><span class="ifl">'+k.id+'.mp3</span>';g.appendChild(r);});
EV.forEach(function(n){var r=document.createElement('div');r.className='idrow';
r.innerHTML='<span>🔔</span><span class="iid">'+n+'</span><span class="inm">событие</span><span class="ifl">'+n+'.mp3</span>';g.appendChild(r);});}
function renderSnd(){var g=$('sndList');if(!g)return;g.innerHTML='';
sndNames().forEach(function(n){var e=SND[n]||{ok:0},d=document.createElement('div');
d.className='snd'+(e.ok?' ok':'');
d.innerHTML='<span>'+(e.ok?(e.loc?'📁':'✓'):'—')+'</span><span class="nm">'+n+'</span>';
var t=document.createElement('button');t.textContent='▶';t.onclick=function(){S.unlock();if(!playSnd(n)){var f=SYN[n];if(f)f();else tone(600,.12,'triangle',.14);}};d.appendChild(t);
var b=document.createElement('button');b.textContent='📁';b.onclick=function(){var i=document.createElement('input');i.type='file';i.accept='audio/*';i.onchange=function(){if(i.files[0])addLoc(n,i.files[0]);};i.click();};d.appendChild(b);
g.appendChild(d);});}
function setSnd(n,a,l){SND[n]={ok:1,au:a,loc:l?1:0};renderSnd();}
function tryPaths(n,ps,i){if(i>=ps.length){renderSnd();return;}var a=new Audio(ps[i]);a.preload='auto';
a.addEventListener('canplaythrough',function(){setSnd(n,a,0);},{once:true});
a.addEventListener('error',function(){tryPaths(n,ps,i+1);},{once:true});try{a.load();}catch(e){renderSnd();}}
function loadFiles(){sndNames().forEach(function(n){if(SND[n]&&SND[n].ok)return;SND[n]={ok:0};tryPaths(n,['sfx/'+n+'.mp3',n+'.mp3','sfx/'+n+'.ogg',n+'.ogg'],0);});}
function addLoc(n,f){var r=new FileReader();r.onload=function(){var u=r.result,a=new Audio(u);a.preload='auto';
a.addEventListener('canplaythrough',function(){setSnd(n,a,1);LOC[n]=u;try{var s=JSON.stringify(LOC);if(s.length<3400000)localStorage.setItem('jc_snd',s);}catch(e){}toast('📁 '+n);},{once:true});a.load();};r.readAsDataURL(f);}
var ALIAS=[['starplatinum','sp'],['oraora','sp'],['theworld','tw'],['zawarudo','tw'],['kingcrimson','kc'],['madeinheaven','mih'],['goldexperiencerequiem','ger'],['goldexperience','ge'],['stonefree','sf'],['tusk','tusk'],['softandwet','sw'],['thehand','hand'],['stickyfingers','sticky'],['cmoon','cm'],['whitesnake','ws'],['purplehaze','ph'],['weatherreport','weather'],['spacetrucking','space'],['paisleypark','paisley'],['killerqueen','kq'],['crazydiamond','cd'],['silverchariot','sc'],['silverchariotrequiem','scr']];
function matchName(f){var k=String(f).toLowerCase().replace(/\.(mp3|ogg|wav|m4a)$/i,'').replace(/[^a-z0-9]/g,'');
for(var i=0;i<ALIAS.length;i++){if(ALIAS[i][0]===k)return ALIAS[i][1];}if(SND.hasOwnProperty(k))return k;return null;}
S.unlock=ac;S.ev=function(n){ac();if(playSnd(n))return;var f=SYN[n];if(f)f();};
S.stand=function(id,kind){ac();if(playSnd(id))return;var f=SYN[kind];if(f)f();};
var IM={on:false,au:null,t:0,step:0};
function synthIntro(){ac();if(!AC||IM.t)return;
var bass=[55,55,65.41,49],lead=[220,261.63,329.63,392,329.63,261.63,220,196];
IM.t=setInterval(function(){if(!soundOn)return;var s=IM.step++;
tone(bass[Math.floor(s/4)%4]*2,.24,'sawtooth',.09);
if(s%2===0)tone(lead[(s/2)%8],.15,'square',.055);
if(s%8===0)tone(bass[Math.floor(s/8)%4],.45,'triangle',.11);
if(s%16===8)tone(110,.3,'sawtooth',.08,220);
},150);}
window.stopIntroMusic=function(){IM.on=false;clearInterval(IM.t);IM.t=0;
try{if(IM.au){IM.au.pause();IM.au=null;}}catch(e){}};
window.startIntroMusic=function(){if(IM.on)return;IM.on=true;
var a=new Audio('intro.mp3');a.loop=true;IM.au=a;var tried=false;
function go(){if(tried)return;tried=true;
a.addEventListener('error',function(){synthIntro();},{once:true});
var p=a.play();if(p&&p.catch)p.catch(function(){synthIntro();});}
go();
document.addEventListener('pointerdown',go,{once:true});
setTimeout(go,1500);};
function initSound(){renderTable();renderSnd();
safe(function(){var s=localStorage.getItem('jc_snd');if(s){var o=JSON.parse(s);Object.keys(o).forEach(function(n){LOC[n]=o[n];var a=new Audio(o[n]);a.preload='auto';a.addEventListener('canplaythrough',function(){setSnd(n,a,1);},{once:true});a.load();});}},'sndloc');
loadFiles();
$('bLocal').onclick=function(){$('sndFiles').click();};
$('sndFiles').onchange=function(){var f=this.files,ok=0;for(var i=0;i<f.length;i++){var n=matchName(f[i].name);if(n){addLoc(n,f[i]);ok++;}}this.value='';toast(ok?('📁 Загружено: '+ok):'Имена не распознаны');};
['pointerdown','touchstart','click','keydown'].forEach(function(ev){document.addEventListener(ev,ac,{passive:true});});}
var FX={trail:function(){},burst:function(){},stand:function(){},afterMove:function(){},reset:function(){},play:function(){}};
var Link={ok:false,kind:'',room:'',my:null,host:false,playing:false,seek:false,inv:null,
send:function(){},challenge:function(){toast('🌐 Сеть ещё подключается');},grant:function(){},watch:function(){},unwatch:function(){},refresh:function(){},
join:function(){},stop:function(){},retry:function(){},share:function(){},toggleSeek:function(){}};
function initUI(){
$('verChip').textContent=VERSION;$('verLine').textContent='Версия: '+VERSION;$('introVer').textContent=VERSION;
var tb=document.querySelectorAll('#tabs button');for(var i=0;i<tb.length;i++)(function(b){b.onclick=function(){showScr(b.getAttribute('data-s'));vib(8);};})(tb[i]);
$('board').addEventListener('click',function(e){var s=e.target.closest('.sq');if(s)tap(+s.getAttribute('data-d'));});
window.addEventListener('resize',sizes);
if(window.ResizeObserver){try{new ResizeObserver(sizes).observe($('board'));}catch(e){}}
$('netChip').onclick=function(){showScr('scr-friends');};
$('standBtn').onclick=function(){S.unlock();if(pend){cancelPick();return;}if(!canStand()){toast(botOff(G.turn)?'У бота стенды выключены':'Стенд не готов');return;}beginStand(G.turn,false);};
$('pickCancel').onclick=cancelPick;
$('lbBot').onclick=function(){lobby=false;mode='bot';set('mode','bot');segMark('sgMode','bot');startOff();};
$('lbFriend').onclick=function(){mode='net';set('mode','net');segMark('sgMode','net');showScr('scr-friends');toast('👥 Создай ссылку или вызови друга');};
$('lbRand').onclick=function(){lobby=false;mode='net';set('mode','net');segMark('sgMode','net');newGame();Link.toggleSeek();};
$('sideW').onclick=function(){side='w';$('sideW').classList.add('on');$('sideB').classList.remove('on');buildCards();};
$('sideB').onclick=function(){side='b';$('sideB').classList.add('on');$('sideW').classList.remove('on');buildCards();};
seg('sgMode',function(v){mode=v;set('mode',v);if(v!=='net'){Link.stop();startOff();}else{showScr('scr-friends');ui();}});
seg('sgSide',function(v){huC=v;botC=(v===W)?B:W;set('side',v);if(mode!=='net')startOff();});
seg('sgLvl',function(v){lvl=+v;set('level',v);ui();});
seg('sgTheme',function(v){theme=v;set('theme',v);themeApply();});
seg('sgStyle',function(v){bstyle=v;set('style',v);themeApply();});
$('muteB').onclick=function(){soundOn=!soundOn;set('sound',soundOn);syncMute();S.unlock();if(soundOn)S.ev('select');else if(window.stopIntroMusic)window.stopIntroMusic();};
$('tgSnd').onclick=function(){soundOn=!soundOn;set('sound',soundOn);syncMute();S.unlock();if(soundOn)S.ev('select');};
$('tgVib').onclick=function(){this.classList.toggle('on');vibOn=this.classList.contains('on');set('vib',vibOn);vib(20);};
$('tgGlow').onclick=function(){glowOn=!glowOn;set('glow',glowOn);this.classList.toggle('on',glowOn);themeApply();buildPrev();rebuild();};
$('tgFx').onclick=function(){fxOn=!fxOn;set('fx',fxOn);this.classList.toggle('on',fxOn);if(!fxOn)FX.reset();toast(fxOn?'🎬 Эффекты вкл':'🎬 Эффекты выкл');};
$('pszR').oninput=function(){psz=this.value/100;set('psz',psz);rebuild();};
$('volR').oninput=function(){vol=this.value/100;set('vol',vol);};
$('bTest').onclick=function(){S.unlock();soundOn=true;syncMute();set('sound',true);S.ev('win');toast('🔔 Тест звука');};
$('bReset').onclick=function(){stats={w:0,l:0,d:0};saveStats();toast('Статистика сброшена');};
$('newB').onclick=function(){if(lobby){toLobby();return;}if(pend){cancelPick();return;}if(mode==='net'){if(Link.playing){Link.send({t:'rs',wK:kings.w,bK:kings.b});newGame();}else toast('Сначала подключи соперника');}else startOff();};
$('undoB').onclick=undo;
$('oAgain').onclick=function(){closeAll();if(mode==='net'&&Link.playing)Link.send({t:'rs',wK:kings.w,bK:kings.b});newGame();};
$('oMenu').onclick=function(){closeAll();toLobby();showScr('scr-game');};
$('helpB').onclick=function(){helpRows();$('mHelp').classList.add('show');};
$('hClose').onclick=function(){$('mHelp').classList.remove('show');};
$('myId').innerHTML=UID+'<small>твой ID — его дают другу для добавления</small>';
$('copyId').onclick=function(){copyTxt(UID);};
$('myNameIn').value=myName();
$('saveName').onclick=function(){var v=$('myNameIn').value.trim()||'Игрок';try{localStorage.setItem('jc_name',v);}catch(e){}toast('Имя сохранено');Link.refresh();};
$('addBtn').onclick=function(){var v=$('addId').value.trim();if(!/^u[a-z0-9]{6,}$/i.test(v)){toast('Неверный ID');return;}
if(v===UID){toast('Это ты 🙂');return;}if(friends.some(function(f){return f.id===v;})){toast('Уже в друзьях');return;}
friends.push({id:v,name:''});set('friends',friends);$('addId').value='';Link.watch(v);renderFriends();toast('Друг добавлен');};
$('shareBtn').onclick=function(){Link.share();};
$('bInv').onclick=function(){var r='r'+Math.random().toString(36).slice(2,9);
$('invBox').hidden=false;$('invLink').value='https://t.me/'+BOT+'/app?startapp=r_'+r;
mode='net';set('mode','net');segMark('sgMode','net');Link.join(r,true);};
$('invCopy').onclick=function(){copyTxt($('invLink').value);};
$('bRand').onclick=function(){lobby=false;mode='net';set('mode','net');segMark('sgMode','net');newGame();Link.toggleSeek();};
$('bRetry').onclick=function(){Link.retry();};
$('joinGo').onclick=function(){var v=$('joinIn').value.trim(),m=v.match(/r_([A-Za-z0-9\-]+)/);
if(m){mode='net';set('mode','net');segMark('sgMode','net');Link.join(m[1],false);showScr('scr-game');}else toast('Не нашёл код комнаты');};
$('invAccept').onclick=function(){$('mInv').classList.remove('show');if(Link.inv){mode='net';set('mode','net');segMark('sgMode','net');Link.join(Link.inv.room,false);showScr('scr-game');}Link.inv=null;};
$('invDecline').onclick=function(){$('mInv').classList.remove('show');Link.inv=null;};
buildSw();buildSkins();buildHeroes();buildCards();labels();syncMute();renderFriends();initAdmin();}
function loadCfg(){
get('skin',function(v){if(v&&SKINS[v]&&(!SKINS[v].lock||isAdmin())){skin=v;buildSkins();rebuild();rCaps();}});
get('hero',function(v){if(v){hero=v;buildHeroes();buildPrev();rebuild();}});
get('kings',function(v){if(v&&v.w&&v.b){kings=v;labels();buildCards();rebuild();}});
get('theme',function(v){if(v!==null){theme=v;segMark('sgTheme',v);themeApply();}});
get('style',function(v){if(v!==null){bstyle=v;segMark('sgStyle',v);themeApply();}});
get('accent',function(v){if(v){accent=v;buildSw();themeApply();}});
get('side',function(v){if(v){huC=v;botC=(v===W)?B:W;segMark('sgSide',v);}});
get('level',function(v){if(v!==null){lvl=+v;segMark('sgLvl',v);ui();}});
get('sound',function(v){if(v!==null){soundOn=v;syncMute();}});
get('vib',function(v){if(v!==null){vibOn=v;$('tgVib').classList.toggle('on',v);}});
get('glow',function(v){if(v!==null){glowOn=v;$('tgGlow').classList.toggle('on',v);themeApply();}});
get('fx',function(v){if(v!==null){fxOn=v;$('tgFx').classList.toggle('on',v);}});
get('psz',function(v){if(v!==null){psz=v;$('pszR').value=Math.round(v*100);}});
get('vol',function(v){if(v!==null){vol=v;$('volR').value=Math.round(vol*100);}});
get('stats',function(v){if(v){stats=v;saveStats();}});
get('friends',function(v){if(v&&v.length){friends=v;renderFriends();friends.forEach(function(f){Link.watch(f.id);});}});}
safe(initSound,'snd0');
safe(function(){if(TG){try{TG.ready();TG.expand();if(TG.setHeaderColor)TG.setHeaderColor('#12061f');if(TG.setBackgroundColor)TG.setBackgroundColor('#12061f');CS=TG.CloudStorage;}catch(e){}}},'tg');
safe(loadGrants,'grants');
safe(initUI,'ui');
safe(function(){orient=W;toLobby();},'game');
safe(loadCfg,'cfg');
safe(function(){window.startIntroMusic();},'imus');
setTimeout(function(){safe(function(){var b=$('board');if(!b||b.children.length!==64){toast('🔧 Пересборка доски');toLobby();}},'heal');},900);
if(TG&&TG.BackButton){try{TG.BackButton.onClick(function(){if(pend){cancelPick();return;}
var o=document.querySelectorAll('.ov.show');if(o.length)o[o.length-1].classList.remove('show');
else if(!$('scr-game').classList.contains('on'))showScr('scr-game');else TG.close();});TG.BackButton.show();}catch(e){}}
window.__coreB=true;
