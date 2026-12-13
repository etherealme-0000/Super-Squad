const C=document.getElementById('c'),X=C.getContext('2d'),OV=document.getElementById('ov'),K={};
X.imageSmoothingEnabled=false;
const USE_ASSETS=true,A={},HF={leo:'zed',maya:'aiza',tank:'zydi'},PF={zed:'Zed',aiza:'Aiza',zydi:'Zydi'},NAMES=['logo','title_bg','select_bg','map_bg','panel','button','btn_play','title_back','btn_continue','btn_newgame','btn_back','card','stage_open','stage_cur','stage_boss','stage_locked','platform_crumble','enemy_walker','enemy_hopper','enemy_charger','enemy_turret','enemy_spiky','enemy_ghost','enemy_flyer','enemy_bomber','saw','laser_emitter','laser_beam','jet_vent','jet_flame','trap_spike','electric_plate','spring_pad','bomb','explosion','coin','flag','cage','teacher_sujin','heart_full','heart_empty'];
for(const h of['zed','aiza','zydi']){NAMES.push(PF[h]);for(const s of['idle','run','jump'])NAMES.push('hero_'+h+'_'+s)}
for(let o=1;o<5;o++)for(const s of['idle','run','jump'])NAMES.push('outfit_'+o+'_'+s,'outfit_'+o+'_zydi_'+s);
for(let i=1;i<6;i++)NAMES.push('bg_'+i,'tile_top_'+i,'tile_fill_'+i,'platform_'+i,'spike_'+i,'fall_'+i,'boss_'+i);
for(let i=0;i<5;i++)NAMES.push('bullet_'+i,'weapon_'+i,'outfit_icon_'+i);
for(let i=0;i<4;i++)NAMES.push('key_'+i,'shard_'+i);
let AD='assets/';
const probe=()=>new Promise(res=>{const dirs=['assets/','assets/assets/'],t=k=>{if(k>=dirs.length)return res();const i=new Image();i.onload=()=>{AD=dirs[k];res()};i.onerror=()=>t(k+1);i.src=dirs[k]+'logo.png'};t(0)});
const loadAll=()=>USE_ASSETS?probe().then(()=>Promise.all(NAMES.map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{A[n]=i;r()};i.onerror=()=>{console.warn('Missing image: '+AD+n+'.png');r()};i.src=AD+n+'.'+EXT(n)})))):Promise.resolve();
const ib=(n,fb,oc)=>{const c=n=='btn_play'?' play':'';return A[n]?`<img class="ib${c}" src="${AD}${n}.png" alt="${fb}" onclick="${oc}">`:A.button?`<button class="pb${c}" style="background-image:url(${AD}button.png)" onclick="${oc}">${fb}</button>`:`<button class="on${c}" onclick="${oc}">${fb}</button>`},
ic=n=>A[n]?`<img src="${AD}${n}.png" class=ib style="width:32px;vertical-align:middle;margin-right:6px">`:'';
function enName(e){return e.boss?'boss_'+G.W:e.kd=='h'?'enemy_hopper':e.kd=='c'?'enemy_charger':e.kd=='t'?'enemy_turret':e.kd=='s'?'enemy_spiky':e.kd=='g'?'enemy_ghost':e.fly?(e.bm?'enemy_bomber':'enemy_flyer'):'enemy_walker'}
function enSpr(e,x){const m=A[enName(e)];if(!m)return 0;const fw=m.width/2,dir=(e.kd=='g'||e.kd=='t')?Math.sign(P.x-e.x):(e.dr||e.vx);X.save();if(e.kd=='g'&&e.fz)X.globalAlpha=.4;X.translate(x+e.w/2,0);if(dir>0)X.scale(-1,1);X.drawImage(m,((T>>4)&1)*fw,0,fw,m.height,-fw/2,e.y+e.h-m.height,fw,m.height);X.restore();return 1}
function bossBar(e,x){if(G.W==5&&S.sh.length<4){X.strokeStyle='#8cf';X.strokeRect(x-4,e.y-4,e.w+8,e.h+8)}X.fillStyle='#400';X.fillRect(250,36,300,10);X.fillStyle='#e33';X.fillRect(250,36,300*e.hp/e.mh,10)}
function sprHero(){const st=P.g<=0&&P.vy!=0?'jump':Math.abs(P.vx)>.1?'run':'idle',b=A['hero_'+HF[S.h]+'_'+st];if(!b)return 0;const fr=st=='run'?(T>>3)%4:0;for(const m of[b,S.o?(A['outfit_'+S.o+'_'+HF[S.h]+'_'+st]||A['outfit_'+S.o+'_'+st]):0])if(m)X.drawImage(m,fr*32,0,32,40,-16,-6,32,40);return 1}
function tilePlat(p,cx){const W=G.W,tt=A['tile_top_'+W];if(!tt)return 0;const ox=p.x-cx+(p.ct>0?Math.sin(T*2)*2:0);
if(p.f){const im=(p.cr&&A.platform_crumble)||A['platform_'+W]||tt;for(let i=0;i<p.w;i+=32){const w=Math.min(32,p.w-i);X.drawImage(im,0,0,w,16,ox+i,p.y,w,16)}}
else{const tf=A['tile_fill_'+W]||tt;for(let i=0;i<p.w;i+=32){const w=Math.min(32,p.w-i);X.drawImage(tt,0,0,w,32,ox+i,p.y,w,32);for(let j=32;j<p.h;j+=32)X.drawImage(tf,0,0,w,Math.min(32,p.h-j),ox+i,p.y+j,w,Math.min(32,p.h-j))}}return 1}
function hzSpr(h,x){const W=G.W,D=(m,...a)=>X.drawImage(m,...a);
if(h.saw){const m=A.saw;if(!m)return 0;X.save();X.translate(x+14,h.y+14);X.rotate(T/4);D(m,-14,-14,28,28);X.restore();return 1}
if(h.k=='L'){const e=A.laser_emitter,b=A.laser_beam;if(!e&&!b)return 0;const p=(T+h.ph)%190;if(e)D(e,x-e.width/2,0);if(b&&p>=60&&p<110)D(b,x-5,10,10,370);else if(p<60&&p%10<5){X.fillStyle='rgba(255,60,60,.6)';X.fillRect(x-1,10,2,370)}return 1}
if(h.k=='J'){const v=A.jet_vent,f=A.jet_flame;if(!v&&!f)return 0;const p=(T+h.ph)%170;if(v)D(v,x-10,372,20,8);if(f&&p>=50&&p<95)D(f,x-10,272,20,100);return 1}
if(h.k=='T'){const m=A.trap_spike;if(!m)return 0;if(h.o>0&&h.o<112)D(m,x,364,30,16);return 1}
if(h.k=='E'){const m=A.electric_plate;if(!m)return 0;const p=(T+h.ph)%120,on=(p>=40&&p<95)||(p<40&&T%6<2);D(m,on?m.width/2:0,0,m.width/2,m.height,x,366,h.w,14);return 1}
if(h.k=='R'){const m=A.spring_pad;if(!m)return 0;D(m,x,364,h.w,16);return 1}
const m=A['spike_'+W];if(!m)return 0;for(let i=0;i<h.w;i+=16){const w=Math.min(16,h.w-i);D(m,0,0,w,16,x+i,364,w,16)}return 1}
addEventListener('keydown',e=>{K[e.code]=1;if(/^(Space|Arrow)/.test(e.code))e.preventDefault();hot(e.code)});
addEventListener('keyup',e=>K[e.code]=0);
const HERO={leo:{n:'Zed',d:'Sprinter: faster running, floaty jumps',hair:'#b62',spd:3.9,g:.42,hp:3},
maya:{n:'Aiza',d:'Tech Wiz: mid-air double jump, jet-boots, laser blaster',hair:'#222',spd:3.2,g:.5,hp:3,dj:1},
tank:{n:'Zydi',d:'Brawler: 5 max hearts, 2x stomp damage',hair:'#555',spd:3,g:.5,hp:5,st:2}};
const OUT=[{n:'Casual Clothes',c:0,a:'#48c',b:'#357',s:{}},{n:'Academy Uniform',c:60,a:'#238',b:'#ccd',s:{hp:1}},
{n:'Cyber Ninja Suit',c:150,a:'#222',b:'#333',s:{spd:.5,dmg:1}},{n:'Star Cadet Space Suit',c:260,a:'#eee',b:'#9ad',s:{jmp:.8,hp:1}},
{n:'Golden Hero Cape',c:500,a:'#fb2',b:'#a70',s:{hp:1,spd:.4,jmp:.5,dmg:1}}];
const WPN=[{n:'Pebble Slingshot',c:0,d:1,r:28,sp:7,col:'#ccc'},{n:'Turbo Plasma Wrench',c:80,d:3,r:30,sp:6,life:14,col:'#fa0',big:1},
{n:'Rapid Laser Blaster',c:150,d:1.5,r:9,sp:11,col:'#f33'},{n:'Triple Spread Cannon',c:300,d:2,r:20,sp:9,k:3,col:'#3f8'},
{n:'Solar Nova Blaster',c:600,d:5,r:14,sp:12,col:'#ff4',big:1}];
const UPS=[['s','Turbo Sneakers (Speed)',40],['j','Spring Boots (Jump)',40],['h','Titan Heart Container (Max HP)',60]];
const WN=['Sunnyside Schoolyard','Whispering Woods & Ruins','Magma Foundry','Orbital Sky Fortress','Alien Mothership Core'],
BN=['General Slime-Claw','Mecha-Viper','Pyro-Golem','Commander Kryll','Overlord Zorgon'],
KN=['Emerald','Sapphire','Ruby','Amethyst'],SN=['Solar','Plasma','Magma','Void'],KC=['#3d6','#38f','#e33','#a4e'],
SKY=['#6cf','#5a8','#d63','#37c','#407'],GR=['#5b3','#4a6','#e83','#9bf','#b4d'],DT=['#862','#563','#733','#678','#438'],EC=['#7d3','#3cb','#f62','#6bf','#f4a'],SPC=['#dde','#4a2','#f62','#8ef','#f4f'],FC=['#fff','#876','#f60','#9cf','#f4f'];
const MAP_ISLANDS=[
  {w:0,cx:.160,cy:.723,rx:.03,ry:.0533},
  {w:1,cx:.320,cy:.500,rx:.03,ry:.0533},
  {w:2,cx:.488,cy:.684,rx:.03,ry:.0533},
  {w:3,cx:.656,cy:.388,rx:.03,ry:.0533},
  {w:4,cx:.843,cy:.269,rx:.03,ry:.0533}
];
let mapWorld=null,mapHover=null;const IX={map_bg:"jpeg"},EXT=n=>IX[n]||"png";
function mapTip(w){const t=document.getElementById('maptip');if(!t)return;t.innerHTML=w==null?'Click a world on the map':`<b>World ${w+1}: ${WN[w]}</b> - <small>Boss: ${BN[w]}${w<4?` (${KN[w]} Key + ${SN[w]} Shard)`:' (needs 4 Shards + 4 Keys)'}</small>`}
const KEY='pixelheroes_v1';let S,P,G,T=0,ovOn=0,tab=0,ban={t:0,s:''},winOn=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
const newS=h=>({h,coins:0,lv:1,xp:0,pts:0,st:{s:0,p:0,v:0,b:0},of:[0],o:0,wo:h=='maya'?[0,2]:[0],w:h=='maya'?2:0,up:{s:0,j:0,h:0},un:0,keys:[],sh:[],cur:0});
const bf=()=>1+S.st.b*.15,O=()=>OUT[S.o].s,
maxHp=()=>HERO[S.h].hp+S.up.h+(S.st.v>>1)+Math.round((O().hp||0)*bf()),
spd=()=>HERO[S.h].spd+S.up.s*.25+S.st.p*.1+(O().spd||0)*bf(),
jmp=()=>10.5+S.up.j*.5+(O().jmp||0)*bf(),bon=()=>S.st.s*.35+(O().dmg||0)*bf();
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const banner=s=>ban={t:200,s};const TT=['skill issue','so close...','the coin was a lie','git gud','nice try!','did you see that coming?','lol','free real estate','you jumped on purpose, right?','trust no coin'],taunt=()=>TT[Math.random()*TT.length|0];
function kind(e){const d=P.x-e.x,k=e.kd;if(k=='h'){e.vy=(e.vy||0)+.5;e.y+=e.vy;if(e.y>=350){e.y=350;e.vy=0;if(Math.abs(d)<320&&T%70==0){e.vy=-9;e.vx=Math.sign(d)*2.2}else if(T%70==40)e.vx=0}e.x+=e.vx}
else if(k=='c'){e.cd=(e.cd||0)+1;if(e.cd>120&&Math.abs(d)<300&&Math.abs(P.y-e.y)<70){e.cd=0;e.dr=Math.sign(d);e.dt=45}if(e.dt>0){e.dt--;e.x+=e.dr*5}}
else if(k=='t'){if(T%100==0&&Math.abs(d)<400)G.eb.push({x:e.x+13,y:e.y+10,vx:Math.sign(d)*3.5})}
else if(k=='g'){e.fz=Math.sign(d)!=P.face;if(!e.fz){e.x+=Math.sign(d)*1.1;e.y+=Math.sign(P.y-e.y)*.7}}
else{e.x+=e.vx;if(e.x<e.min||e.x>e.max)e.vx*=-1}
if(k=='h'||k=='c')e.x=Math.max(e.min,Math.min(e.max,e.x))}
const barUpd=()=>{const b=document.getElementById('bar');if(b)b.style.display=G?'':'none'};
function fx(el,f){el.classList.add('press');setTimeout(f,260)}
function show(h,closable=1,bg){OV.className=/^title_/.test(bg||'')?'tbg':'';OV.innerHTML='<div class="p">'+h+(closable?'<button onclick="hide()">Close</button>':'')+'</div>';OV.style.backgroundImage=bg&&A[bg]?`url(${AD}${bg}.png)`:'';OV.style.backgroundSize='100% 100%';if(A.panel)Object.assign(OV.firstChild.style,{background:'none',border:'20px solid transparent',borderImage:'url('+AD+'panel.png) 20 fill/20px stretch',padding:'0 6px 4px',imageRendering:'pixelated'});OV.style.display='flex';ovOn=1;barUpd()}
function hide(){OV.style.display='none';ovOn=0;mapWorld=null;mapHover=null;barUpd()}
function titleScene(){if(!A.title_back)return '';
const L=(n,c)=>A[n]?`<i class="ly ${c}" style="background-image:url(${AD}${n}.png)"></i>`:'';
const H=(id,cls,x,extra,out)=>A['hero_'+id+'_idle']?`<div class="slot ${cls}" style="left:${x/8}%"><b class="shd"></b>${out||''}<div class="hr">${L('hero_'+id+'_idle','idle')}${L('hero_'+id+'_run','run')}${L('hero_'+id+'_jump','jump')}${extra||''}</div></div>`:'';
let h=H('zed','zed',22,'<b class="sl a"></b><b class="sl b"></b><b class="sl c"></b>')+H('aiza','aiza',106,'<b class="fl l"></b><b class="fl r"></b><b class="bolt"></b>')+H('zydi','zydi',190,'','<b class="wave"></b>');
if(A.teacher_sujin){const wk=(n,l,t,d)=>A[n]?`<div class="wk${t?'':' st'}" style="left:${l}%;--t:${t}s;animation-delay:${d}s"><i style="background-image:url(${AD}${n}.png)"></i></div>`:'';
h+=`<div class="tc"><b class="halo"></b><div class="tcw"><i class="sj" style="background-image:url(${AD}teacher_sujin.png)"></i></div><b class="sw"></b><span class="hb">HELP!!</span></div>`;h+=wk('enemy_walker',80.5,0,0)+wk('enemy_charger',76,0,0)+wk('enemy_spiky',95.5,0,0)}
return `<div class="scene">${h}</div>`}
function title(){G=null;winOn=0;X.clearRect(0,0,800,450);
show('<div class=tw>'+(A.logo?'<img src="'+AD+'logo.png" class="logo">':'<h1 class="logo">SUPER SQUAD</h1>')+'<span class="sp s1"></span><span class="sp s2"></span><span class="sp s3"></span><span class="sp s4"></span><span class="sp s5"></span><p class=tag>Aliens kidnapped Teacher Sujin! Save her!</p>'+ib('btn_play','PLAY','fx(this,play)')+(USE_ASSETS&&!A.logo?'<p style="color:#fa8;font-size:13px;max-width:90%;word-break:break-all">Could not load: '+new URL(AD+'logo.png',location.href).href+'<br>Open that address in a new tab. If it shows an error, the file is not at that path or has a different name.</p>':'')+'</div>',0,A.title_back?'title_back':'title_bg');
const p=OV.firstChild;p.removeAttribute('style');p.classList.add('t');OV.insertAdjacentHTML('afterbegin',titleScene());if(!A.title_bg&&!A.title_back)OV.style.backgroundImage='linear-gradient(#150a30,#5a1f7a 60%,#ff7a30)'}
function play(){const sv=load();if(!sv)return pickScreen();show('<div style="text-align:center"><h2>SUPER SQUAD</h2><p>'+ib('btn_continue','Continue ('+HERO[sv.h].n+' Lv.'+sv.lv+')',"S=load();S.o=S.o||0;map()")+'</p><p>'+ib('btn_newgame','New Game (erases save)','pickScreen()')+'</p></div>',0,'select_bg')}
function pickScreen(){const cs=A.card?`style="border:16px solid transparent;border-image:url(${AD}card.png) 16 fill/16px stretch;background:none;padding:2px 4px"`:'';
show('<h2>CHOOSE YOUR HERO</h2><div class=hs>'+Object.keys(HERO).map(k=>{const pn=PF[HF[k]],hi='hero_'+HF[k]+'_idle';
const pt=A[pn]?`<img class=ib src="${AD}${pn}.png"><br>`:A[hi]?`<div class=pt style="background-image:url(${AD}${hi}.png)"></div>`:'';
return `<button class="card" ${cs} onclick="pick('${k}')">${pt}<b>${HERO[k].n}</b><br><small>${HERO[k].d}</small></button>`}).join('')+'</div><p>'+ib('btn_back','Back','title()')+'</p>',0,'select_bg')}
function pick(k){S=newS(k);save();map()}
function shop(){let h=`<h2>ARMORY &nbsp;<small>Coins: ${S.coins}</small></h2><div>`+['Outfits','Powers','Weapons'].map((n,i)=>`<button class="${tab==i?'on':''}" onclick="tab=${i};shop()">${n}</button>`).join('')+'</div>';
if(tab==0)OUT.forEach((o,i)=>h+=`<div class=row><span>${ic('outfit_icon_'+i)}${o.n}<br><small>${Object.entries(o.s).map(([k,v])=>'+'+v+' '+k).join(' ')||'no bonus'}</small></span><button ${S.o==i?'disabled':''} onclick="buy('of',${i})">${S.o==i?'Equipped':S.of.includes(i)?'Equip':'Buy '+o.c}</button></div>`);
if(tab==1)UPS.forEach(([k,n,c])=>{const l=S.up[k];h+=`<div class=row><span>${n}<br><small>Level ${l}/5</small></span><button ${l>=5?'disabled':''} onclick="buyU('${k}',${c*(l+1)})">${l>=5?'MAX':'Upgrade '+c*(l+1)}</button></div>`});
if(tab==2)WPN.forEach((w,i)=>h+=`<div class=row><span>${ic('weapon_'+i)}${w.n}<br><small>dmg ${w.d} · rate ${w.r}${w.k?' · x3':''}</small></span><button ${S.w==i?'disabled':''} onclick="buy('wo',${i})">${S.w==i?'Equipped':S.wo.includes(i)?'Equip':'Buy '+w.c}</button></div>`);
show(h)}
function buy(t,i){const L=t=='of'?OUT:WPN,own=S[t];if(!own.includes(i)){if(S.coins<L[i].c)return banner('Not enough coins');S.coins-=L[i].c;own.push(i)}
if(t=='of')S.o=i;else S.w=i;save();shop()}
function buyU(k,c){if(S.coins<c)return banner('Not enough coins');S.coins-=c;S.up[k]++;save();shop()}
function stats(){const N=[['s','STR','stomp and weapon damage'],['p','PWR','speed'],['v','VIT','+1 heart per 2 points'],['b','BUFF','amplifies outfit stats; Lv.2+ Coin Magnet; glowing aura']];
show(`<h2>HERO STATS</h2><p>Level ${S.lv} · EXP ${S.xp}/${S.lv*25} · Points: <b>${S.pts}</b></p>`+N.map(([k,n,d])=>`<div class=row><span><b>${n}</b> ${S.st[k]}<br><small>${d}</small></span><button ${S.pts?'':'disabled'} onclick="S.st['${k}']++;S.pts--;save();stats()">+1</button></div>`).join(''))}
function map(w=mapWorld){mapWorld=w;mapHover=null;
if(w==null){
  const islands=MAP_ISLANDS.map(m=>{
    const unlocked=(S.un/10|0)>=m.w,cur=(S.cur/10|0)==m.w,done=m.w<4?S.keys.includes(m.w):!!S.fin;
    return `<button class="isl ${unlocked?'':'locked'} ${cur?'cur':''} ${done?'done':''}" style="left:${m.cx*100}%;top:${m.cy*100}%;width:${m.rx*200}%;height:${m.ry*200}%" title="World ${m.w+1}: ${WN[m.w]}" onclick="map(${m.w})"><span class="nm">${WN[m.w]}</span>${done?'<span class="dn">&#10003; COMPLETED</span>':''}</button>`;
  }).join('');
  const bg=A.map_bg?`<img src="${AD}map_bg.${EXT('map_bg')}" alt="World map" draggable="false">`:'';
  const items=(pre,have,names)=>[0,1,2,3].map(i=>{const o=have.includes(i)?'':' off';return A[pre+i]?`<img class="mi${o}" src="${AD}${pre}${i}.png" title="${names[i]}" alt="">`:`<i class="mi${o}" style="background:${KC[i]}" title="${names[i]}"></i>`}).join('');
  show(`<div class="mhud"><div class="mg">KEYS ${items('key_',S.keys,KN)}<small>${S.keys.length}/4</small></div><h2>WORLD MAP</h2><div class="mg">SHARDS ${items('shard_',S.sh,SN)}<small>${S.sh.length}/4</small></div></div><div class="map-wrap">${bg}${islands}</div>`,!!G,'select_bg');
  OV.firstChild.classList.add('mapv');
}else{
  let h=`<h2>WORLD MAP</h2><small>Keys ${S.keys.length}/4 · Shards ${S.sh.length}/4</small>`;
  h+=`<div style="margin:8px 0"><b>World ${w+1}: ${WN[w]}</b> <small>Boss: ${BN[w]}${w<4?` (${KN[w]} Key + ${SN[w]} Shard)`:' (needs 4 Shards + 4 Keys)'}</small><br>`;
  for(let t=0;t<10;t++){const s=w*10+t;const k=s>S.un?'stage_locked':S.cur==s?'stage_cur':t==9?'stage_boss':'stage_open',bs=A[k]?`style="background-image:url(${AD}${k}.png)"`:'';h+=`<button class="st ${A[k]?'img':''} ${S.cur==s?'on':''}" ${bs} ${s>S.un?'disabled':''} onclick="start(${s});hide()">${t==9?'B':t+1}</button>`}
  h+=`</div><p><button onclick="map(null)">&lt; Back to Map</button></p>`;
  show(h,!!G,'select_bg');
}}
function win(){winOn=1;show(`<h2>TEACHER SUJIN IS FREE!</h2><p>Overlord Zorgon is defeated and all 4 Keys opened the laser cage. The aliens flee, and school is saved. You win, hero!</p><button onclick="winOn=0;S.cur=0;start(0);hide()">Keep playing</button><button onclick="localStorage.removeItem(KEY);title()">New game</button>`,0)}
function hot(c){if(!S||!G||winOn)return;if(c=='KeyM'){if(ovOn&&mapWorld==null)hide();else map(null);return}const f={KeyB:shop,KeyC:stats}[c];if(c=='Escape')return hide();if(f){ovOn&&!OV.dataset.k?0:0;ovOn?hide():f()}}
function start(s){S.cur=s;S.un=Math.max(S.un,s);save();const W=(s/10|0)+1,t=s%10+1,boss=t==10,r=rng(s*7919+13),L=boss?800:5000+t*450,pl=[],co=[],en=[],hz=[];
const mk=(x,a,b)=>({x,y:350,w:26,h:30,vx:(r()<.5?-1:1)*(.7+W*.1),hp:1+(W>>1),min:a,max:b-26});
if(boss){pl.push({x:0,y:380,w:L,h:70});const mh=15+W*10;en.push({boss:1,x:600,y:310,w:60,h:70,vx:-1.3,vy:0,hp:mh,mh,t:0,min:260,max:735})}
else{let x=0;while(x<L){let w=x?260+r()*380:520;if(x+w>L-320)w=L-x;pl.push({x,y:380,w,h:70});
if(x&&w>200)for(let i=0,n=1+(r()*(1+t/3)|0);i<n;i++)en.push(mk(x+30+r()*(w-90),x,x+w));
if(w>300)for(let i=0,n=1+(r()*(1+t/4)|0);i<n;i++){const sx=x+140+r()*(w-280);hz.push({x:sx,y:364,w:30+(r()*3|0)*15,h:16})}
if(t>=3&&w>340&&r()<.45)hz.push({saw:1,x:x+60,y:352,w:28,h:28,vx:2+W*.2,min:x+30,max:x+w-60});
if(x&&t>=2&&r()<.4+W*.08)en.push({fly:1,bm:W>1,x:x+w/2,by:200+r()*60,y:220,w:26,h:20,vx:-1.3,hp:1+(W>>1),min:x-80,max:x+w+80});
if(x&&w>360&&r()<(W>1?.2+W*.06:t>5?.2:0))hz.push({k:'L',x:x+60,ph:x%190});
if(x&&W>=3&&w>360&&r()<.3+W*.05)hz.push({k:'J',x:x+w/2,ph:x%170});
if(x&&w>340&&t>=2&&r()<.5)hz.push({k:'T',x:x+160+r()*(w-340),y:364,w:30,h:16,o:0});
if(x&&w>340&&t>=3&&r()<.4+W*.05)hz.push({k:'E',x:x+90+r()*(w-300),y:372,w:90+r()*50|0,h:8,ph:x%120});
if(x&&w>300&&W>=2&&r()<.3)hz.push({k:'R',x:x+100+r()*(w-260),y:372,w:34,h:8});
if(x&&w>260&&t>=2&&r()<.55){const kd='hcts'[r()*4|0],m=mk(x+60+r()*(w-140),x,x+w);en.push({...m,kd,vx:kd=='s'?m.vx:0,hp:kd=='s'?3:1+(W>>1)})}
if(x&&W>=2&&r()<.3)en.push({kd:'g',x:x+w/2,y:240+r()*60,w:26,h:26,vx:0,hp:2,min:-9e9,max:9e9});
for(let i=0;i<w/40;i++)if(r()<.35)co.push({x:x+20+i*40,y:350,fk:t>=3&&r()<.1});x+=w+(x+w<L?60+r()*40+W*4:0)}
for(let fx=450;fx<L-300;fx+=280+r()*160){const y=250+r()*70|0,w=90+r()*60|0;pl.push({x:fx,y,w,h:14,f:1,cr:t>=2&&r()<.35});for(let i=0;i<w/30;i++)co.push({x:fx+12+i*30,y:y-30})}}
const fs=pl.find(p=>!p.f&&p.x>L*.55&&p.w>300);G={s,W,t,boss,L,pl,co,en,hz,fl:[],eb:[],b:[],pop:[],end:0,flag:L-60,dead:0,ff:!boss&&t>=3&&fs?fs.x+100:0};
P={x:60,y:300,w:22,h:34,vx:0,vy:0,hp:0,mh:0,inv:0,g:0,dj:1,face:1,cd:0,ls:{x:60,y:300},wj:0,cp:{x:60,y:300},nx:1500};P.mh=P.hp=maxHp();banner(`Stage ${W}-${t}: ${boss?'BOSS '+BN[W-1]:WN[W-1]}`)}
const pop=(s,x,y,c='#fff')=>G.pop.push({s,x,y,c,t:50});
function addXp(n){S.xp+=n;pop('+'+n+' EXP',P.x,P.y-10,'#8ef');while(S.xp>=S.lv*25){S.xp-=S.lv*25;S.lv++;S.pts+=3;pop('LEVEL UP! +3 pts',P.x-20,P.y-30,'#fe4');banner('Level up! Press C to spend points')}}
function hurt(n){if(P.inv>0)return;P.hp-=n;P.inv=90;P.vy=-5;if(P.hp<=0)G.dead=1}
function dmgE(e,d){if(e.boss&&G.W==5&&S.sh.length<4){pop('SHIELD!',e.x,e.y-10,'#8cf');return}
e.hp-=d;pop('-'+(d%1?d.toFixed(1):d),e.x,e.y-8,'#f88');if(e.hp>0)return;
if(e.boss){G.end=150;G.eb=[];S.coins+=100*G.W;addXp(60*G.W);if(G.W<5){if(!S.keys.includes(G.W-1))S.keys.push(G.W-1);if(!S.sh.includes(G.W-1))S.sh.push(G.W-1)}S.un=Math.max(S.un,S.cur+1);save();banner('BOSS DEFEATED!')}
else{S.coins+=2+G.W;addXp(4+G.W*3)}}
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function upd(){const H=HERO[S.h],w=WPN[S.w],m=maxHp();if(m>P.mh)P.hp+=m-P.mh;P.mh=m;
const ax=((K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0))*(P.rev>0?-1:1);if(P.rev>0)P.rev--;P.vx=ax*spd();if(ax)P.face=ax;P.x=Math.max(0,Math.min(G.L-22,P.x+P.vx));
const jp=K.Space||K.ArrowUp||K.KeyW;if(jp&&!P.wj){if(P.g>0){P.vy=-jmp();P.g=0}else if(H.dj&&P.dj>0){P.vy=-jmp()*.9;P.dj--}}P.wj=jp;
P.vy=Math.min(12,P.vy+H.g);P.y+=P.vy;let on=0;
for(const p of G.pl)if(P.vy>=0&&P.x+20>p.x&&P.x+2<p.x+p.w&&P.y+34>=p.y&&P.y+34-P.vy<=p.y+2){P.y=p.y-34;P.vy=0;on=1;if(p.cr)p.ct=(p.ct|0)+1;if(!p.f)P.ls={x:Math.min(Math.max(P.x,p.x+10),p.x+p.w-40),y:p.y-34}}
if(on){P.g=6;P.dj=1}else if(P.g>0)P.g--;
if(P.y>480){P.inv=0;hurt(1);P.x=P.ls.x;P.y=P.ls.y;P.vy=0}
if(P.inv>0)P.inv--;if(P.cd>0)P.cd--;
if((K.KeyJ||K.KeyX||K.KeyK)&&P.cd<=0){const n=w.k||1;for(let k=0;k<n;k++)G.b.push({x:P.x+11+P.face*14,y:P.y+14,vx:P.face*w.sp,vy:(k-(n-1)/2)*1.6,d:w.d+bon()*.5,life:w.life||60,col:w.col,big:w.big});P.cd=w.r}
for(const b of G.b){b.x+=b.vx;b.y+=b.vy;b.life--;const bb={x:b.x-4,y:b.y-4,w:8,h:8};for(const e of G.en)if(b.life>0&&hit(bb,e)){dmgE(e,b.d);b.life=0}}
G.b=G.b.filter(b=>b.life>0);
for(const e of G.en){if(e.boss){e.t++;e.x+=e.vx;if(e.x<e.min||e.x>e.max)e.vx*=-1;e.vy+=.5;e.y+=e.vy;if(e.y>=310){e.y=310;e.vy=0;if(e.t%170==0)e.vy=-11}
if(e.t%(e.hp<e.mh/2?60:95)==0)G.eb.push({x:e.x,y:e.y+25,vx:P.x<e.x?-3.2:3.2})}
else if(e.kd)kind(e);else{e.x+=e.vx;if(e.x<e.min||e.x>e.max)e.vx*=-1;if(e.fly){e.y=e.by+Math.sin(T/20+e.by)*40;if(e.bm&&(T+(e.by|0))%110==0&&Math.abs(e.x-P.x)<320)G.fl.push({x:e.x+13,y:e.y+20,vy:0,dl:0,bomb:1})}}
if(hit(P,e)){if(P.vy>1&&P.y+34-P.vy<=e.y+16&&e.kd=='s'){hurt(1);P.vy=-9}else if(P.vy>1&&P.y+34-P.vy<=e.y+16){dmgE(e,(1+bon()*.5)*(H.st||1));P.vy=-8;P.inv=Math.max(P.inv,10)}else hurt(1)}}
G.en=G.en.filter(e=>e.hp>0);
for(const h of G.hz){let b=null;if(h.saw){h.x+=h.vx;if(h.x<h.min||h.x>h.max)h.vx*=-1;b=h}else if(h.k=='L'){const p=(T+h.ph)%190;if(p>=60&&p<110)b={x:h.x-5,y:0,w:10,h:380}}else if(h.k=='J'){const p=(T+h.ph)%170;if(p>=50&&p<95)b={x:h.x-10,y:270,w:20,h:110}}else if(h.k=='T'){if(!h.o&&Math.abs(P.x+11-h.x-15)<55&&P.g>0)h.o=120;if(h.o>0){h.o--;if(h.o<112)b={x:h.x+3,y:h.y+4,w:h.w-6,h:h.h-4}}}else if(h.k=='E'){const p=(T+h.ph)%120;if(p>=40&&p<95)b={x:h.x,y:366,w:h.w,h:14}}else if(h.k=='R'){if(!h.cd&&hit(P,{x:h.x,y:h.y-6,w:h.w,h:14})){P.vy=-15;P.rev=180;h.cd=60;P.g=0}if(h.cd>0)h.cd--}else b={x:h.x+3,y:h.y+4,w:h.w-6,h:h.h-4};if(b&&hit(P,b)){hurt(1);if(P.inv>=89)P.vy=-9}}
if(!G.boss&&(G.W>1||G.t>=3)&&T%Math.max(60,150-G.W*18)==0&&P.x<G.L-300)G.fl.push({x:P.x+60+Math.random()*400,y:-20,vy:0,dl:45,bomb:G.W>=4});
for(const f of G.fl){if(f.st){f.t--;if(f.t>0&&Math.hypot(P.x+11-f.x,P.y+17-f.y)<f.r)hurt(1);continue}if(f.dl>0){f.dl--;continue}f.vy=Math.min(9,f.vy+.3);f.y+=f.vy;
if(hit(P,{x:f.x-8,y:f.y-8,w:16,h:16})){hurt(1);f.st=1;f.t=0;continue}
for(const p of G.pl)if(f.x>p.x&&f.x<p.x+p.w&&f.y>=p.y&&f.y-f.vy<p.y){f.st=1;f.t=18;f.y=p.y;f.r=f.bomb?46:30}
if(f.y>480){f.st=1;f.t=0}}
G.fl=G.fl.filter(f=>!f.st||f.t>0);for(const p of G.pl)if(p.cr&&p.ct>25)p.y+=6;
if(G.ff&&P.x>G.ff){G.ff=0;banner('STAGE CLEAR! ...just kidding.');for(let i=0;i<7;i++)G.fl.push({x:P.x-120+i*60,y:-20,vy:0,dl:30+i*8,bomb:1})}
for(const q of G.eb){q.x+=q.vx;if(hit(P,{x:q.x-6,y:q.y-6,w:12,h:12})){hurt(1);q.x=-999}}G.eb=G.eb.filter(q=>q.x>-50&&q.x<G.L+50);
for(const c of G.co){if(S.st.b>=2){const dx=P.x-c.x,dy=P.y-c.y;if(Math.hypot(dx,dy)<120){c.x+=Math.sign(dx)*3;c.y+=Math.sign(dy)*3}}
if(Math.abs(P.x+11-c.x-7)<20&&Math.abs(P.y+17-c.y-7)<24){c.got=1;if(c.fk){G.fl.push({x:c.x,y:c.y+10,st:1,t:18,r:44});banner(taunt())}else S.coins++}}G.co=G.co.filter(c=>!c.got);
for(const p of G.pop){p.t--;p.y-=.5}G.pop=G.pop.filter(p=>p.t>0);if(ban.t>0)ban.t--;
if(!G.boss&&P.x>P.nx){P.cp={...P.ls};P.nx+=1500;banner('Checkpoint saved!')}
if(G.dead){S.dt=(S.dt|0)+1;if(G.boss){banner('Defeated! '+taunt());return start(S.cur)}banner(taunt()+' (back to checkpoint)');P.hp=P.mh;P.x=P.cp.x;P.y=P.cp.y;P.vy=0;P.inv=120;G.dead=0}
if(!G.boss&&P.x>G.flag){S.coins+=15+G.W*5;addXp(8+G.W*4);banner(`Stage ${G.W}-${G.t} clear!`);return start(S.cur+1)}
if(G.end>0&&--G.end==0){if(G.W==5){S.fin=1;save();return win()}banner(`${KN[G.W-1]} Key + ${SN[G.W-1]} Shard obtained!`);return start(S.cur+1)}
if(T%300==0)save()}
function drawP(cx){const H=HERO[S.h],o=OUT[S.o],air=P.g<=0&&P.vy!=0;X.save();
if(S.st.b>0){X.globalAlpha=.25+.1*Math.sin(T/8);X.fillStyle=o.a;X.beginPath();X.arc(P.x+11-cx,P.y+17,24+S.st.b*2,0,7);X.fill();X.globalAlpha=1}
if(P.inv%8>4)X.globalAlpha=.4;X.translate(P.x+11-cx,P.y);X.scale(P.face,1);const R=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x,y,w,h)};if(sprHero()){X.restore();return}
if(S.o==4)R('#e22',-14,12,8,20);
R(o.b,-8,24,16,6);R('#222',-9,30,8,4);R('#222',1,30,8,4);
if(S.h=='maya'){R('#f90',-9,28,8,6);R('#f90',1,28,8,6);if(air){R('#fe4',-7,34,4,5);R('#fe4',3,34,4,5)}}
R(o.a,-10,12,20,12);if(S.o==1)R('#d22',-1,12,3,8);if(S.o==2)R('#e22',-10,16,20,2);
R('#fc9',-8,0,16,12);R(H.hair,-8,0,16,4);if(S.h!='leo')R(H.hair,-13,2,6,12);R('#000',3,5,3,3);
if(S.o==2){R('#222',-8,3,16,3);R('#e22',-8,3,16,1)}if(S.o==3){X.strokeStyle='#8df';X.lineWidth=2;X.strokeRect(-10,-2,20,16)}
if(S.o==4)R('#fd4',-6,-3,12,3);R(w=WPN[S.w].col,8,16,10,4);X.restore();var w}
function draw(){const cx=Math.max(0,Math.min(G.L-800,P.x-300)),W=G.W-1,g=X.createLinearGradient(0,0,0,450);
g.addColorStop(0,SKY[W]);g.addColorStop(1,'rgba(255,255,255,.5)');X.fillStyle=g;X.fillRect(0,0,800,450);
if(A['bg_'+G.W]){const b=A['bg_'+G.W],o=-(cx*.3%800);X.drawImage(b,o,0,800,450);X.drawImage(b,o+800,0,800,450)}else{X.fillStyle='rgba(0,0,0,.18)';for(let i=-1;i<6;i++){const hx=i*200-(cx*.3%200);X.fillRect(hx,300,120,150);X.fillRect(hx+20,280,80,20)}}
for(const p of G.pl){if(tilePlat(p,cx))continue;X.fillStyle=DT[W];X.fillRect(p.x-cx,p.y,p.w,p.h);X.fillStyle=p.cr?'#c96':GR[W];X.fillRect(p.x-cx+(p.ct>0?Math.sin(T*2)*2:0),p.y,p.w,6)}
for(const c of G.co){if(A.coin){const w=Math.max(4,16*Math.abs(Math.cos(T/12+c.x)));X.drawImage(A.coin,c.x-cx+(16-w)/2-1,c.y-1,w,16);continue}const w=8+Math.abs(Math.sin(T/10+c.x))*6;X.fillStyle='#fd0';X.fillRect(c.x-cx+(14-w)/2,c.y,w,14)}
if(!G.boss)for(const fx of [G.flag,G.ff])if(fx){if(A.flag){X.drawImage(A.flag,fx-cx,380-A.flag.height);continue}X.fillStyle='#eee';X.fillRect(fx-cx,250,4,130);X.fillStyle='#e33';X.fillRect(fx-cx+4,252,30,20)}
if(G.W==5&&G.boss&&(A.cage||A.teacher_sujin)){if(A.teacher_sujin)X.drawImage(A.teacher_sujin,722-cx,380-A.teacher_sujin.height);if(A.cage)X.drawImage(A.cage,700-cx,380-A.cage.height)}else if(G.W==5&&G.boss){X.fillStyle='#f4a';for(let i=0;i<5;i++)X.fillRect(700+i*14-cx,290,3,90);X.fillStyle='#fc9';X.fillRect(722-cx,330,16,16);X.fillStyle='#a3c';X.fillRect(718-cx,346,24,34)}
for(const h of G.hz){const x=h.x-cx;if(hzSpr(h,x))continue;if(h.saw){X.save();X.translate(x+14,h.y+14);X.rotate(T/4);X.fillStyle='#bbb';X.beginPath();for(let i=0;i<16;i++){const r=i%2?9:14,a=i*Math.PI/8;X.lineTo(Math.cos(a)*r,Math.sin(a)*r)}X.fill();X.fillStyle='#e33';X.fillRect(-3,-3,6,6);X.restore()}else if(h.k=='L'){const p=(T+h.ph)%190;X.fillStyle='#555';X.fillRect(x-8,0,16,10);if(p>=60&&p<110){X.fillStyle='#f33';X.fillRect(x-5,10,10,370);X.fillStyle='#fff';X.fillRect(x-1,10,2,370)}else if(p<60&&p%10<5){X.fillStyle='rgba(255,60,60,.6)';X.fillRect(x-1,10,2,370)}}else if(h.k=='J'){const p=(T+h.ph)%170;X.fillStyle='#444';X.fillRect(x-10,372,20,8);if(p<50&&p%10<5){X.fillStyle='rgba(255,255,255,.5)';X.fillRect(x-4,350,8,22)}if(p>=50&&p<95){X.fillStyle='#f80';X.fillRect(x-10,272,20,100);X.fillStyle='#fe4';X.fillRect(x-5,300,10,72)}}else if(h.k=='T'){X.fillStyle='#432';X.fillRect(x,378,30,2);if(h.o>0&&h.o<112){X.fillStyle=SPC[W];for(let i=0;i<3;i++){X.beginPath();X.moveTo(x+i*10,380);X.lineTo(x+i*10+5,364);X.lineTo(x+i*10+10,380);X.fill()}}}else if(h.k=='E'){const p=(T+h.ph)%120;X.fillStyle='#246';X.fillRect(x,372,h.w,8);if((p>=40&&p<95)||(p<40&&T%6<2)){const hh=p>=40?12:5;X.fillStyle=T%4<2?'#8ef':'#fff';for(let i=0;i<h.w;i+=10)X.fillRect(x+i,372-hh*(i%20?1:.5),3,hh+2)}}else if(h.k=='R'){X.fillStyle='#fd2';X.fillRect(x,372,h.w,8);X.fillStyle='#e82';X.fillRect(x+4,368,h.w-8,4)}else{X.fillStyle=SPC[W];for(let i=0;i<h.w/10|0;i++){X.beginPath();X.moveTo(x+i*10,h.y+h.h);X.lineTo(x+i*10+5,h.y);X.lineTo(x+i*10+10,h.y+h.h);X.fill()}}}
for(const e of G.en){const s=e.boss?2:1,x=e.x-cx;if(enSpr(e,x)){if(e.boss)bossBar(e,x);continue}if(e.fly){X.fillStyle='#fff';const f=Math.sin(T/3)*6;X.fillRect(x-8,e.y+4+f,8,4);X.fillRect(x+e.w,e.y+4-f,8,4);if(e.bm){X.fillStyle='#222';X.fillRect(x+8,e.y+e.h,10,6)}}if(e.kd=='s'){X.fillStyle='#ddd';for(let i=0;i<3;i++){X.beginPath();X.moveTo(x+i*9,e.y);X.lineTo(x+i*9+4,e.y-9);X.lineTo(x+i*9+9,e.y);X.fill()}}
X.fillStyle=e.kd=='g'?(e.fz?'rgba(255,255,255,.4)':'#fff'):e.kd=='c'?'#c62':e.kd=='t'?'#777':e.kd=='h'?'#fd2':e.kd=='s'?'#a22':EC[W];X.fillRect(x,e.y+8*s,e.w,e.h-8*s);X.fillRect(x+4*s,e.y,e.w-8*s,10*s);
X.fillStyle='#fff';X.fillRect(x+6*s,e.y+4*s,5*s,5*s);X.fillRect(x+e.w-11*s,e.y+4*s,5*s,5*s);X.fillStyle='#000';X.fillRect(x+8*s,e.y+6*s,2*s,3*s);X.fillRect(x+e.w-9*s,e.y+6*s,2*s,3*s);
if(e.boss){X.fillStyle='#fd0';X.fillRect(x+10,e.y-8,40,8);if(G.W==5&&S.sh.length<4){X.strokeStyle='#8cf';X.strokeRect(x-4,e.y-4,e.w+8,e.h+8)}
X.fillStyle='#400';X.fillRect(250,36,300,10);X.fillStyle='#e33';X.fillRect(250,36,300*e.hp/e.mh,10)}}
for(const b of G.b){const bm=A['bullet_'+S.w];if(bm){X.save();X.translate(b.x-cx,b.y);if(b.vx<0)X.scale(-1,1);X.drawImage(bm,-bm.width/2,-bm.height/2);X.restore();continue}X.fillStyle=b.col;const s=b.big?10:6;X.fillRect(b.x-cx-s/2,b.y-s/2,s,s)}
X.fillStyle='#f6f';for(const q of G.eb)X.fillRect(q.x-cx-6,q.y-6,12,12);
for(const f of G.fl){const x=f.x-cx,fm=A[f.bomb?'bomb':'fall_'+G.W];if(f.st&&A.explosion){const z=f.r*2*(1.1-f.t/20);X.globalAlpha=Math.max(0,f.t/18);X.drawImage(A.explosion,x-z/2,f.y-z/2,z,z);X.globalAlpha=1}else if(!f.st&&f.dl<=0&&fm){X.drawImage(fm,x-fm.width/2,f.y-fm.height/2)}else if(f.st){X.globalAlpha=Math.max(0,f.t/18);X.fillStyle='#fa3';X.beginPath();X.arc(x,f.y,f.r*(1.1-f.t/20),0,7);X.fill();X.globalAlpha=1}else if(f.dl>0){X.fillStyle='rgba(255,40,40,.7)';X.fillRect(x-1,0,2,380);X.font='bold 14px monospace';X.fillText('!',x-3,16)}else{X.fillStyle=f.bomb?'#222':FC[W];X.beginPath();X.arc(x,f.y,8,0,7);X.fill();if(f.bomb){X.fillStyle='#f33';X.fillRect(x-1,f.y-12,2,5)}}}
drawP(cx);X.font='bold 12px monospace';for(const p of G.pop){X.fillStyle=p.c;X.fillText(p.s,p.x-cx,p.y)}
for(let i=0;i<P.mh;i++){const hm=A[i<P.hp?'heart_full':'heart_empty'];if(hm)X.drawImage(hm,10+i*20,8,16,16);else{X.fillStyle=i<P.hp?'#f33':'#533';X.fillRect(10+i*18,10,14,12)}}
X.fillStyle='#fff';X.font='bold 14px monospace';X.fillText(`LV${S.lv}  ${G.W}-${G.t}  ${WPN[S.w].n}`,10,42);
X.fillStyle='#234';X.fillRect(10,48,150,6);X.fillStyle='#4cf';X.fillRect(10,48,150*S.xp/(S.lv*25),6);
X.fillStyle='rgba(0,0,0,.6)';X.fillRect(578,6,216,98);X.strokeStyle='#fc3';X.lineWidth=2;X.strokeRect(578,6,216,98);X.font='bold 14px monospace';
const row=(lab,pre,have,y,col)=>{X.fillStyle='#fc3';X.fillText(lab,586,y+19);for(let i=0;i<4;i++){const im=A[pre+i],x=662+i*32,got=have.includes(i);X.globalAlpha=got?1:.3;if(im)X.drawImage(im,x,y,28,28);else{X.fillStyle=got?col[i]:'#555';X.fillRect(x+2,y+2,24,24)}X.globalAlpha=1}};
row('KEYS','key_',S.keys,10,KC);row('SHARDS','shard_',S.sh,42,['#fe4','#fe4','#fe4','#fe4']);
X.fillStyle='#ff6b6b';X.font='bold 20px monospace';X.fillText('DEATHS: '+(S.dt|0),586,94);X.font='bold 14px monospace';
if(S.pts){X.fillStyle='#fe4';X.fillText(`${S.pts} stat pts [C]`,10,100)}
if(P.rev>0){X.fillStyle='#f4f';X.textAlign='center';X.fillText('CONTROLS FLIPPED! '+((P.rev/60|0)+1),400,120);X.textAlign='left'}
if(ban.t>0){X.fillStyle='#fff';X.textAlign='center';X.font='bold 18px monospace';X.fillText(ban.s,400,90);X.textAlign='left'}}
let last=0,acc=0;function loop(t){acc+=Math.min(50,t-last);last=t;while(acc>16.7){acc-=16.7;if(G&&!ovOn)upd();T++}if(G)draw();requestAnimationFrame(loop)}
loadAll().then(title);requestAnimationFrame(loop);