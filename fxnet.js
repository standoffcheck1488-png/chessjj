// FILE 2/2 : fxnet.js  (положить рядом с index.html)
'use strict';
safe(function(){
window.__fxOk=true;
var cv=$('fx'),cx=cv.getContext('2d'),P=[],run=false,fT=0,tsT=0,zT=0,ivT=0,tsActive=false,aT=0;
var av=$('armCv');if(!av){av=document.createElement('canvas');av.id='armCv';document.body.appendChild(av);}
var ax=av.getContext('2d');
var sc=$('scan');if(!sc){sc=document.createElement('div');sc.id='scan';document.body.appendChild(sc);}
var mz=$('menace');if(!mz){mz=document.createElement('div');mz.id='menace';document.body.appendChild(mz);}
function rs(){var d=Math.min(2,window.devicePixelRatio||1);
cv.width=innerWidth*d;cv.height=innerHeight*d;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';cx.setTransform(d,0,0,d,0,0);
av.width=innerWidth*d;av.height=innerHeight*d;av.style.width=innerWidth+'px';av.style.height=innerHeight+'px';ax.setTransform(d,0,0,d,0,0);}
rs();window.addEventListener('resize',function(){rs();ax.clearRect(0,0,innerWidth,innerHeight);});
function rect(){return $('board').getBoundingClientRect();}
function xy(sq){var r=rect(),d=l2d(sq);return{x:r.left+((d&7)+.5)*r.width/8,y:r.top+((d>>3)+.5)*r.height/8,cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width};}
function add(o){var p={x:0,y:0,vx:0,vy:0,g:0,l:0,ttl:40,s:4,r:0,vr:0,c:'#fff',t:'spark',w:2};for(var k in o)p[k]=o[k];P.push(p);if(P.length>460)P.splice(0,P.length-460);}
function go(){if(!run){run=true;requestAnimationFrame(loop);}}
function flash(c,o,ms){var f=$('fxFlash');f.style.background=c;f.style.opacity=o;clearTimeout(fT);fT=setTimeout(function(){f.style.opacity=0;},ms);}
function invFlash(ms){document.body.classList.add('tsinv');clearTimeout(ivT);ivT=setTimeout(function(){document.body.classList.remove('tsinv');},ms||140);}
function shake(){var s=$('shell');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');}
function sp(x,y,c,n,v){for(var i=0;i<n;i++){var a=Math.random()*6.283,s=v*(.35+Math.random());add({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.13,c:c,s:1.6+Math.random()*3,ttl:26+Math.random()*20});}}
function ring(x,y,c,n){for(var i=0;i<n;i++)add({x:x,y:y,t:'ring',c:c,s:4+i*9,ttl:26+i*7,w:3.2-i*.5});}
function shock(x,y,c){add({x:x,y:y,t:'ring',c:c,s:8,ttl:22,w:6});add({x:x,y:y,t:'ring',c:'#fff',s:2,ttl:16,w:2});}
function shard(x,y,c,n){for(var i=0;i<n;i++){var a=Math.random()*6.283,v=2+Math.random()*4.5;add({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.18,t:'shard',c:c,s:4+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.5,ttl:32+Math.random()*18});}}
function mist(x,y,c,n){for(var i=0;i<n;i++)add({x:x+(Math.random()-.5)*110,y:y+(Math.random()-.5)*80,vx:(Math.random()-.5)*.7,vy:-.5-Math.random()*.7,t:'mist',c:c,s:12+Math.random()*20,ttl:42+Math.random()*22});}
function clockFx(x,y,c,d){add({x:x,y:y,t:'clock',c:c,s:44,ttl:44,vr:d,w:2.4});}
function thread(x,y,c,n){for(var i=0;i<n;i++)add({x:x,y:y,t:'thread',c:c,s:46+Math.random()*80,r:Math.random()*6.283,ttl:28+Math.random()*16,vr:(Math.random()-.5)*.12});}
function snow(x,y,n){for(var i=0;i<n;i++)add({x:x+(Math.random()-.5)*150,y:y+(Math.random()-.5)*150,vx:(Math.random()-.5)*.7,vy:.5+Math.random()*.9,t:'shard',c:'#8fe8ff',s:2.5+Math.random()*4,r:Math.random()*6,vr:(Math.random()-.5)*.28,ttl:38+Math.random()*22});}
function punch(x,y,c){add({x:x,y:y,t:'punch',c:c,s:14+Math.random()*12,ttl:12,r:Math.random()*6.283,w:3});}
function cardsFx(x,y,n){for(var i=0;i<n;i++){var a=Math.random()*6.283,v=2+Math.random()*3;add({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,g:.12,t:'card',c:'#fff',s:7+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.3,ttl:36+Math.random()*16});}}
function slashFX(n){for(var i=0;i<n;i++)add({x:0,y:Math.random()*innerHeight,t:'slash',s:innerWidth,ttl:12+Math.random()*10,c:'#ff2e5f',w:2+Math.random()*3,r:(Math.random()-.5)*.10});}
function fallFX(n,c,fast){for(var i=0;i<n;i++)add({x:Math.random()*innerWidth,y:-60-Math.random()*200,t:'fall',vx:(Math.random()-.5)*1.5,vy:(fast?10:5)+Math.random()*6,g:.45,s:50+Math.random()*90,c:c||'#9fd8ff',ttl:70,w:2});}
function glitchless(b){for(var i=0;i<8;i++)add({x:b.cx+(Math.random()-.5)*b.w,y:b.cy+(Math.random()-.5)*b.w,t:'slash',s:60+Math.random()*80,ttl:10,c:'#5e8bff',w:2,r:Math.random()*3});}
function boltFx(x,y){add({x:x,y:y-150,t:'fall',vx:0,vy:14,g:0,s:150,c:'#a0d8ef',ttl:14,w:3});}
function loop(){cx.clearRect(0,0,innerWidth,innerHeight);var armDrawn=false;
for(var i=P.length-1;i>=0;i--){var p=P[i];p.l++;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=p.vr;var t=p.l/p.ttl;
if(t>=1){P.splice(i,1);continue;}
cx.globalAlpha=Math.max(0,1-t);cx.strokeStyle=p.c;cx.fillStyle=p.c;cx.lineWidth=p.w;
if(p.t==='spark'){cx.beginPath();cx.arc(p.x,p.y,Math.max(.4,p.s*(1-t*.6)),0,6.283);cx.fill();}
else if(p.t==='ring'){cx.beginPath();cx.arc(p.x,p.y,p.s+p.l*4.2,0,6.283);cx.stroke();}
else if(p.t==='slash'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=(1-t)*.8;cx.beginPath();cx.moveTo(0,0);cx.lineTo(p.s,0);cx.stroke();cx.restore();}
else if(p.t==='fall'){cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*6,p.y-p.s);cx.stroke();}
else if(p.t==='shard'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.beginPath();cx.moveTo(0,-p.s);cx.lineTo(p.s*.55,p.s);cx.lineTo(-p.s*.55,p.s);cx.closePath();cx.fill();cx.restore();}
else if(p.t==='card'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillRect(-p.s*.6,-p.s,p.s*1.2,p.s*2);cx.strokeStyle='#5e8bff';cx.lineWidth=1.5;cx.strokeRect(-p.s*.6,-p.s,p.s*1.2,p.s*2);cx.restore();}
else if(p.t==='mist'){cx.globalAlpha=(1-t)*.34;cx.beginPath();cx.arc(p.x,p.y,p.s*(1+t*.8),0,6.283);cx.fill();}
else if(p.t==='clock'){cx.save();cx.translate(p.x,p.y);cx.beginPath();cx.arc(0,0,p.s,0,6.283);cx.stroke();var a=p.l*.32*p.vr;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(a)*p.s*.7,Math.sin(a)*p.s*.7);cx.stroke();cx.restore();}
else if(p.t==='thread'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.beginPath();cx.moveTo(-p.s,0);for(var s=-p.s;s<p.s;s+=7)cx.lineTo(s,Math.sin(s*.32+p.l*.45)*6);cx.stroke();cx.restore();}
else if(p.t==='punch'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);for(var j=0;j<6;j++){var a2=j*1.047;cx.beginPath();cx.moveTo(Math.cos(a2)*p.s*.35,Math.sin(a2)*p.s*.35);cx.lineTo(Math.cos(a2)*p.s*(1+t*1.25),Math.sin(a2)*p.s*(1+t*1.25));cx.stroke();}cx.restore();}
else if(p.t==='arm'){drawArm(p,t);armDrawn=true;}}
cx.globalAlpha=1;
if(!armDrawn)ax.clearRect(0,0,innerWidth,innerHeight);
if(P.length)requestAnimationFrame(loop);else{run=false;cx.clearRect(0,0,innerWidth,innerHeight);ax.clearRect(0,0,innerWidth,innerHeight);}}
function drawArm(p,t){
var ext=(t<.32)?(t/.32):((t<.64)?1:Math.max(0,1-(t-.64)/.36));
var x0=p.x,y0=p.y,x1=p.x+(p.tx-p.x)*ext,y1=p.y+(p.ty-p.y)*ext;
ax.clearRect(0,0,innerWidth,innerHeight);
var g=ax.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(123,92,255,.15)');g.addColorStop(1,'rgba(190,160,255,.9)');
ax.strokeStyle=g;ax.lineCap='round';ax.lineWidth=12*(1-t*.3);
ax.beginPath();ax.moveTo(x0,y0);ax.lineTo(x1,y1);ax.stroke();
ax.fillStyle='rgba(214,198,255,.95)';ax.beginPath();ax.arc(x1,y1,10,0,6.283);ax.fill();
ax.strokeStyle='rgba(255,255,255,.6)';ax.lineWidth=2;ax.beginPath();ax.arc(x1,y1,14,0,6.283);ax.stroke();}
function menace(txt,xp,yp,size,col){var e=document.createElement('div');e.className='mnz';e.textContent=txt;
e.style.left=(xp!=null?xp:(8+Math.random()*80))+'%';e.style.top=(yp!=null?yp:(14+Math.random()*64))+'%';
e.style.fontSize=(size||24)+'px';e.style.color=col||'rgba(255,255,255,.8)';mz.appendChild(e);
setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},1500);}
function banner(name,sub,col){var c=$('cine');$('cineName').textContent=name;$('cineSub').textContent=sub||'STAND';
$('cineName').style.color=col||'#fff';c.classList.remove('go');void c.offsetWidth;c.classList.add('go');}
function zoom(sq,s,ms){var w=$('bwrap'),d=l2d(sq);
w.style.transformOrigin=(((d&7)+.5)/8*100)+'% '+(((d>>3)+.5)/8*100)+'%';
w.style.transform='scale('+s+')';clearTimeout(zT);zT=setTimeout(function(){w.style.transform='scale(1)';},ms);}
function ghost(sq,color,red){if(sq==null||sq<0)return;
var d=l2d(sq),e=document.createElement('div');e.className='pc ghost '+color+' k';
e.style.setProperty('--f',d&7);e.style.setProperty('--r',d>>3);
if(red)e.style.filter='blur(1.2px) sepia(1) saturate(4) hue-rotate(-30deg)';
var s=document.createElement('span');s.className='ke';s.textContent=KS(color).e;s.style.fontSize='calc(var(--sq)*'+(psz*.64)+')';e.appendChild(s);
$('pieces').appendChild(e);setTimeout(function(){e.classList.add('fade');},90);
setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},680);}
function ora(sq){banner('ORA COUNTER','COUNTER','#ffd75e');S.ev('ora');vib(60);
var b=xy(sq==null?0:sq);shock(b.x,b.y,'#ffd75e');flash('#ff6fae',.2,110);
for(var i=0;i<8;i++)(function(j){setTimeout(function(){var px=b.cx+(Math.random()-.5)*b.w*.75,py=b.cy+(Math.random()-.5)*b.w*.75;
punch(px,py,'#ffd75e');sp(px,py,'#ff6fae',8,6);if(j%2===0)shake();go();},j*48);})(i);go();}
var ARM={hand:1,sticky:1,ws:1,sc:1,sp:1};
var NM={sp:'STAR PLATINUM',tw:'THE WORLD',kc:'KING CRIMSON',mih:'MADE IN HEAVEN',cd:'CRAZY DIAMOND',sc:'SILVER CHARIOT',scr:'REQUIEM',kq:'KILLER QUEEN',horus:'HORUS',ger:'GER',ge:'GOLD EXPERIENCE',sf:'STONE FREE',tusk:'TUSK ACT4',sw:'SOFT & WET',hand:'STAR FINGER',kiss:'KISS',sticky:'STAR FINGER',ws:'WHITESNAKE',d4c:'D4C',ph:'PURPLE HAZE',mandom:'MANDOM',space:'SPACE TRUCKING',paisley:'PAISLEY PARK',weather:'WEATHER REPORT',cm:'C-MOON'};
function timestop(ms){tsActive=true;document.body.classList.add('timestop');S.ev('timestop');
clearTimeout(tsT);tsT=setTimeout(function(){tsActive=false;document.body.classList.remove('timestop');flash('#ffe08a',.18,140);S.ev('resume');},ms||2000);}
FX.reset=function(){try{tsActive=false;document.body.classList.remove('timestop','tsinv');
$('bwrap').style.transform='scale(1)';$('bwrap').classList.remove('tear');
clearTimeout(tsT);clearTimeout(zT);clearTimeout(ivT);P.length=0;
ax.clearRect(0,0,innerWidth,innerHeight);}catch(e){}};
FX.trail=function(f,t,c){if(!fxOn)return;try{var a=xy(f),b=xy(t),col=(c==='w')?'#ffe08a':'#b58cff';
for(var i=0;i<7;i++){var q=i/6;add({x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q,c:col,s:2.2,ttl:11+i*2});}go();}catch(e){}};
FX.burst=function(sq){if(!fxOn)return;try{var b=xy(sq);shock(b.x,b.y,'#ff5c7f');sp(b.x,b.y,'#ffd75e',14,4.5);shard(b.x,b.y,'#ff8fa8',7);go();}catch(e){}};
FX.play=function(id,sq){if(!fxOn)return;try{var b=xy(sq==null?0:sq);
if(id==='kq'){flash('#ff6fae',.45,160);shock(b.x,b.y,'#ff6fae');shock(b.x,b.y,'#fff');ring(b.x,b.y,'#ff6fae',4);sp(b.x,b.y,'#ff6fae',30,6);shard(b.x,b.y,'#ffd75e',14);shake();setTimeout(shake,120);setTimeout(shake,240);}
go();}catch(e){}};
FX.afterMove=function(m,col,wasKing,wasChain,wasExtra,wasCap){if(!fxOn)return;try{
if(wasKing&&tsActive){ghost(m.from,col,false);ghost(m.to,col,false);zoom(m.to,1.14,800);}
else if(wasKing&&wasChain){ghost(m.from,col,true);ghost(m.to,col,true);}
if(wasCap&&(tsActive||wasChain||wasExtra))ora(m.to);}catch(e){}};
FX.stand=function(id,sq,col){if(!fxOn||!G)return;try{
var k=KS(col),kk=fk(G.board,col),b=xy((sq==null||sq<0)?kk:sq);
banner(NM[id]||'STAND',(id==='tw')?'TIME STOP':(ARM[id]?'STAR FINGER':'STAND'),k.col);
flash(k.col,.2,130);shock(b.x,b.y,k.col);ring(b.x,b.y,k.col,3);sp(b.x,b.y,'#fff',14,3.4);
zoom((sq==null||sq<0)?kk:sq,1.07,650);
for(var i=0;i<3;i++)(function(j){setTimeout(function(){menace('ゴ');},j*120);})(i);
var ke=(kk>=0)?pcE[G.board[kk].id]:null;
if(ke){ke.classList.add('hot');setTimeout(function(){if(ke)ke.classList.remove('hot');},1200);}
if(id==='tw'){invFlash(160);timestop(2000);clockFx(b.cx,b.cy,'#ffd75e',1);shake();}
else if(id==='sp'){invFlash(120);timestop(1200);
for(var j=0;j<9;j++)(function(q){setTimeout(function(){var px=b.cx+(Math.random()-.5)*b.w*.8,py=b.cy+(Math.random()-.5)*b.w*.8;
punch(px,py,'#b9a6ff');sp(px,py,'#7b5cff',9,6.5);flash('#7b5cff',.12,60);if(q%2===0)shake();go();},q*55);})(j);}
else if(id==='kc'){slashFX(7);var w=$('bwrap');w.classList.remove('tear');void w.offsetWidth;w.classList.add('tear');
flash('#ff2e5f',.28,150);shake();setTimeout(function(){slashFX(4);},220);setTimeout(function(){w.classList.remove('tear');},1100);}
else if(id==='ger'){flash('#ffd75e',.4,170);var r=rect();shock(r.left+r.width/2,r.top+r.height/2,'#ffd75e');
ring(r.left+r.width/2,r.top+r.height/2,'#ffd75e',5);thread(r.left+r.width/2,r.top+r.height/2,'#ffe08a',8);}
else if(id==='ge'){thread(b.x,b.y,'#8bd34a',10);sp(b.x,b.y,'#8bd34a',20,3.5);ring(b.x,b.y,'#8bd34a',3);flash('#8bd34a',.18,130);}
else if(id==='sf'){thread(b.x,b.y,'#4dd0e1',12);shock(b.x,b.y,'#4dd0e1');sp(b.x,b.y,'#4dd0e1',16,4);}
else if(id==='tusk'){ring(b.x,b.y,'#ffb347',5);clockFx(b.x,b.y,'#ffb347',3);sp(b.x,b.y,'#ffb347',18,4.5);}
else if(id==='sw'){mist(b.x,b.y,'#6fb7ff',10);ring(b.x,b.y,'#6fb7ff',3);sp(b.x,b.y,'#6fb7ff',16,3);}
else if(id==='kiss'){sp(b.x,b.y,'#ff6fae',22,3.6);ring(b.x,b.y,'#ff6fae',3);menace('💋',46,30,26,'#ff6fae');flash('#ff6fae',.16,120);}
else if(id==='sticky'){thread(b.x,b.y,'#7fe0c4',10);shock(b.x,b.y,'#7fe0c4');slashFX(3);flash('#7fe0c4',.16,120);}
else if(id==='ws'){cardsFx(b.x,b.y,7);sp(b.x,b.y,'#b6ff5e',16,3.4);ring(b.x,b.y,'#b6ff5e',3);}
else if(id==='d4c'){cardsFx(b.x,b.y,8);sp(b.x,b.y,'#4f86ff',16,3.6);sp(b.x,b.y,'#ff2e5f',16,3.6);flash('#4f86ff',.2,140);}
else if(id==='mandom'){clockFx(b.x,b.y,'#ff9d4d',-3);ring(b.x,b.y,'#ff9d4d',3);menace('🕐',50,26,26,'#ff9d4d');}
else if(id==='space'){cardsFx(b.x,b.y,9);glitchless(b);flash('#5e8bff',.2,140);}
else if(id==='paisley'){thread(b.x,b.y,'#3ad6a0',8);cardsFx(b.x,b.y,6);sp(b.x,b.y,'#3ad6a0',16,3.4);}
else if(id==='weather'){fallFX(20,'#a0d8ef',false);mist(b.x,b.y,'#a0d8ef',10);boltFx(b.x,b.y);}
else if(id==='kq'){flash('#ff6fae',.5,170);shock(b.x,b.y,'#ff6fae');ring(b.x,b.y,'#ff6fae',4);sp(b.x,b.y,'#ff6fae',30,6);shard(b.x,b.y,'#ffd75e',14);shake();setTimeout(shake,130);}
else if(id==='cd'){shard(b.x,b.y,'#7fe0c4',18);shock(b.x,b.y,'#7fe0c4');flash('#7fe0c4',.2,130);}
else if(id==='sc'){sp(b.x,b.y,'#d8d8e8',20,5.5);ring(b.x,b.y,'#d8d8e8',4);slashFX(4);}
else if(id==='cm'){ring(b.x,b.y,'#7cffcb',4);sp(b.x,b.y,'#7cffcb',20,3.6);flash('#7cffcb',.18,130);}
else if(id==='mih'){fallFX(24,'#9fd8ff',false);setTimeout(function(){fallFX(28,'#cfefff',true);},350);
setTimeout(function(){fallFX(32,'#ffffff',true);},750);clockFx(b.cx,b.cy,'#9fd8ff',6);}
else if(id==='horus'){snow(b.x,b.y,28);shard(b.x,b.y,'#8fe8ff',16);flash('#8fe8ff',.25,150);}
else if(id==='ph'){mist(b.x,b.y,'#b06bff',16);sp(b.x,b.y,'#b06bff',18,3.5);flash('#b06bff',.2,130);}
else if(id==='scr'){invFlash(120);thread(b.x,b.y,'#c06bff',12);ring(b.x,b.y,'#c06bff',5);menace('レクイエム',40,24,24,'#c06bff');}
if(ARM[id]&&kk>=0){var o=(col===W)?B:W,best=-1,bd=99;
for(var q2=0;q2<64;q2++){var pp=G.board[q2];if(pp&&pp.c===o&&pp.t!=='k'){var dd=Math.abs((q2>>3)-(kk>>3))+Math.abs((q2&7)-(kk&7));if(dd<bd){bd=dd;best=q2;}}}
var tgt2=(sq!=null&&sq>=0&&sq!==kk)?sq:best;
if(tgt2>=0){var t2=xy(tgt2);S.ev('arm');add({x:b.cx,y:b.cy,tx:t2.x,ty:t2.y,t:'arm',ttl:40,c:'#b58cff'});
setTimeout(function(){shock(t2.x,t2.y,'#b9a6ff');sp(t2.x,t2.y,'#fff',10,4);go();},260);}}
go();}catch(e){}};
},'fx');

safe(function(){
window.__netOk=true;
var NS='jcchess2/';
var sock=null,kind='',subs={},retryT=0,beatT=0,seekT=0,pingT=0,probT=0,pending=null,idx=0,tries=0,reloopT=0;
var fails={},openedAt=0,inProb=false,lastOkToast=0,retryDelay=2500,connecting=false;
var BACK=[
{k:'mqtt',n:'EMQX',u:'wss://broker.emqx.io:8084/mqtt'},
{k:'mqtt',n:'HiveMQ',u:'wss://broker.hivemq.com:8884/mqtt'},
{k:'raw',n:'PieSocket',u:'wss://demo.piesocket.com/v3/jcchess?api_key=VCXCEuvhGcBDP7XhiJJUDvR1e1D3eiVjgZ9VRiaV&notify_self=1'},
{k:'mqtt',n:'Mosquitto',u:'wss://test.mosquitto.org:8081/'}];
function st(t,c){var e=$('netSt');if(e){e.textContent=t;e.className=c||'';}
var ch=$('netChip');ch.textContent=Link.ok?('🌐 '+Link.kind):'🌐 …';ch.className='chip'+(Link.ok?' on':'');
var kk=$('netKind');if(kk)kk.textContent=Link.ok?Link.kind:'—';}
function enc(s){var a=[];for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);
if(c<128)a.push(c);else if(c<2048){a.push(192|(c>>6),128|(c&63));}else{a.push(224|(c>>12),128|((c>>6)&63),128|(c&63));}}return a;}
function dec(u){try{return new TextDecoder().decode(u);}catch(e){var s='';for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return s;}}
function s2b(s){var b=enc(s);return [(b.length>>8),(b.length&255)].concat(b);}
function rl(n){var a=[];do{var b=n%128;n=Math.floor(n/128);if(n>0)b|=128;a.push(b);}while(n>0);return a;}
function pkt(t,body){return new Uint8Array([t].concat(rl(body.length)).concat(body));}
var rbuf=new Uint8Array(0),pid=1;
function mqConnect(ws){var cid='jc'+Math.random().toString(16).slice(2,10);
ws.send(pkt(0x10,s2b('MQTT').concat([4,2,0,60]).concat(s2b(cid))));}
function mqSub(topic){if(!sock||kind==='raw')return;pid=(pid+1)&65535;
sock.send(pkt(0x82,[(pid>>8),(pid&255)].concat(s2b(topic)).concat([0])));}
function mqPub(topic,msg,retain){if(!sock)return;
sock.send(pkt(retain?0x31:0x30,s2b(topic).concat(enc(msg))));}
function mqPing(){if(sock&&sock.readyState===1&&kind==='mqtt'){try{sock.send(new Uint8Array([0xC0,0x00]));}catch(e){}}}
function feed(ab){var nb=new Uint8Array(ab),m=new Uint8Array(rbuf.length+nb.length);
m.set(rbuf);m.set(nb,rbuf.length);rbuf=m;
for(;;){if(rbuf.length<2)return;var p=1,mult=1,len=0,b;
for(;;){if(p>=rbuf.length)return;b=rbuf[p++];len+=(b&127)*mult;mult*=128;if(!(b&128))break;}
if(rbuf.length<p+len)return;
var type=rbuf[0]>>4,body=rbuf.subarray(p,p+len);
if(type===3){var tl=(body[0]<<8)|body[1],topic=dec(body.subarray(2,2+tl)),off=2+tl;
if(((rbuf[0]>>1)&3)>0)off+=2;deliver(topic,dec(body.subarray(off)));}
else if(type===2){if(body[1]===0)ready();else{try{sock.close();}catch(e){}}}
rbuf=rbuf.subarray(p+len);}}
function deliver(topic,msg){
if(topic.indexOf(NS)!==0)return;
var t=topic.slice(NS.length);
if(t.indexOf('pres/')===0){var f=t.slice(5),p=null;try{p=msg?JSON.parse(msg):null;}catch(e){}
online[f]=!!(p&&p.online!==false&&(!p.ts||Date.now()-p.ts<95000));
var fr=null;for(var i=0;i<friends.length;i++){if(friends[i].id===f)fr=friends[i];}
if(fr&&p&&p.name)fr.name=p.name;renderFriends();return;}
if(t==='grants/'+UID){var g=null;try{g=msg?JSON.parse(msg):null;}catch(e){}if(g)applyGrants(g);return;}
if(t==='inbox/'+UID){var d=null;try{d=JSON.parse(msg);}catch(e){}
if(d&&d.t==='inv'&&d.from&&d.from!==UID&&d.room){Link.inv=d;$('invName').textContent=(d.name||'Игрок')+' вызывает тебя!';$('mInv').classList.add('show');vib(60);S.ev('check');}return;}
if(t.indexOf('lobby/')===0&&Link.seek){var sd=null;try{sd=msg?JSON.parse(msg):null;}catch(e){}
if(!sd||!sd.id||sd.id===UID||Date.now()-sd.ts>75000)return;
var lo=(UID<sd.id)?UID:sd.id,hi=(UID<sd.id)?sd.id:UID;Link.stop();toast('🎲 Соперник найден!');
Link.join('m'+lo+'-'+hi,UID===lo);return;}
if(!Link.room||t.indexOf('room/'+Link.room+'/')!==0)return;
var sub=t.slice(('room/'+Link.room+'/').length),x=null;try{x=JSON.parse(msg);}catch(e){return;}
if(!x||x.id===UID)return;
var opp=(Link.my===W)?B:W;
if(sub==='hello'&&!Link.host){if(!Link.seen){Link.seen=true;pub('hi',{id:UID});}return;}
if(sub==='hi'&&Link.host){if(!Link.seen){Link.seen=true;Link.playing=true;
pub('start',{id:UID,hc:Link.my,wK:kings.w,bK:kings.b});orient=Link.my;newGame();closeAll();ui();st('Соперник в игре ✓','good');toast('🌐 Соперник в игре!');}return;}
if(sub==='start'&&!Link.host){Link.seen=true;Link.playing=true;kings.w=x.wK;kings.b=x.bK;labels();buildCards();
Link.my=(x.hc===W)?B:W;orient=Link.my;newGame();closeAll();ui();st('Соперник в игре ✓','good');toast('Ты '+((Link.my===W)?'белые':'чёрные'));return;}
if(sub==='mv'){if(!Link.playing||G.turn!==opp)return;
var ms=legal(G),m=null;
for(var i2=0;i2<ms.length;i2++){if(ms[i2].from===x.f&&ms[i2].to===x.t2&&((ms[i2].pro||'')===(x.p||'')))m=ms[i2];}
if(!m){for(var j2=0;j2<ms.length;j2++){if(ms[j2].from===x.f&&ms[j2].to===x.t2)m=ms[j2];}}
if(m&&G.board[m.from]&&G.board[m.from].c===opp){if(m.pro&&!x.p)m.pro='q';play(m,true);}return;}
if(sub==='ab'){if(!Link.playing)return;safe(function(){finish(opp,x.k,{a:x.a,b:x.b,t:x.t2,move:x.mv,pull:x.pl},false);},'ns');setLock(false);hl();ui();rdyMark();return;}
if(sub==='rs'){kings.w=x.wK;kings.b=x.bK;labels();buildCards();newGame();closeAll();toast('Новая партия');return;}
if(sub==='bye'){Link.playing=false;Link.seen=false;st('Соперник отключился','bad');ui();return;}}
function pub(sub,obj,retain){if(!Link.ok)return;var topic=NS+'room/'+Link.room+'/'+sub,msg=JSON.stringify(obj);
if(kind==='raw'){try{sock.send(JSON.stringify({topic:topic,msg:msg}));}catch(e){}}
else mqPub(topic,msg,retain);}
function rawPub(topic,msg,retain){if(!Link.ok)return;
if(kind==='raw'){try{sock.send(JSON.stringify({topic:NS+topic,msg:msg}));}catch(e){}}
else mqPub(NS+topic,msg,retain);}
function sub(topic){subs[topic]=1;if(Link.ok&&kind!=='raw')mqSub(NS+topic);}
function okToast(t){var n=Date.now();if(n-lastOkToast>60000){lastOkToast=n;toast(t);}}
function ready(){Link.ok=true;tries=0;retryDelay=2500;
clearInterval(pingT);pingT=setInterval(mqPing,25000);
st('Онлайн подключён ✓','good');okToast('🌐 Онлайн: '+Link.kind);
sub('inbox/'+UID);sub('grants/'+UID);sub('lobby/+');
for(var i=0;i<friends.length;i++)sub('pres/'+friends[i].id);
beat();clearInterval(beatT);beatT=setInterval(beat,12000);
if(pending){var p=pending;pending=null;Link.join(p.room,p.host);}
if(Link.seek)startSeek();
renderFriends();ui();}
function beat(){if(!Link.ok)return;
rawPub('pres/'+UID,JSON.stringify({id:UID,name:myName(),online:true,ts:Date.now()}),true);
for(var i=0;i<friends.length;i++)sub('pres/'+friends[i].id);}
function nextIdx(){
for(var guard=0;guard<BACK.length;guard++){
if(idx>=BACK.length)idx=0;
var b=BACK[idx++];
if((fails[b.u]||0)<2)return b;
}
fails={};idx=0;return BACK[0];}
function connect(){clearTimeout(retryT);clearTimeout(reloopT);connecting=true;
if(tries>=8){tries=0;Link.ok=false;connecting=false;st('Серверы недоступны. Играй с ботом или вдвоём.','bad');
$('netChip').className='chip bad';$('netChip').textContent='🌐 офф';return;}
var b=nextIdx();kind=b.k;Link.kind=b.n;tries++;
st('Подключение: '+b.n+'…','');
var ws;try{ws=new WebSocket(b.u,(b.k==='mqtt')?['mqtt']:undefined);}catch(e){fails[b.u]=(fails[b.u]||0)+1;setTimeout(connect,300);return;}
sock=ws;rbuf=new Uint8Array(0);openedAt=Date.now();inProb=true;
clearTimeout(probT);probT=setTimeout(function(){inProb=false;},4000);
var done=false,to=setTimeout(function(){if(!done){done=true;fails[b.u]=(fails[b.u]||0)+1;try{ws.close();}catch(e){}connect();}},5000);
if(b.k==='mqtt')ws.binaryType='arraybuffer';
ws.onopen=function(){if(b.k==='mqtt')mqConnect(ws);else{done=true;clearTimeout(to);ready();}};
ws.onmessage=function(e){
if(b.k==='mqtt'){feed(e.data);}
else{var d=null;try{d=JSON.parse(typeof e.data==='string'?e.data:'');}catch(err){}
if(d&&d.topic&&typeof d.msg==='string')deliver(d.topic,d.msg);}};
ws.onerror=function(){if(!done){done=true;clearTimeout(to);fails[b.u]=(fails[b.u]||0)+1;try{ws.close();}catch(e){}connect();}};
ws.onclose=function(){clearTimeout(to);clearTimeout(probT);clearInterval(pingT);connecting=false;
var diedYoung=(Date.now()-openedAt)<4200;
if(diedYoung||inProb)fails[b.u]=(fails[b.u]||0)+1;
if(Link.ok){Link.ok=false;Link.playing=false;st('Связь потеряна, переподключаю…','bad');ui();
idx=0;clearTimeout(retryT);retryT=setTimeout(connect,retryDelay);retryDelay=Math.min(10000,retryDelay*1.8);}
else if(!done){done=true;st('Сервер '+b.n+' не ответил…','');clearTimeout(retryT);retryT=setTimeout(connect,400);}
};}
function startSeek(){if(!Link.ok){Link.seek=true;st('Ждём подключения к серверу…','');return;}
rawPub('lobby/'+UID,JSON.stringify({id:UID,ts:Date.now()}),true);
clearInterval(seekT);seekT=setInterval(function(){rawPub('lobby/'+UID,JSON.stringify({id:UID,ts:Date.now()}),true);},10000);}
Link.retry=function(){idx=0;tries=0;fails={};Link.ok=false;clearTimeout(reloopT);clearTimeout(retryT);
try{if(sock)sock.close();}catch(e){}sock=null;connect();st('Переподключение…','');};
Link.join=function(room,host){
if(Link.room&&Link.playing)pub('bye',{id:UID});
Link.room=room;Link.host=host;Link.my=huC;Link.playing=false;Link.seen=false;
mode='net';set('mode','net');segMark('sgMode','net');
sub('room/'+room+'/#');
if(!Link.ok){pending={room:room,host:host};st('Комната сохранена, ждём сеть…','');toast('🔗 Комната '+room+' готова, ждём сеть');newGame();ui();return;}
if(host){pub('hello',{id:UID},true);st('Комната создана. Ждём соперника…','');toast('🔗 Комната готова — отправь ссылку');}
else{pub('hi',{id:UID});st('Подключаемся к комнате…','');}
newGame();ui();};
Link.stop=function(){Link.seek=false;clearInterval(seekT);rawPub('lobby/'+UID,'',true);
var b=$('bRand');if(b){b.classList.remove('seeking');b.querySelector('span').textContent='🎲 Случайный соперник';}};
Link.toggleSeek=function(){if(Link.seek){Link.stop();st('Поиск отменён','');return;}
Link.seek=true;var b=$('bRand');b.classList.add('seeking');b.querySelector('span').textContent='⏳ Ищем… (отмена)';
st('Ищем случайного соперника…','');toast('🎲 Ищем соперника…');startSeek();};
Link.send=function(o){if(Link.playing&&Link.ok){o.id=UID;pub((o.t==='mv')?'mv':((o.t==='ab')?'ab':'rs'),o);}};
Link.grant=function(id,o){if(Link.ok)rawPub('grants/'+id,JSON.stringify(o),true);};
Link.watch=function(f){sub('pres/'+f);};
Link.unwatch=function(f){delete online[f];};
Link.refresh=beat;
Link.challenge=function(f){if(!Link.ok){toast('🌐 Сеть не подключена');return;}
var r='f'+Math.random().toString(36).slice(2,9);
rawPub('inbox/'+f,JSON.stringify({t:'inv',from:UID,name:myName(),room:r}));
Link.join(r,true);showScr('scr-game');toast('⚔ Вызов отправлен');};
Link.share=function(){var l='https://t.me/'+BOT+'/app',u='https://t.me/share/url?url='+encodeURIComponent(l)+'&text='+encodeURIComponent('♟ JoJo Stand Chess '+VERSION+' — заходи: '+l);
if(TG&&TG.openTelegramLink)TG.openTelegramLink(u);else window.open(u,'_blank');};
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&!Link.ok&&!connecting){clearTimeout(retryT);connect();}});
connect();
var rid=null;
if(TG&&TG.initDataUnsafe&&TG.initDataUnsafe.start&&String(TG.initDataUnsafe.start).indexOf('r_')===0)rid=String(TG.initDataUnsafe.start).slice(2);
var q=new URLSearchParams(location.search).get('inv');if(q&&q.indexOf('r_')===0)rid=q.slice(2);
if(rid)setTimeout(function(){Link.join(rid,false);showScr('scr-game');},400);
},'net');

setTimeout(function(){safe(function(){
if(!window.__fxOk||!window.__netOk){toast('⚠ fxnet.js загружен не полностью',true);}
},'tailcheck');},1500);
