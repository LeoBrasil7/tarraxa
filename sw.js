// Guarda o jogo no aparelho para abrir sem internet. Versão muda a cada montagem.
const V='tarraxa-6303f473cf',A=["./", "index.html", "three.min.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "fonts/fonts.css", "fonts/XRXV3I6Li01BKofINeaBTMnFcQ.woff2", "fonts/i7dPIFZ9Zz-WBtRtedDbYEF8RXi4EwQ.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('tarraxa-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
