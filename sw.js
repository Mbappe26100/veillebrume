
const prefix='veillebrume-'+self.registration.scope+'-',name=prefix+'v2-1464a00aed77'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./jouer.html","./","./index.html","./icon-192.png","./icon-512.png","./manifest.webmanifest","./assets/alegreya-latin-400-normal-uVTeRPW2.woff2","./assets/cinzel-latin-600-normal-DRWlvaVK.woff2","./assets/index-Bs_lNbs6.js","./assets/index-C8oHZWfc.css","./assets/manrope-latin-600-normal-CbbrQ8B-.woff2"].map(path=>new Request(path,{cache:"reload"}))).then(()=>self.skipWaiting()))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 e.respondWith(caches.open(name).then(async c=>(await c.match(e.request,{ignoreSearch:true,ignoreVary:true}))||fetch(e.request)))
})
