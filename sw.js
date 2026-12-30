const C="pos-v3",A=["./","index.html","html2canvas.min.js","receipt.js","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>{let n=fetch(e.request).then(r=>{if(r.ok){let k=r.clone();caches.open(C).then(x=>x.put(e.request,k))}return r}).catch(()=>c);return c||n}))});
