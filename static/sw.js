const nameCache='sunday-night-6';
const assets=['/qr.js','/manifest.webmanifest?v=5','/touch.png?v=5','/sunday-night.png','/icon192.png?v=5','/icon512.png?v=5'];
self.addEventListener('install',e=>e.waitUntil(caches.open(nameCache).then(c=>c.addAll(['/offline.html',...assets])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>/^(pachanga-|sunday-night-)/.test(n)&&n!==nameCache).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'&&u.pathname==='/') e.respondWith(fetch(e.request).catch(()=>caches.match('/offline.html')));
 else if(assets.includes(u.pathname+u.search))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
