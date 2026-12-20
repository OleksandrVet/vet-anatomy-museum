const root=self.registration.scope
const homeURL=new URL('index.html',root).href
const prefix='vetmuseum:'+root+':'
const version=prefix+'79'
const files=["diagnostics/v17.webp","diagnostics/v37.webp","diagnostics/v19.webp","diagnostics/v38.webp","diagnostics/v4.webp","diagnostics/v15.webp","diagnostics/v20.webp","diagnostics/v45.webp","diagnostics/v44.webp","diagnostics/v33.webp","diagnostics/v29.webp","diagnostics/v10.webp","diagnostics/r17.webp","diagnostics/r10.webp","diagnostics/r44.webp","diagnostics/r20.webp","diagnostics/k22.webp","diagnostics/h1.webp","diagnostics/r27.webp","diagnostics/r15.webp","diagnostics/k12.webp","diagnostics/k13.webp","diagnostics/r42.webp","diagnostics/r43.webp","diagnostics/r8.webp","diagnostics/k27.webp","diagnostics/r51.webp","diagnostics/r48.webp","diagnostics/k33.webp","diagnostics/k32.webp","diagnostics/k35.webp","diagnostics/k34.webp","diagnostics/a26.webp","diagnostics/w13.webp","diagnostics/w5.webp","diagnostics/w11.webp","diagnostics/C7.jpg","diagnostics/V35.jpg","diagnostics/V13.jpg","diagnostics/V25.jpg","diagnostics/V2.jpg","diagnostics/V3.jpg","diagnostics/V7.jpg","diagnostics/C8.jpg","diagnostics/C9.jpg","diagnostics/V28.jpg","diagnostics/V46.jpg","diagnostics/V27.jpg","diagnostics/d37.webp","diagnostics/d4.webp","diagnostics/d2.webp","diagnostics/X21.jpg","diagnostics/d16.jpg","diagnostics/d21.webp","diagnostics/X18.jpg","diagnostics/X30.jpg","diagnostics/d34.webp","diagnostics/X40.jpg","diagnostics/X10.jpg","diagnostics/X24.jpg","diagnostics/d7.webp","diagnostics/d6.webp","diagnostics/d22.webp","diagnostics/d5.webp","diagnostics/X31.jpg",'villus.png','organ-atlas.png','ovary-atlas.png','micro-motion.png','tissue.js','lab.js','physiology.html','functions.js','systems-2.webp','systems.png','heart.html','heart-section.png','microN20_0.webp','microN20_1.webp','microN20_2.webp','microN20_3.webp','microN24_0.webp','microN24_1.webp','microN23_0.webp','microN23_1.webp','microN25_0.webp','microN25_1.webp','microN21_0.webp','microN21_1.webp','microN27_0.webp','microN6_0.webp','microN7_0.webp','microN18_0.webp','microN18_1.webp','microN18_2.webp','microN18_3.webp','microN19_0.webp','microN19_1.webp','microN12_0.webp','microN12_1.webp','microN12_2.webp','microN12_3.webp','microN13_0.webp','microN13_1.webp','microN13_2.webp','microN14_0.webp','microN14_1.webp','microN14_2.webp','microN17_0.webp','microN17_1.webp','microN17_2.webp','microN17_3.webp','microN55_0.webp','microN56_0.webp','microN56_1.webp','microN56_2.webp','microN57_0.webp','microN57_1.webp','microN57_2.webp','microN58_0.webp','microN59_0.webp','microN36_0.webp','microN36_1.webp','microN37_0.webp','microN37_1.webp','microN37_2.webp','microN37_3.webp','microN46_0.webp','microN46_1.webp','microN45_0.webp','microN45_1.webp','microN50_0.webp','microN50_1.webp','microN50_2.webp','microN50_3.webp','microN50_4.webp','microN50_5.webp','microN51_0.webp','microN51_1.webp','microN52_0.webp','microN52_1.webp','microN52_2.webp','microN52_3.webp','microN52_4.webp','microN52_5.webp','microN53_0.webp','microN53_1.webp','microN53_2.webp','microN62_0.webp','microN61_0.webp','microN61_1.webp','microN61_2.webp','microN62_1.webp','microN62_2.webp','microN62_3.webp','microN63_0.webp','microN63_1.webp','microN63_2.webp','microN63_3.webp','microN63_4.webp','microN64_0.webp','microN64_1.webp','microN67_2.webp','microN67_3.webp','microN67_4.webp','microN67_5.webp','microNw38.webp','microNw178.jpg','microNw25.jpg','microNw165.jpg','microNw68.jpg','microNw163.jpg','microNw164.jpg','microNw21.jpg','microNw27.jpg','microNw206.jpg','microNw207.jpg','microT2_1.jpg','microT2_6.jpg','microT2_4.jpg','microT2_9.jpg','microT3_1.jpg','microT3_2.jpg','microT47_0.jpg','microT10_0.jpg','microT10_1.jpg','microT11_0.jpg','microT22_0.jpg','microT39_0.jpg','microT38_1.jpg','microT38_2.jpg','microT38_3.jpg','microT38_4.jpg','microT38_5.jpg','microT38_6.jpg','microT40_1.jpg','microT31_0.jpg','microT31_1.jpg','microT42_0.jpg','microT42_1.jpg','microT30_0.jpg','microT30_1.jpg','microT30_2.jpg','microT30_3.jpg','microT28_0.jpg','microT28_1.jpg','microT28_2.jpg','microT28_3.jpg','microT16_1.jpg','microT33_0.jpg','microT33_1.jpg','microT34_0.jpg','microT34_1.jpg','microT35_0.jpg','microT35_1.jpg','microT68_1.png','microT26_0.jpg','microT26_1.jpg','microT26_2.jpg','microT26_3.jpg','microT26_4.jpg','microT26_5.jpg','microT43_0.jpg','microT43_1.jpg','microT60_0.jpg','microT60_3.jpg','microT60_4.jpg','micro1267.jpg','micro1075.jpg','micro1261.jpg','micro1255.jpg','micro1238.jpg','micro1257.jpg','micro1258.jpg','micro1262.jpg','micro1263.jpg','micro1264.jpg','micro1270.png','micro1272.jpg','micro1276.jpg','micro1074.jpg','micro1108.jpg','micro1184.jpg','micro1189.jpg','micro1085.jpg','micro1086.jpg','micro1247.jpg','micro1186.jpg','micro1078.jpg','micro1199.jpg','micro1200.jpg','micro1201.jpg','micro1202.jpg','micro1204.jpg','micro1205.jpg','micro1328.jpg','micro1326.jpg','micro1224.jpg','micro1227.jpg','micro1228.jpg','micro1229.jpg','micro1234.jpg','micro1230.jpg','micro1232.jpg','micro1171.jpg','micro1173.jpg','micro1175.jpg','micro1176.jpg','micro1177.jpg','micro1368.jpg','micro1370.jpg','micro1372.jpg','micro1374.jpg','micro1375.jpg','micro1307.jpg','micro1308.jpg','micro1309.jpg','skeletons35.webp','exhibits35.webp','marks35.webp',"organDef63.webp", "organDef61.webp", "organDef62.webp", "organDef66.webp", "organDef67.webp", "organDef64.webp","organDef42.webp", "organDef57.webp", "organDef3.webp", "organDef47.webp", "organDef8.webp", "organDef10.webp","organDef25.webp", "organDef28.webp", "organDef34.webp", "organDef23.webp", "organDef30.webp", "organDef36.webp", "organDef20.webp", "organDef21.webp", "organDef24.webp", "organDef29.webp", "organDef32.webp", "organDef33.webp",'anomalies.js?v=0cd0d50fcd','anomaly.webp','organDef0.webp','organDef1.webp','organDef11.webp','organDef12.webp','organDef4.webp','organDef5.webp','organDef6.webp','organDef9.webp','ency.js?v=907c12787b',
 'organ-0-ovary.webp',
 'organ-0-pancreas.webp',
 'organ-0-stomach.webp',
 'organ-0-trachea.webp',
 'organ-1-abomasum.webp',
 'organ-1-bladder.webp',
 'organ-1-cecum.webp',
 'organ-1-heart.webp',
 'organ-1-kidney.webp',
 'organ-1-liver.webp',
 'organ-1-lungs.webp',
 'organ-1-omasum.webp',
 'organ-1-ovary.webp',
 'organ-1-pancreas.webp',
 'organ-1-reticulum.webp',
 'organ-1-rumen.webp',
 'organ-1-smallintestine.webp',
 'organ-1-spleen.webp',
 'organ-1-stomach.webp',
 'organ-1-testis.webp',
 'organ-1-trachea.webp',
 'organ-1-uterus.webp',
 'organ-2-abomasum.webp',
 'organ-2-cecum.webp',
 'organ-2-heart.webp',
 'organ-2-kidney.webp',
 'organ-2-liver.webp',
 'organ-2-lungs.webp',
 'organ-2-omasum.webp',
 'organ-2-ovary.webp',
 'organ-2-pancreas.webp',
 'organ-2-reticulum.webp',
 'organ-2-rumen.webp',
 'organ-2-smallintestine.webp',
 'organ-2-spleen.webp',
 'organ-2-stomach.webp',
 'organ-2-testis.webp',
 'organ-2-trachea.webp',
 'organ-2-uterus.webp',
 'organ-3-cecum.webp',
 'organ-3-colon.webp',
 'organ-3-heart.webp',
 'organ-3-kidney.webp',
 'organ-3-liver.webp',
 'organ-3-lungs.webp',
 'organ-3-ovary.webp',
 'organ-3-pancreas.webp',
 'organ-3-smallintestine.webp',
 'organ-3-spleen.webp',
 'organ-3-stomach.webp',
 'organ-3-testis.webp',
 'organ-3-trachea.webp',
 'organ-3-uterus.webp',
 'organ-4-bladder.webp',
 'organ-4-colon.webp',
 'organ-4-heart.webp',
 'organ-4-kidney.webp',
 'organ-4-liver.webp',
 'organ-4-lungs.webp',
 'organ-4-ovary.webp',
 'organ-4-pancreas.webp',
 'organ-4-smallintestine.webp',
 'organ-4-spleen.webp',
 'organ-4-stomach.webp',
 'organ-4-testis.webp',
 'organ-4-trachea.webp',
 'organ-4-uterus.webp',
 'organ-5-bladder.webp',
 'organ-5-heart.webp',
 'organ-5-kidney.webp',
 'organ-5-liver.webp',
 'organ-5-lungs.webp',
 'organ-5-ovary.webp',
 'organ-5-pancreas.webp',
 'organ-5-smallintestine.webp',
 'organ-5-spleen.webp',
 'organ-5-stomach.webp',
 'organ-5-testis.webp',
 'organ-5-trachea.webp',
 'organ-5-uterus.webp',
 'organ-6-bladder.webp',
 'organ-6-cecum.webp',
 'organ-6-heart.webp',
 'organ-6-kidney.webp',
 'organ-6-liver.webp',
 'organ-6-lungs.webp',
 'organ-6-ovary.webp',
 'organ-6-pancreas.webp',
 'organ-6-smallintestine.webp',
 'organ-6-spleen.webp',
 'organ-6-stomach.webp',
 'organ-6-testis.webp',
 'organ-6-trachea.webp',
 'organ-6-uterus.webp',
 'organ-7-bladder.webp',
 'organ-7-cecum.webp',
 'organ-7-colon.webp',
 'organ-7-heart.webp',
 'organ-7-kidney.webp',
 'organ-7-liver.webp',
 'organ-7-lungs.webp',
 'organ-7-ovary.webp',
 'organ-7-pancreas.webp',
 'organ-7-smallintestine.webp',
 'organ-7-spleen.webp',
 'organ-7-stomach.webp',
 'organ-7-testis.webp',
 'organ-7-trachea.webp',
 'organ-7-uterus.webp',
 'organModel4.webp','organModel5.webp','organModel6.webp','organModel7.webp','organModel8.webp','organModel9.webp','organModel10.webp','organModel11.webp','organModel12.webp','organModel13.webp','organModel14.webp','organ0.webp','organ1.webp','organ10.webp','organ11.webp','organ12.webp','organ13.webp','organ14.webp','organ15.webp','organ17.webp','organ18.webp','organ19.webp','organ2.webp','organ20.webp','organ21.webp','organ22.webp','organ23.webp','organ24.webp','organ25.webp','organ26.webp','organ27.webp','organ29.webp','organ3.webp','organ30.webp','organ31.webp','organ32.webp','organ34.webp','organ35.webp','organ36.webp','organ37.webp','organ39.webp','organ40.webp','organ41.webp','organ42.webp','organ43.webp','organ45.webp','organ46.webp','organ47.webp','organ5.webp','organ6.webp','organ7.webp','organ8.webp','organModel0.webp','organModel1.webp','organModel2.webp','organModel3.webp','index.html','museum.css?v=98e328c25e','museum.js?v=90eac5cc64','access.js?v=a17acde53c','emblem.svg','horse.webp','rooms.webp','organs.js?v=38','lungs.webp?v=37','app.webmanifest','icon192.png','icon512.png','install.html']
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
 // Resolve versioned navigation links against the offline copy of the same page.
 const path=u.origin+u.pathname
 const key=path===root?homeURL:path
 const page=req.mode==='navigate'&&key.endsWith('.html')&&urls.includes(key)
 u.hash='';if(!page&&!urls.includes(u.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(version)
  const saved=await cache.match(page?key:u.href)
  if(page){
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),3500)
   try{
    const live=await fetch(req,{signal:ctrl.signal,cache:'no-cache'})
    if(live.ok)return live
   }catch{}finally{clearTimeout(timer)}
  }
  return saved||fetch(req)
 })())
})
