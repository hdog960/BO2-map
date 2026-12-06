const CACHE='tranzit-atlas-v17';
// Cache Storage is shared by all GitHub Pages projects on this origin.
const OWNED_CACHE_PREFIX='tranzit-atlas-';
const ASSETS=[
 './','./index.html','./atlas.html','./styles.css?v=17','./app.js?v=17','./offline.js?v=17','./diagnostics.js',
 './data.js','./die-rise-data.js','./manifest.webmanifest','./icon.svg','./apple-touch-icon.png',
 './world-art.svg','./die-rise-art.svg'
];
self.addEventListener('install',event=>{
 const freshAssets=ASSETS.map(asset=>new Request(new URL(asset,self.registration.scope),{cache:'reload'}));
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(freshAssets)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(OWNED_CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;

 // Both map URLs use the same document. Normalize its cache key and leave the
 // navigated address intact so app.js still reads the selected map.
 const atlasPath=new URL('./atlas.html',self.registration.scope).pathname;
 const cacheKey=url.pathname===atlasPath?'./atlas.html':event.request;

 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(event.request,{cache:'no-cache'});
   if(response.ok){
    const copy=response.clone();
    event.waitUntil(cache.put(cacheKey,copy));
   }
   return response;
  }catch{
   const cached=await cache.match(cacheKey);
   if(cached)return cached;
   if(event.request.mode==='navigate')return await cache.match('./index.html')||Response.error();
   return Response.error();
  }
 })());
});
