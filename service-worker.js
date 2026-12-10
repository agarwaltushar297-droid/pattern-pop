/* Pattern Pop offline cache. Change CACHE_VERSION every time you publish a new index.html. */
const CACHE_VERSION="patternpop-v3";
const FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(
  caches.open(CACHE_VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE_VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(CACHE_VERSION).then(c=>c.put(r,copy));}
    return res;
  }).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())));
});
