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
 fill(path?'#utad-search':'#museum-search','')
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
 e.preventDefault();let v=$('#query').value.toLowerCase().trim().replace(/мамут/g,'мамонт');if(!v)return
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
// Each row contains species index, optional Sketchfab ID and matching traits.
{
const topics={
 kidney:['Нирка','Ren',['Поверхня','Відтік сечі','Як розпізнати'],
 [4,null,'Гладка','Окремі сосочки → малі чашечки → великі чашечки → миска','Видовжена, сплющена. На розрізі видно кілька сосочків'],
 [0,null,'Поділена борознами на частки','Окремі сосочки → чашечки → дві великі гілки сечоводу. Миски немає','Частки помітні навіть без розрізу'],
 [3,null,'Гладка','Нирковий гребінь → миска з двома кінцевими закутками','Права має форму серця, ліва нагадує біб'],
 [5,null,'Гладка','Нирковий гребінь → миска з бічними закутками','Обидві бобоподібні, права розташована краніальніше']],
 stomach:['Шлунок','Gaster',['Будова','Слизова оболонка','Особливість травлення'],
 [5,null,'Однокамерний','Залозиста по всій поверхні','Кислота й ферменти починають перетравлення білків'],
 [0,null,'Рубець, сітка, книжка та сичуг','Три передшлунки без залоз. Сичуг залозистий','Мікробна ферментація передує травленню в сичузі'],
 [3,null,'Однокамерний зі сліпим мішком','Складчастий край відмежовує беззалозисту частину від залозистої','Основна ферментація клітковини відбувається в сліпій та ободовій кишках'],
 [4,null,'Однокамерний з дивертикулом','Невелика беззалозиста ділянка біля входу стравоходу','У залозистій частині відбувається кислотно-ферментативне травлення']],
 lungs:['Легені','Pulmones',['Трахейний бронх','Права середня частка','Зовнішня будова'],
 [0,null,'Є, прямує до правої краніальної частки','Є','Чіткі межі часточок. Права краніальна частка поділена на дві частини'],
 [3,null,'Відсутній','Відсутня','Міжчасткові щілини слабко виражені'],
 [4,null,'Є, прямує до правої краніальної частки','Є','Часточки добре помітні. Права краніальна частка не поділена'],
 [5,null,'Відсутній','Є','Глибокі щілини між частками, межі часточок малопомітні']],
 liver:['Печінка','Hepar',['Жовчний міхур','Поділ на частки','Розташування'],
 [3,null,'Відсутній','Ліва частка поділена на медіальну й латеральну, права цілісна','Переважно праворуч під діафрагмою'],
 [0,null,'Є','Межі часток неглибокі, виражений хвостатий відросток','Рубець зміщує печінку майже повністю праворуч'],
 [5,null,'Є','Глибокі вирізки. Права й ліва частки поділені на медіальні та латеральні','Прилягає до діафрагми по обидва боки від серединної площини']],
 uterus:['Матка та яєчники','Uterus et ovaria',['Роги матки','Тіло матки','Яєчники'],
 [4,null,'Дуже довгі, утворюють численні петлі','Коротке відносно рогів','У статевозрілої свині часто нагадують гроно'],
 [3,null,'Відносно короткі, дугоподібні','Добре розвинене','Бобоподібні. Овуляція відбувається в овуляційній ямці'],
 [0,null,'Вигнуті, з’єднані міжроговими зв’язками','Коротке. На слизовій тіла й рогів є карункули','Овальні, контур залежить від стадії циклу']],
 skull:['Череп','Cranium',['Очна ямка','Верхні різці','Видовий орієнтир'],
 [3,'f1674ec37e6640f4a645a763b6d90990','Кістковий край замкнений','Шість у дорослої тварини','Виражений лицевий гребінь'],
 [0,'cadd3c5bdfbd4530bd334151a6fbf5f0','Кістковий край замкнений','Відсутні. У живої тварини є зубна подушка','Широка лобова кістка, у рогатих особин є рогові відростки'],
 [5,'b8f40d4d2f5c4768bea4e58dcabc1472','Кістковий край незамкнений, його доповнює орбітальна зв’язка','Шість у дорослої тварини','Великі альвеоли іклів, добре виражена вилична дуга']],
 scapula:['Лопатка','Scapula',['Акроміон','Ость лопатки','Дорсальний край'],
 [3,'b55e2ddbb66f4b08ac9f1303100c8d08','Відсутній','Поступово знижується біля шийки, посередині має горб','За життя продовжується широким лопатковим хрящем'],
 [5,'6364669170a24b3d955acd88b9e01b6d','Є, з гачкоподібним відростком','Висока, завершується акроміоном','Вузька смужка хряща'],
 [0,'ec6937202bc64616949621eb3a3a84ce','Є, чітко виступає над шийкою','Зростає у висоту в напрямку акроміона','За життя має широкий лопатковий хрящ']],
 femur:['Стегнова кістка','Femur',['Третій вертлюг','Великий вертлюг','Блок стегнової кістки'],
 [3,'ce9d6195a8844d1093a594c263c727ee','Великий виступ на латеральній поверхні тіла','Вирізка розділяє краніальну і каудальну частини','Медіальний гребінь значно більший і виступає проксимально'],
 [5,'d0d5ca5c9fb9475a870c655ea8538bb2','Відсутній','Зазвичай на рівні головки або нижче','Гребені близькі за висотою'],
 [4,'47ca2f43c70347c586d91cc83d5d0138','Відсутній','Масивний, без глибокої вирізки, характерної для коня','Гребені подібні за розмірами']]
}
const panel=document.createElement('dialog')
panel.id='compare'
panel.innerHTML=`<header><strong>Порівняльна анатомія</strong><button aria-label="Закрити">×</button></header>
<div class="cpBody"><select aria-label="Анатомічна структура"></select>
<em></em><div class="cpGrid"><select aria-label="Вид ліворуч"></select><select aria-label="Вид праворуч"></select></div>
<div class="cpGrid cpViews"></div><small></small><table aria-label="Видові відмінності"></table></div>`
panel.setAttribute('aria-label','Порівняльна анатомія')
document.body.append(panel)
const [topic,...sides]=panel.querySelectorAll('select'),views=panel.querySelector('.cpViews')
const {animals,models}=window.encyOrgans
const label=i=>i===0?'ВРХ':animals[i][0]
function paint(key,a,b){
 const [title,latin,traits,...rows]=topics[key]
 topic.value=key
 panel.querySelector('em').textContent=latin
 views.replaceChildren()
 const pair=[a,b].map((i,j)=>{
  const select=sides[j]
  select.replaceChildren(...rows.map(([n])=>new Option(label(n),n)))
  select.value=i
  const [,id,...values]=rows.find(r=>r[0]===i)
  const name=title+' · '+label(i)
  const card=document.createElement('div')
  views.append(card)
  if(id){
   const model=rows6.find(x=>x[3]===id)
   card.innerHTML='<button>▷ Відкрити 3D</button><a target="_blank" rel="noopener">Sketchfab ↗</a>'
   const url='https://sketchfab.com/models/'+id
   card.lastChild.href=url
   card.lastChild.textContent=model[4]+' ↗'
   card.firstChild.onclick=()=>{
    const frame=document.createElement('iframe')
    frame.title=name;frame.allowFullscreen=true;frame.src=url+'/embed?autostart=1'
    card.firstChild.replaceWith(frame)
   }
  }else{
   const src=models[i+'-'+key]?.[0]
   const img=new Image()
   img.src=src==null?'organ-'+i+'-'+key+'.webp':'organModel'+src+'.webp'
   img.alt=name
   const zoom=document.createElement('button')
   zoom.setAttribute('aria-label','Збільшити · '+name)
   zoom.append(img);card.append(zoom)
   zoom.onclick=()=>{
    const full=document.createElement('dialog')
    full.className='cpZoom'
    full.innerHTML='<button aria-label="Закрити"></button>'
    full.firstChild.append(img.cloneNode(),document.createTextNode('Закрити ×'))
    full.onclick=()=>full.close();full.onclose=()=>full.remove()
    document.body.append(full);full.showModal()
   }
  }
  return values
 })
 panel.querySelector('small').textContent=rows[0][1]?'Для 3D потрібен інтернет. Обертайте моделі окремо.':'Натисніть зображення, щоб збільшити. Масштаби різні.'
 panel.querySelector('table').innerHTML='<thead><tr>'+[a,b].map(i=>'<th scope="col">'+label(i)+'</th>').join('')+'</tr></thead>'+traits.map((t,k)=>`<tbody><tr><th scope="rowgroup" colspan="2">${t}</th></tr><tr><td>${pair[0][k]}</td><td>${pair[1][k]}</td></tr></tbody>`).join('')
 panel.dataset.pair=[a,b].join(',')
}
function launch(key){
 const [,,,left,right]=topics[key]
 paint(key,left[0],right[0])
 panel.showModal();panel.scrollTop=0
}
for(const [key,[title,latin]] of Object.entries(topics)){
 topic.add(new Option(title,key))
 add('compare-'+key,'Порівняння · '+title,'Порівняльна анатомія',latin+' порівняльна анатомія',()=>launch(key))
}
topic.onchange=()=>{launch(topic.value);history.replaceState(null,'','#compare-'+topic.value)}
sides.forEach((s,j)=>s.onchange=()=>{
 const pair=sides.map(v=>Number(v.value))
 if(pair[0]===pair[1])pair[1-j]=Number(panel.dataset.pair.split(',')[j])
 paint(topic.value,...pair);s.focus()
})
panel.querySelector('header button').onclick=()=>panel.close()
panel.onclose=()=>{
 if(!panel.open)views.replaceChildren()
 if(!panel.open&&location.hash.startsWith('#compare-'))history.replaceState(null,'','#home')
}
window.addEventListener('popstate',()=>{if(panel.open&&!location.hash.startsWith('#compare-'))panel.close()})
$('#compare-home').onclick=()=>openItem(db.find(x=>x.id==='compare-kidney'))
const link=document.createElement('button')
link.textContent='Порівняльна анатомія';link.onclick=()=>$('#compare-home').click();$('#links').append(link)
}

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

// Museum pictograms. Shared outlines for the galleries and catalogue.
;(()=>{
const symbols=[/Серце|судин/i, /Нерв|Голова/i, /Ротов|зуб/i, /шлунков|Селезін/i, /шлун|Сичуг|Рубець|Стравох/i, /Сітка/i, /киш/i, /печін/i, /лег|плевр|дих/i, /трахе/i, /нир/i, /Сеч/i, /Матка|Жіноч|Яєчник/i, /Чолов|Сім’я/i, /Щитоп|Тимус/i, /м’яз/i, /кіст|кінців/i, /Око/i, /Вухо/i, /Шкір/i, /росту/i, /Зрощен/i, /Студент/i, /Викладач/i, /Дослідж|Лаборат/i, /Клініч|Хірур/i, /Екскурс/i, /Вихов|Книжка/i, /лімф|залоз/i, /./]
function decorate(el){
 if(el.querySelector('.museum-mark'))return
 const idx=symbols.findIndex(re=>re.test(el.textContent))
 if(idx<0)return
 const i=/Носова/.test(el.textContent)?30:/Підшлункова/.test(el.textContent)?31:/Молочна/.test(el.textContent)?32:/Плевра/.test(el.textContent)?33:idx
 const icon=document.createElement('i')
 icon.className='museum-mark'
 icon.setAttribute('aria-hidden','true')
 icon.style.backgroundPosition=(i%6*20)+'% '+Math.floor(i/6)*19.45+'%'
 el.prepend(icon)
}
document.querySelectorAll('.utad-group>summary,#def-tabs button').forEach(decorate)
for(const selector of ['#organTabs','#resources','#ency-results']){
 const target=document.querySelector(selector)
 if(!target)continue
 const update=()=>target.querySelectorAll(selector==='#resources'?'.tracks button':selector==='#ency-results'?'button small':'button').forEach(decorate)
 update()
 new MutationObserver(update).observe(target,{childList:true,subtree:selector==='#resources'})
}
})()

;(()=>{
 const dialog=document.createElement('dialog')
 dialog.id='feedback'
 dialog.setAttribute('aria-labelledby','feedback-title')
 dialog.innerHTML=`<button type="button" aria-label="Закрити">×</button>
 <h2 id="feedback-title">Зворотний зв’язок</h2>
 <form>
 <label>Тема<select name="topic">
 <option>Відгук про музей</option><option>Пропозиція</option><option>Неточність в описі</option><option>Технічна проблема</option><option>Запитання автору</option>
 </select></label>
 <label>Розділ або експонат <small>(необов’язково)</small><input name="place" maxlength="90" placeholder="Наприклад, череп коня"></label>
 <label>Повідомлення<textarea name="message" rows="5" required maxlength="1000" placeholder="Що вам сподобалося або що варто покращити?"></textarea></label>
 <p>Лист відкриється у вашій пошті. Перевірте його й натисніть «Надіслати».</p>
 <button type="submit">Відкрити лист у пошті</button>
 <button type="button" id="copy-feedback">Скопіювати текст</button>
 <div role="status"></div>
 <p>Якщо пошта не відкрилася, надішліть текст на <strong id="feedback-email"></strong></p>
 </form>`
 document.body.append(dialog)
 const form=dialog.querySelector('form'), fields=form.elements, status=form.querySelector('[role=status]')
 const email='11101986gjv@gmail.com'
 if(!email)return
 dialog.querySelector('#feedback-email').textContent=email
 dialog.querySelector('button').onclick=()=>dialog.close()
 function open(){
  status.textContent=''
  dialog.showModal()
  dialog.scrollTop=0
 }
 document.querySelectorAll('[data-feedback]').forEach(b=>b.onclick=open)
 if(location.hash==='#feedback')open()
 function content(){
  const text=fields.message.value.trim()
  fields.message.setCustomValidity(text?'':'Напишіть повідомлення.')
  if(!form.reportValidity())return
  return [fields.topic.value,fields.place.value.trim(),text].filter(Boolean).join('\n\n')
 }
 fields.message.oninput=()=>fields.message.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  const body=content()
  if(body) location.href='mailto:'+email+'?subject='+encodeURIComponent('VetMuseum — '+fields.topic.value)+'&body='+encodeURIComponent(body)
 }
 dialog.querySelector('#copy-feedback').onclick=async()=>{
  const body=content()
  if(!body)return
  try{await navigator.clipboard.writeText(body);status.textContent='Текст скопійовано.'}
  catch{fields.message.select();status.textContent='Скопіюйте виділене повідомлення вручну.'}
 }
})()

;(()=>{
const glossary={
 skull:['Череп','Cranium','Захищає головний мозок та утворює кісткову основу голови.'],
 neck:['Шийні хребці','Vertebrae cervicales','Підтримують голову й забезпечують рухливість шиї.'],
 ribs:['Ребра','Costae','Утворюють бічні стінки грудної клітки й беруть участь у диханні.'],
 back:['Поперекові хребці','Vertebrae lumbales','Підтримують поперек і слугують місцем прикріплення м’язів спини.'],
 blade:['Лопатка','Scapula','З’єднується з плечовою кісткою у плечовому суглобі.'],
 thigh:['Стегнова кістка','Femur','Передає навантаження між кульшовим і колінним суглобами.'],
 arch:['Дуга аорти','Arcus aortae','Спрямовує кров із висхідної частини аорти до низхідної та віддає гілки.'],
 tip:['Верхівка серця','Apex cordis','Утворена лівим шлуночком. Допомагає визначити орієнтацію серця.'],
 wind:['Трахея','Trachea','Проводить повітря до головних бронхів. Хрящі підтримують її просвіт.'],
 lung:['Легеня','Pulmo','В альвеолах відбувається обмін кисню та вуглекислого газу.'],
 caudal:['Каудальна частка легені','Lobus caudalis pulmonis','Розташована ближче до діафрагми й бере участь у газообміні.'],
 renal:['Нирка','Ren','Фільтрує кров, утворює сечу та регулює водно-сольовий баланс.'],
 hilum:['Ворота нирки','Hilus renalis','Ділянка проходження судин, нервів і сечоводу.'],
 ureter:['Сечовід','Ureter','Проводить сечу від нирки до сечового міхура.'],
 artery:['Ниркова артерія','Arteria renalis','Приносить до нирки кров із черевної аорти.'],
 liver:['Печінка','Hepar','Утворює жовч і бере участь в обміні поживних речовин.'],
 gall:['Жовчний міхур','Vesica biliaris','Накопичує та концентрує жовч. У коня жовчного міхура немає.'],
 body:['Тіло сечового міхура','Corpus vesicae','Розтягується під час накопичення сечі.'],
 outlet:['Шийка сечового міхура','Cervix vesicae','Звужена частина, що переходить у сечівник.'],
 horn:['Ріг матки','Cornu uteri','Парна частина матки. У корови в одному з рогів зазвичай розвивається плід.'],
 ovary:['Яєчник','Ovarium','У ньому дозрівають ооцити й утворюються статеві гормони.'],
 testis:['Сім’яник','Testis','Утворює сперматозоїди та виробляє тестостерон.'],
 epid:['Придаток сім’яника','Epididymis','Забезпечує дозрівання, накопичення й транспорт сперматозоїдів.'],
 cord:['Сім’яний канатик','Funiculus spermaticus','У його складі проходять судини, нерви й сім’явиносна протока.']
}
const skeletons={
 spec0:[['skull',88,22],['neck',73,26],['blade',53,28],['ribs',37,36],['thigh',12,33]],
 spec1:[['skull',29,20],['neck',41,27],['blade',50,35],['ribs',59,44],['thigh',78,46]],
 spec2:[['skull',16,30],['blade',32,39],['ribs',46,46],['back',65,33],['thigh',74,50]],
 spec3:[['skull',20,18],['neck',33,28],['ribs',49,43],['back',68,31],['thigh',75,40]],
 spec4:[['skull',20,17],['blade',39,31],['ribs',49,37],['back',65,27],['thigh',72,42]],
 spec5:[['skull',26,30],['ribs',47,40],['back',60,34],['thigh',68,48]],
 new0_0:[['skull',14,31],['neck',32,32],['ribs',53,39],['back',67,30],['thigh',83,49]],
 new0_1:[['skull',22,21],['ribs',41,36],['back',58,30],['thigh',62,47]],
 new0_3:[['skull',31,19],['neck',44,29],['ribs',62,42],['thigh',74,50]],
 added0:[['skull',80,50],['ribs',58,43],['back',42,35],['thigh',27,50]],
 domextra3:null
}
skeletons.domextra3=skeletons.spec4
const points={
 'organModel0.webp':[['arch',60,13],['tip',50,91]],
 'organModel1.webp':[['arch',45,13],['tip',54,90]],
 'organModel2.webp':[['renal',35,35],['artery',81,37],['ureter',75,77]],
 'organModel3.webp':[['wind',50,20],['lung',27,37],['caudal',75,73]],
 'organModel8.webp':[['liver',67,36],['gall',21,75]],
 'organModel11.webp':[['horn',26,21],['ovary',78,40]],
 'organModel12.webp':[['testis',28,64],['epid',85,49],['cord',67,15]],
 'organModel13.webp':[['body',48,40],['outlet',50,82]]
}
for(let i=1;i<=7;i++){
 points['organ-'+i+'-lungs.webp']=[['wind',50,14],['lung',30,39],['caudal',72,74]]
 points['organ-'+i+'-kidney.webp']=[['renal',21,47],['hilum',i===3?43:39,50],['renal',77,48]]
 points['organ-'+i+'-heart.webp']=[['arch',[0,56,60,59,56,61,58,57][i],18],['tip',50,87]]
 if(![2,3].includes(i))points['organ-'+i+'-bladder.webp']=[['body',50,35],['outlet',50,81]]
 if(i!==3)points['organ-'+i+'-liver.webp']=[['liver',65,32],['gall',...[null,[33,78],[38,71],null,[44,76],[58,70],[41,69],[41,67]][i]]]
}
const dialog=document.createElement('dialog')
dialog.id='pins'
dialog.setAttribute('aria-labelledby','pins-title')
dialog.innerHTML=`<header><h2 id="pins-title"></h2><button aria-label="Закрити">×</button></header>
<div class="pin-stage"><img referrerpolicy="no-referrer"><div></div></div>
<button class="pin-toggle" aria-pressed="true">Сховати позначки</button>
<section aria-live="polite"></section>`
document.body.append(dialog)
const picture=dialog.querySelector('img'),layer=picture.nextElementSibling,info=dialog.querySelector('section'),toggle=dialog.querySelector('.pin-toggle')
dialog.querySelector('button').onclick=()=>dialog.close()
const hint='Натисніть номер, щоб дізнатися назву й функцію структури.'
function visibility(show){
 layer.hidden=!show
 toggle.textContent=show?'Сховати позначки':'Показати позначки'
 toggle.setAttribute('aria-pressed',String(show))
 for(const pin of layer.children)pin.setAttribute('aria-pressed','false')
 info.textContent=show?hint:'Назвіть структури самостійно, а потім перевірте відповідь.'
}
toggle.onclick=()=>visibility(layer.hidden)
function launch(img,items){
 dialog.querySelector('h2').textContent=img.alt.split(' · Ілюстрація')[0]
 picture.alt=img.alt
 layer.replaceChildren()
 for(const [key,x,y] of items){
  const pin=document.createElement('button')
  const no=layer.childElementCount+1
  pin.textContent=no
  pin.setAttribute('aria-label','Позначка '+no)
  pin.style.left=x+'%';pin.style.top=y+'%'
  pin.onclick=()=>{
   for(const other of layer.children)other.setAttribute('aria-pressed',String(other===pin))
   const [title,latin,description]=glossary[key]
   info.innerHTML='<strong>'+no+'. '+title+'</strong><em lang="la">'+latin+'</em>'+description
  }
  layer.append(pin)
 }
 visibility(true)
 picture.onerror=()=>{
  layer.hidden=true
  toggle.hidden=true
  info.textContent='Зображення недоступне. Перевірте з’єднання. Структури можна повторити за списком.'
  for(const [key] of items){
   const [title,latin,description]=glossary[key]
   const entry=document.createElement('p')
   entry.innerHTML='<strong>'+title+'</strong><em lang="la">'+latin+'</em>'+description
   info.append(entry)
  }
 }
 toggle.hidden=false
 picture.src=img.currentSrc||img.src
 dialog.showModal()
 dialog.scrollTop=0
}
function attach(parent,img,items,after){
 if(!items||!img)return
 const button=document.createElement('button')
 button.type='button';button.className='pin-open'
 button.textContent='Анатомічні позначки · '+items.length
 button.setAttribute('aria-haspopup','dialog')
 button.onclick=()=>launch(img,items)
 if(after)after.after(button)
 else parent.prepend(button)
}
for(const [id,items] of Object.entries(skeletons)){
 const el=document.getElementById(id)
 if(el)attach(el.querySelector('.info'),el.querySelector('.photo img'),items,el.querySelector('.info i'))
}
function update(){
 for(const zoom of document.querySelectorAll('.organPhoto:not([data-checked])')){
  const img=zoom.querySelector('img')
  if(!img)continue
  zoom.dataset.checked='1'
  attach(zoom.parentNode,img,points[img.getAttribute('src')],zoom)
 }
}
for(const id of ['organList','ency-text']){
 const target=document.getElementById(id)
 if(target)new MutationObserver(update).observe(target,{childList:true,subtree:true})
}
update()
})()
