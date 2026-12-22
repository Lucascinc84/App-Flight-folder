// Hors ligne : l'app et la bibliothèque PDF sont mises en cache. Augmenter VERSION à chaque mise à jour.
const VERSION='ff-59';
const FILES=['./','index.html','pdf-lib.min.js','manifest.webmanifest','brief42-180.png','brief42-192.png','brief42-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Fichiers de l'app : toujours redemandés au serveur (paramètre anti-cache, pour passer le cache de GitHub), copie locale seulement hors ligne
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 const fresh=u.origin===location.origin?fetch(u.href+(u.search?'&':'?')+'_='+Date.now(),{cache:'no-store'}):fetch(e.request);
 e.respondWith(fresh.then(r=>{if(r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request)))});
