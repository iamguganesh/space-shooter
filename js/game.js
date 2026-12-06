(()=>{'use strict';
const $=id=>document.getElementById(id),R=Math.random,rnd=(a,b)=>a+Math.floor(R()*(b-a+1)),nf=v=>Math.round(v).toLocaleString(),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const touch=matchMedia('(pointer:coarse)').matches;
const mk=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e};
/* ================= text (EN + ES + PT + FR) ================= */
const TX={
en:{play:'PLAY',again:'PLAY AGAIN',home:'Home',workshop:'Workshop',ships:'Ships',goals:'Goals',daily:'Daily challenge',streak:'day streak',done:'Done today',lvl:'Level',sector:'Sector',score:'Score',best:'Best',time:'Time',kills:'Kills',cores:'Cores',buy:'Upgrade',equip:'Equip',equipped:'Equipped',max:'MAX',pick:'Choose a power',reroll:'Reroll',paused:'Paused',resume:'Resume',dbl:'🎬 Double cores',newbest:'NEW BEST!',locked:'Locked',mode:'Run mode',hint_t:'Drag the joystick to move. Your ship fires by itself.',hint_d:'Move with WASD or arrow keys. Your ship fires by itself.',gem:'Collect 💠 to level up!',bossin:'BOSS INCOMING!',cleared:'SECTOR CLEARED!',next:'Next unlock',more:'Play {n} more runs',sound:'Sound',earned:'Cores earned',reward:'Reward',
m_none:'Standard',m_glass:'Glass Cannon',m_swarm:'Swarm',m_storm:'Bullet Storm',m_blitz:'Blitz',m_giants:'Giants',
p_multi:'Multi Shot',p_rate:'Overclock',p_dmg:'Heavy Core',p_pierce:'Piercing',p_missile:'Homing Missiles',p_blades:'Orbit Blades',p_tesla:'Chain Lightning',p_pulse:'Shield Pulse',p_magnet:'Magnet',p_plating:'Plating',p_thrust:'Thrusters',p_crit:'Critical Hits',p_blast:'Blast Rounds',p_aura:'Frost Aura',p_greed:'Greed',p_regen:'Regen',
u_hull:'Hull',u_power:'Damage',u_rate:'Fire rate',u_mag:'Gem magnet',u_xp:'XP gain',u_core:'Core gain',u_start:'Starting powers',u_revive:'Second chance',
g_lvl:'Reach level {n} in a run',g_sec:'Reach sector {n}',g_time:'Survive {n} seconds',g_kills:'Destroy {n} in one run',g_boss:'Defeat {n} bosses',g_runs:'Play {n} runs',g_buy:'Buy {n} upgrades'},
es:{play:'JUGAR',again:'JUGAR OTRA VEZ',home:'Inicio',workshop:'Taller',ships:'Naves',goals:'Metas',daily:'Reto diario',streak:'días seguidos',done:'Completado hoy',lvl:'Nivel',sector:'Sector',score:'Puntos',best:'Mejor',time:'Tiempo',kills:'Bajas',cores:'Núcleos',buy:'Mejorar',equip:'Equipar',equipped:'Equipada',pick:'Elige un poder',reroll:'Otra vez',paused:'Pausa',resume:'Seguir',dbl:'🎬 Núcleos x2',newbest:'¡NUEVO RÉCORD!',locked:'Bloqueado',mode:'Modo',hint_t:'Arrastra el joystick para moverte. Tu nave dispara sola.',hint_d:'Muévete con WASD o las flechas. Tu nave dispara sola.',gem:'¡Recoge 💠 para subir de nivel!',bossin:'¡LLEGA UN JEFE!',cleared:'¡SECTOR SUPERADO!',next:'Próximo desbloqueo',more:'Juega {n} partidas más',sound:'Sonido',earned:'Núcleos ganados',
m_none:'Estándar',m_glass:'Cañón de cristal',m_swarm:'Enjambre',m_storm:'Tormenta de balas',m_blitz:'Relámpago',m_giants:'Gigantes',
p_multi:'Disparo múltiple',p_rate:'Sobrecarga',p_dmg:'Núcleo pesado',p_pierce:'Perforante',p_missile:'Misiles',p_blades:'Cuchillas',p_tesla:'Rayo en cadena',p_pulse:'Pulso de escudo',p_magnet:'Imán',p_plating:'Blindaje',p_thrust:'Propulsores',p_crit:'Críticos',p_blast:'Explosivas',p_aura:'Aura de hielo',p_greed:'Codicia',p_regen:'Regeneración',
u_hull:'Casco',u_power:'Daño',u_rate:'Cadencia',u_mag:'Imán de gemas',u_xp:'Experiencia',u_core:'Núcleos',u_start:'Poderes iniciales',u_revive:'Segunda oportunidad',
g_lvl:'Llega al nivel {n}',g_sec:'Llega al sector {n}',g_time:'Sobrevive {n} segundos',g_kills:'Destruye {n} en una partida',g_boss:'Vence a {n} jefes',g_runs:'Juega {n} partidas',g_buy:'Compra {n} mejoras'},
pt:{play:'JOGAR',again:'JOGAR DE NOVO',home:'Início',workshop:'Oficina',ships:'Naves',goals:'Metas',daily:'Desafio diário',streak:'dias seguidos',done:'Feito hoje',lvl:'Nível',sector:'Setor',score:'Pontos',best:'Melhor',time:'Tempo',kills:'Abates',cores:'Núcleos',buy:'Melhorar',equip:'Equipar',equipped:'Equipada',pick:'Escolha um poder',reroll:'Trocar',paused:'Pausado',resume:'Continuar',dbl:'🎬 Núcleos x2',newbest:'NOVO RECORDE!',locked:'Bloqueado',mode:'Modo',hint_t:'Arraste o joystick para mover. Sua nave atira sozinha.',hint_d:'Mova com WASD ou setas. Sua nave atira sozinha.',gem:'Colete 💠 para subir de nível!',bossin:'CHEFE A CAMINHO!',cleared:'SETOR CONCLUÍDO!',next:'Próximo desbloqueio',more:'Jogue mais {n} partidas',sound:'Som',earned:'Núcleos ganhos',
m_none:'Padrão',m_glass:'Canhão de vidro',m_swarm:'Enxame',m_storm:'Tempestade de balas',m_blitz:'Relâmpago',m_giants:'Gigantes',
p_multi:'Tiro múltiplo',p_rate:'Sobrecarga',p_dmg:'Núcleo pesado',p_pierce:'Perfurante',p_missile:'Mísseis',p_blades:'Lâminas',p_tesla:'Raio em cadeia',p_pulse:'Pulso de escudo',p_magnet:'Ímã',p_plating:'Blindagem',p_thrust:'Propulsores',p_crit:'Críticos',p_blast:'Explosivos',p_aura:'Aura de gelo',p_greed:'Ganância',p_regen:'Regeneração',
u_hull:'Casco',u_power:'Dano',u_rate:'Cadência',u_mag:'Ímã de gemas',u_xp:'Experiência',u_core:'Núcleos',u_start:'Poderes iniciais',u_revive:'Segunda chance',
g_lvl:'Chegue ao nível {n}',g_sec:'Chegue ao setor {n}',g_time:'Sobreviva {n} segundos',g_kills:'Destrua {n} numa partida',g_boss:'Derrote {n} chefes',g_runs:'Jogue {n} partidas',g_buy:'Compre {n} melhorias'},
fr:{play:'JOUER',again:'REJOUER',home:'Accueil',workshop:'Atelier',ships:'Vaisseaux',goals:'Objectifs',daily:'Défi du jour',streak:'jours de suite',done:'Fait aujourd\'hui',lvl:'Niveau',sector:'Secteur',score:'Score',best:'Record',time:'Temps',kills:'Éliminations',cores:'Noyaux',buy:'Améliorer',equip:'Équiper',equipped:'Équipé',pick:'Choisis un pouvoir',reroll:'Relancer',paused:'Pause',resume:'Reprendre',dbl:'🎬 Noyaux x2',newbest:'NOUVEAU RECORD !',locked:'Verrouillé',mode:'Mode',hint_t:'Glisse le joystick pour bouger. Ton vaisseau tire tout seul.',hint_d:'Bouge avec WASD ou les flèches. Ton vaisseau tire tout seul.',gem:'Ramasse les 💠 pour monter de niveau !',bossin:'UN BOSS ARRIVE !',cleared:'SECTEUR TERMINÉ !',next:'Prochain déblocage',more:'Joue encore {n} parties',sound:'Son',earned:'Noyaux gagnés',
m_none:'Standard',m_glass:'Canon de verre',m_swarm:'Essaim',m_storm:'Pluie de balles',m_blitz:'Blitz',m_giants:'Géants',
p_multi:'Tir multiple',p_rate:'Surcharge',p_dmg:'Noyau lourd',p_pierce:'Perforant',p_missile:'Missiles',p_blades:'Lames',p_tesla:'Éclair en chaîne',p_pulse:'Pulsation',p_magnet:'Aimant',p_plating:'Blindage',p_thrust:'Propulseurs',p_crit:'Critiques',p_blast:'Explosifs',p_aura:'Aura de glace',p_greed:'Avidité',p_regen:'Régénération',
u_hull:'Coque',u_power:'Dégâts',u_rate:'Cadence',u_mag:'Aimant à gemmes',u_xp:'Expérience',u_core:'Noyaux',u_start:'Pouvoirs de départ',u_revive:'Seconde chance',
g_lvl:'Atteins le niveau {n}',g_sec:'Atteins le secteur {n}',g_time:'Survis {n} secondes',g_kills:'Détruis {n} en une partie',g_boss:'Bats {n} boss',g_runs:'Joue {n} parties',g_buy:'Achète {n} améliorations'}};
let lang='en';
const t=(k,n)=>{let s=(TX[lang]&&TX[lang][k])||TX.en[k]||k;return n==null?s:s.replace('{n}',nf(n))};
/* ================= save ================= */
const KEY='aethersurge_save_v1';
const D=()=>({cores:0,best:0,bestT:0,bestSec:1,runs:0,kills:0,bosses:0,buys:0,ships:['striker'],ship:'striker',up:{},goals:{},mut:'none',streak:0,lastDay:'',doneDay:'',lang:'',mute:0,tut:0});
let S=D();
const save=()=>{try{P.store.set(KEY,JSON.stringify(S))}catch(e){}};
/* ================= audio (all synthesized) ================= */
const AU={c:null,m:null,nb:null,on:true,ad:false};
function gainSet(){if(AU.m)AU.m.gain.value=AU.on&&!AU.ad?1:0}
function aInit(){if(AU.c){if(AU.c.state=='suspended')AU.c.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=AU.c=new C();AU.m=c.createGain();AU.m.connect(c.destination);gainSet();
const b=c.createBuffer(1,c.sampleRate*.5,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;AU.nb=b}
function tone(f1,f2,d,type,v,dl){if(!AU.c)return;const c=AU.c,t0=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f1,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g);g.connect(AU.m);o.start(t0);o.stop(t0+d+.02)}
function noise(d,f,v){if(!AU.c)return;const c=AU.c,t0=c.currentTime,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;fl.type='lowpass';fl.frequency.setValueAtTime(f,t0);fl.frequency.exponentialRampToValueAtTime(100,t0+d);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);s.connect(fl);fl.connect(g);g.connect(AU.m);s.start(t0);s.stop(t0+d)}
let lastShot=0,lastHit=0;
const SFX={shot:()=>{const n=performance.now();if(n-lastShot>70){lastShot=n;tone(900,320,.05,'square',.012)}},hit:()=>{const n=performance.now();if(n-lastHit>45){lastHit=n;tone(560,420,.04,'triangle',.035)}},
boom:()=>{noise(.28,2400,.14);tone(170,40,.22,'sine',.12)},gem:a=>tone(700+a*40,1000+a*40,.07,'triangle',.03),lvl:()=>[0,4,7,12].forEach((s,k)=>tone(440*Math.pow(2,s/12),0,.16,'square',.04,k*.07)),
hurt:()=>{noise(.35,1500,.2);tone(300,50,.3,'sawtooth',.1)},warn:()=>{tone(640,0,.12,'square',.04);tone(640,0,.12,'square',.04,.2)},zap:()=>tone(1200,200,.1,'sawtooth',.02),
ui:()=>tone(520,780,.06,'triangle',.05),win:()=>[0,4,7,12,16].forEach((s,k)=>tone(392*Math.pow(2,s/12),0,.2,'triangle',.06,k*.08)),over:()=>[392,330,262,196].forEach((f,k)=>tone(f,0,.25,'triangle',.09,k*.18))};
const sfx=(n,a)=>{if(AU.c&&AU.on)SFX[n](a)};
/* light generative music */
let mi=null,mstep=0,mroot=110;
const MSC=[0,3,5,7,10,7,5,3];
function music(on){clearInterval(mi);mi=null;if(on&&AU.c)mi=setInterval(()=>{if(!AU.on||AU.ad||document.hidden)return;const s=mstep++;if(s%2==0)tone(mroot*2*Math.pow(2,MSC[(s>>1)%8]/12),0,.22,'triangle',.014);if(s%8==0)tone(mroot,0,.8,'sine',.03);if(s%16==12)tone(mroot*1.5,0,.5,'sine',.02)},230)}
/* ================= 3D scene ================= */
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:!touch,alpha:true});renderer.setClearColor(0x000000,0);
let PR=Math.min(devicePixelRatio||1,touch?1.5:2);renderer.setPixelRatio(PR);
const scene=new THREE.Scene(),BG=new THREE.Color(0x061a33),BGT=new THREE.Color(0x061a33);scene.background=BG;scene.fog=new THREE.Fog(0x061a33,45,125);
const cam=new THREE.PerspectiveCamera(70,1,.1,200),pcam=new THREE.PerspectiveCamera(45,1,.1,100);pcam.position.set(0,1.9,8.6);pcam.lookAt(0,.1,.3);
scene.add(new THREE.HemisphereLight(0xffffff,0x5566aa,1.15));const sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(3,6,8);scene.add(sun);
let BX=6,BY=3.5;
function resize(){const w=innerWidth,h=innerHeight,a=w/h;renderer.setSize(w,h,false);cam.aspect=a;cam.position.set(0,2.5,a<1?13:9);cam.lookAt(0,.5,-25);cam.updateProjectionMatrix();const hh=Math.tan(35*Math.PI/180)*cam.position.z*.8;BX=Math.max(2.2,Math.min(hh*a,7));BY=Math.min(hh,3.5)}
addEventListener('resize',resize);resize();
const mc={};
const lam=(c,e)=>mc['l'+c+'_'+(e||0)]||(mc['l'+c+'_'+(e||0)]=new THREE.MeshLambertMaterial({color:c,flatShading:true,emissive:new THREE.Color(e?c:0),emissiveIntensity:e||0}));
const bas=c=>mc['b'+c]||(mc['b'+c]=new THREE.MeshBasicMaterial({color:c}));
const tb=(c,o)=>mc['t'+c+'_'+o]||(mc['t'+c+'_'+o]=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o}));
const G={oct:new THREE.OctahedronGeometry(1,0),tet:new THREE.TetrahedronGeometry(1,0),dod:new THREE.DodecahedronGeometry(1,0),ico:new THREE.IcosahedronGeometry(1,0),box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(1,10,8),cone:new THREE.ConeGeometry(1,2,8),tri:new THREE.ConeGeometry(1,2,3),ring:new THREE.TorusGeometry(1,.06,6,22)};
const mesh=(g,m,sx,sy,sz,x,y,z)=>{const o=new THREE.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x||0,y||0,z||0);return o};
{const N=320,sa=new Float32Array(N*3);for(let i=0;i<N;i++){sa[i*3]=(R()-.5)*90;sa[i*3+1]=(R()-.5)*50;sa[i*3+2]=-150+R()*160}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sa,3));var STARS={sa,sg,N};const pts=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.33}));pts.frustumCulled=false;scene.add(pts)}
/* ================= player ship (4 designs) ================= */
const ship=new THREE.Group(),hull=new THREE.Group();ship.add(hull);scene.add(ship);
const SH=[
{id:'striker',n:'Striker',hp:3,spd:1,rate:1,dmg:1,cost:0,b:0x2fd6c8,w:0xeafcff,a:0xff9a3d,g:0x4dffee,sp:1.9,en:1,tag:'⚖️'},
{id:'vanguard',n:'Vanguard',hp:4,spd:.9,rate:1,dmg:1.1,cost:250,b:0xff8a3d,w:0x3a2f55,a:0xffe45c,g:0xffb21e,sp:2.4,en:2,tag:'🛡️'},
{id:'phantom',n:'Phantom',hp:2,spd:1.2,rate:1.2,dmg:1,cost:600,b:0x7a4dff,w:0x1c1233,a:0xff5ea8,g:0xb07cff,sp:1.5,en:1,tag:'⚡'},
{id:'colossus',n:'Colossus',hp:5,spd:.8,rate:.9,dmg:1.25,cost:1400,b:0x4dd86a,w:0xd9b24a,a:0xffffff,g:0x7cff6b,sp:2.8,en:3,tag:'💥'}];
let ENG=[],tt=0;
function buildShip(k){while(hull.children.length)hull.remove(hull.children[0]);ENG=[];
const bm=lam(k.b),wm=lam(k.w),am=lam(k.a),gl=bas(k.g);
const Q=(g,m,sx,sy,sz,x,y,z,rz)=>{const o=mesh(g,m,sx,sy,sz,x,y,z);if(rz)o.rotation.z=rz;hull.add(o);return o};
Q(G.oct,bm,.55,.34,1.5,0,0,.2);Q(G.cone,am,.15,.7,.15,0,0,-1.6).rotation.x=-Math.PI/2;
Q(G.tri,wm,k.sp,1,.1,0,-.04,.75).rotation.x=-Math.PI/2;
[-1,1].forEach(s=>{Q(G.box,am,.08,.45,.6,s*k.sp*.8,.14,1.2,-s*.25);Q(G.sph,gl,.08,.08,.08,s*k.sp*.86,.02,1.66)});
Q(G.sph,gl,.2,.16,.42,0,.27,0);
({1:[0],2:[-.42,.42],3:[-.62,0,.62]})[k.en].forEach(x=>{Q(G.sph,lam(0x555a6e),.2,.2,.5,x,-.02,1.35);ENG.push(Q(G.sph,gl,.15,.15,.09,x,-.02,1.85))})}
const shipDef=()=>SH.find(x=>x.id==S.ship)||SH[0];
/* ================= data: modes, themes, powers, upgrades ================= */
const MU={none:{core:1,i:'⭐'},glass:{core:1.6,dmg:2,hp1:1,lock:3,i:'💎'},swarm:{core:1.3,sp:2,ehp:.5,lock:5,i:'🐝'},storm:{core:1.4,shoot:2,lock:8,i:'⚡'},blitz:{core:1.4,speed:1.25,lock:12,i:'⏩'},giants:{core:1.25,ehp:2,size:1.35,speed:.7,lock:16,i:'🪨'}};
const MK=Object.keys(MU);
const TH=[{n:'Azure Drift',bg:0x061a33,e:[0x4dd8ff,0x7cf9ff,0x2f9bff]},{n:'Crimson Rift',bg:0x2a0a14,e:[0xff5a6a,0xff9a5a,0xffd86a]},{n:'Verdant Veil',bg:0x06261a,e:[0x6aff9a,0xc8ff6a,0x4dd8c0]},{n:'Violet Void',bg:0x1a0a33,e:[0xb07cff,0xff7ac8,0x7a7aff]},{n:'Golden Core',bg:0x2a2006,e:[0xffd84a,0xff9a2a,0xffffff]}];
const PK=[
{id:'multi',i:'🔫',mx:4,d:l=>'+1 🔫'},{id:'rate',i:'⚡',mx:5,d:l=>'+18% ⚡'},{id:'dmg',i:'💥',mx:5,d:l=>'+25% 💥'},{id:'pierce',i:'➰',mx:3,d:l=>'+1 ➰'},
{id:'missile',i:'🚀',mx:3,d:l=>'🚀 '+[2.6,2,1.5][l]+'s'},{id:'blades',i:'🌀',mx:3,d:l=>'🌀 ×'+(l+2)},{id:'tesla',i:'🌩️',mx:3,d:l=>'🌩️ ×'+(l+1)},{id:'pulse',i:'🔔',mx:3,d:l=>'🔔 '+[9,7,5][l]+'s'},
{id:'magnet',i:'🧲',mx:3,d:l=>'+60% 🧲'},{id:'plating',i:'🛡️',mx:3,d:l=>'+1 ❤️'},{id:'thrust',i:'💨',mx:3,d:l=>'+15% 💨'},{id:'crit',i:'🎯',mx:3,d:l=>'+12% 🎯'},
{id:'blast',i:'🔥',mx:3,d:l=>'🔥 r'+(2+(l+1)*.6).toFixed(1)},{id:'aura',i:'❄️',mx:3,d:l=>'-15% ❄️'},{id:'greed',i:'💰',mx:3,d:l=>'+30% 🔷'},{id:'regen',i:'💚',mx:3,d:l=>'💚 '+[40,30,20][l]+'s'}];
const UP=[
{id:'hull',i:'❤️',mx:4,b:80,f:1.6,d:l=>'+1 ❤️'},{id:'power',i:'💥',mx:8,b:50,f:1.5,d:l=>'+8% 💥'},{id:'rate',i:'⚡',mx:8,b:50,f:1.5,d:l=>'+5% ⚡'},{id:'mag',i:'🧲',mx:5,b:40,f:1.5,d:l=>'+10% 🧲'},
{id:'xp',i:'📈',mx:6,b:60,f:1.55,d:l=>'+8% 📈'},{id:'core',i:'🔷',mx:8,b:70,f:1.55,d:l=>'+10% 🔷'},{id:'start',i:'🎁',mx:3,b:150,f:2.4,d:l=>'🎁 ×'+(l+1)},{id:'revive',i:'✨',mx:1,b:500,f:1,d:l=>'✨ ×1'}];
const upCost=(u,l)=>Math.round(u.b*Math.pow(u.f,l));
const today=()=>new Date().toISOString().slice(0,10);
const hsh=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
const dailyMut=()=>MK[hsh(today())%MK.length],dailyPerk=()=>PK[hsh(today()+'p')%PK.length];
/* goals (language-neutral series) */
const GL=[];
[['lvl','📈',[8,15,25],[30,60,120]],['sec','🌌',[2,4,7],[40,100,250]],['time','⏱️',[90,180,300],[30,60,120]],['kills','💥',[150,400,900],[30,60,120]],['boss','👾',[1,5,20],[50,120,300]],['runs','🎮',[5,25,100],[30,80,200]],['buy','🔧',[3,10,25],[40,100,250]]]
.forEach(([k,i,vs,rw])=>vs.forEach((v,j)=>GL.push({id:k+v,k,i,v,rw:rw[j]})));
const gProg=(g)=>({lvl:r?r.lvl:0,sec:r?r.sec:0,time:r?Math.floor(r.t):0,kills:r?r.kills:0,boss:S.bosses,runs:S.runs,buy:S.buys}[g.k]||0);
/* ================= run state ================= */
let r=null,pk={},st={},paused=true,playing=false,over=false,shake=0,lb=null,news=[];
const en=[],bl=[],bp=[],pool={shard:[],swarm:[],split:[],sent:[],boss:[]},gm=[],gp=[],ob=[],obp=[],ms=[],msp=[],bm=[],bmp=[],pu=[],pup={h:[],b:[]},pa=[];
const ET={shard:{hp:1,r:1,xp:1},swarm:{hp:1,r:.55,xp:1},split:{hp:4,r:1.4,xp:3},sent:{hp:5,r:1.25,xp:5},boss:{hp:0,r:4.2,xp:0}};
const perkTotal=()=>Object.values(pk).reduce((a,b)=>a+b,0);
function recalc(){const sh=shipDef(),u=S.up,m=MU[r.mut];
st.n=1+(pk.multi||0);st.rate=sh.rate*(1+.05*(u.rate||0))*(1+.18*(pk.rate||0));
st.dmg=sh.dmg*(1+.08*(u.power||0))*(1+.25*(pk.dmg||0))*(m.dmg||1);st.pierce=pk.pierce||0;st.crit=.12*(pk.crit||0);
st.mag=3.6*(1+.1*(u.mag||0))*(1+.6*(pk.magnet||0));st.spd=15*sh.spd*(1+.15*(pk.thrust||0));st.core=(1+.1*(u.core||0)+.3*(pk.greed||0))*m.core;st.xp=1+.08*(u.xp||0);
const mx=m.hp1?1:sh.hp+(u.hull||0)+(pk.plating||0);if(mx>r.max&&r.max)r.hp+=mx-r.max;r.max=mx}
/* ================= effects pools ================= */
for(let i=0;i<70;i++){const m=mesh(G.oct,bas(0xffffff),.12,.12,.12);m.visible=false;scene.add(m);pa.push({m,v:new THREE.Vector3(),l:0})}
let pi=0;const burst=(p,n,c)=>{for(let i=0;i<n;i++){const q=pa[pi++%70];q.m.visible=true;q.m.material=bas(c||0xffffff);q.m.position.copy(p);q.v.set((R()-.5)*12,(R()-.5)*12,(R()-.5)*12);q.l=.6}};
const msg=(txt,cls)=>{const e=$('msg');e.textContent=txt;e.className=cls||'';void e.offsetWidth;e.classList.add('pop')};
/* ================= enemies ================= */
function build(ty){const g=new THREE.Group();let body,orb=[],trim=[];
const eye=(x,y,z,s)=>mesh(G.sph,bas(0xff3d3d),s,s*.8,s*.6,x,y,z);
const spk=(n,r,l)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n,m=mesh(G.cone,lam(0xb07cff,.8),.16*l,.45*l,.16*l,Math.cos(a)*r,Math.sin(a)*r,0);m.rotation.z=a-Math.PI/2;g.add(m);trim.push(m)}};
if(ty=='shard'){body=mesh(G.ico,lam(0x2b2140),1,1,1);g.add(eye(-.32,.18,.88,.2),eye(.32,.18,.88,.2));spk(6,1,1)}
else if(ty=='swarm'){body=mesh(G.tet,lam(0x3a1a2a),1,1,1);g.add(eye(0,.1,.75,.22));spk(3,.9,.7)}
else if(ty=='split'){body=mesh(G.dod,lam(0x2b2140),1,1,1);g.add(eye(-.4,.2,.85,.2),eye(.4,.2,.85,.2),eye(0,-.25,.9,.16));spk(8,1.05,1)}
else if(ty=='sent'){body=mesh(G.sph,lam(0x2b2140),.6,.6,.6);g.add(eye(0,0,.55,.2));const rg=mesh(G.ring,bas(0xff3d3d),1.15,1.15,1.15);rg.rotation.x=1.2;g.add(rg);orb=[rg]}
else{body=mesh(G.ico,lam(0x5a2a8a,.35),1,1,1);g.add(mesh(G.sph,bas(0xff3d3d),.34,.34,.34,0,0,.95));const a=mesh(G.ring,bas(0x7cf9ff),1.55,1.55,1.55),b=mesh(G.ring,bas(0xff9a3d),1.85,1.85,1.85);b.rotation.y=1.3;g.add(a,b);orb=[a,b];
for(let i=0;i<6;i++){const an=i*Math.PI/3,sp=mesh(G.cone,lam(0xffd84a,.4),.14,.4,.14,Math.cos(an)*1.05,Math.sin(an)*1.05,0);sp.rotation.z=an-Math.PI/2;g.add(sp)}}
g.add(body);return{m:g,body,type:ty,orb,trim}}
const col=()=>TH[(r.sec-1)%TH.length].e[rnd(0,2)];
function spawn(ty,ox,oy,sp,hpMul){const e=pool[ty].pop()||build(ty),m=MU[r.mut],T=r.t;
const rr=ET[ty].r*(ty=='shard'?.8+R()*.5:1)*(m.size||1);e.r=rr;e.m.scale.setScalar(rr);e.gone=0;e.bt=0;
const base=ty=='boss'?30+T*.55:ET[ty].hp;e.hp=e.mh=Math.max(1,Math.ceil(base*(hpMul||1)*(1+T/80)*(1+(r.sec-1)*.4)*(m.ehp||1)*(1+.03*perkTotal())));
if(ty=='boss'){e.body.material=lam([0x5a2a8a,0x8a2a2a,0x2a5a8a][(r.sec-1)%3],.35);e.col=0xff3d3d}else{e.col=col();if(e.trim)e.trim.forEach(m=>m.material=lam(e.col,.8))}
e.m.position.set(ox!==undefined?ox:(R()*2-1)*(BX+.5),oy!==undefined?oy:-1.8+R()*(BY+1.8),-110);
e.vz=(sp||(30+Math.min(T*.3,45))*(1+(r.sec-1)*.07)*(m.speed||1))*(.85+R()*.35)*(ty=='swarm'?1.25:1);e.sp=(R()-.5)*2;delete e.hv;
if(ty=='sent'||ty=='boss'){const b=ty=='boss';e.hv=b?45:11;e.hz=b?-48:-58;e.x0=b?0:(R()-.5)*BX;e.ph=R()*6;e.am=BX*(b?.7:.6);e.sw=b?.9:1.3;e.fr=b?1.5:Math.max(1,2.2-T*.004)/(m.shoot||1);e.ft=e.fr;e.vz=b?30:28;e.m.position.set(e.x0,b?1.2:.5+R()*2,-110);if(b){e.bi=r.sec-1;e.bp=0;e.t2=4;e.t3=5}}
scene.add(e.m);en.push(e);return e}
function dropE(e){scene.remove(e.m);pool[e.type].push(e);en.splice(en.indexOf(e),1);if(e.type=='boss'){r.bossOn=false;$('bb').style.display='none'}}
/* shots */
function shoot(z,n){const m=MU[r.mut];for(let k=0;k<n;k++){const o=obp.pop()||{m:mesh(G.ico,bas(0xff3d3d),.42,.42,.42)},dx=ship.position.x-z.x+(k-(n-1)/2)*3.2,dy=ship.position.y-z.y,dz=-z.z,d=Math.hypot(dx,dy,dz)||1;o.vx=dx/d*24;o.vy=dy/d*24;o.vz=dz/d*24;o.m.position.copy(z);scene.add(o.m);ob.push(o)}sfx('warn')}
function hurt(){if(r.inv>0)return false;r.hp--;shake=.35;if(navigator.vibrate)navigator.vibrate(60);sfx('hurt');hud();bump($('hp'));r.inv=1.5;r.combo=0;
if(r.hp<=0){if(r.rev>0){r.rev--;r.hp=Math.max(1,Math.ceil(r.max/2));r.inv=2.5;hud();pulse(6);msg('✨ '+t('u_revive'),'');return false}endRun();return true}return false}
function dmgE(e,d){e.hp-=d;sfx('hit');burst(e.m.position,2,e.col);if(e.hp<=0)kill(e)}
let inBlast=false;
function kill(e){const p=e.m.position,ty=e.type;r.kills++;r.combo++;r.comboT=2;const mul=Math.min(4,1+(r.combo/20|0));r.score+=rnd(7,97)*mul*(ty=='boss'?8:1);sfx('boom');burst(p,ty=='boss'?30:9,e.col);
const ng=ty=='boss'?12:Math.min(4,ET[ty].xp);for(let i=0;i<ng;i++)dropGem(p);
if(ty=='split'){for(const o of[-1.2,1.2]){const c=spawn('shard',p.x+o,p.y,e.vz,.5);c.m.position.z=p.z;c.m.scale.setScalar(.6);c.r=.6}}
if(pk.blast&&!inBlast){inBlast=true;const rad=2+pk.blast*.6;for(const o of en.slice())if(o!==e){const q=o.m.position;if((q.x-p.x)**2+(q.y-p.y)**2+(q.z-p.z)**2<(rad+o.r)**2)dmgE(o,st.dmg*.6)}inBlast=false}
if(ty=='boss')bossDown(e);else if(R()<.03)dropBoost(p,R()<.7?'h':'b');
dropE(e)}
/* gems */
function mkGem(){const g=new THREE.Group();g.add(mesh(G.oct,tb(0x7cf9ff,.8),.26,.4,.26),mesh(G.oct,bas(0xffffff),.11,.18,.11),mesh(G.sph,tb(0x7cf9ff,.2),.6,.6,.6));return{m:g}}
function dropGem(p){const g=gp.pop()||mkGem();g.m.position.set(p.x+(R()-.5)*2,p.y+(R()-.5)*1.5,p.z);scene.add(g.m);gm.push(g)}
function updGems(dt,p){const sp=Math.min(1,dt*7);for(let i=gm.length-1;i>=0;i--){const g=gm[i],q=g.m.position,dx=p.x-q.x,dy=p.y-q.y,dz=p.z-q.z,d2=dx*dx+dy*dy+dz*dz;g.m.rotation.y+=dt*4;g.m.scale.setScalar(1+Math.sin(tt*8+i)*.12);
if(d2<st.mag*st.mag||g.pull){g.pull=1;q.x+=dx*sp;q.y+=dy*sp;q.z+=dz*sp}else{q.z+=22*dt;q.x+=dx*dt*.6;q.y+=dy*dt*.6}
let gone=q.z>6;if(!gone&&d2<2.6){gone=true;r.xp+=st.xp;r.gc=(r.gc||0)+1;sfx('gem',Math.min(8,r.gc%9));xpbar();if(r.xp>=r.need)lvUp()}
if(gone){scene.remove(g.m);gp.push(g);gm.splice(i,1)}}}
/* boosts (heart / bomb) = glowing bubbles with an icon */
const PUI={h:'❤️',b:'💣'},PUC={h:0xff5ea8,b:0xffe45c},PUT={};
function puTex(k){if(PUT[k])return PUT[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='46px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(PUI[k],32,36);return PUT[k]=new THREE.CanvasTexture(c)}
function mkPU(k){const g=new THREE.Group(),rg=mesh(G.ring,bas(0xffffff),1.2,1.2,1.2),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:puTex(k),transparent:true,depthTest:false}));sp.scale.set(1.3,1.3,1);g.add(mesh(G.sph,tb(PUC[k],.3),1,1,1),mesh(G.sph,bas(PUC[k]),.45,.45,.45),rg,sp);return{m:g,ring:rg,k}}
function dropBoost(p,k){const u=pup[k].pop()||mkPU(k);u.m.position.copy(p);scene.add(u.m);pu.push(u);burst(p,8,PUC[k])}
function updBoost(dt,p){for(let i=pu.length-1;i>=0;i--){const u=pu[i],q=u.m.position;q.z+=26*dt;u.ring.rotation.z+=dt*2.5;u.m.scale.setScalar(1+Math.sin(tt*6)*.1);let gone=q.z>6;
if(!gone&&Math.abs(q.z-p.z)<1.5&&(q.x-p.x)**2+(q.y-p.y)**2<3){gone=true;sfx('lvl');burst(q,10,PUC[u.k]);if(u.k=='h'){r.hp=Math.min(r.max,r.hp+1);hud();msg('💖 +1 ❤️','')}else{nova()}}
if(gone){scene.remove(u.m);pup[u.k].push(u);pu.splice(i,1)}}}
function nova(){msg('💥 NOVA!','');shake=.5;sfx('boom');ob.splice(0).forEach(o=>{scene.remove(o.m);obp.push(o)});for(const e of en.slice())dmgE(e,e.type=='boss'?e.mh*.15:9999)}
/* ================= powers ================= */
function addB(x,y,vx,c,dmg){let b=bp.pop();if(!b)b={m:mesh(G.box,bas(0x7cf9ff),.13,.13,1.5)};b.m.material=bas(c);b.vx=vx;b.dmg=dmg;b.pr=st.pierce+1;b.last=null;b.m.position.set(x,y,ship.position.z-1.5);scene.add(b.m);bl.push(b)}
function fire(){const n=st.n,sp=.55;for(let i=0;i<n;i++){const k=i-(n-1)/2;addB(ship.position.x+k*sp,ship.position.y,k*(n>2?4:0),0x7cf9ff,st.dmg)}sfx('shot')}
function launch(){const p=ship.position;let t=null,bd=1e9;for(const e of en){const z=e.m.position;if(z.z>-95&&z.z<p.z-2){const d=Math.abs(z.x-p.x)+Math.abs(z.z)*.3;if(d<bd){bd=d;t=e}}}if(!t)return;
const m=msp.pop()||{m:mesh(G.cone,bas(0xff8a3d),.12,.35,.12)};m.m.rotation.x=-Math.PI/2;m.m.position.set(p.x,p.y+.4,p.z-1);m.t=t;m.vx=0;m.vy=0;scene.add(m.m);ms.push(m);sfx('zap')}
function boom(q){burst(q,14,0xff8a3d);shake=Math.max(shake,.15);for(const e of en.slice()){const z=e.m.position;if((z.x-q.x)**2+(z.y-q.y)**2+(z.z-q.z)**2<(e.r+3)**2)dmgE(e,st.dmg*3)}}
function beam(a,b){const o=bmp.pop()||{m:mesh(G.box,bas(0xbfefff),.06,.06,1)},d=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)||1;o.life=.12;o.m.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);o.m.scale.set(.06,.06,d);o.m.lookAt(b.x,b.y,b.z);scene.add(o.m);bm.push(o)}
function zap(n){const p=ship.position,L=en.filter(e=>e.m.position.z>-75&&e.m.position.z<p.z-1).sort((a,b)=>((a.m.position.x-p.x)**2+a.m.position.z**2*.2)-((b.m.position.x-p.x)**2+b.m.position.z**2*.2));let from=p;for(let i=0;i<n&&i<L.length;i++){beam(from,L[i].m.position);from=L[i].m.position;dmgE(L[i],st.dmg*1.5)}if(L.length)sfx('zap')}
let ringM=mesh(G.ring,bas(0x7cf9ff),1,1,1);ringM.visible=false;scene.add(ringM);let ringT=0;
function pulse(lv){const rad=3+lv*1.5,p=ship.position;ringM.position.copy(p);ringT=.35;ringM.userData.r=rad;ringM.visible=true;for(const e of en.slice()){const z=e.m.position;if(e.type!='boss'&&(z.x-p.x)**2+(z.y-p.y)**2+(z.z-p.z)**2<(rad+e.r)**2)dmgE(e,st.dmg*2)}
for(let i=ob.length-1;i>=0;i--){const o=ob[i],z=o.m.position;if((z.x-p.x)**2+(z.y-p.y)**2+(z.z-p.z)**2<rad*rad){burst(z,5,0xff3d3d);scene.remove(o.m);obp.push(o);ob.splice(i,1)}}sfx('boom')}
const bladeG=new THREE.Group();ship.add(bladeG);let nBl=0;
function rebuildBlades(){while(bladeG.children.length)bladeG.remove(bladeG.children[0]);nBl=pk.blades?pk.blades+1:0;for(let i=0;i<nBl;i++){const a=i*Math.PI*2/nBl,b=mesh(G.box,bas(0x7cf9ff),.14,.8,.1,Math.cos(a)*2.1,Math.sin(a)*1.5,0);b.rotation.z=a;bladeG.add(b)}}
function updPowers(dt,p){
if(pk.missile){r.mT-=dt;if(r.mT<=0){r.mT=[2.6,2,1.5][pk.missile-1];launch()}}
if(pk.tesla){r.tT-=dt;if(r.tT<=0){r.tT=1.4;zap(pk.tesla+1)}}
if(pk.pulse){r.pT-=dt;if(r.pT<=0){r.pT=[9,7,5][pk.pulse-1];pulse(pk.pulse)}}
if(pk.regen){r.gT-=dt;if(r.gT<=0){r.gT=[40,30,20][pk.regen-1];if(r.hp<r.max){r.hp++;hud()}}}
if(nBl){bladeG.rotation.z+=dt*3.2;for(let i=0;i<nBl;i++){const a=bladeG.rotation.z+i*Math.PI*2/nBl,bx=p.x+Math.cos(a)*2.1,by=p.y+Math.sin(a)*1.5;
for(const e of en){const z=e.m.position;e.bt-=dt/nBl;if(e.bt<=0&&Math.abs(z.z-p.z)<e.r+1.6&&(z.x-bx)**2+(z.y-by)**2<(e.r+.7)**2){e.bt=.35;dmgE(e,st.dmg*1.6);break}}
for(let j=ob.length-1;j>=0;j--){const o=ob[j],z=o.m.position;if(Math.abs(z.z-p.z)<1.5&&(z.x-bx)**2+(z.y-by)**2<.9){burst(z,4,0xff3d3d);scene.remove(o.m);obp.push(o);ob.splice(j,1)}}}}
for(let i=ms.length-1;i>=0;i--){const m=ms[i],q=m.m.position;if(m.t&&!en.includes(m.t))m.t=null;const tg=m.t;
if(tg){const z=tg.m.position,dx=z.x-q.x,dy=z.y-q.y,dz=z.z-q.z,d=Math.hypot(dx,dy,dz)||1,k=Math.min(1,dt*5);m.vx+=(dx/d*48-m.vx)*k;m.vy+=(dy/d*48-m.vy)*k;q.x+=m.vx*dt;q.y+=m.vy*dt;q.z+=dz/d*48*dt;if(d<tg.r+1.2){boom(q);scene.remove(m.m);msp.push(m);ms.splice(i,1)}}
else{q.z-=40*dt;if(q.z<-120){scene.remove(m.m);msp.push(m);ms.splice(i,1)}}}
for(let i=bm.length-1;i>=0;i--){bm[i].life-=dt;if(bm[i].life<=0){scene.remove(bm[i].m);bmp.push(bm[i]);bm.splice(i,1)}}
if(ringT>0){ringT-=dt;const k=1-ringT/.35,rr=ringM.userData.r*k;ringM.scale.setScalar(Math.max(.1,rr));if(ringT<=0)ringM.visible=false}}
/* ================= bosses ================= */
function bossAI(e,z,d){const f=e.hp/e.mh,ph=f>.66?0:f>.33?1:2,m=MU[r.mut],k=m.shoot||1;
if(ph!=e.bp){e.bp=ph;if(ph>0){msg(ph==1?'😠':'😡 ENRAGED','');shake=.4;sfx('warn')}}
z.y=1.2+Math.sin(r.t*1.3)*.8;e.orb[0].rotation.z+=d*1.5;e.orb[1].rotation.x+=d*1.1;
e.ft-=d;if(e.ft<=0){e.ft=Math.max(.6,(1.5-ph*.35)/k);shoot(z,ph==2?5:3)}
e.t2-=d;if(ph>0&&e.t2<=0){e.t2=(ph==2?3.2:4.5)/k;bossSpecial(e,z)}
e.t3-=d;if(ph==2&&e.t3<=0){e.t3=5;[-2.2,2.2].forEach(o=>{const c=spawn('swarm',z.x+o,z.y,55,.6);c.m.position.z=z.z+3})}}
function bossSpecial(e,z){const b=e.bi%3;sfx('warn');
if(b==0)shoot(z,9);
else if(b==1)for(let i=0;i<5;i++){const c=spawn('shard',ship.position.x+(i-2)*1.8,-1.8+R()*5,75,.4);c.m.position.z=-44}
else{if(lb)scene.remove(lb.m);lb={x:ship.position.x,t:1.6,m:mesh(G.box,tb(0xff3d3d,.28),2.2,9,50,ship.position.x,1.2,-22)};scene.add(lb.m)}}
function updBeam(d,p){if(!lb)return;lb.t-=d;if(lb.t<=.6){lb.m.material=bas(0xff3d3d);if(Math.abs(p.x-lb.x)<1.2)hurt()}if(lb&&lb.t<=0){scene.remove(lb.m);lb=null}}
function hov(e,z,d){if(e.hv>0){if(z.z<e.hz)z.z+=e.vz*d;else{e.hv-=d;z.x=e.x0+Math.sin(r.t*e.sw+e.ph)*e.am;if(e.type=='boss')bossAI(e,z,d);else{e.ft-=d;e.orb[0].rotation.z+=d*3;if(e.ft<=0){e.ft=e.fr;shoot(z,1)}}}}else{z.z-=45*d;if(z.z<-125)e.gone=1}}
function startBoss(){r.bossOn=true;r.boss=spawn('boss',0,0,0,1);$('bb').style.display='block';msg('👾 '+t('bossin'),'');sfx('warn')}
function bossDown(e){r.bossK=(r.bossK||0)+1;r.sec++;r.secT=0;r.bossOn=false;r.score+=rnd(600,1200);r.hp=Math.min(r.max,r.hp+1);hud();sectorTheme();msg('🏆 '+t('cleared'),'');shake=.6;sfx('win');if(!r.lock&&!paused)offer();else r.pend++}
function sectorTheme(){const th=TH[(r.sec-1)%TH.length];BGT.setHex(th.bg);$('sec').textContent=t('sector')+' '+r.sec+' · '+th.n}
/* ================= level up cards ================= */
function offer(){if(paused&&r.lock)return;r.lock=1;paused=true;P.stop();
const av=PK.filter(p=>(pk[p.id]||0)<p.mx).sort(()=>R()-.5).slice(0,3);while(av.length<3)av.push({id:'heal',i:'💚',mx:1,d:()=>'+1 ❤️'});
const row=$('cardRow');row.textContent='';
av.forEach((p,k)=>{const lv=pk[p.id]||0,c=mk('button','card',null,row);c.style.animationDelay=k*.08+'s';mk('div','ci',p.i,c);mk('b',null,p.id=='heal'?'+1 ❤️':t('p_'+p.id),c);const pp=mk('div','pips',null,c);for(let i=0;i<p.mx&&p.id!='heal';i++)mk('i',i<lv?'on':(i==lv?'nx':''),null,pp);mk('div','cd',p.d(lv),c);c.onclick=()=>pickPerk(p.id)});
$('rr').textContent='🔄 '+t('reroll')+' ('+r.rr+')';$('rr').disabled=r.rr<1;$('cards').classList.remove('hide');sfx('lvl')}
function pickPerk(id){if(id=='heal'){r.hp=Math.min(r.max,r.hp+1)}else{pk[id]=(pk[id]||0)+1;recalc();if(id=='plating')r.hp=Math.min(r.max,r.hp+1);if(id=='blades')rebuildBlades()}
sfx('ui');$('cards').classList.add('hide');r.lock=0;perksUI();hud();
if(r.pend>0){r.pend--;r.lock=0;setTimeout(offer,120)}else{paused=false;P.start()}}
function lvUp(){r.xp-=r.need;r.lvl++;r.need=Math.round(5+r.lvl*3.2);if(r.lock||paused){r.pend++;return}offer()}
$('rr').onclick=()=>{if(r.rr>0){r.rr--;r.lock=0;offer()}};
/* ================= input ================= */
const keys={},joy={x:0,y:0},stick=$('stick'),knob=$('knob');let jid=null;
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();keys[e.code]=1;aInit();if(e.code=='KeyP'||e.code=='Escape')pauseGame();if(e.code=='KeyM')toggleSound()},{passive:false});
addEventListener('keyup',e=>keys[e.code]=0);
addEventListener('contextmenu',e=>e.preventDefault());
function jm(e){const q=stick.getBoundingClientRect(),dx0=e.clientX-(q.left+q.width/2),dy0=e.clientY-(q.top+q.height/2),m=q.width/2,d=Math.hypot(dx0,dy0),k=d>m?m/d:1,dx=dx0*k,dy=dy0*k;joy.x=dx/m;joy.y=-dy/m;knob.style.transform='translate('+dx+'px,'+dy+'px)'}
stick.addEventListener('pointerdown',e=>{jid=e.pointerId;stick.setPointerCapture(jid);jm(e);aInit()});stick.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',jend);stick.addEventListener('pointercancel',jend);
function inp(){let x=joy.x,y=joy.y;if(keys.ArrowLeft||keys.KeyA)x--;if(keys.ArrowRight||keys.KeyD)x++;if(keys.ArrowUp||keys.KeyW)y++;if(keys.ArrowDown||keys.KeyS)y--;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return[x,y]}
if(touch)document.body.classList.add('touch');
/* ================= hud ================= */
const bump=e=>{e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp')};
function hud(){$('hp').textContent='♥'.repeat(Math.max(0,r.hp))+'♡'.repeat(Math.max(0,r.max-r.hp))}
function xpbar(){$('xpi').style.transform='scaleX('+cl(r.xp/r.need,0,1)+')';$('lv').textContent=t('lvl')+' '+r.lvl}
function perksUI(){const e=$('perks');e.textContent='';PK.forEach(p=>{if(pk[p.id])mk('span',null,p.i+pk[p.id],e)})}
function cu(el,v){const t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/800),e=1-Math.pow(1-k,3);el.textContent=nf(v*e);if(k<1)requestAnimationFrame(f)})(t0)}
function ntf(x){const e=$('ntf');e.textContent=x;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
/* ================= main update ================= */
let vcol=0;
function update(dt){
if(!playing||paused)return;
const m=MU[r.mut],p=ship.position,[ix,iy]=inp(),k=Math.min(1,dt*8);
r.t+=dt;r.secT+=dt;if(r.inv>0)r.inv-=dt;
p.x=cl(p.x+ix*st.spd*dt,-BX,BX);p.y=cl(p.y+iy*st.spd*dt,-2.2,BY);
ship.rotation.z+=(-ix*.6-ship.rotation.z)*k;ship.rotation.x+=(iy*.25-ship.rotation.x)*k;ship.visible=r.inv<=0||((r.inv*12)|0)%2==0;
r.fire-=dt;if(r.fire<=0){fire();r.fire=.26/st.rate}
updPowers(dt,p);
if(r.daily&&!r.dd&&r.t>=90){r.dd=1;completeDaily()}
/* sector flow, boss, formations, spawns */
if(!r.bossOn&&r.secT>=(r.sec==1?70:80))startBoss();
const T=r.t,SPD=(30+Math.min(T*.3,45))*(1+(r.sec-1)*.07)*(m.speed||1);
if(!r.bossOn){
 if(T>25){r.ufoT-=dt;if(r.ufoT<=0){r.ufoT=Math.max(8,16-r.sec);if(en.filter(x=>x.type=='sent').length<2+(r.sec>2?1:0))spawn('sent')}}
 r.swT-=dt;if(r.swT<=0){r.swT=Math.max(11,24-r.sec*2);const cx=(R()*2-1)*BX*.6,cy=-1+R()*3.5;for(let i=0;i<7;i++){const d=spawn('swarm',cx+(i-3)*1.1,cy,SPD*1.1,.5+.1*r.sec);d.m.position.z=-110-Math.abs(i-3)*2.5}msg('🐝','')}}
r.spT-=dt;if(r.spT<=0){r.spT=Math.max(.14,.75-T*.004-(r.sec-1)*.04)/(m.sp||1)*(r.bossOn?2.2:1);const c=1+(R()<Math.min(.6,T/100)?1:0)+(R()<Math.min(.4,(T-60)/150)?1:0);
 for(let i=0;i<c&&en.length<42;i++)spawn(T>20&&R()<.18?'split':'shard')}
/* enemies */
for(let i=en.length-1;i>=0;i--){const e=en[i],z=e.m.position;
 if(e.hv!==undefined){hov(e,z,dt);if(e.gone){if(e.type=='boss'){r.sec++;r.secT=0;sectorTheme()}dropE(e)}continue}
 let f=1;if(pk.aura){const dx=z.x-p.x,dy=z.y-p.y;if(dx*dx+dy*dy+z.z*z.z<100)f=1-.15*pk.aura}
 z.z+=e.vz*dt*f;if(e.type=='swarm'){z.x+=(p.x-z.x)*.35*dt;e.m.rotation.z+=dt*5}else e.m.rotation.z=Math.sin(r.t*3+e.sp*5)*.35
 if(z.z>6){dropE(e);continue}
 if(r.inv<=0&&Math.abs(z.z-p.z)<e.r+.8&&(p.x-z.x)**2+(p.y-z.y)**2<(e.r+.7)**2){burst(z,16,e.col);dropE(e);if(hurt())return}}
/* player bullets */
for(let i=bl.length-1;i>=0;i--){const b=bl[i],q=b.m.position;q.z-=70*dt;q.x+=b.vx*dt;let gone=q.z<-120;
 if(!gone)for(const e of en){const z=e.m.position;if(e!==b.last&&Math.abs(q.z-z.z)<e.r+1&&(q.x-z.x)**2+(q.y-z.y)**2<(e.r+.2)**2){dmgE(e,b.dmg*(R()<st.crit?2.5:1));if(b.pr>1){b.pr--;b.last=e}else gone=true;break}}
 if(gone){scene.remove(b.m);bp.push(b);bl.splice(i,1)}}
/* enemy shots */
for(let i=ob.length-1;i>=0;i--){const o=ob[i],q=o.m.position;q.x+=o.vx*dt;q.y+=o.vy*dt;q.z+=o.vz*dt;let g=q.z>5||q.z<-130;
 if(!g&&Math.abs(q.z-p.z)<1.2&&(q.x-p.x)**2+(q.y-p.y)**2<.9){g=true;burst(q,8,0xff3d3d);if(hurt())return}
 if(g){scene.remove(o.m);obp.push(o);ob.splice(i,1)}}
updBeam(dt,p);if(over)return;updGems(dt,p);updBoost(dt,p);
/* combo, score, boss bar, camera shake */
if(r.comboT>0){r.comboT-=dt;if(r.comboT<=0)r.combo=0}
const cs=r.combo>=5?t('score')+' ×'+Math.min(4,1+(r.combo/20|0))+' · '+r.combo:'';if(cs!==r.cs){r.cs=cs;$('cmb').textContent=cs}
if(r.score!==r.scs){r.scs=r.score;$('sc').textContent=nf(r.score)}
const ts=r.t|0;if(ts!==r.tsec){r.tsec=ts;$('tm').textContent=Math.floor(ts/60)+':'+String(ts%60).padStart(2,'0')}
if(r.bossOn&&r.boss)$('bbi').style.transform='scaleX('+cl(r.boss.hp/r.boss.mh,0,1)+')';
if(shake>0){shake-=dt;cam.position.x=(R()-.5)*shake*1.2;cam.position.y=2.5+(R()-.5)*shake*1.2;if(shake<=0){cam.position.x=0;cam.position.y=2.5}}}
/* ================= world helpers ================= */
function clearWorld(){en.slice().forEach(e=>{scene.remove(e.m);pool[e.type].push(e)});en.length=0;bl.splice(0).forEach(b=>{scene.remove(b.m);bp.push(b)});gm.splice(0).forEach(g=>{scene.remove(g.m);gp.push(g)});ob.splice(0).forEach(o=>{scene.remove(o.m);obp.push(o)});ms.splice(0).forEach(m=>{scene.remove(m.m);msp.push(m)});bm.splice(0).forEach(o=>{scene.remove(o.m);bmp.push(o)});pu.splice(0).forEach(u=>{scene.remove(u.m);pup[u.k].push(u)});if(lb){scene.remove(lb.m);lb=null}ringM.visible=false;$('bb').style.display='none';pa.forEach(q=>{q.m.visible=false;q.l=0})}
/* ================= run flow ================= */
let lastDaily=false,adWas=false;
function startRun(daily){aInit();clearWorld();lastDaily=!!daily;const mu=daily?dailyMut():(MU[S.mut]&&(MU[S.mut].lock||0)<=S.runs?S.mut:'none');
pk={};r={t:0,score:0,kills:0,xp:0,lvl:1,need:5,sec:1,secT:0,combo:0,comboT:0,mut:mu,daily:!!daily,dd:0,rr:1,rev:S.up.revive?1:0,inv:1,fire:0,spT:.5,bossT:70,boss:null,bossOn:false,ufoT:25,swT:16,mT:2,tT:1.4,pT:6,gT:30,pend:0,lock:0,max:0,hp:0,bossK:0,gc:0};
if(daily)pk[dailyPerk().id]=1;
const pool2=PK.filter(x=>!pk[x.id]).sort(()=>R()-.5);for(let i=0;i<(S.up.start||0)&&i<pool2.length;i++)pk[pool2[i].id]=1;
recalc();r.hp=r.max;
scene.background=BG;pv=null;ship.rotation.set(0,0,0);ship.position.set(0,0,0);ship.visible=true;buildShip(shipDef());rebuildBlades();
BG.setHex(TH[0].bg);BGT.setHex(TH[0].bg);scene.fog.color.copy(BG);sectorTheme();hud();xpbar();perksUI();$('sc').textContent='0';$('cmb').textContent='';$('tm').textContent='0:00';$('msg').textContent='';
['home','res','cards','pau'].forEach(i=>$(i).classList.add('hide'));$('hud').classList.remove('hide');
playing=true;over=false;paused=false;document.body.classList.add('run');P.start();music(true);
if(!S.tut){S.tut=1;save();$('tip').textContent=t(touch?'hint_t':'hint_d')+' '+t('gem');$('tip').classList.remove('hide');setTimeout(()=>$('tip').classList.add('hide'),6500)}}
function completeDaily(){if(S.doneDay===today())return;const y=new Date(Date.now()-864e5).toISOString().slice(0,10);S.streak=S.lastDay===y?(S.streak||0)+1:1;S.lastDay=today();S.doneDay=today();const bonus=100+Math.min(S.streak,7)*25;S.cores+=bonus;r.dbonus=bonus;save();msg('📅 +'+bonus+' 🔷','');sfx('win')}
function endRun(){if(over)return;over=true;playing=false;document.body.classList.remove('run');music(false);P.stop();
const base=Math.floor(r.t/6)+Math.floor(r.kills/5)+(r.sec-1)*30+r.lvl*4,cores=Math.round(base*st.core);
const isBest=r.score>S.best&&r.score>0;if(isBest)S.best=r.score;S.bestT=Math.max(S.bestT,Math.floor(r.t));S.bestSec=Math.max(S.bestSec,r.sec);
S.runs++;S.kills+=r.kills;S.bosses+=r.bossK;S.cores+=cores;news=[];
for(const g of GL)if(!S.goals[g.id]&&gProg(g)>=g.v){S.goals[g.id]=1;S.cores+=g.rw;news.push('🎯 '+t('g_'+g.k,g.v)+' +'+g.rw+' 🔷')}
if(r.dbonus)news.push('📅 +'+r.dbonus+' 🔷');
r.earned=cores;save();sfx('over');if(isBest)P.happy();showResult(isBest)}
function showResult(isBest){const e=$('res');$('hud').classList.add('hide');e.classList.remove('hide');
cu($('rsc'),r.score);$('rbest').textContent=isBest?'🏆 '+t('newbest'):t('best')+' '+nf(S.best);$('rbest').className=isBest?'nb':'';
const st2=$('rstats');st2.textContent='';[['⏱️',Math.floor(r.t/60)+':'+String(Math.floor(r.t)%60).padStart(2,'0')],['🌌',r.sec],['📈',r.lvl],['💥',r.kills]].forEach(([i,v])=>{const c=mk('div','sc',null,st2);mk('span',null,i,c);mk('b',null,v,c)});
const ch=$('rchips');ch.textContent='';mk('div','chip','🔷 +'+nf(r.earned),ch);news.forEach(x=>mk('div','chip n',x,ch));
const nx=nextTarget();$('rnext').textContent='';if(nx){mk('div','nl',t('next')+': '+nx.i+' '+nx.n,$('rnext'));mk('i',null,null,mk('div','bar',null,$('rnext'))).style.width=cl(S.cores/nx.c*100,3,100)+'%';mk('div','pt',nf(Math.min(S.cores,nx.c))+' / '+nf(nx.c)+' 🔷',$('rnext'))}
$('dbl').style.display=P.canReward()&&!r.dbl?'block':'none';$('dbl').disabled=false;$('again').disabled=false;crUpdate()}
function nextTarget(){let best=null;UP.forEach(u=>{const l=S.up[u.id]||0;if(l<u.mx){const c=upCost(u,l);if(!best||c<best.c)best={c,i:u.i,n:t('u_'+u.id)}}});SH.forEach(s=>{if(!S.ships.includes(s.id)&&(!best||s.cost<best.c))best={c:s.cost,i:'🚀',n:s.n}});return best}
function playAgain(){$('again').disabled=true;$('res').classList.add('hide');P.mid(adPause,adResume).then(()=>startRun(lastDaily))}
function adPause(){AU.ad=true;gainSet();adWas=paused;paused=true}
function adResume(){AU.ad=false;gainSet();paused=adWas}
function pauseGame(){if(!playing||paused||over||r.lock)return;paused=true;P.stop();$('pau').classList.remove('hide')}
function resumeGame(){$('pau').classList.add('hide');paused=false;P.start()}
$('again').onclick=playAgain;$('rhome').onclick=()=>showHome();$('pz').onclick=pauseGame;$('rsm').onclick=resumeGame;$('phome').onclick=()=>{P.stop();showHome()};$('rwk').onclick=()=>{showHome();openPN(0)};
$('dbl').onclick=()=>{$('dbl').disabled=true;P.reward(adPause,adResume).then(ok=>{if(ok){r.dbl=1;S.cores+=r.earned;save();$('dbl').style.display='none';mk('div','chip n','🎬 +'+nf(r.earned)+' 🔷',$('rchips'));crUpdate();sfx('win')}else $('dbl').disabled=false})};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
/* ================= 3D previews ================= */
let pv='home',hi=0;
function renderPV(){const q=$(pv=='hangar'?'stage':'hero').getBoundingClientRect();renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight);renderer.clear();
if(q.width<20||q.height<20)return;const y=innerHeight-q.bottom;renderer.setScissorTest(true);renderer.setViewport(q.left,y,q.width,q.height);renderer.setScissor(q.left,y,q.width,q.height);
pcam.aspect=q.width/q.height;pcam.updateProjectionMatrix();ship.rotation.y=tt*.7;ship.rotation.x=.14;ship.position.y=Math.sin(tt*2)*.12;ship.visible=true;renderer.render(scene,pcam);renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight)}
/* ================= home ================= */
const crUpdate=()=>{$('cr').textContent='🔷 '+nf(S.cores)};
function showHome(){playing=false;over=false;paused=true;document.body.classList.remove('run');music(false);clearWorld();scene.background=null;pv='home';ship.rotation.set(0,0,0);ship.position.set(0,0,0);ship.visible=true;buildShip(shipDef());
['res','cards','pau','hud','hg','pn'].forEach(i=>$(i).classList.add('hide'));$('home').classList.remove('hide');homeUI()}
function homeUI(){crUpdate();const row=$('mus');row.textContent='';
MK.forEach(id=>{const m=MU[id],lk=(m.lock||0)>S.runs,b=mk('button','mu'+(S.mut==id?' on':'')+(lk?' lk':''),null,row);mk('span','mi2',lk?'🔒':m.i,b);mk('em',null,lk?t('more',m.lock-S.runs):t('m_'+id),b);if(!lk&&id!='none')mk('small',null,'×'+m.core+' 🔷',b);
b.onclick=()=>{if(lk){ntf('🔒 '+t('more',m.lock-S.runs));return}S.mut=id;save();sfx('ui');homeUI()}});
const d=$('dly');d.textContent='';const dm=dailyMut(),dp=dailyPerk(),dn=S.doneDay===today();
mk('div','dh','📅 '+t('daily'),d);mk('div','db',MU[dm].i+' '+t('m_'+dm)+'  ·  '+dp.i,d);mk('div','ds','🔥 '+(S.streak||0)+' '+t('streak')+(dn?'  ✔ '+t('done'):'  ·  +'+(100+Math.min((S.streak||0)+1,7)*25)+' 🔷'),d);
d.onclick=()=>{sfx('ui');startRun(true)};$('hint').textContent=t(touch?'hint_t':'hint_d');$('lg').textContent=lang.toUpperCase();$('mu').textContent=AU.on?'🔊':'🔇';
const ready=nextTarget();$('tl').children[0].classList.toggle('nt',!!ready&&S.cores>=ready.c)}
function toggleSound(){AU.on=!AU.on;S.mute=AU.on?0:1;save();gainSet();$('mu').textContent=AU.on?'🔊':'🔇';if(AU.on&&playing)music(true)}
$('mu').onclick=toggleSound;
$('lg').onclick=()=>{const L=['en','es','pt','fr'];lang=L[(L.indexOf(lang)+1)%4];S.lang=lang;save();applyLang();sfx('ui')};
function applyLang(){document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));if(!$('home').classList.contains('hide'))homeUI();if(!$('pn').classList.contains('hide'))renderPN()}
$('pl').onclick=()=>{sfx('ui');startRun(false)};
/* ================= panels: workshop + goals ================= */
let tab=0;
function openPN(n){if(n==1){openHangar();return}tab=n;$('pn').classList.remove('hide');renderPN()}
function renderPN(){document.querySelectorAll('#pt button').forEach(b=>b.classList.toggle('on',+b.dataset.t===tab));const c=$('pb');c.textContent='';crUpdate();$('pcr').textContent='🔷 '+nf(S.cores);
if(tab==0){const g=mk('div','ug',null,c);UP.forEach((u,k)=>{const l=S.up[u.id]||0,cost=upCost(u,l),cd=mk('div','uc',null,g);cd.style.animationDelay=k*.04+'s';mk('div','ui',u.i,cd);mk('b',null,t('u_'+u.id),cd);const pp=mk('div','pips',null,cd);for(let i=0;i<u.mx;i++)mk('i',i<l?'on':'',null,pp);mk('div','cd',l<u.mx?u.d(l):t('max'),cd);
const b=mk('button','ub',l>=u.mx?t('max'):'🔷 '+nf(cost),cd);b.disabled=l>=u.mx||S.cores<cost;b.onclick=()=>{S.cores-=cost;S.up[u.id]=l+1;S.buys++;save();sfx('win');renderPN()}})}
else{let k0='';GL.forEach((g,k)=>{const done=S.goals[g.id],pr=Math.min(gProg(g),g.v),row=mk('div','gr'+(done?' done':''),null,c);mk('span','gi',done?'✅':g.i,row);const x=mk('div','tx',null,row);mk('b',null,t('g_'+g.k,g.v),x);mk('i',null,null,mk('div','bar',null,x)).style.width=(done?100:pr/g.v*100)+'%';mk('span','rwd','+'+g.rw+' 🔷',row)})}}
$('px').onclick=()=>{$('pn').classList.add('hide');homeUI()};
document.querySelectorAll('#pt button').forEach(b=>b.onclick=()=>{sfx('ui');openPN(+b.dataset.t)});
document.querySelectorAll('#tl button').forEach(b=>b.onclick=()=>{sfx('ui');openPN(+b.dataset.p)});
/* ================= hangar (ships) ================= */
function openHangar(){$('pn').classList.add('hide');$('home').classList.add('hide');pv='hangar';hi=Math.max(0,SH.findIndex(s=>s.id==S.ship));$('hg').classList.remove('hide');hgUpdate()}
function closeHangar(){$('hg').classList.add('hide');buildShip(shipDef());pv='home';$('home').classList.remove('hide');homeUI()}
function hgUpdate(){const s=SH[hi],own=S.ships.includes(s.id),on=S.ship==s.id;buildShip(s);$('hgn').textContent=s.n;$('hgc').textContent=(hi+1)+' / '+SH.length;$('hgcr').textContent='🔷 '+nf(S.cores);
const g=$('hgs');g.textContent='';[['❤️',s.hp,5,'#ff5ea8'],['💥',s.dmg,1.3,'#ffc93c'],['⚡',s.rate,1.3,'#7cf9ff'],['💨',s.spd,1.3,'#7cff6b']].forEach(([i,v,mx,c])=>{const q=mk('div','st',null,g);mk('span',null,i,q);mk('i',null,null,mk('div','bar',null,q)).style.cssText='width:'+v/mx*100+'%;background:'+c;mk('b',null,v,q)});
$('lockv').style.display=own?'none':'flex';const B=$('hge');B.textContent=on?'✔ '+t('equipped'):own?t('equip'):'🔷 '+nf(s.cost);B.disabled=on||(!own&&S.cores<s.cost);B.className=B.disabled?'':'go';bump($('hgi'))}
$('hl').onclick=()=>{hi=(hi+SH.length-1)%SH.length;sfx('ui');hgUpdate()};$('hr').onclick=()=>{hi=(hi+1)%SH.length;sfx('ui');hgUpdate()};$('hgx').onclick=closeHangar;$('hero').onclick=openHangar;
$('hge').onclick=()=>{const s=SH[hi];if(!S.ships.includes(s.id)){if(S.cores<s.cost)return;S.cores-=s.cost;S.ships.push(s.id);sfx('win')}S.ship=s.id;save();hgUpdate()};
{let sx=null;$('stage').addEventListener('pointerdown',e=>{sx=e.clientX});$('stage').addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40){hi=(hi+(e.clientX<sx?1:SH.length-1))%SH.length;sfx('ui');hgUpdate()}sx=null})}
/* ================= main loop ================= */
let last=performance.now(),slow=0;
function loop(now){requestAnimationFrame(loop);const raw=(now-last)/1000,dt=Math.min(raw,.05);last=now;
if(raw<.5){slow+=raw>.03?1:-.5;if(slow<0)slow=0;if(slow>90&&PR>1){PR=Math.max(1,PR-.25);renderer.setPixelRatio(PR);resize();slow=0}}
tt+=dt;const f=1+Math.sin(tt*40)*.18;ENG.forEach(g=>g.scale.set(.15*f,.15*f,.09));
{const sa=STARS.sa,sp=dt*(playing&&!paused?45:25);for(let i=0;i<STARS.N;i++){const k=i*3+2;sa[k]+=sp;if(sa[k]>12){sa[k]=-150;sa[k-2]=(R()-.5)*90;sa[k-1]=(R()-.5)*50}}STARS.sg.attributes.position.needsUpdate=true}
for(const q of pa)if(q.l>0){q.l-=dt;q.m.position.addScaledVector(q.v,dt);q.m.scale.setScalar(.04+.2*Math.max(q.l,0));if(q.l<=0)q.m.visible=false}
BG.lerp(BGT,Math.min(1,dt*1.5));scene.fog.color.copy(BG);
update(dt);if(pv)renderPV();else{renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight);renderer.render(scene,cam)}}
/* ================= boot ================= */
const AUTOSTART=false; /* true = land directly in gameplay (CrazyGames "Full launch"); the menu then appears after each run */
P.init().then(()=>{try{Object.assign(S,JSON.parse(P.store.get(KEY)||'{}'))}catch(e){}
const nl=(navigator.language||'en').slice(0,2);lang=S.lang||(['es','pt','fr'].includes(nl)?nl:'en');AU.on=!S.mute;
if(MU[S.mut]&&(MU[S.mut].lock||0)>S.runs)S.mut='none';
r={t:0,lvl:1,sec:1,hp:1,max:1,mut:'none'};buildShip(shipDef());
$('load').classList.add('hide');applyLang();showHome();P.loaded();requestAnimationFrame(loop);
if(AUTOSTART)startRun(false)});
})();
