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
const label=w=>w.n||(w.r?'Piste '+w.r:(w.c=='lift'?'Lift':'Verbindung'));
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

// Karte
const svg=$('#map'),box=$('#mapbox');let vb={x:0,y:0,w:D.W,h:D.H};
const WIDE={x:-832.3,y:-723.6,w:2798,h:2560};
const TOWNS=[['St. Anton',47.1274,10.2638],['Warth',47.2581,10.1831],['Schröcken',47.2581,10.0923]].map(([n,la,lo])=>{const [x,y]=toXY(la,lo);return {n,x,y}});
const asp=()=>{const r=box.getBoundingClientRect();return (r.height||1)/(r.width||1)};
const MAXW=()=>Math.max(WIDE.w,WIDE.h/asp());
function clampVb(){vb.w=Math.min(MAXW(),Math.max(60,vb.w));vb.h=vb.w*asp();const fx=(lo,hi,v,sz)=>sz>=hi-lo?lo+(hi-lo-sz)/2:Math.max(lo,Math.min(hi-sz,v));vb.x=fx(WIDE.x,WIDE.x+WIDE.w,vb.x,vb.w);vb.y=fx(WIDE.y,WIDE.y+WIDE.h,vb.y,vb.h)}
function fitTo(x0,y0,x1,y1,pad=60){const a=asp();let w=Math.max(x1-x0+pad*2,100),h=Math.max(y1-y0+pad*2,100);if(h/w>a)w=h/a;else h=w*a;vb={x:(x0+x1)/2-w/2,y:(y0+y1)/2-h/2,w,h};clampVb();drawAll()}
function fitAll(){fitTo(60,60,D.W-60,D.H-60,0)}
const k=()=>vb.w/(box.clientWidth||1);
function setVb(){svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);const m=k()*100*10;const nice=[50,100,200,500,1000,2000,5000,10000].find(v=>v>=m*.6)||10000;$('#scale').innerHTML=`${nice>=1000?nice/1000+' km':nice+' m'}<i style="width:${nice/10/k()}px"></i>`}
const COL={blue:'var(--blue)',red:'var(--red)',black:'var(--black)',route:'var(--route)',free:'var(--route)',lift:'var(--lift)',walk:'#8e8e93'};
const MCOL={blue:'#2f6fd6',red:'#e23b46',black:'#1c1c1e',route:'#e0782a',free:'#e0782a'};
const pts=p=>p.map(q=>q[0]+','+q[1]).join(' ');
const NS='vector-effect="non-scaling-stroke"';
// Linien (Pisten, Lifte, Route) – Strichbreite in Bildschirmpixeln, nur bei Änderungen neu
function drawLines(){const hasR=route.length>0,inR=new Set(route.flatMap(L=>L.w));
  let s=`<image class="relief" href="relief-wide.jpg" x="${WIDE.x}" y="${WIDE.y}" width="${WIDE.w}" height="${WIDE.h}" preserveAspectRatio="none"/><image class="relief" href="relief.jpg" x="0" y="0" width="${D.W}" height="${D.H}" preserveAspectRatio="none"/>`;
  const order=['free','blue','red','black','route','lift'];
  for(const t of order)for(const w of WY){if(w.c!=t)continue;if(t=='free'&&!layers.free&&!inR.has(w.i))continue;const on=selW==w.i,cl=isClosed(w);
    const dim=(hasR&&!inR.has(w.i)&&!on)||(tab=='route'&&!hasR&&w.c!='lift'&&!allow[w.c=='free'?'route':w.c]);const op=dim?.3:cl?.55:1,P2=pts(w.p);
    if(t=='lift'){s+=`<polyline points="${P2}" fill="none" stroke="#fff" stroke-width="${on?6:3.4}" ${NS} opacity="${op*.6}"/><polyline points="${P2}" fill="none" stroke="${on?'var(--tint)':cl?'#8e8e93':'#2c2c30'}" stroke-width="${on?3:1.5}" ${cl?'stroke-dasharray="5 4"':''} ${NS} opacity="${op}"/>`;continue}
    const c=cl?'#8e8e93':MCOL[t],wd=t=='free'?1.6:2.4;
    if(on)s+=`<polyline points="${P2}" fill="none" stroke="var(--tint)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" ${NS} opacity=".3"/>`;
    s+=`<polyline points="${P2}" fill="none" stroke="#fff" stroke-width="${wd+1.6}" stroke-linecap="round" stroke-linejoin="round" ${NS} opacity="${op*(t=='free'?.35:.6)}"/><polyline points="${P2}" fill="none" stroke="${c}" stroke-width="${wd}" ${t=='route'||cl?'stroke-dasharray="6 4"':t=='free'?'stroke-dasharray="2 4"':''} stroke-linecap="round" stroke-linejoin="round" ${NS} opacity="${op}"/>`}
  for(const L of route){const P2=pts(L.p);s+=`<polyline points="${P2}" fill="none" stroke="var(--tint)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" ${NS} opacity=".28"/><polyline points="${P2}" fill="none" stroke="${L.t=='lift'?'var(--tint)':COL[L.t]}" stroke-width="${L.t=='lift'?3:4.5}" ${L.t=='walk'?'stroke-dasharray="2 5"':''} stroke-linecap="round" stroke-linejoin="round" ${NS}/>`}
  for(const w of WY){if(w.c=='free'&&!layers.free)continue;s+=`<polyline data-w="${w.i}" points="${pts(w.p)}" fill="none" stroke="transparent" stroke-width="18" ${NS} style="cursor:pointer"/>`}
  $('#lines').innerHTML=s}
// Beschriftungen und Symbole – skalieren mit dem Zoom
function drawBase(){const u=k();let s='';
  for(const t of TOWNS)s+=`<circle cx="${t.x}" cy="${t.y}" r="${4*u}" fill="#636366"/><text x="${t.x+8*u}" y="${t.y-6*u}" class="lbl" style="font-size:${13*u}px;font-weight:600;font-style:italic;fill:#48484a;stroke-width:${3*u}px">${t.n}</text>`;
  // Liftsymbol an der Bergstation, ab mittlerem Zoom
  if(u<2.2)for(const w of WY){if(w.c!='lift')continue;const b=w.p[w.p.length-1];s+=`<rect x="${b[0]-2.5*u}" y="${b[1]-2.5*u}" width="${5*u}" height="${5*u}" fill="${isClosed(w)?'#8e8e93':'var(--lift)'}"/>`}
  if(layers.huts)HUTS.forEach((h,i)=>{s+=`<g data-hut="${i}" style="cursor:pointer"><circle cx="${h.x}" cy="${h.y}" r="${16*u}" fill="transparent"/><rect x="${h.x-8*u}" y="${h.y-8*u}" width="${16*u}" height="${16*u}" rx="${4*u}" fill="var(--hut)" stroke="#fff" stroke-width="${1.5*u}"/><path d="M${h.x-4.5*u} ${h.y+.5*u}L${h.x} ${h.y-4*u}L${h.x+4.5*u} ${h.y+.5*u}V${h.y+4.5*u}H${h.x-4.5*u}Z" fill="#fff"/></g>`});
  const placed=[];const fs=13*u;const keys=Object.keys(P).filter(id=>id!='HO').sort((a,b)=>(P[a].t=='v'?0:1)-(P[b].t=='v'?0:1));
  for(const id of keys){const n=P[id],v=n.t=='v',isSel=sel==id,r=(v?4:4.5)*u;
    s+=`<g data-n="${id}" style="cursor:pointer"><circle cx="${n.x}" cy="${n.y}" r="${22*u}" fill="transparent"/>${isSel?`<circle cx="${n.x}" cy="${n.y}" r="${13*u}" fill="var(--tint)" opacity=".3"/>`:''}<circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${isSel?'var(--tint)':v?'#1c1c1e':'#fff'}" stroke="${isSel?'#fff':'#1c1c1e'}" stroke-width="${2*u}"/></g>`;
    if(u>3.2&&!v&&!isSel)continue;
    const lab=n.n,f=(v?fs*1.55:fs),w=lab.length*f*.55,h=f;
    const cands=[[n.x+9*u,n.y-5*u,'start'],[n.x-9*u,n.y-5*u,'end'],[n.x,n.y-12*u,'middle'],[n.x,n.y+f+8*u,'middle']];
    for(const [lx,ly,an] of cands){const x0=an=='start'?lx:an=='end'?lx-w:lx-w/2,bb=[x0,ly-h,x0+w,ly+3*u];
      if(!placed.some(p=>bb[0]<p[2]&&bb[2]>p[0]&&bb[1]<p[3]&&bb[3]>p[1])||(isSel||v)&&an=='middle'&&ly>n.y){placed.push(bb);s+=`<text x="${lx}" y="${ly}" text-anchor="${an}" class="lbl" style="font-size:${f}px;font-weight:${v?800:600};${v?"font-family:Georgia,'Times New Roman',serif;font-style:italic;letter-spacing:-.01em;":''}stroke-width:${(v?3.6:3)*u}px">${esc(lab)}${!v?`<tspan style="font-weight:400;font-size:${f*.8}px" fill="#555"> ${n.h}</tspan>`:`<tspan x="${lx}" dy="${fs*.95}" style="font:600 ${fs*.75}px -apple-system,system-ui,sans-serif;fill:#333">${n.h}</tspan>`}</text>`;break}}}
  {const h=HOTEL,on=sel=='HO',cy=h.y-22*u;s+=`<g data-n="HO" style="cursor:pointer"><circle cx="${h.x}" cy="${cy}" r="${20*u}" fill="transparent"/>${on?`<circle cx="${h.x}" cy="${cy}" r="${19*u}" fill="var(--hotel)" opacity=".3"/>`:''}<path d="M${h.x} ${h.y}L${h.x-7*u} ${cy+8*u}A${13*u} ${13*u} 0 1 1 ${h.x+7*u} ${cy+8*u}Z" fill="var(--hotel)" stroke="#fff" stroke-width="${2*u}" stroke-linejoin="round"/><g transform="translate(${h.x-8*u} ${cy-8*u}) scale(${.667*u})">${ICO.bed.replace(/<\/?svg[^>]*>/g,'')}</g>`+(u<3.2?`<text x="${h.x+17*u}" y="${cy+4*u}" class="lbl" style="font-size:${13*u}px;font-weight:700;fill:var(--hotel);stroke-width:${3.2*u}px">Hotel Ulli</text>`:'')+'</g>'}
  $('#base').innerHTML=s;setVb()}
function drawDyn(){const u=k();let s='';const ps=layers.people?visiblePeople():visiblePeople().filter(p=>p.self);
  if(meet){const [x,y]=toXY(meet.la,meet.lo);s+=`<g><path d="M${x} ${y}V${y-30*u}" stroke="#1c1c1e" stroke-width="${2*u}"/><path d="M${x} ${y-30*u}h${18*u}l-${4*u} ${6*u}l${4*u} ${6*u}h-${18*u}z" fill="#ff9500" stroke="#fff" stroke-width="${1*u}"/><circle cx="${x}" cy="${y}" r="${3*u}" fill="#1c1c1e"/></g>`}
  if(layers.tracks&&(tab=='gruppe'||tab=='heute'))for(const p of ps){const tr=(p.tracks||{})[day]||[];if(tr.length<2)continue;const P2=tr.map(q=>toXY(q[0],q[1]).join(',')).join(' ');
    s+=`<polyline points="${P2}" fill="none" stroke="#fff" stroke-width="6" ${NS} stroke-linejoin="round" stroke-linecap="round" opacity=".8"/><polyline points="${P2}" fill="none" stroke="${esc(p.color)}" stroke-width="3.5" ${NS} stroke-linejoin="round" stroke-linecap="round" ${day==today()?'':'stroke-dasharray="6 4"'}/>`}
  if(day==today())for(const p of ps){if(p.la==null)continue;const [x,y]=toXY(p.la,p.lo),old=Date.now()-p.t>3*3600e3;
    if(p.self&&p.acc&&gpsOn)s+=`<circle cx="${x}" cy="${y}" r="${Math.max(p.acc/10,11*u)}" fill="var(--tint)" opacity=".12"/>`;
    if(!old)s+=`<circle cx="${x}" cy="${y}" r="${11*u}" fill="${esc(p.color)}" class="pulse"/>`;
    s+=`<g opacity="${old?.5:1}"><circle cx="${x}" cy="${y}" r="${11*u}" fill="${esc(p.color)}" stroke="#fff" stroke-width="${2.5*u}"/><text x="${x}" y="${y+4.5*u}" text-anchor="middle" style="font:700 ${12*u}px -apple-system,system-ui,sans-serif" fill="#fff">${esc((p.name||'?')[0].toUpperCase())}</text>${u<4.5?`<text x="${x}" y="${y+26*u}" text-anchor="middle" class="lbl" style="font-size:${12*u}px;font-weight:600;stroke-width:${3*u}px">${esc(p.name)}</text>`:''}</g>`}
  $('#dyn').innerHTML=s}
function drawAll(){drawLines();drawBase();drawDyn()}
let raf=0;function soon(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;drawBase();drawDyn()})}
function zoomAt(f,cx,cy){cx??=vb.x+vb.w/2;cy??=vb.y+vb.h/2;const w=Math.min(MAXW(),Math.max(60,vb.w*f)),r=w/vb.w;vb.x=cx-(cx-vb.x)*r;vb.y=cy-(cy-vb.y)*r;vb.w=w;clampVb();setVb();soon()}
$('#zin').onclick=()=>zoomAt(.6);$('#zout').onclick=()=>zoomAt(1/.6);$('#zfit').onclick=fitAll;
function toMap(cx,cy){const r=svg.getBoundingClientRect();return [vb.x+(cx-r.left)*vb.w/r.width,vb.y+(cy-r.top)*vb.h/r.height]}
function focusOn(x,y,w=300){vb.w=w;clampVb();vb.x=x-vb.w/2;vb.y=y-vb.h/2;clampVb();setVb();soon()}
const ptrs=new Map();let g0=null,lastTap=0;
svg.addEventListener('pointerdown',ev=>{try{svg.setPointerCapture(ev.pointerId)}catch(e){}ptrs.set(ev.pointerId,[ev.clientX,ev.clientY]);
  if(ptrs.size==1)g0={x:ev.clientX,y:ev.clientY,vb:{...vb},moved:false,target:ev.target};
  if(ptrs.size==2){const [a,b]=[...ptrs.values()];g0={pinch:true,d:Math.hypot(a[0]-b[0],a[1]-b[1]),c:toMap((a[0]+b[0])/2,(a[1]+b[1])/2),vb:{...vb},moved:true}}});
svg.addEventListener('pointermove',ev=>{if(!ptrs.has(ev.pointerId)||!g0)return;ptrs.set(ev.pointerId,[ev.clientX,ev.clientY]);const r=svg.getBoundingClientRect();
  if(g0.pinch&&ptrs.size==2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const w=Math.min(MAXW(),Math.max(60,g0.vb.w*g0.d/d));const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    vb.w=w;vb.h=w*r.height/r.width;vb.x=g0.c[0]-(mx-r.left)*vb.w/r.width;vb.y=g0.c[1]-(my-r.top)*vb.h/r.height;setVb();return}
  if(g0.pinch)return;const dx=ev.clientX-g0.x,dy=ev.clientY-g0.y;if(Math.abs(dx)+Math.abs(dy)>7)g0.moved=true;
  if(g0.moved){follow=false;vb.x=g0.vb.x-dx*vb.w/r.width;vb.y=g0.vb.y-dy*vb.h/r.height;clampVb();setVb()}});
function endPtr(ev){if(!ptrs.has(ev.pointerId))return;ptrs.delete(ev.pointerId);if(ptrs.size>0)return;const g=g0;g0=null;if(!g)return;
  if(g.moved){clampVb();soon();return}
  const now=Date.now();if(now-lastTap<300){lastTap=0;const p=toMap(ev.clientX,ev.clientY);zoomAt(.55,p[0],p[1]);return}lastTap=now;
  const p=toMap(ev.clientX,ev.clientY);
  if(picking){setMyPos(...toLL(p[0],p[1]));return}
  const t=g.target.closest?g.target:null,n=t&&t.closest('[data-n]'),h=t&&t.closest('[data-hut]'),w=t&&t.closest('[data-w]');
  if(n)showPlace(n.dataset.n);else if(h)showHut(+h.dataset.hut);else if(w)showWay(+w.dataset.w);else if(card)closeCard()}
svg.addEventListener('pointerup',endPtr);svg.addEventListener('pointercancel',ev=>{ptrs.delete(ev.pointerId);if(!ptrs.size)g0=null});
svg.addEventListener('wheel',ev=>{ev.preventDefault();const p=toMap(ev.clientX,ev.clientY);zoomAt(ev.deltaY>0?1.18:.85,p[0],p[1])},{passive:false});
new ResizeObserver(()=>{box.classList.toggle('tiny',box.clientHeight<240);clampVb();setVb();soon()}).observe(box);
let follow=false;
$('#zme').onclick=()=>{if(mine.la==null){if(!ART&&!gpsOn){startGps();return}showTab('gruppe');note('Setze zuerst deinen Standort.');return}const [x,y]=toXY(mine.la,mine.lo);follow=gpsOn;focusOn(x,y,240)};

// Höhenprofil entlang einer Linienfolge [[pts,typ],...]
function profile(parts){const Q=[];let acc=0;for(const [p,t] of parts)for(let j=0;j<p.length;j++){if(Q.length&&j)acc+=dist(p[j-1],p[j]);Q.push([acc,elev(p[j][0],p[j][1]),t])}
  if(Q.length<2)return '';const mx=acc||1,hs=Q.map(p=>p[1]),lo=Math.min(...hs),hi=Math.max(...hs),rg=Math.max(50,hi-lo);
  const X=d=>d/mx*1000,Y=h=>190-(h-lo)/rg*170;let segs='';
  for(let j=1;j<Q.length;j++){const a=Q[j-1],b=Q[j];segs+=`<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${COL[b[2]]}" stroke-width="3" ${b[2]=='lift'?'stroke-dasharray="6 5"':''} vector-effect="non-scaling-stroke" stroke-linecap="round"/>`}
  const area=`<path d="M0 200 ${Q.map(p=>`L${X(p[0])} ${Y(p[1])}`).join(' ')} L1000 200Z" fill="var(--tint)" opacity=".08"/>`;
  return `<div class="prof"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-label="Höhenprofil">${area}${segs}</svg><div class="pl"><span>${nf(lo)} m tiefster Punkt</span><span>${nf(mx/1000,1)} km</span><span>${nf(hi)} m höchster Punkt</span></div></div>`}
const stTxt=w=>{const s=status(w);return s=='open'?'<b class="st-open">● geöffnet</b>':s=='closed'?'<b class="st-closed">● geschlossen</b>':''};

// Detail-Karten
function setCard(html){$('#cardSlot').innerHTML=html;$('#scroll').scrollTop=0;const c=$('#cx');if(c)c.onclick=closeCard}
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
function showHut(i){const h=HUTS[i];sel=null;selW=null;card={type:'h',i};let d='';if(mine.la!=null){const m=dist(toXY(mine.la,mine.lo),[h.x,h.y]);d=' · '+(m<1000?Math.round(m/10)*10+' m':nf(m/1000,1)+' km')+' von dir'}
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
const IDX=searchIndex();
$('#q').addEventListener('input',()=>{const q=norm($('#q').value.trim());if(!q){$('#results').innerHTML='';return}
  const hits=IDX.filter(x=>norm(x.n).includes(q)||norm(x.s).includes(q)).sort((a,b)=>norm(a.n).indexOf(q)-norm(b.n).indexOf(q)).slice(0,10);
  $('#results').innerHTML=hits.length?`<div class="list" style="margin:6px 0">${hits.map((x,j)=>`<button class="item chev" data-r="${j}"><span class="ico" style="background:${x.c}">${x.i}</span><span class="txt">${esc(x.n)}<span class="sub">${esc(x.s)}</span></span></button>`).join('')}</div>`:'<p class="foot">Nichts gefunden.</p>';
  $('#results')._h=hits});
$('#results').onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b)return;const x=$('#results')._h[+b.dataset.r];$('#q').value='';$('#results').innerHTML='';
  if(x.k=='n'){showPlace(x.id);setTimeout(()=>focusOn(P[x.id].x,P[x.id].y,300),330)}else if(x.k=='h'){showHut(x.id);setTimeout(()=>focusOn(HUTS[x.id].x,HUTS[x.id].y,260),330)}else{showWay(x.id);setTimeout(()=>fitPts(WY[x.id].p),330)}};
function fitPts(ps){const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]);fitTo(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),50)}
const LAY={huts:'Hütten',people:'Gruppe',tracks:'Spuren',free:'Freeride'};
function drawLayers(){$('#layers').innerHTML=Object.keys(LAY).map(k=>`<button class="chip" data-l="${k}" aria-pressed="${!!layers[k]}">${layers[k]?'✓ ':''}${LAY[k]}</button>`).join('')}
$('#layers').onclick=ev=>{const b=ev.target.closest('[data-l]');if(!b)return;layers[b.dataset.l]=!layers[b.dataset.l];store.set('layers',layers);drawLayers();drawAll()};

// Sheet: stufenlos ziehbar, Größe je Tab gemerkt
const DEF={heute:.7,karte:.34,route:.56,gruppe:.6,mehr:1,notfall:1};let frac=.5,sizes=store.get('sizes',{});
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
function drawPresets(){presetRoutes=PRESETS.map(p=>multi(p.w,p.al));
  $('#presets').innerHTML=PRESETS.map((p,i)=>{const r=presetRoutes[i];if(!r)return `<div class="item"><span class="txt">${esc(p.n)}<span class="sub">Heute nicht möglich: Teile sind laut Live-Status geschlossen.</span></span></div>`;const s=summary(r);
  return `<button class="item chev" data-pr="${i}"><span class="txt">${esc(p.n)} ${[...s.kinds].map(t=>`<i class="dot d-${t}"></i>`).join(' ')}<span class="sub">${esc(p.d)}<br>${nf(s.m/1000,1)} km · ${nf(s.dn)} m bergab · ca. ${fmtMin(s.min)}</span></span></button>`}).join('')}
function openPreset(i){$('#from').value='';$('#to').value='';if(!presetRoutes[i])return;showRoute(presetRoutes[i],PRESETS[i].n);setTimeout(()=>$('#routeOut').scrollIntoView({behavior:'smooth',block:'start'}),50)}
$('#presets').onclick=ev=>{const b=ev.target.closest('[data-pr]');if(b)openPreset(+b.dataset.pr)};

// Hütten
$('#huts').innerHTML=HUTS.map((h,i)=>`<button class="item chev" data-h="${i}"><span class="ico" style="background:var(--hut)">${ICO.hut}</span><span class="txt">${esc(h.n)}<span class="sub">${esc(h.d)} · ${nf(elev(h.x,h.y))} m</span></span><span class="val" data-hd="${i}"></span></button>`).join('');
$('#huts').onclick=ev=>{const b=ev.target.closest('[data-h]');if(!b)return;const i=+b.dataset.h,h=HUTS[i];showHut(i);sizeNeedMap(()=>focusOn(h.x,h.y,260))};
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
function along(r,f){const segs=[];let tot=0;for(const L of r){const p=L.p;for(let j=1;j<p.length;j++){const l=Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]);segs.push([p[j-1],p[j],l]);tot+=l}}
  let d=f*tot;const tr=[];for(const [a,b,l] of segs){tr.push(a);if(d<=l){const t=l?d/l:0;const q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];tr.push(q);return {q,tr}}d-=l}return {q:segs[segs.length-1][1],tr}}
function demoPeople(){return DEMO.map((d,j)=>{const r=presetRoutes[d.r]||presetRoutes[1];if(!r)return null;const {q,tr}=along(r,(demoT/900+d.o)%1);const [la,lo]=toLL(q[0],q[1]);
  return {id:'demo-'+d.name,name:d.name,color:d.color,la,lo,t:Date.now()-60000*(1+j*4),demo:true,tracks:{[today()]:tr.filter((_,i)=>i%4==0||i==tr.length-1).map(p=>toLL(p[0],p[1]))}}}).filter(Boolean)}
function visiblePeople(){let ps=people.filter(p=>p.id!=me.id&&p.share);ps.unshift({...mine,id:me.id,name:me.name||'Ich',color:me.color,self:true});if(demo)ps=ps.concat(demoPeople());return ps}
function nearWay(x,y){let best=null,bd=60;for(const w of WY){if(w.c=='free')continue;for(const q of w.p){const d=dist(q,[x,y]);if(d<bd){bd=d;best=w}}}return best}
function where(p){if(p.la==null)return 'Noch kein Standort';const [x,y]=toXY(p.la,p.lo);const id=nearestPlace(x,y,k=>k!='HO');const d=dist([x,y],[P[id].x,P[id].y]);
  if(d<200)return 'bei '+P[id].n+' · '+nf(elev(x,y))+' m';const w=nearWay(x,y);return (w?(w.c=='lift'?'im ':'auf ')+label(w)+' · ':'')+'nahe '+P[id].n+' · '+nf(elev(x,y))+' m'}
function ago(t){if(!t)return '';const m=Math.round((Date.now()-t)/60000);return m<1?'gerade eben':m<60?`vor ${m} Min.`:m<1440?`vor ${Math.round(m/60)} Std.`:'vor über einem Tag'}
let shown=[];const note=t=>{$('#syncNote').textContent=t};
function drawPeople(){const ps=visiblePeople();shown=ps;
  $('#people').innerHTML=ps.map((p,i)=>{const r=!p.self&&rel(p);return `<div class="item pp"><button class="ppm" data-who="${i}"><span class="ico" style="background:${esc(p.color)};border-radius:50%">${esc((p.name||'?')[0].toUpperCase())}</span><span class="txt">${esc(p.name)}${p.self?' (du)':''}${p.demo?' · Demo':''}<span class="sub">${esc(where(p))}${p.la!=null?' · zuletzt '+ago(p.t):''}</span></span>${r?`<span class="ppd">${arrow(r.g)}<b>${fmtD(r.d)}</b><small>${r.dir}</small></span>`:''}</button>${!p.self&&p.la!=null?`<button class="ppr" data-rt="${i}" aria-label="Route zu ${esc(p.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h6a4 4 0 010 8h-2a4 4 0 000 8h6"/></svg><span>Route</span></button>`:''}</div>`}).join('');
  $('#people').querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>routeTo(shown[+b.dataset.rt]));
  const days=new Set([today()]);for(const p of ps)for(const d in (p.tracks||{}))if(/^\d{4}-\d\d-\d\d$/.test(d))days.add(d);
  $('#day').innerHTML=[...days].sort().reverse().map(d=>`<option value="${d}">${d==today()?'Heute':new Date(d+'T12:00').toLocaleDateString('de',{weekday:'short',day:'numeric',month:'short'})}</option>`).join('');$('#day').value=day;
  const st=dayStats((mine.tracks||{})[day]||[]);
  $('#myStats').innerHTML=`<div><b>${nf(st.m/1000,1)} km</b><span>bergab gefahren</span></div><div><b>${nf(st.dn)} m</b><span>Tiefenmeter</span></div><div><b>${st.runs} / ${st.lifts}</b><span>Abfahrten / Lifte</span></div>`;
  if(mine.la!=null){$('#sosPos').textContent=where(mine);$('#sosCoord').textContent=`${mine.la.toFixed(5)}° N, ${mine.lo.toFixed(5)}° O · ${gpsOn?'GPS':'gesetzt'} ${ago(mine.t)}${mine.acc&&gpsOn?' · ±'+Math.round(mine.acc)+' m':''}`}
  $('#meVal').textContent=me.name;$('#shareSw').checked=share;$('#demoSw').checked=demo;
  if(meet){$('#meetSlot').innerHTML=`<div class="meet">${ICO.flag}<span style="flex:1"><b>Treffpunkt: ${esc(meet.name)}</b><span>von ${esc(meet.by)} · ${ago(meet.t)}</span></span><button id="meetGo">Route</button><button id="meetDel" aria-label="Treffpunkt entfernen">✕</button></div>${meetEtas()}`;
    $('#meetGo').onclick=()=>{const [x,y]=toXY(meet.la,meet.lo);if(mine.la!=null){$('#from').value=nearestPlace(...toXY(mine.la,mine.lo))}$('#to').value=nearestPlace(x,y);showTab('route');calc()};
    $('#meetDel').onclick=()=>setMeet(null)}else $('#meetSlot').innerHTML='';
  hutDist();drawToday()}
function drawToday(){const now=new Date();$('#dateLine').textContent=now.toLocaleDateString('de-AT',{weekday:'long',day:'numeric',month:'long'})+' · Zürs am Arlberg';
  const hr=now.getHours();$('#hello').textContent=(hr<11?'Guten Morgen':hr<17?'Servus':'Guten Abend')+(me.name?', '+me.name:'')+'!';
  const st=dayStats((mine.tracks||{})[today()]||[]);$('#hKm').textContent=nf(st.m/1000,1)+' km';$('#hDn').textContent=nf(st.dn)+' m';$('#hRuns').textContent=st.runs;$('#hLifts').textContent=st.lifts;$('#hTop').textContent=st.top?nf(st.top)+' m':'–';
  const [up,dn]=sun(now,P.ZU.la,P.ZU.lo);$('#sunRange').textContent=hm(up)+' – '+hm(dn);const left=dn-now;$('#sunLeft').textContent=left>0&&now>up?`noch ${Math.floor(left/36e5)} h ${Math.round(left%36e5/6e4)} min Tageslicht`:now<up?'Sonnenaufgang heute '+hm(up):'Die Sonne ist untergegangen';
  const others=visiblePeople().filter(p=>!p.self&&p.la!=null&&Date.now()-p.t<3*3600e3).length;$('#gCount').textContent=others+' am Berg';{const fr=visiblePeople().filter(p=>!p.self&&p.la!=null&&Date.now()-p.t<3*3600e3).map(p=>[p,rel(p)]).filter(x=>x[1]).sort((a,b)=>a[1].d-b[1].d)[0];$('#gMeet').textContent=meet?'Treffpunkt: '+meet.name:fr?`Nächste: ${fr[0].name}, ${fmtD(fr[1].d)} ${fr[1].dir}`:'Kein Treffpunkt gesetzt'}drawLastLift();
  $('#hotelDist').textContent=mine.la!=null?fmtD(dist(toXY(mine.la,mine.lo),[HOTEL.x,HOTEL.y]))+' Luftlinie · Route':'Zürs 264 · Route berechnen';
  $('#welcome').innerHTML=me.name?'':`<div class="welcome"><span style="flex:1"><b>Willkommen in Zürs!</b><span>Name und Farbe wählen, dann sieht dich deine Gruppe auf der Karte.</span></span><button class="btn" id="goSetup">Los</button></div>`;
  const gs=$('#goSetup');if(gs)gs.onclick=()=>showTab('gruppe')}
$('#people').onclick=ev=>{const b=ev.target.closest('[data-who]');if(!b)return;const p=shown[+b.dataset.who];if(p&&p.la!=null){const [x,y]=toXY(p.la,p.lo);sizeNeedMap(()=>focusOn(x,y,260))}};
$('#focusAll').onclick=()=>{const ps=visiblePeople().filter(p=>p.la!=null);sizeNeedMap(()=>{if(!ps.length){fitAll();return}const q=ps.map(p=>toXY(p.la,p.lo));fitTo(Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[0])),Math.max(...q.map(a=>a[1])),80)})};
$('#focusMe').onclick=()=>$('#zme').click();
let saving=false,again=false,lastPub=0,pubT=0;
// Für die Gruppe: heutige Spur plus zwei Vortage, ausgedünnt
function sharedTracks(){const out={};const ks=Object.keys(mine.tracks||{}).sort().slice(-3);for(const d of ks){let tr=mine.tracks[d];if(tr.length>300){const s=tr.length/300;tr=Array.from({length:300},(_,i)=>tr[Math.floor(i*s)]).concat([tr[tr.length-1]])}out[d]=tr.map(q=>[q[0],q[1],q[2]||0])}return out}
async function saveMine(force){store.set('mine',mine);if(!db)return;
  {const iv=saver()?60000:15000;if(!force&&Date.now()-lastPub<iv){clearTimeout(pubT);pubT=setTimeout(()=>saveMine(true),iv-(Date.now()-lastPub));return}}
  if(saving){again=true;return}saving=true;lastPub=Date.now();
  try{await db.doc('crew/'+me.id).set({name:me.name||'Ohne Name',color:me.color,la:share?mine.la:null,lo:share?mine.lo:null,t:mine.t||0,share,tracks:share?(ART?(mine.tracks||{}):sharedTracks()):{}});if(ART)note('✓ Für die Gruppe sichtbar'+(share?'':' (Standort verborgen)'))}
  catch(e){note(e&&e.code=='invalid_argument'?'Nur Leserechte: Bitte Timo, dich als Mitwirkenden einzuladen.':'Senden fehlgeschlagen. Es wird beim nächsten Standort erneut versucht.')}
  saving=false;if(again){again=false;saveMine(true)}}
function addTrackPoint(la,lo,force){const d=today();mine.tracks=mine.tracks||{};const tr=mine.tracks[d]||(mine.tracks[d]=[]);const last=tr[tr.length-1];
  if(!force&&last){const dd=dist(toXY(last[0],last[1]),toXY(la,lo));if(dd<20&&Date.now()-(last[2]||0)<120000)return}
  if(!last||last[0]!=la||last[1]!=lo)tr.push([la,lo,Date.now()]);if(tr.length>3000)tr.splice(0,tr.length-3000);
  const keys=Object.keys(mine.tracks).sort();while(keys.length>14)delete mine.tracks[keys.shift()]}
function setMyPos(la,lo){picking=false;$('#hint').classList.remove('on');la=+la.toFixed(5);lo=+lo.toFixed(5);addTrackPoint(la,lo,true);
  mine.la=la;mine.lo=lo;mine.t=Date.now();mine.acc=null;day=today();saveMine(true);drawPeople();drawDyn();toast('Standort gesetzt: '+where(mine))}
async function setMeet(name,la,lo){meet=name?{name,la,lo,by:me.name,t:Date.now()}:null;drawPeople();drawDyn();if(!db)return;
  try{await db.doc('crewmeta/meet').set(meet?{...meet}:{name:null})}catch(e){note('Treffpunkt konnte nicht geteilt werden.')}}
function startPick(){if(!me.name){showTab('gruppe');return}if(gpsOn&&mine.la!=null){const [x,y]=toXY(mine.la,mine.lo);focusOn(x,y,240);toast('GPS ist an: '+where(mine));return}picking=true;$('#hint').querySelector('span').textContent='Tippe, wo du gerade bist';$('#hint').classList.add('on');if(frac>.5)applyFrac(.3)}
$('#setPos').onclick=startPick;$('#qPos').onclick=startPick;
$('#hintX').onclick=()=>{picking=false;$('#hint').classList.remove('on')};
$('#shareSw').onchange=ev=>{share=ev.target.checked;store.set('share',share);saveMine(true)};
$('#demoSw').onchange=ev=>{demo=ev.target.checked;store.set('demo2',demo);drawPeople();drawDyn();drawChat()};
$('#day').onchange=ev=>{day=ev.target.value;drawPeople();drawDyn()};
let clearArm=0;$('#clearDay').onclick=ev=>{const b=ev.currentTarget.querySelector('.txt');if(Date.now()-clearArm>4000){clearArm=Date.now();b.textContent='Wirklich löschen? Nochmal tippen';return}
  clearArm=0;b.textContent='Heutige Spur löschen';if(mine.tracks)delete mine.tracks[today()];saveMine(true);drawPeople();drawDyn()};
function showSetup(){$('#setup').hidden=false;$('#groupMain').hidden=true;$('#myName').value=me.name;
  $('#colors').innerHTML=COLORS.map(c=>`<button data-c="${c}" aria-label="Farbe wählen" aria-pressed="${c==me.color}" style="background:${c}"></button>`).join('')}
$('#colors').onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;me.color=b.dataset.c;$('#colors').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==me.color))};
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
$('#qRoute').onclick=()=>showTab('route');$('#qRing').onclick=()=>{showTab('route');openPreset(0)};$('#tGroup').onclick=()=>showTab('gruppe');
let tt=0;function toast(t){const h=$('#hint');h.querySelector('span').textContent=t;h.querySelector('button').hidden=true;h.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{if(!picking){h.classList.remove('on')}h.querySelector('span').textContent='Tippe, wo du gerade bist';h.querySelector('button').hidden=false},2400)}

// ===== GPS (nur in der installierten App) =====
let gpsOn=false,watch=null;
function startGps(){if(ART||!navigator.geolocation){toast('GPS geht nur in der installierten App.');return}
  if(!me.name){showTab('gruppe');showSetup();return}
  gpsOn=true;store.set('gps',true);$('#gpsSw').checked=true;$('#gpsSub').textContent='Suche GPS-Signal …';follow=true;
  watch=navigator.geolocation.watchPosition(onPos,err=>{$('#gpsSub').textContent=err.code==1?'Kein Zugriff: in den Einstellungen Ortungsdienste für den Browser erlauben':'Kein GPS-Signal, versuche weiter …';if(err.code==1)stopGps(true)},{enableHighAccuracy:!saver(),maximumAge:saver()?30000:5000,timeout:30000})}
function stopGps(keepMsg){gpsOn=false;store.set('gps',false);$('#gpsSw').checked=false;if(watch!=null)navigator.geolocation.clearWatch(watch);watch=null;if(!keepMsg)$('#gpsSub').textContent='Aus: Standort per Tipp auf die Karte';drawDyn()}
function onPos(pos){const c=pos.coords;if(c.accuracy>250){$('#gpsSub').textContent='Ungenaues Signal (±'+Math.round(c.accuracy)+' m) …';return}
  const la=+c.latitude.toFixed(5),lo=+c.longitude.toFixed(5);const moved=mine.la==null?1e9:dist(toXY(mine.la,mine.lo),toXY(la,lo));
  mine.la=la;mine.lo=lo;mine.t=Date.now();mine.acc=c.accuracy;if(c.accuracy<60)addTrackPoint(la,lo);day=today();
  $('#gpsSub').textContent='Live · ±'+Math.round(c.accuracy)+' m · '+where(mine);
  saveMine(moved>150);if(follow&&!g0){const [x,y]=toXY(la,lo);if(x<vb.x+vb.w*.2||x>vb.x+vb.w*.8||y<vb.y+vb.h*.2||y>vb.y+vb.h*.8){vb.x=x-vb.w/2;vb.y=y-vb.h/2;clampVb();setVb();soon()}}
  drawDyn();if(tab=='gruppe'||tab=='notfall')drawPeople();else if(tab=='heute')drawToday()}
$('#gpsSw').onchange=ev=>{ev.target.checked?startGps():stopGps()};
if(ART){$('#gpsRow').hidden=true;$('#gpsFoot').textContent='In Claude darf diese Seite kein GPS lesen. Tippe auf „Ich bin hier“ und dann auf die Karte. Echtes GPS gibt es in der installierbaren App.'}
else{$('#gpsFoot').textContent='GPS läuft, solange die App offen ist. Auf dem iPhone pausiert es bei gesperrtem Bildschirm oder im Hintergrund.';if(store.get('gps',false))startGps();else $('#gpsSub').textContent='Aus: Standort per Tipp auf die Karte'}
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
  LIVE=L;store.set('live',LIVE);drawLive();drawFilters();drawPresets();drawAll();if(tab=='route'&&route.length)calc()}
function elTxt(el){return el.lowerBound?'über '+(el.lowerBound=='treeline'?'der Waldgrenze':el.lowerBound+' m'):el.upperBound?'unter '+(el.upperBound=='treeline'?'der Waldgrenze':el.upperBound+' m'):'alle Höhen'}
function drawLive(failed){const el=$('#live');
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
  {const CL=L.cams&&L.cams.length?L.cams:CAMS0;camList=CL;const bust=Math.floor(Date.now()/6e5);s+=`<div class="lv"><h3>Webcams<span>${CL.length} Kameras</span></h3><div class="cams">${CL.map((c,i)=>`<button data-cam="${i}"><img alt="" referrerpolicy="no-referrer" decoding="async" src="${esc(camUrl(c.tb||c.img,bust))}" data-alt="${esc(camUrl(c.tb&&c.tb!=c.img?c.img:(c.alt||''),bust))}"><span>${esc(c.n)}</span></button>`).join('')}</div><p class="sub" id="camErr" hidden style="color:var(--mute);font-size:13px;margin:6px 0 0">Einige Bilder laden gerade nicht. <button class="lnk" id="camRe">Nochmal versuchen</button></p></div>`}
  el.innerHTML=s||'<div class="lv">Keine Live-Daten.</div>';
  el.querySelectorAll('[data-cam]').forEach(b=>b.onclick=()=>openCam(+b.dataset.cam));
  el.querySelectorAll('.cams img').forEach(im=>{im.onerror=()=>{const a=im.dataset.alt;if(a&&im.src!=a){im.dataset.alt='';im.src=a;return}im.parentNode.classList.add('err');const e=$('#camErr');if(e)e.hidden=false}});
  const cr=$('#camRe');if(cr)cr.onclick=()=>drawLive();
  $('#liveFoot').textContent=(navigator.onLine?'':'Offline: letzter Stand, Webcams brauchen Netz. ')+'Quellen: Ski Arlberg, Lawinenwarndienste Vorarlberg und Tirol, Open-Meteo, feratel, Panomax, foto-webcam.eu.';
  const lb=$('#lvLifts');if(lb)lb.onclick=()=>{showTab('karte')}}
const FT=id=>({n:'',img:`https://wtvpict.feratel.com/picture/37/${id}.jpeg?dcsdesign=intermaps`,tb:`https://wtvthmb.feratel.com/thumbnails/${id}.jpeg?t=38`,link:`https://webtv.feratel.com/webtv/?design=v5&pg=A2CA5813-2332-446C-A7E6-3A5480304592&c0=0&cam=${id}`});
const FW=n=>({img:`https://www.foto-webcam.eu/webcam/${n}/current/720.jpg`,tb:`https://www.foto-webcam.eu/webcam/${n}/current/400.jpg`,link:`https://www.foto-webcam.eu/webcam/${n}/`});
const CAMS0=[['Seekopf, Zürs',FT(5813)],['Trittkopf, Zürs',FT(5811)],['Rüfikopf, Lech',FW('ruefikopf')],['Oberlech, Lech',FT(5812)],['Zug, Lech',FT(5814)],['Flühen, Lech',FT(5810)],['Kriegerhorn, Lech',{img:'https://panodata.panomax.com/cams/982/preview_og.jpg',link:'https://kriegerhorn.skiarlberg.at/'}],['Stuben am Arlberg',FW('stuben')],['Albona, Stuben',FT(5840)],['Valluga, St. Anton',FT(5690)],['Galzig, St. Anton',FT(5691)],['Gampen, St. Anton',FT(5692)],['Rendl, St. Anton',FT(5694)],['St. Christoph',FT(5695)]].map(([n,c])=>({...c,n}));
const camUrl=(u,b)=>u?u+(u.includes('?')?'&':'?')+'_='+b:'';
let camList=[];
function openCam(i){const c=camList[i];if(!c)return;const o=document.createElement('div');o.className='camv';const src=c.img.replace('/current/720.jpg','/current/1200.jpg')+(c.img.includes('?')?'&':'?')+'_='+Date.now();
  o.innerHTML=`<div class="camb"><img alt="${esc(c.n)}" referrerpolicy="no-referrer" src="${esc(src)}" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='${esc(c.img)}'}else{this.alt='Bild gerade nicht erreichbar';}"><div class="camf"><b>${esc(c.n)}</b><a href="${esc(c.link)}" target="_blank" rel="noopener">Live-Seite ›</a><button aria-label="Schließen">✕</button></div></div>`;
  o.onclick=ev=>{if(ev.target==o||ev.target.closest('button'))o.remove()};document.body.appendChild(o)}
$('#liveRe').onclick=()=>{$('#live').style.opacity=.5;loadLive().finally(()=>$('#live').style.opacity=1)};

// ===== Gruppe ohne Konto: Einladungslink, Ende-zu-Ende verschlüsselt (installierte App) =====
const b64u={enc:a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),dec:s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))};
let grp=store.get('grp',null);// {k}
function inviteUrl(){return (location.origin+location.pathname).replace(/index\.html$/,'')+'#g='+grp.k}
function readInvite(s){const m=String(s||'').match(/[#&?]g=([A-Za-z0-9_-]{16,64})/)||String(s||'').match(/^([A-Za-z0-9_-]{22,64})$/);return m?m[1]:null}
async function mqttGroup(secret){
  const raw=b64u.dec(secret),hash=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',typeof t=='string'?new TextEncoder().encode(t):t));
  const key=await crypto.subtle.importKey('raw',await hash(raw),'AES-GCM',false,['encrypt','decrypt']);
  const topic='zskiapp/v1/'+[...(await hash('topic:'+secret))].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');
  if(!window.mqtt)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/mqtt.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const state=new Map(),subs=[],pend=new Map();let conn=0;
  const emit=()=>{for(const f of subs)f()};
  const onMsg=async(t,buf)=>{try{if(!buf||!buf.length)return;const a=new Uint8Array(buf);const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},key,a.slice(12));const o=JSON.parse(new TextDecoder().decode(pt));
    const path=t.slice(topic.length+1);const cur=state.get(path);if(!cur||o._u>=cur._u){state.set(path,o);emit()}}catch(e){}};
  const clients=['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'].map(u=>{const c=mqtt.connect(u,{clientId:'zs_'+Math.random().toString(36).slice(2,12),clean:true,keepalive:30,reconnectPeriod:4000,connectTimeout:10000});
    c.on('connect',()=>{conn++;c.subscribe(topic+'/#',{qos:1});for(const [p,m] of pend)c.publish(topic+'/'+p,m,{qos:1,retain:true});pend.clear();status()});c.on('close',()=>{if(c._was)conn--;c._was=false;status()});c.on('connect',()=>c._was=true);c.on('message',onMsg);return c});
  const status=()=>{grpConn=clients.filter(c=>c.connected).length;drawGroupCard()};
  async function put(path,v){const o={v,_u:Date.now()};state.set(path,o);emit();const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o))));
    const msg=new Uint8Array(12+ct.length);msg.set(iv);msg.set(ct,12);let sent=0;for(const c of clients)if(c.connected){c.publish(topic+'/'+path,msg,{qos:1,retain:true});sent++}if(!sent)pend.set(path,msg)}
  const docs=pre=>[...state].filter(([p,o])=>p.startsWith(pre+'/')&&o.v&&typeof o.v=='object').map(([p,o])=>({id:p.slice(pre.length+1),exists:true,data:()=>o.v}));
  const coll=name=>({onSnapshot(cb){const f=()=>cb({docs:docs(name),metadata:{fromCache:false}});subs.push(f);f()},orderBy(){return this},limit(){return this},
    add(v){return put(name+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),v)}});
  return {collection:coll,doc:path=>({set:v=>put(path,v),onSnapshot(cb){const f=()=>{const o=state.get(path);cb({exists:!!(o&&o.v),data:()=>o&&o.v})};subs.push(f);f()}}),close(){clients.forEach(c=>c.end(true))}}}
let grpConn=0;
function drawGroupCard(){const el=$('#grpCard');
  if(ART){el.innerHTML=`<div class="card"><h2>Freunde einladen</h2><p>Hier in Claude brauchen Freunde Zugriff auf diese Seite. Einfacher: die App öffnen und einen Einladungslink schicken. Dort gibt es auch echtes GPS.</p><a class="btn" href="${APP_URL}">App öffnen</a></div>`;return}
  if(!grp){el.innerHTML=`<div class="card"><h2>Deine Skigruppe</h2><p>Gründe eine Gruppe und schick den Link per WhatsApp. Wer ihn öffnet, ist dabei: ohne Konto, Positionen und Chat verschlüsselt.</p>
    <button class="btn" id="gNew">Neue Gruppe gründen</button><div class="join"><input id="gLink" placeholder="Einladungslink einfügen" aria-label="Einladungslink"><button id="gJoin">Beitreten</button></div></div>`;
    $('#gNew').onclick=()=>{if(!me.name){showSetup();return}joinGroup(b64u.enc(crypto.getRandomValues(new Uint8Array(18))))};
    $('#gJoin').onclick=()=>{const k=readInvite($('#gLink').value.trim());if(!k){toast('Das ist kein gültiger Einladungslink.');return}joinGroup(k)};return}
  el.innerHTML=`<div class="card"><h2>Deine Skigruppe <span class="pill ${grpConn?'ok':'bad'}" style="margin-left:auto">${grpConn?'verbunden':navigator.onLine?'verbinde …':'offline'}</span></h2><p>Lade Freunde mit dem Link ein. Er ist der Schlüssel zur Gruppe: nur an Leute schicken, die dich sehen dürfen.</p>
    <div class="acts"><button id="gShare">${ICO.share}Link senden</button><button id="gCopy">${ICO.copy}Kopieren</button><button id="gQr">${ICO.qr}QR-Code</button></div><div id="gQrBox"></div>
    <button class="btn danger" id="gLeave">Gruppe verlassen</button></div>`;
  $('#gShare').onclick=async()=>{const url=inviteUrl();try{if(navigator.share){await navigator.share({title:'Unsere Skigruppe Zürs',text:'Komm in unsere Skigruppe (Karte, Standorte, Chat):',url});return}}catch(e){if(e&&e.name=='AbortError')return}$('#gCopy').click()};
  $('#gCopy').onclick=async()=>{try{await navigator.clipboard.writeText(inviteUrl());toast('Einladungslink kopiert')}catch(e){$('#gQrBox').innerHTML=`<p class="linkbox">${esc(inviteUrl())}</p>`}};
  $('#gQr').onclick=async()=>{const b=$('#gQrBox');if(b.innerHTML){b.innerHTML='';return}try{if(!window.qrcode)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/qrcode.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});const q=qrcode(0,'M');q.addData(inviteUrl());q.make();b.innerHTML=`<div class="qr">${q.createSvgTag({cellSize:4,margin:2,scalable:true})}</div><p class="linkbox">Mit der Kamera scannen, dann in Safari öffnen.</p>`}catch(e){b.innerHTML=`<p class="linkbox">${esc(inviteUrl())}</p>`}};
  let arm=0;$('#gLeave').onclick=ev=>{if(Date.now()-arm>4000){arm=Date.now();ev.target.textContent='Wirklich verlassen? Nochmal tippen';return}leaveGroup()}}
async function joinGroup(k){if(db&&db.close)db.close();grp={k};store.set('grp',grp);people=[];meet=null;chat=[];drawGroupCard();await connectGroup();toast('Du bist in der Gruppe');saveMine(true)}
function leaveGroup(){if(db&&db.close)db.close();db=null;grp=null;store.set('grp',null);people=[];meet=null;chat=[];drawGroupCard();drawPeople();drawDyn();drawChat();note('Keine Gruppe. Gründe eine oder tritt per Link bei.')}

// Gemeinsame Daten: in Claude die Artifact-Datenbank, sonst die verschlüsselte Gruppe
function wire(){const num=v=>typeof v=='number'&&isFinite(v)?v:null;const timer=setTimeout(()=>note('Gruppe noch nicht erreichbar. Netz prüfen.'),12000);
  db.collection('crew').onSnapshot(snap=>{if(!snap.metadata.fromCache)clearTimeout(timer);
    people=snap.docs.filter(d=>d.exists).map(d=>{const v=d.data()||{};const tracks={};
      if(v.tracks&&typeof v.tracks=='object')for(const k in v.tracks)if(/^\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(v.tracks[k]))tracks[k]=v.tracks[k].filter(q=>Array.isArray(q)&&num(q[0])!=null&&num(q[1])!=null).slice(-3000);
      return {id:d.id,name:String(v.name||'?').slice(0,20),color:/^#[0-9a-f]{6}$/i.test(v.color)?v.color:'#8e8e93',la:num(v.la),lo:num(v.lo),t:num(v.t)||0,share:v.share!==false,tracks}});
    const srv=people.find(p=>p.id==me.id);if(ART&&srv&&srv.t>(mine.t||0)&&srv.la!=null){mine={la:srv.la,lo:srv.lo,t:srv.t,tracks:srv.tracks};store.set('mine',mine)}
    const o=people.filter(p=>p.id!=me.id).length;note(`● Live verbunden · ${o} ${o==1?'weitere Person':'weitere Personen'}`);drawPeople();drawDyn()},
    ()=>{clearTimeout(timer);note('Verbindung zur Gruppe getrennt. Seite später neu öffnen.')});
  db.doc('crewmeta/meet').onSnapshot(d=>{const v=d.exists?d.data():null;const la=v&&num(v.la),lo=v&&num(v.lo);meet=v&&v.name&&la!=null&&lo!=null?{name:String(v.name).slice(0,40),by:String(v.by||'').slice(0,20),la,lo,t:num(v.t)||0}:null;drawPeople();drawDyn()},()=>{});
  db.collection('crewchat').orderBy('t','desc').limit(40).onSnapshot(snap=>{chat=snap.docs.filter(d=>d.exists).map(d=>{const v=d.data()||{};return {by:String(v.by||'?').slice(0,20),color:/^#[0-9a-f]{6}$/i.test(v.color)?v.color:'#8e8e93',text:String(v.text||'').slice(0,200),t:num(v.t)||0,uid:String(v.uid||'')}}).sort((a,b)=>b.t-a.t).slice(0,60);drawChat()},()=>{})}
async function connectGroup(){try{db=await mqttGroup(grp.k);wire();note('Verbinde mit der Gruppe …')}catch(e){db=null;note('Gruppe konnte nicht verbunden werden. Später erneut öffnen.')}}

// ===== Benutzerfreundlichkeit: Kompass, letzter Lift, Treffpunkt-ETA, Rückblick, Handschuh- und Akku-Modus =====
const DIRS=['N','NO','O','SO','S','SW','W','NW'];
function bearing(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];return (Math.atan2(dx,-dy)*180/Math.PI+360)%360}
const arrow=deg=>`<svg class="dir" viewBox="0 0 24 24" style="transform:rotate(${Math.round(deg)}deg)"><path d="M12 3l6 16-6-4-6 4z" fill="currentColor"/></svg>`;
function rel(p){if(mine.la==null||p.la==null)return null;const a=toXY(mine.la,mine.lo),b=toXY(p.la,p.lo);const d=dist(a,b),g=bearing(a,b);return {d,g,dir:DIRS[Math.round(g/45)%8]}}
function etaMin(fromLL,toLL){const a=nearestPlace(...toXY(...fromLL)),b=nearestPlace(...toXY(...toLL));if(a==b)return 3;
  const r=ENG.route(a,b,{blue:1,red:1,black:0,route:0},closedFn())||ENG.route(a,b,ALL,closedFn());if(!r)return null;return r.reduce((s,L)=>s+L.min,0)}
function routeTo(p){const a=mine.la!=null?nearestPlace(...toXY(mine.la,mine.lo),k=>k!='HO'):'';const b=nearestPlace(...toXY(p.la,p.lo),k=>k!='HO');$('#from').value=a;$('#to').value=b;showTab('route');calc();if(!a)toast('Wähle oben, wo du gerade bist')}
// Liftzeiten
const DEF_CLOSE='16:30';
function liftClose(w){const h=LIVE&&LIVE.hours&&LIVE.hours[lnorm(w.n||'')];return h||null}
const hmToDate=s=>{const [h,m]=String(s).split(':').map(Number);const d=new Date();d.setHours(h,m||0,0,0);return d};
function liftShut(w){const c=liftClose(w);return !!(c&&Date.now()>hmToDate(c).getTime())}
function lastLift(){if(mine.la==null)return null;const a=nearestPlace(...toXY(mine.la,mine.lo),k=>k!='HO');if(a=='HO'||dist(toXY(mine.la,mine.lo),[HOTEL.x,HOTEL.y])<400)return {home:true};
  const al={...allow};const r=ENG.route(a,'HO',al,closedFn())||ENG.route(a,'HO',ALL,closedFn());if(!r)return {none:true};
  const legs=mergeLegs(r);let t=0,slack=Infinity,crit=null;for(const L of legs){if(L.t=='lift'){const w=WY[L.w[0]];const c=(w&&liftClose(w))||DEF_CLOSE;const s=(hmToDate(c)-Date.now())/6e4-t;if(s<slack){slack=s;crit={n:L.n||'Lift',c,est:!(w&&liftClose(w))}}}t+=L.min}
  if(!crit)return {nolift:true,min:t};return {slack,crit,min:t,leave:new Date(Date.now()+Math.max(0,slack)*6e4)}}
let warned=0;
function drawLastLift(){const el=$('#lastLift');if(!el)return;const h=new Date().getHours();
  if(mine.la==null){el.innerHTML=h>=12&&h<17?`<button class="ll" id="llPos"><b>Letzter Lift zurück nach Zürs</b><span>Standort einschalten, dann rechne ich, wann du spätestens losmusst.</span></button>`:'';const b=$('#llPos');if(b)b.onclick=()=>ART?startPick():startGps();return}
  const r=lastLift();if(!r||r.home||h<10||h>=18){el.innerHTML='';return}
  let cls='',txt='';if(r.none){cls='bad';txt='Kein Weg über Lifte gefunden. Notfalls mit dem Skibus.'}
  else if(r.nolift){txt=`Du kommst ohne Lift zum Hotel, ca. ${fmtMin(r.min)}`}
  else if(r.slack<0){cls='bad';txt=`${esc(r.crit.n)} ist schon zu (${r.crit.c}). Nimm den Skibus oder frag an der Talstation.`}
  else{cls=r.slack<30?'bad':r.slack<75?'warn':'';txt=`Spätestens um <b>${hm(r.leave)}</b> losfahren. ${esc(r.crit.n)} schließt um ${r.crit.c}${r.crit.est?' (geschätzt)':''}. Weg zum Hotel ca. ${fmtMin(r.min)}`;
    if(r.slack<30&&Date.now()-warned>20*6e4){warned=Date.now();toast('Jetzt Richtung Hotel aufbrechen!');try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}}
  el.innerHTML=`<button class="ll ${cls}" id="llGo"><b>Letzter Lift zurück nach Zürs</b><span>${txt}</span><i>Route zum Hotel ›</i></button>`;$('#llGo').onclick=()=>$('#tHotel').click()}
// Treffpunkt: Ankunftszeit pro Person
function meetEtas(){if(!meet)return '';const ps=visiblePeople().filter(p=>p.la!=null&&Date.now()-p.t<3*3600e3);if(!ps.length)return '';
  return `<div class="eta">${ps.map(p=>{const m=dist(toXY(p.la,p.lo),toXY(meet.la,meet.lo))<150?0:etaMin([p.la,p.lo],[meet.la,meet.lo]);
    return `<div><i style="background:${esc(p.color)}">${esc((p.name||'?')[0].toUpperCase())}</i><span>${esc(p.self?'Du':p.name)}</span><b>${m==null?'–':m==0?'ist da':'ca. '+fmtMin(m)+' · '+hm(new Date(Date.now()+m*6e4))}</b></div>`}).join('')}</div>`}
// Tagesrückblick als Bild
async function recapImage(){const tr=(mine.tracks||{})[day]||[];const st=dayStats(tr);if(tr.length<2){toast('Für diesen Tag gibt es noch keine Spur.');return}
  const W=1080,H=1350,MH=900,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='relief.jpg'});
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
  if(gpsOn&&watch!=null){navigator.geolocation.clearWatch(watch);watch=navigator.geolocation.watchPosition(onPos,()=>{},{enableHighAccuracy:!saver(),maximumAge:saver()?30000:5000,timeout:30000})}}
$('#saverSw').onchange=ev=>{saveMan=ev.target.checked;store.set('saver',saveMan);applySaver()};
if(navigator.getBattery)navigator.getBattery().then(b=>{const f=()=>{const was=batLow;batLow=b.level<.3&&!b.charging;if(was!=batLow){applySaver();if(batLow)toast('Akku unter 30 %: Akku-Sparmodus an')}};b.addEventListener('levelchange',f);b.addEventListener('chargingchange',f);f()}).catch(()=>{});
applySaver();
// Erster Start
function onboarding(force){if(!force&&(store.get('onb',false)||me.name)){store.set('onb',true);return}
  const o=document.createElement('div');o.className='onb';document.body.appendChild(o);let step=0,col=me.color;
  const steps=ART?['name']:['name','gps','group'];
  const done=()=>{store.set('onb',true);o.remove();drawToday();drawPeople();drawDyn()};
  function show(){const s=steps[step],dots=`<div class="dots">${steps.map((_,i)=>`<i class="${i==step?'on':''}"></i>`).join('')}</div>`;
    if(s=='name'){o.innerHTML=`<div class="ob"><img src="icon-192.png" alt="" class="obi"><h2>Servus in Zürs!</h2><p>Drei kurze Schritte, dann kann’s losgehen.</p>
      <label class="obl">Wie heißt du?</label><input id="obName" class="namein" maxlength="20" placeholder="Vorname" value="${esc(me.name)}" autocomplete="given-name">
      <label class="obl">Deine Farbe auf der Karte</label><div class="colors obc">${COLORS.map(c=>`<button data-c="${c}" aria-label="Farbe" aria-pressed="${c==col}" style="background:${c}"></button>`).join('')}</div>
      <button class="btn" id="obNext">Weiter</button>${dots}</div>`;
      o.querySelector('.obc').onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;col=b.dataset.c;o.querySelectorAll('.obc button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==col))};
      $('#obName').onkeydown=ev=>{if(ev.key=='Enter')$('#obNext').click()};
      $('#obNext').onclick=()=>{const n=$('#obName').value.trim().replace(/\s+/g,' ');if(!n){$('#obName').focus();return}me.name=n.slice(0,20);me.color=col;store.set('me',me);saveMine(true);step++;step<steps.length?show():done()}}
    else if(s=='gps'){o.innerHTML=`<div class="ob"><div class="obbig">📍</div><h2>Standort erlauben</h2><p>Damit siehst du dich auf der Karte, deine Freunde sehen dich, und die App warnt dich vor dem letzten Lift. Dein Standort geht nur verschlüsselt an deine Gruppe.</p>
      <button class="btn" id="obGps">Standort erlauben</button><button class="btn plainb" id="obSkip">Später</button>${dots}</div>`;
      $('#obGps').onclick=()=>{startGps();step++;show()};$('#obSkip').onclick=()=>{step++;show()}}
    else{const inG=!!grp;o.innerHTML=`<div class="ob"><div class="obbig">👋</div><h2>${inG?'Du bist in der Gruppe':'Deine Skigruppe'}</h2><p>${inG?'Du siehst jetzt, wo die anderen sind, und kannst im Chat schreiben.':'Gründe eine Gruppe und schick den Link per WhatsApp, oder füge einen Link ein, den du bekommen hast.'}</p>
      ${inG?'<button class="btn" id="obDone">Los geht’s</button>':`<button class="btn" id="obNew">Neue Gruppe gründen</button><div class="join"><input id="obLink" placeholder="Einladungslink einfügen" aria-label="Einladungslink"><button id="obJoin">Beitreten</button></div><button class="btn plainb" id="obDone">Später</button>`}${dots}</div>`;
      $('#obDone').onclick=done;const nb=$('#obNew');if(nb)nb.onclick=async()=>{await joinGroup(b64u.enc(crypto.getRandomValues(new Uint8Array(18))));done();showTab('gruppe')};
      const jb=$('#obJoin');if(jb)jb.onclick=async()=>{const k=readInvite($('#obLink').value.trim());if(!k){toast('Das ist kein gültiger Einladungslink.');return}await joinGroup(k);done();showTab('gruppe')}}}
  show()}
$('#obAgain').onclick=()=>onboarding(true);
setTimeout(()=>onboarding(false),400);
setInterval(()=>{if(tab=='heute')drawLastLift()},60000);

// Tabs
function showTab(t){if(card&&t!=tab)closeCard();if(t=='notfall'&&tab!='notfall')lastTab=tab;const was=tab;tab=t;document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id=='p-'+t));document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.p==t));
  if(t=='gruppe'){if(!me.name)showSetup();else{$('#setup').hidden=true;$('#groupMain').hidden=false}drawPeople();drawChat();drawGroupCard()}
  if(t=='heute')drawToday();
  $('#scroll').scrollTop=0;applyFrac(tabFrac(t));if(was=='route'||t=='route')drawLines();drawBase();drawDyn()}
$('#nav').onclick=ev=>{const b=ev.target.closest('[data-p]');if(b)showTab(b.dataset.p)};

// Offline und Installation
function offlineUI(){const off=!navigator.onLine;$('#offl').classList.toggle('on',off);$('#offl').textContent=off?'Offline'+(LIVE?' · Live-Stand '+hm(new Date(LIVE.t)):''):''}
addEventListener('online',()=>{offlineUI();loadLive()});addEventListener('offline',offlineUI);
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
async function offlineState(){if(ART){$('#offSub').textContent='Offline geht nur in der installierten App.';$('#installSub').innerHTML=`<a href="${APP_URL}">App im Browser öffnen</a>, dann auf dem iPhone in Safari: Teilen › Zum Home-Bildschirm.`;return}
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  $('#installSub').textContent=standalone?'Installiert ✓':'iPhone: in Safari Teilen › Zum Home-Bildschirm. Android: Menü › App installieren.';
  if(!('serviceWorker' in navigator)){$('#offSub').textContent='Dieser Browser kann nichts offline speichern.';return}
  try{await navigator.serviceWorker.ready;const c=await caches.open('zs-app-7');const ks=await c.keys();$('#offSub').textContent=ks.length>=6?'Gespeichert: funktioniert ohne Netz':'Wird gespeichert …';$('#offVal').textContent=ks.length>=6?'✓':''}catch(e){$('#offSub').textContent='Wird beim nächsten Start gespeichert.'}}
if(!ART&&'serviceWorker' in navigator&&location.protocol=='https:'){let had=!!navigator.serviceWorker.controller,rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload()}});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});setTimeout(offlineState,2500)}).catch(()=>{})}

// Start
drawFilters();drawLayers();drawPresets();drawPeople();drawChat();drawLive();applyFrac(tabFrac('heute'));setTimeout(fitAll,60);offlineUI();offlineState();
setInterval(()=>{demoT++;if(demo&&!g0&&layers.people)drawDyn();if(demoT%15==0){if(tab=='gruppe')drawPeople();if(tab=='heute')drawToday()}},1000);
if(!ART){loadLive();setInterval(()=>{if(document.visibilityState=='visible'&&navigator.onLine&&(!LIVE||Date.now()-LIVE.t>10*6e4))loadLive()},60000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&navigator.onLine&&(!LIVE||Date.now()-LIVE.t>10*6e4))loadLive()})}
(async()=>{
  if(ART){note('Verbinde mit der Gruppe …');try{db=await window.claude.use('db')}catch(e){db=null}
    if(!db){note('Gruppen-Sync ist hier nicht verfügbar. Deine Daten bleiben auf diesem Gerät.');return}wire();return}
  const inv=readInvite(location.hash);if(inv){history.replaceState(null,'',location.pathname);if(!grp||grp.k!=inv){grp={k:inv};store.set('grp',grp);setTimeout(()=>{showTab('gruppe');toast(me.name?'Willkommen in der Gruppe':'Willkommen! Wie heißt du?')},300)}}
  drawGroupCard();if(grp)await connectGroup();else note('Keine Gruppe. Gründe eine oder tritt per Link bei.')})();
}
