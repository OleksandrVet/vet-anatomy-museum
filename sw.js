const root=self.registration.scope
const prefix='vetmuseum:'+root+':'
const version=prefix+'31'
const files=['index.html','museum.css?v=31','museum.js?v=31','access.js?v=31','emblem.svg','horse.webp','rooms.webp','organs.js','lungs.webp','app.webmanifest','icon192.png','icon512.png','install.html']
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
