// Pistennetz aus OpenStreetMap: Graph bauen, Routen berechnen, Abschnitte zusammenfassen
(function(root){
function build(D){
  const g=D.grid,bin=atob(g.b64),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);const G=new Uint16Array(u8.buffer);
  const elev=(x,y)=>{const gx=Math.max(0,Math.min(g.w-1,Math.round(x/g.s))),gy=Math.max(0,Math.min(g.h-1,Math.round(y/g.s)));return G[gy*g.w+gx]};
  const W=D.ways;W.forEach((w,i)=>{w.i=i;let L=0;for(let j=1;j<w.p.length;j++)L+=Math.hypot(w.p[j][0]-w.p[j-1][0],w.p[j][1]-w.p[j-1][1]);w.m=Math.round(L*10);
    if(w.c=='lift'&&elev(...w.p[0])>elev(...w.p[w.p.length-1]))w.p.reverse()});
  // Knoten: Punkte im Abstand < 15 m verschmelzen
  const SN=1.5,X=[],Y=[],cell=new Map();
  const nid=(x,y)=>{const cx=Math.round(x/SN),cy=Math.round(y/SN);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const a=cell.get((cx+dx)+','+(cy+dy));if(a!=null&&Math.hypot(X[a]-x,Y[a]-y)<=SN)return a}
    const i=X.length;X.push(x);Y.push(y);cell.set(cx+','+cy,i);return i};
  const adj=[];const add=(a,b,m,w)=>{(adj[a]||(adj[a]=[])).push([b,m,w])};
  const pv=[];
  for(const w of W){if(w.c=='lift'){w.a=nid(...w.p[0]);w.b=nid(...w.p[w.p.length-1]);add(w.a,w.b,w.m,w.i);if(/Flexenbahn/.test(w.n)){w.both=1;add(w.b,w.a,w.m,w.i)}continue}
    w.v=w.p.map(p=>nid(p[0],p[1]));const tot=elev(...w.p[0])-elev(...w.p[w.p.length-1]),fw=tot>-15,bw=tot<15;
    for(let j=1;j<w.v.length;j++){const a=w.v[j-1],b=w.v[j];if(a==b)continue;const m=Math.hypot(X[a]-X[b],Y[a]-Y[b])*10,dh=elev(X[a],Y[a])-elev(X[b],Y[b]);
      if(fw||dh>-6)add(a,b,m,w.i);if(bw||dh<6)add(b,a,m,w.i)}for(const v of w.v)pv.push(v)}
  const PV=[...new Set(pv)],pcell=new Map();for(const v of PV){const k=Math.floor(X[v]/9)+','+Math.floor(Y[v]/9);(pcell.get(k)||pcell.set(k,[]).get(k)).push(v)}
  const around=(x,y,r)=>{const out=[],cx=Math.floor(x/9),cy=Math.floor(y/9),s=Math.ceil(r/90);for(let dx=-s;dx<=s;dx++)for(let dy=-s;dy<=s;dy++)for(const v of pcell.get((cx+dx)+','+(cy+dy))||[]){const d=Math.hypot(X[v]-x,Y[v]-y)*10;if(d<r)out.push([v,d])}return out};
  // Übergänge: Lift-Einstieg/Ausstieg zu Pisten (bis 90 m), kurze Lücken zwischen Pisten (bis 35 m), zu Fuß
  for(const w of W){if(w.c!='lift')continue;for(const [v,d] of around(X[w.a],Y[w.a],150))add(v,w.a,d,-1);for(const [v,d] of around(X[w.b],Y[w.b],120))add(w.b,v,d,-1)}
  for(const v of PV)for(const [u,d] of around(X[v],Y[v],35))if(u!=v&&d>0)add(v,u,d,-1);
  const P=D.places;
  // In den Orten: zu Fuß von jedem Pistenende zu jeder Talstation und jedem Pistenanfang
  for(const k in P){const p=P[k];if(p.t!='v')continue;const R=600,pts=new Set();
    for(const w of W){if(w.c=='lift'){if(Math.hypot(X[w.a]-p.x,Y[w.a]-p.y)*10<R)pts.add(w.a)}else for(const v of [w.v[0],w.v[w.v.length-1]])if(Math.hypot(X[v]-p.x,Y[v]-p.y)*10<R)pts.add(v)}
    const A=[...pts];for(const a of A)for(const b of A)if(a!=b)add(a,b,Math.hypot(X[a]-X[b],Y[a]-Y[b])*10*1.3,-2)}
  for(const k in P){const p=P[k],R=p.t=='v'?500:220,best=new Map();const put=(v,d)=>{if(!(best.get(v)<=d))best.set(v,d)};
    for(const [ax,ay] of (p.anc||[[p.x,p.y]])){for(const [v,d] of around(ax,ay,R))put(v,d);for(const w of W)if(w.c=='lift')for(const e of [w.a,w.b]){const d=Math.hypot(X[e]-ax,Y[e]-ay)*10;if(d<R)put(e,d)}}
    p.g=[...best]}
  const SPEED={blue:200,red:230,black:210,route:180,free:150};const LSP={cable_car:420,gondola:300,chair_lift:250,mixed_lift:270,'t-bar':180,platter:180,rope_tow:150};
  const cost=(e,al,closed)=>{if(e[2]<0)return e[1]/50;const w=W[e[2]];if(closed&&closed(w))return Infinity;if(w.c=='lift')return 3+w.m/(LSP[w.l]||250);
    if(!al[w.c=='free'?'route':w.c])return Infinity;return e[1]/SPEED[w.c]*(w.c=='free'?2:1)};
  function route(from,to,al,closed){const n=X.length,dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),pw=new Int32Array(n).fill(-2),pm=new Float64Array(n);
    const H=[];const push=(d,v)=>{H.push([d,v]);let i=H.length-1;while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}};
    const pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let a=2*i+1,b=a+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m==i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return t};
    const S=P[from].g,T=new Map(P[to].g.map(([v,d])=>[v,d]));if(!S.length||!T.size)return null;
    for(const [v,d] of S){const c=d/50;if(c<dist[v]){dist[v]=c;push(c,v)}}
    let end=-1,best=Infinity;
    while(H.length){const [d,u]=pop();if(d>dist[u])continue;if(d>=best)break;if(T.has(u)){const t=d+T.get(u)/50;if(t<best){best=t;end=u}}
      const L=adj[u];if(!L)continue;for(const e of L){if(e[2]==-1&&pw[u]==-1)continue;const c=cost(e,al,closed);if(c==Infinity)continue;
        if(e[2]>=0&&W[e[2]].c=='lift'&&u!=W[e[2]].a&&!W[e[2]].both)continue;const nd=d+c;if(nd<dist[e[0]]){dist[e[0]]=nd;prev[e[0]]=u;pw[e[0]]=e[2];pm[e[0]]=e[1];push(nd,e[0])}}}
    if(end<0)return null;const steps=[];let c=end;while(prev[c]>=0){steps.push([prev[c],c,pw[c],pm[c]]);c=prev[c]}steps.reverse();return legs(steps)}
  // Abschnitte: gleiche Piste/gleicher Lift zusammenfassen
  function legs(steps){const out=[];for(const [a,b,w,m] of steps){const way=w>=0?W[w]:null;const key=way?(way.c=='lift'?'L'+w:(way.r||way.n||'')+'|'+way.c):'walk';
      let L=out[out.length-1];if(!L||L.key!=key&&!(key=='walk'&&L.t!='lift'&&m<40)){L={key,t:way?way.c:'walk',n:way?(way.n||(way.r?'Piste '+way.r:'')):(w==-2?'Zu Fuß durch den Ort':'Kurzer Übergang'),r:way?way.r:'',l:way?way.l:'',w:[],m:0,p:[[X[a],Y[a]]],min:0};out.push(L)}
      if(w>=0&&!L.w.includes(w))L.w.push(w);L.m+=m;if(way&&way.c=='lift'){L.p=a==way.a?way.p.slice():way.p.slice().reverse();L.down=a!=way.a;L.min=3+way.m/(LSP[way.l]||250)}else{L.p.push([X[b],Y[b]]);L.min+=m/(way?SPEED[way.c]:60)}}
    // kurze Fußwege in den vorigen Abschnitt schieben
    const res=[];for(const L of out){if(L.t=='walk'&&L.m<120&&res.length){const p=res[res.length-1];if(p.t!='lift'){p.p=p.p.concat(L.p);p.m+=L.m;p.min+=L.min;continue}}res.push(L)}
    // namenlose Verbindungsstücke an den vorigen Abschnitt hängen, gleiche Namen zusammenfassen
    const RK={blue:0,red:1,black:2,route:3,free:4};const mg=[];for(const L of res){const p=mg[mg.length-1];
      if(p&&L.t!='lift'&&L.t!='walk'&&p.t!='lift'&&p.t!='walk'&&(!L.n.trim()||L.n==p.n)){p.p=p.p.concat(L.p.slice(1));p.m+=L.m;p.min+=L.min;L.w.forEach(x=>p.w.includes(x)||p.w.push(x));if(L.n==p.n&&RK[L.t]>RK[p.t])p.t=L.t;continue}mg.push(L)}
    res.length=0;res.push(...mg);
    for(const L of res){const a=L.p[0],b=L.p[L.p.length-1];L.h0=elev(...a);L.h1=elev(...b);L.dn=Math.max(0,L.h0-L.h1);L.up=Math.max(0,L.h1-L.h0);L.m=Math.round(L.m)}
    return res.filter(L=>L.m>=15||L.t=='lift')}
  const nearPlace=(x,y,f)=>{let best=null,bd=1e12;for(const k in P){if(f&&!f(k))continue;const d=Math.hypot(P[k].x-x,P[k].y-y);if(d<bd){bd=d;best=k}}return best};
  return {elev,route,nearPlace,W,P,X,Y,SPEED}}
root.ENGINE={build};
})(typeof window!='undefined'?window:globalThis);
