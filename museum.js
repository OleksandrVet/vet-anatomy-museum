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
const plates={
skeleton:'M12 40L6 38 10 31 22 21Q32 18 32 28L24 32 18 40Z M14 35L19 35M25 26h1 M32 24Q39 24 47 39Q62 43 81 39L93 42Q102 46 103 62L109 68M30 29L44 44 50 46 48 39M43 42L38 53 44 56 40 69 41 82 36 85H43L44 70 48 57 44 56M48 58L52 68 55 81H60L58 78M52 42Q45 60 55 61Q71 59 75 41M56 43Q51 52 56 60M61 43Q58 50 60 58M66 43Q65 50 65 55M71 42L70 51M80 40L76 48 86 51 94 44 90 40M85 51L78 60 88 70 86 81 81 85H89L91 70 82 60 89 50M92 48L88 59 98 68 97 80H102L100 77',
skull:'M23 42Q17 24 37 19Q55 14 69 29L83 46 97 68 92 77 82 75 76 69 61 65 49 54 36 54 27 47Z M32 37C30 25 50 23 50 36C50 48 34 48 32 37ZM55 34L67 48 83 57M89 62L85 70 92 70ZM34 50Q29 64 45 68L79 82 90 81 91 77M45 54L47 64 73 75M54 59L52 65M60 63L58 68M65 65L64 70M71 67L70 72M26 28L20 20 31 23M55 43L60 51 54 50Z',
extinct:'M19 47Q20 24 47 21L73 26 95 40 99 50 95 55 67 51 52 56 41 53 29 59ZM32 38Q34 23 46 31Q52 40 40 46Q31 46 32 38ZM55 34L63 45 79 46Q68 33 55 34ZM85 42L91 45 86 46ZM29 59Q38 77 63 78L91 76 96 70 65 70 44 60 40 55M51 55L56 63 59 54 64 62 67 52 72 61 76 53 81 60 84 54 89 61 92 55M60 68L62 64 66 70 71 64 74 70 80 64 83 70 89 65 92 70',
bone:'M33 60Q46 53 65 30C61 14 82 9 85 24C102 22 104 45 85 44Q67 53 50 73C54 90 32 94 30 78C14 80 12 58 33 60ZM37 64Q55 51 69 34M46 71L55 60M72 25Q75 20 79 24M25 69Q25 65 31 66M84 37L89 35',
muscle:'M20 76L31 61C37 33 62 34 78 24L89 14 98 23 86 36C77 53 79 72 47 76L30 86ZM31 61L47 76M78 24L86 36M34 64Q46 44 80 27M38 68L82 30M43 72Q67 58 84 33M26 77L34 68M86 24L92 18M49 69L67 56'
}
function plate(name){
 return '<svg aria-hidden="true" viewBox="0 0 116 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="58" cy="50" r="47" opacity=".3"/><path d="'+plates[name]+'" stroke-width="'+(name==='skeleton'?1.9:2.3)+'"/></svg>'
}
document.querySelectorAll('[data-plate]').forEach(el=>el.innerHTML=plate(el.dataset.plate))
const symbols=[
[/Серце|судин/i,'M12 21L4 13C-2 6 7 1 12 7C17 1 26 6 20 13ZM4 12H9L11 9 13 15 15 12H20'],
[/Нерв|Голова/i,'M12 5C10 1 5 3 5 7C1 8 1 14 4 15C3 21 10 23 12 19C14 23 21 21 20 15C23 14 23 8 19 7C19 3 14 1 12 5V19M5 7L8 9M4 15L8 14M19 7L16 9M20 15L16 14'],
[/Ротов|зуб/i,'M12 5C4 0 1 6 5 12L7 20Q9 23 10 17Q12 10 14 17Q15 23 17 20L19 12C23 6 20 0 12 5L15 7'],
[/шлунков|Селезін/i,'M3 17C3 9 13 11 16 5C21 0 24 12 17 14L7 20Q3 21 3 17Z'],
[/шлун|Сичуг|Рубець|Стравох/i,'M9 2V7Q12 11 14 6C23 1 25 19 13 19Q6 16 6 22H3Q3 14 9 14Q12 14 6 8V2'],
[/Сітка/i,'M8 3H16L21 12 16 21H8L3 12ZM8 3L10 8H14L16 3M10 8L8 13 12 16 16 13 14 8M3 12L8 13M16 13L21 12M12 16V21'],
[/киш/i,'M5 3V6H17A4 4 0 0 1 17 14H8A2 2 0 0 0 8 18H16V22M3 12Q3 10 6 10H15'],
[/печін/i,'M3 9Q4 3 18 6Q25 8 18 13L11 14 5 19Q1 19 3 9ZM13 6L11 14'],
[/лег|плевр|дих/i,'M12 2V10L7 14M12 10L17 14M9 7Q3 6 2 18Q2 22 10 18L9 7M15 7Q21 6 22 18Q22 22 14 18L15 7'],
[/трахе/i,'M9 2V12L3 18 6 21 12 15 18 21 21 18 15 12V2ZM9 6H15M9 9H15'],
[/нир/i,'M15 4C4 -1 0 18 8 20C15 22 15 15 12 13Q11 10 15 11C21 11 20 5 15 4ZM13 12Q20 12 19 22'],
[/Сеч/i,'M3 2L6 10M21 2L18 10M10 22V18C0 13 6 6 12 6C18 6 24 13 14 18V22'],
[/Матка|Жіноч|Яєчник/i,'M10 22V16Q9 11 4 10Q0 8 3 4Q7 1 12 8Q17 1 21 4Q24 8 20 10Q15 11 14 16V22M5 7H6M18 7H19'],
[/Чолов|Сім’я/i,'M13 11L21 3M14 3H21V10M15 15A6 6 0 1 1 3 15A6 6 0 1 1 15 15'],
[/Щитоп|Тимус/i,'M10 10Q2 -2 3 12Q3 24 10 15H14Q21 24 21 12Q22 -2 14 10ZM10 3H14'],
[/м’яз/i,'M2 19L5 14Q6 8 14 5L19 2 22 5 19 10Q16 18 10 19L5 22ZM5 14L10 19M14 5L19 10M8 16L16 8'],
[/кіст|кінців/i,'M7 15L15 7C13 2 19 1 19 5C23 5 22 11 17 9L9 17C11 22 5 23 5 19C1 19 2 13 7 15Z'],
[/Око/i,'M2 12Q12 -2 22 12Q12 26 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12'],
[/Вухо/i,'M5 10C5 0 20 0 19 10Q19 13 15 16Q10 26 7 18M9 10Q10 5 14 8Q16 10 11 14'],
[/Шкір/i,'M3 9Q7 6 12 9T21 9V20H3ZM3 14H21M7 3L10 11M15 3L18 11'],
[/росту/i,'M4 20V3M4 20H21M8 15L13 10 16 12 21 5M16 5H21V10'],
[/Зрощен/i,'M14 12A6 6 0 1 1 2 12A6 6 0 1 1 14 12M22 12A6 6 0 1 1 10 12A6 6 0 1 1 22 12'],
[/Студент/i,'M2 9L12 4 22 9 12 14ZM6 12V17Q12 21 18 17V12M22 9V17'],
[/Викладач/i,'M3 4H21V16H3ZM12 16V22M8 10H16'],
[/Дослідж|Лаборат/i,'M9 3H15M10 3V10L4 20H20L14 10V3M8 14H16'],
[/Клініч|Хірур/i,'M9 3H15V9H21V15H15V21H9V15H3V9H9Z'],
[/Екскурс/i,'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M17 7L10 10 7 17 14 14Z'],
[/Вихов|Книжка/i,'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20'],
[/лімф|залоз/i,'M9 6A3 3 0 1 1 3 6A3 3 0 1 1 9 6M21 6A3 3 0 1 1 15 6A3 3 0 1 1 21 6M15 18A3 3 0 1 1 9 18A3 3 0 1 1 15 18M7 9L12 15 17 9'],
[/./,'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z']
]
function decorate(el){
 if(el.querySelector('.museum-mark'))return
 const match=symbols.find(([re])=>re.test(el.textContent))
 if(match)el.insertAdjacentHTML('afterbegin','<svg class="museum-mark" aria-hidden="true" viewBox="0 0 24 24"><path d="'+match[1]+'"/></svg>')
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
