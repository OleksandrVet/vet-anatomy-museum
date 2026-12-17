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
for(const [, ,author,url,license,terms] of [...Object.values(window.organPhotos).flat(),...[["", "", "Dave Russ", "https://commons.wikimedia.org/wiki/File:BLW_Cyclopian_Pig.jpg", "CC BY-SA 2.0 uk", "https://creativecommons.org/licenses/by-sa/2.0/uk/deed.en"], ["", "", "Uwe Gille", "https://commons.wikimedia.org/wiki/File:Bradygnathia-superior-rabbit.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "Cgoodwin", "https://commons.wikimedia.org/wiki/File:Parrot_mouth_horse.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "Joelmills at English Wikipedia", "https://commons.wikimedia.org/wiki/File:Bilateral_hip_dysplasia.JPG", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/"], ["", "", "Uwe Gille", "https://commons.wikimedia.org/wiki/File:Elbowdysplasia-dog.jpg", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/"], ["", "", "Mosher et al., PLoS Genetics (2007)", "https://commons.wikimedia.org/wiki/File:MyostatinMutantWhippet.jpg", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5"]],...[["", "", "United States Fish & Wildlife Service", "https://commons.wikimedia.org/wiki/File:Amphibian_hemimelia.jpg", "Public domain", "https://creativecommons.org/publicdomain/mark/1.0/"], ["", "", "Hans5400", "https://commons.wikimedia.org/wiki/File:Schistosoma_reflexum.JPG", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "Anne Jea.", "https://commons.wikimedia.org/wiki/File:Two_headed_calf_at_Mus%C3%A9e_Fragonard.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"], ["", "", "Joel Mills", "https://commons.wikimedia.org/wiki/File:Cleft_lip_adult_dog.JPG", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/"], ["", "", "Bobjgalindo", "https://commons.wikimedia.org/wiki/File:A_white_paw,_Polydactyl_cat.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"], ["", "", "Ventus55", "https://commons.wikimedia.org/wiki/File:Doppelkopf-Schlange.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"]],...[["", "", "Nikita Karasik", "https://commons.wikimedia.org/wiki/File:Baby_quail_without_eyeballs.JPG", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"], ["", "", "Joel Mills", "https://commons.wikimedia.org/wiki/File:Cleft_lip_in_boxer.JPG", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/"], ["", "", "G S Palmer", "https://commons.wikimedia.org/wiki/File:Jersey_heifer_with_wry_nose.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "Buitkamp et al., BMC Veterinary Research, DOI 10.1186/1746-6148-4-39", "https://commons.wikimedia.org/wiki/File:Arachnomelia.jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"], ["", "", "メルビル", "https://commons.wikimedia.org/wiki/File:Coturnix_japonica_with_leg_Malformation.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"], ["", "", "Thesupermat", "https://commons.wikimedia.org/wiki/File:Malformation_membre_post%C3%A9rieur_droit_veau_mort_n%C3%A9-003.JPG", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/"], ["", "", "Sailko", "https://commons.wikimedia.org/wiki/File:Accademia_dei_fisiocritici,_vitelli_siamesi,_bos_taurus,_imbalsamati.JPG", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0"], ["", "", "Sailko", "https://commons.wikimedia.org/wiki/File:Accademia_dei_fisiocritici,_vitelli_siamesi,_bos_taurus,_scheletro.JPG", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0"], ["", "", "Dave Russ", "https://commons.wikimedia.org/wiki/File:BLW_Fallow_Deer_(Siamese_twins).jpg", "CC BY-SA 2.0 uk", "https://creativecommons.org/licenses/by-sa/2.0/uk/deed.en"], ["", "", "National Museum of  Health and Medicine", "https://commons.wikimedia.org/wiki/File:Conjoined_twins_in_turtles_(Reeve_084388-1),_National_Museum_of_Health_and_Medicine_(3300087122).jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"], ["", "", "Bj.schoenmakers", "https://commons.wikimedia.org/wiki/File:Goat,_conjoined_twins_skeleton,_Naturalis,_Leiden,_the_Netherlands.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"], ["", "", "Joel Mills", "https://commons.wikimedia.org/wiki/File:Inguinal_cryptorchid_1.JPG", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/"]],...[["", "", "Kiwiev", "https://commons.wikimedia.org/wiki/File:Two_headed_calf.JPG", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"], ["", "", "Olli Niemitalo", "https://commons.wikimedia.org/wiki/File:A_stuffed_chick_with_two_beaks_and_three_eyes.jpg", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"], ["", "", "Молли", "https://commons.wikimedia.org/wiki/File:Museum_of_Natural_History_in_Nicosia_-_Two-headed_Lamb.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"], ["", "", "Kim, Hyun-tae", "https://commons.wikimedia.org/wiki/File:Elaphe_anomala_5772382.jpg", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0"], ["", "", "Momotarou2012", "https://commons.wikimedia.org/wiki/File:Two-headed_Snake_Specimen.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "LiPollis (talk)", "https://commons.wikimedia.org/wiki/File:Polydactyl_Cat_Paws_Front.JPG", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "Cgoodwin", "https://commons.wikimedia.org/wiki/File:Deformed_steer_(1).JPG", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"], ["", "", "Peter Maas", "https://commons.wikimedia.org/wiki/File:Zanzibar_Natural_History_Museum_-_Six-legged_goats.JPG", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0"]]]){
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
const about=document.createElement('section')
about.id='museum-story'
about.innerHTML=`
<div class="author-intro"><img width="72" height="80" src="emblem.svg" alt=""><h3>Віртуальний музей анатомії тварин та патологічної анатомії</h3><em>Від анатомічної структури до клінічного мислення</em></div>
<p>Музей створено для студентів і викладачів ветеринарної медицини. Тут можна розглянути будову органа, порівняти його в різних видів тварин і з’ясувати, як він змінюється під час захворювання.</p>
<h3>Наша місія</h3>
<p>Допомогти майбутнім фахівцям зрозуміти зв’язок між будовою та функцією органів, навчитися розпізнавати патологічні зміни й обґрунтовувати свої висновки.</p>
<h3>Експозиції музею</h3><div id="story-rooms"></div>
<h3>Як навчатися в музеї</h3>
<p>Спробуйте простежити шлях від норми до патології. Розгляньте печінку у спланхнології, знайдіть її функції в енциклопедії, а потім відкрийте препарат «Ліпідоз печінки». Як змінився колір органа? Які ще ознаки варто перевірити, перш ніж робити висновок?</p>
<p>Такі порівняння розвивають клінічне мислення, навички морфологічного аналізу та допомагають засвоїти українські й латинські терміни. Викладач може провести екскурсію на занятті, а студент — зберегти добірку експонатів для самостійної роботи.</p>
<h3>Цифрові можливості</h3>
<p>На телефоні, планшеті й комп’ютері можна шукати експонати, збільшувати фото й обертати 3D-моделі. Частина колекції доступна офлайн. Для зовнішніх фото та інтерактивних моделей потрібен інтернет.</p>
<h3>Гуманність та відповідальність</h3>
<p>Цифрова колекція доповнює практичні заняття. Повторне вивчення тих самих препаратів може зменшити потребу в біологічному матеріалі відповідно до принципів біоетики.</p>
<h3>Автор і розробник проєкту</h3>
<strong>Притуляк Олександр Миколайович</strong>
<p>Викладач анатомії і патологічної фізіології тварин</p>
<p>Відокремлений структурний підрозділ «Кам’янець-Подільський фаховий коледж Закладу вищої освіти “Подільський державний університет”»</p>
<small>Кам’янець-Подільський · 2026</small>
<h3>Від автора</h3>
<blockquote>Ідея створення віртуального музею виникла з прагнення зробити вивчення анатомії та патологічної анатомії тварин доступнішим, наочнішим і цікавішим для кожного здобувача освіти.
<p>Як викладач, я прагну навчити студентів бачити за кожною анатомічною структурою її функціональне значення, а за кожною патологічною зміною — механізми розвитку захворювання.</p>
<p>Переконаний, що поєднання фундаментальних знань, сучасних цифрових технологій та практичного досвіду є запорукою підготовки компетентного фахівця ветеринарної медицини.</p>
<em>Олександр Притуляк</em></blockquote>
<p class="author-intro"><em>Пізнання будови живого організму — перший крок до розуміння хвороби та збереження життя.</em></p>
<h3>Музеї та наукові колекції світу</h3>
<p>В експозиціях використано матеріали, фотографії та цифрові моделі з музейних і університетських колекцій. Перелік указує на походження матеріалів і не означає офіційного партнерства.</p>
<div id="story-world"></div>`
const countries=[
 [
  "🇺🇸 США",
  "Американський музей природознавства, Нью-Йорк",
  "Філдівський музей природної історії, Чикаго",
  "Національний музей природної історії Смітсонівського інституту, Вашингтон",
  "Національний музей здоров’я та медицини",
  "Музей остеології, Оклахома-Сіті",
  "Г’юстонський музей природничих наук",
  "Музей природознавства округу Лос-Анджелес",
  "Музей Ла-Брея",
  "Музей науки Маямі",
  "Університет Міннесоти",
  "Університет Міссурі"
 ],
 [
  "🇬🇧 Велика Британія",
  "Музей природознавства, Лондон",
  "Анатомічний музей Королівського ветеринарного коледжу",
  "Зоологічний музей Гранта",
  "Музей природознавства Оксфордського університету",
  "Зоологічний музей Кембриджського університету",
  "Хантеріанський музей Університету Глазго",
  "Музейні колекції Університету Данді"
 ],
 [
  "🇩🇪 Німеччина",
  "Берлінський музей природознавства",
  "Зенкенберзький музей природознавства",
  "Музей природознавства Аугсбурга",
  "Музей Вісбадена",
  "Баварська державна палеонтологічна та геологічна колекція",
  "Мюнхенський університет Людвіга-Максиміліана"
 ],
 [
  "🇫🇷 Франція",
  "Національний музей природознавства, Париж",
  "Ветеринарний музей Фрагонара",
  "Музей природознавства Тулузи"
 ],
 [
  "🇮🇹 Італія",
  "Музей науки MUSE, Тренто",
  "Музей природознавства Пізанського університету",
  "Музей Академії фізіокритиків, Сієна",
  "Музей природознавства Генуї",
  "Римський університет Тор Вергата"
 ],
 [
  "🇧🇷 Бразилія",
  "Музей ветеринарної анатомії Університету Сан-Паулу"
 ],
 [
  "🇳🇱 Нідерланди",
  "Центр біорізноманіття Naturalis, Лейден",
  "Музей природознавства Маастрихта"
 ],
 [
  "🇫🇮 Фінляндія",
  "Фінський музей природознавства",
  "Зоологічний музей Університету Оулу"
 ],
 [
  "🇸🇪 Швеція",
  "Гетеборзький музей природознавства",
  "Біологічний музей Лундського університету"
 ],
 [
  "🇦🇹 Австрія",
  "Віденський музей природознавства"
 ],
 [
  "🇨🇭 Швейцарія",
  "Бюнденський музей природознавства",
  "Цюрихський університет"
 ],
 [
  "🇨🇦 Канада",
  "Королівський Тіррелівський палеонтологічний музей"
 ],
 [
  "🇯🇵 Японія",
  "Національний музей природи і науки, Токіо"
 ],
 [
  "🇪🇸 Іспанія",
  "Зоологічний музей Барселони"
 ],
 [
  "🇷🇴 Румунія",
  "Національний музей природознавства імені Григоре Антіпи"
 ],
 [
  "🇱🇹 Литва",
  "Каунаський зоологічний музей імені Тадаса Іванаускаса"
 ],
 [
  "🇸🇰 Словаччина",
  "Словацький національний музей"
 ],
 [
  "🇨🇾 Кіпр",
  "Музей природознавства Нікосії"
 ],
 [
  "🇲🇹 Мальта",
  "Національний музей природознавства"
 ],
 [
  "🇪🇬 Єгипет",
  "Зоологічний музей Гізи"
 ],
 [
  "🇹🇿 Танзанія",
  "Музей природознавства Занзібару"
 ],
 [
  "🇳🇿 Нова Зеландія",
  "Музей Отаго",
  "Університет Мессі"
 ],
 [
  "🇵🇪 Перу",
  "Музей природознавства Національного університету Сан-Маркос"
 ],
 [
  "🇵🇹 Португалія",
  "Університет Траз-уш-Монтіш і Алту-Дору (UTAD)"
 ],
 [
  "🇦🇺 Австралія",
  "Університет Аделаїди"
 ]
]
for(const [country,...names] of countries.sort((a,b)=>a[0].slice(5).localeCompare(b[0].slice(5),'uk'))){
 const group=document.createElement('details')
 const summary=document.createElement('summary')
 summary.textContent=country
 const list=document.createElement('ul')
 for(const name of names){
  const li=document.createElement('li')
  li.textContent=name
  list.append(li)
 }
 group.append(summary,list)
 about.querySelector('#story-world').append(group)
}
function showAbout(){
 const list=about.querySelector('#story-rooms')
 list.replaceChildren()
 for(const d of document.querySelectorAll('#doors button')){
  const b=document.createElement('button')
  b.innerHTML='<strong></strong><small></small>'
  b.firstChild.textContent=d.querySelector('b').textContent+' ↗'
  b.lastChild.textContent=d.querySelector('small').textContent
  b.onclick=()=>{dialog.close();d.click()}
  list.append(b)
 }
 show('Про музей',about)
}

$('#about-open').onclick=showAbout
if(location.hash==='#about')document.addEventListener('DOMContentLoaded',showAbout,{once:true})
dialog.addEventListener('close',()=>{
 if(location.hash==='#about')history.replaceState(null,'',location.pathname+location.search)
})
const workshop=document.createElement('section')
workshop.id='study'
const lessons=[
 [
  "organs",
  "Спланхнологія",
  "Нирки свині та великої рогатої худоби",
  "За якою ознакою можна розрізнити ці дві нирки без підписів?",
  "Оберіть нирки обох видів. Опишіть окремо контур і рельєф поверхні кожної.",
  "Обміняйтеся описами в парі. Визначте вид за записом колеги й підкресліть вирішальну ознаку.",
  "Додайте нирку собаки. Чи достатньо гладкої поверхні для визначення виду?",
  "Покажіть різницю між контуром і рельєфом. Приховайте назви під час обговорення.",
  "У великої рогатої худоби борозни окреслюють частки. У свині та собаки поверхня гладка. Кількість ниркових сосочків за зовнішнім виглядом визначити неможливо."
 ],
 [
  "anatomy",
  "Анатомія тварин",
  "Опора кінцівок коня",
  "Як відрізнити грудну кінцівку від тазової на скелеті?",
  "Знайдіть «Скелет коня». Покажіть лопатку та таз. Запишіть, з якою кісткою вільної кінцівки з’єднується кожна з них.",
  "Простежте обидві кінцівки від пояса до копита. Назвіть суглоби між першим та другим сегментами вільної кінцівки.",
  "Уявіть, що на схемі переплутані підписи ліктьового й колінного суглобів. Як перевірити їх за сусідніми кістками?",
  "Попросіть одну пару називати кістки, а іншу показувати їх на скелеті. Потім поміняйте ролі.",
  "Лопатка з’єднується з плечовою кісткою, тазова кістка — зі стегновою. Лікоть розташований між плечем і передпліччям, коліно — між стегном і гомілкою."
 ],
 [
  "pathology",
  "Патологічна анатомія",
  "Опис змін клапанів серця",
  "У тварини виявили шум у серці. Що можна встановити за фотографією клапана?",
  "Знайдіть «Клапанний ендокардит». Виберіть один препарат. Запишіть його номер або адресу джерела.",
  "Опишіть локалізацію, колір і рельєф змін. Позначте ознаки, яких не видно на фото.",
  "Як зміни стулок можуть впливати на їх змикання? Які додаткові дані потрібні для оцінки функції клапана?",
  "Спочатку закрийте опис. Розподіліть відповіді на спостереження й припущення. Порівняйте з підписом автора.",
  "Нерівні нашарування можуть заважати змиканню стулок. Ступінь зворотного потоку крові оцінюють за допомогою доплерехокардіографії. За фото не встановлюють збудника."
 ],
 [
  "3d",
  "3D-експонати",
  "Просторова будова скелета собаки",
  "Чому одна кістка може зникнути з поля зору під час обертання моделі?",
  "Відкрийте «Скелет собаки». Знайдіть лопатки й хребет у бічній проєкції.",
  "Поверніть модель так, щоб оглянути її з дорсального боку. Замалюйте положення лопаток відносно хребта.",
  "Які структури перекривали одна одну збоку? Поясніть, навіщо потрібна друга проєкція.",
  "Перед показом перевірте завантаження моделі. Попросіть студентів передбачити результат повороту, а потім звірити його з моделлю.",
  "Лопатки лежать з обох боків грудної клітки. У бічній проєкції парні структури можуть накладатися. Зміна ракурсу допомагає розрізнити їх."
 ],
 [
  "defects",
  "Вроджені вади розвитку",
  "Двоголовість теляти",
  "Власник запитує, чи є вроджена вада спадковою. Як пояснити межі висновку?",
  "Відкрийте «Двоголовість теляти». Занотуйте назву музею та латинський термін.",
  "Опишіть видимі зовнішні структури. Яких даних бракує для опису внутрішніх органів?",
  "Складіть відповідь власнику двома реченнями. Уникайте непідтверджених пояснень і звинувачень.",
  "Обговоріть різницю між часом виникнення вади та її причиною. Перевірте коректність формулювань у парах.",
  "Dicephalia означає двоголовість. Вроджений стан не обов’язково має спадкову природу. Фото не дає підстав визначати генетичну причину або кількість внутрішніх органів."
 ],
 [
  "ency",
  "Енциклопедія",
  "Атрофія та некроз",
  "Чи свідчить зменшення розміру органа про загибель його клітин?",
  "Знайдіть статті «Атрофія» та «Некроз». Запишіть українські та латинські назви.",
  "Порівняйте зміни розмірів і життєздатності клітин. Наведіть одну відмінність.",
  "Після тривалої іммобілізації кінцівки зменшився об’єм м’язів. Який процес імовірний? Якими даними можна перевірити припущення?",
  "Попросіть студентів скласти коротке пояснення для власника тварини й окремо наукове визначення.",
  "Атрофія від бездіяльності може зменшувати об’єм м’язів. Некроз означає незворотну загибель клітин. Самого вимірювання об’єму недостатньо для висновку про некроз."
 ]
]
const pdf=location.hostname==='appassets.androidplatform.net'?'https://oleksandrvet.github.io/vet-anatomy-museum/practice.pdf':'practice.pdf'
workshop.innerHTML=`
<small>НАВЧАЛЬНА МАЙСТЕРНЯ · 6 ПРАКТИКУМІВ</small>
<h3>Практичні роботи</h3>
<label>Розділ музею<select aria-label="Розділ музею">${lessons.map((l,i)=>'<option value="'+i+'">'+l[1]+'</option>').join('')}</select></label>
<article aria-live="polite"></article>
<a href="${pdf}" download="practice.pdf">Робочі аркуші · PDF · 6 сторінок ↓</a>
<details><summary>Дослідницький проєкт</summary>
<h3>Чи достатньо однієї ознаки?</h3>
<p>Поза заняттям зіставте нирки трьох видів із першого практикуму. Сформулюйте прогноз до перегляду. Для кожного зразка запишіть вид, контур, рельєф і джерело. Якщо ознаки не видно, позначте це окремо.</p>
<p>Дайте одногрупнику описи без назв видів. Спочатку покажіть лише рельєф, потім додайте контур. Порахуйте правильні відповіді в обох випадках. Де виникла неоднозначність? Подайте таблицю та короткий висновок. Врахуйте, що повторне знайомство з описом могло вплинути на результат.</p></details>
<details><summary>Етика та доброчесність</summary>
<p>Для студентської виставки запропонували фото тварини з вадою розвитку. У кадрі видно дані власника. Обговоріть, які дозволи потрібні та як захистити приватність. Якщо дозволу немає, створіть власну схему без персональних даних.</p>
<p>Поясніть, коли для заняття достатньо музейної моделі й можна уникнути зайвих маніпуляцій із твариною. Підготуйте нейтральний підпис без сенсаційних оцінок. Вкажіть автора, назву, колекцію, посилання та умови використання.</p></details>
<details><summary>Запитання та пропозиції</summary>
<p><a href="https://github.com/OleksandrVet/vet-anatomy-museum/issues">Переглянути обговорення</a> або <a href="https://github.com/OleksandrVet/vet-anatomy-museum/issues/new">написати автору публічно</a>.</p>
<p>Назвіть розділ, вид тварини й експонат. Для виправлення додайте посилання на джерело. Підтримати пропозицію можна реакцією 👍. Для коментарів і реакцій потрібен обліковий запис GitHub. Не публікуйте особистих даних.</p></details>`
const choice=workshop.querySelector('select')
choice.onchange=()=>{
 const [id,section,title,question,a,b,c,intro,key]=lessons[choice.value]
 const card=workshop.querySelector('article')
 card.innerHTML=`<small>АРКУШ 0${+choice.value+1} · 15 ХВ${['3d','pathology','anatomy'].includes(id)?' · ЗОБРАЖЕННЯ ОНЛАЙН':''}</small>
 <h3>${title}</h3><p>${question}</p>
 <ol><li>${a}</li><li>${b}</li><li>${c}</li></ol>
 <button type="button">Відкрити розділ ↗</button>
 <details><summary>Викладачу · план заняття</summary>
 <p><b>3 хв · Вступ.</b> ${intro}</p>
 <p><b>7 хв · Робота в парах.</b> Один учасник виконує перші два завдання, другий перевіряє опис за матеріалами музею. Разом сформулюйте відповідь на третє запитання.</p>
 <p><b>5 хв · Обговорення.</b> ${key}</p>
 <p><b>Оцінювання · до 6 балів.</b> Оцініть точність спостережень, вживання термінів і обґрунтування висновку. За кожним критерієм дайте 2 бали за повну коректну відповідь, 1 за часткову, 0 за відсутню або хибну.</p></details>`
 card.querySelector('button').onclick=()=>{dialog.close();$('#portal-'+id).click()}
}
choice.onchange()
function openStudy(){show('Навчально-методичний центр',workshop)}
$('#learn-open').onclick=openStudy
$('#study-home').onclick=openStudy
if(location.hash==='#study')document.addEventListener('DOMContentLoaded',openStudy,{once:true})
dialog.addEventListener('close',()=>{if(location.hash==='#study')history.replaceState(null,'',location.pathname+location.search)})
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
