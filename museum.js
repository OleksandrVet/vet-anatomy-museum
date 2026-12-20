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
const slides=[
{"id": "t2_1", "group": "Епітеліальна тканина", "name": "Одношаровий плоский епітелій", "latin": "Mesothelium", "animal": "Собака", "note": "Простежте зовнішню поверхню рога матки. Ядра мезотеліоцитів трохи виступають над тонким шаром цитоплазми. Гладка серозна поверхня зменшує тертя між органами.", "method": "", "tags": [["57", "48", "Мезотелій"]], "w": 1280, "h": 720, "file": "microT2_1.jpg", "chapter": "2-epithelia-classification-by-number-of-layers-of-cells", "lesson": "2"},
{"id": "t2_6", "group": "Епітеліальна тканина", "name": "Одношаровий кубічний епітелій", "latin": "Epithelium simplex cuboideum", "animal": "", "note": "Знайдіть просвіт апокринової залози шкіри. Його оточує один ряд клітин, висота яких приблизно дорівнює ширині.", "method": "", "tags": [], "w": 1280, "h": 720, "file": "microT2_6.jpg", "chapter": "2-epithelia-classification-by-number-of-layers-of-cells", "lesson": "2"},
{"id": "t2_4", "group": "Епітеліальна тканина", "name": "Одношаровий призматичний епітелій", "latin": "Epithelium simplex columnare", "animal": "", "note": "На поверхні кишкової ворсинки знайдіть вузькі високі клітини. Рамкою окреслено одну з них. Визначте, який її полюс звернений до просвіту кишки.", "method": "", "tags": [], "w": 1448, "h": 1126, "file": "microT2_4.jpg", "chapter": "2-epithelia-classification-by-number-of-layers-of-cells", "lesson": "2"},
{"id": "t2_9", "group": "Епітеліальна тканина", "name": "Багаторядний війчастий епітелій", "latin": "Epithelium pseudostratificatum ciliatum", "animal": "", "note": "У трахеї ядра клітин лежать на різній висоті. Усі клітини контактують із базальною мембраною, але лише частина сягає просвіту.", "method": "", "tags": [], "w": 1280, "h": 720, "file": "microT2_9.jpg", "chapter": "2-epithelia-classification-by-number-of-layers-of-cells", "lesson": "2"},
{"id": "t3_1", "group": "Епітеліальна тканина", "name": "Багатошаровий плоский незроговілий епітелій", "latin": "Epithelium stratificatum squamosum noncornificatum", "animal": "Собака", "note": "На зрізі слизової оболонки рота простежте, як клітини сплощуються від основи до поверхні. У поверхневому шарі зберігаються ядра.", "method": "", "tags": [["43", "46", "Епітелій"], ["32", "76", "Сполучна тканина"]], "w": 1280, "h": 720, "file": "microT3_1.jpg", "chapter": "2-epithelia-classification-by-shape-of-the-cells-at-the-free-surface", "lesson": "3"},
{"id": "t3_2", "group": "Епітеліальна тканина", "name": "Багатошаровий плоский зроговілий епітелій", "latin": "Epithelium stratificatum squamosum cornificatum", "animal": "Собака", "note": "На поверхні шкіри знайдіть роговий шар без ядер. Порівняйте його з поверхнею слизової оболонки рота собаки.", "method": "", "tags": [], "w": 1280, "h": 720, "file": "microT3_2.jpg", "chapter": "2-epithelia-classification-by-shape-of-the-cells-at-the-free-surface", "lesson": "3"},
{"id": "t47_0", "group": "Епітеліальна тканина", "name": "Перехідний епітелій сечового міхура", "latin": "Urothelium", "animal": "Коза", "note": "Великі поверхневі клітини виступають у просвіт. Під час наповнення міхура вони сплощуються, зберігаючи бар’єр між сечею та тканинами.", "method": "", "tags": [], "w": 2748, "h": 2376, "file": "microT47_0.jpg", "chapter": "11-urine-elimination", "lesson": "47"},
{"id": "t10_0", "group": "Епітеліальна тканина", "name": "Шари епідермісу", "latin": "Epidermis", "animal": "Кінь", "note": "Від дерми назовні знайдіть базальний, остистий, зернистий і роговий шари. Простежте зміни форми клітин на шляху до поверхні.", "method": "", "tags": [], "w": 1049, "h": 1029, "file": "microT10_0.jpg", "chapter": "7-structure-of-the-epidermis", "lesson": "10"},
{"id": "t10_1", "group": "Епітеліальна тканина", "name": "Тонкий і товстий епідерміс", "latin": "Epidermis", "animal": "Собака", "note": "Порівняйте обидва поля. Праворуч епідерміс товщий переважно завдяки остистому й роговому шарам. Така будова характерна для подушечок лап.", "method": "", "tags": [], "w": 1540, "h": 809, "file": "microT10_1.jpg", "chapter": "7-structure-of-the-epidermis", "lesson": "10"},
{"id": "t11_0", "group": "Епітеліальна тканина", "name": "Меланоцити шкіри", "latin": "Melanocyti", "animal": "Собака", "note": "У базальному шарі знайдіть позначені світлі клітини. Меланоцити передають меланін сусіднім кератиноцитам, тому пігмент видно і в них.", "method": "", "tags": [], "w": 954, "h": 837, "file": "microT11_0.jpg", "chapter": "7-additional-cells-of-the-epidermis", "lesson": "11"},
{"id": "t22_0", "group": "Епітеліальна тканина", "name": "Епітелій стравоходу", "latin": "Oesophagus", "animal": "Кінь", "note": "Від просвіту простежте багатошаровий плоский епітелій і межу з власною пластинкою слизової оболонки. Багатошаровість забезпечує захист від механічного впливу корму.", "method": "", "tags": [], "w": 734, "h": 864, "file": "microT22_0.jpg", "chapter": "8-esophagus", "lesson": "22"},
{"id": "t39_0", "group": "Кісткова тканина", "name": "Остеони пластинчастої кістки", "latin": "Osteona", "animal": "", "note": "Знайдіть світлий центральний канал і простежте концентричні кісткові пластинки навколо нього. Разом вони утворюють остеон. Між сусідніми остеонами лежать вставні пластинки.", "method": "", "tags": [["74", "47", "Центральний канал"], ["38", "23", "Сусідній остеон"]], "w": 1252, "h": 937, "file": "microT39_0.jpg", "chapter": "5-bone-function", "lesson": "39"},
{"id": "t38_1", "group": "Кісткова тканина", "name": "Грубоволокниста кістка", "latin": "Textus osseus nonlamellaris", "animal": "", "note": "Знайдіть рожеві перекладки новоутвореної кістки. Колагенові волокна в ній розташовані невпорядковано. Така тканина швидко утворюється під час загоєння перелому.", "method": "", "tags": [], "w": 917, "h": 935, "file": "microT38_1.jpg", "chapter": "5-bone-microanatomy", "lesson": "38"},
{"id": "t38_2", "group": "Кісткова тканина", "name": "Грубоволокниста кістка зблизька", "latin": "Textus osseus nonlamellaris", "animal": "", "note": "Порівняйте розміщення лакун із пластинчастою кісткою. Тут вони розсіяні нерівномірно, без концентричних рядів навколо каналу.", "method": "", "tags": [], "w": 1248, "h": 933, "file": "microT38_2.jpg", "chapter": "5-bone-microanatomy", "lesson": "38"},
{"id": "t38_3", "group": "Кісткова тканина", "name": "Остеоцити в лакунах", "latin": "Osteocyti", "animal": "", "note": "Знайдіть темні видовжені ядра всередині кісткового матриксу. Остеоцити лежать у лакунах, а їхні відростки проходять у тонких канальцях.", "method": "", "tags": [], "w": 1314, "h": 716, "file": "microT38_3.jpg", "chapter": "5-bone-microanatomy", "lesson": "38"},
{"id": "t38_4", "group": "Кісткова тканина", "name": "Остеобласти на поверхні кістки", "latin": "Osteoblasti", "animal": "", "note": "Порівняйте ряд клітин на поверхні кістки з поодинокими клітинами в товщі матриксу. Остеобласти синтезують його органічну основу — остеоїд.", "method": "", "tags": [["51", "55", "Остеобласти"], ["77", "74", "Остеоцит"]], "w": 1325, "h": 878, "file": "microT38_4.jpg", "chapter": "5-bone-microanatomy", "lesson": "38"},
{"id": "t38_5", "group": "Кісткова тканина", "name": "Багатоядерний остеокласт", "latin": "Osteoclastus", "animal": "", "note": "Знайдіть велику клітину в заглибині на поверхні кістки. Кілька ядер у спільній цитоплазмі допомагають відрізнити остеокласт від сусідніх остеобластів.", "method": "", "tags": [], "w": 978, "h": 966, "file": "microT38_5.jpg", "chapter": "5-bone-microanatomy", "lesson": "38"},
{"id": "t38_6", "group": "Кісткова тканина", "name": "Утворення й резорбція кістки", "latin": "Textus osseus", "animal": "", "note": "Порівняйте великі остеокласти з дрібнішими остеобластами, що вистилають кісткові перекладки. Перші руйнують матрикс, другі формують новий.", "method": "", "tags": [], "w": 1209, "h": 905, "file": "microT38_6.jpg", "chapter": "5-bone-microanatomy", "lesson": "38"},
{"id": "t40_1", "group": "Кісткова тканина", "name": "Ендохондральне окостеніння", "latin": "Ossificatio endochondralis", "animal": "", "note": "Простежте перехід від рядів хондроцитів через зону їх гіпертрофії до кісткових перекладок. Хрящова модель поступово заміщується кісткою.", "method": "", "tags": [], "w": 1159, "h": 1050, "file": "microT40_1.jpg", "chapter": "5-bone-growth", "lesson": "40"},
{"id": "t31_0", "group": "Хрящова тканина та суглоб", "name": "Гіаліновий хрящ", "latin": "Cartilago hyalina", "animal": "", "note": "Знайдіть поодинокі хондроцити та їхні групи в лакунах. Матрикс має однорідний вигляд, окремі тонкі колагенові волокна майже не розрізняються.", "method": "", "tags": [["30", "15", "Група хондроцитів"], ["58", "66", "Хондроцит"]], "w": 1275, "h": 954, "file": "microT31_0.jpg", "chapter": "3-cartilage", "lesson": "31"},
{"id": "t31_1", "group": "Хрящова тканина та суглоб", "name": "Волокнистий хрящ", "latin": "Cartilago fibrosa", "animal": "", "note": "Між товстими пучками колагену знайдіть хондроцити в лакунах. Порівняйте їх розміщення з гіаліновим хрящем. Така тканина витримує стискання та розтягнення.", "method": "", "tags": [], "w": 1262, "h": 945, "file": "microT31_1.jpg", "chapter": "3-cartilage", "lesson": "31"},
{"id": "t42_0", "group": "Хрящова тканина та суглоб", "name": "Суглобовий хрящ", "latin": "Cartilago articularis", "animal": "", "note": "Простежте поверхні, обернені до суглобової порожнини. Визначте, де закінчується хрящ і починається підхрящова кістка.", "method": "", "tags": [], "w": 825, "h": 1174, "file": "microT42_0.jpg", "chapter": "5-tendons-and-joints", "lesson": "42"},
{"id": "t42_1", "group": "Хрящова тканина та суглоб", "name": "Синовіальна оболонка", "latin": "Membrana synovialis", "animal": "", "note": "Знайдіть складки на внутрішньому боці капсули суглоба. Синовіоцити вистилають поверхню сполучної тканини й беруть участь в утворенні синовії.", "method": "", "tags": [], "w": 763, "h": 950, "file": "microT42_1.jpg", "chapter": "5-tendons-and-joints", "lesson": "42"},
{"id": "nw21", "group": "Хрящова тканина та суглоб", "name": "Еластичний хрящ", "latin": "Cartilago elastica", "animal": "Ссавець", "note": "Знайдіть хондроцити в лакунах серед волокнистого матриксу. Порівняйте його з одноріднішим на вигляд матриксом гіалінового хряща.", "method": "40×", "tags": [], "w": 3264, "h": 1840, "file": "microNw21.jpg", "author": "Berkshire Community College Bioscience Image Library", "source": "https://commons.wikimedia.org/wiki/File:Connective_Tissue_Elastic_Cartilage_%2841855667361%29.jpg", "lic": "CC0"},
{"id": "t30_0", "group": "Сполучна тканина", "name": "Пухка волокниста тканина", "latin": "Textus connectivus laxus", "animal": "", "note": "Простежте хвилясті пучки волокон у різних напрямках. Між ними залишається більше місця для клітин і основної речовини, ніж у щільній тканині.", "method": "", "tags": [], "w": 1263, "h": 945, "file": "microT30_0.jpg", "chapter": "3-organization-of-connective-tissue", "lesson": "30"},
{"id": "t30_1", "group": "Сполучна тканина", "name": "Щільна неоформлена тканина", "latin": "Textus connectivus densus irregularis", "animal": "", "note": "Товсті пучки колагену перехрещуються в різних площинах. Така організація дає змогу протидіяти натягу з різних напрямків.", "method": "", "tags": [], "w": 1250, "h": 935, "file": "microT30_1.jpg", "chapter": "3-organization-of-connective-tissue", "lesson": "30"},
{"id": "t30_2", "group": "Сполучна тканина", "name": "Щільна оформлена тканина", "latin": "Textus connectivus densus regularis", "animal": "", "note": "Знайдіть паралельні пучки колагену та видовжені ядра між ними. Подібна будова характерна для сухожилка, навантаженого вздовж його осі.", "method": "", "tags": [], "w": 1214, "h": 908, "file": "microT30_2.jpg", "chapter": "3-organization-of-connective-tissue", "lesson": "30"},
{"id": "t30_3", "group": "Сполучна тканина", "name": "Ембріональна сполучна тканина", "latin": "Textus connectivus embryonalis", "animal": "", "note": "Зверніть увагу на проміжки між клітинами й тонкі волокна. Порівняйте частку волокон із щільною сполучною тканиною.", "method": "", "tags": [], "w": 718, "h": 506, "file": "microT30_3.jpg", "chapter": "3-organization-of-connective-tissue", "lesson": "30"},
{"id": "t28_0", "group": "Сполучна тканина", "name": "Фібробласти між пучками колагену", "latin": "Fibroblasti", "animal": "", "note": "Знайдіть видовжені ядра вздовж пучків волокон. Фібробласти синтезують колаген та інші компоненти позаклітинного матриксу.", "method": "", "tags": [], "w": 1179, "h": 882, "file": "microT28_0.jpg", "chapter": "3-the-cellular-component", "lesson": "28"},
{"id": "t28_1", "group": "Сполучна тканина", "name": "Лімфоцити в сполучній тканині", "latin": "Lymphocyti", "animal": "", "note": "Знайдіть дрібні округлі клітини з темним ядром і вузькою облямівкою цитоплазми. Порівняйте їх із видовженими ядрами фібробластів.", "method": "", "tags": [], "w": 1089, "h": 863, "file": "microT28_1.jpg", "chapter": "3-the-cellular-component", "lesson": "28"},
{"id": "t28_2", "group": "Сполучна тканина", "name": "Тканинні макрофаги", "latin": "Macrophagocyti", "animal": "", "note": "Порівняйте позначені клітини з лімфоцитами. У макрофагів більше цитоплазми, у якій можуть міститися поглинуті частинки.", "method": "", "tags": [], "w": 1235, "h": 924, "file": "microT28_2.jpg", "chapter": "3-the-cellular-component", "lesson": "28"},
{"id": "t28_3", "group": "Сполучна тканина", "name": "Нейтрофіли біля судини", "latin": "Granulocyti neutrophilici", "animal": "", "note": "Знайдіть сегментовані ядра нейтрофілів. Визначте за контуром судини, які клітини розташовані в її просвіті.", "method": "", "tags": [], "w": 1222, "h": 880, "file": "microT28_3.jpg", "chapter": "3-the-cellular-component", "lesson": "28"},
{"id": "t16_1", "group": "Сполучна тканина", "name": "Підшкірна жирова тканина", "latin": "Tela subcutanea", "animal": "Собака", "note": "Розгляньте щільно прилеглі адипоцити. Великі світлі простори відповідають ділянкам, де до обробки препарату містився жир.", "method": "", "tags": [], "w": 776, "h": 1037, "file": "microT16_1.jpg", "chapter": "7-hypodermis-subcutis-subcutaneous-tissue", "lesson": "16"},
{"id": "t33_0", "group": "М’язова тканина", "name": "Скелетні м’язи вздовж волокон", "latin": "Textus muscularis striatus skeletalis", "animal": "", "note": "Простежте довгі паралельні волокна. Збільште зображення, щоб знайти поперечну посмугованість і ядра біля периферії волокон.", "method": "", "tags": [], "w": 1142, "h": 854, "file": "microT33_0.jpg", "chapter": "4-skeletal-muscle", "lesson": "33"},
{"id": "t33_1", "group": "М’язова тканина", "name": "Скелетні м’язи на поперечному зрізі", "latin": "Textus muscularis striatus skeletalis", "animal": "", "note": "Знайдіть багатокутні профілі волокон. Тонкі прошарки ендомізію розмежовують сусідні волокна. На поперечному зрізі посмугованості не видно.", "method": "", "tags": [["49", "49", "М’язове волокно"], ["60", "36", "Ендомізій"]], "w": 1206, "h": 902, "file": "microT33_1.jpg", "chapter": "4-skeletal-muscle", "lesson": "33"},
{"id": "t34_0", "group": "М’язова тканина", "name": "Гладенькі м’язи на поздовжньому зрізі", "latin": "Textus muscularis levis", "animal": "", "note": "Знайдіть паралельні пучки веретеноподібних клітин. Видовжені ядра розташовані в центрі, поперечної посмугованості немає.", "method": "", "tags": [], "w": 1260, "h": 943, "file": "microT34_0.jpg", "chapter": "4-smooth-muscle", "lesson": "34"},
{"id": "t34_1", "group": "М’язова тканина", "name": "Гладенькі міоцити", "latin": "Myocyti leves", "animal": "", "note": "Порівняйте форму ядер у сусідніх клітинах. Контури окремих міоцитів важко розрізнити, тому напрямок пучка визначайте за довгими осями ядер.", "method": "", "tags": [], "w": 1256, "h": 940, "file": "microT34_1.jpg", "chapter": "4-smooth-muscle", "lesson": "34"},
{"id": "t35_0", "group": "М’язова тканина", "name": "Серцева м’язова тканина", "latin": "Textus muscularis striatus cardiacus", "animal": "", "note": "Знайдіть розгалуження кардіоміоцитів і центральні ядра. Порівняйте їх із периферійними ядрами скелетного м’язового волокна.", "method": "", "tags": [], "w": 1344, "h": 1006, "file": "microT35_0.jpg", "chapter": "4-cardiac-muscle", "lesson": "35"},
{"id": "t35_1", "group": "М’язова тканина", "name": "Вставні диски міокарда", "latin": "Disci intercalares", "animal": "", "note": "Простежте темні поперечні лінії на межі кардіоміоцитів. Вставні диски забезпечують механічний та електричний зв’язок між клітинами.", "method": "", "tags": [], "w": 1309, "h": 979, "file": "microT35_1.jpg", "chapter": "4-cardiac-muscle", "lesson": "35"},
{"id": "t68_1", "group": "Нервова тканина", "name": "Шари сітківки", "latin": "Retina", "animal": "", "note": "Простежте чергування темніших ядерних і світліших сітчастих шарів. Біля пігментного епітелію лежать фоторецептори, а ближче до склистого тіла — гангліозні клітини.", "method": "", "tags": [], "w": 862, "h": 523, "file": "microT68_1.png", "chapter": "14-nervous-tunic", "lesson": "68"},
{"id": "nw38", "group": "Нервова тканина", "name": "Клітини Пуркіньє мозочка", "latin": "Cerebellum", "animal": "Собака", "note": "Знайдіть ряд великих грушоподібних нейронів між світлішим молекулярним і щільним зернистим шарами. Простежте напрямок дендритів.", "method": "", "tags": [], "w": 1350, "h": 2400, "file": "microNw38.webp", "author": "Lennart Rikk", "source": "https://commons.wikimedia.org/wiki/File:Neurons_%28Purkinje_cells%29.jpg", "lic": "CC0"},
{"id": "nw178", "group": "Нервова тканина", "name": "Зернистий шар мозочка", "latin": "Stratum granulosum cerebelli", "animal": "Ссавець", "note": "Порівняйте щільність дрібних ядер зернистого шару з рідшим розташуванням клітин у молекулярному шарі.", "method": "Світле поле", "tags": [], "w": 960, "h": 614, "file": "microNw178.jpg", "author": "Doc. RNDr. Josef Reischig, CSc.", "source": "https://commons.wikimedia.org/wiki/File:Cerebellum_(254_24)_Mammal.jpg", "lic": "3.0"},
{"id": "nw25", "group": "Нервова тканина", "name": "Спинномозковий вузол ембріона", "latin": "Ganglion spinale", "animal": "Курячий ембріон", "note": "Навколо вузла, що культивувався поза організмом, видно радіальні нервові відростки. Мітка виявляє нейрофіламенти.", "method": "Імунофлуоресценція", "tags": [], "w": 1600, "h": 1200, "file": "microNw25.jpg", "author": "Dp", "source": "https://commons.wikimedia.org/wiki/File:DRG_Chicken_e7.jpg", "lic": "2.5"},
{"id": "nw165", "group": "Нервова тканина", "name": "Спинний мозок кроля", "latin": "Medulla spinalis", "animal": "Кріль", "note": "Від периферії простежте перехід від білої речовини до сірої. Порівняйте щільність клітинних тіл в обох ділянках.", "method": "40×", "tags": [], "w": 960, "h": 720, "file": "microNw165.jpg", "author": "John Alan Elson", "source": "https://commons.wikimedia.org/wiki/File:Rabbitspinalcord40x.jpg", "lic": "4.0"},
{"id": "nw68", "group": "Нервова тканина", "name": "Борозна спинного мозку", "latin": "Medulla spinalis", "animal": "Кріль", "note": "Знайдіть заглиблення на поверхні спинного мозку. Простежте його межу й відрізніть прилеглу нервову тканину від оболонок.", "method": "", "tags": [], "w": 1024, "h": 768, "file": "microNw68.jpg", "author": "John Alan Elson", "source": "https://commons.wikimedia.org/wiki/File:Rabbitspinalcord100x1.jpg", "lic": "4.0"},
{"id": "nw163", "group": "Нервова тканина", "name": "Оболонки спинного мозку", "latin": "Meninges spinales", "animal": "Кріль", "note": "Простежте поверхню нервової тканини на межі з оболонками. Порівняйте волокнисті структури та поперечні профілі нервових волокон.", "method": "", "tags": [], "w": 960, "h": 720, "file": "microNw163.jpg", "author": "John Alan Elson", "source": "https://commons.wikimedia.org/wiki/File:Rabbitspinalcord100x7.jpg", "lic": "3.0"},
{"id": "nw164", "group": "Нервова тканина", "name": "Судина спинного мозку", "latin": "Vas sanguineum", "animal": "Кріль", "note": "Знайдіть профіль судини в нервовій тканині. Простежте її стінку й порівняйте діаметр із сусідніми структурами.", "method": "", "tags": [], "w": 1024, "h": 768, "file": "microNw164.jpg", "author": "John Alan Elson", "source": "https://commons.wikimedia.org/wiki/File:Rabbitspinalcord400x1.jpg", "lic": "3.0"},
{"id": "t26_0", "group": "Спеціалізації епітелію", "name": "Ворсинки порожньої кишки", "latin": "Villi intestinales", "animal": "Свиня", "note": "Простежте виступи слизової оболонки в просвіт кишки. Кожну ворсинку вкриває епітелій, а всередині міститься сполучнотканинна основа.", "method": "", "tags": [], "w": 936, "h": 1125, "file": "microT26_0.jpg", "chapter": "8-small-intestine", "lesson": "26"},
{"id": "t26_1", "group": "Спеціалізації епітелію", "name": "Ентероцити й келихоподібні клітини", "latin": "Enterocyti et cellulae caliciformes", "animal": "Собака", "note": "На поверхні ворсинки знайдіть облямівку ентероцитів. Між ними розташовані світлі келихоподібні клітини, які виділяють слиз.", "method": "", "tags": [], "w": 1538, "h": 1057, "file": "microT26_1.jpg", "chapter": "8-small-intestine", "lesson": "26"},
{"id": "t26_2", "group": "Спеціалізації епітелію", "name": "Крипти ободової кишки", "latin": "Glandulae intestinales", "animal": "Свиня", "note": "Простежте трубчасті заглиблення епітелію від поверхні до основи слизової оболонки. На відміну від тонкої кишки, тут немає ворсинок.", "method": "", "tags": [], "w": 1059, "h": 843, "file": "microT26_2.jpg", "chapter": "8-small-intestine", "lesson": "26"},
{"id": "t26_3", "group": "Спеціалізації епітелію", "name": "Дуоденальні залози", "latin": "Glandulae duodenales", "animal": "Свиня", "note": "Знайдіть світлі групи залоз під слизовою оболонкою дванадцятипалої кишки. Їхній лужний секрет допомагає нейтралізувати кислий шлунковий вміст.", "method": "", "tags": [], "w": 900, "h": 966, "file": "microT26_3.jpg", "chapter": "8-small-intestine", "lesson": "26"},
{"id": "t26_4", "group": "Спеціалізації епітелію", "name": "Клітини Панета", "latin": "Cellulae exocrinae cum granulis acidophilis", "animal": "Кінь", "note": "На дні кишкової крипти знайдіть клітини з яскравими еозинофільними гранулами. У гранулах містяться речовини антимікробної дії.", "method": "", "tags": [], "w": 1000, "h": 1318, "file": "microT26_4.jpg", "chapter": "8-small-intestine", "lesson": "26"},
{"id": "t26_5", "group": "Спеціалізації епітелію", "name": "Лімфоїдні вузлики клубової кишки", "latin": "Noduli lymphoidei aggregati", "animal": "Свиня", "note": "Знайдіть щільні скупчення лімфоцитів під епітелієм. Групи таких вузликів утворюють пейєрові бляшки.", "method": "", "tags": [], "w": 1027, "h": 830, "file": "microT26_5.jpg", "chapter": "8-small-intestine", "lesson": "26"},
{"id": "t43_0", "group": "Спеціалізації епітелію", "name": "Епітелій ниркових канальців", "latin": "Tubuli renales", "animal": "Собака", "note": "Порівняйте профілі канальців. У проксимальних канальцях щіткова облямівка робить контур просвіту менш чітким, ніж у дистальних.", "method": "Гематоксилін та еозин", "tags": [], "w": 1522, "h": 1084, "file": "microT43_0.jpg", "chapter": "11-proximal-tubules", "lesson": "43"},
{"id": "t43_1", "group": "Спеціалізації епітелію", "name": "Щіткова облямівка канальців", "latin": "Tubuli proximales", "animal": "Собака", "note": "На препараті з ШИК-реакцією знайдіть яскраву смужку вздовж просвіту проксимального канальця. Порівняйте її із зовнішнім контуром базальної мембрани.", "method": "ШИК-реакція", "tags": [], "w": 1504, "h": 1094, "file": "microT43_1.jpg", "chapter": "11-proximal-tubules", "lesson": "43"},
{"id": "t60_0", "group": "Тканини серця", "name": "Ендокард", "latin": "Endocardium", "animal": "", "note": "Простежте внутрішню поверхню серця. Під одношаровим плоским ендотелієм розташована сполучна тканина, глибше — міокард.", "method": "", "tags": [], "w": 911, "h": 1002, "file": "microT60_0.jpg", "chapter": "6-overview-of-the-heart", "lesson": "60"},
{"id": "t60_3", "group": "Тканини серця", "name": "Стулка клапана серця", "latin": "Valva cordis", "animal": "", "note": "Розгляньте тонку стулку. Її сполучнотканинна основа вкрита ендотелієм з обох боків.", "method": "", "tags": [], "w": 1177, "h": 881, "file": "microT60_3.jpg", "chapter": "6-overview-of-the-heart", "lesson": "60"},
{"id": "t60_4", "group": "Тканини серця", "name": "Основа стулки клапана", "latin": "Valva cordis", "animal": "", "note": "Простежте, як волокниста основа стулки переходить у сполучну тканину біля міокарда. Порівняйте напрямок колагенових пучків і м’язових волокон.", "method": "", "tags": [], "w": 850, "h": 938, "file": "microT60_4.jpg", "chapter": "6-overview-of-the-heart", "lesson": "60"},
{"group": "Дихальна система", "id": "1267", "name": "Бронхіола коня", "latin": "Bronchiolus", "animal": "Кінь", "note": "Знайдіть округлий просвіт бронхіоли (Br) поруч із судиною (A). У стінці бронхіоли є гладкі м’язи, немає хряща та залоз.", "method": "", "tags": [["39", "37", "Просвіт бронхіоли"], ["72", "61", "Артерія"]], "w": 1024, "h": 733, "file": "micro1267.jpg", "chapter": "10-larynx-trachea-bronchi-and-bronchioles"},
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
{"group": "Щитоподібна та прищитоподібні залози", "id": "1309", "name": "Головні клітини", "latin": "Cellulae principales", "animal": "", "note": "Головні клітини прищитоподібної залози утворюють щільні тяжі біля капілярів і виробляють паратгормон.", "method": "", "tags": [], "w": 1024, "h": 865, "file": "micro1309.jpg", "chapter": "parathyroid-glands"},
{"id": "n20_0", "group": "Ротова порожнина", "name": "Ниткоподібні сосочки язика", "latin": "Papillae filiformes", "animal": "Собака", "note": "Знайдіть загострені виступи на спинці язика. Зроговілий епітелій захищає їх від стирання під час переміщення корму.", "method": "", "tags": [], "w": 861, "h": 859, "file": "microN20_0.webp", "chapter": "8-oral-cavity", "lesson": "20"},
{"id": "n20_1", "group": "Ротова порожнина", "name": "Смакові бруньки язика", "latin": "Caliculi gustatorii", "animal": "Альпака", "note": "Шукайте світлі овальні утворення в товщі епітелію. Верхівки рецепторних клітин звернені до смакової пори.", "method": "", "tags": [], "w": 1238, "h": 1125, "file": "microN20_1.webp", "chapter": "8-oral-cavity", "lesson": "20"},
{"id": "n20_2", "group": "Ротова порожнина", "name": "Привушна слинна залоза", "latin": "Glandula parotis", "animal": "Собака", "note": "У часточках переважають щільно розташовані серозні кінцеві відділи. Відшукайте між ними протоки з чітким просвітом.", "method": "", "tags": [], "w": 1244, "h": 930, "file": "microN20_2.webp", "chapter": "8-oral-cavity", "lesson": "20"},
{"id": "n20_3", "group": "Ротова порожнина", "name": "Нижньощелепна слинна залоза", "latin": "Glandula mandibularis", "animal": "Собака", "note": "Порівняйте світлі слизові й темніші серозні кінцеві відділи. За цією ознакою змішану залозу можна відрізнити від привушної.", "method": "", "tags": [], "w": 1227, "h": 918, "file": "microN20_3.webp", "chapter": "8-oral-cavity", "lesson": "20"},
{"id": "n24_0", "group": "Шлунок різних тварин", "name": "Сосочки рубця", "latin": "Papillae ruminis", "animal": "Корова", "note": "Знайдіть листкоподібні сосочки, вкриті багатошаровим плоским зроговілим епітелієм. Вони збільшують поверхню всмоктування летких жирних кислот.", "method": "", "tags": [], "w": 1274, "h": 941, "file": "microN24_0.webp", "chapter": "8-stomach-ruminants-cattle-goats-sheep-cervids", "lesson": "24"},
{"id": "n24_1", "group": "Шлунок різних тварин", "name": "Сітка та книжка", "latin": "Reticulum et omasum", "animal": "Корова", "note": "Ліворуч видно гребені сітки, праворуч — листки книжки. Порівняйте висоту й форму складок та простежте їхню сполучнотканинну основу.", "method": "", "tags": [], "w": 774, "h": 928, "file": "microN24_1.webp", "chapter": "8-stomach-ruminants-cattle-goats-sheep-cervids", "lesson": "24"},
{"id": "n23_0", "group": "Шлунок різних тварин", "name": "Шлункові ямки", "latin": "Foveolae gastricae", "animal": "Собака", "note": "На поверхні слизової оболонки дна шлунка знайдіть заглиблення одношарового призматичного епітелію. На дні ямок відкриваються залози.", "method": "", "tags": [], "w": 870, "h": 956, "file": "microN23_0.webp", "chapter": "8-stomach", "lesson": "23"},
{"id": "n23_1", "group": "Шлунок різних тварин", "name": "Клітини фундальних залоз", "latin": "Glandulae gastricae propriae", "animal": "Собака", "note": "Рожеві парієтальні клітини секретують соляну кислоту. Порівняйте їх із базофільними головними клітинами, які виробляють пепсиноген.", "method": "", "tags": [], "w": 1297, "h": 970, "file": "microN23_1.webp", "chapter": "8-stomach", "lesson": "23"},
{"id": "n25_0", "group": "Шлунок різних тварин", "name": "Залозистий шлунок птиці", "latin": "Proventriculus", "animal": "Курка", "note": "Знайдіть великі комплекси глибоких залоз. Їхні протоки відводять секрет до просвіту залозистого шлунка.", "method": "", "tags": [], "w": 1511, "h": 1130, "file": "microN25_0.webp", "chapter": "8-stomach-additional-interspecies-variations", "lesson": "25"},
{"id": "n25_1", "group": "Шлунок різних тварин", "name": "М’язовий шлунок птиці", "latin": "Ventriculus muscularis", "animal": "Курка", "note": "Простежте щільний шар коїліну на поверхні слизової оболонки. Він захищає стінку під час механічного подрібнення корму.", "method": "", "tags": [], "w": 1581, "h": 1125, "file": "microN25_1.webp", "chapter": "8-stomach-additional-interspecies-variations", "lesson": "25"},
{"id": "n21_0", "group": "Стінка кишки", "name": "Оболонки ободової кишки", "latin": "Colon", "animal": "Свиня", "note": "Рухайтеся від просвіту назовні. Розрізніть слизову оболонку, підслизову основу, м’язову й зовнішню оболонки.", "method": "", "tags": [], "w": 1301, "h": 988, "file": "microN21_0.webp", "chapter": "8-general-histologic-anatomy-of-the-tubular-digestive-tract", "lesson": "21"},
{"id": "n21_1", "group": "Стінка кишки", "name": "Міжм’язове нервове сплетення", "latin": "Plexus myentericus", "animal": "Свиня", "note": "Знайдіть групу нервових клітин між коловим і поздовжнім шарами м’язової оболонки. Це сплетення бере участь у регуляції перистальтики.", "method": "", "tags": [], "w": 1125, "h": 927, "file": "microN21_1.webp", "chapter": "8-general-histologic-anatomy-of-the-tubular-digestive-tract", "lesson": "21"},
{"id": "n27_0", "group": "Стінка кишки", "name": "Слизова оболонка ободової кишки", "latin": "Tunica mucosa coli", "animal": "Свиня", "note": "Порівняйте прямі кишкові залози з ворсинками тонкої кишки. Світлі келихоподібні клітини виділяють слиз.", "method": "", "tags": [], "w": 1056, "h": 1125, "file": "microN27_0.webp", "chapter": "8-cecum-and-large-intestine", "lesson": "27"},
{"id": "n6_0", "group": "Печінка та жовчний міхур", "name": "Класична печінкова часточка", "latin": "Lobulus hepaticus", "animal": "", "note": "Простежте межі позначеної часточки. Центральна вена лежить усередині, а портальні тракти — на периферії.", "method": "", "tags": [], "w": 1558, "h": 1125, "file": "microN6_0.webp", "chapter": "9-structural-organization-of-the-liver", "lesson": "6"},
{"id": "n7_0", "group": "Печінка та жовчний міхур", "name": "Печінкова тріада", "latin": "Trias hepatica", "animal": "", "note": "Зіставте тонкостінну гілку ворітної вени, дрібну артерію з м’язовою стінкою та жовчну протоку з кубічним епітелієм.", "method": "", "tags": [], "w": 1572, "h": 1125, "file": "microN7_0.webp", "chapter": "9-hepatic-blood-supply", "lesson": "7"},
{"id": "n18_0", "group": "Печінка та жовчний міхур", "name": "Гепатоцити", "latin": "Hepatocyti", "animal": "Кінь", "note": "Знайдіть великі багатокутні клітини з округлими ядрами. Між сусідніми рядами гепатоцитів проходять синусоїди.", "method": "", "tags": [], "w": 2000, "h": 1431, "file": "microN18_0.webp", "chapter": "9-cells-of-the-liver", "lesson": "18"},
{"id": "n18_1", "group": "Печінка та жовчний міхур", "name": "Ліпідні вакуолі гепатоцитів", "latin": "Hepatocyti", "animal": "Собака", "note": "Світлі включення розташовані в цитоплазмі. Відрізніть їх від просвітів синусоїдів між клітинами. Самої наявності вакуоль недостатньо для діагнозу.", "method": "", "tags": [], "w": 2000, "h": 1431, "file": "microN18_1.webp", "chapter": "9-cells-of-the-liver", "lesson": "18"},
{"id": "n18_2", "group": "Печінка та жовчний міхур", "name": "Печінкові пластинки", "latin": "Laminae hepaticae", "animal": "Кінь", "note": "Простежте ряди гепатоцитів уздовж синусоїдів. Через тонку стінку цих судин відбувається обмін речовин між плазмою та клітинами печінки.", "method": "", "tags": [], "w": 1572, "h": 1125, "file": "microN18_2.webp", "chapter": "9-cells-of-the-liver", "lesson": "18"},
{"id": "n18_3", "group": "Печінка та жовчний міхур", "name": "Зірчасті клітини печінки", "latin": "Cellulae stellatae hepaticae", "animal": "Собака", "note": "Стрілки вказують на клітини Іто в перисинусоїдному просторі. У їхніх ліпідних краплях накопичуються ретиноїди.", "method": "", "tags": [], "w": 1498, "h": 1125, "file": "microN18_3.webp", "chapter": "9-cells-of-the-liver", "lesson": "18"},
{"id": "n19_0", "group": "Печінка та жовчний міхур", "name": "Межа жовчного міхура й печінки", "latin": "Vesica fellea et hepar", "animal": "Собака", "note": "Знайдіть перехід від печінкової паренхіми до стінки міхура. Простежте складки, що виступають у його просвіт.", "method": "", "tags": [], "w": 1679, "h": 1125, "file": "microN19_0.webp", "chapter": "9-the-biliary-system", "lesson": "19"},
{"id": "n19_1", "group": "Печінка та жовчний міхур", "name": "Стінка жовчного міхура", "latin": "Vesica fellea", "animal": "Собака", "note": "На складках видно одношаровий призматичний епітелій. Під власною пластинкою знайдіть різноспрямовані пучки гладеньких міоцитів.", "method": "", "tags": [], "w": 1422, "h": 892, "file": "microN19_1.webp", "chapter": "9-the-biliary-system", "lesson": "19"},
{"id": "n12_0", "group": "Шкіра та волосся", "name": "Волосиста шкіра", "latin": "Cutis", "animal": "Кінь", "note": "Визначте межу епідермісу й дерми. Простежте косий хід волосяних фолікулів від поверхні вглиб шкіри.", "method": "", "tags": [], "w": 747, "h": 997, "file": "microN12_0.webp", "chapter": "7-dermal-adnexa-follicles", "lesson": "12"},
{"id": "n12_1", "group": "Шкіра та волосся", "name": "Волосяний фолікул", "latin": "Folliculus pili", "animal": "Кінь", "note": "Знайдіть волосину в центрі фолікула й простежте шари кореневих піхв навколо неї.", "method": "", "tags": [], "w": 673, "h": 881, "file": "microN12_1.webp", "chapter": "7-dermal-adnexa-follicles", "lesson": "12"},
{"id": "n12_2", "group": "Шкіра та волосся", "name": "М’яз-підіймач волосини", "latin": "Musculus arrector pili", "animal": "", "note": "Знайдіть косий пучок гладеньких міоцитів, прикріплений до фолікула. Скорочення м’яза змінює кут нахилу волосини.", "method": "", "tags": [], "w": 636, "h": 980, "file": "microN12_2.webp", "chapter": "7-dermal-adnexa-follicles", "lesson": "12"},
{"id": "n12_3", "group": "Шкіра та волосся", "name": "Дотикова волосина", "latin": "Pilus tactilis", "animal": "Собака", "note": "Порівняйте великий фолікул вібриси зі звичайним волосяним фолікулом. Зверніть увагу на кровоносний синус у його стінці.", "method": "", "tags": [], "w": 1045, "h": 923, "file": "microN12_3.webp", "chapter": "7-dermal-adnexa-follicles", "lesson": "12"},
{"id": "n13_0", "group": "Шкіра та волосся", "name": "Сальна залоза", "latin": "Glandula sebacea", "animal": "Собака", "note": "Від периферії часточки до центру клітини збільшуються й накопичують ліпіди. Секрет утворюється внаслідок розпаду зрілих клітин.", "method": "", "tags": [], "w": 1073, "h": 1044, "file": "microN13_0.webp", "chapter": "7-dermal-adnexa-sebaceous-glands", "lesson": "13"},
{"id": "n13_1", "group": "Шкіра та волосся", "name": "Гепатоїдні залози шкіри", "latin": "Glandulae circumanales", "animal": "Собака", "note": "Знайдіть часточки видозмінених сальних залоз у дермі. Назва походить від подібності великих клітин до гепатоцитів.", "method": "", "tags": [], "w": 1293, "h": 967, "file": "microN13_1.webp", "chapter": "7-dermal-adnexa-sebaceous-glands", "lesson": "13"},
{"id": "n13_2", "group": "Шкіра та волосся", "name": "Клітини гепатоїдної залози", "latin": "Glandula circumanalis", "animal": "Собака", "note": "Порівняйте великі полігональні клітини з дрібнішими резервними клітинами вздовж краю часточок.", "method": "", "tags": [], "w": 1215, "h": 909, "file": "microN13_2.webp", "chapter": "7-dermal-adnexa-sebaceous-glands", "lesson": "13"},
{"id": "n14_0", "group": "Шкіра та волосся", "name": "Апокринні залози", "latin": "Glandulae sudoriferae apocrinae", "animal": "Собака", "note": "Знайдіть зрізи звивистих трубочок із помітним просвітом. Порівняйте їх зі світлими часточками сальних залоз.", "method": "", "tags": [], "w": 1153, "h": 862, "file": "microN14_0.webp", "chapter": "7-dermal-adnexa-epitrichial-apocrine-glands-and-eccrine-glands", "lesson": "14"},
{"id": "n14_1", "group": "Шкіра та волосся", "name": "Залози біля волосяного фолікула", "latin": "Adnexa cutis", "animal": "Собака", "note": "Визначте взаємне розташування фолікула та шкірних залоз. Шукайте трубчасті секреторні відділи апокринних залоз у дермі.", "method": "", "tags": [], "w": 1148, "h": 1125, "file": "microN14_1.webp", "chapter": "7-dermal-adnexa-epitrichial-apocrine-glands-and-eccrine-glands", "lesson": "14"},
{"id": "n14_2", "group": "Шкіра та волосся", "name": "Анальний мішок", "latin": "Sinus paranalis", "animal": "Собака", "note": "Простежте епітеліальну вистилку мішка й знайдіть залози в його стінці. Їхній секрет надходить у порожнину мішка.", "method": "", "tags": [], "w": 1552, "h": 1125, "file": "microN14_2.webp", "chapter": "7-dermal-adnexa-epitrichial-apocrine-glands-and-eccrine-glands", "lesson": "14"},
{"id": "n17_0", "group": "Кіготь і копито", "name": "Кіготь собаки", "latin": "Unguicula", "animal": "Собака", "note": "Зіставте щільний ріг кігтя, живий епітелій і сполучнотканинну основу. Рогова частина формується під час зроговіння епітеліальних клітин.", "method": "", "tags": [], "w": 1330, "h": 901, "file": "microN17_0.webp", "chapter": "7-specialized-anatomic-sites", "lesson": "17"},
{"id": "n17_1", "group": "Кіготь і копито", "name": "Стінка копита лошати", "latin": "Paries ungulae", "animal": "Новонароджене лоша", "note": "Визначте напрямок рогових структур у стінці копита. Порівняйте щільність рогу з прилеглими живими тканинами.", "method": "", "tags": [], "w": 1572, "h": 1125, "file": "microN17_1.webp", "chapter": "7-specialized-anatomic-sites", "lesson": "17"},
{"id": "n17_2", "group": "Кіготь і копито", "name": "З’єднання стінки копита з дермою", "latin": "Corium ungulae", "animal": "Новонароджене лоша", "note": "Знайдіть ділянку взаємного вклинювання епідермальних і дермальних листочків. Така будова збільшує площу прикріплення.", "method": "", "tags": [], "w": 1572, "h": 1125, "file": "microN17_2.webp", "chapter": "7-specialized-anatomic-sites", "lesson": "17"},
{"id": "n17_3", "group": "Кіготь і копито", "name": "Листочки стінки копита", "latin": "Lamellae epidermales", "animal": "Новонароджене лоша", "note": "На боках первинних листочків знайдіть коротші вторинні. Простежте межу епідермісу й дерми вздовж цих відгалужень.", "method": "", "tags": [], "w": 1263, "h": 945, "file": "microN17_3.webp", "chapter": "7-specialized-anatomic-sites", "lesson": "17"},
{"id": "n55_0", "group": "Судини та мікроциркуляція", "name": "Оболонки судини", "latin": "Tunicae vasorum", "animal": "", "note": "Від просвіту простежте внутрішню, середню та зовнішню оболонки. Порівняйте їхню товщину й напрямок волокон.", "method": "", "tags": [], "w": 1268, "h": 814, "file": "microN55_0.webp", "chapter": "6-vascular-tunics", "lesson": "55"},
{"id": "n56_0", "group": "Судини та мікроциркуляція", "name": "Артерія еластичного типу", "latin": "Arteria elastica", "animal": "", "note": "Знайдіть хвилясті еластичні пластинки в середній оболонці. Їхнє розтягнення та пружне повернення згладжують коливання тиску.", "method": "", "tags": [], "w": 1230, "h": 781, "file": "microN56_0.webp", "chapter": "6-arteries-and-arterioles", "lesson": "56"},
{"id": "n56_1", "group": "Судини та мікроциркуляція", "name": "Артерія м’язового типу", "latin": "Arteria muscularis", "animal": "", "note": "У середній оболонці переважають колові шари гладеньких міоцитів. Біля просвіту знайдіть внутрішню еластичну мембрану.", "method": "", "tags": [], "w": 1650, "h": 967, "file": "microN56_1.webp", "chapter": "6-arteries-and-arterioles", "lesson": "56"},
{"id": "n56_2", "group": "Судини та мікроциркуляція", "name": "Артеріоли в тканині", "latin": "Arteriolae", "animal": "", "note": "Відшукайте невеликі судини з одним або кількома шарами гладеньких міоцитів. Порівняйте товщину стінки з діаметром просвіту.", "method": "", "tags": [], "w": 1042, "h": 859, "file": "microN56_2.webp", "chapter": "6-arteries-and-arterioles", "lesson": "56"},
{"id": "n57_0", "group": "Судини та мікроциркуляція", "name": "Неперервні капіляри мозку", "latin": "Vasa capillaria continua", "animal": "", "note": "Знайдіть дрібні судини в нервовій тканині. Суцільність ендотелію та щільні контакти між клітинами оцінюють на ультраструктурному рівні.", "method": "", "tags": [], "w": 1241, "h": 928, "file": "microN57_0.webp", "chapter": "6-capillaries-and-sinusoids", "lesson": "57"},
{"id": "n57_1", "group": "Судини та мікроциркуляція", "name": "Фенестровані капіляри клубочка", "latin": "Vasa capillaria fenestrata", "animal": "", "note": "Усередині ниркового тільця знайдіть капілярні петлі. Фенестри ендотелію беруть участь у фільтрації, але на цьому світлооптичному знімку їх не розрізнити.", "method": "", "tags": [], "w": 1189, "h": 993, "file": "microN57_1.webp", "chapter": "6-capillaries-and-sinusoids", "lesson": "57"},
{"id": "n57_2", "group": "Судини та мікроциркуляція", "name": "Синусоїдні капіляри печінки", "latin": "Vasa sinusoidea", "animal": "", "note": "Простежте нерівні просвіти між пластинками гепатоцитів. Синусоїди забезпечують інтенсивний обмін речовин між кров’ю та печінкою.", "method": "", "tags": [], "w": 1260, "h": 942, "file": "microN57_2.webp", "chapter": "6-capillaries-and-sinusoids", "lesson": "57"},
{"id": "n58_0", "group": "Судини та мікроциркуляція", "name": "Венула", "latin": "Venula", "animal": "", "note": "Порівняйте тонку стінку венули з шириною її просвіту. На зрізі просвіт часто має неправильну форму.", "method": "", "tags": [], "w": 862, "h": 934, "file": "microN58_0.webp", "chapter": "6-venules-and-veins", "lesson": "58"},
{"id": "n59_0", "group": "Судини та мікроциркуляція", "name": "Лімфатична судина", "latin": "Vas lymphaticum", "animal": "", "note": "Знайдіть тонку стінку навколо нерівного просвіту. Під час виготовлення препарату лімфатичні судини легко спадаються.", "method": "", "tags": [], "w": 1650, "h": 626, "file": "microN59_0.webp", "chapter": "6-lymphatic-circulation", "lesson": "59"},
{"id": "n36_0", "group": "Нирка та нефрон", "name": "Нирка шиншили", "latin": "Ren", "animal": "Шиншила", "note": "Знайдіть кіркову речовину з нирковими тільцями. Простежте перехід до мозкової речовини з паралельними канальцями.", "method": "", "tags": [], "w": 421, "h": 1131, "file": "microN36_0.webp", "chapter": "11-overview-and-anatomy", "lesson": "36"},
{"id": "n36_1", "group": "Нирка та нефрон", "name": "Нирка кота", "latin": "Ren", "animal": "Кіт", "note": "Визначте межу кори й мозкової речовини. Простежте напрямок збірних проток до ниркового гребеня.", "method": "", "tags": [], "w": 1697, "h": 1065, "file": "microN36_1.webp", "chapter": "11-overview-and-anatomy", "lesson": "36"},
{"id": "n37_0", "group": "Нирка та нефрон", "name": "Капілярний клубочок", "latin": "Glomerulus", "animal": "Собака", "note": "Знайдіть світлий простір між клубочком і зовнішнім листком капсули. Сюди надходить первинна сеча.", "method": "", "tags": [], "w": 1232, "h": 1125, "file": "microN37_0.webp", "chapter": "11-the-glomerulus", "lesson": "37"},
{"id": "n37_1", "group": "Нирка та нефрон", "name": "Базальні мембрани клубочка", "latin": "Membrana basalis glomerularis", "animal": "Собака", "note": "Після сріблення базальні мембрани видно як темні контури. Простежте окрему капілярну петлю.", "method": "Сріблення за Джонсом", "tags": [], "w": 1072, "h": 902, "file": "microN37_1.webp", "chapter": "11-the-glomerulus", "lesson": "37"},
{"id": "n37_2", "group": "Нирка та нефрон", "name": "Фільтраційний бар’єр нирки", "latin": "Glomerulus", "animal": "Собака", "note": "Простежте ендотелій капіляра, спільну базальну мембрану та відростки подоцитів.", "method": "Трансмісійна електронна мікроскопія", "tags": [], "w": 1132, "h": 1125, "file": "microN37_2.webp", "chapter": "11-the-glomerulus", "lesson": "37"},
{"id": "n37_3", "group": "Нирка та нефрон", "name": "Відростки подоцитів", "latin": "Podocyti", "animal": "Собака", "note": "Знайдіть ніжки подоцитів уздовж базальної мембрани. Між сусідніми ніжками залишаються фільтраційні щілини.", "method": "Трансмісійна електронна мікроскопія", "tags": [], "w": 1125, "h": 1125, "file": "microN37_3.webp", "chapter": "11-the-glomerulus", "lesson": "37"},
{"id": "n46_0", "group": "Нирка та нефрон", "name": "Мозкова речовина нирки", "latin": "Medulla renis", "animal": "Собака", "note": "Порівняйте ширину просвітів збірних проток і тонких відділів петель нефронів. Зверніть увагу на паралельний хід проток.", "method": "", "tags": [], "w": 927, "h": 1129, "file": "microN46_0.webp", "chapter": "11-collecting-ducts", "lesson": "46"},
{"id": "n46_1", "group": "Нирка та нефрон", "name": "Збірні протоки", "latin": "Ductus colligentes", "animal": "Кінь", "note": "Окресліть просвіт збірної протоки. У її вистилці добре помітні межі сусідніх клітин.", "method": "", "tags": [], "w": 2000, "h": 1431, "file": "microN46_1.webp", "chapter": "11-collecting-ducts", "lesson": "46"},
{"id": "n45_0", "group": "Нирка та нефрон", "name": "Ниркова миска", "latin": "Pelvis renalis", "animal": "Кіт", "note": "Знайдіть місце відкриття сосочкових проток у миску. Порівняйте їхній епітелій з уротелієм миски.", "method": "", "tags": [], "w": 1064, "h": 1092, "file": "microN45_0.webp", "chapter": "11-papillary-ducts", "lesson": "45"},
{"id": "n45_1", "group": "Нирка та нефрон", "name": "Нирковий сосочок", "latin": "Papilla renalis", "animal": "Шиншила", "note": "Простежте збірні протоки до верхівки сосочка. Зливаючись, вони формують сосочкові протоки.", "method": "", "tags": [], "w": 1237, "h": 1125, "file": "microN45_1.webp", "chapter": "11-papillary-ducts", "lesson": "45"},
{"id": "n50_0", "group": "Яєчник і фолікули", "name": "Примордіальні фолікули", "latin": "Folliculi ovarici primordiales", "animal": "Кішка", "note": "Знайдіть дрібні ооцити, оточені одним шаром плоских фолікулярних клітин. Вони формують резерв яєчника.", "method": "", "tags": [], "w": 2000, "h": 1061, "file": "microN50_0.webp", "chapter": "13-the-ovary", "lesson": "50"},
{"id": "n50_1", "group": "Яєчник і фолікули", "name": "Ранній первинний фолікул", "latin": "Folliculus ovaricus primarius", "animal": "Кішка", "note": "Порівняйте фолікулярні клітини з попереднім знімком. Вони стають кубічними, а ооцит збільшується.", "method": "", "tags": [], "w": 2000, "h": 1061, "file": "microN50_1.webp", "chapter": "13-the-ovary", "lesson": "50"},
{"id": "n50_2", "group": "Яєчник і фолікули", "name": "Прозора оболонка ооцита", "latin": "Zona pellucida", "animal": "Сука", "note": "Знайдіть світлу смужку між ооцитом і навколишніми клітинами. Це глікопротеїнова оболонка ооцита.", "method": "", "tags": [], "w": 2000, "h": 1061, "file": "microN50_2.webp", "chapter": "13-the-ovary", "lesson": "50"},
{"id": "n50_3", "group": "Яєчник і фолікули", "name": "Формування порожнини фолікула", "latin": "Antrum folliculi", "animal": "Сука", "note": "Між клітинами зернистого шару з’являються простори з рідиною. Зливаючись, вони утворюють спільну порожнину.", "method": "", "tags": [], "w": 1315, "h": 1076, "file": "microN50_3.webp", "chapter": "13-the-ovary", "lesson": "50"},
{"id": "n50_4", "group": "Яєчник і фолікули", "name": "Оболонка фолікула", "latin": "Theca folliculi", "animal": "Сука", "note": "Знайдіть клітини строми, що концентричними шарами оточують фолікул. Відрізніть їх від зернистого шару.", "method": "", "tags": [], "w": 1362, "h": 882, "file": "microN50_4.webp", "chapter": "13-the-ovary", "lesson": "50"},
{"id": "n50_5", "group": "Яєчник і фолікули", "name": "Зрілий фолікул", "latin": "Folliculus ovaricus maturus", "animal": "Кішка", "note": "Більшу частину фолікула займає порожнина з рідиною. Простежте зернистий шар уздовж її стінки.", "method": "", "tags": [], "w": 1442, "h": 1084, "file": "microN50_5.webp", "chapter": "13-the-ovary", "lesson": "50"},
{"id": "n51_0", "group": "Яєчник і фолікули", "name": "Жовте тіло яєчника", "latin": "Corpus luteum", "animal": "Сука", "note": "Порівняйте компактну залозисту тканину жовтого тіла з порожниною зрілого фолікула. Жовте тіло утворюється після овуляції.", "method": "", "tags": [], "w": 1341, "h": 869, "file": "microN51_0.webp", "chapter": "13-the-ovary", "lesson": "51"},
{"id": "n51_1", "group": "Яєчник і фолікули", "name": "Лютеїнові клітини", "latin": "Cellulae luteales", "animal": "Сука", "note": "Знайдіть великі клітини з рясною цитоплазмою. Між їхніми тяжами проходять капіляри, до яких надходить прогестерон.", "method": "", "tags": [], "w": 1130, "h": 858, "file": "microN51_1.webp", "chapter": "13-the-ovary", "lesson": "51"},
{"id": "n52_0", "group": "Яйцепровід і матка", "name": "Яєчник і маткова труба", "latin": "Ovarium et tuba uterina", "animal": "Кішка", "note": "Відрізніть яєчник із фолікулами від зрізів звивистої маткової труби зі складчастою слизовою оболонкою.", "method": "", "tags": [], "w": 1452, "h": 1125, "file": "microN52_0.webp", "chapter": "13-female-tubular-genitalia", "lesson": "52"},
{"id": "n52_1", "group": "Яйцепровід і матка", "name": "Лійка маткової труби", "latin": "Infundibulum tubae uterinae", "animal": "Кішка", "note": "Знайдіть високі розгалужені складки слизової оболонки. Вони збільшують площу епітелію.", "method": "", "tags": [], "w": 1192, "h": 1125, "file": "microN52_1.webp", "chapter": "13-female-tubular-genitalia", "lesson": "52"},
{"id": "n52_2", "group": "Яйцепровід і матка", "name": "Складки маткової труби", "latin": "Tuba uterina", "animal": "Кішка", "note": "Порівняйте складки з ділянкою лійки. У напрямку до матки вони стають простішими, а м’язова оболонка товщає.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN52_2.webp", "chapter": "13-female-tubular-genitalia", "lesson": "52"},
{"id": "n52_3", "group": "Яйцепровід і матка", "name": "Оболонки матки", "latin": "Uterus", "animal": "Кішка", "note": "Від просвіту назовні розрізніть залозистий ендометрій, м’язовий міометрій і тонкий периметрій.", "method": "", "tags": [], "w": 1452, "h": 1125, "file": "microN52_3.webp", "chapter": "13-female-tubular-genitalia", "lesson": "52"},
{"id": "n52_4", "group": "Яйцепровід і матка", "name": "Маткові залози", "latin": "Glandulae uterinae", "animal": "Кішка", "note": "Знайдіть профілі трубчастих залоз у стромі слизової оболонки. На поперечних зрізах вони мають округлий просвіт.", "method": "", "tags": [], "w": 1452, "h": 1125, "file": "microN52_4.webp", "chapter": "13-female-tubular-genitalia", "lesson": "52"},
{"id": "n52_5", "group": "Яйцепровід і матка", "name": "Міометрій", "latin": "Myometrium", "animal": "Кішка", "note": "Простежте пучки гладеньких міоцитів, зрізані в різних напрямках. Між м’язовими шарами знайдіть судини.", "method": "", "tags": [], "w": 1452, "h": 1125, "file": "microN52_5.webp", "chapter": "13-female-tubular-genitalia", "lesson": "52"},
{"id": "n53_0", "group": "Яйцепровід і матка", "name": "Складки шийки матки", "latin": "Cervix uteri", "animal": "Корова", "note": "Оцініть, як численні складки слизової змінюють контур каналу шийки матки.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN53_0.webp", "chapter": "13-female-tubular-genitalia", "lesson": "53"},
{"id": "n53_1", "group": "Яйцепровід і матка", "name": "Епітелій шийки матки", "latin": "Epithelium cervicis uteri", "animal": "Корова", "note": "Простежте призматичний епітелій на поверхні складок. Секреторні клітини утворюють цервікальний слиз.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN53_1.webp", "chapter": "13-female-tubular-genitalia", "lesson": "53"},
{"id": "n53_2", "group": "Яйцепровід і матка", "name": "Слизова оболонка піхви", "latin": "Vagina", "animal": "Сука", "note": "Відрізніть багатошаровий плоский епітелій від сполучної тканини. Товщина й зроговіння вистилки змінюються протягом статевого циклу.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN53_2.webp", "chapter": "13-female-tubular-genitalia", "lesson": "53"},
{"id": "n62_0", "group": "Сім’яник і сім’явивідні шляхи", "name": "Часточки сім’яника", "latin": "Lobuli testis", "animal": "Пес", "note": "Знайдіть групи звивистих сім’яних канальців і сполучнотканинне середостіння, де лежить сітка сім’яника.", "method": "", "tags": [], "w": 2000, "h": 1431, "file": "microN62_0.webp", "chapter": "12-male-tubular-genitalia", "lesson": "62"},
{"id": "n61_0", "group": "Сім’яник і сім’явивідні шляхи", "name": "Звивисті сім’яні канальці", "latin": "Tubuli seminiferi contorti", "animal": "", "note": "Пунктир окреслює стінку канальця. Між канальцями знайдіть клітини Лейдіга, що виробляють тестостерон.", "method": "", "tags": [], "w": 1452, "h": 1136, "file": "microN61_0.webp", "chapter": "12-the-testes", "lesson": "61"},
{"id": "n61_1", "group": "Сім’яник і сім’явивідні шляхи", "name": "Сперматогенний епітелій", "latin": "Epithelium spermatogenicum", "animal": "", "note": "Розглядайте клітини від основи до просвіту. Сперматогонії лежать біля базальної мембрани, сперматиди — ближче до просвіту.", "method": "", "tags": [], "w": 1453, "h": 1125, "file": "microN61_1.webp", "chapter": "12-the-testes", "lesson": "61"},
{"id": "n61_2", "group": "Сім’яник і сім’явивідні шляхи", "name": "Сітка сім’яника", "latin": "Rete testis", "animal": "", "note": "Знайдіть канали неправильної форми з низькою вистилкою. Сюди надходять сперматозоїди з прямих канальців.", "method": "", "tags": [], "w": 1452, "h": 1125, "file": "microN61_2.webp", "chapter": "12-the-testes", "lesson": "61"},
{"id": "n62_1", "group": "Сім’яник і сім’явивідні шляхи", "name": "Сім’яник і його придаток", "latin": "Testis et epididymis", "animal": "Кіт", "note": "Порівняйте сперматогенний епітелій канальців сім’яника з більш рівномірною вистилкою протоки придатка.", "method": "", "tags": [], "w": 1452, "h": 1125, "file": "microN62_1.webp", "chapter": "12-male-tubular-genitalia", "lesson": "62"},
{"id": "n62_2", "group": "Сім’яник і сім’явивідні шляхи", "name": "Сім’явиносна протока", "latin": "Ductus deferens", "animal": "Пес", "note": "Знайдіть складчастий просвіт і товсту м’язову оболонку. Скорочення міоцитів забезпечують транспорт сперматозоїдів.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN62_2.webp", "chapter": "12-male-tubular-genitalia", "lesson": "62"},
{"id": "n62_3", "group": "Сім’яник і сім’явивідні шляхи", "name": "Ампула сім’явиносної протоки", "latin": "Ampulla ductus deferentis", "animal": "Жеребець", "note": "У кінцевій розширеній частині протоки знайдіть залозисті структури. Порівняйте її стінку зі звичайною ділянкою протоки.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN62_3.webp", "chapter": "12-male-tubular-genitalia", "lesson": "62"},
{"id": "n63_0", "group": "Додаткові статеві залози та уретра", "name": "Часточки передміхурової залози", "latin": "Prostata", "animal": "Пес", "note": "Відшукайте перегородки, що поділяють залозу на часточки. Вони містять сполучну тканину і гладенькі міоцити.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN63_0.webp", "chapter": "12-male-accessory-sex-glands", "lesson": "63"},
{"id": "n63_1", "group": "Додаткові статеві залози та уретра", "name": "Секреторні відділи простати", "latin": "Prostata", "animal": "Пес", "note": "Простежте епітелій довкола просвітів залози. Порівняйте клітинність секреторних відділів і строми.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN63_1.webp", "chapter": "12-male-accessory-sex-glands", "lesson": "63"},
{"id": "n63_2", "group": "Додаткові статеві залози та уретра", "name": "Міхурцева залоза кнура", "latin": "Glandula vesicularis", "animal": "Кнур", "note": "Знайдіть часточки й перегородки між ними. Секрет залози входить до складу сім’яної плазми.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN63_2.webp", "chapter": "12-male-accessory-sex-glands", "lesson": "63"},
{"id": "n63_3", "group": "Додаткові статеві залози та уретра", "name": "Складки міхурцевої залози", "latin": "Glandula vesicularis", "animal": "Кнур", "note": "Простежте складний контур секреторного епітелію. Складки збільшують площу залозистої поверхні.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN63_3.webp", "chapter": "12-male-accessory-sex-glands", "lesson": "63"},
{"id": "n63_4", "group": "Додаткові статеві залози та уретра", "name": "Цибулинно-сечівникова залоза", "latin": "Glandula bulbourethralis", "animal": "Кнур", "note": "Знайдіть групи світлих слизових клітин і порівняйте їх із вистилкою вивідних проток.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN63_4.webp", "chapter": "12-male-accessory-sex-glands", "lesson": "63"},
{"id": "n64_0", "group": "Додаткові статеві залози та уретра", "name": "Печеристе й губчасте тіла", "latin": "Corpus cavernosum et corpus spongiosum", "animal": "Кіт", "note": "Знайдіть судинні порожнини печеристого тіла. Орієнтиром для визначення губчастого тіла слугує сечівник.", "method": "", "tags": [], "w": 1394, "h": 1080, "file": "microN64_0.webp", "chapter": "12-male-external-genitalia", "lesson": "64"},
{"id": "n64_1", "group": "Додаткові статеві залози та уретра", "name": "Сечівник кота", "latin": "Urethra masculina", "animal": "Кіт", "note": "Простежте епітелій навколо просвіту й відрізніть його від ендотелію прилеглих судинних порожнин.", "method": "", "tags": [], "w": 1392, "h": 1078, "file": "microN64_1.webp", "chapter": "12-male-external-genitalia", "lesson": "64"},
{"id": "n67_2", "group": "Орган зору", "name": "Рогівка", "latin": "Cornea", "animal": "Примат", "note": "Від зовнішньої поверхні простежте багатошаровий епітелій, товсту строму й тонкий внутрішній ендотелій.", "method": "", "tags": [], "w": 1999, "h": 1125, "file": "microN67_2.webp", "chapter": "14-vascular-tunic", "lesson": "67"},
{"id": "n67_3", "group": "Орган зору", "name": "Райдужно-рогівковий кут", "latin": "Angulus iridocornealis", "animal": "Примат", "note": "На межі рогівки й райдужки знайдіть трабекулярну сітку. Через неї відтікає водяниста волога передньої камери.", "method": "", "tags": [], "w": 2000, "h": 1099, "file": "microN67_3.webp", "chapter": "14-vascular-tunic", "lesson": "67"},
{"id": "n67_4", "group": "Орган зору", "name": "Війкове тіло", "latin": "Corpus ciliare", "animal": "", "note": "Простежте виступи війкового тіла. Епітелій війкових відростків бере участь в утворенні водянистої вологи.", "method": "", "tags": [], "w": 1670, "h": 1099, "file": "microN67_4.webp", "chapter": "14-vascular-tunic", "lesson": "67"},
{"id": "n67_5", "group": "Орган зору", "name": "Кришталик і війкове тіло", "latin": "Lens et corpus ciliare", "animal": "Примат", "note": "Зіставте контур кришталика з прилеглими війковими відростками й визначте положення райдужки.", "method": "", "tags": [], "w": 1982, "h": 1099, "file": "microN67_5.webp", "chapter": "14-vascular-tunic", "lesson": "67"},
{"id": "nw27", "group": "Лімфатичні вузли", "name": "Лімфатичний вузол свині", "latin": "Lymphonodus", "animal": "Свиня", "note": "На знімку позначено капсулу (1), підкапсульний синус (2), центри розмноження (3), лімфоїдний вузлик (4) і трабекули (5).", "method": "Азан · об’єктив 56×", "tags": [], "w": 2229, "h": 1516, "file": "microNw27.jpg", "author": "Gleiberg", "source": "https://commons.wikimedia.org/wiki/File:Lymphknoten_%28Schwein%29.jpg", "lic": "2.0/de"},
{"id": "nw206", "group": "Лімфатичні вузли", "name": "Лімфоїдна тканина у фазовому контрасті", "latin": "Textus lymphoideus", "animal": "Ссавець", "note": "Знайдіть групи щільно розташованих клітин. Фазовий контраст перетворює відмінності оптичного шляху світла на відмінності яскравості.", "method": "Негативний фазовий контраст", "tags": [], "w": 960, "h": 614, "file": "microNw206.jpg", "author": "Doc. RNDr. Josef Reischig, CSc.", "source": "https://commons.wikimedia.org/wiki/File:Lymph_node_(254_06)_Mammal.jpg", "lic": "3.0"},
{"id": "nw207", "group": "Лімфатичні вузли", "name": "Клітини лімфатичного вузла", "latin": "Lymphonodus", "animal": "Ссавець", "note": "Розгляньте контури клітин. Видимий рельєф створює диференційно-інтерференційний контраст, тому за ним не визначають висоту клітин.", "method": "Контраст Номарського", "tags": [], "w": 960, "h": 614, "file": "microNw207.jpg", "author": "Doc. RNDr. Josef Reischig, CSc.", "source": "https://commons.wikimedia.org/wiki/File:Lymph_node_(265_34)_Mammal.jpg", "lic": "3.0"}]
const pathSlides=[
{"id":"v17","name":"Хітридіомікоз шкіри","group":"Інфекційні ураження","animal":"Жаба Atelopus varius","method":"Шкіра тазової кінцівки · Гематоксилін та еозин","note":"У роговому шарі знайдіть два округлі спорангії Batrachochytrium із дрібними зооспорами. Простежте, куди відкриваються вивідні трубки, позначені стрілками.","tags":[[56,29,"Верхній спорангій"],[46,47,"Нижній спорангій"]],"w":568,"h":516,"file":"diagnostics/v17.webp","author":"Peter Daszak, Lee Berger, Andrew A. Cunningham, Alex D. Hyatt, D. Earl Green, and Rick Speare","source":"https://commons.wikimedia.org/wiki/File:Chytridiomycosis2.jpg","terms":"Public domain"},
{"id":"v37","name":"Прототекоз у собаки","group":"Інфекційні ураження","animal":"Собака","method":"Гістологічний зріз","note":"На збільшенні порівняйте округлі та овальні клітини прототеки. У частині з них видно внутрішні перегородки. Збудник у цьому випадку належить до безхлорофільних водоростей роду Prototheca.","tags":[[36,29,"Клітини з внутрішніми перегородками"],[73,61,"Округлі профілі клітин"]],"w":960,"h":643,"file":"diagnostics/v37.webp","author":"CDC / Dr. William Kaplan, Mr. Sudman · PHIL 4194","source":"https://commons.wikimedia.org/wiki/File:Prototheca_zopfii.jpg","terms":"Public domain"},
{"id":"v19","name":"Вірус східного енцефаліту коней у переноснику","group":"Інфекційні ураження","animal":"Комар","method":"Слинна залоза · Трансмісійна електронна мікроскопія · 83 900×","note":"Розгляньте скупчення вірусних частинок у слинній залозі комара. На електронній мікрофотографії їх виділено червоним кольором. Назва хвороби стосується коней, а препарат демонструє тканину переносника.","tags":[[24,26,"Вірусні частинки"],[61,79,"Скупчення віріонів"]],"w":500,"h":626,"file":"diagnostics/v19.webp","author":"Fred Murphy, Sylvia Whitfield · CDC / PHIL 7057","source":"https://commons.wikimedia.org/wiki/File:Eastern_equine_encephalitis.jpg","terms":"Public domain"},
{"id":"v38","name":"Некроз клітин Пуркіньє","group":"Ураження нервової системи","animal":"Індик свійський","method":"Мозочок · Енцефаломієліт птиці","note":"Знайдіть межу між світлим молекулярним і темним зернистим шарами кори мозочка. Уздовж неї видно зморщені, інтенсивно забарвлені тіла нейронів Пуркіньє.","tags":[[36,63,"Клітини Пуркіньє"],[18,40,"Молекулярний шар"],[73,58,"Зернистий шар"]],"w":1020,"h":768,"file":"diagnostics/v38.webp","author":"Roman Halouzka","source":"https://commons.wikimedia.org/wiki/File:Purkinje_cell_necrosis_aviary_encephalomyelitis.jpg","terms":"CC BY-SA 3.0"},
{"id":"c7","name":"Губчаста енцефалопатія","group":"Ураження нервової системи","animal":"Велика рогата худоба","method":"Головний мозок","note":"Знайдіть численні світлі вакуолі різного діаметра в сірій речовині. Саме вони надають тканині губчастого вигляду.","tags":[[86,77,"Група вакуоль"]],"w":700,"h":558,"file":"diagnostics/C7.jpg","author":"Dr. Al Jenny","source":"https://commons.wikimedia.org/wiki/File:Histology_bse.jpg","terms":"Public domain"},
{"id":"v35","name":"Негнійний енцефаліт","group":"Ураження нервової системи","animal":"Тюлень звичайний","method":"Кора головного мозку · Гематоксилін та еозин","note":"На зрізі мозку тюленя з чумою тюленів простежте хід судини. Навколо неї видно щільне скупчення клітин, яке називають периваскулярною муфтою.","tags":[[80,51,"Периваскулярна муфта"]],"w":600,"h":388,"file":"diagnostics/V35.jpg","author":"G. Müller et al. · Emerging Infectious Diseases, 2004","source":"https://commons.wikimedia.org/wiki/File:Phocine_distemper_encephalitis.jpg","terms":"Public domain"},
{"id":"v4","name":"Апоптоз гепатоцита за методом TUNEL","group":"Ушкодження та загибель клітин","animal":"Миша","method":"Печінка · Виявлення фрагментації ДНК","note":"Знайдіть коричневий сигнал серед синіх ядер. Метод TUNEL виявляє розриви ДНК. Для розпізнавання апоптозу результат зіставляють із формою клітини та станом ядра.","tags":[[79,47,"TUNEL-позитивна клітина"],[44,52,"Сусіднє ядро"]],"w":485,"h":477,"file":"diagnostics/v4.webp","author":"Laboratory of Experimental Pathology, Division of Intramural Research, NIEHS (NIH)","source":"https://commons.wikimedia.org/wiki/File:Apoptosis_stained.jpg","terms":"Public domain","compare":"v2"},
{"id":"v15","name":"Тільця-включення в підшлунковій залозі удава","group":"Ушкодження та загибель клітин","animal":"Удав звичайний","method":"Підшлункова залоза · Імуногістохімія","note":"Зіставте темно-червоні округлі включення, на які вказують стрілки, із синіми ядрами. Порівняйте їх із включеннями в печінці удава на зрізі, забарвленому гематоксиліном та еозином.","tags":[[64,31,"Включення в цитоплазмі"],[49,63,"Друге включення"]],"w":1000,"h":758,"file":"diagnostics/v15.webp","author":"Chang LW, Fu A, Wozniak E, Chow M, Duke DG, Green L, Kelley K, Hernandez JA, Jacobson ER","source":"https://commons.wikimedia.org/wiki/File:Chang_IBD_pancreas_0082916g005_v01.png","terms":"CC BY 4.0","compare":"v7"},
{"id":"v20","name":"Токсичне ушкодження зябрового епітелію","group":"Ушкодження та загибель клітин","animal":"Канальний сом","method":"Зябра · Вплив хлориду метилртуті","note":"Простежте контур зябрової пластинки. Знайдіть на її поверхні великі округлі клітини, що виступають у простір між пластинками. Речовину, яка спричинила зміни, визначено з опису випадку.","tags":[[54,19,"Виступ епітелію"],[33,58,"Простір між пластинками"]],"w":1079,"h":1600,"file":"diagnostics/v20.webp","author":"Donald Emmerich · EPA / NARA 551615","source":"https://commons.wikimedia.org/wiki/File:EPITHELIUM_(GILL_COVERING)_OF_A_CHANNEL_CATFISH_DAMAGED_BY_EXPOSURE_TO_METHYL_MERCURIC_CHLORIDE_IN_THE_WATER._CAMERA..._-_NARA_-_551615.jpg","terms":"Public domain"},
{"id":"v2","name":"Апоптоз гепатоцита","group":"Ушкодження та загибель клітин","animal":"Миша","method":"Печінка","note":"Порівняйте клітину біля вістря стрілки із сусідніми гепатоцитами. Зверніть увагу на зменшення її розміру й ущільнення ядерного матеріалу.","tags":[[45,52,"Клітина в стані апоптозу"]],"w":417,"h":417,"file":"diagnostics/V2.jpg","author":"Laboratory of Experimental Pathology, Division of Intramural Research, NIEHS (NIH)","source":"https://commons.wikimedia.org/wiki/File:Apoptosis_mouseliver.jpg","terms":"Public domain","compare":"v4"},
{"id":"v3","name":"Апоптоз кількох гепатоцитів","group":"Ушкодження та загибель клітин","animal":"Миша","method":"Печінка","note":"Стрілками позначено кілька клітин у стані апоптозу. Зіставте їхні контури та забарвлення ядер із попереднім препаратом.","tags":[[42,82,"Ділянка апоптозу"]],"w":417,"h":417,"file":"diagnostics/V3.jpg","author":"Laboratory of Experimental Pathology, Division of Intramural Research, NIEHS (NIH)","source":"https://commons.wikimedia.org/wiki/File:Apoptosis_multi_mouseliver.jpg","terms":"Public domain"},
{"id":"v7","name":"Внутрішньоклітинні включення та некроз печінки","group":"Ушкодження та загибель клітин","animal":"Удав звичайний","method":"Печінка · Гематоксилін та еозин · 1000×","note":"Стрілки вказують на рожеві включення в цитоплазмі гепатоцитів при хворобі тілець-включень удавів. Ліворуч унизу видно інтенсивно забарвлені скупчення бактерій у ділянці некрозу.","tags":[[66,64,"Гепатоцити з включеннями"],[31,77,"Бактеріальні скупчення"]],"w":791,"h":596,"file":"diagnostics/V7.jpg","author":"Joint Pathology Center","source":"https://commons.wikimedia.org/wiki/File:BIBD_liver_092403-1_v1.jpg","terms":"Public domain","compare":"v15"},
{"id":"v45","name":"Саркоптоз шкіри","group":"Паразитарні ураження","animal":"Вид хазяїна не вказано","method":"Шкіра · Зріз епідермісу","note":"Знайдіть світлі порожнини в товщі епідермісу. На зрізі у ходах видно фрагменти кліщів роду Sarcoptes. Стрілка вказує на один із них.","tags":[[54,56,"Зріз кліща"],[55,37,"Хід у товщі епідермісу"]],"w":1554,"h":1600,"file":"diagnostics/v45.webp","author":"Alan R Walker","source":"https://commons.wikimedia.org/wiki/File:Sarcoptic-mites-in-skin.jpg","terms":"CC BY-SA 3.0"},
{"id":"v44","name":"Саркоциста в стравоході вівці","group":"Паразитарні ураження","animal":"Вівця","method":"Стравохід · М’язова оболонка","note":"Знайдіть велику овальну цисту серед м’язових пучків. Її поперечник становить близько 4 мм. Простежте межу між стінкою цисти та прилеглими волокнами.","tags":[[40,54,"Саркоциста"],[76,50,"М’язові пучки"]],"w":960,"h":772,"file":"diagnostics/v44.webp","author":"Adam Cuerden","source":"https://commons.wikimedia.org/wiki/File:Sarcocystis_in_sheep_oesophagus2.JPG","terms":"Public domain","compare":"c8"},
{"id":"v33","name":"Мікроспоридіоз скелетних м’язів","group":"Паразитарні ураження","animal":"Бокоплав Diporeia sp.","method":"Скелетні м’язи · Гематоксилін та еозин","note":"Мала стрілка вказує на спори Dictyocoela diporeiae, які заміщують м’язову тканину. Біля великих стрілок знайдіть темні скупчення гемоцитів із меланіном.","tags":[[35,54,"Скупчення спор"],[78,77,"Меланізований інфільтрат"]],"w":1600,"h":1200,"file":"diagnostics/v33.webp","author":"Andrew David Winters & Mohamed Faisal","source":"https://commons.wikimedia.org/wiki/File:Parasite140027-fig2_Histological_sections_of_Dictyocoela_diporeiae.tif","terms":"CC BY 4.0"},
{"id":"c8","name":"Саркоцисти в м’язах язика","group":"Паразитарні ураження","animal":"Велика рогата худоба","method":"Язик · Близько 400×","note":"Знайдіть три округлі профілі цист Sarcocystis hominis серед поперечних зрізів м’язових волокон. Порівняйте щільне фіолетове наповнення цист із рожевою саркоплазмою.","tags":[[34,41,"Саркоциста"],[70,37,"Саркоциста"],[52,69,"Саркоциста"]],"w":960,"h":628,"file":"diagnostics/C8.jpg","author":"ARS Photo Unit","source":"https://commons.wikimedia.org/wiki/File:Sarcocystis_hominis_tissue_cyst_in_beef_tongue.jpg","terms":"Public domain","compare":"v44"},
{"id":"c9","name":"Стефанофіляріоз шкіри","group":"Паразитарні ураження","animal":"Велика рогата худоба","method":"Шкіра","note":"Простежте хвилясту межу епідермісу й дерми. У дермі знайдіть поперечний зріз нематоди роду Stephanofilaria та розгляньте її зовнішній контур.","tags":[[66,46,"Поперечний зріз нематоди"],[32,23,"Епідерміс"]],"w":905,"h":763,"file":"diagnostics/C9.jpg","author":"Alan R Walker","source":"https://commons.wikimedia.org/wiki/File:Stephanofilaria-cattle-skin.jpg","terms":"CC BY-SA 3.0"},
{"id":"v28","name":"Ехінококова кіста","group":"Паразитарні ураження","animal":"Вівця","method":"Стінка кісти","note":"Зліва направо простежте перехід від волокнистої тканини до шаруватої оболонки кісти. Праворуч у виводкових капсулах видно численні протосколекси Echinococcus granulosus.","tags":[[13,80,"Фіброзна тканина"],[32,54,"Шарувата оболонка"],[74,68,"Протосколекси"]],"w":699,"h":482,"file":"diagnostics/V28.jpg","author":"CDC / Dr. Peter Schantz · PHIL 910","source":"https://commons.wikimedia.org/wiki/File:Histopathology_of_Echinococcus_granulosus_hydatid_cyst_in_a_sheep_09G0016_lores.jpg","terms":"Public domain"},
{"id":"v46","name":"Ураження хряща при міксобольозі","group":"Паразитарні ураження","animal":"Лососева риба","method":"Хрящ · Забарвлення за Гімзою","note":"У хрящовій тканині знайдіть округлі спори Myxobolus cerebralis. На окремих профілях добре видно парні темні полярні капсули.","tags":[[39,71,"Спора з двома полярними капсулами"]],"w":960,"h":643,"file":"diagnostics/V46.jpg","author":"Dr. Thomas L. Wellborn, Jr. / NOAA","source":"https://commons.wikimedia.org/wiki/File:Whirling_disease_pathology.jpg","terms":"Public domain"},
{"id":"v29","name":"Легенева аденокарцинома овець","group":"Новоутворення","animal":"Вівця","method":"Легеня · Імуногістохімія","note":"На зображеннях A–H показано пухлини різних тварин. Порівняйте інтенсивність коричневого сигналу в ділянках B і C. Він відображає зв’язування антитіл з антигеном ретровірусу овець JSRV.","tags":[[73,13,"Поле B"],[24,37,"Поле C"]],"w":1066,"h":1600,"file":"diagnostics/v29.webp","author":"S. K. Wootton et al. · Retrovirology 3, 94 (2006) · DOI 10.1186/1742-4690-3-94","source":"https://commons.wikimedia.org/wiki/File:Jaagsiekte.jpg","terms":"CC BY-SA 3.0"},
{"id":"v27","name":"Меланома сірої кобили","group":"Новоутворення","animal":"Кінь","method":"Періанальна ділянка · Гематоксилін та еозин · 100×","note":"Порівняйте ділянки пухлини з різною кількістю темного пігменту. Зверніть увагу на нерівномірний розподіл меланіну серед клітин.","tags":[[20,28,"Пігментована ділянка"]],"w":960,"h":720,"file":"diagnostics/V27.jpg","author":"Alex brollo","source":"https://commons.wikimedia.org/wiki/File:Grey_horse_melanoma_1.JPG","terms":"CC BY-SA 3.0"},
{"id":"v10","name":"Гіперплазія молочної залози","group":"Гіперпластичні процеси","animal":"Щур","method":"Молочна залоза","note":"Простежте, як складки епітелію виступають у світлі просвіти. Порівняйте товщину епітеліальної вистилки в різних ділянках зрізу.","tags":[[38,32,"Складка епітелію"],[25,45,"Просвіт"]],"w":960,"h":717,"file":"diagnostics/v10.webp","author":"Farahamar","source":"https://commons.wikimedia.org/wiki/File:Breast_hyperplasia.jpg","terms":"CC BY-SA 4.0"},
{"id":"v13","name":"Бронхіоліт при чумі м’ясоїдних","group":"Запальні процеси","animal":"Гієнова собака","method":"Легеня · Гематоксилін та еозин","note":"На верхньому зображенні запальні клітини й клітинні рештки заповнюють просвіт бронхіоли. На нижньому стрілки вказують на еозинофільні включення в цитоплазмі епітеліоцитів.","tags":[[50,25,"Вміст бронхіоли"],[61,64,"Епітелій із включеннями"]],"w":500,"h":643,"file":"diagnostics/V13.jpg","author":"M. W. G. van de Bildt et al. · Emerging Infectious Diseases, 2002","source":"https://commons.wikimedia.org/wiki/File:Canine_distemper_pathology.jpg","terms":"Public domain"},
{"id":"v25","name":"Запалення нирки при інфекційному перитоніті котів","group":"Запальні процеси","animal":"Кіт","method":"Нирка","note":"Знайдіть скупчення запальних клітин. В описі препарату зазначено нейтрофіли та макрофаги. Самого інфільтрату недостатньо для встановлення причини запалення.","tags":[[77,56,"Запальний інфільтрат"]],"w":350,"h":246,"file":"diagnostics/V25.jpg","author":"K. Baranik, B. E. LeRoy, K. S. Latimer, A. W. Roberts, M. Johnson, H. L. Tarpley · University of Georgia","source":"https://commons.wikimedia.org/wiki/File:FIPHisto1.jpg","terms":"Attribution"}
]
const xraySlides=[
{"id":"r17","name":"Дисплазія ліктьового суглоба","group":"Кінцівки","animal":"Собака","method":"Ліктьовий суглоб · Бічна проєкція","note":"За жовтою стрілкою знайдіть сходинку між суглобовими поверхнями променевої та ліктьової кісток. Червона стрілка вказує на нечіткий контур вінцевого відростка, біла — на ознаки остеоартрозу.","tags":[[52,52,"Сходинка суглобових поверхонь"],[64,60,"Вінцевий відросток"],[42,55,"Зміни ліктьової кістки"]],"w":500,"h":637,"file":"diagnostics/r17.webp","author":"Uwe Gille","source":"https://commons.wikimedia.org/wiki/File:Elbowdysplasia-dog.jpg","terms":"CC BY-SA 3.0"},
{"id":"r10","name":"Медіальний вивих надколінка","group":"Кінцівки","animal":"Собака","method":"Бішон фрізе · Вентродорсальна проєкція","note":"Порівняйте положення надколінків відносно блоків стегнових кісток. Ліворуч у тварини, з боку мітки L, надколінок помітно зміщений до серединної площини.","tags":[[66,60,"Лівий надколінок"],[23,62,"Правий надколінок"]],"w":1162,"h":1600,"file":"diagnostics/r10.webp","author":"Corak80","source":"https://commons.wikimedia.org/wiki/File:Canine_medial_patellar_luxation_-_ventrodorsal_radiograph.png","terms":"CC BY-SA 4.0"},
{"id":"r44","name":"Колінний суглоб після операції TTA","group":"Кінцівки","animal":"Собака","method":"Лабрадор-ретривер · Каудокраніальна проєкція","note":"Після розриву краніальної хрестоподібної зв’язки виконано висування горбистості великогомілкової кістки. Знайдіть металеву вставку в ділянці остеотомії та пластину з гвинтами вздовж гребеня кістки.","tags":[[49,32,"Вставка в ділянці остеотомії"],[39,54,"Пластина з гвинтами"]],"w":500,"h":897,"file":"diagnostics/r44.webp","author":"Corak80","source":"https://commons.wikimedia.org/wiki/File:Tibial_tuberosity_advancement_in_a_dog_-_postoperative_caudocranial_radiograph.png","terms":"CC BY-SA 4.0"},
{"id":"k22","name":"Преаксіальна полідактилія","group":"Кінцівки","animal":"Кіт","method":"Мейн-кун · Кисті та стопи","note":"На нижній парі знімків простежте фаланги додаткових пальців із медіального боку кистей. У цієї тварини по шість пальців на грудних кінцівках і по чотири на тазових.","tags":[[43,75,"Медіальний край правої кисті"],[65,78,"Медіальний край лівої кисті"]],"w":800,"h":533,"file":"diagnostics/k22.webp","author":"Sharon Otten-Boult","source":"https://commons.wikimedia.org/wiki/File:Pr%C3%A4axiale_Polydaktylie_Maine_Coon_Katze-2.jpg","terms":"CC BY-SA 3.0"},
{"id":"h1","name":"Ламініт у коня","group":"Кінцівки","animal":"Кінь","method":"Копито · Бічна проєкція","note":"Порівняйте нахил дорсальної поверхні копитової кістки з напрямком прямолінійної мітки вздовж стінки копита. Зверніть увагу на відстань від верхівки кістки до підошви.","tags":[[25,34,"Мітка вздовж стінки копита"],[42,65,"Копитова кістка"],[25,89,"Верхівка копитової кістки"]],"w":800,"h":578,"file":"diagnostics/h1.webp","author":"Frieda (імовірне авторство)","source":"https://commons.wikimedia.org/wiki/File:Laminitic.jpg","terms":"Public domain"},
{"id":"d16","name":"Кисть правої грудної кінцівки","group":"Кінцівки","animal":"Собака","method":"Голдендудль · 2 роки","note":"Від зап’ястка простежте кожну п’ясткову кістку до відповідного пальця. Порівняйте довжину середніх і крайніх пальців.","tags":[[55,30,"Зап’ясток"],[49,52,"П’ясток"],[46,79,"Фаланги"]],"w":269,"h":773,"file":"diagnostics/d16.jpg","author":"Bahnsen","source":"https://commons.wikimedia.org/wiki/File:Dogs_paw_y-ray_ap.jpg","terms":"CC BY 4.0"},
{"id":"d21","name":"Перелом гомілки до репозиції","group":"Кінцівки","animal":"Собака","method":"Цуценя · Дві проєкції","note":"На обох знімках простежте переривання кортикального шару великогомілкової та малогомілкової кісток. Порівняйте положення уламків до та після репозиції.","tags":[[20,24,"Зона перелому"],[77,27,"Уламок"]],"w":1750,"h":1313,"file":"diagnostics/d21.webp","author":"Fourrure ( http://www.boulesdefourrure.fr )","source":"https://commons.wikimedia.org/wiki/File:Fracture_tibia%2Bfibula.jpg","terms":"CC BY-SA 2.0","compare":"r20"},
{"id":"r20","name":"Перелом гомілки після репозиції","group":"Кінцівки","animal":"Собака","method":"Цуценя · Дві проєкції","note":"Зіставте положення уламків великогомілкової кістки зі знімком до репозиції. Простежте вісь кістки у двох проєкціях. На цьому етапі лінія перелому ще помітна.","tags":[[23,43,"Зона репозиції збоку"],[75,45,"Зона репозиції у другій проєкції"]],"w":960,"h":720,"file":"diagnostics/r20.webp","author":"Fourrure ( http://www.boulesdefourrure.fr )","source":"https://commons.wikimedia.org/wiki/File:Fracture_tibia%2Bfibula_r%C3%A9duite.jpg","terms":"CC BY-SA 2.0","compare":"d21"},
{"id":"r15","name":"Вроджена вада другого шийного хребця","group":"Голова та хребет","animal":"Собака","method":"Родезійський риджбек · Бічна проєкція","note":"Від основи черепа простежте шийний відділ хребта. Зустрічні стрілки вказують на ділянку звуження хребтового каналу в каудальній частині осьового хребця.","tags":[[48,36,"Ділянка звуження каналу"],[16,26,"Череп"]],"w":960,"h":655,"file":"diagnostics/r15.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:DogAxisMalformation.jpg","terms":"CC BY-SA 3.0"},
{"id":"x18","name":"Череп у двох проєкціях","group":"Голова та хребет","animal":"Кіт","method":"Сіамський кіт","note":"Знайдіть очні ямки та нижню щелепу на обох знімках. Простежте, як на бічному зображенні накладаються парні кістки.","tags":[[35,47,"Ділянка очної ямки"],[76,49,"Лицевий відділ"]],"w":960,"h":600,"file":"diagnostics/X18.jpg","author":"Santamarcanda","source":"https://commons.wikimedia.org/wiki/File:Head%C2%B4s_cat_radiography.jpg","terms":"CC BY-SA 4.0"},
{"id":"k12","name":"Резорбція зуба 307","group":"Стоматологія","animal":"Кіт","method":"Ліва нижня щелепа · Внутрішньоротовий знімок","note":"Знайдіть третій премоляр — перший щічний зуб у цьому фрагменті зліва. Простежте його контур від коронки до коренів. Порівняйте з однойменним зубом праворуч у цієї ж тварини.","tags":[[29,16,"Ділянка зуба 307"],[45,36,"Сусідній премоляр"]],"w":960,"h":906,"file":"diagnostics/k12.webp","author":"Corak80","source":"https://commons.wikimedia.org/wiki/File:Feline_tooth_resorption_-_dental_radiograph_of_the_left_mandibular_third_premolar_(307).png","terms":"CC BY-SA 4.0","compare":"k13"},
{"id":"k13","name":"Резорбція зуба 407","group":"Стоматологія","animal":"Кіт","method":"Права нижня щелепа · Внутрішньоротовий знімок","note":"Почніть із правого краю зубного ряду на зображенні. Оцініть, де втрачається чіткість контуру третього премоляра. За системою Тріадана перша цифра 4 означає праву половину нижньої щелепи постійного прикусу.","tags":[[70,23,"Ділянка зуба 407"],[51,43,"Сусідній премоляр"]],"w":960,"h":943,"file":"diagnostics/k13.webp","author":"Corak80","source":"https://commons.wikimedia.org/wiki/File:Feline_tooth_resorption_-_dental_radiograph_of_the_right_mandibular_third_premolar_(407).png","terms":"CC BY-SA 4.0","compare":"k12"},
{"id":"r42","name":"Грудна клітка собаки збоку","group":"Грудна клітка","animal":"Собака","method":"Бічна проєкція","note":"Простежте повітряний стовп трахеї до основи серця. Знайдіть купол діафрагми й порівняйте форму серцевої тіні з її виглядом у вентродорсальній проєкції.","tags":[[39,62,"Серцева тінь"],[69,50,"Діафрагма"]],"w":960,"h":709,"file":"diagnostics/r42.webp","author":"Ophélie TISSIER","source":"https://commons.wikimedia.org/wiki/File:Radiographie_thoracique_chien.jpg","terms":"CC BY-SA 4.0","compare":"r43"},
{"id":"r43","name":"Грудна клітка собаки у прямій проєкції","group":"Грудна клітка","animal":"Собака","method":"Вентродорсальна проєкція","note":"Знайдіть грудні хребці вздовж серединної лінії. Порівняйте прозорість легеневих полів обабіч серцевої тіні й простежте дуги ребер.","tags":[[50,48,"Серцева тінь"],[24,63,"Легеневе поле"]],"w":500,"h":657,"file":"diagnostics/r43.webp","author":"Ophélie TISSIER","source":"https://commons.wikimedia.org/wiki/File:Radiographie_thoracique_ventro-dorsale.jpg","terms":"CC BY-SA 4.0","compare":"r42"},
{"id":"r8","name":"Збільшення серцевої тіні","group":"Грудна клітка","animal":"Собака","method":"Права бічна проєкція","note":"Оцініть, яку частину грудної порожнини займає серцева тінь. У собаки описано ознаки дилатаційної кардіоміопатії. Самого збільшення тіні для такого висновку недостатньо.","tags":[[56,61,"Збільшена серцева тінь"],[71,43,"Легеневе поле"]],"w":960,"h":1011,"file":"diagnostics/r8.webp","author":"Corak80","source":"https://commons.wikimedia.org/wiki/File:Canine_dilated_cardiomyopathy_phenotype_-_right_lateral_thoracic_radiograph.png","terms":"CC BY-SA 4.0","compare":"r42"},
{"id":"k27","name":"Асиметрія прозорості легеневих полів","group":"Грудна клітка","animal":"Кіт","method":"Грудна клітка · Дорсовентральна проєкція","note":"Порівняйте обидва боки на одному рівні. Праворуч у тварини, з боку мітки D, легеневе поле світліше, а межу серцевої тіні простежити складніше. Що змінилося порівняно з протилежним боком?","tags":[[60,32,"Підвищена рентгенівська щільність"],[39,32,"Протилежне легеневе поле"]],"w":1281,"h":1600,"file":"diagnostics/k27.webp","author":"Anja","source":"https://commons.wikimedia.org/wiki/File:Radio_thoracique_chat_-_l%C3%A9sion_pulmonaire.jpg","terms":"CC BY-SA 4.0","compare":"x30"},
{"id":"r51","name":"Травматичний розрив діафрагми","group":"Грудна клітка","animal":"Собака","method":"Грудна клітка · Бічна проєкція","note":"Спробуйте простежити діафрагму від хребта до груднини. Зверніть увагу, де її контур втрачається серед тіней м’яких тканин. Зіставте з оглядовим знімком грудної клітки собаки.","tags":[[36,59,"Ділянка нечіткого контуру"],[50,38,"Повітряна легенева тканина"]],"w":1600,"h":1200,"file":"diagnostics/r51.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Zwerchfellruptur_Hund.jpg","terms":"CC BY-SA 3.0","compare":"r42"},
{"id":"x30","name":"Органи грудної порожнини","group":"Грудна клітка","animal":"Кіт","method":"Бічна проєкція","note":"Знайдіть ребра, тінь серця та дугоподібний контур діафрагми. Повітря в легенях зумовлює темніше тло навколо серця.","tags":[[48,63,"Тінь серця"],[66,48,"Легеневе поле"]],"w":960,"h":679,"file":"diagnostics/X30.jpg","author":"Dr Tissier","source":"https://commons.wikimedia.org/wiki/File:Radiographie_thoracique_chez_un_chat.jpg","terms":"CC BY-SA 4.0"},
{"id":"d34","name":"Розширення стравоходу","group":"Грудна клітка","animal":"Собака","method":"Ірландський сетер · Бічна проєкція","note":"Знайдіть заповнений газом розширений стравохід під хребтом. Зверніть увагу на зміщення тіні серця в бік груднини.","tags":[[58,36,"Розширений стравохід"],[59,71,"Тінь серця"]],"w":1750,"h":1464,"file":"diagnostics/d34.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Megaoesophagus_dog.jpg","terms":"CC BY-SA 4.0"},
{"id":"x40","name":"Голка у стравоході","group":"Грудна клітка","animal":"Кіт","method":"Шия та грудна клітка","note":"Збільште ділянку над стрілкою. Відрізніть тонку лінійну тінь голки від ширшої ендотрахеальної трубки, розміщеної на знімку вище.","tags":[[50,56,"Ділянка стороннього тіла"]],"w":960,"h":720,"file":"diagnostics/X40.jpg","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:X-ray_Needle_swallowed_by_cat.JPG","terms":"CC BY-SA 3.0"},
{"id":"x10","name":"Ідентифікаційний мікрочип","group":"Грудна клітка","animal":"Кіт","method":"М’які тканини над хребтом","note":"Над остистими відростками знайдіть невелику видовжену рентгеноконтрастну тінь. Зверніть увагу, що мікрочип міститься в м’яких тканинах.","tags":[[50,48,"Мікрочип"]],"w":960,"h":658,"file":"diagnostics/X10.jpg","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:Feline_identifying_microchip.JPG","terms":"CC BY-SA 3.0"},
{"id":"k33","name":"Нирки до контрастування · Пряма проєкція","group":"Нирки та контрастна урографія","animal":"Кіт","method":"Хронічна ниркова недостатність","note":"Спробуйте окреслити нирки обабіч поперекових хребців. На оглядовому знімку межі органів черевної порожнини розрізняються погано. Відкрийте парний знімок після введення контрасту.","tags":[[33,37,"Ділянка проєкції нирки"],[53,39,"Поперекові хребці"]],"w":500,"h":900,"file":"diagnostics/k33.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Roentgen_Katze_CNI_AP_nativ.jpg","terms":"CC BY-SA 4.0","compare":"k32"},
{"id":"k32","name":"Нирки після контрастування · Пряма проєкція","group":"Нирки та контрастна урографія","animal":"Кіт","method":"Внутрішньовенна урографія","note":"Знайдіть дві овальні тіні обабіч хребта. Контраст підкреслив паренхіму нирок. За описом випадку, контрастування ниркових мисок під час дослідження не спостерігали.","tags":[[28,37,"Паренхіма нирки"],[63,38,"Паренхіма другої нирки"]],"w":500,"h":702,"file":"diagnostics/k32.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Roentgen_Katze_CNI_AP_Kontrast.jpg","terms":"CC BY-SA 4.0","compare":"k33"},
{"id":"k35","name":"Нирки до контрастування · Бічна проєкція","group":"Нирки та контрастна урографія","animal":"Кіт","method":"Хронічна ниркова недостатність","note":"Орієнтуючись на поперекові хребці й останні ребра, знайдіть ділянку проєкції нирок. Оцініть, чи можна розрізнити їхні контури до введення контрасту.","tags":[[52,43,"Ділянка проєкції нирок"],[42,18,"Поперекові хребці"]],"w":960,"h":653,"file":"diagnostics/k35.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Roentgen_Katze_CNI_LL_nativ.jpg","terms":"CC BY-SA 4.0","compare":"k34"},
{"id":"k34","name":"Нирки після контрастування · Бічна проєкція","group":"Нирки та контрастна урографія","animal":"Кіт","method":"Внутрішньовенна урографія","note":"Під поперековими хребцями видно світлу овальну тінь контрастованої паренхіми. Зверніть увагу, як у бічній проєкції накладаються тіні нирок. У прямій проєкції їх легше розрізнити.","tags":[[52,48,"Контрастована паренхіма"],[42,27,"Поперекові хребці"]],"w":960,"h":546,"file":"diagnostics/k34.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Roentgen_Katze_CNI_LL_Kontrast.jpg","terms":"CC BY-SA 4.0","compare":"k35"},
{"id":"a26","name":"Затримка відкладання яєць","group":"Птахи та рептилії","animal":"Черепаха","method":"Дистоція","note":"Знайдіть три овальні контури мінералізованих шкаралуп і порівняйте їх із краями панцира. Сам факт наявності яєць ще не свідчить про дистоцію. У цьому випадку її зазначив автор знімка.","tags":[[31,37,"Шкаралупа яйця"],[70,42,"Контур іншого яйця"]],"w":960,"h":1138,"file":"diagnostics/a26.webp","author":"Uwe Gille","source":"https://commons.wikimedia.org/wiki/File:Legenot-Schildkroete.jpg","terms":"CC BY-SA 4.0"},
{"id":"w13","name":"Рибальський гачок у баклана","group":"Птахи та рептилії","animal":"Баклан","method":"Ділянка входу в грудну порожнину","note":"Знайдіть яскраву дугоподібну тінь гачка поряд із шийними хребцями. Простежте його вигин. На одній проєкції накладання на кістку не доводить проникнення в неї.","tags":[[50,46,"Вигин гачка"],[50,14,"Шийні хребці"]],"w":720,"h":577,"file":"diagnostics/w13.webp","author":"Автор невідомий · Long Beach Animal Hospital","source":"https://commons.wikimedia.org/wiki/File:X-ray_of_fish_hook_stuck_in_the_crop_of_a_cormorant.jpg","terms":"Public domain"},
{"id":"w5","name":"Проковтнуті дробини у м’язовому шлунку","group":"Птахи та рептилії","animal":"Пухівка Фішера","method":"Самка · Somateria fischeri","note":"Над стрілкою знайдіть три свинцеві дробини. Не враховуйте чотири мітки у правому верхньому куті — це зовнішні зразки для порівняння розмірів.","tags":[[42,70,"Дробини в м’язовому шлунку"],[89,11,"Зразки для порівняння"]],"w":1362,"h":1600,"file":"diagnostics/w5.webp","author":"Flint, P. L., et al.","source":"https://commons.wikimedia.org/wiki/File:Lead_shotgun_pellets_in_gizzard_somateria_fischeri.jpg","terms":"Public domain"},
{"id":"w11","name":"Дріб і металеві фрагменти","group":"Птахи та рептилії","animal":"Припутень","method":"Columba palumbus","note":"Порівняйте великі округлі тіні дробин із дрібними світлими цятками в межах обведених ділянок. На збільшенні простежте розподіл фрагментів уздовж кісток.","tags":[[74,48,"Ціла дробина"],[43,43,"Дрібні металеві фрагменти"]],"w":1600,"h":1125,"file":"diagnostics/w11.webp","author":"Pain DJ, Cromie RL, Newth J, Brown MJ, Crutcher E, Hardman P, et al","source":"https://commons.wikimedia.org/wiki/File:Woodpigeon_(Columba_palumbus)_4_gunshot_numerous_small_radio-dense_fragments_Pain_2010_pigeon_ramier.png","terms":"CC BY-SA 3.0"},
{"id":"d37","name":"Кульшові суглоби в нормі","group":"Кульшові суглоби й таз","animal":"Собака","method":"Таз","note":"Порівняйте обидва суглоби. Оцініть округлість головок стегнових кісток і те, наскільки глибоко вони входять у кульшові западини. Далі відкрийте приклад дисплазії.","tags":[[36,53,"Головка стегнової кістки"],[65,52,"Головка стегнової кістки"]],"w":1750,"h":1313,"file":"diagnostics/d37.webp","author":"Joel Mills","source":"https://commons.wikimedia.org/wiki/File:Normal_canine_hips.JPG","terms":"CC BY-SA 3.0","compare":"r27"},
{"id":"d4","name":"Двобічна дисплазія кульшових суглобів","group":"Кульшові суглоби й таз","animal":"Собака","method":"Цуценя лабрадора-ретривера","note":"Порівняйте з попереднім знімком. Ліва головка стегнової кістки, яку видно праворуч на знімку, лише частково вкрита краєм кульшової западини.","tags":[[71,47,"Лівий кульшовий суглоб"],[31,51,"Правий кульшовий суглоб"]],"w":1750,"h":1313,"file":"diagnostics/d4.webp","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:Bilateral_hip_dysplasia.JPG","terms":"CC BY-SA 3.0"},
{"id":"r27","name":"Дисплазія з остеоартрозом кульшових суглобів","group":"Кульшові суглоби й таз","animal":"Собака","method":"Бретонський епаньйоль · 11 років","note":"Оцініть форму головок і товщину шийок обох стегнових кісток. Порівняйте нерівні кісткові контури з рентгенограмою кульшових суглобів у нормі.","tags":[[31,47,"Кульшовий суглоб"],[73,48,"Змінений контур головки"]],"w":960,"h":720,"file":"diagnostics/r27.webp","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:Hip_dysplasia_with_arthritis_20060122.JPG","terms":"CC BY-SA 3.0","compare":"d37"},
{"id":"d2","name":"Ендопротез кульшового суглоба","group":"Кульшові суглоби й таз","animal":"Собака","method":"Таз","note":"Праворуч на знімку видно металевий ендопротез лівого кульшового суглоба. З протилежного боку оцініть зміну форми головки стегнової кістки при остеоартрозі.","tags":[[72,50,"Ендопротез"],[26,52,"Зміна форми головки"]],"w":1750,"h":1313,"file":"diagnostics/d2.webp","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:Artificial_hip_in_dog.JPG","terms":"CC BY-SA 3.0"},
{"id":"x21","name":"Перелом таза","group":"Кульшові суглоби й таз","animal":"Кіт","method":"Таз і тазові кінцівки","note":"Почніть із крижової кістки й простежте контури правої та лівої половин таза. Порівняйте симетрію затульних отворів і положення кульшових суглобів.","tags":[[50,48,"Тазове кільце"]],"w":500,"h":651,"file":"diagnostics/X21.jpg","author":"Poowang","source":"https://commons.wikimedia.org/wiki/File:Pelvic_fracture_in_cat.jpg","terms":"CC BY-SA 4.0"},
{"id":"x24","name":"Оглядова рентгенограма живота","group":"Травна система","animal":"Кіт","method":"Права бічна проєкція","note":"Простежте газ у кишкових петлях та вміст ободової кишки під поперековими хребцями. Оцініть, як відрізняються їхні тіні.","tags":[[59,48,"Ділянка ободової кишки"]],"w":960,"h":753,"file":"diagnostics/X24.jpg","author":"Anja","source":"https://commons.wikimedia.org/wiki/File:Radio_abdominale_chat_-_LL_D_-_normale.jpg","terms":"CC BY-SA 4.0"},
{"id":"d7","name":"Стороннє тіло у шлунку","group":"Травна система","animal":"Собака","method":"Черевна порожнина","note":"Знайдіть у шлунку чітко окреслену тінь із паралельними краями. За описом автора, собака проковтнув кришку від пляшки.","tags":[[59,79,"Кришка від пляшки"]],"w":1750,"h":1313,"file":"diagnostics/d7.webp","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:Bottle_top_swallowed_by_dog.JPG","terms":"CC BY-SA 3.0"},
{"id":"d6","name":"Гостре розширення та заворот шлунка","group":"Травна система","animal":"Собака","method":"Німецька вівчарка","note":"Оцініть, яку частину черевної порожнини займає розтягнутий газом шлунок. На наступному знімку іншого собаки розгляньте положення воротаря.","tags":[[46,55,"Газ у шлунку"]],"w":1750,"h":1313,"file":"diagnostics/d6.webp","author":"Joel Mills","source":"https://commons.wikimedia.org/wiki/File:Bloat_x-ray.JPG","terms":"CC BY-SA 3.0"},
{"id":"d22","name":"Ознака подвійної бульбашки","group":"Травна система","animal":"Собака","method":"Розширення та заворот шлунка","note":"Знайдіть дві газові тіні, розділені смугою м’якотканинної щільності. На вихідному знімку підписано воротар, дванадцятипалу кишку та тіло шлунка.","tags":[[34,66,"Воротар"],[69,58,"Тіло шлунка"]],"w":1750,"h":1313,"file":"diagnostics/d22.webp","author":"Joel Mills","source":"https://commons.wikimedia.org/wiki/File:GDV_x-ray.JPG","terms":"CC BY-SA 3.0"},
{"id":"r48","name":"Заворот брижі","group":"Травна система","animal":"Собака","method":"Німецька вівчарка · Бічна проєкція","note":"Простежте кілька розширених кишкових петель, заповнених газом. Зверніть увагу на їх паралельний хід. Порівняйте розподіл газу зі знімком при завороті шлунка.","tags":[[68,71,"Паралельні петлі кишки"],[33,54,"Газ у просвіті"]],"w":960,"h":731,"file":"diagnostics/r48.webp","author":"Kalumet","source":"https://commons.wikimedia.org/wiki/File:Volvulus_mesenterialis_Roentgen.jpg","terms":"CC BY-SA 3.0","compare":"d6"},
{"id":"d5","name":"Камені сечового міхура","group":"Сечова та статева системи","animal":"Собака","method":"Черевна порожнина","note":"У каудальній частині живота знайдіть групу округлих рентгеноконтрастних утворень. Порівняйте їхню щільність із навколишніми м’якими тканинами.","tags":[[52,57,"Конкременти"]],"w":1750,"h":1313,"file":"diagnostics/d5.webp","author":"Joel Mills (Joelmills)","source":"https://commons.wikimedia.org/wiki/File:Bladder_stones_x-ray.JPG","terms":"CC BY-SA 3.0"},
{"id":"x31","name":"Вагітність кішки","group":"Сечова та статева системи","animal":"Кішка","method":"Черевна порожнина","note":"Знайдіть округлі контури черепів і простежте хребти плодів. За описом автора, на знімку п’ять плодів. Зверніть увагу на накладання кісткових тіней.","tags":[[50,37,"Ділянка проєкції плодів"]],"w":500,"h":747,"file":"diagnostics/X31.jpg","author":"Santamarcanda","source":"https://commons.wikimedia.org/wiki/File:Radiography_of_a_pregnant_cat.jpg","terms":"CC BY-SA 4.0"}
]
function initGallery(slides,prefix,dialogId,title,kind,keywords){
const lab=document.createElement('dialog')
lab.id=dialogId
lab.className='imageLab'
lab.setAttribute('aria-label',title)
lab.innerHTML=`<header><strong>${title}</strong><button aria-label="Закрити">×</button></header>
<div class="hlBody"><div class="hlChoice"><span aria-hidden="true"></span><select aria-label="Тема"></select></div>
<div class="hlChoice"><span aria-hidden="true"></span><select aria-label="${kind}"></select></div>
<h3 class="hlName"></h3><div class="hlInfo"></div>
<div class="hlStage"><div><img alt="" draggable="false"></div></div>
<div class="hlTools"><button aria-label="Зменшити">−</button><button title="Скинути масштаб">100%</button><button aria-label="Збільшити">+</button><button>Позначки</button></div>
<div class="hlKey"></div><p></p>
<button class="hlCompare" hidden></button>
<div class="hlNav"><button>‹ Назад</button><span></span><button>Далі ›</button></div>
<button class="saveItem"></button><small>Кнопки − та + змінюють масштаб фото. Натисніть відсоток, щоб повернути початковий вигляд. Збільшений знімок можна пересувати пальцем.</small>
<footer></footer></div>`
document.body.append(lab)
const q=s=>lab.querySelector(s), [group,pick]=lab.querySelectorAll('select')
const [close,minus,reset,plus,marks]=lab.querySelectorAll('button')
const [prev,next]=lab.querySelectorAll('.hlNav button')
const compare=q('.hlCompare')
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
reset.onclick=()=>{zoom(1);toggleLabels(marks.getAttribute('aria-pressed')==='true')}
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
 plane.querySelectorAll('button').forEach(b=>{b.hidden=!show;b.classList.remove('targetRing')})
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
 group.previousElementSibling.textContent=s.group
 pick.previousElementSibling.textContent=s.name
 q('.saveItem').dataset.key=prefix+'-'+s.id
 syncStars()
 q('.hlName').textContent=s.name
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
   if(s.terms)plane.querySelectorAll('button').forEach(b=>b.classList.add('targetRing'))
   scale=2.5;layout();x=(.5-a/100)*plane.offsetWidth;y=(.5-b/100)*plane.offsetHeight;layout()
  }
  plane.append(pin);key.append(text)
 })
 toggleLabels(false)
 q('p').textContent=s.note
 const other=s.compare ? slides.findIndex(v=>v.id===s.compare) : -1
 compare.hidden=other<0
 compare.textContent=other<0?'':'Порівняти · '+slides[other].name
 compare.onclick=other<0?null:()=>shift(other)
 q('.hlNav span').textContent=(i+1)+' / '+slides.length
 const credit=q('footer')
 const source=document.createElement('a'),license=document.createElement('a')
 for(const link of [source,license]){link.target='_blank';link.rel='noopener'}
 source.textContent=s.author?'Wikimedia Commons':'Veterinary Histology · The Ohio State University'
 source.href=s.source||('https://ohiostate.pressbooks.pub/vethisto/chapter/'+s.chapter+'/#'+(s.lesson?'h5p-iframe-'+s.lesson:'attachment_'+s.id))
 if(s.terms){
  if(s.terms.startsWith('CC ')){
   license.textContent=s.terms
   license.href='https://creativecommons.org/licenses/'+s.terms.slice(3).toLowerCase().replace(' ','/')+'/'
  }else{
   license.textContent=s.terms==='Public domain'?'Суспільне надбання':'Використання із зазначенням авторства'
   license.href=s.source+'#Licensing'
  }
  source.title=decodeURIComponent(s.source.split('/File:')[1]).replaceAll('_',' ')
  credit.replaceChildren(s.author,' · ',source,' · ',license,document.createElement('br'),
   s.file.endsWith('.webp')?'Знімок адаптовано для вебперегляду (WebP). ':'',
   'Навчальні позначки та пояснення додано музеєм.')
 }else{
 license.textContent=!s.author?'CC BY-NC 4.0':s.lic==='CC0'?'CC0 1.0':'CC BY-SA '+s.lic.replace('/de',' DE')
 license.href='https://creativecommons.org/'+(!s.author?'licenses/by-nc/4.0/':s.lic==='CC0'?'publicdomain/zero/1.0/':'licenses/by-sa/'+s.lic+'/')
  credit.replaceChildren(s.author||'© 2017 Ryan Jennings & Christopher Premanandan',' · ',source,' · ',license,document.createElement('br'),s.file.endsWith('.webp')?'Фото адаптовано для вебперегляду (WebP). ':'Фото без змін. ','Українські пояснення додано музеєм.')
 }
 zoom(1)
}
function shift(i){
 display((i+slides.length)%slides.length)
 history.replaceState(null,'','#'+prefix+'-'+slides[index].id)
 lab.scrollTop=0
}
group.onchange=()=>shift(slides.findIndex(s=>s.group===group.value))
pick.onchange=()=>shift(Number(pick.value))
prev.onclick=()=>shift(index-1);next.onclick=()=>shift(index+1)
close.onclick=()=>lab.close()
q('.saveItem').onclick=()=>toggleSaved(prefix+'-'+slides[index].id)
lab.onclose=()=>{if(!lab.open&&location.hash.startsWith('#'+prefix+'-'))history.replaceState(null,'','#home')}
window.addEventListener('popstate',()=>{if(lab.open&&!location.hash.startsWith('#'+prefix+'-'))lab.close()})
slides.forEach((s,i)=>add(prefix+'-'+s.id,s.name,title,[title,kind,keywords,s.method,s.group,s.latin,s.animal,s.note].join(' '),()=>{
 lab.showModal();display(i);lab.scrollTop=0
}))
$('#'+prefix+'-home').onclick=()=>openItem(db.find(o=>o.id===prefix+'-'+slides[index].id))
const nav=document.createElement('button')
nav.textContent=title;nav.onclick=()=>$('#'+prefix+'-home').click();$('#links').append(nav)
}

initGallery(slides,'hist','microscope','Гістологія','Гістопрепарат','')
initGallery(pathSlides,'path','pathSlides','Патогістологія','Мікропрепарат','патогістологічні мікропрепарати патогістологія гістопрепарат')
initGallery(xraySlides,'xray','radiographs','Рентгенологія','Рентгенограма','рентгенівські знімки рентгенограми рентгенографія x-ray')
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
function toggleSaved(id){if(fav.has(id))fav.delete(id);else fav.add(id);try{localStorage.vetSaved=JSON.stringify([...fav])}catch{}syncStars()}
function syncStars(){
 for(const b of all('.saveItem')){const active=fav.has(b.dataset.key);b.textContent=active?'★ В обраному':'☆ До обраного';b.setAttribute('aria-pressed',String(active))}
}
for(const el of all('.spec,.utad-spec')){
 const b=document.createElement('button');b.className='saveItem';b.dataset.key=el.id
 b.onclick=()=>{toggleSaved(el.id)}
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
for(const selector of ['#organTabs','#ency-results']){
 const target=document.querySelector(selector)
 if(!target)continue
 const update=()=>target.querySelectorAll(selector==='#ency-results'?'button small':'button').forEach(decorate)
 update()
 new MutationObserver(update).observe(target,{childList:true})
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
