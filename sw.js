const C='biometriq-v530-kps-calendar1',P='biometriq-photos-v1';
const SHELL=['./','./index.html','./app53.js?v=530-kps-calendar1','./kps1.js?v=530-kps-calendar1','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(u.origin==='https://raw.githubusercontent.com'&&u.pathname.startsWith('/yuhonas/free-exercise-db/main/exercises/')){e.respondWith((async()=>{let c=await caches.open(P),r=await c.match(e.request.url);if(r)return r;r=await fetch(e.request.url,{mode:'cors'});if(r.ok&&r.headers.get('content-type')?.startsWith('image/'))await c.put(e.request.url,r.clone());return r})());return;}
if(u.origin===location.origin)e.respondWith((async()=>{let c=await caches.open(C);try{let r=await fetch(e.request);if(r.ok&&(e.request.mode==='navigate'||SHELL.some(p=>new URL(p,self.registration.scope).pathname===u.pathname)))await c.put(e.request,r.clone());return r}catch(err){return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./index.html'):Response.error())}})());
});
