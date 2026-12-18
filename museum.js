(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), box=$('#box'), hits=$('#hits'), db=[]
let fav=new Set()
try{fav=new Set(JSON.parse(localStorage.vetSaved||'[]'))}catch{}
function add(id,title,section,words,go){db.push({id,title,section,words:(title+' '+words).toLowerCase(),go})}
function fill(sel,v){let e=$(sel);e.value=v;e.dispatchEvent(new Event('input'))}
for(const el of all('.spec,.utad-spec')){
 const path=el.matches('.utad-spec'), title=el.querySelector('h2,h3')?.textContent||el.querySelector('img').alt
 add(el.id,title,path?'Патологічна анатомія':'Анатомія',el.dataset.search||el.textContent,()=>{
 $('#portal-'+(path?'pathology':'anatomy')).click()
 if(path)fill('#utad-search','')
 for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true
 el.scrollIntoView({behavior:'instant',block:'start'})
 el.animate([{outline:'3px solid #dfbc7e'},{outline:'3px solid transparent'}],2500)
 })
}
rows6.forEach(x=>add(x[3],x[1],'3D',x.join(' '),()=>{
 $('#portal-3d').click();all('#v3-tabs button').find(t=>t.dataset.cat===x[0]).click();fill('#v3-search',x[1]);$('#v3-tabs').scrollIntoView({behavior:'instant'})
}))
function show(list,saved){
 $('#heading').textContent=(saved?'Обране':'Результати')+' · '+list.length
 hits.textContent=list.length?'':saved?'Натисніть ☆ біля результату пошуку, щоб зберегти його.':'Збігів немає. Спробуйте коротшу назву або латинський термін.'
 for(const x of list){
 let row=document.createElement('div'),b=document.createElement('button'),s=document.createElement('small'),star=document.createElement('button')
 b.textContent=x.title;s.textContent=x.section;b.append(s);b.onclick=()=>{box.close();openItem(x)}
 function update(){star.textContent=fav.has(x.id)?'★':'☆';star.setAttribute('aria-label',fav.has(x.id)?'Вилучити з обраного':'Додати в обране')}
 update();star.onclick=()=>{if(fav.has(x.id))fav.delete(x.id);else fav.add(x.id);try{localStorage.vetSaved=JSON.stringify([...fav])}catch{}update();if(saved)bookmarks()}
 row.append(b,star);hits.append(row)
 }
 if(!box.open)box.showModal();box.scrollTop=0
}
function bookmarks(){show(db.filter(x=>fav.has(x.id)),true)}
$('#saved').onclick=bookmarks;$('#dismiss').onclick=()=>box.close()
$('#find').onsubmit=e=>{
 e.preventDefault();let v=$('#query').value.toLowerCase().trim();if(!v)return
 let keys=[['серце','серця','cor','heart'],['печінка','печінк','hepar','liver'],['скелет','skeleton'],['череп','cranium','skull'],['нирка','нирки','нирок','нирк','ren','kidney'],['легені','pulmo','lung']].find(a=>a.includes(v))||[v]
 show(db.filter(x=>keys.some(k=>['cor','ren'].includes(k)?x.words.split(/[^a-z]+/).includes(k):k.split(/\s+/).every(word=>x.words.includes(word)))).sort((a,b)=>Number(keys.includes(b.title.toLowerCase()))-Number(keys.includes(a.title.toLowerCase()))))
}
addEventListener('scroll',()=>$('#up').hidden=scrollY<430)
const menu=$('#menu'),drawer=$('#drawer'),route=$('#route')
const doors=all('#doors button')
function toggle(open){drawer.hidden=!open;menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(drawer.hidden)
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);route.hidden=true}})
function home(){route.hidden=true;$('#home').scrollIntoView();if(location.hash!=='#home')history.pushState(null,'','#home')}
all('[data-home]').forEach(b=>b.onclick=home)
$('#lookup').onclick=()=>{home();$('#query').focus({preventScroll:true})}
const screenBtn=$('#screen')
screenBtn.hidden=!document.fullscreenEnabled
screenBtn.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{screenBtn.hidden=true}}
document.onfullscreenchange=()=>screenBtn.textContent=document.fullscreenElement?'Вийти з повного екрана':'На весь екран'
let touring=false,restoring=false
function remember(id){
 if(restoring||touring)return
 if(location.hash!=='#'+encodeURIComponent(id))history.pushState(null,'','#'+encodeURIComponent(id))
}
window.visitStudyItem=(id,portal)=>{const item=db.find(x=>x.id===id);if(item)openItem(item);else document.getElementById("portal-"+portal).click();return !!item}
function openItem(item){
 route.hidden=true;restoring=true;item.go();restoring=false;remember(item.id)
}
doors.forEach(d=>{
 const link=document.createElement('button')
 link.textContent=d.querySelector('b').textContent;link.onclick=()=>d.click();$('#links').append(link)
 d.addEventListener('click',()=>{
 if(!touring)route.hidden=true
 remember(d.id)
 })
})
function restore(){
 let id
 try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
 const item=db.find(x=>x.id===id),door=doors.find(d=>d.id===id)
 restoring=true
 if(item)item.go();else if(door)door.click();else if(id==='home'){route.hidden=true;$('#home').scrollIntoView()}else if(!id||id==='top'){route.hidden=true;window.scrollTo(0,0)}
 restoring=false
}
window.initOrgans({add,remember,fav,syncStars})
window.initEncyclopedia({add,db,openItem,remember,fav,syncStars})
window.initAnomalies({add,db,openItem,remember,fav,syncStars})
function initAtlas(){
 const atlas=$('#atlas')
 const topics=[
 [
  "joints",
  "Артрологія",
  "Arthrologia",
  "З’єднання кісток",
  "M11 3v9c0 5-6 5-6 10 0 6 7 8 11 4 4 4 11 2 11-4 0-5-6-5-6-10V3M7 31q9 5 18 0M11 34v5m10-5v5",
  [
   [
    "Синовіальний суглоб",
    "Articulatio synovialis",
    "Суглобові поверхні кісток вкриті хрящем. Капсула обмежує порожнину, а її синовіальна мембрана бере участь в утворенні синовіальної рідини. Зв’язки спрямовують рух і обмежують надмірне зміщення.",
    "Намалюйте суглоб у розрізі. Різними кольорами позначте хрящ, капсулу та порожнину.",
    [
     "eСуглоб",
     "eХрящ",
     "eЗв’язка"
    ]
   ],
   [
    "Кульшовий суглоб собаки",
    "Articulatio coxae",
    "Головка стегнової кістки входить у кульшову западину таза. Її куляста форма дає змогу рухатися навколо кількох осей. Глибина западини та стан м’яких тканин впливають на стабільність суглоба.",
    "Оберніть обидві моделі. Знайдіть суглобові поверхні й поясніть, як вони прилягають одна до одної.",
    [
     "f377000bb11f401d89d20b5d2f7f86e3",
     "d0d5ca5c9fb9475a870c655ea8538bb2",
     "eДисплазія кульшового суглоба"
    ]
   ],
   [
    "Атлант і осьовий хребець",
    "Articulatio atlantoaxialis",
    "У собаки зуб осьового хребця входить у кільце атланта. Навколо нього атлант разом із головою може обертатися. Згинання й розгинання голови відбуваються переважно в атланто-потиличному суглобі.",
    "Знайдіть зуб на моделі другого шийного хребця. Покажіть відповідну ділянку вентральної дуги атланта.",
    [
     "44c209bac75142fe8a09ab522072c344",
     "19dab0b4b1154c68a1481cceba75d9b8"
    ]
   ]
  ]
 ],
 [
  "muscles",
  "Міологія",
  "Myologia",
  "М’язи та сухожилки",
  "M16 2C16 10 6 12 6 21S16 32 16 40M20 2C20 10 30 12 30 21S20 32 20 40M17 9Q6 21 17 33M20 9Q30 21 20 33M18 15v12",
  [
   [
    "Будова скелетного м’яза",
    "Musculus skeletalis",
    "М’язові волокна утворюють пучки. Сполучнотканинні оболонки передають зусилля до сухожилка. М’язове черевце скорочується, а сухожилок передає тягу до місця прикріплення.",
    "На препараті знайдіть перехід черевця в сухожилок. Опишіть відмінності їхньої форми й кольору.",
    [
     "eМ’язова тканина",
     "eСухожилок",
     "982f25c035c049fabb648ca8d8b179a6"
    ]
   ],
   [
    "Згинач і розгинач ліктя кота",
    "M. biceps brachii et m. triceps brachii",
    "Двоголовий м’яз плеча проходить краніально від осі ліктьового суглоба і згинає його. Триголовий м’яз прикріплюється до ліктьового горба та розгинає лікоть.",
    "Зіставте моделі в однаковій проєкції. Покажіть лінію тяги кожного м’яза відносно осі суглоба.",
    [
     "c94e275dd2f4451bac2e524aabab60bc",
     "0015559681e549828f88226145e38ae6"
    ]
   ],
   [
    "Сухожилки коня",
    "Tendines musculorum flexorum digiti",
    "На п’ястку сухожилок поверхневого згинача пальця лежить пальмарніше за сухожилок глибокого згинача. Перший прикріплюється до проксимальної та середньої фаланг, другий доходить до дистальної.",
    "Простежте обидва сухожилки від зап’ястка до пальця. На якій ділянці їх найпростіше розрізнити?",
    [
     "982f25c035c049fabb648ca8d8b179a6",
     "eСухожилок"
    ]
   ]
  ]
 ],
 [
  "vessels",
  "Ангіологія",
  "Angiologia",
  "Серце, судини та лімфа",
  "M18 37C16 33 3 24 3 14Q3 3 13 7L18 12Q27 1 32 11C38 22 22 33 18 37ZM1 20h10l4-6 5 13 4-7h11",
  [
   [
    "Кола кровообігу",
    "Circulatio pulmonalis et systemica",
    "У ссавців після народження кров із правого шлуночка прямує легеневим стовбуром до легень і повертається легеневими венами в ліве передсердя. Велике коло починається в лівому шлуночку й завершується в правому передсерді.",
    "Відновіть маршрут крові від правого шлуночка до аорти. Позначте місце газообміну.",
    [
     "organ-pig-heart",
     "organ-pig-lungs",
     "eСерце"
    ]
   ],
   [
    "Судини кровоносного русла",
    "Arteriae, venae et vasa capillaria",
    "Артерії несуть кров від серця, вени повертають її до серця. Через тонку стінку капілярів відбувається обмін речовин. У легеневих артеріях після народження кров менш насичена киснем, ніж у легеневих венах.",
    "Поясніть, чому насичення киснем не є визначальною ознакою артерії.",
    [
     "eАртерія",
     "eКапіляр",
     "eВена"
    ]
   ],
   [
    "Шлях лімфи",
    "Vasa lymphatica",
    "Лімфатичні капіляри приймають надлишок тканинної рідини. Лімфа проходить крізь регіонарні вузли й повертається у венозне русло. Селезінка бере участь в імунній відповіді та фільтрує кров.",
    "Зіставте лімфатичний вузол і селезінку. Яка рідина проходить крізь кожен із цих органів?",
    [
     "eЛімфатичний вузол",
     "organ-dog-spleen",
     "eНабряк"
    ]
   ]
  ]
 ],
 [
  "nerves",
  "Неврологія",
  "Neurologia",
  "Нервова система",
  "M18 37V24M18 7C8 0 1 12 5 18 0 26 8 35 18 29 28 35 36 26 31 18 35 12 28 0 18 7V24M5 18q5-4 8 1M31 18q-5-4-8 1M11 8l2 4M25 8l-2 4",
  [
   [
    "Центральна нервова система",
    "Encephalon et medulla spinalis",
    "Головний мозок міститься в порожнині черепа, спинний — у хребтовому каналі. Мозочок бере участь у координації рухів і підтриманні рівноваги.",
    "Порівняйте функції мозочка та спинного мозку. Назвіть кісткові структури, які їх захищають.",
    [
     "eГоловний мозок",
     "eМозочок",
     "eСпинний мозок"
    ]
   ],
   [
    "Рефлекторна дуга",
    "Arcus reflexus",
    "У рефлексі відсмикування чутливий нейрон передає сигнал до спинного мозку. Через вставні нейрони активуються рухові нейрони згиначів. Їхні аксони проводять імпульси до м’язів.",
    "На схемі позначте рецептор, чутливий шлях, нервовий центр, руховий шлях і м’яз. Використайте рисунок без подразнення тварини.",
    [
     "eНейрон",
     "eРефлекс",
     "c94e275dd2f4451bac2e524aabab60bc"
    ]
   ],
   [
    "Лицевий нерв",
    "Nervus facialis",
    "Рухові волокна VII пари черепних нервів іннервують мімічні м’язи, зокрема коловий м’яз ока. При ураженні нерва повіки можуть змикатися неповністю, що загрожує висиханням рогівки.",
    "На моделі голови собаки визначте розташування повік і губ. Поясніть, як оцінити симетрію їхніх рухів за відеозаписом.",
    [
     "1549eb4080b6468381931a26a0c865d5",
     "eПараліч лицевого нерва",
     "eВиразка рогівки"
    ]
   ]
  ]
 ],
 [
  "senses",
  "Естезіологія",
  "Aesthesiologia",
  "Органи чуття",
  "M1 21Q18-4 35 21 18 46 1 21ZM26 21a8 8 0 1 1-16 0 8 8 0 1 1 16 0M21 21a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  [
   [
    "Шлях світла в оці",
    "Organum visus",
    "Світло проходить крізь рогівку, водянисту вологу, зіницю, кришталик і склисте тіло до сітківки. Фоторецептори перетворюють світловий стимул на електричний сигнал.",
    "Позначте на схемі місце помутніння при катаракті й поясніть, чим воно відрізняється від ураження сітківки.",
    [
     "eКатаракта",
     "eВідшарування сітківки",
     "eВиразка рогівки"
    ]
   ],
   [
    "Слух і рівновага",
    "Organum vestibulocochleare",
    "Коливання барабанної перетинки передаються слуховими кісточками до овального вікна. У завитці містяться слухові рецептори. Присінок і півколові протоки внутрішнього вуха беруть участь у підтриманні рівноваги.",
    "Накресліть три відділи вуха. Покажіть, де ураження може одночасно змінити слух і рівновагу.",
    [
     "eЗовнішній отит",
     "eСередній отит",
     "eВнутрішній отит"
    ]
   ],
   [
    "Смак і нюх",
    "Gustus et olfactus",
    "Смакові бруньки реагують на розчинені речовини. У ссавців грибоподібні й жолобуваті сосочки язика несуть смакові бруньки, а ниткоподібні виконують механічну функцію. Нюхові рецептори містяться в нюховому епітелії носової порожнини.",
    "Поясніть, як порушення нюху може впливати на інтерес до корму за збереженої смакової чутливості.",
    [
     "eЯзик",
     "1549eb4080b6468381931a26a0c865d5"
    ]
   ]
  ]
 ],
 [
  "embryo",
  "Ембріологія",
  "Embryologia",
  "Внутрішньоутробний розвиток",
  "M29 32C17 44 2 32 4 18 6 0 27 0 32 14Q36 24 29 32ZM24 15a6 6 0 1 1-12 0 6 6 0 1 1 12 0M13 19C5 32 25 38 26 26Q27 22 21 24L17 27",
  [
   [
    "Від зиготи до бластоцисти",
    "Zygota, morula, blastocystis",
    "Після запліднення зигота ссавця ділиться на бластомери. Під час дроблення загальний розмір зародка істотно не збільшується. За стадією морули формується бластоциста з порожниною, внутрішньою клітинною масою та трофобластом.",
    "Зобразіть три стадії. Позначте, коли виникає порожнина. Відрізніть овуляцію від запліднення.",
    [
     "eОвуляція",
     "organ-pig-ovary",
     "organ-pig-uterus"
    ]
   ],
   [
    "Плацента свійських тварин",
    "Placenta",
    "У кобили та свині ворсини хоріона поширені дифузно. У жуйних котиледони плода з’єднуються з карункулами матки й утворюють плацентоми. У собаки та кішки зона обміну має форму пояса.",
    "Намалюйте три схеми розподілу ворсин. У плацентомі позначте материнську й плодову частини.",
    [
     "eПлацента",
     "organ-bovine-uterus",
     "organ-horse-uterus"
    ]
   ],
   [
    "Кровообіг плода",
    "Circulatio fetalis",
    "У плода ссавців газообмін відбувається в плаценті. Частина крові переходить із правого передсердя в ліве через овальний отвір. Артеріальна протока сполучає легеневий стовбур з аортою. Після народження ці шляхи в нормі функціонально закриваються.",
    "Зіставте маршрут крові до та після першого вдиху. Поясніть значення збереженої артеріальної протоки.",
    [
     "eВідкрита артеріальна протока",
     "eСерце",
     "eПлацента"
    ]
   ]
  ]
 ]
]
 const groups=[]
 for(const [id,name,latin,subtitle,path,lessons] of topics){
  const group=document.createElement('details')
  group.innerHTML=`<summary><svg viewBox="0 0 36 42" aria-hidden="true"><path d="${path}"/></svg><span><b>${name}</b><small>${subtitle}</small></span></summary>`
  const body=document.createElement('div')
  group.append(body)
  groups.push(group)
  atlas.append(group)
  const chapters=[]
  group.ontoggle=()=>{if(group.open){for(const g of groups)if(g!==group)g.open=false;(chapters.find(c=>c.open)||group).scrollIntoView({block:'start',behavior:'instant'})}}
  function reveal(chapter){
   group.open=true
   for(const item of chapters)item.open=item===chapter
   ;(chapter||group).scrollIntoView({block:'start',behavior:'instant'})
  }
  add('atlas-'+id,name,'Анатомічні розділи',latin+' '+subtitle,()=>reveal())
  for(const [idx,[title,term,text,task,links]] of lessons.entries()){
   const chapter=document.createElement('details')
   const key='atlas-'+id+'-'+(idx+1)
   chapters.push(chapter)
   body.append(chapter)
   chapter.innerHTML=`<summary>${title}</summary><i lang="la">${term}</i><p>${text}</p><p class="atlas-task"><strong>Завдання</strong> ${task}</p>`
   for(const ref of links){
    const item=db.find(x=>x.id===ref)
    if(!item)continue
    const link=document.createElement('button')
    link.textContent=item.section+' · '+item.title+' →'
    link.onclick=()=>{remember(key);openItem(item)}
    chapter.append(link)
   }
   chapter.ontoggle=()=>{
    if(chapter.open){
     for(const c of chapters)if(c!==chapter)c.open=false
     if(group.open)chapter.scrollIntoView({block:'start',behavior:'instant'})
    }
   }
   chapter.querySelector('summary').onclick=()=>{if(!chapter.open)remember(key)}
   add(key,title,name,term+' '+text,()=>reveal(chapter))
  }
 }
 add('atlas','Розширення анатомічних розділів','Музей','анатомічний атлас',()=>atlas.scrollIntoView({block:'start'}))
 $('#atlas-open').onclick=()=>openItem(db.find(x=>x.id==='atlas'))
}
initAtlas()
if(location.hash)restore()
$('#up').onclick=()=>{route.hidden=true}
$('.brand').onclick=()=>{route.hidden=true}
window.addEventListener('popstate',restore)
const tour=[['spec1','Скелет коня'],['eПечінка','Функції печінки'],['utad-306','Ліпідоз печінки'],['fb8e7afba65b439d86d404e37d6a0cc2','Скелет собаки у 3D']]
let step=0
function visit(n){
 if(n<0||n>=tour.length){home();return}
 step=n;touring=true;route.hidden=false
 $('#route span').textContent=(n+1)+' / 4 · '+tour[n][1]
 $('#prev').disabled=!n;$('#next').textContent=n===3?'Фініш':'Далі →'
 db.find(x=>x.id===tour[n][0]).go()
 touring=false
}
all('[data-tour]').forEach(b=>b.onclick=()=>visit(0))
$('#prev').onclick=()=>visit(step-1);$('#next').onclick=()=>visit(step+1);$('#exit').onclick=home
$('#horse').onclick=()=>openItem(db.find(x=>x.id==='spec1'))
function syncStars(){
 for(const b of all('.saveItem')){const active=fav.has(b.dataset.key);b.textContent=active?'★ В обраному':'☆ До обраного';b.setAttribute('aria-pressed',String(active))}
}
for(const el of all('.spec,.utad-spec')){
 const b=document.createElement('button');b.className='saveItem';b.dataset.key=el.id
 b.onclick=()=>{if(fav.has(el.id))fav.delete(el.id);else fav.add(el.id);try{localStorage.vetSaved=JSON.stringify([...fav])}catch{}syncStars()}
 el.querySelector('.info')?.append(b)
 const img=el.querySelector('.photo img')
 if(!img){const a=el.querySelector('.photo a');if(a&&a.href.includes('search='))a.textContent='Знайти фото ↗';continue}
 function failed(){
 if(img.naturalWidth||!img.complete||!img.src||img.dataset.recovery)return
 img.dataset.recovery='1'
 const retry=document.createElement('button');retry.textContent='Повторити завантаження фото';retry.className='retry'
 retry.onclick=()=>{retry.remove();delete img.dataset.recovery;img.style.display='';if(img.nextElementSibling)img.nextElementSibling.style.display='none';img.src=img.src}
 el.querySelector('.photo').append(retry)
 }
 img.addEventListener('error',()=>setTimeout(failed,100));failed()
}
syncStars()
box.addEventListener('close',syncStars)
})()