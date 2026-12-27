{
const APP_URL='https://timoomit93.github.io/zuers-ski/';
const ART=!!(window.claude&&window.claude.use);// läuft als Seite in Claude (ohne GPS, ohne externe Daten)
const D=window.SKI;
const HOTEL={n:'Hotel Ulli',la:47.17148,lo:10.16364,adr:'Zürs 264, 6763 Zürs am Arlberg',tel:'+43558326000'};
{const [a,b,c]=D.bbox,kx=111320*Math.cos((a+b)/2*Math.PI/180);D.places.HO={n:HOTEL.n,t:'h',la:HOTEL.la,lo:HOTEL.lo,x:(HOTEL.lo-c)*kx/10,y:(b-HOTEL.la)*111320/10,h:0}}
const ENG=ENGINE.build(D),P=D.places,WY=ENG.W,HUTS=D.huts,elev=ENG.elev;
P.HO.h=Math.round(elev(P.HO.x,P.HO.y));HOTEL.x=P.HO.x;HOTEL.y=P.HO.y;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('zs2_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('zs2_'+k,JSON.stringify(v))}catch(e){}}};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const nf=(v,d=0)=>v.toLocaleString('de',{minimumFractionDigits:d,maximumFractionDigits:d});
const FL={blue:'Leicht',red:'Mittel',black:'Schwer',route:'Skiroute',free:'Freeride',lift:'Lift',walk:'Zu Fuß'};
const LT={cable_car:'Pendelbahn',gondola:'Gondelbahn',chair_lift:'Sessellift',mixed_lift:'Kombibahn','t-bar':'Schlepplift',platter:'Tellerlift',rope_tow:'Seillift'};
const [LAT0,LAT1,LON0,LON1]=D.bbox;const KX=111320*Math.cos((LAT0+LAT1)/2*Math.PI/180),KY=111320;
const toXY=(la,lo)=>[(lo-LON0)*KX/10,(LAT1-la)*KY/10];const toLL=(x,y)=>[LAT1-y*10/KY,LON0+x*10/KX];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*10;
const nearestPlace=(x,y,f)=>ENG.nearPlace(x,y,f);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const lnorm=s=>norm(s).replace(/bahn|lift|jet|express|\s|-|–/g,'');
const label=w=>(w._n??=String(w.n||'').replace(/\s*\([^)]*\)/g,'').trim())||(w.r?'Piste '+w.r:(w.c=='lift'?'Lift':'Verbindung'));
const ICO={bed:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="1.8" fill="#fff"/></svg>',
phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
from:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
to:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 21V4M6 4h12l-3 4 3 4H6"/></svg>',
hut:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M3 12l9-8 9 8v9H3z"/></svg>',
mtn:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M2 20l7-13 4 7 3-4 6 10z"/></svg>',
lift:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 5l18 6M12 8v5"/><rect x="8" y="13" width="8" height="6" rx="1.5" fill="#fff"/></svg>',
ski:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 20L20 6M7 21L21 9"/></svg>',
share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/></svg>',
copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg>',
qr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/></svg>'};

// Zählen für die Legende: Pisten nach Namen
{const seen={};for(const w of WY){const k=w.c+'|'+(w.c=='lift'?w.o:(w.r||w.n||w.o));seen[w.c]=seen[w.c]||new Set();seen[w.c].add(k)}
 for(const t of ['blue','red','black','route','free','lift'])$('#cnt-'+t).textContent=(seen[t]?seen[t].size:0)+(t=='lift'?' Lifte':' Abfahrten')}

// Zustand
let tab='heute',route=[],routeTitle='',picking=false,sel=null,selW=null,card=null;
let demo=store.get('demo2',false),share=store.get('share',true),allow=store.get('allow',{blue:true,red:true,black:false,route:false}),layers=Object.assign({huts:true,people:true,tracks:true,free:false},store.get('layers',{}));
let onlyOpen=store.get('onlyOpen',true);
const COLORS=['#ff3b30','#ff9500','#ffcc00','#34c759','#00c7be','#007aff','#5856d6','#af52de','#ff2d55','#a2845e'];
let me=store.get('me',null);if(!me||!me.id){me={id:'m'+Math.random().toString(36).slice(2,10),name:'',color:COLORS[Math.floor(Math.random()*COLORS.length)]};store.set('me',me)}
let mine=store.get('mine',{la:null,lo:null,t:0,tracks:{}});let people=[],meet=null,db=null,day=today(),chat=[],seenChat=store.get('seenChat',0);
let LIVE=store.get('live',null);// {t, lifts:{name:status}, slopes:{nr:status}, wx, av}

// Live-Status je Weg
function status(w){if(!LIVE||!LIVE.lifts)return null;if(w.c=='lift'){const s=LIVE.lifts[lnorm(w.n)];return s||null}
  if(w.r&&LIVE.slopes){const s=LIVE.slopes[w.r];return s||null}return null}
const isClosed=w=>status(w)=='closed';
const closedFn=()=>LIVE&&onlyOpen&&Date.now()-LIVE.t<18*3600e3?(w=>isClosed(w)||(w.c=='lift'&&liftShut(w))):null;

// Karte: Gelände und Linien auf Canvas, Personen als antippbare Marker darüber
const box=$('#mapbox'),cvR=$('#relief'),cvM=$('#map'),mk=$('#mk'),cR=cvR.getContext('2d'),cM=cvM.getContext('2d');let vb={x:0,y:0,w:D.W,h:D.H};
const WIDE={x:-832.3,y:-723.6,w:2798,h:2560};
const TOWNS=[['St. Anton',47.1274,10.2638],['Warth',47.2581,10.1831],['Schröcken',47.2581,10.0923]].map(([n,la,lo])=>{const [x,y]=toXY(la,lo);return {n,x,y}});
let bw=1,bh=1,dpr=1;
const asp=()=>bh/bw,k=()=>vb.w/bw;
const MAXW=()=>Math.min(WIDE.w,WIDE.h/asp());
const limW=w=>Math.min(MAXW(),Math.max(bw*.3,w));// so nah, wie das Gelände noch scharf ist
function clampVb(v=vb){v.w=limW(v.w);v.h=v.w*asp();const fx=(lo,hi,a,sz)=>sz>=hi-lo?lo+(hi-lo-sz)/2:Math.max(lo,Math.min(hi-sz,a));v.x=fx(WIDE.x,WIDE.x+WIDE.w,v.x,v.w);v.y=fx(WIDE.y,WIDE.y+WIDE.h,v.y,v.h);return v}
const COL={blue:'var(--blue)',red:'var(--red)',black:'var(--black)',route:'var(--route)',free:'var(--route)',lift:'var(--lift)',walk:'#8e8e93'};
const MCOL={blue:'#2f6fd6',red:'#e23b46',black:'#1c1c1e',route:'#e0782a',free:'#e0782a',walk:'#8e8e93'};
const mqDark=matchMedia('(prefers-color-scheme:dark)');let dark=false;
function readTheme(){const t=document.documentElement.dataset.theme;dark=t?t=='dark':mqDark.matches;invalidate()}
const TINT=()=>dark?'#0a84ff':'#007aff';
const imgs={};function loadImg(n){const i=new Image();i.decoding='async';i.onload=()=>{imgs[n]=i;invalidate()};i.src=n+'.webp'}
loadImg('relief');setTimeout(()=>loadImg('relief-wide'),350);

// Scharfe Kacheln: nur für den sichtbaren Ausschnitt, darunter liegt immer das Grundbild
const TV='1',SETS={a:{c:5,r:6,x:0,y:0,w:D.W,h:D.H},b:{c:10,r:11,x:0,y:0,w:D.W,h:D.H},w:{c:10,r:9,x:WIDE.x,y:WIDE.y,w:WIDE.w,h:WIDE.h}},TP=4,TMAX=ART?14:90;
if(ART){Object.assign(SETS.a,{c:2,r:2});Object.assign(SETS.b,{c:3,r:2});Object.assign(SETS.w,{c:2,r:2})}// dort wenige große Kacheln
const tiles=new Map();let tileN=0,tileQ=[],tileRun=0,tileVer=0;
const tileUrl=(n,x,y)=>ART?`big/${n}/${x}-${y}.webp`:`tiles/${n}/${x}-${y}.webp?t=${TV}`;
function tilesIn(n){const t=SETS[n],m=OV*k(),tw=t.w/t.c,th=t.h/t.r,o=[],cl=(v,a)=>Math.max(0,Math.min(a-1,Math.floor(v)));
  if(vb.x-m>t.x+t.w||vb.y-m>t.y+t.h||vb.x+vb.w+m<t.x||vb.y+vb.h+m<t.y)return o;
  const cx=vb.x+vb.w/2,cy=vb.y+vb.h/2;
  for(let x=cl((vb.x-m-t.x)/tw,t.c),X=cl((vb.x+vb.w+m-t.x)/tw,t.c);x<=X;x++)for(let y=cl((vb.y-m-t.y)/th,t.r),Y=cl((vb.y+vb.h+m-t.y)/th,t.r);y<=Y;y++){const wx=t.x+x*tw,wy=t.y+y*th;
    if(n=='w'&&wx>=0&&wy>=0&&wx+tw<=D.W&&wy+th<=D.H)continue;o.push({key:n+x+'-'+y,u:tileUrl(n,x,y),x:wx,y:wy,w:tw,h:th,d:Math.hypot(wx+tw/2-cx,wy+th/2-cy)})}
  return o.sort((a,b)=>a.d-b.d)}
function pumpTiles(){while(tileRun<6&&tileQ.length){const q=tileQ.shift();if(tiles.has(q.key))continue;tileRun++;const e={img:null,n:0};tiles.set(q.key,e);const i=new Image();i.decoding='async';i.src=q.u;
  const done=ok=>{tileRun--;if(ok){e.img=i;e.n=++tileN;tileVer++;invalidate()}else{e.bad=1;setTimeout(()=>tiles.delete(q.key),15000)}pumpTiles()};
  (i.decode?i.decode():new Promise((a,b)=>{i.onload=a;i.onerror=b})).then(()=>done(true),()=>done(false))}}
function drawTiles(){const S=dpr/k();const want=[];
  if(S>.75&&(vb.x<OV*k()||vb.y<OV*k()||vb.x+vb.w+OV*k()>D.W||vb.y+vb.h+OV*k()>D.H))want.push(tilesIn('w'));
  if(S>1.75)want.push(tilesIn('a'));if(S>3.6)want.push(tilesIn('b'));
  const need=[];for(const set of want)for(const q of set){const e=tiles.get(q.key);if(!e){need.push(q);continue}if(!e.img)continue;e.n=++tileN;const iw=e.img.naturalWidth,ih=e.img.naturalHeight,px=q.w/(iw-2*TP),py=q.h/(ih-2*TP);
    const b=1.5;cR.drawImage(e.img,TP-b,TP-b,iw-2*TP+2*b,ih-2*TP+2*b,q.x-b*px,q.y-b*py,q.w+2*b*px,q.h+2*b*py)}
  // beste Stufe zuerst laden, älteste Kacheln wieder freigeben
  const top=S>3.6?'b':'a';tileQ=need.sort((a,b)=>(b.key[0]==top)-(a.key[0]==top)||a.d-b.d);pumpTiles();
  if(tiles.size>TMAX){const old=[...tiles].filter(([,e])=>e.img).sort((a,b)=>a[1].n-b[1].n).slice(0,tiles.size-TMAX+(ART?2:20));for(const [q] of old)tiles.delete(q)}}

// Höhenlinien (50 m) aus dem Höhenmodell, erst in der Nähe
let cont=null;
function contours(){if(cont)return cont;const G=D.grid,s=G.s,B=20,m=new Map(),E=(x,y)=>elev(x*s,y*s);const H=[];
  for(let y=0;y<G.h;y++){H.push([]);for(let x=0;x<G.w;x++){let a=0,n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const w=(i?1:2)*(j?1:2);a+=w*E(x+i,y+j);n+=w}H[y].push(a/n+.01)}}
  for(let y=0;y<G.h-1;y++)for(let x=0;x<G.w-1;x++){const a=H[y][x],b=H[y][x+1],c=H[y+1][x+1],d=H[y+1][x],lo=Math.min(a,b,c,d),hi=Math.max(a,b,c,d);if(hi-lo<.2)continue;const key=(x/B|0)+'|'+(y/B|0);let g=m.get(key);if(!g)m.set(key,g={x:(x/B|0)*B*s,y:(y/B|0)*B*s,p:new Path2D(),q:new Path2D(),n:0});
    for(let l=Math.ceil(lo/50)*50;l<hi;l+=50){const t=(p,q)=>(l-p)/(q-p),P0=[];if(a<l!=b<l)P0.push([x+t(a,b),y]);if(b<l!=c<l)P0.push([x+1,y+t(b,c)]);if(d<l!=c<l)P0.push([x+t(d,c),y+1]);if(a<l!=d<l)P0.push([x,y+t(a,d)]);
      const pa=l%200?g.p:g.q;for(let i=0;i+1<P0.length;i+=2){pa.moveTo(P0[i][0]*s,P0[i][1]*s);pa.lineTo(P0[i+1][0]*s,P0[i+1][1]*s)}}}
  return cont={g:[...m.values()],z:B*s}}
function drawContours(c,u){if(u>=.8)return;const C=contours(),m=OV*u,a=Math.min(1,(.8-u)/.15);c.strokeStyle='#4a6a94';for(const g of C.g){if(g.x>vb.x+vb.w+m||g.y>vb.y+vb.h+m||g.x+C.z<vb.x-m||g.y+C.z<vb.y-m)continue;c.globalAlpha=.3*a;c.lineWidth=.8*u;c.stroke(g.p);c.globalAlpha=.5*a;c.lineWidth=1.2*u;c.stroke(g.q)}c.globalAlpha=1}

// Pfade einmal bauen, dann nur noch zeichnen
const mkPath=(ps,p=new Path2D())=>{ps.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));return p};
let strokes=[],tracks=[];
function drawLines(){const hasR=route.length>0,inR=new Set(route.flatMap(L=>L.w));strokes=[];
  for(const t of ['free','blue','red','black','route','lift']){const G=new Map();
    for(const w of WY){if(w.c!=t||(t=='free'&&!layers.free&&!inR.has(w.i)))continue;const on=selW==w.i,cl=isClosed(w);
      const dim=(hasR&&!inR.has(w.i)&&!on)||(tab=='route'&&!hasR&&t!='lift'&&!allow[t=='free'?'route':t]);const key=(on?1:0)+'|'+(cl?1:0)+'|'+(dim?1:0);
      let g=G.get(key);if(!g)G.set(key,g={on,cl,dim,p:new Path2D()});mkPath(w.p,g.p)}
    for(const g of [...G.values()].sort((a,b)=>a.on-b.on)){const op=g.dim?.3:g.cl?.55:1,p=g.p;
      if(t=='lift'){strokes.push({p,c:'#fff',w:g.on?6:3.4,a:op*.6},{p,c:g.on?'tint':g.cl?'#8e8e93':'#2c2c30',w:g.on?3:1.5,a:op,d:g.cl?[5,4]:null});continue}
      const wd=t=='free'?1.6:2.4;if(g.on)strokes.push({p,c:'tint',w:12,a:.3});
      strokes.push({p,c:'#fff',w:wd+1.6,a:op*(t=='free'?.35:.6)},{p,c:g.cl?'#8e8e93':MCOL[t],w:wd,a:op,d:t=='route'||g.cl?[6,4]:t=='free'?[2,4]:null})}}
  for(const L of route){const p=mkPath(L.p);strokes.push({p,c:'tint',w:11,a:.28},{p,c:L.t=='lift'?'tint':MCOL[L.t],w:L.t=='lift'?3:4.5,a:1,d:L.t=='walk'?[2,5]:null})}
  invalidate()}
function drawBase(){labU=0;invalidate()}
// Personen, Treffpunkt und Spuren übernehmen
let mkPeople=[],mkEls=new Map(),mkGroups=[],mkU=0;
function drawDyn(){const all=visiblePeople();tracks=[];
  if(layers.tracks&&(tab=='gruppe'||tab=='heute'))for(const p of all){if(!p.self&&!layers.people)continue;const tr=(p.tracks||{})[day]||[];if(tr.length<2)continue;const q=mkPath(tr.map(a=>toXY(a[0],a[1])));
    tracks.push({p:q,c:'#fff',w:6,a:.8},{p:q,c:p.color,w:3.5,a:1,d:day==today()?null:[6,4]})}
  mkPeople=day==today()?all.filter(p=>p.la!=null&&(p.self||layers.people)&&Date.now()-p.t<18*3600e3).map(p=>{const [x,y]=toXY(p.la,p.lo);return {p,x,y}}):[];
  mkU=0;invalidate()}
// Wer dicht beieinander steht, wird zu einem Marker
function groupMarkers(u){mkGroups=[];for(const m of mkPeople){const g=mkGroups.find(g=>Math.hypot(g.x-m.x,g.y-m.y)/u<32);if(g){g.m.push(m);g.x=g.m.reduce((a,b)=>a+b.x,0)/g.m.length;g.y=g.m.reduce((a,b)=>a+b.y,0)/g.m.length}else mkGroups.push({m:[m],x:m.x,y:m.y})}
  const keep=new Set();
  for(const g of mkGroups){const id=g.m.map(m=>m.p.id).sort().join('+');keep.add(id);g.id=id;let e=mkEls.get(id);if(!e){e=document.createElement('button');e.className='pm';e.type='button';mk.appendChild(e);mkEls.set(id,e)}
    e._g=g;const ps=g.m.map(m=>m.p),live=ps.some(p=>pState(p)=='live');let h;
    if(ps.length==1){const p=ps[0];h=`${live?'<i class="pls"></i>':''}${live&&p.hd!=null?`<i class="hd" style="transform:rotate(${Math.round(p.hd)}deg)"></i>`:''}<b>${esc(ini(p))}</b><span>${esc(p.self?'Du':p.name)}${live?'':' · '+agoS(p.t)}</span>`;e.style.setProperty('--c',p.color)}
    else{h=`${live?'<i class="pls"></i>':''}<b>${ps.length}</b><span>${esc(ps.slice(0,2).map(p=>p.self?'Du':p.name).join(', ')+(ps.length>2?' +'+(ps.length-2):''))}</span>`;e.style.setProperty('--c','#3a3a3c')}
    if(e._h!=h){e._h=h;e.innerHTML=h}e.classList.toggle('old',!live);e.setAttribute('aria-label',ps.map(p=>(p.self?'Du':p.name)+', '+where(p)).join('; '))}
  for(const [id,e] of mkEls)if(!keep.has(id)){e.remove();mkEls.delete(id)}
  mkU=u}
// Beschriftung: Anordnung hängt nur vom Zoom ab und wird dafür gemerkt
let lab=[],labU=0;const FU='-apple-system,system-ui,sans-serif',tw=new Map();
const textW=(t,f)=>{const key=f+t;let w=tw.get(key);if(w==null){cM.font=f;w=cM.measureText(t).width;tw.set(key,w)}return w};
const showSt=u=>u<1.9,showHut=u=>u<2.3;
function layout(u){lab=[];const placed=[[HOTEL.x/u-15,HOTEL.y/u-38,HOTEL.x/u+15,HOTEL.y/u]];const hit=b=>placed.some(p=>b[0]<p[2]&&b[2]>p[0]&&b[1]<p[3]&&b[3]>p[1]);
  if(layers.huts&&showHut(u))for(const h of HUTS)placed.push([h.x/u-9,h.y/u-9,h.x/u+9,h.y/u+9]);
  for(const id in P)if(id!='HO'&&(P[id].t=='v'||showSt(u)||sel==id))placed.push([P[id].x/u-6,P[id].y/u-6,P[id].x/u+6,P[id].y/u+6]);
  const put=(x,y,t,f,h,sub,o)=>{const w=Math.max(textW(t,f),0),C=[[x+9,y-4,0],[x-9-w,y-4,1],[x-w/2,y-12,2],[x-w/2,y+h+8,3]];
    for(const [lx,ly,i] of C){const b=[lx-2,ly-h,lx+w+2,ly+(sub?14:3)];if(!hit(b)||(o.sel&&i==3)){placed.push(b);lab.push({x:lx,y:ly,t,f,sub,...o});return}}};
  if(u<3.6){const f='700 13px '+FU,x=HOTEL.x/u+17,y=HOTEL.y/u-18;placed.push([x,y-13,x+textW('Hotel Ulli',f),y+3]);lab.push({x,y,t:'Hotel Ulli',f,hotel:1})}
  const ids=Object.keys(P).filter(i=>i!='HO');
  for(const id of ids.filter(i=>P[i].t=='v'))put(P[id].x/u,P[id].y/u,P[id].n,"italic 800 19px Georgia,'Times New Roman',serif",18,u<2.6?nf(P[id].h)+' m':'',{sel:sel==id});
  for(const id of ids)if(P[id].t!='v'&&(showSt(u)||sel==id))put(P[id].x/u,P[id].y/u,P[id].n,'600 13px '+FU,13,'',{sel:sel==id});
  if(layers.huts&&u<.9)for(const h of HUTS)put(h.x/u,h.y/u,h.n,'600 12px '+FU,12,'',{hut:1});
  // Pistennummern, Pisten- und Liftnamen in der Nähe
  tags=[];if(u<1.15){for(const g of wayGroups()){if(g.c=='free'&&!layers.free)continue;for(const w of g.ws){const L=w.m/10/u;if(L<(g.c=='lift'?90:46))continue;
      const n=g.c=='lift'?1:Math.min(4,Math.max(1,Math.round(L/420)));for(let i=0;i<n;i++)wayTag(w,g,(i+.5)/n,u,hit,placed)}}}
  labU=u}
let tags=[],wayG=null;
function wayGroups(){if(wayG)return wayG;const m=new Map();for(const w of WY){if(!w.n&&!w.r)continue;const key=w.c+'|'+(w.r||label(w));let g=m.get(key);if(!g)m.set(key,g={c:w.c,r:w.c=='lift'?'':w.r,n:label(w).replace(/^Skiroute\s*(\d+\s*)?-\s*/,'').replace(/^Piste\s+\S+$/,''),ws:[]});g.ws.push(w)}
  for(const g of m.values())g.ws.sort((a,b)=>b.m-a.m);const o={lift:0,black:1,red:2,blue:3,route:4,free:5};return wayG=[...m.values()].sort((a,b)=>o[a.c]-o[b.c]||b.ws[0].m-a.ws[0].m)}
function pointAt(w,f){let d=w.m/10*f;for(let i=1;i<w.p.length;i++){const a=w.p[i-1],b=w.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=l||i==w.p.length-1){const t=l?Math.min(1,d/l):0;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])]}d-=l}}
function wayTag(w,g,f,u,hit,placed){const [x0,y0,an]=pointAt(w,f),x=x0/u,y=y0/u;
  if(g.c=='lift'){const fo='600 12px '+FU,W=textW(g.n,fo);if(W>w.m/10/u-16)return;let r=an;if(r>Math.PI/2)r-=Math.PI;if(r<=-Math.PI/2)r+=Math.PI;const c=Math.cos(r),s=Math.sin(r),bs=[];for(let i=-W/2;i<=W/2;i+=10){const px=x+i*c+8*s,py=y+i*s-8*c;bs.push([px-7,py-7,px+7,py+7])}
    if(bs.some(hit))return;placed.push(...bs);tags.push({x,y,r,t:g.n,f:fo,lift:1,cl:isClosed(w)});return}
  const nr=g.r&&g.r.length<6?g.r:'',nw=nr?Math.max(20,textW(nr,'700 11px '+FU)+10):0;
  if(nr){const b=[x-nw/2-1,y-9,x+nw/2+1,y+9];if(hit(b)||tags.some(q=>q.nr==nr&&Math.hypot(q.x-x,q.y-y)<80))return;placed.push(b);tags.push({x,y,nr,w:nw,c:isClosed(w)?'#8e8e93':MCOL[g.c]})}
  if(u<.62&&g.n&&!tags.some(q=>q.t==g.n&&!q.lift&&Math.hypot(q.x-x,q.y-y)<280)){const fo='600 12px '+FU,W=textW(g.n,fo);for(const lx of [x+nw/2+5,x-nw/2-5-W]){const b=[lx-1,y-8,lx+W+1,y+8];if(!hit(b)){placed.push(b);tags.push({x:lx,y:y+4,t:g.n,f:fo});break}}}}
function drawTags(c,at,vis){for(const t of tags){if(!vis(t.x,t.y)&&!vis(t.x+80,t.y))continue;at(t.x,t.y);
  if(t.nr){rr(c,-t.w/2,-9,t.w,18,9);c.fillStyle=t.c;c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();c.font='700 11px '+FU;c.fillStyle='#fff';c.textAlign='center';c.fillText(t.nr,0,4);c.textAlign='start';continue}
  c.font=t.f;if(t.lift){c.rotate(t.r);c.textAlign='center';halo(c,t.t,0,-5,t.cl?'#8e8e93':dark?'#fff':'#2c2c30');c.textAlign='start'}else halo(c,t.t,0,0,dark?'#e5e5ea':'#2c2c30')}}
function strokeAll(c,list,u){for(const s of list){c.globalAlpha=s.a;c.strokeStyle=s.c=='tint'?TINT():s.c;c.lineWidth=s.w*u;c.setLineDash(s.d?s.d.map(v=>v*u):[]);c.stroke(s.p)}c.globalAlpha=1;c.setLineDash([])}
function blit(img,x,y,w,h){if(!img)return false;const m=OV*k(),x0=Math.max(x,vb.x-m),y0=Math.max(y,vb.y-m),x1=Math.min(x+w,vb.x+vb.w+m),y1=Math.min(y+h,vb.y+vb.h+m);if(x1<=x0||y1<=y0)return false;const fx=img.naturalWidth/w,fy=img.naturalHeight/h;
  cR.drawImage(img,(x0-x)*fx,(y0-y)*fy,(x1-x0)*fx,(y1-y0)*fy,x0,y0,x1-x0,y1-y0)}
const huPath=new Path2D('M-4.5 .5L0 -4L4.5 .5V4.5H-4.5Z'),pinPath=new Path2D('M0 0L-7 -14A13 13 0 1 1 7 -14Z'),bedPath=new Path2D('M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5');
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
// Beim Schieben wird das fertige Bild nur verschoben (mit Rand OV) und erst am Ende neu gezeichnet
const OV=110;let raf=0,relKey='',full=true,p0=null,settle=0,lastP=0;
function invalidate(){full=true;if(!raf)raf=requestAnimationFrame(frame)}
function move(){clearTimeout(settle);settle=setTimeout(invalidate,110);if(!raf)raf=requestAnimationFrame(frame)}
function frame(){raf=0;if(bw<2||bh<2)return;const u=k();
  if(!full&&p0){const f=p0.u/u,tx=(p0.x-vb.x)/u,ty=(p0.y-vb.y)/u;// Rand noch ausreichend?
    if((f<.88||f>1.12)&&performance.now()-lastP>80||f<.72||f>1.6||tx-OV*f>1||ty-OV*f>1||tx+(p0.w+OV)*f<bw-1||ty+(p0.h+OV)*f<bh-1)full=true}
  if(full){full=false;paint();p0={x:vb.x,y:vb.y,u,w:bw,h:bh};lastP=performance.now()}
  const f=p0.u/u,tr=`translate(${((p0.x-vb.x)/u-OV*f).toFixed(2)}px,${((p0.y-vb.y)/u-OV*f).toFixed(2)}px) scale(${f.toFixed(5)})`;cvR.style.transform=cvM.style.transform=tr;placeMarkers(u)}
function paint(){const u=k(),S=dpr/u,H=Math.ceil((bh+2*OV)*dpr),O=OV*dpr;
  const rk=[vb.x,vb.y,vb.w,bw,bh,dpr,tileVer,!!imgs.relief,!!imgs['relief-wide']].join();
  if(rk!=relKey){relKey=rk;cR.setTransform(1,0,0,1,0,0);cR.clearRect(0,0,cvR.width,H);cR.setTransform(S,0,0,S,O-vb.x*S,O-vb.y*S);
    const m=OV*u;if(vb.x<m||vb.y<m||vb.x+vb.w+m>D.W||vb.y+vb.h+m>D.H||!imgs.relief)blit(imgs['relief-wide'],WIDE.x,WIDE.y,WIDE.w,WIDE.h);blit(imgs.relief,0,0,D.W,D.H);drawTiles()}
  const c=cM;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cvM.width,H);c.setTransform(S,0,0,S,O-vb.x*S,O-vb.y*S);c.lineCap=c.lineJoin='round';drawContours(c,u);strokeAll(c,strokes,u);strokeAll(c,tracks,u);
  // ab hier in Bildschirmpunkten
  const ox=vb.x/u,oy=vb.y/u,at=(x,y)=>c.setTransform(dpr,0,0,dpr,(x-ox+OV)*dpr,(y-oy+OV)*dpr),vis=(x,y)=>x>ox-OV-40&&x<ox+bw+OV+40&&y>oy-OV-10&&y<oy+bh+OV+50;
  if(labU!=u)layout(u);
  drawTags(c,at,vis);
  c.lineWidth=2;for(const t of TOWNS){const x=t.x/u,y=t.y/u;if(!vis(x,y))continue;at(x,y);c.fillStyle='#636366';c.beginPath();c.arc(0,0,4,0,7);c.fill();c.font='italic 600 13px '+FU;halo(c,t.n,8,-6,dark?'#d1d1d6':'#48484a')}
  if(showHut(u))for(const w of WY){if(w.c!='lift')continue;const b=w.p[w.p.length-1];if(!vis(b[0]/u,b[1]/u))continue;at(b[0]/u,b[1]/u);c.fillStyle=isClosed(w)?'#8e8e93':'#3a3a3c';c.fillRect(-2.5,-2.5,5,5)}
  if(layers.huts&&showHut(u))for(const h of HUTS){if(!vis(h.x/u,h.y/u))continue;at(h.x/u,h.y/u);rr(c,-8,-8,16,16,4);c.fillStyle='#a2652d';c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();c.fillStyle='#fff';c.fill(huPath)}
  for(const id in P){if(id=='HO')continue;const n=P[id],v=n.t=='v',on=sel==id;if(!v&&!on&&!showSt(u)||!vis(n.x/u,n.y/u))continue;at(n.x/u,n.y/u);if(on){c.globalAlpha=.3;c.fillStyle=TINT();c.beginPath();c.arc(0,0,13,0,7);c.fill();c.globalAlpha=1}
    c.beginPath();c.arc(0,0,v?4:4.5,0,7);c.fillStyle=on?TINT():v?'#1c1c1e':'#fff';c.fill();c.strokeStyle=on?'#fff':v?'#fff':'#1c1c1e';c.lineWidth=v?1.5:2;c.stroke()}
  at(HOTEL.x/u,HOTEL.y/u);if(sel=='HO'){c.globalAlpha=.3;c.fillStyle='#5e5ce6';c.beginPath();c.arc(0,-24,20,0,7);c.fill();c.globalAlpha=1}
  c.fillStyle='#5e5ce6';c.strokeStyle='#fff';c.lineWidth=2;c.fill(pinPath);c.stroke(pinPath);c.translate(-8,-33);c.scale(.667,.667);c.lineWidth=2.2;c.stroke(bedPath);c.beginPath();c.arc(7,11,1.8,0,7);c.fillStyle='#fff';c.fill();
  for(const l of lab){if(l.x<ox-OV-220||l.x>ox+bw+OV||l.y<oy-OV-20||l.y>oy+bh+OV+30)continue;at(l.x,l.y);c.font=l.f;halo(c,l.t,0,0,l.hotel?(dark?'#a5a4ff':'#4a48c9'):l.hut?(dark?'#ffc58a':'#7a4413'):dark?'#fff':'#1c1c1e');if(l.sub){c.font='600 11px '+FU;halo(c,l.sub,0,12,dark?'#d1d1d6':'#333')}}}
function placeMarkers(u){const ox=vb.x/u,oy=vb.y/u;if(mkU!=u&&(!mkU||mkU/u>1.08||mkU/u<.93||!g0))groupMarkers(u);
  for(const g of mkGroups){const e=mkEls.get(g.id),x=g.x/u-ox,y=g.y/u-oy,off=x<-60||x>bw+60||y<-60||y>bh+60;e.style.visibility=off?'hidden':'';if(!off)e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}
  const mf=$('#meetFlag');if(meet){const [x,y]=toXY(meet.la,meet.lo);mf.hidden=false;mf.style.transform=`translate(${(x/u-ox).toFixed(1)}px,${(y/u-oy).toFixed(1)}px)`}else mf.hidden=true;
  const m=u*1000,nice=[50,100,200,500,1000,2000,5000,10000].find(v=>v>=m*.6)||10000,st=(nice>=1000?nice/1000+' km':nice+' m')+'|'+Math.round(nice/10/u);
  if(st!=scaleTxt){scaleTxt=st;const [a,b]=st.split('|');$('#scale').innerHTML=`${a}<i style="width:${b}px"></i>`}}
let scaleTxt='';
function halo(c,t,x,y,f){c.strokeStyle=dark?'rgba(0,0,0,.75)':'#fff';c.lineWidth=3.4;c.lineJoin='round';c.strokeText(t,x,y);c.fillStyle=f;c.fillText(t,x,y)}
function drawAll(){drawLines();drawBase();drawDyn()}
const setVb=invalidate,soon=invalidate;

// Bewegungen
let anim=0,userMoved=false;const calm=matchMedia('(prefers-reduced-motion:reduce)');
function stopAnim(){cancelAnimationFrame(anim);anim=0}
function fly(to,ms=320){stopAnim();clampVb(to);if(calm.matches||!ms){vb=to;ms?invalidate():move();return}const a={...vb},t0=performance.now(),cx=v=>v.x+v.w/2,cy=v=>v.y+v.h/2;
  const st=()=>{const t=Math.min(1,(performance.now()-t0)/ms),e=1-(1-t)**3,w=a.w*(to.w/a.w)**e,h=w*asp();vb=clampVb({w,h,x:cx(a)+(cx(to)-cx(a))*e-w/2,y:cy(a)+(cy(to)-cy(a))*e-h/2});if(t==1)full=true;paintNow();anim=t<1?requestAnimationFrame(st):0};anim=requestAnimationFrame(st)}
function paintNow(){if(raf)cancelAnimationFrame(raf);frame()}
function boxVb(x0,y0,x1,y1,pad=60){const a=asp();const f=bw/Math.max(80,bw-62);let w=Math.max(x1-x0+pad*2,100)*f,h=Math.max(y1-y0+pad*2,100);if(h/w>a)w=h/a;else h=w*a;return {x:(x0+x1)/2-w/f/2,y:(y0+y1)/2-h/2,w,h}}
function fitTo(x0,y0,x1,y1,pad=60){userMoved=true;fly(boxVb(x0,y0,x1,y1,pad))}
function fitAll(){fitTo(60,60,D.W-60,D.H-60,0)}
// Startansicht: Gruppe, wenn jemand im Gebiet ist, sonst Lech und Zürs
const onMap=p=>{const [x,y]=toXY(p.la,p.lo);return x>-250&&y>-250&&x<D.W+250&&y<D.H+250};
function homeView(ms){if(userMoved)return;const q=mkPeople.filter(m=>onMap(m.p)&&Date.now()-m.p.t<3*3600e3);
  const v=q.length?boxVb(Math.min(...q.map(a=>a.x)),Math.min(...q.map(a=>a.y)),Math.max(...q.map(a=>a.x)),Math.max(...q.map(a=>a.y)),130):boxVb(230,190,720,760,30);fly(v,ms)}
function zoomAt(f,cx,cy,ms){userMoved=true;cx??=vb.x+vb.w/2;cy??=vb.y+vb.h/2;const w=limW(vb.w*f),r=w/vb.w,to={x:cx-(cx-vb.x)*r,y:cy-(cy-vb.y)*r,w};ms?fly(to,ms):(stopAnim(),vb=clampVb(to),move())}
$('#zin').onclick=()=>zoomAt(.6,null,null,220);$('#zout').onclick=()=>zoomAt(1/.6,null,null,220);$('#zfit').onclick=fitAll;
let br={left:0,top:0};
const toMap=(cx,cy)=>[vb.x+(cx-br.left)*k(),vb.y+(cy-br.top)*k()];
function focusOn(x,y,w=300){userMoved=true;const nw=limW(w),h=nw*asp();fly({x:x-nw/2,y:y-h/2,w:nw,h})}
const ptrs=new Map();let g0=null,lastTap=0;
box.addEventListener('pointerdown',ev=>{if(ev.target.closest('.ctl,.hint'))return;const r=box.getBoundingClientRect();br={left:r.left,top:r.top};stopAnim();try{box.setPointerCapture(ev.pointerId)}catch(e){}ptrs.set(ev.pointerId,[ev.clientX,ev.clientY]);
  if(ptrs.size==1)g0={x:ev.clientX,y:ev.clientY,vb:{...vb},moved:false,el:ev.target.closest('.pm'),v:[]};
  if(ptrs.size==2){const [a,b]=[...ptrs.values()];g0={pinch:true,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,c:toMap((a[0]+b[0])/2,(a[1]+b[1])/2),w:vb.w,moved:true}}});
box.addEventListener('pointermove',ev=>{if(!ptrs.has(ev.pointerId)||!g0)return;ptrs.set(ev.pointerId,[ev.clientX,ev.clientY]);
  if(g0.pinch){if(ptrs.size<2)return;userMoved=true;follow=false;const [a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1])||1,w=limW(g0.w*g0.d/d),u=w/bw;vb=clampVb({w,x:g0.c[0]-((a[0]+b[0])/2-br.left)*u,y:g0.c[1]-((a[1]+b[1])/2-br.top)*u});move();return}
  const dx=ev.clientX-g0.x,dy=ev.clientY-g0.y;if(Math.abs(dx)+Math.abs(dy)>7)g0.moved=true;
  if(g0.moved){follow=false;userMoved=true;const u=k();vb.x=g0.vb.x-dx*u;vb.y=g0.vb.y-dy*u;clampVb();g0.v.push([performance.now(),ev.clientX,ev.clientY]);if(g0.v.length>6)g0.v.shift();move()}});
function glide(v){if(calm.matches||v.length<2)return;const a=v[0],b=v[v.length-1],dt=b[0]-a[0];if(dt<5||performance.now()-b[0]>60)return;let vx=(b[1]-a[1])/dt,vy=(b[2]-a[2])/dt;if(Math.hypot(vx,vy)<.15)return;let l=performance.now();
  const st=()=>{const n=performance.now(),d=Math.min(40,n-l);l=n;const f=Math.exp(-d/220),u=k();vb.x-=vx*d*u;vb.y-=vy*d*u;vx*=f;vy*=f;clampVb();const on=Math.hypot(vx,vy)>.02;if(!on)full=true;paintNow();anim=on?requestAnimationFrame(st):0};anim=requestAnimationFrame(st)}
function endPtr(ev){if(!ptrs.has(ev.pointerId))return;ptrs.delete(ev.pointerId);
  if(ptrs.size==1&&g0&&g0.pinch){const [a]=[...ptrs.values()];g0={x:a[0],y:a[1],vb:{...vb},moved:true,v:[]};return}
  if(ptrs.size)return;const g=g0;g0=null;if(!g)return;if(g.moved){if(g.v)glide(g.v);return}
  const p=toMap(ev.clientX,ev.clientY);if(picking){setMyPos(...toLL(p[0],p[1]));return}
  if(g.el){tapMarker(g.el._g);return}
  const now=Date.now();if(now-lastTap<300){lastTap=0;zoomAt(.55,p[0],p[1],220);return}lastTap=now;tapMap(p[0],p[1])}
box.addEventListener('pointerup',endPtr);box.addEventListener('pointercancel',ev=>{ptrs.delete(ev.pointerId);if(!ptrs.size)g0=null});
box.addEventListener('wheel',ev=>{ev.preventDefault();const r=box.getBoundingClientRect();br={left:r.left,top:r.top};const p=toMap(ev.clientX,ev.clientY);zoomAt(ev.deltaY>0?1.18:.85,p[0],p[1])},{passive:false});
mk.addEventListener('click',ev=>{if(ev.detail===0){const e=ev.target.closest('.pm');if(e)tapMarker(e._g)}});// Tastatur und VoiceOver
function tapMarker(g){if(g.m.length==1){showPerson(g.m[0].p.id);return}
  const xs=g.m.map(m=>m.x),ys=g.m.map(m=>m.y);if(Math.hypot(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))>12)fitTo(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),20);else showBunch(g.m.map(m=>m.p.id))}
function segD(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l)):0;return Math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1])}
for(const w of WY){const xs=w.p.map(p=>p[0]),ys=w.p.map(p=>p[1]);w.bb=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]}
function wayAt(x,y,r,ok){let best=null,bd=r;for(const w of WY){if(x<w.bb[0]-bd||y<w.bb[1]-bd||x>w.bb[2]+bd||y>w.bb[3]+bd||ok&&!ok(w))continue;for(let j=1;j<w.p.length;j++){const d=segD([x,y],w.p[j-1],w.p[j]);if(d<bd){bd=d;best=w}}}return best}
function tapMap(x,y){const u=k();let best=null,bd=22;const t=(d,f)=>{if(d<bd){bd=d;best=f}},px=(a,b)=>Math.hypot(a-x,b-y)/u;
  t(px(HOTEL.x,HOTEL.y-22*u),()=>showPlace('HO'));if(layers.huts&&showHut(u))HUTS.forEach((h,i)=>t(px(h.x,h.y),()=>showHutCard(i)));
  for(const id in P)if(id!='HO'&&(P[id].t=='v'||sel==id||showSt(u)))t(px(P[id].x,P[id].y),()=>showPlace(id));
  if(best){best();return}const w=wayAt(x,y,16*u,w=>w.c!='free'||layers.free);if(w)showWay(w.i);else if(card)closeCard()}
function sizeCanvas(){const W=box.clientWidth,H=innerHeight,q=Math.min(devicePixelRatio||1,3);if(cvM._w==W&&cvM._h==H&&dpr==q)return;dpr=q;for(const c of [cvR,cvM]){c._w=W;c._h=H;const w=W+2*OV,h=H+2*OV;c.width=Math.round(w*q);c.height=Math.round(h*q);c.style.width=w+'px';c.style.height=h+'px'}full=true;relKey=''}
function measure(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const cx=vb.x+vb.w/2,cy=vb.y+vb.h/2,u=k();bw=w;bh=h;sizeCanvas();box.classList.toggle('tiny',h<240);if(!userMoved)homeView(0);else if(!anim)vb=clampVb({w:u*bw,x:cx-u*bw/2,y:cy-u*bh/2});move()}
let follow=false;
$('#zme').onclick=()=>{if(mine.la==null){if(!ART&&!gpsOn){startGps();return}startPick();return}const [x,y]=toXY(mine.la,mine.lo);follow=gpsOn;focusOn(x,y,240)};

// Höhenprofil entlang einer Linienfolge [[pts,typ],...]
function profile(parts){const Q=[];let acc=0;for(const [p,t] of parts)for(let j=0;j<p.length;j++){if(Q.length&&j)acc+=dist(p[j-1],p[j]);Q.push([acc,elev(p[j][0],p[j][1]),t])}
  if(Q.length<2)return '';const mx=acc||1,hs=Q.map(p=>p[1]),lo=Math.min(...hs),hi=Math.max(...hs),rg=Math.max(50,hi-lo);
  const X=d=>d/mx*1000,Y=h=>190-(h-lo)/rg*170;let segs='';
  for(let j=1;j<Q.length;j++){const a=Q[j-1],b=Q[j];segs+=`<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${COL[b[2]]}" stroke-width="3" ${b[2]=='lift'?'stroke-dasharray="6 5"':''} vector-effect="non-scaling-stroke" stroke-linecap="round"/>`}
  const area=`<path d="M0 200 ${Q.map(p=>`L${X(p[0])} ${Y(p[1])}`).join(' ')} L1000 200Z" fill="var(--tint)" opacity=".08"/>`;
  return `<div class="prof"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-label="Höhenprofil">${area}${segs}</svg><div class="pl"><span>${nf(lo)} m tiefster Punkt</span><span>${nf(mx/1000,1)} km</span><span>${nf(hi)} m höchster Punkt</span></div></div>`}
const stTxt=w=>{const s=status(w);return s=='open'?'<b class="st-open">● geöffnet</b>':s=='closed'?'<b class="st-closed">● geschlossen</b>':''};

// Detail-Karten
function setCard(html){const el=$('#cardSlot');el.innerHTML=html;el._h=html;$('#scroll').scrollTop=0;const c=$('#cx');if(c)c.onclick=closeCard}
function closeCard(){card=null;sel=null;selW=null;setCard('');drawLines();drawBase()}
function waysAt(id){const p=P[id],R=p.t=='v'?450:220,up=[],down=[],seen=new Set();
  for(const w of WY){if(w.c=='lift'){if(dist(w.p[0],[p.x,p.y])<R)up.push(w);continue}if(w.c=='free'&&!layers.free)continue;
    if(dist(w.p[0],[p.x,p.y])<R&&elev(...w.p[0])>elev(...w.p[w.p.length-1])){const key=label(w);if(seen.has(key))continue;seen.add(key);down.push(w)}}return {up,down}}
function showPlace(id){if(id=='HO')return showHotel();sel=id;selW=null;card={type:'n',id};const n=P[id];const {up,down}=waysAt(id);
  setCard(`<div class="card"><h2>${esc(n.n)}<button class="x" id="cx" aria-label="Schließen">✕</button></h2><p>${nf(n.h)} m${n.t=='v'?' · Ort':n.t=='x'?' · Übergang':' · Station'}</p>
  ${up.length||down.length?`<div class="list plain" style="background:var(--card2);margin-bottom:10px">${up.map(w=>`<button class="item chev" data-sw="${w.i}"><i class="dot d-lift"></i><span class="txt">${esc(label(w))}<span class="sub">${LT[w.l]||'Lift'} · ${nf(w.m/1000,1)} km ${stTxt(w)}</span></span></button>`).join('')}${down.slice(0,8).map(w=>`<button class="item chev" data-sw="${w.i}"><i class="dot d-${w.c=='free'?'route':w.c}"></i><span class="txt">${esc(label(w))}${w.r?' ('+esc(w.r)+')':''}<span class="sub">${FL[w.c]} ${stTxt(w)}</span></span></button>`).join('')}</div>`:''}
  <div class="acts"><button data-a="from">${ICO.from}Start</button><button data-a="to">${ICO.to}Ziel</button><button data-a="me">${ICO.pin}Ich bin hier</button><button data-a="meet">${ICO.flag}Treffpunkt</button></div></div>`);
  sizeNeedMap();drawLines();drawBase()}
const fmtD=m=>m<1000?Math.round(m/10)*10+' m':nf(m/1000,1)+' km';
function showHotel(){sel='HO';selW=null;card={type:'n',id:'HO'};const d=mine.la!=null?' · '+fmtD(dist(toXY(mine.la,mine.lo),[HOTEL.x,HOTEL.y]))+' von dir':'';
  setCard(`<div class="card"><h2><span class="ico" style="background:var(--hotel)">${ICO.bed}</span>${esc(HOTEL.n)}<button class="x" id="cx" aria-label="Schließen">✕</button></h2><p>Unser Hotel · ${esc(HOTEL.adr)} · ${nf(P.HO.h)} m${d}</p>
  <div class="acts"><button data-a="to">${ICO.to}Hinfahren</button><button data-a="me">${ICO.pin}Ich bin hier</button><button data-a="meet">${ICO.flag}Treffpunkt</button><a class="actl" href="tel:${HOTEL.tel}">${ICO.phone}Anrufen</a></div></div>`);
  sizeNeedMap();drawLines();drawBase()}
function showHutCard(i){const h=HUTS[i];sel=null;selW=null;card={type:'h',i};let d='';if(mine.la!=null){const m=dist(toXY(mine.la,mine.lo),[h.x,h.y]);d=' · '+(m<1000?Math.round(m/10)*10+' m':nf(m/1000,1)+' km')+' von dir'}
  setCard(`<div class="card"><h2>${esc(h.n)}<button class="x" id="cx" aria-label="Schließen">✕</button></h2><p>${esc(h.d)} · ${nf(elev(h.x,h.y))} m${d}</p>
  <div class="acts"><button data-a="to">${ICO.to}Hinfahren</button><button data-a="me">${ICO.pin}Ich bin hier</button><button data-a="meet">${ICO.flag}Treffpunkt</button></div></div>`);
  sizeNeedMap();drawLines();drawBase()}
function showWay(i){const w=WY[i];sel=null;selW=i;card={type:'w',i};
  // gleiche Piste (Name oder Nummer) zusammenfassen
  const same=w.c=='lift'?[w]:WY.filter(x=>x.c==w.c&&(w.r?x.r==w.r:(w.n&&x.n==w.n))||x==w);const m=same.reduce((a,x)=>a+x.m,0);
  const hs=same.flatMap(x=>[elev(...x.p[0]),elev(...x.p[x.p.length-1])]),hd=Math.max(...hs)-Math.min(...hs);
  const a=w.p[0],b=w.p[w.p.length-1],pa=nearestPlace(...a),pb=nearestPlace(...b);const grad=Math.round(Math.abs(elev(...a)-elev(...b))/Math.max(1,w.m)*100);
  setCard(`<div class="card"><h2><i class="dot d-${w.c=='free'?'route':w.c}" style="width:14px;height:14px"></i>${esc(label(w))}${w.r?' <span style="color:var(--mute);font-weight:500">'+esc(w.r)+'</span>':''}<button class="x" id="cx" aria-label="Schließen">✕</button></h2>
  <p>${w.c=='lift'?(LT[w.l]||'Lift'):FL[w.c]+(w.c=='route'?' · nicht präpariert, nicht kontrolliert':w.c=='free'?' · ungesichert':'')} ${stTxt(w)||(LIVE&&w.c!='free'?'· Status unbekannt':'')}</p>
  <div class="stats"><div><b>${nf(m/1000,1)} km</b><span>${w.c=='lift'?'Länge':'Länge gesamt'}</span></div><div><b>${nf(hd)} m</b><span>${w.c=='lift'?'hinauf':'Höhenunterschied'}</span></div><div><b>${w.c=='lift'?Math.round(3+w.m/250)+' Min.':grad+' %'}</b><span>${w.c=='lift'?'mit Wartezeit':'Ø Gefälle hier'}</span></div></div>
  ${w.c=='lift'?'':profile([[w.p,w.c]])}
  <div class="acts" style="margin-top:8px"><button data-a="from" data-n="${pa}">${ICO.from}Start: ${esc(P[pa].n)}</button><button data-a="to" data-n="${pb}">${ICO.to}Ziel: ${esc(P[pb].n)}</button></div></div>`);
  sizeNeedMap();drawLines();drawBase()}
// Person: wo, wie aktuell, wie weit, und was man tun kann
const findP=id=>visiblePeople().find(p=>p.id==id);
function personHtml(p){const st=pState(p),r=!p.self&&p.la!=null&&rel(p),out=p.la!=null&&!onMap(p);
  return `<div class="card"><h2>${avatar(p)}<span style="flex:1">${esc(p.name)}${p.self?' (du)':''}</span><button class="x" id="cx" aria-label="Schließen">✕</button></h2>
  <p>${p.la!=null?esc(where(p))+'<br>':''}${stBadge(p,st)}${r?r.d<60?' · bei dir':` · ${fmtD(r.d)} Luftlinie, Richtung ${r.dir}`:''}</p>
  ${st=='old'?`<p>Das ist der letzte bekannte Standort. ${p.self?'Schalte GPS ein, um ihn zu aktualisieren.':ART||grpConn?esc(p.name)+' hat die App gerade nicht offen oder kein Netz.':'Du hast gerade keine Verbindung zur Gruppe.'}</p>`:''}
  ${p.self?`<div class="acts"><button data-p="hotel">${ICO.to}Zum Hotel</button><button data-p="meet">${ICO.flag}Treffpunkt hier</button></div>`:p.la!=null&&!out?`<div class="acts"><button data-p="route">${ICO.to}Route dorthin</button><button data-p="meet">${ICO.flag}Treffpunkt hier</button><button data-p="zoom">${ICO.from}Auf der Karte</button></div>`:''}</div>`}
function showPerson(id,zoom=true){const p=findP(id);if(!p)return;const had=sel||selW!=null;sel=null;selW=null;card={type:'p',id};setCard(personHtml(p));if(had){drawLines();drawBase()}if(p.la!=null&&onMap(p)&&zoom){const [x,y]=toXY(p.la,p.lo);sizeNeedMap(()=>focusOn(x,y,Math.min(vb.w,280)))}}
function showBunch(ids){const ps=ids.map(findP).filter(Boolean);sel=null;selW=null;card={type:'b',ids};setCard(`<div class="card"><h2><span style="flex:1">${ps.length} Personen hier</span><button class="x" id="cx" aria-label="Schließen">✕</button></h2><p>${esc(where(ps[0]))}</p><div class="list plain" style="background:var(--card2)">${ps.map(p=>`<button class="item chev" data-pp="${esc(p.id)}">${avatar(p)}<span class="txt">${esc(p.name)}${p.self?' (du)':''}<span class="sub">${stBadge(p,pState(p))}</span></span></button>`).join('')}</div></div>`);sizeNeedMap()}
$('#cardSlot').addEventListener('click',ev=>{const pp=ev.target.closest('[data-pp]');if(pp){showPerson(pp.dataset.pp);return}
  const pa=ev.target.closest('[data-p]');if(!pa||!card||card.type!='p')return;const p=findP(card.id),a=pa.dataset.p;if(!p||p.la==null)return;
  if(a=='hotel'){closeCard();$('#tHotel').click()}else if(a=='route'){closeCard();routeTo(p)}else if(a=='zoom'){const [x,y]=toXY(p.la,p.lo);sizeNeedMap(()=>focusOn(x,y,160))}
  else if(a=='meet'){if(!me.name){closeCard();showTab('gruppe');return}closeCard();setMeet(p.self?'bei '+me.name:'bei '+p.name,p.la,p.lo);toast('Treffpunkt gesetzt')}});
$('#cardSlot').addEventListener('click',ev=>{const sw=ev.target.closest('[data-sw]');if(sw){showWay(+sw.dataset.sw);return}
  const b=ev.target.closest('[data-a]');if(!b||!card)return;const a=b.dataset.a;
  let id,la,lo,name;if(card.type=='n'){id=card.id;la=P[id].la;lo=P[id].lo;name=P[id].n}else if(card.type=='h'){const h=HUTS[card.i];id=nearestPlace(h.x,h.y);la=h.la;lo=h.lo;name=h.n}else{id=b.dataset.n;la=P[id].la;lo=P[id].lo;name=P[id].n}
  if(a=='me'){closeCard();if(!me.name){pendingPos=[la,lo];showTab('gruppe');return}setMyPos(la,lo);return}
  if(a=='meet'){closeCard();if(!me.name){showTab('gruppe');return}setMeet(name,la,lo);showTab('gruppe');return}
  if(a=='to'&&!$('#from').value&&mine.la!=null){$('#from').value=nearestPlace(...toXY(mine.la,mine.lo))}
  $('#'+a).value=id;closeCard();showTab('route');calc()});

// Suche
function searchIndex(){const r=[{k:'n',id:'HO',n:HOTEL.n,s:'Unser Hotel · Zürs 264',c:'var(--hotel)',i:ICO.bed}];for(const id in P)if(id!='HO')r.push({k:'n',id,n:P[id].n,s:(P[id].t=='v'?'Ort':'Station')+' · '+nf(P[id].h)+' m',c:'#636366',i:ICO.mtn});
  HUTS.forEach((h,i)=>r.push({k:'h',id:i,n:h.n,s:'Hütte · '+h.d,c:'var(--hut)',i:ICO.hut}));
  const seen=new Set();for(const w of WY){if(!w.n&&!w.r)continue;const key=w.c+'|'+label(w)+'|'+w.r;if(seen.has(key))continue;seen.add(key);
    r.push({k:'w',id:w.i,n:label(w)+(w.r&&w.c!='lift'?' ('+w.r+')':''),s:(w.c=='lift'?(LT[w.l]||'Lift'):FL[w.c]),c:w.c=='lift'?'var(--lift)':COL[w.c],i:w.c=='lift'?ICO.lift:ICO.ski})}return r}
let IDX=null;
$('#q').addEventListener('input',()=>{const q=norm($('#q').value.trim());if(!q){$('#results').innerHTML='';return}
  IDX=IDX||searchIndex();const hits=IDX.filter(x=>norm(x.n).includes(q)||norm(x.s).includes(q)).sort((a,b)=>norm(a.n).indexOf(q)-norm(b.n).indexOf(q)).slice(0,10);
  $('#results').innerHTML=hits.length?`<div class="list" style="margin:6px 0">${hits.map((x,j)=>`<button class="item chev" data-r="${j}"><span class="ico" style="background:${x.c}">${x.i}</span><span class="txt">${esc(x.n)}<span class="sub">${esc(x.s)}</span></span></button>`).join('')}</div>`:'<p class="foot">Nichts gefunden.</p>';
  $('#results')._h=hits});
$('#results').onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b)return;const x=$('#results')._h[+b.dataset.r];$('#q').value='';$('#results').innerHTML='';
  if(x.k=='n'){showPlace(x.id);setTimeout(()=>focusOn(P[x.id].x,P[x.id].y,300),330)}else if(x.k=='h'){showHutCard(x.id);setTimeout(()=>focusOn(HUTS[x.id].x,HUTS[x.id].y,260),330)}else{showWay(x.id);setTimeout(()=>fitPts(WY[x.id].p),330)}};
function fitPts(ps){const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]);fitTo(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),50)}
const LAY={huts:'Hütten',people:'Gruppe',tracks:'Spuren',free:'Freeride'};
function drawLayers(){$('#layers').innerHTML=Object.keys(LAY).map(k=>`<button class="chip" data-l="${k}" aria-pressed="${!!layers[k]}">${layers[k]?'✓ ':''}${LAY[k]}</button>`).join('')}
$('#layers').onclick=ev=>{const b=ev.target.closest('[data-l]');if(!b)return;layers[b.dataset.l]=!layers[b.dataset.l];store.set('layers',layers);drawLayers();drawAll()};

// Sheet: stufenlos ziehbar, Größe je Tab gemerkt
const DEF={heute:.62,karte:.34,route:.56,gruppe:.6,mehr:1,notfall:1};let frac=.5,sizes=store.get('sizes',{});
const avail=()=>innerHeight-($('nav').offsetHeight||56);
function applyFrac(f){frac=Math.max(.16,Math.min(1,f));const h=frac>=.97?avail():Math.round(frac*innerHeight);document.documentElement.style.setProperty('--sheet',h+'px');$('#sheet').classList.toggle('full',frac>=.97)}
const tabFrac=t=>sizes[t]??DEF[t];
function sizeNeedMap(refit){if(frac>.64)applyFrac(.58);if(refit)setTimeout(refit,340)}
let pendingPos=null,gd=null;
$('#grab').addEventListener('pointerdown',ev=>{gd={y:ev.clientY,h:$('#sheet').offsetHeight,moved:false};try{$('#grab').setPointerCapture(ev.pointerId)}catch(e){}});
$('#grab').addEventListener('pointermove',ev=>{if(!gd)return;const dy=gd.y-ev.clientY;if(Math.abs(dy)>4)gd.moved=true;if(!gd.moved)return;$('#sheet').classList.add('drag');$('#mapbox').classList.add('drag');applyFrac((gd.h+dy)/innerHeight)});
function endGrab(){if(!gd)return;const g=gd;gd=null;$('#sheet').classList.remove('drag');$('#mapbox').classList.remove('drag');
  if(!g.moved)applyFrac(frac>=.97?Math.min(tabFrac(tab)<.97?tabFrac(tab):.5,.9):1);else{sizes[tab]=frac>=.97?1:frac;store.set('sizes',sizes)}clampVb();setVb();soon()}
$('#grab').addEventListener('pointerup',endGrab);$('#grab').addEventListener('pointercancel',endGrab);
$('#grab').addEventListener('keydown',ev=>{if(ev.key=='ArrowUp'||ev.key=='ArrowDown'){ev.preventDefault();applyFrac(frac+(ev.key=='ArrowUp'?.05:-.05));sizes[tab]=frac;store.set('sizes',sizes)}});
addEventListener('resize',()=>applyFrac(frac));
$('#resetSize').onclick=()=>{sizes={};store.set('sizes',sizes);store.set('side',400);applySide(400);applyFrac(tabFrac(tab))};
let side=store.get('side',400);const applySide=w=>{side=Math.max(300,Math.min(innerWidth*.7,w));document.documentElement.style.setProperty('--side',side+'px')};applySide(side);
{const sp=$('#split');let sd=null;
 sp.addEventListener('pointerdown',ev=>{sd={x:ev.clientX,w:side};try{sp.setPointerCapture(ev.pointerId)}catch(e){};$('#mapbox').classList.add('drag')});
 sp.addEventListener('pointermove',ev=>{if(sd)applySide(sd.w+ev.clientX-sd.x)});
 const end=()=>{if(!sd)return;sd=null;store.set('side',side);$('#mapbox').classList.remove('drag');clampVb();setVb();soon()};sp.addEventListener('pointerup',end);sp.addEventListener('pointercancel',end);
 sp.addEventListener('keydown',ev=>{if(ev.key=='ArrowLeft'||ev.key=='ArrowRight'){applySide(side+(ev.key=='ArrowRight'?30:-30));store.set('side',side);soon()}})}

// Routing über das echte Pistennetz
const opts='<option value="HO">🏨 Hotel Ulli</option>'+Object.keys(P).filter(k=>k!='HO').sort((a,b)=>P[a].n.localeCompare(P[b].n,'de')).map(k=>`<option value="${k}">${esc(P[k].n)}</option>`).join('');
$('#from').innerHTML='<option value="">Wählen</option>'+opts;$('#to').innerHTML='<option value="">Wählen</option>'+opts;
function drawFilters(){$('#filters').innerHTML=['blue','red','black','route'].map(t=>`<button class="chip" data-f="${t}" aria-pressed="${!!allow[t]}"><i class="dot d-${t}"></i>${FL[t]}</button>`).join('')+(LIVE?`<button class="chip" data-f="open" aria-pressed="${onlyOpen}">${onlyOpen?'✓ ':''}Nur Geöffnetes</button>`:'')}
$('#filters').onclick=ev=>{const b=ev.target.closest('[data-f]');if(!b)return;const t=b.dataset.f;if(t=='open'){onlyOpen=!onlyOpen;store.set('onlyOpen',onlyOpen)}else{allow[t]=!allow[t];store.set('allow',allow)}drawFilters();calc()};
const RANK={blue:0,red:1,black:2,route:3,free:4};
function mergeLegs(L){const out=[];for(const x of L){const p=out[out.length-1];if(p&&x.t!='lift'&&x.t!='walk'&&p.t!='lift'&&p.t!='walk'&&(!x.n.trim()||x.n==p.n)){p.p=p.p.concat(x.p.slice(1));p.m+=x.m;p.min+=x.min;p.dn+=x.dn;x.w.forEach(i=>p.w.includes(i)||p.w.push(i));if(RANK[x.t]>RANK[p.t])p.t=x.t;continue}out.push({...x,w:x.w.slice()})}
  for(let i=out.length-2;i>=0;i--){const x=out[i],n=out[i+1];if(x.t!='lift'&&x.t!='walk'&&!x.n.trim()&&n.t!='lift'&&n.t!='walk'){n.p=x.p.concat(n.p.slice(1));n.m+=x.m;n.min+=x.min;n.dn+=x.dn;x.w.forEach(j=>n.w.includes(j)||n.w.push(j));out.splice(i,1)}}return out}
function path(a,b,al){return ENG.route(a,b,al,closedFn())}
const ALL={blue:1,red:1,black:1,route:1};
function multi(wps,al){let r=[];for(let i=0;i<wps.length-1;i++){const p=path(wps[i],wps[i+1],al);if(!p)return null;r=r.concat(p)}return mergeLegs(r)}
function summary(r){let m=0,min=0,dn=0,lifts=0;const kinds=new Set();for(const L of r){min+=L.min;if(L.t=='lift')lifts++;else if(L.t!='walk'){m+=L.m;dn+=L.dn;kinds.add(L.t=='free'?'route':L.t)}}return {m,min,dn,lifts,kinds}}
const fmtMin=m=>{m=Math.max(5,Math.round(m/5)*5);return m<60?m+' Min.':Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' h'};
function showRoute(r,title){route=r||[];routeTitle=title||'';drawLines();
  if(!route.length){$('#routeOut').innerHTML='';return}
  const s=summary(route),hard=['route','black','red','blue'].find(t=>s.kinds.has(t));const cl=route.filter(L=>L.w.some(i=>isClosed(WY[i])));
  $('#routeOut').innerHTML=`<p class="sec">${esc(title)}</p><div class="stats"><div><b>${nf(s.m/1000,1)} km</b><span>Piste</span></div><div><b>${nf(s.dn)} m</b><span>bergab</span></div><div><b>${fmtMin(s.min)}</b><span>${s.lifts} ${s.lifts==1?'Lift':'Lifte'}</span></div></div>
  <div class="card" style="margin-top:8px;padding:10px 12px 6px">${profile(route.map(L=>[L.p,L.t]))}</div>
  ${cl.length?`<p class="foot" style="color:var(--red)">Laut Live-Status geschlossen: ${cl.map(L=>esc(L.n)).join(', ')}</p>`:''}
  ${hard?`<p class="foot">Schwierigste Stelle: <i class="dot d-${hard}"></i> ${FL[hard]}${hard=='route'?' · nur mit Erfahrung und bei sicheren Verhältnissen':''}</p>`:''}
  <p class="sec">Schritt für Schritt</p><div class="list plain">${route.map((L,i)=>`<button class="item chev" data-st="${i}"><i class="dot d-${L.t=='free'?'route':L.t=='walk'?'lift':L.t}" ${L.t=='walk'?'style="background:#8e8e93"':''}></i><span class="txt">${esc(L.n||FL[L.t])}${L.r&&L.t!='lift'?' ('+esc(L.r)+')':''}<span class="sub">${L.t=='lift'?(L.down?'Lift hinunter':'Lift hinauf')+' · '+nf(L.m/1000,1)+' km':L.t=='walk'?'zu Fuß · '+Math.round(L.m/10)*10+' m':FL[L.t]+' · '+nf(L.m/1000,1)+' km · '+nf(L.dn)+' m bergab'}</span></span></button>`).join('')}</div>
  <button class="btn plainb" id="fitRoute">Ganze Route auf der Karte</button><button class="btn danger" id="clearRoute">Route ausblenden</button>
  <p class="foot">Pistenverläufe aus OpenStreetMap. Zeit ohne Pausen: Lift mit 3 Min. Wartezeit, gemütliches Tempo.${LIVE&&onlyOpen?' Gesperrte Lifte und Pisten werden umfahren.':''}</p>`;
  $('#clearRoute').onclick=()=>showRoute([]);$('#fitRoute').onclick=()=>sizeNeedMap(fitRoute);sizeNeedMap(fitRoute)}
$('#routeOut').addEventListener('click',ev=>{const b=ev.target.closest('[data-st]');if(b){const L=route[+b.dataset.st];sizeNeedMap(()=>fitPts(L.p))}});
function fitRoute(){if(route.length)fitPts(route.flatMap(L=>L.p))}
function calc(){const a=$('#from').value,b=$('#to').value;
  if(!a||!b){route=[];drawLines();$('#routeOut').innerHTML='<p class="foot">Wähle Start und Ziel, oder tippe auf der Karte auf einen Ort.</p>';return}
  if(a==b){route=[];drawLines();$('#routeOut').innerHTML=`<p class="foot">${a=='HO'?'Du bist schon beim Hotel Ulli.':'Start und Ziel sind gleich.'}</p>`;return}
  const r=path(a,b,allow);if(!r){route=[];drawLines();const alt=ENG.route(a,b,ALL,closedFn());const alt2=alt?null:ENG.route(a,b,ALL,null);
    $('#routeOut').innerHTML=`<p class="foot" style="color:var(--red)">Mit deiner Auswahl gibt es keinen Weg.${alt?' Auf diesem Weg brauchst du: '+[...summary(alt).kinds].map(t=>FL[t]).join(', ')+'.':alt2?' Nur über gerade gesperrte Lifte oder Pisten erreichbar.':''}</p><p class="foot">Tipp: Zwischen Lech und Zürs fährt auch der Skibus.</p>`;return}
  showRoute(mergeLegs(r),P[a].n+' → '+P[b].n)}
$('#from').onchange=calc;$('#to').onchange=calc;
$('#swap').onclick=()=>{const a=$('#from').value;$('#from').value=$('#to').value;$('#to').value=a;calc()};
const PRESETS=[
{n:'Der Weiße Ring',d:'Der Klassiker um Lech und Zürs mit der Skiroute Madloch. Früh starten.',w:['LE','RK','ZU','SE','MJ','ZG','BM','ZH','OL','LE'],al:{blue:1,red:1,black:0,route:1}},
{n:'Genießer-Runde Zürs',d:'Zum Einfahren: blaue und rote Hänge rund um Zürs.',w:['ZU','SE','ZU','HB','ZU','TA','ZU'],al:{blue:1,red:1,black:0,route:0}},
{n:'Flexen-Ausflug',d:'Mit der Flexenbahn nach Alpe Rauz und hinauf zum Valfagehr, dann zurück nach Zürs.',w:['ZU','AR','VG','AR','ZU'],al:{blue:1,red:1,black:0,route:0}},
{n:'Gipfelsammler',d:'Muggengrat und Trittkopf. Mit schwarzen Abschnitten.',w:['ZU','MG','ZU','TK','ZU'],al:{blue:1,red:1,black:1,route:0}},
{n:'Oberlech gemütlich',d:'Breite blaue Hänge zwischen Lech, Oberlech und Kriegerhorn.',w:['LE','OL','KH','OL','SK','LE'],al:{blue:1,red:0,black:0,route:0}}];
let presetRoutes=[];
let presetsOk=false;
function needPresets(){if(!presetsOk){presetsOk=true;drawPresets()}}
function drawPresets(){presetRoutes=PRESETS.map(p=>multi(p.w,p.al));
  $('#presets').innerHTML=PRESETS.map((p,i)=>{const r=presetRoutes[i];if(!r)return `<div class="item"><span class="txt">${esc(p.n)}<span class="sub">Heute nicht möglich: Teile sind laut Live-Status geschlossen.</span></span></div>`;const s=summary(r);
  return `<button class="item chev" data-pr="${i}"><span class="txt">${esc(p.n)} ${[...s.kinds].map(t=>`<i class="dot d-${t}"></i>`).join(' ')}<span class="sub">${esc(p.d)}<br>${nf(s.m/1000,1)} km · ${nf(s.dn)} m bergab · ca. ${fmtMin(s.min)}</span></span></button>`}).join('')}
function openPreset(i){needPresets();$('#from').value='';$('#to').value='';if(!presetRoutes[i]){toast('Heute nicht möglich: Teile sind geschlossen.');return}showRoute(presetRoutes[i],PRESETS[i].n);setTimeout(()=>$('#routeOut').scrollIntoView({behavior:'smooth',block:'start'}),50)}
$('#presets').onclick=ev=>{const b=ev.target.closest('[data-pr]');if(b)openPreset(+b.dataset.pr)};

// Hütten
$('#huts').innerHTML=HUTS.map((h,i)=>`<button class="item chev" data-h="${i}"><span class="ico" style="background:var(--hut)">${ICO.hut}</span><span class="txt">${esc(h.n)}<span class="sub">${esc(h.d)} · ${nf(elev(h.x,h.y))} m</span></span><span class="val" data-hd="${i}"></span></button>`).join('');
$('#huts').onclick=ev=>{const b=ev.target.closest('[data-h]');if(!b)return;const i=+b.dataset.h,h=HUTS[i];showHutCard(i);sizeNeedMap(()=>focusOn(h.x,h.y,260))};
function hutDist(){for(const el of document.querySelectorAll('[data-hd]')){if(mine.la==null){el.textContent='';continue}const h=HUTS[+el.dataset.hd];const d=dist(toXY(mine.la,mine.lo),[h.x,h.y]);el.textContent=d<1000?Math.round(d/10)*10+' m':nf(d/1000,1)+' km'}}

// Skitag-Statistik aus der Spur und dem Höhenmodell
function dayStats(tr){let m=0,dn=0,lifts=0,runs=0,top=0,climb=0,mode='?';
  for(let i=0;i<tr.length;i++){const a=toXY(tr[i][0],tr[i][1]),h=elev(...a);top=Math.max(top,h);if(!i)continue;const b=toXY(tr[i-1][0],tr[i-1][1]),hb=elev(...b),d=dist(b,a),dh=hb-h;
    if(d>4000)continue;// Sprung (z. B. Bus oder GPS-Fehler)
    if(dh>0){m+=d;dn+=dh;if(mode!='down'&&dh>5){runs++;mode='down'}climb=0}else{climb+=-dh;if(climb>60&&mode!='up'){lifts++;mode='up'}}}
  return {m,dn,lifts,runs,top}}

// Sonne (astronomisch, ohne Berge)
function sun(date,lat,lon){const N0=Math.floor((date-new Date(date.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(N0-1);
  const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  const la=lat*Math.PI/180,ha=Math.acos(Math.cos(90.833*Math.PI/180)/(Math.cos(la)*Math.cos(de))-Math.tan(la)*Math.tan(de))*180/Math.PI;
  const base=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate());return [new Date(base+(720-4*(lon+ha)-eq)*6e4),new Date(base+(720-4*(lon-ha)-eq)*6e4)]}
const hm=d=>d.toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Vienna'});

// Gruppe
const DEMO=[{name:'Anna',color:'#ff2d55',r:0,o:0},{name:'Ben',color:'#34c759',r:1,o:.35},{name:'Clara',color:'#5856d6',r:4,o:.7}];
let demoT=0;
function along(r,f){const segs=r._s||(r._s=[]);if(!segs.length){let tot=0;for(const L of r){const p=L.p;for(let j=1;j<p.length;j++){const l=Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]);segs.push([p[j-1],p[j],l]);tot+=l}}r._t=tot}
  let d=f*r._t;const tr=[];for(const [a,b,l] of segs){tr.push(a);if(d<=l){const t=l?d/l:0;const q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];tr.push(q);return {q,tr,hd:bearing(a,b)}}d-=l}return {q:segs[segs.length-1][1],tr,hd:0}}
let demoC=null;
function demoPeople(){if(demoC&&demoC.k==demoT&&Date.now()-demoC.t<20000)return demoC.v;needPresets();const v=DEMO.map((d,j)=>{const r=presetRoutes[d.r]||presetRoutes[1];if(!r)return null;const {q,tr,hd}=along(r,(demoT/900+d.o)%1);const [la,lo]=toLL(q[0],q[1]);
  return {id:'demo-'+d.name,name:d.name,color:d.color,la,lo,hd:j==2?null:hd,sp:j==2?0:6,share:true,t:Date.now()-(j==2?25*6e4:60000*(j*2)),demo:true,tracks:{[today()]:tr.filter((_,i)=>i%4==0||i==tr.length-1).map(p=>toLL(p[0],p[1]))}}}).filter(Boolean);demoC={k:demoT,t:Date.now(),v};return v}
// Alle, auch wer nicht teilt (dann ohne Standort)
function visiblePeople(){let ps=people.filter(p=>p.id!=me.id&&(p.la!=null||Date.now()-p.t<7*864e5)&&Date.now()-p.t<7*864e5||p.id!=me.id&&!p.t);ps=[{...mine,id:me.id,name:me.name||'Ich',color:me.color,share,self:true},...ps];if(demo)ps=ps.concat(demoPeople());return ps}
const LIVE_MS=10*6e4;
const pState=p=>p.share===false&&!p.self?'off':p.la==null?'none':Date.now()-p.t<LIVE_MS&&(p.self||p.demo||ART||grpConn)?'live':'old';
const ini=p=>[...(p.name||'?')][0].toUpperCase();
const avatar=p=>`<span class="ico av ${pState(p)=='live'?'':'dim'}" style="background:${esc(p.color)}">${esc(ini(p))}</span>`;
const stBadge=(p,st)=>st=='live'?`<b class="stl">● ${p.demo||!p.self&&Date.now()-p.t<9e4?'live':ago(p.t)}</b>`:st=='old'?`<span class="sto">zuletzt ${ago(p.t)}</span>`:st=='off'?'<span class="sto">Standort aus</span>':'<span class="sto">noch kein Standort</span>';
function nearWay(x,y){return wayAt(x,y,6,w=>w.c!='free')}
const wayName=w=>{const n=label(w);return w.c=='lift'?(/bahn|lift|jet/i.test(n)?n:'Lift '+n):/^(Piste|Skiroute|Skiweg|Verbindung)/.test(n)||/abfahrt/i.test(n)?n:(w.c=='route'?'Skiroute ':'Piste ')+n};
// Ort in Klartext
function where(p){if(p.la==null)return 'Noch kein Standort';const [x,y]=toXY(p.la,p.lo);
  if(!onMap(p))return 'außerhalb des Skigebiets';
  const h=' · '+nf(elev(x,y))+' m';if(dist([x,y],[HOTEL.x,HOTEL.y])<90)return 'am Hotel Ulli'+h;
  const hut=HUTS.find(q=>dist([x,y],[q.x,q.y])<70);if(hut)return 'bei '+hut.n+h;
  const id=nearestPlace(x,y,k=>k!='HO'),d=dist([x,y],[P[id].x,P[id].y]);const w=nearWay(x,y);
  if(d<(w?120:250))return (P[id].t=='v'?'in ':'bei ')+P[id].n+h;
  if(P[id].t=='v'&&d<500&&!w)return 'in '+P[id].n+h;
  return (w?wayName(w)+', ':'')+'nahe '+P[id].n+h}
const agoS=t=>{const m=Math.round((Date.now()-t)/6e4);return m<60?m+' Min.':m<1440?Math.round(m/60)+' Std.':'>1 Tag'};
function ago(t){if(!t)return '';const m=Math.round((Date.now()-t)/60000);return m<1?'gerade eben':m<60?`vor ${m} Min.`:m<1440?`vor ${Math.round(m/60)} Std.`:'vor über einem Tag'}
const note=t=>{$('#syncNote').textContent=t};
// Teilen-Status: immer sichtbar, ein Tipp zum Starten oder Stoppen
let gpsState='off';
function shareInfo(){if(!me.name)return {c:'',t:'Du bist noch nicht dabei',s:'Name und Farbe wählen',b:'Los',a:'setup'};
  if(!ART&&!grp)return {c:'',t:me.name,s:'Noch in keiner Skigruppe',b:'',a:''};
  if(!share)return {c:'off',t:'Du teilst nichts',s:'Die anderen sehen dich nicht',b:'Teilen',a:'on'};
  if(ART)return mine.la==null?{c:'',t:'Noch kein Standort',s:'Tippe auf die Karte, wo du bist',b:'Setzen',a:'pick'}:{c:'on',t:'Dein Standort ist sichtbar',s:'gesetzt '+ago(mine.t),b:'Stoppen',a:'off'};
  if(gpsState=='denied')return {c:'bad',t:'Kein Zugriff auf den Standort',s:'Die anderen sehen dich nicht live',b:'',a:''};
  if(!gpsOn)return mine.la!=null&&Date.now()-mine.t<LIVE_MS?{c:'on',t:'Dein Standort ist sichtbar',s:'von Hand gesetzt '+ago(mine.t),b:'Stoppen',a:'off'}:{c:'',t:'Dein GPS ist aus',s:'Die anderen sehen dich nicht live',b:'',a:''};
  if(gpsState!='ok')return {c:'wait',t:gpsState=='weak'?'GPS-Signal ist ungenau':'Suche GPS-Signal …',s:'Im Freien klappt es am besten',b:'Stoppen',a:'off'};
  if(!grpConn)return {c:'wait',t:navigator.onLine?'Verbinde mit der Gruppe …':'Kein Netz',s:'Dein Standort wird danach gesendet',b:'Stoppen',a:'off'};
  return {c:'on',t:'Du teilst live',s:'solange die App offen ist',b:'Stoppen',a:'off'}}
function setShare(v){share=v;store.set('share',share);saveMine(true);drawPeople();drawDyn();toast(v?'Dein Standort wird geteilt':ART||grpConn?'Teilen gestoppt':'Gestoppt. Die anderen sehen es, sobald du Netz hast')}
function shareAct(a){if(a=='setup'){showTab('gruppe');showSetup()}else if(a=='on'){setShare(true);if(!ART&&!gpsOn)startGps()}else if(a=='off')setShare(false);else if(a=='pick')startPick();else if(a=='gps')startGps()}
const ORDER={live:0,old:1,off:2,none:3};
function whoHtml(max){const i=shareInfo(),all=visiblePeople().filter(p=>!p.self).map(p=>({p,st:pState(p),r:rel(p)})).sort((a,b)=>ORDER[a.st]-ORDER[b.st]||(a.r&&b.r?a.r.d-b.r.d:0)||b.p.t-a.p.t),ps=all.slice(0,max);
  return `<div class="item shr ${i.c}"><span class="ico av" style="background:${esc(me.color)}">${esc(ini(me.name?me:{name:'Ich'}))}</span><span class="txt">${i.t}<span class="sub">${mine.la!=null&&i.c=='on'?esc(where(mine))+' · ':''}${i.s}</span></span>${i.b?`<button class="mini" data-sh="${i.a}">${i.b}</button>`:''}</div>`+
  ps.map(({p,st,r})=>`<button class="item who s-${st}" data-who="${esc(p.id)}">${avatar(p)}<span class="txt">${esc(p.name)}${p.demo?' · Demo':''}<span class="sub">${p.la!=null?esc(where(p)):st=='off'?'teilt den Standort nicht':'noch kein Standort'}</span>${p.la!=null?`<span class="sub">${stBadge(p,st)}${st=='live'&&p.sp>1.5?' · in Bewegung':''}</span>`:''}</span>${r&&onMap(p)?`<span class="ppd">${r.d<60?'<b>bei dir</b>':arrow(r.g)+`<b>${fmtD(r.d)}</b>`}</span>`:''}</button>`).join('')+
  (all.length>max?`<button class="item" data-who="*"><span class="txt" style="color:var(--tint)">Alle ${all.length} anzeigen</span></button>`:'')+
  (!all.length&&me.name&&(ART||grp)?`<div class="item"><span class="txt sub">Noch niemand sonst in der Gruppe. Lade deine Freunde ein.</span></div>`:'')}
const setHtml=(el,h)=>{if(el._h!==h){el._h=h;el.innerHTML=h}};
document.addEventListener('click',ev=>{const s=ev.target.closest('[data-sh]');if(s){shareAct(s.dataset.sh);return}const w=ev.target.closest('[data-who]');if(!w)return;if(w.dataset.who=='*')showTab('gruppe');else showPerson(w.dataset.who)});
// Nur zeichnen, was gerade zu sehen ist
function drawPeople(){
  if(tab=='heute')drawToday();
  if(tab=='gruppe'){if(!ART&&grp)drawTop($('#topGroup'));else setHtml($('#topGroup'),'');setHtml($('#people'),whoHtml(99));drawMeet($('#meetSlot'));drawDays()}
  if(tab=='notfall'&&mine.la!=null){$('#sosPos').textContent=where(mine);$('#sosCoord').textContent=`${mine.la.toFixed(5)}° N, ${mine.lo.toFixed(5)}° O · ${gpsOn?'GPS':'gesetzt'} ${ago(mine.t)}${mine.acc&&gpsOn?' · ±'+Math.round(mine.acc)+' m':''}`}
  if(tab=='mehr'){offlineState();hutDist();$('#meVal').textContent=me.name}
  if(card&&card.type=='p'){const p=findP(card.id);if(p){const h=personHtml(p),el=$('#cardSlot');if(el._h!=h){el._h=h;el.innerHTML=h;$('#cx').onclick=closeCard}}else closeCard()}
  $('#shareSw').checked=share;$('#demoSw').checked=demo}
function drawDays(){const ps=visiblePeople(),days=new Set([today()]);for(const p of ps)for(const d in (p.tracks||{}))if(/^\d{4}-\d\d-\d\d$/.test(d))days.add(d);
  setHtml($('#day'),[...days].sort().reverse().map(d=>`<option value="${d}">${d==today()?'Heute':new Date(d+'T12:00').toLocaleDateString('de',{weekday:'short',day:'numeric',month:'short'})}</option>`).join(''));if(!days.has(day))day=today();$('#day').value=day;
  const st=statsOf(day);setHtml($('#myStats'),`<div><b>${nf(st.m/1000,1)} km</b><span>bergab gefahren</span></div><div><b>${nf(st.dn)} m</b><span>Tiefenmeter</span></div><div><b>${st.runs} / ${st.lifts}</b><span>Abfahrten / Lifte</span></div>`)}
function drawMeet(el){if(!meet){setHtml(el,'');return}setHtml(el,`<div class="meet">${ICO.flag}<span style="flex:1"><b>Treffpunkt: ${esc(meet.name)}</b><span>von ${esc(meet.by)} · ${ago(meet.t)}</span></span><button data-mt="go">Route</button><button data-mt="del" aria-label="Treffpunkt entfernen">✕</button></div>${meetEtas()}`)}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-mt]');if(!b||!meet)return;if(b.dataset.mt=='del'){setMeet(null);return}routeTo(meet)});
let statC={};function statsOf(d){const tr=(mine.tracks||{})[d]||[],l=tr[tr.length-1],key=d+tr.length+(l?l[2]:'');if(statC.key!=key)statC={key,v:dayStats(tr)};return statC.v}
function drawToday(){const now=new Date();$('#dateLine').textContent=now.toLocaleDateString('de-AT',{weekday:'long',day:'numeric',month:'long'})+' · Zürs am Arlberg';
  const hr=now.getHours();$('#hello').textContent=(hr<11?'Guten Morgen':hr<17?'Servus':'Guten Abend')+(me.name?', '+me.name:'')+'!';
  const st=statsOf(today());$('#hKm').textContent=nf(st.m/1000,1)+' km';$('#hDn').textContent=nf(st.dn)+' m';$('#hRuns').textContent=st.runs;$('#hLifts').textContent=st.lifts;$('#hTop').textContent=st.top?nf(st.top)+' m':'–';$('#hero').classList.toggle('zero',!st.m&&!st.lifts);
  const [up,dn]=sun(now,P.ZU.la,P.ZU.lo);$('#sunRange').textContent='Sonne '+hm(up)+' – '+hm(dn);const left=dn-now;$('#sunLeft').textContent=left>0&&now>up?`noch ${Math.floor(left/36e5)} h ${Math.floor(left%36e5/6e4)} min hell`:now<up?'Sonnenaufgang heute '+hm(up):'Die Sonne ist untergegangen';
  drawTop($('#topCard'));setHtml($('#whoList'),whoHtml(5));setHtml($('#invToday'),!ART&&grp&&me.name?`<button class="btn ${people.some(p=>p.id!=me.id)?'plainb':''}" data-j="invite">${ICO.share}Freunde einladen</button>`:'');drawMeet($('#meetToday'));drawLastLift();
  {const d=mine.la!=null&&onMap(mine)?dist(toXY(mine.la,mine.lo),[HOTEL.x,HOTEL.y]):null;$('#hotelDist').textContent=d==null?'Zürs 264 · Route berechnen':d<90?'Du bist da':fmtD(d)+' Luftlinie · Route'};
  }
const showAll=()=>{const ps=visiblePeople().filter(p=>p.la!=null&&onMap(p)&&Date.now()-p.t<18*3600e3);sizeNeedMap(()=>{if(!ps.length){fitAll();return}const q=ps.map(p=>toXY(p.la,p.lo));fitTo(Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[0])),Math.max(...q.map(a=>a[1])),80)})};
$('#focusAll').onclick=showAll;$('#allToday').onclick=showAll;
let saving=false,again=false,lastPub=0,pubT=0,pubPos=null,lastTr=0,trN=-1,storeT=0;
// Für die Gruppe: heutige Spur plus zwei Vortage, ausgedünnt
function sharedTracks(){const out={};const ks=Object.keys(mine.tracks||{}).sort().slice(-3);for(const d of ks){let tr=mine.tracks[d];const N=d==today()?300:120;if(tr.length>N){const s=tr.length/N;tr=Array.from({length:N},(_,i)=>tr[Math.floor(i*s)]).concat([tr[tr.length-1]])}out[d]=tr.map(q=>[q[0],q[1],q[2]||0])}return out}
function flushMine(){clearTimeout(storeT);storeT=0;store.set('mine',mine)}
const keepMine=()=>{if(!storeT)storeT=setTimeout(flushMine,15000)};
addEventListener('pagehide',()=>{if(storeT)flushMine()});
async function saveMine(force){force?flushMine():keepMine();if(!db)return;
  if(!force){const iv=saver()?60000:15000,mv=pubPos&&mine.la!=null?dist(toXY(pubPos[0],pubPos[1]),toXY(mine.la,mine.lo)):1e9;
    if(mv<25&&Date.now()-lastPub<(saver()?300000:150000))return;// steht: nur ab und zu ein Lebenszeichen
    if(Date.now()-lastPub<iv){if(!pubT)pubT=setTimeout(()=>{pubT=0;saveMine(true)},iv-(Date.now()-lastPub));return}}
  clearTimeout(pubT);pubT=0;if(saving){again=true;return}saving=true;lastPub=Date.now();pubPos=mine.la!=null?[mine.la,mine.lo]:null;
  const o={name:me.name||'Ohne Name',color:me.color,la:share?mine.la:null,lo:share?mine.lo:null,t:mine.t||0,share};if(share&&mine.hd!=null)o.hd=mine.hd;if(share&&mine.sp!=null)o.sp=mine.sp;if(ART)o.tracks=share?(mine.tracks||{}):{};
  try{await db.doc('crew/'+me.id).set(o);
    if(!ART){const n=share?((mine.tracks||{})[today()]||[]).length:0;if(!share?trN!=0:n!=trN&&Date.now()-lastTr>300000){trN=n;lastTr=share?Date.now():0;await db.doc('crewtrack/'+me.id).set(share?{tracks:sharedTracks()}:null)}}
    if(ART)note('✓ Für die Gruppe sichtbar'+(share?'':' (Standort verborgen)'))}
  catch(e){note(e&&e.code=='invalid_argument'?'Nur Leserechte: Bitte Timo, dich als Mitwirkenden einzuladen.':'Senden fehlgeschlagen. Es wird beim nächsten Standort erneut versucht.')}
  saving=false;if(again){again=false;saveMine(true)}}
function addTrackPoint(la,lo,force){const d=today();mine.tracks=mine.tracks||{};const tr=mine.tracks[d]||(mine.tracks[d]=[]);const last=tr[tr.length-1];
  if(!force&&last){const dd=dist(toXY(last[0],last[1]),toXY(la,lo));if(dd<20&&Date.now()-(last[2]||0)<120000)return}
  if(!last||last[0]!=la||last[1]!=lo)tr.push([la,lo,Date.now()]);if(tr.length>3000)tr.splice(0,tr.length-3000);
  const keys=Object.keys(mine.tracks).sort();while(keys.length>14)delete mine.tracks[keys.shift()]}
function setMyPos(la,lo){picking=false;$('#hint').classList.remove('on');la=+la.toFixed(5);lo=+lo.toFixed(5);addTrackPoint(la,lo,true);
  mine.la=la;mine.lo=lo;mine.t=Date.now();mine.acc=null;mine.hd=null;mine.sp=null;day=today();saveMine(true);drawPeople();drawDyn();toast('Standort gesetzt: '+where(mine))}
async function setMeet(name,la,lo){meet=name?{name,la,lo,by:me.name,t:Date.now()}:null;drawPeople();drawDyn();if(!db)return;
  try{await db.doc('crewmeta/meet').set(meet?{...meet}:{name:null})}catch(e){note('Treffpunkt konnte nicht geteilt werden.')}}
function startPick(){if(!me.name){showTab('gruppe');return}if(gpsOn&&mine.la!=null){const [x,y]=toXY(mine.la,mine.lo);focusOn(x,y,240);toast('GPS ist an: '+where(mine));return}picking=true;$('#hint').querySelector('span').textContent='Tippe, wo du gerade bist';$('#hint').classList.add('on');if(frac>.5)applyFrac(.3)}
$('#setPos').onclick=startPick;$('#qPos').onclick=()=>!ART&&!gpsOn?startGps():startPick();
$('#hintX').onclick=()=>{picking=false;$('#hint').classList.remove('on')};
$('#shareSw').onchange=ev=>setShare(ev.target.checked);
$('#demoSw').onchange=ev=>{demo=ev.target.checked;store.set('demo2',demo);drawPeople();drawDyn();drawChat()};
$('#day').onchange=ev=>{day=ev.target.value;drawPeople();drawDyn()};
let clearArm=0;$('#clearDay').onclick=ev=>{const b=ev.currentTarget.querySelector('.txt');if(Date.now()-clearArm>4000){clearArm=Date.now();b.textContent='Wirklich löschen? Nochmal tippen';return}
  clearArm=0;b.textContent='Heutige Spur löschen';if(mine.tracks)delete mine.tracks[today()];saveMine(true);drawPeople();drawDyn()};
function showSetup(){$('#setup').hidden=false;$('#groupMain').hidden=true;$('#myName').value=me.name;
  $('#colors').innerHTML=COLORS.map(c=>`<button data-c="${c}" aria-label="Farbe wählen" aria-pressed="${c==me.color}" style="background:${c}"></button>`).join('')}
$('#colors').onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;me.auto=false;me.color=b.dataset.c;$('#colors').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==me.color))};
$('#myName').onkeydown=ev=>{if(ev.key=='Enter')$('#saveMe').click()};
$('#saveMe').onclick=()=>{const n=$('#myName').value.trim().replace(/\s+/g,' ');if(!n){$('#myName').focus();return}me.name=n.slice(0,20);store.set('me',me);$('#setup').hidden=true;$('#groupMain').hidden=false;
  if(pendingPos){setMyPos(...pendingPos);pendingPos=null}else saveMine(true);drawPeople();drawDyn();drawChat();drawGroupCard()};
$('#editMe').onclick=()=>{showTab('gruppe');showSetup()};
// Nachrichten
const DEMOCHAT=[{by:'Anna',color:'#ff2d55',text:'Mittagessen 12:30 auf der Kriegeralpe?',t:Date.now()-50*6e4,demo:1},{by:'Ben',color:'#34c759',text:'Bin dabei, fahre noch einmal den Seekopf',t:Date.now()-42*6e4,demo:1}];
function drawChat(){const list=chat.length?chat:(demo?DEMOCHAT:[]);const el=$('#chat');
  el.innerHTML=list.length?list.slice().sort((a,b)=>a.t-b.t).map(m=>`<div class="msg ${m.uid==me.id?'me':''}"><small style="${m.uid==me.id?'':`color:${esc(m.color)}`}">${esc(m.by)}${m.demo?' · Demo':''} · ${new Date(m.t).toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'})}</small>${esc(m.text)}</div>`).join(''):'<p class="foot" style="margin:4px">Noch keine Nachrichten. Schreib etwas wie „Treffen 12:30 an der Hütte“.</p>';
  el.scrollTop=el.scrollHeight;const newest=chat.reduce((a,m)=>Math.max(a,m.uid!=me.id?m.t:0),0);const unread=tab=='gruppe'?0:chat.filter(m=>m.uid!=me.id&&m.t>seenChat).length;
  if(tab=='gruppe'&&newest>seenChat){seenChat=newest;store.set('seenChat',seenChat)}const b=$('#badge');b.textContent=unread;b.style.display=unread?'grid':'none'}
$('#sendForm').onsubmit=async ev=>{ev.preventDefault();const t=$('#msg').value.trim().slice(0,200);if(!t)return;if(!me.name){showSetup();return}
  const m={by:me.name,color:me.color,text:t,t:Date.now(),uid:me.id};$('#msg').value='';
  if(!db){chat.push(m);drawChat();note(ART?'Ohne Gruppen-Sync bleibt die Nachricht auf diesem Gerät.':'Noch keine Gruppe: Nachricht bleibt auf diesem Gerät.');return}
  try{await db.collection('crewchat').add(m)}catch(e){$('#msg').value=t;note('Nachricht konnte nicht gesendet werden.')}};
// Notfall
$('#copyPos').onclick=async()=>{if(mine.la==null){toast('Noch kein Standort.');return}const t=`${where(mine)} – ${mine.la.toFixed(5)}° N, ${mine.lo.toFixed(5)}° O (Skigebiet Lech Zürs am Arlberg)`;
  try{await navigator.clipboard.writeText(t);toast('Position kopiert')}catch(e){toast('Kopieren nicht möglich. Position steht oben.')}};
let lastTab='heute';$('#sosBack').onclick=()=>showTab(lastTab);
$('#tHotel').querySelector('.ico').innerHTML=ICO.bed;
$('#tHotel').onclick=()=>{$('#to').value='HO';if(mine.la!=null)$('#from').value=nearestPlace(...toXY(mine.la,mine.lo),k=>k!='HO');showTab('route');calc();if(mine.la==null)toast('Wähle oben, wo du gerade bist')};
$('#sosBtn').onclick=()=>showTab('notfall');$('#qSos').onclick=()=>showTab('notfall');
$('#qRoute').onclick=()=>showTab('route');$('#qRing').onclick=()=>{showTab('route');openPreset(0)};
let tt=0;function toast(t){const h=$('#hint');h.querySelector('span').textContent=t;h.querySelector('button').hidden=true;h.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{if(!picking){h.classList.remove('on')}h.querySelector('span').textContent='Tippe, wo du gerade bist';h.querySelector('button').hidden=false},2400)}

// ===== GPS (nur in der installierten App) =====
let gpsOn=false,watch=null;
const gpsOpt=()=>({enableHighAccuracy:!saver(),maximumAge:saver()?30000:5000,timeout:30000});
function setGps(st,txt){gpsState=st;$('#gpsSub').textContent=txt;if(tab=='heute'||tab=='gruppe')drawPeople()}
function gpsErr(err){if(err.code==1){stopGps(true);store.set('gps',true);setGps('denied','Kein Zugriff: in den Einstellungen Ortungsdienste für den Browser erlauben')}else if(Date.now()-(mine.t||0)>60000)setGps('search','Kein GPS-Signal, versuche weiter …')}
function watchGps(){if(watch!=null)navigator.geolocation.clearWatch(watch);watch=navigator.geolocation.watchPosition(onPos,gpsErr,gpsOpt())}
function startGps(){if(ART||!navigator.geolocation){toast('GPS geht nur in der installierten App.');return}
  if(!me.name){showTab('gruppe');showSetup();return}
  gpsOn=true;store.set('gps',true);$('#gpsSw').checked=true;setGps('search','Suche GPS-Signal …');follow=true;watchGps()}
function stopGps(keepMsg){gpsOn=false;store.set('gps',false);$('#gpsSw').checked=false;if(watch!=null)navigator.geolocation.clearWatch(watch);watch=null;mine.hd=null;mine.sp=null;if(!keepMsg)setGps('off','Aus: Standort per Tipp auf die Karte');drawDyn()}
let lastUi=0;
function onPos(pos){if(!gpsOn)return;const c=pos.coords;if(c.accuracy>250){if(Date.now()-(mine.t||0)>60000||gpsState!='ok')setGps('weak','Ungenaues Signal (±'+Math.round(c.accuracy)+' m) …');return}
  const la=+c.latitude.toFixed(5),lo=+c.longitude.toFixed(5),old=mine.la==null?null:toXY(mine.la,mine.lo),now=toXY(la,lo),mv=old?dist(old,now):0,dt=(Date.now()-(mine.t||0))/1000;
  const first=gpsState!='ok';mine.sp=c.speed!=null&&c.speed>=0?+c.speed.toFixed(1):dt>0&&dt<60?+(mv/dt).toFixed(1):0;
  if(mine.sp>1.5&&c.heading!=null&&!isNaN(c.heading))mine.hd=Math.round(c.heading);else if(old&&mv>15&&mine.sp>1.5)mine.hd=Math.round(bearing(old,now));else if(mine.sp<=1.5)mine.hd=null;
  mine.la=la;mine.lo=lo;mine.t=Date.now();mine.acc=c.accuracy;if(c.accuracy<60)addTrackPoint(la,lo);
  gpsState='ok';saveMine(first);
  if(follow&&!g0&&!anim){const [x,y]=now;if(onMap(mine)&&(x<vb.x+vb.w*.2||x>vb.x+vb.w*.8||y<vb.y+vb.h*.2||y>vb.y+vb.h*.8)){const w=limW(Math.min(vb.w,userMoved?vb.w:420));fly({x:x-w/2,y:y-w*asp()/2,w})}}
  if(document.visibilityState=='hidden')return;
  if(first||mv>3||Date.now()-lastUi>5000){lastUi=Date.now();$('#gpsSub').textContent='Live · ±'+Math.round(c.accuracy)+' m · '+where(mine);drawDyn();drawPeople()}}
// Steht jemand still, meldet sich das GPS oft nicht: dann aktiv nachfragen
setInterval(()=>{if(gpsOn&&document.visibilityState=='visible'&&Date.now()-mine.t>120000)navigator.geolocation.getCurrentPosition(onPos,()=>{},gpsOpt())},60000);
$('#gpsSw').onchange=ev=>{ev.target.checked?startGps():stopGps()};
if(ART){$('#gpsRow').hidden=true;$('#gpsFoot').textContent='In Claude darf diese Seite kein GPS lesen. Tippe auf „Ich bin hier“ und dann auf die Karte. Echtes GPS gibt es in der installierbaren App.'}
else{$('#gpsFoot').textContent='GPS läuft, solange die App offen ist. Auf dem iPhone pausiert es bei gesperrtem Bildschirm oder im Hintergrund.';$('#gpsSub').textContent='Aus: Standort per Tipp auf die Karte'}
$('#qPosT').textContent=ART?'Ich bin hier':'Mein Standort';

// ===== Live-Infos: Lifte, Pisten, Lawinen, Wetter =====
const WXT={0:'Sonnig',1:'Überwiegend sonnig',2:'Teils bewölkt',3:'Bedeckt',45:'Nebel',48:'Nebel mit Reif',51:'Nieselregen',53:'Nieselregen',55:'Nieselregen',56:'Gefrierender Niesel',57:'Gefrierender Niesel',61:'Leichter Regen',63:'Regen',65:'Starker Regen',66:'Eisregen',67:'Eisregen',71:'Leichter Schneefall',73:'Schneefall',75:'Starker Schneefall',77:'Schneegriesel',80:'Regenschauer',81:'Regenschauer',82:'Starke Schauer',85:'Schneeschauer',86:'Starke Schneeschauer',95:'Gewitter',96:'Gewitter mit Hagel',99:'Gewitter mit Hagel'};
const AVL={low:1,moderate:2,considerable:3,high:4,very_high:5};const AVN=['','gering','mäßig','erheblich','groß','sehr groß'];
const AVP={new_snow:'Neuschnee',wind_slab:'Triebschnee',persistent_weak_layers:'Altschnee',wet_snow:'Nassschnee',gliding_snow:'Gleitschnee',favourable_situation:'Günstige Situation',no_distinct_avalanche_problem:'Kein ausgeprägtes Problem'};
const ASP={N:'N',NE:'NO',E:'O',SE:'SO',S:'S',SW:'SW',W:'W',NW:'NW'};
const OUR_LIFTS=new Set(WY.filter(w=>w.c=='lift').map(w=>lnorm(w.n)));const OUR_REFS=new Set(WY.filter(w=>w.r&&w.c!='lift').map(w=>w.r));
async function getJSON(u){const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error(r.status);return r.json()}
async function loadLive(){if(ART)return;const L={t:Date.now(),lifts:{},slopes:{},cnt:null,wx:null,av:null,cams:null,snow:null};let ok=0;
  const jobs=[
   getJSON('https://winter.intermaps.com/skiarlberg/data?lang=de').then(j=>{let lo=0,lt=0,so=0,stt=0;const sl={};
     L.hours={};for(const l of j.lifts||[]){const k=lnorm(l.popup&&l.popup.title);if(!k)continue;L.lifts[k]=l.status;{const to=l.popup&&l.popup.info&&l.popup.info['opening-hours-to'];if(/^\d{1,2}:\d\d$/.test(to||''))L.hours[k]=to}if(OUR_LIFTS.has(k)){lt++;if(l.status=='open')lo++}}
     for(const s of j.slopes||[]){const nr=String((s.popup&&s.popup.number)||s.number||'').trim();if(!nr)continue;sl[nr]=sl[nr]=='open'?'open':s.status}
     for(const nr in sl){L.slopes[nr]=sl[nr];if(OUR_REFS.has(nr)){stt++;if(sl[nr]=='open')so++}}L.cnt={lo,lt,so,stt};
     const P0=j.pois||{},cams=[];for(const g of ['2816','2809','2807'])for(const c of P0[g]||[]){const p=c.popup||{};let th='';try{th=decodeURIComponent(String(p.thumbnail||'').split('link=')[1]||'').split('&img_')[0]}catch(e){}
       let img=/wtvpict|panodata|foto-webcam/.test(th)?th:(p.info&&p.info.img)||th;if(!img||!/^https:/.test(img))continue;img=img.replace(/\/current\/1200\.jpg$/,'/current/720.jpg');
       const link=/^https:/.test(p.desc||'')?p.desc.replace(/current\/\d+\.jpg$/,''):img;const ii=(p.info&&p.info.img)||'';let tb=/wtvthmb/.test(ii)?ii:img.replace('/current/720.jpg','/current/400.jpg');if(/panomax/.test(img))tb=img;
       cams.push({n:String(p.title||'Webcam'),img,tb,alt:ii&&ii!=img?ii:'',link})}
     const ORD=['Zürs','Lech','Stuben','St. Anton'];const rk=n=>{const i=ORD.findIndex(o=>n.includes(o));return i<0?9:i};cams.sort((a,b)=>rk(a.n)-rk(b.n));if(cams.length)L.cams=cams;ok++}),
   getJSON('https://static.avalanche.report/weather_stations/stations.geojson').then(j=>{const want=['Ulmerhütte','Gampberg Schneestation','Kapall Schneestation','Rendl Riffel 1','Äußere Rendlalpe'];
     const st=(j.features||[]).filter(f=>want.includes(f.properties.name)&&f.properties.HS!=null).map(f=>({n:f.properties.name.replace(' Schneestation','').replace(' 1',''),h:Math.round(f.geometry.coordinates[2]||0),hs:Math.round(f.properties.HS),n24:f.properties.N24!=null?Math.round(f.properties.N24):null,d:f.properties.date}));
     st.sort((a,b)=>b.h-a.h);if(st.length){L.snow=st;ok++}}),
   (async()=>{const d0=new Date(),d1=new Date(Date.now()+864e5);for(const d of [d1,d0]){try{const j=await getJSON(`https://static.avalanche.report/eaws_bulletins/${ymd(d)}/${ymd(d)}-AT-08.json`);
       const b=(j.bulletins||[]).find(b=>(b.regions||[]).some(r=>r.regionID=='AT-08-03-02'));if(!b)continue;const vt=b.validTime||{};if(new Date(vt.startTime)>new Date())continue;
       const rat=(b.dangerRatings||[]).map(r=>({v:AVL[r.mainValue]||0,el:r.elevation||{},p:r.validTimePeriod}));const mx=Math.max(0,...rat.map(r=>r.v));
       const probs=(b.avalancheProblems||[]).map(p=>({t:AVP[p.problemType]||p.problemType,asp:(p.aspects||[]).map(a=>ASP[a]||a),el:p.elevation||{}}));
       L.av={mx,rat,probs,until:vt.endTime,tend:(b.tendency||[]).map(t=>t.tendencyType)[0]||'',hl:(b.avalancheActivity||{}).highlights||'',txt:(b.avalancheActivity||{}).comment||''};ok++;break}catch(e){}}})(),
   getJSON('https://api.open-meteo.com/v1/forecast?latitude=47.1706,47.1618&longitude=10.1632,10.1849&elevation=1720,2420&current=temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m,snow_depth&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,sunshine_duration,wind_gusts_10m_max&timezone=Europe%2FVienna&forecast_days=4').then(j=>{const [v,b]=Array.isArray(j)?j:[j,null];L.wx={v,b};ok++})];
  await Promise.allSettled(jobs);
  if(!ok){drawLive(true);return}
  if(!L.cnt&&LIVE&&LIVE.cnt){L.hours=LIVE.hours;L.lifts=LIVE.lifts;L.slopes=LIVE.slopes;L.cnt=LIVE.cnt;L.tl=LIVE.tl||LIVE.t}else L.tl=L.t;
  if(!L.av&&LIVE)L.av=LIVE.av;if(!L.wx&&LIVE)L.wx=LIVE.wx;if(!L.cams&&LIVE)L.cams=LIVE.cams;if(!L.snow&&LIVE)L.snow=LIVE.snow;
  liveFail=false;LIVE=L;store.set('live',LIVE);etaC.clear();llC=null;drawLive();drawFilters();presetsOk=false;demoC=null;if(tab=='route')needPresets();drawAll();if(tab=='route'&&route.length)calc()}
function elTxt(el){return el.lowerBound?'über '+(el.lowerBound=='treeline'?'der Waldgrenze':el.lowerBound+' m'):el.upperBound?'unter '+(el.upperBound=='treeline'?'der Waldgrenze':el.upperBound+' m'):'alle Höhen'}
let liveDirty=false,liveFail=false;
function drawLive(failed){if(failed)liveFail=true;failed=liveFail;if(tab!='heute'){liveDirty=true;return}liveDirty=false;const el=$('#live');
  if(ART){el.innerHTML=`<a class="lv" href="${APP_URL}" style="display:block"><h3>Live-Infos</h3><div style="margin-top:4px">Geöffnete Lifte und Pisten, Lawinenwarnstufe und Wetter gibt es live in der installierbaren App.</div><div style="color:var(--tint);font-weight:600;margin-top:6px">App öffnen ›</div></a>
    <div class="list"><a class="item chev" target="_blank" rel="noopener" href="https://www.skiarlberg.at/de/live-infos/anlagen"><span class="txt">Lifte und Pisten<span class="sub">Ski Arlberg</span></span></a><a class="item chev" target="_blank" rel="noopener" href="https://www.skiarlberg.at/de/live-infos/schnee-lawinenwarnbericht"><span class="txt">Schnee und Lawinen<span class="sub">Schnee- und Lawinenwarnbericht</span></span></a><a class="item chev" target="_blank" rel="noopener" href="https://www.skiarlberg.at/de/live-infos/wetterbericht"><span class="txt">Wetter<span class="sub">Wetterbericht Arlberg</span></span></a><a class="item chev" target="_blank" rel="noopener" href="https://www.skiarlberg.at/de/live-infos/webcams"><span class="txt">Webcams<span class="sub">Zürs, Lech, St. Anton, Stuben</span></span></a></div>`;
    $('#liveFoot').textContent='Seiten in Claude dürfen keine Daten von außen laden.';$('#liveRe').hidden=true;return}
  if(!LIVE){el.innerHTML=`<div class="lv">${failed?'Keine Verbindung. Live-Daten kommen, sobald du wieder Netz hast.':'Lade Live-Daten …'}</div>`;return}
  let s='';const L=LIVE;
  if(L.cnt){const c=L.cnt;s+=`<button class="lv" id="lvLifts"><h3>Lifte und Pisten Lech Zürs<span>${ago(L.tl||L.t)}</span></h3><div class="bigv">${c.lo}<small>von ${c.lt} Liften offen</small></div><div class="bar"><i style="width:${c.lt?c.lo/c.lt*100:0}%"></i></div><div class="sub" style="color:var(--mute)">${c.so} von ${c.stt} Pisten und Skirouten offen · Geschlossenes ist auf der Karte grau</div></button>`}
  if(L.av){const a=L.av;s+=`<div class="lv"><h3>Lawinengefahr Lechquellengebirge<span>bis ${a.until?new Date(a.until).toLocaleString('de-AT',{weekday:'short',hour:'2-digit',minute:'2-digit'}):''}</span></h3>
    <div class="bigv" style="margin-top:6px"><span class="lvl l${a.mx}">${a.mx}</span><span>${AVN[a.mx]}<small style="display:block">${a.rat.filter(r=>r.v).map(r=>r.v+' '+elTxt(r.el)+(r.p&&r.p!='all_day'?(r.p=='earlier'?' (vormittags)':' (nachmittags)'):'')).join(' · ')}</small></span></div>
    ${a.probs.length?`<div class="tags">${a.probs.map(p=>`<span>${esc(p.t)}${p.asp.length&&p.asp.length<8?' · '+esc(p.asp.join(' ')):''}</span>`).join('')}</div>`:''}
    ${a.txt?`<details class="more"><summary>Bericht (englisch)</summary><p>${esc(a.txt)}</p></details>`:''}</div>`}
  if(L.wx&&L.wx.v&&L.wx.v.current){const v=L.wx.v,b=L.wx.b,cu=v.current,d=v.daily;
    s+=`<div class="lv"><h3>Wetter Zürs<span>${ago(L.t)}</span></h3><div class="bigv">${nf(cu.temperature_2m)}°<small>${WXT[cu.weather_code]||''} · Wind ${Math.round(cu.wind_speed_10m)} km/h${b&&b.current?` · Trittkopf ${nf(b.current.temperature_2m)}°, Böen ${Math.round(b.current.wind_gusts_10m)} km/h`:''}</small></div>
    <div class="days">${d.time.map((t,i)=>`<div>${i?new Date(t+'T12:00').toLocaleDateString('de',{weekday:'short'}):'Heute'}<b>${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°</b>${d.snowfall_sum[i]>=.5?Math.round(d.snowfall_sum[i])+' cm Neuschnee':Math.round((d.sunshine_duration[i]||0)/3600)+' h Sonne'}</div>`).join('')}</div></div>`}
  {const v=L.wx&&L.wx.v,b=L.wx&&L.wx.b,mz=v&&v.current&&v.current.snow_depth,mt=b&&b.current&&b.current.snow_depth;
   if(L.snow||mz!=null){const rows=[];if(mt!=null)rows.push({n:'Trittkopf',h:2420,hs:Math.round(mt*100),m:1});if(mz!=null)rows.push({n:'Zürs',h:1720,hs:Math.round(mz*100),m:1});
     const top=Math.max(1,...rows.map(r=>r.hs),...(L.snow||[]).map(r=>r.hs));
     const row=r=>`<div class="snr"><span>${esc(r.n)} <small>${nf(r.h)} m${r.m?' Modell':''}</small></span><i><b style="width:${Math.min(100,r.hs/top*100)}%"></b></i><strong>${r.hs} cm${r.n24>0?` <small>+${r.n24}</small>`:''}</strong></div>`;
     s+=`<div class="lv"><h3>Schneehöhe am Arlberg<span>${L.snow&&L.snow[0]?'Messung '+new Date(L.snow[0].d).toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'}):''}</span></h3>
     <div class="bigv">${mt!=null?Math.round(mt*100):(L.snow?L.snow[0].hs:'–')} cm<small>am Berg${mz!=null?' · '+Math.round(mz*100)+' cm im Ort':''}</small></div>
     <div class="snow">${rows.map(row).join('')}${(L.snow||[]).map(row).join('')}</div>
     <div class="sub" style="color:var(--mute);font-size:13px;margin-top:6px">Gemessen an Stationen des Lawinenwarndienstes Tirol rund um St. Anton (+ = Neuschnee 24 h). Zürs und Trittkopf aus dem Wettermodell.</div></div>`}}
  {const CL=L.cams&&L.cams.length?L.cams:CAMS0;camList=CL;const bust=Math.floor(Date.now()/6e5);s+=`<div class="lv"><h3>Webcams<span>${CL.length} Kameras</span></h3><div class="cams">${CL.map((c,i)=>`<button data-cam="${i}"><img alt="" referrerpolicy="no-referrer" decoding="async" data-src="${esc(camUrl(c.tb||c.img,bust))}" data-alt="${esc(camUrl(c.tb&&c.tb!=c.img?c.img:(c.alt||''),bust))}"><span>${esc(c.n)}</span></button>`).join('')}</div><p class="sub" id="camErr" hidden style="color:var(--mute);font-size:13px;margin:6px 0 0">Einige Bilder laden gerade nicht. <button class="lnk" id="camRe">Nochmal versuchen</button></p></div>`}
  el.innerHTML=s||'<div class="lv">Keine Live-Daten.</div>';
  el.querySelectorAll('[data-cam]').forEach(b=>b.onclick=()=>openCam(+b.dataset.cam));
  el.querySelectorAll('.cams img').forEach(im=>{im.onerror=()=>{const a=im.dataset.alt;if(a&&im.src!=a){im.dataset.alt='';im.src=a;return}im.parentNode.classList.add('err');const e=$('#camErr');if(e)e.hidden=false}});
  const cbx=el.querySelector('.cams');if(camIO)camIO.disconnect();if(cbx){const go=()=>cbx.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')});if('IntersectionObserver' in window){camIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){camIO.disconnect();go()}},{root:$('#scroll'),rootMargin:'300px'});camIO.observe(cbx)}else go()}
  const cr=$('#camRe');if(cr)cr.onclick=()=>drawLive();
  $('#liveFoot').textContent=(navigator.onLine?'':'Offline: letzter Stand, Webcams brauchen Netz. ')+'Quellen: Ski Arlberg, Lawinenwarndienste Vorarlberg und Tirol, Open-Meteo, feratel, Panomax, foto-webcam.eu.';
  const lb=$('#lvLifts');if(lb)lb.onclick=()=>{showTab('karte')}}
const FT=id=>({n:'',img:`https://wtvpict.feratel.com/picture/37/${id}.jpeg?dcsdesign=intermaps`,tb:`https://wtvthmb.feratel.com/thumbnails/${id}.jpeg?t=38`,link:`https://webtv.feratel.com/webtv/?design=v5&pg=A2CA5813-2332-446C-A7E6-3A5480304592&c0=0&cam=${id}`});
const FW=n=>({img:`https://www.foto-webcam.eu/webcam/${n}/current/720.jpg`,tb:`https://www.foto-webcam.eu/webcam/${n}/current/400.jpg`,link:`https://www.foto-webcam.eu/webcam/${n}/`});
const CAMS0=[['Seekopf, Zürs',FT(5813)],['Trittkopf, Zürs',FT(5811)],['Rüfikopf, Lech',FW('ruefikopf')],['Oberlech, Lech',FT(5812)],['Zug, Lech',FT(5814)],['Flühen, Lech',FT(5810)],['Kriegerhorn, Lech',{img:'https://panodata.panomax.com/cams/982/preview_og.jpg',link:'https://kriegerhorn.skiarlberg.at/'}],['Stuben am Arlberg',FW('stuben')],['Albona, Stuben',FT(5840)],['Valluga, St. Anton',FT(5690)],['Galzig, St. Anton',FT(5691)],['Gampen, St. Anton',FT(5692)],['Rendl, St. Anton',FT(5694)],['St. Christoph',FT(5695)]].map(([n,c])=>({...c,n}));
const camUrl=(u,b)=>u?u+(u.includes('?')?'&':'?')+'_='+b:'';
let camList=[],camIO=null;
function openCam(i){const c=camList[i];if(!c)return;const o=document.createElement('div');o.className='camv';const src=c.img.replace('/current/720.jpg','/current/1200.jpg')+(c.img.includes('?')?'&':'?')+'_='+Date.now();
  o.innerHTML=`<div class="camb"><img alt="${esc(c.n)}" referrerpolicy="no-referrer" src="${esc(src)}" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='${esc(c.img)}'}else{this.alt='Bild gerade nicht erreichbar';}"><div class="camf"><b>${esc(c.n)}</b><a href="${esc(c.link)}" target="_blank" rel="noopener">Live-Seite ›</a><button aria-label="Schließen">✕</button></div></div>`;
  o.onclick=ev=>{if(ev.target==o||ev.target.closest('button'))o.remove()};document.body.appendChild(o)}
$('#liveRe').onclick=()=>{$('#live').style.opacity=.5;loadLive().finally(()=>$('#live').style.opacity=1)};

// ===== Gruppe ohne Konto: Einladungslink, Ende-zu-Ende verschlüsselt (installierte App) =====
const b64u={enc:a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),dec:s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))};
let grp=store.get('grp',null);// {k}
function inviteUrl(){return (location.origin+location.pathname).replace(/index\.html$/,'')+'#g='+grp.k+(me.name?'&n='+encodeURIComponent(me.name):'')}
function readInvite(s){const m=String(s||'').match(/[#&?]g=([A-Za-z0-9_-]{16,64})/)||String(s||'').match(/^([A-Za-z0-9_-]{22,64})$/);return m?m[1]:null}
function readInv(s){const k=readInvite(s);if(!k)return null;let n='';const m=String(s).match(/[#&]n=([^&\s]{1,120})/);try{n=m?decodeURIComponent(m[1]).slice(0,20):''}catch(e){}return {k,n}}
async function loadMqtt(){if(!window.mqtt)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/mqtt.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
const BROKERS=['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'];
async function mqttGroup(secret){
  const raw=b64u.dec(secret),hash=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',typeof t=='string'?new TextEncoder().encode(t):t));
  const key=await crypto.subtle.importKey('raw',await hash(raw),'AES-GCM',false,['encrypt','decrypt']);
  const topic='zskiapp/v1/'+[...(await hash('topic:'+secret))].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');
  await loadMqtt();
  const state=new Map(),subs=[],unsent=new Set(),dirty=new Set();let keepT=0,emitT=0,closed=false;
  // letzter Stand vom Gerät, damit auch ohne Netz etwas zu sehen ist
  {const s=store.get('gstate',null);if(s&&s.topic==topic){for(const [p,o] of s.e||[])state.set(p,o);for(const p of s.u||[])if(state.has(p))unsent.add(p)}}
  const keep=()=>{if(closed)return;if(!keepT)keepT=setTimeout(()=>{keepT=0;if(closed)return;const e=[...state].filter(([p])=>!p.startsWith('crewtrack/'));const ch=e.filter(([p])=>p.startsWith('crewchat/')).sort((a,b)=>b[1]._u-a[1]._u).slice(40).map(x=>x[0]);const drop=new Set(ch);store.set('gstate',{topic,e:e.filter(([p])=>!drop.has(p)),u:[...unsent].filter(p=>!p.startsWith('crewtrack/'))})},2000)};
  const emit=path=>{dirty.add(path.split('/')[0]);if(!emitT)emitT=setTimeout(()=>{emitT=0;const d=new Set(dirty);dirty.clear();if(!closed)for(const s of subs)if(d.has(s.pre))s.f()},60);keep()};
  const onMsg=async(t,buf)=>{try{if(!buf||!buf.length)return;const a=new Uint8Array(buf);const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},key,a.slice(12));const o=JSON.parse(new TextDecoder().decode(pt));
    const path=t.slice(topic.length+1);const cur=state.get(path);if(!cur||o._u>cur._u){state.set(path,o);unsent.delete(path);emit(path)}}catch(e){}};
  const seal=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o))));const msg=new Uint8Array(12+ct.length);msg.set(iv);msg.set(ct,12);return msg};
  // jeder Server hat seine eigene Warteschlange, sonst behält einer den alten Stand
  const pub=(c,path,msg)=>{if(!c.connected){c._q.set(path,msg);return}c.publish(topic+'/'+path,msg,{qos:1,retain:true},e=>{if(!e){unsent.delete(path);keep()}})};
  const clients=BROKERS.map(u=>{const c=mqtt.connect(u,{clientId:'zs_'+Math.random().toString(36).slice(2,12),clean:true,keepalive:30,reconnectPeriod:4000,connectTimeout:10000});c._q=new Map();
    c.on('connect',()=>{c.subscribe(topic+'/#',{qos:1});const q=[...c._q];c._q.clear();for(const [p,m] of q)pub(c,p,m);status()});c.on('close',()=>status());c.on('error',()=>{});c.on('message',onMsg);return c});
  let was=-1;const status=()=>{if(closed)return;const n=clients.filter(c=>c.connected).length;if(n==was)return;was=n;grpConn=n;drawGroupCard();syncText();drawPeople()};
  for(const p of unsent)seal(state.get(p)).then(m=>clients.forEach(c=>pub(c,p,m)));
  async function put(path,v){const o={v,_u:Math.max(Date.now(),((state.get(path)||{})._u||0)+1)};state.set(path,o);unsent.add(path);emit(path);const msg=await seal(o);for(const c of clients)pub(c,path,msg)}
  const docs=pre=>[...state].filter(([p,o])=>p.startsWith(pre+'/')&&o.v&&typeof o.v=='object').map(([p,o])=>({id:p.slice(pre.length+1),exists:true,data:()=>o.v}));
  const coll=name=>({onSnapshot(cb){const f=()=>cb({docs:docs(name),metadata:{fromCache:false}});subs.push({pre:name,f});f()},orderBy(){return this},limit(){return this},
    add(v){return put(name+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),v)}});
  return {collection:coll,doc:path=>({set:v=>put(path,v),onSnapshot(cb){const f=()=>{const o=state.get(path);cb({exists:!!(o&&o.v),data:()=>o&&o.v})};subs.push({pre:path.split('/')[0],f});f()}}),wake(){for(const c of clients)if(!c.connected)try{c.reconnect()}catch(e){}},
    close(){closed=true;clearTimeout(keepT);clients.forEach(c=>c.end(true))}}}
let grpConn=0;
function syncText(){if(ART||!grp)return;const o=people.filter(p=>p.id!=me.id).length;note(grpConn?`● Verbunden · ${o} ${o==1?'weitere Person':'weitere Personen'}`:'Kein Netz: Du siehst den letzten bekannten Stand.')}
function drawGroupCard(){const el=$('#grpCard');
  if(ART){$('#grpEnd').appendChild(el);el.innerHTML=`<div class="card"><h2>Freunde einladen</h2><p>Hier in Claude brauchen Freunde Zugriff auf diese Seite. Einfacher: die App öffnen und einen Einladungslink schicken. Dort gibt es auch echtes GPS.</p><a class="btn" href="${APP_URL}">App öffnen</a></div>`;return}
  const pill=el.querySelector('.pill');if(grp&&pill&&el._k==grp.k){pill.className='pill '+(grpConn?'ok':'bad');pill.textContent=grpConn?'verbunden':navigator.onLine?'verbinde …':'offline';return}
  el._k=grp?grp.k:null;$(grp?'#grpEnd':'#grpTop').appendChild(el);
  if(!grp){el.innerHTML=groupStart();return}
  el.innerHTML=`<div class="card"><h2>Deine Skigruppe <span class="pill ${grpConn?'ok':'bad'}" style="margin-left:auto">${grpConn?'verbunden':navigator.onLine?'verbinde …':'offline'}</span></h2><p>Lade nur Leute ein, die deinen Standort sehen dürfen.</p>
    <button class="btn" data-j="invite">${ICO.share}Freunde einladen</button><button class="btn danger" id="gLeave">Gruppe verlassen</button></div>`;
  let arm=0;$('#gLeave').onclick=ev=>{if(Date.now()-arm>4000){arm=Date.now();ev.target.textContent='Wirklich verlassen? Nochmal tippen';return}leaveGroup()}}
// Ohne Gruppe: drei klare Wege
const groupStart=()=>`<div class="card"><h2>Zusammen Ski fahren</h2><p>In einer Skigruppe seht ihr euch live auf der Karte.</p>
  <button class="btn" data-j="paste">Einladung einfügen</button>
  <div class="acts" style="margin-top:8px"><button data-j="code">${ICO.qr}Code eingeben</button><button data-j="new">${ICO.flag}Neue Gruppe</button></div></div>`;

// ===== Einladen und beitreten =====
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),ANDROID=/Android/.test(UA);
const isApp=()=>matchMedia('(display-mode: standalone)').matches||!!navigator.standalone;
let page=null;
function openPage(html,onClose){closePage();const o=document.createElement('div');o.className='onb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');page={o,onClose};document.body.appendChild(o);setPage(html);return o}
function setPage(html){if(!page)return;page.o.innerHTML=`<button class="x obx" aria-label="Schließen">✕</button><div class="ob">${html}</div>`;page.o.querySelector('.obx').onclick=()=>closePage();page.o.scrollTop=0}
function closePage(){const p=page;page=null;if(!p)return;p.o.remove();if(p.onClose)p.onClose()}
const nameField=()=>me.name?`<p>Du trittst als <b>${esc(me.name)}</b> bei.</p>`:'<label class="obl" for="jName">Wie heißt du?</label><input id="jName" class="namein" maxlength="20" placeholder="Vorname" autocomplete="given-name" enterkeyhint="go">';
function takeName(){if(me.name)return true;const i=$('#jName'),n=i?i.value.trim().replace(/\s+/g,' ').slice(0,20):'';if(!n){if(i){i.focus();i.classList.add('need')}return false}me.name=n;me.auto=true;store.set('me',me);store.set('onb',true);$('#setup').hidden=true;$('#groupMain').hidden=false;return true}
const enter=(id,b)=>{const i=$(id);if(i)i.onkeydown=ev=>{if(ev.key=='Enter'){ev.preventDefault();$(b).click()}}};
// Seite nach dem Öffnen des Links
function showInvite(inv){if(grp&&grp.k==inv.k){toast('Du bist schon in dieser Gruppe');if(!gpsOn)gpsPage();return}
  const other=!!grp;openPage(`<img src="icon-192.png" alt="" class="obi"><h2>${inv.n?esc(inv.n)+' lädt dich ein':'Du bist eingeladen'}</h2><p>In der Skigruppe seht ihr euch live auf der Karte und könnt euch schreiben.</p>
    ${other?'<p class="obwarn">Du bist schon in einer anderen Gruppe. Beim Beitreten verlässt du sie.</p>':''}${nameField()}
    <button class="btn" id="jGo">${other?'Gruppe wechseln':'Beitreten'}</button>${other?'<button class="btn plainb" id="jStay">In meiner Gruppe bleiben</button>':''}
    ${IOS&&!isApp()?'<button class="btn plainb" id="jIos">Ich habe die App auf dem Home-Bildschirm</button>':''}`);
  $('#jGo').onclick=async()=>{if(!takeName())return;const b=$('#jGo');b.disabled=true;b.textContent='Moment …';await joinGroup(inv.k);afterJoin()};enter('#jName','#jGo');
  const st=$('#jStay');if(st)st.onclick=()=>closePage();const io=$('#jIos');if(io)io.onclick=()=>iosPage(inv)}
function iosPage(inv){const u=(location.origin+location.pathname).replace(/index\.html$/,'')+'#g='+inv.k+(inv.n?'&n='+encodeURIComponent(inv.n):'');
  setPage(`<div class="obbig">📲</div><h2>So geht’s in der App</h2><p>Links öffnen sich auf dem iPhone immer in Safari. So kommst du in der App in die Gruppe:</p>
    <ol class="steps"><li>Tippe hier auf „Einladung kopieren“.</li><li>Öffne die Ski-App auf dem Home-Bildschirm.</li><li>Tippe dort auf „Einladung einfügen“.</li></ol>
    <button class="btn" id="jCopy">Einladung kopieren</button><p class="foot" id="jHint">Oder lass dir von jemandem aus der Gruppe einen Code zeigen und gib ihn in der App ein.</p>`);
  $('#jCopy').onclick=async()=>{try{await navigator.clipboard.writeText(u);$('#jCopy').textContent='✓ Kopiert, jetzt die App öffnen'}catch(e){$('#jHint').textContent='Kopieren geht hier nicht. Halte den Link gedrückt: '+u}}}
function afterJoin(){showTab('heute');if(gpsOn)closePage();else gpsPage()}
// GPS-Frage direkt nach dem Beitritt
function gpsPage(){if(!navigator.geolocation){closePage();return}const h=`<div class="obbig">📍</div><h2>Standort für deine Gruppe einschalten?</h2><p>Dann sehen dich deine Freunde auf der Karte, solange die App offen ist. Du kannst es jederzeit mit einem Tipp stoppen.</p><button class="btn" id="jGps">GPS einschalten</button><button class="btn plainb" id="jLater">Später</button><p class="foot">Dein Handy fragt gleich nach. Tippe dort auf „Erlauben“.</p>`;
  if(page)setPage(h);else openPage(h);$('#jGps').onclick=()=>{closePage();if(!share)setShare(true);startGps()};$('#jLater').onclick=()=>closePage()}
async function pasteInvite(){let t='';try{t=await navigator.clipboard.readText()}catch(e){}const inv=readInv(t.trim());if(inv){showInvite(inv);return}
  openPage(`<h2>Einladung einfügen</h2><p>${t?'In der Zwischenablage ist keine Einladung. ':''}Kopiere die Nachricht mit dem Link in WhatsApp und füge sie hier ein.</p><input id="jLink" class="namein" placeholder="Hier einfügen" aria-label="Einladungslink" autocomplete="off"><p class="oberr" id="jErr" role="alert"></p><button class="btn" id="jLinkGo">Weiter</button><button class="btn plainb" data-j="code">Lieber Code eingeben</button>`);
  $('#jLink').focus();const go=()=>{const i=readInv($('#jLink').value.trim());if(i)showInvite(i);else $('#jErr').textContent='Das ist keine gültige Einladung.'};$('#jLinkGo').onclick=go;$('#jLink').oninput=()=>{const i=readInv($('#jLink').value.trim());if(i)showInvite(i)};enter('#jLink','#jLinkGo')}
async function newGroup(){if(!me.name){openPage(`<h2>Neue Skigruppe</h2><p>So sehen dich die anderen auf der Karte.</p>${nameField()}<button class="btn" id="jNew">Gruppe gründen</button>`);$('#jName').focus();enter('#jName','#jNew');$('#jNew').onclick=()=>{if(takeName())newGroup()};return}
  await joinGroup(b64u.enc(crypto.getRandomValues(new Uint8Array(18))));openInvite()}

// Kurzer Code: Der Gruppenschlüssel wird nie mit dem Code allein verschlüsselt verschickt.
// Beide Handys tauschen Einmal-Schlüssel aus (ECDH), der Code beweist nur, dass es die richtigen zwei sind.
const CODE_MS=10*6e4,CL='ABCDEFGHJKLMNPRSTUVWXYZ';
const normCode=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
function makeCode(){const pick=n=>{let v;const m=256-256%n;do v=crypto.getRandomValues(new Uint8Array(1))[0];while(v>=m);return v%n};let s='';for(let i=0;i<4;i++)s+=CL[pick(CL.length)];s+='-';for(let i=0;i<4;i++)s+=pick(10);return s}
async function codeKeys(code){const te=new TextEncoder(),b=await crypto.subtle.importKey('raw',te.encode(normCode(code)),'PBKDF2',false,['deriveBits']);const d=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('zskiapp/pair/v1'),iterations:600000},b,512));
  return {key:await crypto.subtle.importKey('raw',d.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),topic:'zskiapp/pair/'+[...d.slice(32,48)].map(x=>x.toString(16).padStart(2,'0')).join('')}}
const enc=async(key,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),m=new Uint8Array(12+c.length);m.set(iv);m.set(c,12);return m};
const dec=async(key,m)=>{const a=new Uint8Array(m);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},key,a.slice(12))))};
const newPair=()=>crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
const pubOf=async p=>b64u.enc(new Uint8Array(await crypto.subtle.exportKey('raw',p.publicKey)));
async function sharedKey(p,pub){const k=await crypto.subtle.importKey('raw',b64u.dec(pub),{name:'ECDH',namedCurve:'P-256'},false,[]);const b=await crypto.subtle.deriveBits({name:'ECDH',public:k},p.privateKey,256);return crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',b),'AES-GCM',false,['encrypt','decrypt'])}
function pairNet(sub,onMsg,onUp){const cs=BROKERS.map(u=>{const c=mqtt.connect(u,{clientId:'zp_'+Math.random().toString(36).slice(2,12),clean:true,keepalive:30,reconnectPeriod:3000,connectTimeout:10000});c.on('connect',()=>{c.subscribe(sub,{qos:1});if(onUp)onUp()});c.on('error',()=>{});c.on('message',(t,m)=>onMsg(t,m));return c});
  return {send(t,m){let n=0;for(const c of cs)if(c.connected){c.publish(t,m,{qos:1});n++}return n},up:()=>cs.some(c=>c.connected),end(){cs.forEach(c=>c.end(true))}}}
// Wer einlädt, antwortet auf Anfragen, solange die Seite offen ist
async function hostCode(code,k,onJoin){await loadMqtt();const {key,topic}=await codeKeys(code),pair=await newPair(),pub=await pubOf(pair),until=Date.now()+CODE_MS,seen=new Set();
  const net=pairNet(topic+'/#',async(t,m)=>{if(!/\/q$/.test(t)||Date.now()>until)return;try{const q=await dec(key,m);if(!q||!/^[a-z0-9]{6,20}$/.test(q.id))return;const sk=await sharedKey(pair,q.pk);net.send(topic+'/a/'+q.id,await enc(key,{pk:pub,c:b64u.enc(await enc(sk,{k,n:me.name}))}));if(!seen.has(q.id)){seen.add(q.id);onJoin(String(q.n||'').slice(0,20))}}catch(e){}});
  return {until,net}}
async function askCode(code,name,alive){await loadMqtt();const {key,topic}=await codeKeys(code),pair=await newPair(),id=Math.random().toString(36).slice(2,10).padEnd(8,'0'),q=await enc(key,{id,n:name,pk:await pubOf(pair)});
  return new Promise(res=>{let done=false,wasUp=false;const t0=Date.now(),fin=v=>{if(done)return;done=true;clearInterval(iv);net.end();res(v)};
    const ask=()=>{if(net&&net.send(topic+'/q',q))wasUp=true};
    const net=pairNet(topic+'/a/'+id,async(t,m)=>{try{const a=await dec(key,m),v=await dec(await sharedKey(pair,a.pk),b64u.dec(a.c));if(readInvite(v.k))fin({k:v.k,n:String(v.n||'').slice(0,20)})}catch(e){}},()=>setTimeout(ask,150));
    const iv=setInterval(()=>{if(!alive())return fin({err:'stop'});if(Date.now()-t0>20000)return fin({err:wasUp?'none':'net'});ask()},2000)})}
let host=null;function endHost(){if(host){clearInterval(host.iv);if(host.net)host.net.end();host.dead=true;host=null}}
async function openInvite(){if(!grp)return;if(!me.name){showTab('gruppe');showSetup();return}endHost();const h=host={};
  openPage(`<h2>Freunde einladen</h2><p>Wähle einen Weg. Nur Leute einladen, die deinen Standort sehen dürfen.</p>
    <button class="btn wab" id="iWa">Per WhatsApp schicken</button>
    <div class="codebox"><span>Oder Code vorlesen</span><b id="iCode">····–····</b><small id="iLeft">Code wird erstellt …</small></div>
    <div class="qr" id="iQr"></div><p class="foot" style="text-align:center">Oder mit der Handy-Kamera scannen</p>
    <button class="btn plainb" id="iCopy">Link kopieren</button>`,endHost);
  $('#iWa').onclick=()=>$('#shWa').click();
  $('#iCopy').onclick=async()=>{try{await navigator.clipboard.writeText(inviteUrl());$('#iCopy').textContent='✓ Link kopiert'}catch(e){$('#iCopy').outerHTML=`<p class="linkbox">${esc(inviteUrl())}</p>`}};
  (async()=>{try{if(!window.qrcode)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/qrcode.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});const q=qrcode(0,'M');q.addData(inviteUrl());q.make();if(!h.dead)$('#iQr').innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){if(!h.dead)$('#iQr').hidden=true}})();
  const fresh=async()=>{if(h.net)h.net.end();h.net=null;clearInterval(h.iv);const code=makeCode();try{const r=await hostCode(code,grp.k,n=>{if(!h.dead){toast((n||'Jemand')+' ist dabei');const l=$('#iLeft');if(l)l.dataset.ok=n||'Jemand';if(h.tick)h.tick()}});if(h.dead){r.net.end();return}h.net=r.net;$('#iCode').textContent=code;
      const tick=()=>{const l=$('#iLeft');if(!l)return;const s=Math.round((r.until-Date.now())/1000);if(s<=0){clearInterval(h.iv);r.net.end();h.net=null;$('#iCode').textContent='abgelaufen';l.innerHTML='<button class="lnk" id="iNew">Neuen Code zeigen</button>';$('#iNew').onclick=()=>{l.textContent='Code wird erstellt …';fresh()};return}
        l.textContent=(l.dataset.ok?`✓ ${l.dataset.ok} ist dabei · `:'')+(r.net.up()?`gilt noch ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} · diese Seite offen lassen`:'Kein Netz: Der Code geht nur mit Internet')};h.tick=tick;tick();h.iv=setInterval(tick,1000)}
    catch(e){if(!h.dead)$('#iLeft').textContent='Code geht gerade nicht. Nimm WhatsApp oder den QR-Code.'}};
  fresh()}
function openCode(){const o=openPage(`<h2>Code eingeben</h2><p>Jemand aus der Gruppe tippt auf „Freunde einladen“ und liest dir den Code vor.</p>${nameField()}<label class="obl" for="jCode">Code</label><input id="jCode" class="namein codein" maxlength="12" placeholder="ABCD-1234" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go"><p class="oberr" id="jErr" role="alert"></p>
    ${grp?'<p class="obwarn">Du bist schon in einer Gruppe. Beim Beitreten verlässt du sie.</p>':''}<button class="btn" id="jCodeGo">Beitreten</button>`);
  $(me.name?'#jCode':'#jName').focus();enter('#jName','#jCodeGo');enter('#jCode','#jCodeGo');
  $('#jCode').oninput=()=>{const v=normCode($('#jCode').value).slice(0,8);$('#jCode').value=v.length>4?v.slice(0,4)+'-'+v.slice(4):v;$('#jErr').textContent=''};
  $('#jCodeGo').onclick=async()=>{const er=$('#jErr'),b=$('#jCodeGo'),c=normCode($('#jCode').value);if(b.disabled)return;if(!/^[A-Z]{4}\d{4}$/.test(c)){er.textContent='Der Code hat 4 Buchstaben und 4 Zahlen.';$('#jCode').focus();return}
    if(!me.name&&!takeName())return;if(!navigator.onLine){er.textContent='Kein Netz. Der Code geht nur mit Internet.';return}
    b.disabled=true;b.textContent='Suche deine Gruppe …';er.textContent='';let r;try{r=await askCode(c,me.name,()=>page&&page.o==o)}catch(e){r={err:'net'}}
    if(!page||page.o!=o)return;if(r.err){b.disabled=false;b.textContent='Nochmal versuchen';er.textContent=r.err=='net'?'Keine Verbindung. Prüfe dein Internet.':'Keine Gruppe gefunden. Stimmt der Code? Er gilt 10 Minuten, und die andere Person muss die Einladungsseite offen haben.';return}
    if(grp&&grp.k==r.k){closePage();toast('Du bist schon in dieser Gruppe');return}b.textContent='Moment …';await joinGroup(r.k);afterJoin()}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-j]');if(!b)return;const a=b.dataset.j;if(a=='paste')pasteInvite();else if(a=='code')openCode();else if(a=='new')newGroup();else if(a=='invite')openInvite();else if(a=='gps'){if(!share)setShare(true);startGps()}});

// Großer Knopf auf „Heute“, solange etwas fehlt
function drawTop(el){let h='';if(!ART&&me.name){
  if(!grp)h=groupStart();
  else if(gpsState=='denied')h=`<div class="card gpsc"><h2>📍 Standort ist gesperrt</h2><p>Dein Handy erlaubt der App den Standort noch nicht. So geht’s:</p><ol class="steps">${IOS?`<li>iPhone-Einstellungen › Datenschutz &amp; Sicherheit › Ortungsdienste: einschalten.</li><li>Dort „Safari-Websites“ antippen: „Beim Verwenden der App“ wählen.</li><li>Hierher zurück und „Nochmal versuchen“.</li>`:ANDROID?`<li>${isApp()?'App-Symbol lange drücken › App-Info':'In Chrome links neben der Adresse auf das Symbol tippen'} › Berechtigungen.</li><li>„Standort“ erlauben.</li><li>Hierher zurück und „Nochmal versuchen“.</li>`:`<li>Neben der Adresse im Browser auf das Symbol tippen.</li><li>„Standort“ erlauben, dann „Nochmal versuchen“.</li>`}</ol><button class="btn" data-j="gps">Nochmal versuchen</button></div>`;
  else if(!gpsOn)h='<button class="btn gpsbig" data-j="gps">'+ICO.pin+'<span>GPS einschalten<small>Damit dich deine Gruppe live sieht</small></span></button>'}
  setHtml(el,h)}

// Beim Verlassen den eigenen Standort aus der Gruppe löschen
async function quitGroup(){const d=db;db=null;clearTimeout(pubT);pubT=0;grpConn=0;people=[];meet=null;chat=[];store.set('gstate',null);if(!d||!d.close)return;
  try{await d.doc('crew/'+me.id).set(null);await d.doc('crewtrack/'+me.id).set(null)}catch(e){}setTimeout(()=>{d.close();store.set('gstate',null)},1500);await new Promise(r=>setTimeout(r,1600))}
async function joinGroup(k){if(db)await quitGroup();seenPeople=false;grp={k};store.set('grp',grp);people=[];meet=null;chat=[];trN=-1;lastTr=0;drawGroupCard();await connectGroup();toast(navigator.onLine?'Du bist in der Gruppe':'Du bist dabei. Die anderen siehst du, sobald du Netz hast');saveMine(true);drawPeople()}
async function leaveGroup(){const on=grpConn;grp=null;store.set('grp',null);const q=quitGroup();drawGroupCard();drawPeople();drawDyn();drawChat();note('Keine Gruppe. Gründe eine oder tritt per Link bei.');toast(on?'Gruppe verlassen, dein Standort ist gelöscht':'Gruppe verlassen. Ohne Netz bleibt dein letzter Standort dort sichtbar');await q}

// Gemeinsame Daten: in Claude die Artifact-Datenbank, sonst die verschlüsselte Gruppe
let trk={},seenPeople=false;
function wire(){trk={};const num=v=>typeof v=='number'&&isFinite(v)?v:null;const timer=setTimeout(()=>{if(ART||!grpConn)note('Gruppe noch nicht erreichbar. Netz prüfen.')},12000);
  db.collection('crew').onSnapshot(snap=>{if(!snap.metadata.fromCache)clearTimeout(timer);
    people=snap.docs.filter(d=>d.exists).map(d=>{const v=d.data()||{};const tracks={};
      if(v.tracks&&typeof v.tracks=='object')for(const k in v.tracks)if(/^\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(v.tracks[k]))tracks[k]=v.tracks[k].filter(q=>Array.isArray(q)&&num(q[0])!=null&&num(q[1])!=null).slice(-3000);
      const hd=num(v.hd),sp=num(v.sp);return {id:d.id,hd,sp,name:String(v.name||'?').slice(0,20),color:/^#[0-9a-f]{6}$/i.test(v.color)?v.color:'#8e8e93',la:num(v.la),lo:num(v.lo),t:num(v.t)||0,share:v.share!==false,tracks:Object.keys(tracks).length?tracks:trk[d.id]||{}}});
    const srv=people.find(p=>p.id==me.id);if(ART&&srv&&srv.t>(mine.t||0)&&srv.la!=null){mine={la:srv.la,lo:srv.lo,t:srv.t,tracks:srv.tracks};store.set('mine',mine)}
    const o=people.filter(p=>p.id!=me.id).length;if(ART)note(`● Live verbunden · ${o} ${o==1?'weitere Person':'weitere Personen'}`);else syncText();if(me.auto&&o>0){const used=new Set(people.filter(p=>p.id!=me.id).map(p=>p.color));if(used.has(me.color)){const c=COLORS.find(c=>!used.has(c));if(c){me.color=c;saveMine(true)}}me.auto=false;store.set('me',me)}const f=!seenPeople&&o>0;if(f)seenPeople=true;drawPeople();drawDyn();if(f)homeView(400)},
    ()=>{clearTimeout(timer);note('Verbindung zur Gruppe getrennt. Seite später neu öffnen.')});
  if(!ART)db.collection('crewtrack').onSnapshot(snap=>{trk={};for(const d of snap.docs){const v=d.data()||{},o={};if(v.tracks&&typeof v.tracks=='object')for(const k in v.tracks)if(/^\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(v.tracks[k]))o[k]=v.tracks[k].filter(q=>Array.isArray(q)&&num(q[0])!=null&&num(q[1])!=null).slice(-600);trk[d.id]=o}
    for(const p of people)if(trk[p.id]&&p.share)p.tracks=trk[p.id];drawDyn();if(tab=='gruppe')drawDays()},()=>{});
  db.doc('crewmeta/meet').onSnapshot(d=>{const v=d.exists?d.data():null;const la=v&&num(v.la),lo=v&&num(v.lo);meet=v&&v.name&&la!=null&&lo!=null?{name:String(v.name).slice(0,40),by:String(v.by||'').slice(0,20),la,lo,t:num(v.t)||0}:null;drawPeople();drawDyn()},()=>{});
  db.collection('crewchat').orderBy('t','desc').limit(40).onSnapshot(snap=>{chat=snap.docs.filter(d=>d.exists).map(d=>{const v=d.data()||{};return {by:String(v.by||'?').slice(0,20),color:/^#[0-9a-f]{6}$/i.test(v.color)?v.color:'#8e8e93',text:String(v.text||'').slice(0,200),t:num(v.t)||0,uid:String(v.uid||'')}}).sort((a,b)=>b.t-a.t).slice(0,60);drawChat()},()=>{})}
async function connectGroup(){try{db=await mqttGroup(grp.k);wire();note('Verbinde mit der Gruppe …')}catch(e){db=null;note('Gruppe konnte nicht verbunden werden. Später erneut öffnen.')}}

// ===== Benutzerfreundlichkeit: Kompass, letzter Lift, Treffpunkt-ETA, Rückblick, Handschuh- und Akku-Modus =====
const DIRS=['N','NO','O','SO','S','SW','W','NW'];
function bearing(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];return (Math.atan2(dx,-dy)*180/Math.PI+360)%360}
const arrow=deg=>`<svg class="dir" viewBox="0 0 24 24" style="transform:rotate(${Math.round(deg)}deg)"><path d="M12 3l6 16-6-4-6 4z" fill="currentColor"/></svg>`;
function rel(p){if(mine.la==null||p.la==null)return null;const a=toXY(mine.la,mine.lo),b=toXY(p.la,p.lo);const d=dist(a,b),g=bearing(a,b);return {d,g,dir:DIRS[Math.round(g/45)%8]}}
const etaC=new Map();
function etaMin(fromLL,toLL){const a=nearestPlace(...toXY(...fromLL)),b=nearestPlace(...toXY(...toLL));if(a==b)return 3;const key=a+b;if(etaC.has(key))return etaC.get(key);const v=etaCalc(a,b);etaC.set(key,v);return v}
function etaCalc(a,b){const r=ENG.route(a,b,{blue:1,red:1,black:0,route:0},closedFn())||ENG.route(a,b,ALL,closedFn());if(!r)return null;return r.reduce((s,L)=>s+L.min,0)}
function routeTo(p){if(!onMap(p)){toast('Das liegt außerhalb des Skigebiets.');return}const a=mine.la!=null?nearestPlace(...toXY(mine.la,mine.lo),k=>k!='HO'):'';const b=nearestPlace(...toXY(p.la,p.lo),k=>k!='HO');$('#from').value=a;$('#to').value=b;showTab('route');calc();if(!a)toast('Wähle oben, wo du gerade bist')}
// Liftzeiten
const DEF_CLOSE='16:30';
function liftClose(w){const h=LIVE&&LIVE.hours&&LIVE.hours[lnorm(w.n||'')];return h||null}
const hmToDate=s=>{const [h,m]=String(s).split(':').map(Number);const d=new Date();d.setHours(h,m||0,0,0);return d};
function liftShut(w){const c=liftClose(w);return !!(c&&Date.now()>hmToDate(c).getTime())}
function lastLift(){if(mine.la==null)return null;const a=nearestPlace(...toXY(mine.la,mine.lo),k=>k!='HO');if(a=='HO'||dist(toXY(mine.la,mine.lo),[HOTEL.x,HOTEL.y])<400)return {home:true};
  const al={...allow};const r=ENG.route(a,'HO',al,closedFn())||ENG.route(a,'HO',ALL,closedFn());if(!r)return {none:true};
  const legs=mergeLegs(r);let t=0,slack=Infinity,crit=null;for(const L of legs){if(L.t=='lift'){const w=WY[L.w[0]];const c=(w&&liftClose(w))||DEF_CLOSE;const s=(hmToDate(c)-Date.now())/6e4-t;if(s<slack){slack=s;crit={n:L.n||'Lift',c,est:!(w&&liftClose(w))}}}t+=L.min}
  if(!crit)return {nolift:true,min:t};return {slack,crit,min:t,leave:new Date(Date.now()+Math.max(0,slack)*6e4)}}
let warned=0,llC=null;
function lastLiftC(){const key=(mine.la==null?'':nearestPlace(...toXY(mine.la,mine.lo)))+Math.floor(Date.now()/6e4)+JSON.stringify(allow)+onlyOpen;if(!llC||llC.key!=key)llC={key,v:lastLift()};return llC.v}
function drawLastLift(){const el=$('#lastLift');if(!el)return;const h=new Date().getHours();
  if(mine.la==null){setHtml(el,'');return}
  if(!onMap(mine)){setHtml(el,'');return}const r=lastLiftC();if(!r||r.home||h<10||h>=18){setHtml(el,'');return}
  let cls='',txt='';if(r.none){cls='bad';txt='Kein Weg über Lifte gefunden. Notfalls mit dem Skibus.'}
  else if(r.nolift){txt=`Du kommst ohne Lift zum Hotel, ca. ${fmtMin(r.min)}`}
  else if(r.slack<0){cls='bad';txt=(Date.now()>hmToDate(r.crit.c)?`${esc(r.crit.n)} ist seit ${r.crit.c} zu.`:`${esc(r.crit.n)} schließt um ${r.crit.c}${r.crit.est?' (geschätzt)':''}, das schaffst du voraussichtlich nicht mehr.`)+' Nimm den Skibus oder frag an der Talstation.'}
  else{cls=r.slack<30?'bad':r.slack<75?'warn':'';txt=`Spätestens um <b>${hm(r.leave)}</b> losfahren. ${esc(r.crit.n)} schließt um ${r.crit.c}${r.crit.est?' (geschätzt)':''}. Weg zum Hotel ca. ${fmtMin(r.min)}`;
    if(r.slack<30&&Date.now()-warned>20*6e4){warned=Date.now();toast('Jetzt Richtung Hotel aufbrechen!');try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}}
  setHtml(el,`<button class="ll ${cls}" id="llGo"><b>Letzter Lift zurück nach Zürs</b><span>${txt}</span><i>Route zum Hotel ›</i></button>`);$('#llGo').onclick=()=>$('#tHotel').click()}
// Treffpunkt: Ankunftszeit pro Person
function meetEtas(){if(!meet)return '';const ps=visiblePeople().filter(p=>p.la!=null&&onMap(p)&&Date.now()-p.t<3600e3);if(!ps.length)return '';
  return `<div class="eta">${ps.map(p=>{const m=dist(toXY(p.la,p.lo),toXY(meet.la,meet.lo))<150?0:etaMin([p.la,p.lo],[meet.la,meet.lo]);
    return `<div><i style="background:${esc(p.color)}">${esc((p.name||'?')[0].toUpperCase())}</i><span>${esc(p.self?'Du':p.name)}</span><b>${m==null?'–':m==0?'ist da':'ca. '+fmtMin(m)+' · '+hm(new Date(Date.now()+m*6e4))}</b></div>`}).join('')}</div>`}
// Tagesrückblick als Bild
async function recapImage(){const tr=(mine.tracks||{})[day]||[];const st=dayStats(tr);if(tr.length<2){toast('Für diesen Tag gibt es noch keine Spur.');return}
  const W=1080,H=1350,MH=900,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='relief.webp'});
  const P=tr.map(q=>toXY(q[0],q[1]));let x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),y0=Math.min(...P.map(p=>p[1])),y1=Math.max(...P.map(p=>p[1]));
  let w=Math.max(x1-x0,120)*1.35,h=Math.max(y1-y0,120)*1.35;if(h/w>MH/W)w=h*W/MH;else h=w*MH/W;const cx=(x0+x1)/2,cy=(y0+y1)/2;let sx=cx-w/2,sy=cy-h/2;
  const kx=img.naturalWidth/D.W,ky=img.naturalHeight/D.H;g.fillStyle='#eef3fb';g.fillRect(0,0,W,H);g.drawImage(img,sx*kx,sy*ky,w*kx,h*ky,0,0,W,MH);
  const X=p=>(p[0]-sx)/w*W,Y=p=>(p[1]-sy)/h*MH;
  // Pisten dünn
  g.lineCap=g.lineJoin='round';for(const wy of WY){if(wy.c=='free')continue;g.strokeStyle=wy.c=='lift'?'rgba(40,40,45,.7)':MCOL[wy.c];g.globalAlpha=.55;g.lineWidth=wy.c=='lift'?2:3;g.beginPath();wy.p.forEach((q,i)=>i?g.lineTo(X(q),Y(q)):g.moveTo(X(q),Y(q)));g.stroke()}
  g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=16;g.beginPath();P.forEach((q,i)=>i?g.lineTo(X(q),Y(q)):g.moveTo(X(q),Y(q)));g.stroke();g.strokeStyle=me.color;g.lineWidth=9;g.stroke();
  const e=P[P.length-1];g.fillStyle=me.color;g.beginPath();g.arc(X(e),Y(e),18,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();
  const grd=g.createLinearGradient(0,MH-160,0,MH);grd.addColorStop(0,'rgba(255,255,255,0)');grd.addColorStop(1,'#fff');g.fillStyle=grd;g.fillRect(0,MH-160,W,160);
  g.fillStyle='#fff';g.fillRect(0,MH,W,H-MH);g.fillStyle='#000';g.font='italic 800 76px Georgia,serif';g.fillText('Mein Skitag',60,MH+50);
  g.font='600 36px -apple-system,system-ui,sans-serif';g.fillStyle='#6e6e73';g.fillText(new Date(day+'T12:00').toLocaleDateString('de-AT',{weekday:'long',day:'numeric',month:'long'})+' · Lech Zürs am Arlberg',60,MH+105);
  const S=[[nf(st.m/1000,1)+' km','bergab'],[nf(st.dn)+' m','Tiefenmeter'],[String(st.runs),'Abfahrten'],[st.top?nf(st.top)+' m':'–','höchster Punkt']];
  S.forEach(([v,l],i)=>{const x=50+i*255;g.fillStyle='#000';g.font='800 54px -apple-system,system-ui,sans-serif';g.fillText(v,x,MH+260);g.fillStyle='#6e6e73';g.font='600 30px -apple-system,system-ui,sans-serif';g.fillText(l,x,MH+305)});
  g.fillStyle='#0a6cff';g.font='700 30px -apple-system,system-ui,sans-serif';g.fillText((me.name?me.name+' · ':'')+'Zürs Ski-App',60,H-50);
  const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9));const file=new File([blob],'skitag-'+day+'.jpg',{type:'image/jpeg'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Mein Skitag',text:`Mein Skitag in Zürs: ${nf(st.m/1000,1)} km, ${nf(st.dn)} Tiefenmeter, ${st.runs} Abfahrten`});return}}catch(e){if(e&&e.name=='AbortError')return}
  const u=URL.createObjectURL(blob);const o=document.createElement('div');o.className='camv';o.innerHTML=`<div class="camb"><img src="${u}" alt="Tagesrückblick"><div class="camf"><b>Bild lange drücken zum Sichern</b><a href="${u}" download="skitag-${day}.jpg">Laden ›</a><button aria-label="Schließen">✕</button></div></div>`;o.onclick=ev=>{if(ev.target==o||ev.target.closest('button'))o.remove()};document.body.appendChild(o)}
$('#recap').onclick=()=>{recapImage().catch(()=>toast('Bild konnte nicht erstellt werden.'))};
// Handschuh-Modus
let glove=store.get('glove',false);
function applyGlove(){document.documentElement.classList.toggle('glove',glove);$('#gloveSw').checked=glove;$('#thumb').hidden=!glove;setTimeout(()=>{applyFrac(frac);clampVb();soon()},50)}
$('#gloveSw').onchange=ev=>{glove=ev.target.checked;store.set('glove',glove);applyGlove()};
$('#thPos').onclick=()=>{showTab('karte');$('#zme').click()};$('#thHotel').onclick=()=>$('#tHotel').click();$('#thGroup').onclick=()=>showTab('gruppe');$('#thSos').onclick=()=>showTab('notfall');
applyGlove();
// Akku sparen
let saveMan=store.get('saver',false),batLow=false;
const saver=()=>saveMan||batLow;
function applySaver(){$('#saverSw').checked=saveMan;$('#saverSub').textContent=batLow&&!saveMan?'Automatisch an: Akku unter 30 %':saveMan?'An: GPS gröber, Position nur jede Minute senden':'Schaltet sich bei unter 30 % Akku selbst ein (Android)';
  if(gpsOn&&watch!=null)watchGps()}
$('#saverSw').onchange=ev=>{saveMan=ev.target.checked;store.set('saver',saveMan);applySaver()};
if(navigator.getBattery)navigator.getBattery().then(b=>{const f=()=>{const was=batLow;batLow=b.level<.3&&!b.charging;if(was!=batLow){applySaver();if(batLow)toast('Akku unter 30 %: Akku-Sparmodus an')}};b.addEventListener('levelchange',f);b.addEventListener('chargingchange',f);f()}).catch(()=>{});
applySaver();
// Erster Start
let invNow=null;
function onboarding(force){if(!force&&(invNow||page)){return}
  if(!force&&(store.get('onb',false)||me.name)){store.set('onb',true);return}
  const o=document.createElement('div');o.className='onb';document.body.appendChild(o);let step=0,col=me.color,picked=false;
  const steps=ART?['name']:['name','group'];
  const done=()=>{store.set('onb',true);o.remove();drawToday();drawPeople();drawDyn()};
  function show(){const s=steps[step],dots=`<div class="dots">${steps.map((_,i)=>`<i class="${i==step?'on':''}"></i>`).join('')}</div>`;
    if(s=='name'){o.innerHTML=`<div class="ob"><img src="icon-192.png" alt="" class="obi"><h2>Servus in Zürs!</h2><p>${ART?'So sehen dich die anderen auf der Karte.':'Nur dein Name, dann kann’s losgehen.'}</p>
      <label class="obl">Wie heißt du?</label><input id="obName" class="namein" maxlength="20" placeholder="Vorname" value="${esc(me.name)}" autocomplete="given-name">
      <label class="obl">Deine Farbe auf der Karte</label><div class="colors obc">${COLORS.map(c=>`<button data-c="${c}" aria-label="Farbe" aria-pressed="${c==col}" style="background:${c}"></button>`).join('')}</div>
      <button class="btn" id="obNext">Weiter</button>${dots}</div>`;
      o.querySelector('.obc').onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;picked=true;col=b.dataset.c;o.querySelectorAll('.obc button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==col))};
      $('#obName').onkeydown=ev=>{if(ev.key=='Enter')$('#obNext').click()};
      $('#obNext').onclick=()=>{const n=$('#obName').value.trim().replace(/\s+/g,' ');if(!n){$('#obName').focus();return}me.name=n.slice(0,20);me.color=col;me.auto=!picked;store.set('me',me);saveMine(true);step++;step<steps.length?show():done()}}
    else{const inG=!!grp;o.innerHTML=`<div class="ob"><div class="obbig">👋</div><h2>${inG?'Du bist in der Gruppe':'Deine Skigruppe'}</h2><p>${inG?'Du siehst auf „Heute“, wo die anderen sind.':'Hast du eine Einladung bekommen oder startest du eine neue Gruppe?'}</p>
      ${inG?'':'<button class="btn" id="obP">Einladung einfügen</button><button class="btn plainb" id="obC">Code eingeben</button><button class="btn plainb" id="obN">Neue Gruppe gründen</button>'}<button class="btn ${inG?'':'plainb'}" id="obDone">${inG?'Los geht’s':'Später'}</button>${dots}</div>`;
      $('#obDone').onclick=()=>{done();if(inG&&!gpsOn)gpsPage()};if(!inG){$('#obP').onclick=()=>{done();pasteInvite()};$('#obC').onclick=()=>{done();openCode()};$('#obN').onclick=()=>{done();newGroup()}}}}
  show()}
$('#obAgain').onclick=()=>onboarding(true);
setTimeout(()=>onboarding(false),400);
setInterval(()=>{if(tab=='heute')drawLastLift()},60000);

// Tabs
function showTab(t){if(card&&t!=tab)closeCard();if(t=='notfall'&&tab!='notfall')lastTab=tab;const was=tab;tab=t;document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id=='p-'+t));document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.p==t));
  if(t=='route')needPresets();if(t=='gruppe'){if(!me.name)showSetup();else{$('#setup').hidden=true;$('#groupMain').hidden=false}drawChat();drawGroupCard()}
  drawPeople();if(t=='heute'&&liveDirty)drawLive();
  $('#scroll').scrollTop=0;applyFrac(tabFrac(t));if(was=='route'||t=='route')drawLines();drawDyn()}
$('#nav').onclick=ev=>{const b=ev.target.closest('[data-p]');if(b)showTab(b.dataset.p)};

// Offline und Installation
function offlineUI(){const off=!navigator.onLine;$('#offl').classList.toggle('on',off);$('#offl').textContent=off?'Offline'+(LIVE?' · Live-Stand '+hm(new Date(LIVE.t)):''):''}
addEventListener('online',()=>{offlineUI();loadLive();saveTiles();for(const [q,e] of tiles)if(e.bad)tiles.delete(q);invalidate();if(db&&db.wake)db.wake();else if(!ART&&grp&&!db)connectGroup()});addEventListener('offline',offlineUI);
// App weitergeben und installieren
const shareUrl=()=>typeof grp!='undefined'&&grp&&grp.k&&typeof inviteUrl=='function'?inviteUrl():APP_URL;
const shareText=()=>`Unsere Ski-App für Zürs und Lech: Pistenkarte, Routen, Live-Lifte, Webcams${shareUrl()!=APP_URL?' und unsere Gruppe':''}. Link öffnen und als App aufs Handy speichern:`;
$('#shWa').onclick=()=>{const u='https://wa.me/?text='+encodeURIComponent(shareText()+' '+shareUrl());if(!window.open(u,'_blank'))location.href=u};
$('#shAny').onclick=async()=>{try{if(navigator.share){await navigator.share({title:'Zürs Ski-App',text:shareText(),url:shareUrl()});return}}catch(e){if(e&&e.name=='AbortError')return}
  try{await navigator.clipboard.writeText(shareText()+' '+shareUrl());toast('Link kopiert')}catch(e){toast(shareUrl())}};
let instEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;drawInstall()});addEventListener('appinstalled',()=>{instEv=null;store.set('instX',true);drawInstall()});
function drawInstall(){const el=$('#install');if(!el)return;const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(ART||standalone||store.get('instX',false)||!(ios||android||instEv)){el.innerHTML='';return}
  const inApp=/FBAN|FBAV|Instagram|WhatsApp|Line\//.test(ua),safari=ios&&/Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS/.test(ua);
  const shareIco='<svg class="ios" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/></svg>';
  let body;if(instEv)body=`<span>Ein Tipp, dann liegt die App als Symbol auf deinem Startbildschirm.</span><button class="btn" id="instGo">Installieren</button>`;
  else if(ios&&(inApp||!safari&&!/CriOS/.test(ua)))body=`<ol><li>Oben rechts auf <b style="display:inline;font-size:inherit">…</b> bzw. „In Safari öffnen“ tippen</li><li>In Safari unten auf ${shareIco} Teilen</li><li>„Zum Home-Bildschirm“ wählen</li></ol>`;
  else if(ios)body=`<ol><li>Unten (oder oben) auf ${shareIco} Teilen tippen</li><li>Nach unten scrollen: „Zum Home-Bildschirm“</li><li>Oben rechts „Hinzufügen“</li></ol>`;
  else body=`<ol><li>Oben rechts auf ⋮ tippen</li><li>„App installieren“ oder „Zum Startbildschirm hinzufügen“</li></ol>`;
  el.innerHTML=`<div class="inst"><img src="icon-192.png" alt=""><div style="flex:1"><b>Als App aufs Handy</b>${body}</div><button class="x" id="instX" aria-label="Ausblenden">✕</button></div>`;
  $('#instX').onclick=()=>{store.set('instX',true);drawInstall()};const g=$('#instGo');if(g)g.onclick=async()=>{instEv.prompt();try{await instEv.userChoice}catch(e){}instEv=null;drawInstall()}}
drawInstall();
// Scharfe Karte von Lech und Zürs nach und nach speichern (rund 3 MB), nicht im Datensparmodus
const tileList=()=>{const o=[];for(const n of ['a','b'])for(let x=0;x<SETS[n].c;x++)for(let y=0;y<SETS[n].r;y++)o.push(tileUrl(n,x,y));return o};
async function saveTiles(){if(ART||!('caches' in window)||navigator.connection&&navigator.connection.saveData)return;try{const c=await caches.open('zs-tiles-'+TV);for(const u of tileList()){if(!navigator.onLine)return;if(await c.match(u))continue;const r=await fetch(u);if(r.ok&&!await c.match(u))await c.put(u,r);await new Promise(f=>setTimeout(f,60))}offlineState()}catch(e){}}
async function offlineState(){if(ART){$('#offSub').textContent='Offline geht nur in der installierten App.';$('#installSub').innerHTML=`<a href="${APP_URL}">App im Browser öffnen</a>, dann auf dem iPhone in Safari: Teilen › Zum Home-Bildschirm.`;return}
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  $('#installSub').textContent=standalone?'Installiert ✓':'iPhone: in Safari Teilen › Zum Home-Bildschirm. Android: Menü › App installieren.';
  if(!('serviceWorker' in navigator)){$('#offSub').textContent='Dieser Browser kann nichts offline speichern.';return}
  try{await navigator.serviceWorker.ready;const c=await caches.open('zs-app-10');const ks=await c.keys();const all=tileList(),tc=await caches.open('zs-tiles-'+TV),n=(await tc.keys()).filter(r=>/\/tiles\/[ab]\//.test(r.url)).length,ok=ks.length>=6;$('#offSub').textContent=!ok?'Wird gespeichert …':n>=all.length?'Gespeichert: funktioniert ohne Netz, auch in der Nahansicht':`Funktioniert ohne Netz · scharfe Nahansicht ${Math.round(n/all.length*100)} %`;$('#offVal').textContent=ok&&n>=all.length?'✓':''}catch(e){$('#offSub').textContent='Wird beim nächsten Start gespeichert.'}}
if(!ART&&'serviceWorker' in navigator&&location.protocol=='https:'){let had=!!navigator.serviceWorker.controller,rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload()}});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});setTimeout(offlineState,2500);setTimeout(saveTiles,8000)}).catch(()=>{})}

// Start
readTheme();mqDark.addEventListener('change',readTheme);new MutationObserver(readTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
drawFilters();drawLayers();applyFrac(tabFrac('heute'));drawLines();drawDyn();drawPeople();drawChat();offlineUI();new ResizeObserver(measure).observe(box);addEventListener('resize',measure);
(window.requestIdleCallback||(f=>setTimeout(f,60)))(()=>{drawLive();offlineState()});
if(!ART&&store.get('gps',false)&&me.name)startGps();// erst hier: braucht den Akku-Modus
setInterval(()=>{if(document.visibilityState!='visible')return;demoT+=2;if(demo&&!g0&&!anim&&layers.people)drawDyn();if(demoT%20==0){drawPeople();if(!g0&&!anim&&!demo)drawDyn()}},2000);
// Zurück aus dem Hintergrund: GPS und Verbindung sofort wieder aufnehmen
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden'){if(storeT)flushMine();return}if(gpsOn)watchGps();else if(gpsState=='denied'&&navigator.permissions)navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state=='granted')startGps()}).catch(()=>{});if(db&&db.wake&&!grpConn)db.wake();drawPeople();drawDyn()});
if(!ART){loadLive();setInterval(()=>{if(document.visibilityState=='visible'&&navigator.onLine&&(!LIVE||Date.now()-LIVE.t>10*6e4))loadLive()},60000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&navigator.onLine&&(!LIVE||Date.now()-LIVE.t>10*6e4))loadLive()})}
(async()=>{
  if(ART){note('Verbinde mit der Gruppe …');try{db=await window.claude.use('db')}catch(e){db=null}
    drawGroupCard();if(!db){note('Gruppen-Sync ist hier nicht verfügbar. Deine Daten bleiben auf diesem Gerät.');return}wire();return}
  const takeHash=()=>{const inv=readInv(location.hash);if(inv)history.replaceState(null,'',location.pathname);return inv};invNow=takeHash();
  addEventListener('hashchange',()=>{const i=takeHash();if(i)showInvite(i)});if(invNow)showInvite(invNow);
  drawGroupCard();if(grp)await connectGroup();else note('Keine Gruppe. Gründe eine oder tritt per Link bei.')})();
}
