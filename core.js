'use strict';
var VERSION='v2.9.0',BOT='Chessjj_bot';
function $(i){return document.getElementById(i);}
function safe(f,l){try{return f();}catch(e){if(window.console)console.warn(l,e);return null;}}
window.resumeAfterIntro=function(){safe(function(){sizes();S.unlock();},'intro');};
var W='w',B='b';
var ROLE={q:'Ферзь',r:'Ладья',b:'Слон',n:'Конь',p:'Пешка',k:'Король'};
var HINT={q:'по всем линиям',r:'по прямой',b:'по диагонали',n:'буквой Г',p:'вперёд, бьёт наискосок',k:'носитель стенда'};
var SKINS={classic:{n:'Классика',g:{q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}},jojo:{n:'JoJo',g:{q:'👑',r:'🗿',b:'⚡',n:'🐎',p:'🏹'}},neo:{n:'Neon',g:{q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}},castle:{n:'Замок',g:{q:'👸',r:'🏰',b:'🧙',n:'🐴',p:'🛡️'}},space:{n:'Космос',g:{q:'🛸',r:'🛰️',b:'☄️',n:'🌠',p:'🪐'}},sbr:{n:'SBR',g:{q:'🤠',r:'🗿',b:'🎩',n:'🐎',p:'⭐'}},go:{n:'Golden Wind',g:{q:'🌸',r:'🏛️',b:'🎩',n:'🐎',p:'🐞'}},so:{n:'Stone Ocean',g:{q:'🌊',r:'🗿',b:'🦋',n:'🐎',p:'🧵'}},manga:{n:'Манга',lock:1,g:{q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'}},gold:{n:'Золото',lock:1,g:{q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}},cards:{n:'Карты',lock:1,g:{q:'🃏',r:'🎴',b:'🀄',n:'🎰',p:'🎲'}}};
var HEROES=[{id:'none',n:'Обычные',e:'♟',c:null,d:null},{id:'jotaro',n:'Jotaro',e:'👊',c:'#7b5cff',d:'#2a1060'},{id:'dio',n:'DIO',e:'🌍',c:'#ffd75e',d:'#8a5a00'},{id:'joseph',n:'Joseph',e:'🎩',c:'#e8c07a',d:'#5a3a10'},{id:'avdol',n:'Avdol',e:'🔥',c:'#ff6b3a',d:'#7a2a00'},{id:'kakyoin',n:'Kakyoin',e:'🌸',c:'#3ae37f',d:'#0a5a2a'},{id:'polnareff',n:'Polnareff',e:'🗡',c:'#d8d8e8',d:'#404060'},{id:'iggy',n:'Iggy',e:'🐶',c:'#c8b89a',d:'#5a4a2a'}];
var KP=[
{id:'sp',n:'Star Platinum',e:'👊',col:'#7b5cff',cr:'ORA ORA!',ab:'extra',ch:4,ad:'доп. ход + ORA-шквал'},
{id:'tw',n:'The World',e:'🌍',col:'#ffd75e',cr:'ZA WARUDO!',ab:'extra',ch:8,ad:'стоп времени + доп. ход'},
{id:'kc',n:'King Crimson',e:'👑',col:'#ff2e5f',cr:'Время стёрто!',ab:'crimson',ch:10,ad:'2 доп. хода без взятий'},
{id:'ger',n:'GER',e:'♾️',col:'#c06bff',cr:'Реквием',ab:'undo',ch:6,ad:'откат 2 ходов врага'},
{id:'ge',n:'Gold Experience',e:'🐞',col:'#8bd34a',cr:'DORARARA!',ab:'revive',ch:4,ad:'воскрешает свою фигуру'},
{id:'sf',n:'Stone Free',e:'🧶',col:'#4dd0e1',cr:'ORA!',ab:'swap',ch:6,tg:1,ad:'обмен 2 своих фигур'},
{id:'tusk',n:'Tusk 4',e:'🌀',col:'#ffb347',cr:'Вращение!',ab:'freeze',ch:4,tg:1,ad:'заморозка врага'},
{id:'sw',n:'Soft & Wet',e:'💧',col:'#6fb7ff',cr:'Пузырь!',ab:'bubble',ch:8,tg:1,ad:'фигура ходит на 1 клетку'},
{id:'hand',n:'The Hand',e:'✋',col:'#9fb2c8',cr:'Star Finger!',ab:'pull',ch:8,tg:1,ad:'притянуть врага'},
{id:'kiss',n:'Kiss',e:'💋',col:'#ff6fae',cr:'Sticky!',ab:'clone',ch:7,tg:1,ad:'клон на 8 полуходов; повтор — телепорт'},
{id:'sticky',n:'Sticky Fingers',e:'🤐',col:'#7fe0c4',cr:'Zip!',ab:'portal',ch:6,tg:1,ad:'перенос своей фигуры'},
{id:'ws',n:'Whitesnake',e:'🐍',col:'#b6ff5e',cr:'DISC!',ab:'disc',ch:8,tg:1,ad:'враг → пешка на 2 хода; 7 убийств → 👶'},
{id:'d4c',n:'D4C',e:'🇺🇸',col:'#4f86ff',cr:'За страну!',ab:'pawns',ch:15,ad:'4 пешки, 1 раз с 15-го хода'},
{id:'ph',n:'Purple Haze',e:'🦠',col:'#b06bff',cr:'Вирус!',ab:'virus',ch:4,ad:'убивает врагов вокруг короля'},
{id:'horus',n:'Horus',e:'🧊',col:'#8fe8ff',cr:'Лёд!',ab:'ice',ch:4,ad:'лёд вокруг короля'},
{id:'mandom',n:'Mandom',e:'🕐',col:'#ff9d4d',cr:'Откат!',ab:'mark',ch:6,tg:1,ad:'метка; повтор — откат'},
{id:'space',n:'Space Trucking',e:'🃏',col:'#5e8bff',cr:'Блок!',ab:'block',ch:8,tg:1,ad:'враг 2 хода не ходит, неуязвим'},
{id:'paisley',n:'Paisley Park',e:'🏞️',col:'#3ad6a0',cr:'Параллель!',ab:'cards',ch:12,tg:1,ad:'фигура из 2 карт'},
{id:'weather',n:'Weather Report',e:'🌦️',col:'#a0d8ef',cr:'Поле!',ab:'mine',ch:15,tg:1,ad:'облачко режет ходы'},
{id:'kq',n:'Killer Queen',e:'💣',col:'#ff6fae',cr:'KILLER QUEEN!',ab:'sha',ch:14,tg:1,ad:'💀 SHA ползёт и взрывается; враг может её обезвредить'},
{id:'cd',n:'Crazy Diamond',e:'💎',col:'#7fe0c4',cr:'DORA!',ab:'wall',ch:10,tg:1,ad:'стенки 🧱 (макс 3)'},
{id:'sc',n:'Silver Chariot',e:'🗡',col:'#d8d8e8',cr:'Chariot!',ab:'chariot',ch:8,ad:'радиус короля +2; 3 юза → 🏹'},
{id:'cm',n:'C-Moon',e:'🌙',col:'#7cffcb',cr:'Гравитация!',ab:'cmoon',ch:15,hid:1,rdy0:1,ad:'враг ходит в 1 сторону; 20 ходов → 🌀'},
{id:'mih',n:'Made in Heaven',e:'⏩',col:'#9fd8ff',cr:'MADE IN HEAVEN!',ab:'mih',ch:12,hid:1,ad:'радиус +1/4 хода; убить 2 фигуры'},
{id:'scr',n:'SCR',e:'🎭',col:'#c06bff',cr:'Requiem!',ab:'soul',ch:18,hid:1,rdy0:1,tg:1,ad:'подмена душ 2 врагов на 10 полуходов'}];
var VAL={p:100,n:320,b:330,r:500,q:900,k:20000};
var TST={extra:'⚡ Дополнительный ход!',crimson:'👑 2 хода без взятий!',undo:'♾️ Откат!',revive:'🐞 Вернулась!',swap:'🧶 Обмен!',freeze:'❄️ Заморозка!',bubble:'💧 Пузырь!',pull:'✋ Star Finger!',clone:'💋 Клон!',portal:'🤐 Портал!',disc:'🐍 DISC!',pawns:'🇺🇸 Пешки!',virus:'🦠 Вирус!',ice:'🧊 Лёд!',mark:'🕐 Метка!',block:'🃏 Блок!',cards:'🏞️ Карта!',mine:'🌦️ Поле!',sha:'💀 SHA!',wall:'💎 Стенка!',chariot:'🗡 Радиус +2!',cmoon:'🌙 Гравитация!',mih:'⏩ MiH!',soul:'🎭 Души!'};
var KN=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
var DG=[[1,1],[1,-1],[-1,1],[-1,-1]],OR=[[1,0],[-1,0],[0,1],[0,-1]],D8=OR.concat(DG);
var UID=(function(){var v=null;try{v=localStorage.getItem('jc_uid');}catch(e){}if(!v){v='u'+Math.random().toString(36).slice(2,9);try{localStorage.setItem('jc_uid',v);}catch(e){}}return v;})();
var kings={w:'sp',b:'tw'},skin='classic',hero='jotaro',theme='',bstyle='',accent='',side='w';
var soundOn=true,vibOn=true,vol=.8,glowOn=true,fxOn=true,psz=.86,stats={w:0,l:0,d:0};
var mode='bot',botC=B,huC=W,lvl=1,orient=W,lobby=false;
var G=null,hist=[],caps={w:[],b:[]},sel=null,tgt=[],over=false,lock=false,lockAt=0,botT=0,pend=null;
var log=[],mc={w:0,b:0},rdy={w:0,b:0},frz={},marks={w:null,b:null},clones={w:null,b:null},extra={w:0,b:0};
var mines={},ice={},walls={},wallOwn={},marks2={},sha=null,scT={w:0,b:0},scU={w:0,b:0},cmT={w:0,b:0},grow={w:0,b:0},dirLock=null,chain=0,chainC=null,noCap=false,kills={w:0,b:0},d4c=false,bub=null;
var sqE={},pcE={},friends=[],online={},grants={skins:0,sounds:0,stands:0};
var TG=(window.Telegram&&window.Telegram.WebApp)?window.Telegram.WebApp:null,CS=null;
function isAdmin(){try{return sessionStorage.getItem('jc_adm')==='1';}catch(e){return false;}}
function botOff(c){return mode==='bot'&&c===botC;}
function KS(c){for(var i=0;i<KP.length;i++){if(KP[i].id===kings[c])return KP[i];}return KP[0];}
function HF(){for(var i=0;i<HEROES.length;i++){if(HEROES[i].id===hero)return HEROES[i];}return HEROES[0];}
function GF(t){return t==='k'?null:SKINS[skin].g[t];}
function d2l(d){return orient===W?d:63-d;}
function l2d(s){return orient===W?s:63-s;}
function ready(c){return mc[c]>=rdy[c];}
function frozen(id){return frz[id]&&frz[id]>hist.length;}
function blk(p){return !!(p&&p.blocked&&frozen(p.id));}
function wall(sq){return !!walls[sq];}
function et(p){if(p.disc&&p.disc.until>hist.length)return 'p';if(p.ruleExp&&p.ruleExp<=hist.length){delete p.rule;delete p.ruleExp;}return p.rule||p.t;}
function kRange(c){return 1+grow[c]+(scT[c]&&hist.length<scT[c]?2:0);}
function idx(id){for(var i=0;i<64;i++){if(G.board[i]&&G.board[i].id===id)return i;}return -1;}
function fk(b,c){for(var i=0;i<64;i++){if(b[i]&&b[i].t==='k'&&b[i].c===c)return i;}return -1;}
function adj(k){var r=k>>3,f=k&7,o=[];for(var i=0;i<8;i++){var nr=r+D8[i][0],nf=f+D8[i][1];if(nr>=0&&nr<8&&nf>=0&&nf<8)o.push(nr*8+nf);}return o;}
function adjFree(k){return adj(k).filter(function(t){return !G.board[t]&&!wall(t);});}
function own(c){var a=[];for(var i=0;i<64;i++){var p=G.board[i];if(p&&p.c===c&&p.t!=='k'&&!p.clone&&!blk(p))a.push(i);}return a;}
function enemy(c){var a=[];for(var i=0;i<64;i++){var p=G.board[i];if(p&&p.c!==c&&p.t!=='k'&&!p.clone&&!blk(p))a.push(i);}return a;}
function free(){var a=[];for(var i=0;i<64;i++){if(!G.board[i]&&!wall(i))a.push(i);}return a;}
function pick(a){return a.length?a[(Math.random()*a.length)|0]:-1;}
function near(list,k){var b=-1,bd=99;for(var j=0;j<list.length;j++){var i=list[j],d=Math.abs((i>>3)-(k>>3))+Math.abs((i&7)-(k&7));if(d<bd){bd=d;b=i;}}return b;}
function nKing(sq,c){var k=fk(G.board,c===W?B:W);return k>=0&&Math.abs((sq>>3)-(k>>3))<=1&&Math.abs((sq&7)-(k&7))<=1;}
function nOwn(sq,c){var k=fk(G.board,c);return k>=0&&Math.abs((sq>>3)-(k>>3))<=1&&Math.abs((sq&7)-(k&7))<=1;}
function initBoard(){var b=[],bk=['r','n','b','q','k','b','n','r'];for(var i=0;i<64;i++)b.push(null);
for(var f=0;f<8;f++){b[f]={t:bk[f],c:B,id:'b'+f};b[8+f]={t:'p',c:B,id:'b'+(8+f)};b[48+f]={t:'p',c:W,id:'w'+(48+f)};b[56+f]={t:bk[f],c:W,id:'w'+(56+f)};}return b;}
function atk(b,sq,by){var r=sq>>3,f=sq&7,pd=by===W?1:-1,i,nr,nf,q;
for(i=0;i<2;i++){nr=r+pd;nf=f+(i?1:-1);if(nr>=0&&nr<8&&nf>=0&&nf<8){q=b[nr*8+nf];if(q&&q.c===by&&et(q)==='p'&&!q.clone)return true;}}
for(i=0;i<8;i++){nr=r+KN[i][0];nf=f+KN[i][1];if(nr>=0&&nr<8&&nf>=0&&nf<8){q=b[nr*8+nf];if(q&&q.c===by&&et(q)==='n'&&!q.clone)return true;}}
for(i=0;i<8;i++){nr=r+D8[i][0];nf=f+D8[i][1];if(nr>=0&&nr<8&&nf>=0&&nf<8){q=b[nr*8+nf];if(q&&q.c===by&&et(q)==='k')return true;}}
for(i=0;i<4;i++){nr=r+DG[i][0];nf=f+DG[i][1];while(nr>=0&&nr<8&&nf>=0&&nf<8){if(wall(nr*8+nf))break;q=b[nr*8+nf];if(q){if(q.c===by&&!q.clone&&(et(q)==='b'||et(q)==='q'))return true;break;}nr+=DG[i][0];nf+=DG[i][1];}}
for(i=0;i<4;i++){nr=r+OR[i][0];nf=f+OR[i][1];while(nr>=0&&nr<8&&nf>=0&&nf<8){if(wall(nr*8+nf))break;q=b[nr*8+nf];if(q){if(q.c===by&&!q.clone&&(et(q)==='r'||et(q)==='q'))return true;break;}nr+=OR[i][0];nf+=OR[i][1];}}
return false;}
function check(g,c){var k=fk(g.board,c);return k>=0&&atk(g.board,k,c===W?B:W);}
function gen(g,co,i,capOK){var ms=[],b=g.board,p=b[i],r=i>>3,f=i&7,lim=mines[i],t0=et(p);
function add(m){if(m.cap&&!capOK)return;ms.push(m);}
function cc(q){return q&&q.c!==co&&q.t!=='k'&&!blk(q)&&!q.clone;}
function step(ds){for(var k=0;k<ds.length;k++){var nr=r+ds[k][0],nf=f+ds[k][1];if(nr<0||nr>7||nf<0||nf>7)continue;var t=nr*8+nf;if(wall(t))continue;var q=b[t];if(!q)add({from:i,to:t});else if(cc(q))add({from:i,to:t,cap:1});}}
function slide(ds){for(var k=0;k<ds.length;k++){var nr=r+ds[k][0],nf=f+ds[k][1];while(nr>=0&&nr<8&&nf>=0&&nf<8){var t=nr*8+nf;if(wall(t))break;var q=b[t];if(!q)add({from:i,to:t});else{if(cc(q))add({from:i,to:t,cap:1});break;}nr+=ds[k][0];nf+=ds[k][1];}}}
function ks(range){for(var k=0;k<8;k++){var nr=r+D8[k][0],nf=f+D8[k][1],n=1;while(nr>=0&&nr<8&&nf>=0&&nf<8&&n<=range){var t=nr*8+nf;if(wall(t))break;var q=b[t];if(!q)add({from:i,to:t});else{if(cc(q))add({from:i,to:t,cap:1});break;}nr+=D8[k][0];nf+=D8[k][1];n++;}}}
if(bub&&bub.id===p.id){step(D8);return ms;}
if(t0==='p'){var dr=co===W?-1:1,sr=co===W?6:1,pr=co===W?0:7;if(r+dr<0||r+dr>7)return ms;var fw=i+dr*8,PS=['q','r','b','n'],k;
if(!b[fw]&&!wall(fw)){if((fw>>3)===pr){if(!p.noPro){for(k=0;k<4;k++){add({from:i,to:fw,pro:PS[k]});}}}else{add({from:i,to:fw});if(r===sr&&!b[i+dr*16]&&!wall(i+dr*16))add({from:i,to:i+dr*16,dbl:1});}}
for(var df=-1;df<=1;df+=2){var nf=f+df;if(nf<0||nf>7)continue;var t2=fw+df,q2=b[t2];
if(cc(q2)){if((t2>>3)===pr&&!p.noPro){for(k=0;k<4;k++){add({from:i,to:t2,cap:1,pro:PS[k]});}}else{add({from:i,to:t2,cap:1});}}
else if(t2===g.ep&&!q2)add({from:i,to:t2,ep:1,cap:1});}}
else if(t0==='n'){if(lim)step(OR);else for(var a=0;a<8;a++){var nr1=r+KN[a][0],nf1=f+KN[a][1];if(nr1<0||nr1>7||nf1<0||nf1>7)continue;var t3=nr1*8+nf1,q3=b[t3];if(!q3)add({from:i,to:t3});else if(cc(q3))add({from:i,to:t3,cap:1});}}
else if(t0==='k'){ks(kRange(co));var ot=co===W?B:W;
if(co===W&&i===60&&kRange(co)===1){if(g.cs.wK&&b[63]&&b[63].t==='r'&&b[63].c===W&&!b[61]&&!b[62]&&!wall(61)&&!wall(62)&&!atk(b,60,ot)&&!atk(b,61,ot)&&!atk(b,62,ot))add({from:60,to:62,ca:'K'});
if(g.cs.wQ&&b[56]&&b[56].t==='r'&&b[56].c===W&&!b[59]&&!b[58]&&!b[57]&&!wall(58)&&!wall(59)&&!atk(b,60,ot)&&!atk(b,59,ot)&&!atk(b,58,ot))add({from:60,to:58,ca:'Q'});}
if(co===B&&i===4&&kRange(co)===1){if(g.cs.bK&&b[7]&&b[7].t==='r'&&b[7].c===B&&!b[5]&&!b[6]&&!wall(5)&&!wall(6)&&!atk(b,4,ot)&&!atk(b,5,ot)&&!atk(b,6,ot))add({from:4,to:6,ca:'K'});
if(g.cs.bQ&&b[0]&&b[0].t==='r'&&b[0].c===B&&!b[3]&&!b[2]&&!b[1]&&!wall(2)&&!wall(3)&&!atk(b,4,ot)&&!atk(b,3,ot)&&!atk(b,2,ot))add({from:4,to:2,ca:'Q'});}}
else if(t0==='q'){if(lim)step(D8);else slide(D8);}
else if(t0==='r'){if(lim)step(OR);else slide(OR);}
else if(t0==='b'){if(lim)step(DG);else slide(DG);}
return ms;}
function pseudo(g,co){var ms=[];for(var i=0;i<64;i++){var p=g.board[i];if(!p||p.c!==co||blk(p))continue;
var nc=(chain>0&&chainC===co&&noCap);ms=ms.concat(gen(g,co,i,!p.clone&&!nc));}
if(dirLock&&dirLock.c===co&&dirLock.until>hist.length){ms=ms.filter(function(m){return Math.sign((m.to>>3)-(m.from>>3))===dirLock.d[0]&&Math.sign((m.to&7)-(m.from&7))===dirLock.d[1];});}
return ms;}
function apply(g,m){var b=g.board.slice(),p={},k;for(k in g.board[m.from])p[k]=g.board[m.from][k];
b[m.from]=null;if(m.ep)b[m.to+(p.c===W?8:-8)]=null;
if(m.pro&&p.t==='p')p.t=m.pro;
b[m.to]=p;
if(m.ca==='K'){b[m.from+3]=null;b[m.to-1]=g.board[m.from+3];}
if(m.ca==='Q'){b[m.from-4]=null;b[m.to+1]=g.board[m.from-4];}
var cs={wK:g.cs.wK,wQ:g.cs.wQ,bK:g.cs.bK,bQ:g.cs.bQ};
if(p.t==='k'){if(p.c===W){cs.wK=0;cs.wQ=0;}else{cs.bK=0;cs.bQ=0;}}
if(m.from===56||m.to===56)cs.wQ=0;if(m.from===63||m.to===63)cs.wK=0;if(m.from===0||m.to===0)cs.bQ=0;if(m.from===7||m.to===7)cs.bK=0;
return{board:b,turn:g.turn===W?B:W,cs:cs,ep:m.dbl?(m.from+(g.turn===W?-8:8)):null,last:m};}
function legal(g){var r=[],ps=pseudo(g,g.turn),hk=fk(g.board,g.turn)>=0;
for(var i=0;i<ps.length;i++){var m=ps[i];if(frozen(g.board[m.from].id))continue;var ng=apply(g,m);
if(!hk){r.push(m);continue;}var k=fk(ng.board,g.turn);if(k>=0&&!atk(ng.board,k,ng.turn))r.push(m);}return r;}
function insuf(g){var p=g.board.filter(Boolean);if(p.length===2)return true;return p.length===3&&p.some(function(x){return x.t==='b'||x.t==='n';});}
var PST={p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,10,15,20,20,15,10,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
var DEADLINE=0;
function ev(g){var s=0,bi={w:0,b:0};for(var i=0;i<64;i++){var p=g.board[i];if(!p)continue;if(p.t==='b'&&!p.clone)bi[p.c]++;
var v=VAL[p.t]+PST[p.t][p.c===W?i:(i^56)];s+=p.c===W?v:-v;}
if(bi.w>=2)s+=30;if(bi.b>=2)s-=30;return g.turn===W?s:-s;}
function msc(g,m){return m.cap?VAL[(g.board[m.to]||{t:'p'}).t]*10-VAL[g.board[m.from].t]+(m.pro?800:0):0;}
function qui(g,a,b,q){var st=ev(g);if(st>=b)return b;if(st>a)a=st;if(q<=0||Date.now()>DEADLINE)return a;
var c=legal(g).filter(function(m){return m.cap;}).sort(function(x,y){return msc(g,y)-msc(g,x);});
for(var i=0;i<c.length;i++){var s=-qui(apply(g,c[i]),-b,-a,q-1);if(s>=b)return b;if(s>a)a=s;}return a;}
function neg(g,d,a,b,q){var m=legal(g);if(!m.length)return check(g,g.turn)?-1e5:0;if(!d)return qui(g,a,b,q);
if(Date.now()>DEADLINE)return ev(g);
m.sort(function(x,y){return msc(g,y)-msc(g,x);});var best=-1e9;
for(var i=0;i<m.length;i++){var s=-neg(apply(g,m[i]),d-1,-b,-a,q);if(s>best)best=s;if(s>a)a=s;if(a>=b)break;}return best;}
function botMove(){var m=legal(G);if(!m.length)return null;
if(lvl===0){var u=[],seen={},cp=[];for(var i=0;i<m.length;i++){var k=m[i].from+'-'+m[i].to;if(!seen[k]){seen[k]=1;u.push(m[i]);if(m[i].cap)cp.push(m[i]);}}
var pool=(cp.length&&Math.random()<.6)?cp:u;return pool[(Math.random()*pool.length)|0];}
var d=(lvl===1)?2:3,q=(lvl===1)?1:2;DEADLINE=Date.now()+(lvl===2?1500:750);
m.sort(function(x,y){return msc(G,y)-msc(G,x);});
var a=-1e9,best=m[0];
for(var j=0;j<m.length;j++){var s=-neg(apply(G,m[j]),d-1,-1e9,-a,q)+((lvl===1)?(Math.random()*10-5):0);
if(s>a){a=s;best=m[j];}if(Date.now()>DEADLINE)break;}
return best;}
function inner(c,t){var s=document.createElement('span');
if(t==='k'){s.className='ke';s.textContent=KS(c).e;s.style.fontSize='calc(var(--sq)*'+(psz*.64)+')';return s;}
s.className='gl';s.textContent=GF(t);s.style.fontSize='calc(var(--sq)*'+psz+')';
if(skin==='gold'){var g1=c===W?'#ffd75e':'#8a5a00';s.style.color=g1;s.style.textShadow='-1.5px -1.5px 0 #3a2300,1.5px -1.5px 0 #3a2300,-1.5px 1.5px 0 #3a2300,1.5px 1.5px 0 #3a2300'+(glowOn?',0 0 8px '+g1:'');return s;}
if(skin==='manga'){var m1=c===W?'#fff':'#111',o1=c===W?'#111':'#fff';s.style.color=m1;s.style.textShadow='-1.5px -1.5px 0 '+o1+',1.5px -1.5px 0 '+o1+',-1.5px 1.5px 0 '+o1+',1.5px 1.5px 0 '+o1;return s;}
if(skin==='neo'){var nw=c===W?'#7fffff':'#ff6fff';s.style.color=nw;s.style.textShadow='0 0 6px '+nw+',0 0 14px '+nw;return s;}
var h=HF();if(h.c){var col=c===W?h.c:h.d,out=c===W?h.d:'#e6d3a3';s.style.color=col;s.style.textShadow='-1.5px -1.5px 0 '+out+',1.5px -1.5px 0 '+out+',-1.5px 1.5px 0 '+out+',1.5px 1.5px 0 '+out+(glowOn?',0 0 8px '+col:'');}
return s;}
function sizes(){var b=$('board');if(!b)return;var w=b.clientWidth||b.getBoundingClientRect().width;if(w>4)$('shell').style.setProperty('--sq',(w/8)+'px');}
function buildSq(){var b=$('board');b.innerHTML='';sqE={};
for(var d=0;d<64;d++){var s=d2l(d),r=s>>3,f=s&7,e=document.createElement('div');
e.className='sq '+(((r+f)%2===0)?'lt':'dk');e.setAttribute('data-d',d);b.appendChild(e);sqE[d]=e;}
requestAnimationFrame(sizes);}
function pos(id,sq){var e=pcE[id];if(!e)return;var d=l2d(sq);e.style.setProperty('--f',d&7);e.style.setProperty('--r',d>>3);}
function rebuild(){var p=$('pieces');p.innerHTML='';pcE={};
for(var i=0;i<64;i++){var q=G.board[i];if(!q)continue;var e=document.createElement('div');e.className='pc '+q.c+' '+q.t;
if(q.t==='k')e.style.setProperty('--au',KS(q.c).col);
e.appendChild(inner(q.c,q.t));p.appendChild(e);pcE[q.id]=e;pos(q.id,i);}
states();rdyMark();coords();requestAnimationFrame(sizes);}
function states(){for(var i=0;i<64;i++){var p=G.board[i];if(!p)continue;
if(p.disc&&p.disc.until<=hist.length)delete p.disc;
if(p.blocked&&!frozen(p.id))delete p.blocked;
var e=pcE[p.id];if(!e)continue;
e.classList.toggle('frz',!!frozen(p.id)&&!p.blocked);e.classList.toggle('blk',blk(p));
e.classList.toggle('disc',!!(p.disc&&p.disc.until>hist.length));e.classList.toggle('cl',!!p.clone);
e.classList.toggle('bub',!!(bub&&bub.id===p.id));}}
function rdyMark(){[W,B].forEach(function(c){var k=fk(G.board,c);if(k<0)return;var e=pcE[G.board[k].id];
if(e)e.classList.toggle('rdy',ready(c)&&!over&&!botOff(c));});}
function coords(){var w=$('bwrap');if(!w||w.querySelector('.coords'))return;
var f=document.createElement('div');f.className='coords f';f.innerHTML='abcdefgh'.split('').map(function(c){return '<span>'+c+'</span>';}).join('');w.appendChild(f);
var r=document.createElement('div');r.className='coords r';r.innerHTML='87654321'.split('').map(function(c){return '<span>'+c+'</span>';}).join('');w.appendChild(r);}
function hl(){if(!G)return;var k;for(k in sqE)sqE[k].className=sqE[k].className.replace(/ (sel|hint|canCap|last|inChk|mark|mine|ice|wall|mArrow|mBaby|mSing|sha|pick)/g,'');
if(G.last){sqE[l2d(G.last.from)].className+=' last';sqE[l2d(G.last.to)].className+=' last';}
if(check(G,G.turn)){var kk=fk(G.board,G.turn);if(kk>=0)sqE[l2d(kk)].className+=' inChk';}
[W,B].forEach(function(c){if(marks[c]&&sqE[l2d(marks[c].sq)])sqE[l2d(marks[c].sq)].className+=' mark';});
for(k in mines){if(sqE[l2d(+k)])sqE[l2d(+k)].className+=' mine';}
for(k in ice){if(ice[k]>hist.length&&sqE[l2d(+k)])sqE[l2d(+k)].className+=' ice';}
for(k in walls){if(sqE[l2d(+k)])sqE[l2d(+k)].className+=' wall';}
for(k in marks2){if(sqE[l2d(+k)])sqE[l2d(+k)].className+=' m'+marks2[k].k.charAt(0).toUpperCase()+marks2[k].k.slice(1);}
if(sha&&sqE[l2d(sha.sq)])sqE[l2d(sha.sq)].className+=' sha';
if(pend&&pend.valid)pend.valid.forEach(function(s){if(sqE[l2d(s)])sqE[l2d(s)].className+=' pick';});
if(sel!==null&&!pend){sqE[l2d(sel)].className+=' sel';tgt.forEach(function(m){var e=sqE[l2d(m.to)];if(e)e.className+=(m.cap?' canCap':' hint');});}}
function rCaps(){var a={w:0,b:0};caps.w.forEach(function(t){a.w+=VAL[t];});caps.b.forEach(function(t){a.b+=VAL[t];});var d=a.w-a.b;
$('cW').innerHTML=caps.w.map(function(t){return '<span class="cg cb">'+GF(t)+'</span>';}).join('')+(d>0?' <span class="adv">+'+Math.round(d/100)+'</span>':'');
$('cB').innerHTML=caps.b.map(function(t){return '<span class="cg cw">'+GF(t)+'</span>';}).join('')+(d<0?' <span class="adv">+'+Math.round(-d/100)+'</span>':'');}
function cdTxt(c){if(botOff(c))return '🤖 выкл';if(chain>0&&chainC===c)return 'Активно';if(ready(c))return 'Готово';return (rdy[c]-mc[c])+' хода';}
function canStand(){if(lobby||!G||over||lock||pend)return false;if(botOff(G.turn))return false;
if(mode==='net'&&(!Link.room||!Link.playing||G.turn!==Link.my))return false;return ready(G.turn);}
function ui(){if(!G)return;var a=KS(W),b=KS(B),ea=$('cdW'),eb=$('cdB');
ea.textContent='⬜ '+a.e+' '+cdTxt(W);eb.textContent='⬛ '+b.e+' '+cdTxt(B);
ea.className='cdc'+(botOff(W)?' off':(cdTxt(W)==='Готово'?' ready':(cdTxt(W)==='Активно'?' act':'')));
eb.className='cdc'+(botOff(B)?' off':(cdTxt(B)==='Готово'?' ready':(cdTxt(B)==='Активно'?' act':'')));
var sb=$('standBtn'),k=KS(G.turn),ok=canStand();
sb.classList.toggle('ready',ok);sb.classList.toggle('dis',!ok&&!pend);
sb.querySelector('span').innerHTML=(ok?'⚡ ':'🔒 ')+k.e+' СТЕНД<small>'+(botOff(G.turn)?'у бота выключен':(ready(G.turn)?('ГОТОВ · КД '+k.ch):('заряд '+Math.max(0,rdy[G.turn]-mc[G.turn]))))+'</small>';
$('pW').classList.toggle('on',G.turn===W&&!over&&!lobby);$('pB').classList.toggle('on',G.turn===B&&!over&&!lobby);
$('lobbyBar').hidden=!lobby;
var t;
if(lobby)t='🏟 Выбери режим боя';
else if(pend)t='🎯 Выбор цели стенда';
else if(chain>0&&G.turn===chainC)t='👑 KING CRIMSON: ещё '+chain+' хода';
else if(extra[G.turn]>0)t='⚡ Дополнительный ход!';
else if(mode==='net'&&!Link.playing)t='🌐 Ожидание соперника…';
else if(lock&&mode==='bot')t='Бот думает… ゴゴゴ';
else t=over?'Битва окончена':'Ход — '+(G.turn===W?'белых':'чёрных');
$('turnLine').textContent=t;
$('mChip').textContent=(mode==='bot')?('🤖 '+['Легко','Средне','Сложно'][lvl]):(mode==='local'?'📱 Вдвоём':'🌐 Онлайн');
$('undoB').classList.toggle('dis',mode==='net'||!!pend||lobby);}
function info0(){$('sinfo').innerHTML='Короли: '+KS(W).e+' '+KS(W).n+' ⚔ '+KS(B).e+' '+KS(B).n;}
function infoP(c,t){if(t==='k'){var s=KS(c);$('sinfo').innerHTML=s.e+' <b>'+s.n+'</b>: '+(botOff(c)?'бот без стенда':s.ad);}else{$('sinfo').innerHTML=GF(t)+' '+ROLE[t]+' — '+HINT[t];}}
function cry(sq,tx,red){if(sq<0)return;var d=l2d(sq),s=document.createElement('div');s.className='cry'+(red?' red':'');s.textContent=tx;
s.style.left=((d&7)+.5)*12.5+'%';s.style.top=((d>>3)+.5)*12.5+'%';$('pieces').appendChild(s);
setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s);},950);}
var tT=0;function toast(t,err){var e=$('toast');e.textContent=t;e.className='show'+(err?' err':'');clearTimeout(tT);tT=setTimeout(function(){e.className='';},2400);}
function vib(p){if(!vibOn)return;try{if(TG&&TG.HapticFeedback)TG.HapticFeedback.impactOccurred(p>=80?'heavy':(p>=30?'medium':'light'));if(navigator.vibrate)navigator.vibrate(p);}catch(e){}}
function kill(sq,by){var p=G.board[sq];if(!p||p.t==='k'||blk(p)||p.clone)return false;
G.board[sq]=null;caps[by].push(p.t);kills[by]++;
var e=pcE[p.id];if(e){e.className+=' die';(function(el){setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},320);})(e);delete pcE[p.id];}
FX.burst(sq);return true;}
function spawnMark(k,c){var f=[];for(var i=0;i<64;i++){if(!G.board[i]&&!wall(i)&&!marks2[i]){if(k==='arrow'){var ow=(c===W)?6:1;if(Math.abs((i>>3)-ow)>=3)f.push(i);}else f.push(i);}}
if(!f.length)return;var s=f[(Math.random()*f.length)|0];marks2[s]={k:k,c:c};}
function hasMark(k,c){for(var i in marks2){if(marks2[i].k===k&&marks2[i].c===c)return true;}return false;}
function stepSHA(){if(!sha)return;var o=sha.c===W?B:W,best=-1,bd=99;
for(var i=0;i<64;i++){var p=G.board[i];if(p&&p.c===o&&p.t!=='k'&&!p.clone&&!blk(p)){var d=Math.abs((i>>3)-(sha.sq>>3))+Math.abs((i&7)-(sha.sq&7));if(d<bd){bd=d;best=i;}}}
if(best<0){sha=null;return;}
if(bd<=1){kill(best,sha.c);FX.play('kq',best);S.stand('kq','sha');toast('💥 SHA взорвалась!');rdy[sha.c]=mc[sha.c]+KS(sha.c).ch;sha=null;hl();return;}
var dr=Math.sign((best>>3)-(sha.sq>>3)),df=Math.sign((best&7)-(sha.sq&7)),nr=(sha.sq>>3)+dr,nf=(sha.sq&7)+df,t=nr*8+nf;
if(nr>=0&&nr<8&&nf>=0&&nf<8&&!G.board[t]&&!wall(t))sha.sq=t;hl();}
function pullTo(sq,c){var k=fk(G.board,c);if(k<0)return -1;var dr=Math.sign((k>>3)-(sq>>3)),df=Math.sign((k&7)-(sq&7)),nr=(sq>>3)+dr,nf=(sq&7)+df;
if(nr<0||nr>7||nf<0||nf>7)return -1;var t=nr*8+nf;return (!G.board[t]&&!wall(t))?t:-1;}
function myWalls(c){var a=[];for(var k in walls){if(wallOwn[k]===c)a.push(+k);}return a;}
function validFor(pa){var c=pa.c,kt=fk(G.board,c);
if(pa.kind==='swap')return pa.step===1?own(c):own(c).filter(function(t){return t!==pa.a;});
if(pa.kind==='freeze')return enemy(c);
if(pa.kind==='bubble')return own(c);
if(pa.kind==='pull')return enemy(c).filter(function(t){return pullTo(t,c)>=0;});
if(pa.kind==='portal')return pa.step===1?own(c):free().filter(function(t){return !nKing(t,c);});
if(pa.kind==='disc'){var n=enemy(c).filter(function(t){return Math.abs((t>>3)-(kt>>3))<=1&&Math.abs((t&7)-(kt&7))<=1;});return n.length?n:enemy(c);}
if(pa.kind==='block')return enemy(c);
if(pa.kind==='soul')return pa.step===1?enemy(c):enemy(c).filter(function(t){return t!==pa.a;});
if(pa.kind==='mine')return free();
if(pa.kind==='sha')return adjFree(kt);
if(pa.kind==='clone'){var cl=clones[c];if(cl&&G.board[cl.sq]&&G.board[cl.sq].clone&&idx(cl.oid)>=0)return [cl.sq];
return pa.step===1?own(c):adjFree(pa.a);}
if(pa.kind==='mark'){var m=marks[c];if(m&&idx(m.id)>=0&&!G.board[m.sq])return [idx(m.id)];
var nr=own(c).filter(function(t){return nOwn(t,c);});return nr.length?nr:own(c);}
if(pa.kind==='wall'){var mw=myWalls(c),fr=free().filter(function(t){return !nKing(t,c)&&!nOwn(t,c);});
if(mw.length>=3)return pa.step===1?mw:fr;return fr;}
return [];}
function hint(pa){var c=pa.c;
if(pa.kind==='clone'&&clones[c]&&G.board[clones[c].sq]&&G.board[clones[c].sq].clone)return '💋 Тапни клона — оригинал телепортируется';
if(pa.kind==='mark'&&marks[c]&&idx(marks[c].id)>=0&&!G.board[marks[c].sq])return '🕐 Тапни меченую фигуру — откат';
var two={swap:['1-ю свою фигуру','2-ю свою фигуру'],portal:['свою фигуру','свободную клетку'],soul:['1-ю вражескую фигуру','2-ю вражескую фигуру'],clone:['фигуру для клона','соседнюю клетку'],wall:['свою стенку','новую клетку']};
if(two[pa.kind])return '🎯 Выбери '+two[pa.kind][pa.step-1];
var one={freeze:'❄️ врага для заморозки',bubble:'💧 свою фигуру',pull:'✋ врага — притянуть',disc:'🐍 врага рядом с королём',block:'🃏 врага для блокировки',mine:'🌦️ клетку для облачка',sha:'💀 клетку у короля'};
return '🎯 Выбери '+(one[pa.kind]||'цель');}
function showPick(){$('pickBar').hidden=false;$('pickTxt').textContent=hint(pend);hl();ui();}
function hidePick(){$('pickBar').hidden=true;hl();ui();}
function endTurn(c){G.turn=(c===W)?B:W;sel=null;tgt=[];hl();ui();info0();rdyMark();
if(mode==='bot'&&G.turn===botC)sched();else setLock(false);}
function cancelPick(){if(!pend)return;var f2=pend.fromKing,c=pend.c;pend=null;hidePick();toast('Отменено');if(f2)endTurn(c);}
function beginStand(c,fromKing){if(botOff(c)){if(fromKing)endTurn(c);return;}
var kind=KS(c).ab;
if(kind==='cards'){showCards(c,function(t){finish(c,'cards',{t:t},fromKing);});return;}
if(KS(c).tg){var pa={c:c,kind:kind,step:1,a:null,fromKing:!!fromKing};pa.valid=validFor(pa);
if(!pa.valid.length){toast('Нет доступных целей');if(fromKing)endTurn(c);return;}
pend=pa;sel=null;tgt=[];showPick();S.ev('select');vib(10);return;}
finish(c,kind,null,fromKing);}
function pickTap(sq){var pa=pend;if(!pa||pa.valid.indexOf(sq)<0)return;
var c=pa.c,a=pa.a,kind=pa.kind,f2=pa.fromKing;
if(kind==='clone'&&clones[c]&&G.board[clones[c].sq]&&G.board[clones[c].sq].clone){pend=null;hidePick();finish(c,'clone',{pull:1},f2);return;}
if(kind==='wall'&&myWalls(c).length>=3&&pa.step===1){pa.a=sq;pa.step=2;pa.valid=validFor(pa);showPick();S.ev('select');return;}
if((kind==='swap'||kind==='portal'||kind==='soul'||kind==='clone')&&pa.step===1){pa.a=sq;pa.step=2;pa.valid=validFor(pa);
if(!pa.valid.length){cancelPick();toast('Нет второй цели');return;}showPick();S.ev('select');return;}
pend=null;hidePick();var pr={a:a,b:sq};if(kind==='wall'&&myWalls(c).length>=3)pr.move=1;
finish(c,kind,pr,f2);}
function runStand(c,kind,pr){var b=G.board,o=(c===W)?B:W,kt=fk(b,c),ok=false,skip=false,i;
if(kind==='extra'){extra[c]++;ok=true;}
else if(kind==='crimson'){chain=2;chainC=c;noCap=true;ok=true;}
else if(kind==='undo'){if(check(G,c)){toast('GER: нельзя при мате');return null;}
var n=0;for(i=log.length-1;i>=0&&n<2;i--){var L=log[i];if(L.c!==o)continue;var pc=b[L.m.to];
if(pc&&pc.id===L.mid&&!b[L.m.from]&&pc.t!=='k'){if(L.m.pro&&pc.t===L.m.pro)pc.t='p';b[L.m.from]=pc;b[L.m.to]=null;if(L.cap&&L.cap.p.t!=='k')b[L.cap.sq]=L.cap.p;n++;}}ok=n>0;}
else if(kind==='revive'){for(i=log.length-1;i>=0;i--){var L2=log[i];if(L2.cap&&L2.cap.p.c===c&&L2.cap.p.t!=='k'&&!b[L2.cap.sq]){var r={};for(var q in L2.cap.p)r[q]=L2.cap.p[q];b[L2.cap.sq]=r;
var ar=caps[o],j=ar.lastIndexOf(L2.cap.p.t);if(j>=0)ar.splice(j,1);ok=true;break;}}}
else if(kind==='swap'){if(pr&&b[pr.a]&&b[pr.b]){var t=b[pr.a];b[pr.a]=b[pr.b];b[pr.b]=t;ok=true;}}
else if(kind==='freeze'){if(pr&&b[pr.b]&&b[pr.b].c===o&&b[pr.b].t!=='k'){frz[b[pr.b].id]=hist.length+2;ok=true;}}
else if(kind==='bubble'){if(pr&&b[pr.b]&&b[pr.b].c===c){bub={id:b[pr.b].id};ok=true;}}
else if(kind==='pull'){if(pr){var d=pullTo(pr.b,c);if(d>=0){b[d]=b[pr.b];b[pr.b]=null;ok=true;}}}
else if(kind==='portal'){if(pr&&b[pr.a]&&!b[pr.b]&&!wall(pr.b)){b[pr.b]=b[pr.a];b[pr.a]=null;ok=true;}}
else if(kind==='disc'){if(pr&&b[pr.b]&&b[pr.b].c===o&&b[pr.b].t!=='k'){b[pr.b].disc={until:hist.length+4};ok=true;}}
else if(kind==='block'){if(pr&&b[pr.b]&&b[pr.b].c===o&&b[pr.b].t!=='k'){b[pr.b].blocked=1;frz[b[pr.b].id]=hist.length+4;ok=true;}}
else if(kind==='soul'){if(pr&&b[pr.a]&&b[pr.b]){var ra=b[pr.a].rule||b[pr.a].t,rb=b[pr.b].rule||b[pr.b].t;
b[pr.a].rule=rb;b[pr.a].ruleExp=hist.length+10;b[pr.b].rule=ra;b[pr.b].ruleExp=hist.length+10;ok=true;}}
else if(kind==='mine'){if(pr&&!b[pr.b]&&!wall(pr.b)){mines[pr.b]=1;ok=true;}}
else if(kind==='sha'){var f=adjFree(kt),s=(pr&&f.indexOf(pr.b)>=0)?pr.b:pick(f);if(s>=0){sha={sq:s,c:c};ok=true;skip=true;}}
else if(kind==='clone'){if(pr&&pr.pull){var cl=clones[c];if(cl){var os=idx(cl.oid);if(os>=0&&b[cl.sq]&&b[cl.sq].clone){b[cl.sq]=b[os];b[os]=null;clones[c]=null;ok=true;}}}
else if(pr&&b[pr.a]&&!b[pr.b]&&!wall(pr.b)){var n2={};for(var q2 in b[pr.a])n2[q2]=b[pr.a][q2];n2.clone=1;n2.id=c+'cl'+pr.b+'x'+hist.length;
b[pr.b]=n2;clones[c]={oid:b[pr.a].id,sq:pr.b,cid:n2.id,until:hist.length+8};ok=true;}}
else if(kind==='mark'){var m=marks[c];
if(m&&idx(m.id)>=0&&!b[m.sq]){var ms=idx(m.id);b[m.sq]=b[ms];b[ms]=null;marks[c]=null;ok=true;}
else if(pr&&b[pr.b]&&b[pr.b].c===c&&b[pr.b].t!=='k'){marks[c]={sq:pr.b,id:b[pr.b].id};ok=true;skip=true;}}
else if(kind==='wall'){var mw=myWalls(c);
if(pr&&pr.move&&wall(pr.a)&&wallOwn[pr.a]===c&&!b[pr.b]&&!wall(pr.b)){delete walls[pr.a];delete wallOwn[pr.a];walls[pr.b]=1;wallOwn[pr.b]=c;ok=true;}
else if(pr&&!b[pr.b]&&!wall(pr.b)&&mw.length<3&&!nKing(pr.b,c)&&!nOwn(pr.b,c)){walls[pr.b]=1;wallOwn[pr.b]=c;ok=true;}}
else if(kind==='chariot'){scT[c]=hist.length+2;scU[c]++;if(scU[c]>=3&&!hasMark('arrow',c)){spawnMark('arrow',c);toast('🏹 Стрела Реквиема!');}ok=true;}
else if(kind==='cmoon'){dirLock={c:o,d:OR[(Math.random()*4)|0],until:hist.length+4};ok=true;}
else if(kind==='mih'){var en=enemy(c);for(i=en.length-1;i>0;i--){var j2=(Math.random()*(i+1))|0,tt=en[i];en[i]=en[j2];en[j2]=tt;}
var kd=0;for(i=0;i<en.length&&kd<2;i++){if(kill(en[i],c))kd++;}ok=kd>0;}
else if(kind==='virus'){var af=adj(kt),n3=0;af.forEach(function(t){var p=b[t];if(p&&p.c===o&&p.t!=='k'&&!blk(p)&&!p.clone){if(kill(t,c))n3++;}});ok=n3>0;}
else if(kind==='ice'){var nb=adj(kt),ts=[];nb.forEach(function(t){var p=b[t];if(p&&p.c===o&&p.t!=='k'&&!p.clone&&!blk(p))ts.push(t);});
if(!ts.length){var ne=near(enemy(c),kt);if(ne>=0)ts.push(ne);}
ts.forEach(function(t){frz[b[t].id]=hist.length+3;});nb.forEach(function(t){ice[t]=hist.length+3;});ok=true;}
else if(kind==='pawns'){if(d4c||mc[c]<15){toast('D4C: 1 раз с 15-го хода');return null;}
var of=[[1,1],[1,-1],[-1,1],[-1,-1]],pl=[],n4=0;
of.forEach(function(d){var nr=(kt>>3)+d[0],nf=(kt&7)+d[1];if(nr<0||nr>7||nf<0||nf>7)return;var t=nr*8+nf;if(b[t]||wall(t))return;b[t]={t:'p',c:c,id:c+'pn'+t,noPro:1};pl.push(t);n4++;});
for(var x=0;x<pl.length;x++){for(var y=x+1;y<pl.length;y++){if(Math.abs((pl[x]>>3)-(pl[y]>>3))<=1&&Math.abs((pl[x]&7)-(pl[y]&7))<=1){b[pl[x]]=null;b[pl[y]]=null;}}}
d4c=true;ok=n4>0;}
else if(kind==='cards'){var fr=adjFree(kt);if(fr.length){var s2=fr[(Math.random()*fr.length)|0];b[s2]={t:(pr&&pr.t)||'q',c:c,id:c+'pp'+s2+'x'+hist.length};ok=true;}}
if(!ok)return null;return {skip:skip};}
function finish(c,kind,pr,fromKing){var res=safe(function(){return runStand(c,kind,pr);},'stand');
if(!res){toast('Стенд не сработал');if(fromKing)endTurn(c);else ui();return;}
if(!res.skip)rdy[c]=mc[c]+KS(c).ch;
Link.send({t:'ab',k:kind,a:pr?pr.a:undefined,b:pr?pr.b:undefined,t2:pr?pr.t:undefined,mv:(pr&&pr.move)?1:undefined,pl:(pr&&pr.pull)?1:undefined});
var kt=fk(G.board,c);
FX.stand(kings[c],kt,c);
S.stand(kings[c],kind);vib(45);cry(kt,KS(c).cr,c===B);toast(TST[kind]||'Стенд!');
rebuild();rCaps();hl();info0();
if(fromKing)endTurn(c);else{ui();rdyMark();}}
function snap(){var b=G.board.map(function(p){if(!p)return null;var o={};for(var k in p)o[k]=p[k];return o;});
return{board:b,turn:G.turn,cs:{wK:G.cs.wK,wQ:G.cs.wQ,bK:G.cs.bK,bQ:G.cs.bQ},ep:G.ep,last:G.last};}
function cp(o){var r={};for(var k in o)r[k]=o[k];return r;}
function setLock(v){lock=v;lockAt=v?Date.now():0;}
function guard(){if(!G||over)return false;
if(fk(G.board,W)<0){over=true;setLock(false);ui();endGame(B,'КОРОЛЬ ПАЛ');return true;}
if(fk(G.board,B)<0){over=true;setLock(false);ui();endGame(W,'КОРОЛЬ ПАЛ');return true;}return false;}
function play(m,net){try{
hist.push({g:snap(),caps:{w:caps.w.slice(),b:caps.b.slice()},log:log.slice(),mc:cp(mc),rdy:cp(rdy),frz:cp(frz),marks:cp(marks),clones:cp(clones),mines:cp(mines),ice:cp(ice),walls:cp(walls),wallOwn:cp(wallOwn),marks2:cp(marks2),sha:sha?{sq:sha.sq,c:sha.c}:null,scT:cp(scT),scU:cp(scU),cmT:cp(cmT),grow:cp(grow),dirLock:dirLock?{c:dirLock.c,d:dirLock.d,until:dirLock.until}:null,kills:cp(kills),d4c:d4c,bub:bub,chain:chain,chainC:chainC,noCap:noCap,extra:cp(extra)});
var wm=mines[m.from],cq=m.ep?G.board[m.to+(G.turn===W?8:-8)]:G.board[m.to];
if(cq&&cq.t==='k'){setLock(false);return;}
var ci=cq?(function(){var o={};for(var k in cq)o[k]=cq[k];return{p:o,sq:m.ep?(m.to+(G.turn===W?8:-8)):m.to};})():null;
var src=G.board[m.from],mid=src.id,col=G.turn,wasKing=src.t==='k',wasPawn=src.t==='p';
var wasChain=(chain>0&&chainC===col),wasExtra=extra[col]>0;
FX.trail(m.from,m.to,col);
G=apply(G,m);log.push({c:col,m:m,cap:ci,mid:mid});mc[col]++;
if(sha&&m.to===sha.sq&&col!==sha.c){sha=null;toast('💀 SHA обезврежена!');cry(m.to,'OBF!',false);}
for(var cc2 in clones){var cl2=clones[cc2];if(cl2&&cl2.until&&hist.length>=cl2.until){var cq2=G.board[cl2.sq];
if(cq2&&cq2.clone){G.board[cl2.sq]=null;var ce2=pcE[cq2.id];if(ce2){ce2.className+=' die';(function(el){setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},300);})(ce2);delete pcE[cq2.id];}}
delete clones[cc2];}}
if(wm)delete mines[m.from];
if(bub&&bub.id===mid)bub=null;
if(cq){caps[cq.c].push(cq.t);kills[col]++;
var cl=clones[cq.c];if(cl&&cl.oid===cq.id){var c2=idx(cl.cid);if(c2>=0)G.board[c2]=null;clones[cq.c]=null;}
var ce=pcE[cq.id];if(ce){ce.className+=' die';(function(el){setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},320);})(ce);delete pcE[cq.id];}
FX.burst(m.to);}
pos(mid,m.to);var el=pcE[mid];if(el)el.style.zIndex=5;
if(m.ca){var rf=(m.ca==='K')?(m.to-1):(m.to+1);pos(G.board[rf].id,rf);}
if(m.pro&&wasPawn&&el)(function(e,cc,pt){setTimeout(function(){e.className='pc '+cc+' '+pt;e.innerHTML='';e.appendChild(inner(cc,pt));},230);})(el,col,m.pro);
var mk=marks2[m.to];
if(mk&&mk.c===col&&G.board[m.to].t==='k'){delete marks2[m.to];
if(mk.k==='arrow'){kings[col]='scr';rdy[col]=mc[col];toast('🎭 Эволюция → SCR!');}
else if(mk.k==='baby'){kings[col]='cm';rdy[col]=mc[col];cmT[col]=0;toast('🌙 Эволюция → C-Moon!');}
else if(mk.k==='sing'){kings[col]='mih';rdy[col]=mc[col];toast('⏩ Эволюция → Made in Heaven!');}
labels();rebuild();FX.stand(kings[col],m.to,col);}
if(!botOff(col)){
if(kings[col]==='ws'&&kills[col]>=7&&!hasMark('baby',col))spawnMark('baby',col);
if(kings[col]==='cm'){cmT[col]++;if(cmT[col]>=20&&!hasMark('sing',col))spawnMark('sing',col);}
if(kings[col]==='mih'&&mc[col]%4===0)grow[col]=Math.min(3,grow[col]+1);}
if(scT[col]&&hist.length>=scT[col])scT[col]=0;
safe(stepSHA,'sha');
FX.afterMove(m,col,wasKing,wasChain,wasExtra,!!cq);
if(cq){S.ev('cap');vib(40);}else{S.ev('move');vib(12);}
if(!net)Link.send({t:'mv',f:m.from,t2:m.to,p:m.pro||''});
sel=null;tgt=[];rCaps();states();hl();ui();info0();
if(guard())return;
var chk=check(G,G.turn),resp=legal(G);
if(chk&&!over){S.ev('check');vib(80);cry(fk(G.board,G.turn),'ШАХ!',G.turn===B);var sh=$('shell');sh.classList.remove('shake');void sh.offsetWidth;sh.classList.add('shake');}
if(!resp.length){over=true;setLock(false);rdyMark();ui();if(chk)endGame(G.turn===W?B:W,'ШАХ И МАТ!');else endGame(null,null,true);return;}
if(insuf(G)){over=true;setLock(false);rdyMark();ui();endGame(null,null,true);return;}
if(chain>0&&col===chainC){chain--;if(chain===0)noCap=false;G.turn=col;ui();hl();rdyMark();setLock(false);return;}
if(extra[col]>0){extra[col]--;G.turn=col;toast('⚡ Дополнительный ход!');ui();hl();rdyMark();setLock(false);return;}
if(wasKing&&!botOff(col)&&ready(col)&&!net&&chain===0){beginStand(col,true);
if(pend){G.turn=col;setLock(false);ui();return;}
if(extra[col]>0||chain>0){G.turn=col;ui();hl();rdyMark();setLock(false);return;}
endTurn(col);return;}
if(mode==='bot'&&G.turn===botC)sched();else setLock(false);
}catch(e){if(window.console)console.warn(e);setLock(false);safe(function(){rebuild();rCaps();hl();ui();},'rec');}}
function sched(){setLock(true);ui();clearTimeout(botT);
botT=setTimeout(function(){var m=safe(function(){return botMove();},'bp');
if(m)play(m,false);else{setLock(false);ui();}},400);}
setInterval(function(){if(lock&&lockAt&&Date.now()-lockAt>3200){setLock(false);ui();}},900);
function tap(d){S.unlock();if(lobby||!G||over)return;var sq=d2l(d);
if(pend){pickTap(sq);return;}
if(lock)return;
if(mode==='bot'&&G.turn===botC)return;
if(mode==='net'&&(!Link.playing||G.turn!==Link.my))return;
var p=G.board[sq];
if(sel!==null){var cd=tgt.filter(function(m){return m.to===sq;});
if(cd.length){if(cd[0].pro){setLock(true);showPromo(G.turn,function(t){setLock(false);var mv=null;cd.forEach(function(x){if(x.pro===t)mv=x;});if(!mv)mv=cd[0];mv.pro=t;S.ev('promo');play(mv,false);});}
else play(cd[0],false);return;}}
if(p&&p.c===G.turn&&!blk(p)){if(sel===sq){sel=null;tgt=[];hl();info0();return;}
sel=sq;tgt=legal(G).filter(function(m){return m.from===sq;});S.ev('select');vib(8);hl();infoP(p.c,p.t);}
else{sel=null;tgt=[];hl();info0();}}
function undo(){if(lock||mode==='net'||!hist.length||pend)return;
var n=(mode==='bot')?Math.min(2,hist.length):1,e;while(n--&&hist.length)e=hist.pop();
G=e.g;caps=e.caps;log=e.log;mc=e.mc;rdy=e.rdy;frz=e.frz;marks=e.marks;clones=e.clones;mines=e.mines;ice=e.ice;walls=e.walls;wallOwn=e.wallOwn;marks2=e.marks2;sha=e.sha;scT=e.scT;scU=e.scU;cmT=e.cmT;grow=e.grow;dirLock=e.dirLock;kills=e.kills;d4c=e.d4c;bub=e.bub;chain=e.chain;chainC=e.chainC;noCap=e.noCap;extra=e.extra;
over=false;sel=null;tgt=[];$('mOver').classList.remove('show');rebuild();rCaps();hl();ui();info0();vib(15);}
function set(k,v){try{if(CS)CS.setItem(k,JSON.stringify(v),function(){});else localStorage.setItem('jc_'+k,JSON.stringify(v));}catch(e){}}
function get(k,cb){try{if(CS)CS.getItem(k,function(e,v){cb(v?JSON.parse(v):null);});else{var v=localStorage.getItem('jc_'+k);cb(v?JSON.parse(v):null);}}catch(e){cb(null);}}
function setTxt(id,v){var e=$(id);if(e)e.textContent=v;}
function saveStats(){set('stats',stats);setTxt('stW',stats.w);setTxt('stL',stats.l);setTxt('stD',stats.d);setTxt('pfW',stats.w);setTxt('pfL',stats.l);setTxt('pfD',stats.d);}
function endGame(wc,title,draw){var p=$('overP'),old=p.querySelectorAll('.cf');for(var i=0;i<old.length;i++)old[i].parentNode.removeChild(old[i]);
if(draw){$('oT').textContent='НИЧЬЯ';$('oS').textContent='Пат или недостаточно фигур';$('oQ').textContent='— Время застыло для обоих…';stats.d++;saveStats();S.ev('draw');}
else{var k=KS(wc);$('oT').textContent=title||'ШАХ И МАТ!';$('oS').textContent=((wc===W)?'Белые (Джостары)':'Чёрные (Замок DIO)')+' побеждают!';
$('oQ').textContent=k.e+' '+k.n+': «'+k.cr+'»';var won=(mode!=='bot'||wc!==botC);if(won)stats.w++;else stats.l++;saveStats();
for(var j=0;j<16;j++){var e=document.createElement('span');e.className='cf';e.textContent=['🌟','💥','⚡','✨'][(Math.random()*4)|0];
e.style.cssText='position:absolute;top:-20px;left:'+(4+Math.random()*92)+'%;font-size:20px;animation:ca 2s forwards';p.appendChild(e);}
if(won){S.ev('win');vib(120);}else{S.ev('lose');vib(200);}}
$('mOver').classList.add('show');}
function newGame(){lobby=false;clearTimeout(botT);pend=null;$('pickBar').hidden=true;FX.reset();
G={board:initBoard(),turn:W,cs:{wK:1,wQ:1,bK:1,bQ:1},ep:null,last:null};
hist=[];caps={w:[],b:[]};sel=null;tgt=[];over=false;setLock(false);log=[];mc={w:0,b:0};
rdy={w:KS(W).rdy0?0:KS(W).ch,b:KS(B).rdy0?0:KS(B).ch};
frz={};marks={w:null,b:null};clones={w:null,b:null};extra={w:0,b:0};mines={};ice={};walls={};wallOwn={};marks2={};sha=null;
scT={w:0,b:0};scU={w:0,b:0};cmT={w:0,b:0};grow={w:0,b:0};dirLock=null;chain=0;chainC=null;noCap=false;kills={w:0,b:0};d4c=false;bub=null;
buildSq();rebuild();rCaps();hl();ui();info0();
if(mode==='bot'&&botC===W)sched();}
function toLobby(){lobby=true;clearTimeout(botT);pend=null;$('pickBar').hidden=true;FX.reset();
G={board:new Array(64).fill(null),turn:W,cs:{wK:1,wQ:1,bK:1,bQ:1},ep:null,last:null};
hist=[];caps={w:[],b:[]};sel=null;tgt=[];over=false;setLock(false);log=[];mc={w:0,b:0};rdy={w:0,b:0};
frz={};marks={w:null,b:null};clones={w:null,b:null};extra={w:0,b:0};mines={};ice={};walls={};wallOwn={};marks2={};sha=null;
scT={w:0,b:0};scU={w:0,b:0};cmT={w:0,b:0};grow={w:0,b:0};dirLock=null;chain=0;chainC=null;noCap=false;kills={w:0,b:0};d4c=false;bub=null;
buildSq();rebuild();rCaps();hl();ui();info0();}
function startOff(){orient=(mode==='bot')?huC:W;newGame();}
function closeAll(){var o=document.querySelectorAll('.ov');for(var i=0;i<o.length;i++)o[i].classList.remove('show');}
function showScr(id){var s=document.querySelectorAll('.screen');for(var i=0;i<s.length;i++)s[i].classList.remove('on');$(id).classList.add('on');
var b=document.querySelectorAll('#tabs button');for(var j=0;j<b.length;j++)b[j].classList.toggle('on',b[j].getAttribute('data-s')===id);
requestAnimationFrame(sizes);setTimeout(sizes,60);}
function seg(id,cb){var s=$(id);if(!s)return;s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
var a=s.querySelectorAll('button');for(var i=0;i<a.length;i++)a[i].classList.remove('on');b.classList.add('on');S.unlock();S.ev('select');cb(b.getAttribute('data-v'));});}
function segMark(id,v){var s=$(id);if(!s)return;var b=s.querySelectorAll('button');for(var i=0;i<b.length;i++)b[i].classList.toggle('on',b[i].getAttribute('data-v')===String(v));}
function themeApply(){document.body.className=theme+(bstyle?(' '+bstyle):'')+(glowOn?'':' noglow');
if(accent){document.documentElement.style.setProperty('--g',accent);document.documentElement.style.setProperty('--g2',accent);}}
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
seg('sgLvl',function(v){l
