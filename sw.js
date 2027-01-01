/* Dirty Little Habits service worker: keeps the whole app on the device, so it opens without a connection.
   The version below matches the one inside index.html. Upload the two files together. */
const VERSION='2027-01-01-c1350',CACHE='greenhouse-app-'+VERSION,FILES=['manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'],HOME=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE),r=await fetch(HOME,{cache:'no-cache'});
  /* if index.html is still the old one, stop here. The browser tries again later */
  if(!r.ok||!(await r.clone().text()).includes('content="'+VERSION+'"')){await caches.delete(CACHE);throw new Error('index.html and sw.js are from different versions')}
  await c.put(HOME,r);await Promise.all(FILES.map(f=>fetch(f,{cache:'no-cache'}).then(x=>x.ok?c.put(new URL(f,HOME).href,x):0).catch(()=>0)))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('greenhouse-app-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const page=e.request.mode==='navigate'&&(u.href.split(/[?#]/)[0]===HOME||u.pathname.endsWith('/index.html'));
  e.respondWith(caches.open(CACHE).then(c=>c.match(page?HOME:e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
