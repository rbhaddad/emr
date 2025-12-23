self.addEventListener('install',e=>{
 e.waitUntil(caches.open('2bu-v1').then(c=>c.addAll(['./','./index.html','./manifest.json','./2bu.png'])))
});
self.addEventListener('fetch',e=>{
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
});
