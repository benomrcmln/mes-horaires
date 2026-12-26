// Hors connexion : réseau d'abord, copie locale sinon
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('h1').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
