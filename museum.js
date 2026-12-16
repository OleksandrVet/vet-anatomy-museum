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
rows5.forEach(x=>add('e'+x[1],x[1],'Енциклопедія',x.join(' '),()=>{
 $('#portal-ency').click();$('#ency-cat').selectedIndex=0;$('#ency-letters button').click();fill('#ency-q',x[1]);$('#ency-results').scrollIntoView({behavior:'instant'})
}))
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
 show(db.filter(x=>keys.some(k=>['cor','ren'].includes(k)?x.words.split(/[^a-z]+/).includes(k):x.words.includes(k))).sort((a,b)=>Number(keys.includes(b.title.toLowerCase()))-Number(keys.includes(a.title.toLowerCase()))))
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
 try{localStorage.vetLast=id}catch{}
 if(location.hash!=='#'+encodeURIComponent(id))history.pushState(null,'','#'+encodeURIComponent(id))
 resume(id)
}
function openItem(item){
 route.hidden=true;restoring=true;item.go();restoring=false;remember(item.id)
}
function resume(id){
 const item=db.find(x=>x.id===id),door=doors.find(d=>d.id===id)
 if(!item&&!door)return
 $('#resume').hidden=false;$('#resume b').textContent=item?.title||door.querySelector('b').textContent
 $('#resume').onclick=()=>item?openItem(item):door.click()
}
try{resume(localStorage.vetLast)}catch{}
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
if(location.hash)restore()
$('#up').onclick=()=>{route.hidden=true}
$('.brand').onclick=()=>{route.hidden=true}
window.addEventListener('popstate',restore)
const tour=[['spec1','Скелет коня'],['eПечінка','Функції печінки'],['utad-306','Ліпідоз печінки'],[rows6[0][3],'Скелет собаки у 3D']]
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
const today=db.filter(x=>x.section==='Анатомія'&&document.getElementById(x.id).querySelector('img'))
const daily=today[Math.floor(Date.now()/86400000)%today.length]
$('#daily b').textContent=daily.title+' →';$('#daily').onclick=()=>openItem(daily)
const terms=rows5.slice(0,5)
function shuffle(xs){const a=[...xs];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
$('#quiz').onclick=()=>{
 let n=0,score=0,questions=shuffle(terms)
 function btn(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;b.style.cssText='display:block;width:100%;margin:9px 0';hits.append(b)}
 function ask(){
 hits.replaceChildren()
 if(n===questions.length){$('#heading').textContent='Результат · '+score+' / 5';btn('Спробувати ще раз',()=>$('#quiz').click());return}
 const x=questions[n];$('#heading').textContent='Самоперевірка · '+(n+1)+' / 5'
 hits.textContent='Як латиною називається «'+x[1]+'»?'
 for(const a of shuffle(terms))btn(a[2],()=>{
 if(a===x)score++
 hits.textContent=(a===x?'Правильно! ':'Правильна відповідь — ')+x[2]+'. '+x[3];n++;btn(n===5?'Результат':'Далі →',ask)
 })
 }
 ask();if(!box.open)box.showModal()
}
function syncStars(){
 for(const b of all('.saveItem')){const active=fav.has(b.dataset.key);b.textContent=active?'★ В обраному':'☆ До обраного';b.setAttribute('aria-pressed',String(active))}
}
for(const el of all('.spec,.utad-spec')){
 const b=document.createElement('button');b.className='saveItem';b.dataset.key=el.id
 b.onclick=()=>{if(fav.has(el.id))fav.delete(el.id);else fav.add(el.id);try{localStorage.vetSaved=JSON.stringify([...fav])}catch{}syncStars()}
 el.querySelector('.info')?.append(b)
 const img=el.querySelector('.photo img')
 if(!img){const a=el.querySelector('.photo a');if(a&&a.href.includes('search='))a.textContent='Шукати фото на Wikimedia Commons ↗';continue}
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