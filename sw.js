const PREFIX='anime-multiverse-pwa-'+self.registration.scope+'-';
const CACHE=PREFIX+'b2d193e64b0e';
const urls=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match('./index.html'))||fetch(r);})());return;}
if(urls.some(path=>new URL(path,self.registration.scope).href===u.href))event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r);})());});
