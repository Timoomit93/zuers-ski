// Offline: App-Dateien aus dem Speicher, im Hintergrund aktualisieren; Live-Daten mit letztem Stand als Ersatz
const V='zs-app-10',LIVE='zs-live',TILES='zs-tiles-1';
const FILES=['./','index.html','app.js','engine.js','data.js','relief.webp','relief-wide.webp','lib/mqtt.min.js','lib/qrcode.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V&&k!=LIVE&&k!=TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
  // Kartenkacheln ändern sich nie: einmal laden, dann immer vom Gerät
  if(u.origin==location.origin&&u.pathname.includes('/tiles/')){e.respondWith(caches.open(TILES).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}).catch(()=>Response.error()));return}
  if(u.origin==location.origin){e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}return (await net)||(r.mode=='navigate'?c.match('index.html'):Response.error())}));return}
  if(/intermaps\.com|avalanche\.report|open-meteo\.com/.test(u.host)){e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(LIVE).then(c=>c.put(r.url,cl))}return res}).catch(()=>caches.open(LIVE).then(c=>c.match(r.url)).then(x=>x||Response.error())))}});
