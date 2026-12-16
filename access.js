(()=>{
const $=s=>document.querySelector(s)
const sources=document.createElement('section')
const notes=document.createElement('section')
sources.append(notes)
const bibliography=document.createElement('p')
bibliography.innerHTML='<b>Спланхнологія</b><br>König & Liebich, Veterinary Anatomy of Domestic Animals. Dyce, Sack & Wensing’s Textbook of Veterinary Anatomy. Varga, Textbook of Rabbit Medicine. <a href="https://open.lib.umn.edu/largeanimalanatomy/" target="_blank" rel="noopener">CVM Large Animal Anatomy · University of Minnesota</a>.'
notes.append(bibliography)
for(const sel of ['#v3-tabs + small','#utad-test > h2','#utad-test > p','#ency-panel > h2 + p']){
 const el=$(sel)
 if(el)notes.append(el)
}
const entries=[]
for(const el of document.querySelectorAll('.spec,.utad-spec')){
 const info=el.querySelector('.info')
 const line=document.createElement('article')
 const title=document.createElement('strong')
 title.textContent=info.querySelector('h2,h3').textContent+' · '+el.id
 line.append(title)
 const credit=el.querySelector('.utad-credit')
 if(credit){
  if(!notes.querySelector('.utad-credit'))notes.append(credit)
  else credit.remove()
 }
 for(const child of [...info.children]){
  if(child.matches('small')&&!child.textContent.includes('ЕКСПОНАТ')){
   if(child.textContent.startsWith('UTAD ·')){
    if(!notes.querySelector('.terms')){child.className='terms';notes.append(child)}
    else child.remove()
   }else line.append(child)
  }else if(child.matches('a')||child.matches('p')&&(child.querySelector('a')||child.textContent.startsWith('Оригінальна назва')))line.append(child)
 }
 if(line.children.length>1)entries.push(line)
}
for(const x of window.rows6){
 const line=document.createElement('article'),a=document.createElement('a')
 a.href='https://sketchfab.com/models/'+x[3];a.textContent=x[1]+' · '+x[4];a.target='_blank';a.rel='noopener'
 line.append(a);entries.push(line)
}
const field=document.createElement('input')
field.type='search';field.placeholder='Назва експоната';field.setAttribute('aria-label','Знайти джерело')
for(const [, ,author,url,license,terms] of Object.values(window.organPhotos).flat()){
 const line=document.createElement('article')
 for(const [label,href] of [[decodeURIComponent(url.split('File:').pop()).replaceAll('_',' '),url],[license,terms]]){
  const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener';a.textContent=label
  line.append(a)
  if(href===url)line.append(' · '+author+' · Wikimedia Commons · WebP · ')
 }
 entries.push(line)
}
sources.append(field,...entries)
field.oninput=()=>{for(const el of entries)el.hidden=!el.textContent.toLowerCase().includes(field.value.toLowerCase().trim())}
const dialog=document.createElement('dialog')
dialog.id='resources'
dialog.innerHTML='<button aria-label="Закрити">×</button><h2></h2><section></section>'
document.body.append(dialog)
dialog.querySelector('button').onclick=()=>dialog.close()
function show(label,body){
 dialog.querySelector('h2').textContent=label
 dialog.querySelector('section').replaceChildren(body)
 dialog.showModal();dialog.scrollTop=0
}
$('#credits').onclick=()=>show('Джерела та авторство',sources)
const offline=document.createElement('section')
offline.innerHTML='<h3 role="status"></h3><p>Без інтернету доступні описи, пошук, енциклопедія, обране й вбудовані ілюстрації. Для зовнішніх фотографій та обертання 3D-моделей потрібен інтернет.</p><p>Встановлення не обов’язкове. Музей можна відкрити за збереженим посиланням.</p>'
let installed=false
const installButton=$('#installMuseum')
function updateInstall(){
 const ready=Boolean(window.vetInstallRequest)
 installButton.textContent=ready?'Установити застосунок ✓':'Установити застосунок'
 const help=dialog.querySelector('#installHelp')
 if(!dialog.open||!help)return
 if(installed){help.textContent='VetMuseum уже встановлено.';return}
 if(!ready)return
 const action=document.createElement('button')
 action.style.cssText='float:none;position:static;width:100%;margin:16px 0'
 action.textContent='Установити VetMuseum'
 action.onclick=()=>{dialog.close();installButton.click()}
 help.replaceChildren(action)
}
window.addEventListener('vetinstallready',()=>{installed=false;updateInstall()})
window.addEventListener('appinstalled',()=>{window.vetInstallRequest=null;installed=true;updateInstall()})
updateInstall()
$('#installMuseum').onclick=async()=>{
 const help=document.createElement('div')
 if(installed||matchMedia('(display-mode: standalone)').matches||navigator.standalone){
  help.textContent=installed?'VetMuseum уже встановлено.':'Музей уже відкрито як застосунок.'
 }else{
  if(window.vetInstallRequest){
   const event=window.vetInstallRequest
   window.vetInstallRequest=null
   updateInstall()
   try{await event.prompt();return}catch{}
  }
  help.id='installHelp'
  const ua=navigator.userAgent
  if(/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
   help.innerHTML='<p>У Safari натисніть «Поділитися» → «На початковий екран». Якщо є перемикач «Відкривати як вебзастосунок», увімкніть його. Натисніть «Додати».</p>'
  }else if(/Android/i.test(ua)){
   help.innerHTML='<p>У Chrome натисніть ⋮ → «Додати на головний екран» → «Установити». Якщо доступний лише ярлик, можна додати його.</p><p><a href="install.html">Інший варіант — APK для Android</a></p>'
  }else{
   help.innerHTML='<p>У Chrome або Edge натисніть значок встановлення в адресному рядку, якщо він доступний. Також можна відкрити меню браузера й вибрати встановлення сайту як застосунку.</p>'
  }
 }
 show('Установити застосунок',help)
}
const status=offline.querySelector('h3')
status.textContent='Зберігаємо музей на пристрої…'
$('#offline').onclick=()=>show('Офлайн-доступ',offline)
async function start(){
 try{
  await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
  await navigator.serviceWorker.ready
  status.textContent='Готово до роботи офлайн'
  $('#offline').textContent='Офлайн-доступ ✓'
 }catch{
  status.textContent='Зберегти музей не вдалося. Перевірте інтернет і вільне місце, потім оновіть сторінку.'
 }
}
start()
const frame=$('#v3-frame')
const notice=document.createElement('p')
notice.textContent='Для перегляду 3D-моделі підключіться до інтернету.'
frame.before(notice)
function connection(){
 document.body.classList.toggle("isOffline",!navigator.onLine)
 notice.hidden=navigator.onLine
 frame.hidden=!navigator.onLine
 $('#v3-source').hidden=!navigator.onLine
 if(navigator.onLine&&frame.hasAttribute('src'))frame.src=frame.src
}
connection()
window.addEventListener('online',connection)
window.addEventListener('offline',connection)
})()
