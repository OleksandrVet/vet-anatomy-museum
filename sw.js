const root=self.registration.scope
const prefix='vetmuseum:'+root+':'
const version=prefix+'34'
const files=['organModel4.webp','organModel5.webp','organModel6.webp','organModel7.webp','organModel8.webp','organModel9.webp','organModel10.webp','organModel11.webp','organModel12.webp','organModel13.webp','organModel14.webp','organ0.webp','organ1.webp','organ10.webp','organ11.webp','organ12.webp','organ13.webp','organ14.webp','organ15.webp','organ17.webp','organ18.webp','organ19.webp','organ2.webp','organ20.webp','organ21.webp','organ22.webp','organ23.webp','organ24.webp','organ25.webp','organ26.webp','organ27.webp','organ29.webp','organ3.webp','organ30.webp','organ31.webp','organ32.webp','organ34.webp','organ35.webp','organ36.webp','organ37.webp','organ39.webp','organ40.webp','organ41.webp','organ42.webp','organ43.webp','organ45.webp','organ46.webp','organ47.webp','organ5.webp','organ6.webp','organ7.webp','organ8.webp','organModel0.webp','organModel1.webp','organModel2.webp','organModel3.webp','index.html','museum.css?v=32','museum.js?v=31','access.js?v=32','emblem.svg','horse.webp','rooms.webp','organs.js?v=34','lungs.webp','app.webmanifest','icon192.png','icon512.png','install.html']
const urls=files.map(f=>new URL(f,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET')return
 const u=new URL(req.url)
 const page=req.mode==='navigate'&&[root,urls[0]].includes(u.origin+u.pathname)
 if(!page&&!urls.includes(req.url))return
 e.respondWith((async()=>{
  const cache=await caches.open(version)
  const saved=await cache.match(page?urls[0]:req.url)
  if(page&&saved){
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),3500)
   try{
    const live=await fetch(req,{signal:ctrl.signal})
    if(live.ok)return live
   }catch{}finally{clearTimeout(timer)}
  }
  return saved||fetch(req)
 })())
})
