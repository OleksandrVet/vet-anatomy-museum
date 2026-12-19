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

{
const slides=[{"group": "Дихальна система", "id": "1267", "name": "Бронхіола коня", "latin": "Bronchiolus", "animal": "Кінь", "note": "Знайдіть округлий просвіт бронхіоли (Br) поруч із судиною (A). У стінці бронхіоли є гладкі м’язи, немає хряща та залоз.", "method": "", "tags": [["39", "37", "Просвіт бронхіоли"], ["72", "61", "Артерія"]], "w": 1024, "h": 733, "file": "micro1267.jpg", "chapter": "10-larynx-trachea-bronchi-and-bronchioles"},
{"group": "Дихальна система", "id": "1075", "name": "Війки епітелію трахеї", "latin": "Trachea", "animal": "Собака", "note": "Простежте війчасту облямівку вздовж вільного краю епітелію. Рух війок переміщує слиз до глотки.", "method": "", "tags": [["36", "52", "Апікальний край"]], "w": 1024, "h": 733, "file": "micro1075.jpg", "chapter": "2-modifications-to-epithelium"},
{"group": "Дихальна система", "id": "1261", "name": "Слизова оболонка трахеї", "latin": "Tunica mucosa tracheae", "animal": "Собака", "note": "Ядра лежать на різній висоті, хоча кожна клітина багаторядного епітелію контактує з базальною мембраною.", "method": "", "tags": [], "w": 813, "h": 789, "file": "micro1261.jpg", "chapter": "10-larynx-trachea-bronchi-and-bronchioles"},
{"group": "Дихальна система", "id": "1255", "name": "Дихальна ділянка носа", "latin": "Regio respiratoria", "animal": "Кінь", "note": "Між війчастими клітинами помітні світлі келихоподібні клітини, які виділяють слиз.", "method": "", "tags": [], "w": 1024, "h": 741, "file": "micro1255.jpg", "chapter": "10-respiratory-tract-air-conduction"},
{"group": "Дихальна система", "id": "1238", "name": "Носова порожнина", "latin": "Cavum nasi", "animal": "Миша", "note": "Знайдіть перегородку та звивисті раковини, які збільшують площу слизової оболонки.", "method": "", "tags": [], "w": 1024, "h": 886, "file": "micro1238.jpg", "chapter": "10-respiratory-tract-air-conduction"},
{"group": "Дихальна система", "id": "1257", "name": "Нюховий епітелій", "latin": "Epithelium olfactorium", "animal": "Собака", "note": "У товщі епітелію розрізняють підтримувальні, нюхові й базальні клітини. Порівняйте розташування їхніх ядер.", "method": "", "tags": [], "w": 1024, "h": 790, "file": "micro1257.jpg", "chapter": "10-respiratory-tract-air-conduction"},
{"group": "Дихальна система", "id": "1258", "name": "Лемешево-носовий орган", "latin": "Organum vomeronasale", "animal": "Собака", "note": "Порівняйте товщину епітелію на протилежних стінках каналу. Рецепторна ділянка товща.", "method": "", "tags": [], "w": 1024, "h": 913, "file": "micro1258.jpg", "chapter": "10-respiratory-tract-air-conduction"},
{"group": "Дихальна система", "id": "1262", "name": "Хрящ бронха", "latin": "Bronchus", "animal": "Щур", "note": "Знайдіть хрящ у стінці повітроносного шляху. Він допомагає відрізнити бронх від бронхіоли.", "method": "", "tags": [], "w": 1024, "h": 646, "file": "micro1262.jpg", "chapter": "10-larynx-trachea-bronchi-and-bronchioles"},
{"group": "Дихальна система", "id": "1263", "name": "М’язи бронха", "latin": "Bronchus", "animal": "Щур", "note": "Простежте шар гладких м’язів під слизовою оболонкою. Його скорочення звужує просвіт.", "method": "", "tags": [], "w": 1024, "h": 718, "file": "micro1263.jpg", "chapter": "10-larynx-trachea-bronchi-and-bronchioles"},
{"group": "Дихальна система", "id": "1264", "name": "Бронхіальні залози", "latin": "Glandulae bronchiales", "animal": "Щур", "note": "Шукайте групи трубчастих структур із власним просвітом у стінці бронха. У бронхіолах таких залоз немає.", "method": "", "tags": [], "w": 1024, "h": 671, "file": "micro1264.jpg", "chapter": "10-larynx-trachea-bronchi-and-bronchioles"},
{"group": "Дихальна система", "id": "1270", "name": "Альвеолярні ходи", "latin": "Ductus alveolares", "animal": "Миша", "note": "Простежте перехід респіраторної бронхіоли (RB) в альвеолярний хід (AD). Уздовж ходу відкриваються альвеоли.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1270.png", "chapter": "10-air-conduction-respiratory-and-terminal-bronchioles-and-alveolar-ducts"},
{"group": "Дихальна система", "id": "1272", "name": "Легеневі альвеоли", "latin": "Alveoli pulmonis", "animal": "Собака", "note": "Пласкі пневмоцити I типу формують тонку поверхню для газообміну. Пневмоцити II типу синтезують сурфактант.", "method": "", "tags": [["34", "53", "Повітряний простір"]], "w": 1024, "h": 811, "file": "micro1272.jpg", "chapter": "10-respiratory-tract-gas-exchange"},
{"group": "Дихальна система", "id": "1276", "name": "Легенева плевра", "latin": "Pleura pulmonalis", "animal": "Кінь", "note": "Простежте зовнішній край легені. Під мезотелієм плеври лежить сполучна тканина, глибше видно альвеоли.", "method": "", "tags": [], "w": 1024, "h": 678, "file": "micro1276.jpg", "chapter": "10-pleura"},
{"group": "Тканини та судини", "id": "1074", "name": "Міжклітинні контакти", "latin": "Desmosomata", "animal": "Собака", "note": "Між кератиноцитами видно міжклітинні містки. Міцність з’єднання клітин забезпечують десмосоми.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1074.jpg", "chapter": "2-modifications-to-epithelium"},
{"group": "Тканини та судини", "id": "1108", "name": "Багатошарові епітелії", "latin": "Epithelium stratificatum", "animal": "", "note": "Порівняйте поверхневі клітини слизової губи (A) та протоки (B). Форму поверхневих клітин використовують для класифікації епітелію.", "method": "400×", "tags": [], "w": 1024, "h": 614, "file": "micro1108.jpg", "chapter": "2-epithelia-classification-by-number-of-layers-of-cells"},
{"group": "Тканини та судини", "id": "1184", "name": "Секреція шкірних залоз", "latin": "Glandulae cutis", "animal": "", "note": "Ліворуч видно просвіти апокринових залоз, праворуч — сальну залозу, де секрет утворюється внаслідок розпаду клітин.", "method": "", "tags": [], "w": 1024, "h": 576, "file": "micro1184.jpg", "chapter": "2-epithelia-classification-by-function-of-epithelium"},
{"group": "Тканини та судини", "id": "1189", "name": "Фібробласти", "latin": "Fibroblasti", "animal": "", "note": "Між пучками колагенових волокон знайдіть видовжені ядра клітин. Фібробласти утворюють компоненти міжклітинної речовини.", "method": "", "tags": [], "w": 1024, "h": 633, "file": "micro1189.jpg", "chapter": "3-the-cellular-component"},
{"group": "Тканини та судини", "id": "1085", "name": "Біла жирова тканина", "latin": "Textus adiposus albus", "animal": "Собака", "note": "Велика ліпідна крапля відтискає ядро на периферію. Після обробки на її місці залишається світлий простір.", "method": "", "tags": [], "w": 960, "h": 720, "file": "micro1085.jpg", "chapter": "3-the-cellular-component"},
{"group": "Тканини та судини", "id": "1086", "name": "Бура жирова тканина", "latin": "Textus adiposus fuscus", "animal": "Собака", "note": "Зверніть увагу на численні дрібні вакуолі в одній клітині. Порівняйте їх із великою вакуолею білого адипоцита.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1086.jpg", "chapter": "3-the-cellular-component"},
{"group": "Тканини та судини", "id": "1247", "name": "Резорбція кістки", "latin": "Osteoclastus", "animal": "", "note": "Багатоядерний остеокласт прилягає до заглибини на поверхні кістки. У глибині матриксу видно остеоцити.", "method": "", "tags": [["75", "51", "Остеокласт"], ["33", "79", "Остеоцит"]], "w": 1024, "h": 695, "file": "micro1247.jpg", "chapter": "5-bone-microanatomy"},
{"group": "Тканини та судини", "id": "1186", "name": "Артеріола", "latin": "Arteriola", "animal": "", "note": "Від просвіту простежте тонкий ендотелій і навколишні гладкі м’язові клітини. Вони регулюють опір кровотоку.", "method": "200×", "tags": [], "w": 1024, "h": 576, "file": "micro1186.jpg", "chapter": "2-epithelia-classification-by-number-of-layers-of-cells"},
{"group": "Травна система", "id": "1078", "name": "Облямівка ентероцитів", "latin": "Duodenum", "animal": "ВРХ", "note": "На апікальному полюсі ентероцитів видно облямівку, утворену мікроворсинками. Окремі мікроворсинки тут не розрізняються.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1078.jpg", "chapter": "2-modifications-to-epithelium"},
{"group": "Травна система", "id": "1199", "name": "Капсула підшлункової залози", "latin": "Capsula pancreatis", "animal": "", "note": "Знайдіть тонку сполучнотканинну капсулу та перегородки, що відходять від неї між часточками.", "method": "", "tags": [], "w": 1024, "h": 645, "file": "micro1199.jpg", "chapter": "pancreas-exocrine-and-endocrine"},
{"group": "Травна система", "id": "1200", "name": "Строма підшлункової залози", "latin": "Stroma pancreatis", "animal": "", "note": "Синій колаген окреслює міжчасточкові перегородки. Знайдіть сполучну тканину навколо проток.", "method": "Трихром за Массоном", "tags": [], "w": 754, "h": 540, "file": "micro1200.jpg", "chapter": "pancreas-exocrine-and-endocrine"},
{"group": "Травна система", "id": "1201", "name": "Часточка підшлункової залози", "latin": "Lobulus pancreatis", "animal": "", "note": "Більшу частину часточки займають екзокринні ацинуси. Серед них шукайте світліші ендокринні острівці.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1201.jpg", "chapter": "pancreas-exocrine-and-endocrine"},
{"group": "Травна система", "id": "1202", "name": "Панкреатичний ацинус", "latin": "Acinus pancreaticus", "animal": "", "note": "Навколо вузького просвіту розташовані секреторні клітини. Апікальні гранули містять попередники ферментів.", "method": "", "tags": [], "w": 1024, "h": 870, "file": "micro1202.jpg", "chapter": "pancreas-exocrine-and-endocrine"},
{"group": "Травна система", "id": "1204", "name": "Панкреатичний острівець", "latin": "Insula pancreatica", "animal": "", "note": "Світліша група ендокринних клітин оточена ацинусами. Гормони надходять до крові через капіляри острівця.", "method": "", "tags": [["50", "47", "Острівець"], ["15", "23", "Екзокринна частина"]], "w": 1024, "h": 733, "file": "micro1204.jpg", "chapter": "pancreas-exocrine-and-endocrine"},
{"group": "Травна система", "id": "1205", "name": "Гормони острівців", "latin": "Insulae pancreaticae", "animal": "", "note": "Коричнева мітка виявляє клітини, які виробляють глюкагон ліворуч та інсулін праворуч.", "method": "Імуногістохімія, DAB", "tags": [], "w": 1024, "h": 817, "file": "micro1205.jpg", "chapter": "pancreas-exocrine-and-endocrine"},
{"group": "Сечова система", "id": "1328", "name": "Юкстагломерулярний апарат", "latin": "Apparatus juxtaglomerularis", "animal": "", "note": "Біля судинного полюса ниркового тільця знайдіть щільну пляму канальця. Її клітини реагують на зміни концентрації солей.", "method": "", "tags": [["46", "44", "Судинний клубочок"]], "w": 1024, "h": 733, "file": "micro1328.jpg", "chapter": "11-the-juxtaglomerular-apparatus"},
{"group": "Сечова система", "id": "1326", "name": "Перехідний епітелій", "latin": "Urothelium", "animal": "", "note": "Порівняйте верхній та нижній зрізи. Під час розтягнення поверхневі клітини сплощуються, а епітелій стає тоншим.", "method": "", "tags": [], "w": 877, "h": 1024, "file": "micro1326.jpg", "chapter": "11-urine-elimination"},
{"group": "Наднирники", "id": "1224", "name": "Наднирник у розрізі", "latin": "Glandula adrenalis", "animal": "Кінь", "note": "Під капсулою розташована кора, яка оточує мозкову речовину. Визначте межу за зміною забарвлення.", "method": "", "tags": [], "w": 728, "h": 1024, "file": "micro1224.jpg", "chapter": "adrenal-gland"},
{"group": "Наднирники", "id": "1227", "name": "Зони кори наднирника", "latin": "Cortex glandulae adrenalis", "animal": "Кінь", "note": "Від капсули до центру простежте клубочкову, пучкову та сітчасту зони. Порівняйте напрямок клітинних тяжів.", "method": "", "tags": [], "w": 945, "h": 1024, "file": "micro1227.jpg", "chapter": "adrenal-gland"},
{"group": "Наднирники", "id": "1228", "name": "Клубочкова зона", "latin": "Zona glomerulosa", "animal": "Кінь", "note": "Відразу під капсулою клітини утворюють групи й дугоподібні тяжі. Тут синтезуються мінералокортикоїди.", "method": "", "tags": [], "w": 1024, "h": 598, "file": "micro1228.jpg", "chapter": "adrenal-gland"},
{"group": "Наднирники", "id": "1229", "name": "Пучкова зона коня", "latin": "Zona fasciculata", "animal": "Кінь", "note": "Знайдіть прямі тяжі світлих клітин. Між ними проходять синусоїдні капіляри.", "method": "", "tags": [], "w": 1024, "h": 598, "file": "micro1229.jpg", "chapter": "adrenal-gland"},
{"group": "Наднирники", "id": "1234", "name": "Пучкова зона собаки", "latin": "Zona fasciculata", "animal": "Собака", "note": "Дрібні світлі вакуолі надають цитоплазмі губчастого вигляду. Порівняйте з пучковою зоною коня.", "method": "", "tags": [], "w": 723, "h": 746, "file": "micro1234.jpg", "chapter": "adrenal-gland"},
{"group": "Наднирники", "id": "1230", "name": "Сітчаста зона", "latin": "Zona reticularis", "animal": "Кінь", "note": "Тяжі клітин утворюють сітку поблизу мозкової речовини. Цитоплазма містить менше вакуоль, ніж у пучковій зоні.", "method": "", "tags": [], "w": 1024, "h": 598, "file": "micro1230.jpg", "chapter": "adrenal-gland"},
{"group": "Наднирники", "id": "1232", "name": "Мозкова речовина наднирника", "latin": "Medulla glandulae adrenalis", "animal": "Кінь", "note": "Праворуч від сітчастої зони знайдіть хромафінні клітини із зернистою цитоплазмою. Вони виробляють катехоламіни.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1232.jpg", "chapter": "adrenal-gland"},
{"group": "Гіпофіз", "id": "1171", "name": "Гіпофіз і головний мозок", "latin": "Hypophysis", "animal": "Миша", "note": "На сагітальному зрізі знайдіть гіпофіз вентрально від гіпоталамуса. Визначте його положення відносно основи мозку.", "method": "", "tags": [], "w": 1024, "h": 729, "file": "micro1171.jpg", "chapter": "pituitary-gland"},
{"group": "Гіпофіз", "id": "1173", "name": "Частини гіпофіза", "latin": "Hypophysis", "animal": "Щур", "note": "Порівняйте велику дистальну, вузьку проміжну та світлішу нервову частини.", "method": "", "tags": [], "w": 1024, "h": 570, "file": "micro1173.jpg", "chapter": "pituitary-gland"},
{"group": "Гіпофіз", "id": "1175", "name": "Дистальна частина гіпофіза", "latin": "Pars distalis", "animal": "Щур", "note": "Порівняйте ацидофільні, базофільні та слабко забарвлені хромофобні клітини аденогіпофіза.", "method": "", "tags": [], "w": 1024, "h": 806, "file": "micro1175.jpg", "chapter": "pituitary-gland"},
{"group": "Гіпофіз", "id": "1176", "name": "Проміжна частина гіпофіза", "latin": "Pars intermedia", "animal": "Щур", "note": "Знайдіть смужку тканини (I) між дистальною (D) та нервовою (N) частинами.", "method": "", "tags": [], "w": 1024, "h": 606, "file": "micro1176.jpg", "chapter": "pituitary-gland"},
{"group": "Гіпофіз", "id": "1177", "name": "Нервова частина гіпофіза", "latin": "Pars nervosa", "animal": "Щур", "note": "На тлі волокон безмієлінових аксонів розсіяні ядра пітуїцитів. Порівняйте щільність ядер з аденогіпофізом.", "method": "", "tags": [], "w": 1024, "h": 653, "file": "micro1177.jpg", "chapter": "pituitary-gland"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1368", "name": "Фолікули щитоподібної залози", "latin": "Glandula thyroidea", "animal": "", "note": "Знайдіть замкнені фолікули різного діаметра. Усередині міститься колоїд, по краю проходить шар тироцитів.", "method": "", "tags": [["42", "50", "Колоїд"], ["76", "76", "Фолікул"]], "w": 1024, "h": 735, "file": "micro1368.jpg", "chapter": "thyroid-gland"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1370", "name": "Тироцити", "latin": "Thyrocyti", "animal": "", "note": "Простежте один ряд клітин навколо колоїду. Форма тироцитів залежить від функціонального стану залози.", "method": "", "tags": [], "w": 1024, "h": 840, "file": "micro1370.jpg", "chapter": "thyroid-gland"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1372", "name": "Гормони щитоподібної залози", "latin": "Glandula thyroidea", "animal": "", "note": "Коричневе забарвлення вказує на імунореактивність колоїду та фолікулярних клітин до тиреоїдних гормонів.", "method": "Імуногістохімія", "tags": [], "w": 1024, "h": 733, "file": "micro1372.jpg", "chapter": "thyroid-gland"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1374", "name": "Парафолікулярні клітини", "latin": "Cellulae parafolliculares", "animal": "", "note": "Порівняйте групи світлих С-клітин із фолікулярними клітинами. С-клітини секретують кальцитонін.", "method": "", "tags": [], "w": 1024, "h": 733, "file": "micro1374.jpg", "chapter": "thyroid-gland"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1375", "name": "Кальцитонін", "latin": "Calcitoninum", "animal": "", "note": "Коричнева реакція допомагає відшукати С-клітини. Порівняйте розподіл мітки із препаратом тиреоїдних гормонів.", "method": "Імуногістохімія", "tags": [], "w": 1024, "h": 733, "file": "micro1375.jpg", "chapter": "thyroid-gland"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1307", "name": "Прищитоподібна залоза", "latin": "Glandula parathyroidea", "animal": "", "note": "Знайдіть компактну ділянку поряд зі щитоподібною залозою. Її тканина не утворює типових фолікулів із колоїдом.", "method": "", "tags": [], "w": 1024, "h": 904, "file": "micro1307.jpg", "chapter": "parathyroid-glands"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1308", "name": "Межа двох залоз", "latin": "Glandula parathyroidea", "animal": "", "note": "Порівняйте щільні тяжі клітин прищитоподібної залози (PT) з фолікулами прилеглої щитоподібної залози.", "method": "", "tags": [], "w": 1024, "h": 860, "file": "micro1308.jpg", "chapter": "parathyroid-glands"},
{"group": "Щитоподібна та прищитоподібні залози", "id": "1309", "name": "Головні клітини", "latin": "Cellulae principales", "animal": "", "note": "Головні клітини прищитоподібної залози утворюють щільні тяжі біля капілярів і виробляють паратгормон.", "method": "", "tags": [], "w": 1024, "h": 865, "file": "micro1309.jpg", "chapter": "parathyroid-glands"}]
const lab=document.createElement('dialog')
lab.id='microscope'
lab.setAttribute('aria-label','Гістологія')
lab.innerHTML=`<header><strong>Гістологія</strong><button aria-label="Закрити">×</button></header>
<div class="hlBody"><select aria-label="Розділ гістології"></select>
<select aria-label="Гістопрепарат"></select>
<div class="hlInfo"></div>
<div class="hlStage"><div><img alt="" draggable="false"></div></div>
<div class="hlTools"><button aria-label="Зменшити">−</button><button title="Скинути масштаб">100%</button><button aria-label="Збільшити">+</button><button>Позначки</button></div>
<div class="hlKey"></div><p></p>
<div class="hlNav"><button>‹ Назад</button><span></span><button>Далі ›</button></div>
<small>Кнопки − та + змінюють масштаб фото. Натисніть відсоток, щоб повернути початковий вигляд. Збільшений знімок можна пересувати пальцем.</small>
<footer>© 2017 Ryan Jennings &amp; Christopher Premanandan · <a target="_blank" rel="noopener">Veterinary Histology</a> · The Ohio State University · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a><br>Фото без змін. Українські пояснення й інтерактивні позначки додано музеєм.</footer></div>`
document.body.append(lab)
const q=s=>lab.querySelector(s), [group,pick]=lab.querySelectorAll('select')
const [close,minus,reset,plus,marks,prev,next]=lab.querySelectorAll('button')
const stage=q('.hlStage'),plane=stage.firstChild,img=q('img')
let index=0,scale=1,x=0,y=0
const clamp=(a,b)=>Math.max(-b,Math.min(b,a))
function layout(){
 const ratio=Math.min(stage.clientWidth/slides[index].w,stage.clientHeight/slides[index].h)
 const width=slides[index].w*ratio*scale,height=slides[index].h*ratio*scale
 x=clamp(x,Math.max(0,(width-stage.clientWidth)/2))
 y=clamp(y,Math.max(0,(height-stage.clientHeight)/2))
 Object.assign(plane.style,{width:width+'px',height:height+'px',transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px)'})
 reset.textContent=Math.round(scale*100)+'%'
 minus.disabled=scale<=1;plus.disabled=scale>=5
}
new ResizeObserver(layout).observe(stage)
function zoom(z,cx=0,cy=0){
 const n=Math.min(5,Math.max(1,z))
 x=cx+(x-cx)*n/scale;y=cy+(y-cy)*n/scale;scale=n;layout()
}
minus.onclick=()=>zoom(scale/1.5)
plus.onclick=()=>zoom(scale*1.5)
reset.onclick=()=>zoom(1)
const points=new Map()
function gesture(){
 const [a,b=a]=[...points.values()],r=stage.getBoundingClientRect()
 return [(a.clientX+b.clientX-r.left-r.right)/2,(a.clientY+b.clientY-r.top-r.bottom)/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)]
}
stage.onpointerdown=e=>{
 if(e.target.closest('button')||points.size>=2)return
 stage.setPointerCapture(e.pointerId);points.set(e.pointerId,e)
}
stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=e=>points.delete(e.pointerId)
stage.onpointermove=e=>{
 if(!points.has(e.pointerId))return
 const [a,b,d]=gesture()
 points.set(e.pointerId,e)
 const [c,f,g]=gesture()
 x+=c-a;y+=f-b;zoom(d?scale*g/d:scale,c,f)
}
function toggleLabels(show){
 marks.setAttribute('aria-pressed',String(show))
 q('.hlKey').hidden=!show
 plane.querySelectorAll('button').forEach(b=>b.hidden=!show)
}
marks.onclick=()=>toggleLabels(marks.getAttribute('aria-pressed')!=='true')
for(const name of new Set(slides.map(s=>s.group)))group.add(new Option(name,name))
function display(i){
 index=i
 const s=slides[i]
 group.value=s.group
 pick.replaceChildren()
 slides.forEach((v,k)=>{if(v.group===s.group)pick.add(new Option(v.name,k))})
 pick.value=i
 q('.hlInfo').textContent=[s.latin,s.animal||'Вид не вказано',s.method].filter(Boolean).join(' · ')
 img.alt=s.name;img.src=s.file
 plane.replaceChildren(img)
 const key=q('.hlKey')
 key.replaceChildren()
 marks.hidden=!s.tags.length
 s.tags.forEach(([a,b,label],j)=>{
  const pin=document.createElement('button'),text=document.createElement('button')
  pin.textContent=j+1;pin.setAttribute('aria-label',label)
  pin.style.left=a+'%';pin.style.top=b+'%'
  text.textContent=(j+1)+' · '+label
  pin.onclick=text.onclick=()=>{
   scale=2.5;layout();x=(.5-a/100)*plane.offsetWidth;y=(.5-b/100)*plane.offsetHeight;layout()
  }
  plane.append(pin);key.append(text)
 })
 toggleLabels(false)
 q('p').textContent=s.note
 q('.hlNav span').textContent=(i+1)+' / '+slides.length
 q('footer a').href='https://ohiostate.pressbooks.pub/vethisto/chapter/'+s.chapter+'/#attachment_'+s.id
 zoom(1)
}
function shift(i){
 display((i+slides.length)%slides.length)
 history.replaceState(null,'','#hist-'+slides[index].id)
 lab.scrollTop=0
}
group.onchange=()=>shift(slides.findIndex(s=>s.group===group.value))
pick.onchange=()=>shift(Number(pick.value))
prev.onclick=()=>shift(index-1);next.onclick=()=>shift(index+1)
close.onclick=()=>lab.close()
lab.onclose=()=>{if(!lab.open&&location.hash.startsWith('#hist-'))history.replaceState(null,'','#home')}
window.addEventListener('popstate',()=>{if(lab.open&&!location.hash.startsWith('#hist-'))lab.close()})
slides.forEach((s,i)=>add('hist-'+s.id,s.name,'Гістологія',['гістологія гістопрепарат',s.group,s.latin,s.animal,s.note].join(' '),()=>{
 lab.showModal();display(i);lab.scrollTop=0
}))
$('#hist-home').onclick=()=>openItem(db.find(o=>o.id==='hist-'+slides[index].id))
const nav=document.createElement('button')
nav.textContent='Гістологія';nav.onclick=()=>$('#hist-home').click();$('#links').append(nav)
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
