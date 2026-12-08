// Chess Sri Lanka — offline cache so the installed app opens without internet
// v4: rated games, champion belt, Play billing. The page itself is fetched fresh when online (network-first), media is cached.
const C="csl-v12",FILES=["./app.html","./app-manifest.json","./music-menu.mp3","./music-game.mp3","./music-search.mp3","./app-icon-192.png","./app-icon-512.png","./vo-data.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const page=e.request.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html");
  if(page){e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./app.html"))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})))});

/* push notifications */
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():""}}
  const t=d.title||"Chess Sri Lanka";e.waitUntil(self.registration.showNotification(t,{body:d.body||"",icon:"./app-icon-192.png",badge:"./app-icon-192.png",tag:d.tag||"csl",data:{url:d.url||"./app.html"},vibrate:[120,60,120]}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||"./app.html",self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&"focus" in c)return c.focus()}return clients.openWindow(u)}))});
