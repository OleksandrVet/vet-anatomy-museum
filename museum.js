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
