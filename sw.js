const C='hishab-one-v25',PAGE='index.html',FILES=['manifest.json','icon192.png','icon512.png','fb/firebase-app-compat.js','fb/firebase-auth-compat.js','fb/firebase-firestore-compat.js'];
/* Opens from the phone's own copy, never waits for the network. A new version downloads in the background: bump C on every deploy. */
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
 await Promise.all(FILES.map(async f=>{const old=await caches.match(f);if(old)await c.put(f,old);else await c.add(f)}));
 const p=await fetch(PAGE,{cache:'no-cache'});if(!p.ok)throw new Error('page '+p.status);await c.put(PAGE,p);
 await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||u.pathname.endsWith('/mig.enc'))return;
 const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
 e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(page?PAGE:r,{ignoreSearch:true});return h||fetch(r)})())});
