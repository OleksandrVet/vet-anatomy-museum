// Coordinates in each 627 px plate. Step names are also accessible playback controls.
const physiologyLab=(()=>{
 const systems=[
 ['neuron','Нервова','Нейрон','Проведення імпульсу',[
  [14,20,'Дендрити','Короткі розгалужені відростки приймають сигнали від інших клітин. Вони можуть підвищувати або знижувати збудливість нейрона.'],
  [26,33,'Тіло нейрона','У центрі видно ядро. На тілі та дендритах виникають місцеві зміни мембранного потенціалу.'],
  [48,54,'Мієлінова оболонка','Мієлін ізолює ділянки аксона та прискорює проведення збудження.'],
  [61,65,'Вузол Ранв’є','У проміжку між сегментами мієліну мембрана аксона має високу щільність потенціалзалежних натрієвих каналів.'],
  [90,92,'Закінчення аксона','У нервових закінченнях хімічних синапсів містяться пухирці з нейромедіатором.']],
 [['Виникнення імпульсу','На початковому сегменті аксона підсумовуються впливи на нейрон. Якщо деполяризація досягає порога, відкриваються натрієві канали й виникає потенціал дії.'],
 ['Проведення між вузлами','Під мієліном локальний струм поширюється до наступного вузла Ранв’є. У кожному вузлі потенціал дії виникає заново. Такий спосіб проведення називають сальтаторним.'],
 ['Передача сигналу','Імпульс доходить до закінчень аксона. У хімічному синапсі вхід іонів кальцію спричиняє вивільнення нейромедіатора в синаптичну щілину.']],
 ['Поріг','Вузли','Передача'],'Спалахи показують збудження мембрани. Швидкість проведення умовна.'],
 ['muscle','М’язова','Скелетний м’яз','Як скорочується саркомер',[
  [48,54,'Черевце м’яза','Скоротлива частина м’яза складається з пучків м’язових волокон. Усередині волокон лежать міофібрили, побудовані з послідовно розташованих саркомерів.'],
  [66,46,'М’язові пучки','Пучки оточені прошарками сполучної тканини, якими до волокон підходять нерви та судини.'],
  [28,42,'Сполучнотканинна оболонка','Епімізій вкриває м’яз зовні. Разом з іншими сполучнотканинними оболонками він бере участь у передаванні сили на сухожилок.'],
  [91,11,'Сухожилок','Щільні пучки колагенових волокон передають тягу м’яза до місця його прикріплення.']],
 [['Активація волокна','Збудження м’язового волокна спричиняє вихід іонів кальцію із саркоплазматичної сітки. Зелені точки позначають кальцій. Він зв’язується з тропоніном і відкриває на актині місця для міозину.'],
 ['Ковзання ниток','Головки міозину тягнуть актинові нитки до середини саркомера. Відстань між Z-дисками зменшується. Зверніть увагу, що довжина самих ниток не змінюється.'],
 ['Розслаблення','Кальцієві насоси повертають кальцій у саркоплазматичну сітку. Поперечні містки перестають розвивати силу. Під дією зовнішнього навантаження м’яз знову видовжується.']],
 ['Кальцій','Тяга','Спокій'],'Угорі показано м’яз, нижче — збільшений саркомер. Золоті нитки — актин, блакитні — міозин.'],
 ['eye','Зорова сенсорна','Око кішки','Зіничний рефлекс',[
  [51,47,'Зіниця','Отвір у райдужці, через який світло потрапляє в око. За яскравого освітлення зіниця домашньої кішки набуває форми вертикальної щілини.'],
  [64,49,'Райдужка','Її гладенькі м’язи змінюють розмір зіниці й регулюють кількість світла, що досягає сітківки.'],
  [35,38,'Рогівка','Прозора передня частина зовнішньої оболонки ока. На її поверхні видно світловий відблиск. Рогівка заломлює світло та захищає око.'],
  [52,24,'Верхня повіка','Під час кліпання повіки розподіляють слізну плівку по поверхні ока.']],
 [['Слабке освітлення','Зіниця широка, майже кругла. Через більший отвір до сітківки надходить більше світла. Зверніть увагу на ширину видимої частини райдужки.'],
 ['Звуження зіниці · міоз','Світло збуджує сітківку. Сигнал іде зоровим нервом до середнього мозку. Парасимпатичні волокна у складі окорухового нерва через війковий вузол активують сфінктер зіниці.'],
 ['Розширення зіниці · мідріаз','Освітлення слабшає. Тонус сфінктера знижується, а симпатична стимуляція м’яза-розширювача сприяє розширенню зіниці.']],
 ['Сутінки','Світло','Темрява'],'Порівняйте форму зіниці в сутінках та за яскравого світла.'],
 ['lymph','Лімфатична','Лімфатичний вузол','Рух і фільтрація лімфи',[
  [13,42,'Приносні лімфатичні судини','На опуклій поверхні вузла судини пронизують капсулу й відкриваються в підкапсульний синус. Показано типовий вузол собаки.'],
  [45,6,'Капсула','Щільна сполучнотканинна оболонка оточує вузол. Одразу під нею лімфа розтікається підкапсульним синусом.'],
  [33,27,'Лімфоїдний вузлик','У кірковій речовині містяться скупчення В-лімфоцитів. Світлий центр вторинного вузлика — місце розмноження та відбору активованих В-клітин.'],
  [51,51,'Мозкова речовина','Між мозковими тяжами розташовані синуси. Ними лімфа прямує до воріт вузла.'],
  [88,44,'Виносна лімфатична судина','Збирає лімфу з мозкових синусів і виходить із воріт поряд із кровоносними судинами.']],
 [['Надходження лімфи','Простежте три потоки зліва. Приносні судини доставляють лімфу з тканин у підкапсульний синус. Далі лімфа огинає лімфоїдні вузлики.'],
 ['Фільтрація в синусах','Із кіркових синусів лімфа надходить до мозкових. Макрофаги в синусах захоплюють частинки. Антигени можуть розпізнаватися клітинами імунної системи.'],
 ['Відтік через ворота','Лімфа з мозкових синусів виходить виносною судиною. Червона й синя судини поряд із нею несуть кров. У свині розташування зон і напрямок руху лімфи інші.']],
 ['Притік','Синуси','Відтік'],'Лімфатичний вузол собаки. Блакитним виділено шлях лімфи. Потік безперервний, етапи показано послідовно.']
 ]
 const atlas=new Image()
 atlas.src='systems-2.webp'
 const canvas=document.querySelector('#tissue'),g=canvas.getContext('2d')
 const info=document.querySelector('.tissueInfo')
 const tau=2*Math.PI,cos=Math.cos,sin=Math.sin
 const clamp=x=>Math.min(1,Math.max(0,x))
 function ramp(t,lo,hi){const x=clamp((t-lo)/(hi-lo));return x*x*(3-2*x)}
 const cyan='#64edff',gold='#ffca61'
 function oval(x,y,a,b,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,a,b,0,0,tau);g.fill()
 }
 function spark(x,y,r,c){
  const l=g.createRadialGradient(x,y,0,x,y,r)
  l.addColorStop(0,'white');l.addColorStop(.17,c);l.addColorStop(1,c+'00')
  oval(x,y,r,r,l)
 }
 function label(x,y,text,c='#fce6bb'){
  g.font='600 23px system-ui'
  const w=g.measureText(text).width+32
  g.beginPath();if(g.roundRect)g.roundRect(x-w/2,y-23,w,46,16);else g.rect(x-w/2,y-23,w,46)
  g.fillStyle='#031b19ef';g.fill()
  g.lineWidth=1.4;g.strokeStyle=c;g.stroke()
  g.textAlign='center';g.fillStyle=c;g.fillText(text,x,y+8)
 }
 // Catmull-Rom interpolation through anatomical landmarks.
 function sample(path,p){
  const s=clamp(p)*(path.length-1),k=Math.min(Math.floor(s),path.length-2),u=s-k
  const a=path[k-1]||path[k],b=path[k],c=path[k+1],d=path[k+2]||c
  return b.map((v,i)=>v+.5*u*(c[i]-a[i]+u*(2*a[i]-5*v+4*c[i]-d[i]+u*(3*(v-c[i])+d[i]-a[i]))))
 }
 function light(path,p,c,r,tail=.33){
  for(let j=16;j>=0;j--){
   const q=p-tail*j/16
   if(q<0||q>1)continue
   spark(...sample(path,q),r*(1-.052*j),c)
  }
 }
 function neuron(t){
  const dendrites=[[[33,155],[81,112],[110,119],[152,181]],[[365,36],[330,121],[284,170],[201,199]],[[50,400],[75,320],[136,267],[163,216]]]
  if(t<1){
   for(const path of dendrites)light(path,t*1.65,cyan,13)
   light([[180,225],[223,252],[247,273],[273,309]],(t-.52)*2.1,gold,21)
   spark(249,276,49*ramp(t,.48,.9)+.1,gold)
   label(458,281,'Початок аксона')
  }else if(t<2){
   const nodes=[[272,309],[322,362],[382,407],[432,444],[477,482]]
   const phase=(t-1)*4
   for(let i=0;i<5;i++){
    const a=Math.exp(-((phase-i)**2)*6)
    if(a>.001){g.globalAlpha=a;spark(...nodes[i],42,gold);g.globalAlpha=1}
   }
   light(nodes,t-1,gold,6,.18)
   label(476,308,'Вузли Ранв’є')
   for(const [x,y] of nodes.slice(1,4)){
    g.strokeStyle='#ffe3a5';g.lineWidth=1.8;g.beginPath();g.arc(x,y,12,0,tau);g.stroke()
   }
  }else{
   const ends=[[450,591],[456,562],[519,587],[535,592],[572,574],[599,553],[590,507]]
   light([[477,482],[490,497],[497,516]],(t-2)*5,gold,15)
   for(const [i,[x,y]] of ends.entries()){
    const u=(t-2.16)*2.2
    light([[497,516],i<2?[487,542]:i<4?[510,548]:[532,522],[x,y]],u,gold,12)
    if(u>1){
     spark(x,y,14+3*sin(16*u),gold)
     for(let j=0;j<3;j++){
      const a=(j-1)*.88+Math.atan2(y-516,x-497)
      const f=((u-1)*2+j/3)%1
      g.globalAlpha=1-f;spark(x+cos(a)*(7+19*f),y+sin(a)*(7+19*f),6,cyan);g.globalAlpha=1
     }
    }
   }
   label(409,366,'Нервові закінчення')
  }
 }
 const vessels=[
  [[71,116],[96,131],[133,143],[154,151],[206,90],[286,65],[305,109],[323,183],[351,231],[398,265],[456,287]],
  [[26,241],[62,254],[99,265],[113,261],[128,224],[155,251],[207,277],[267,286],[323,293],[394,291],[456,287]],
  [[27,411],[52,395],[92,381],[105,385],[129,435],[178,401],[231,378],[256,360],[326,355],[391,324],[456,287]]
 ]
 const exit=[[456,287],[495,275],[526,272],[566,267],[607,268]]
 function lymph(t){
  const p=t<1?t*.42:.42+clamp(t-1)*.58
  function flow(path,f,alpha){
   g.globalAlpha=alpha
   g.beginPath()
   for(let i=0;i<=90;i++)g.lineTo(...sample(path,f*i/90))
   g.lineWidth=11;g.strokeStyle='#06374787';g.stroke()
   g.lineWidth=3;g.strokeStyle='#87fafa';g.stroke()
   for(let j=0;j<6;j++){
    const q=(t*1.2+j/6)%1
    if(q<=f)spark(...sample(path,q),9,cyan)
   }
   spark(...sample(path,f),15,cyan)
   g.globalAlpha=1
  }
  vessels.forEach(path=>flow(path,p,t<2?1:.37))
  if(t>=2)flow(exit,(t-2)*1.55,1)
  if(t>=1&&t<2){
   for(const [i,path] of vessels.entries()){
    const q=.43+.23*ramp(t,1,1.53)
    const [x,y]=sample(path,q)
    spark(x,y,12,gold)
    const f=ramp(t,1.46,1.87)
    if(f>0){
     g.strokeStyle='#ffe0a2';g.lineWidth=4;g.beginPath();g.arc(x,y,15-7*f,i,i+tau*f);g.stroke()
    }
   }
  }
  label(312,31,['Приносні судини','Затримання частинок','Виносна судина'][Math.floor(t)],cyan)
 }
 function eye(t){
  const light=ramp(t,.98,1.15)-ramp(t,1.98,2.15)
  const open=.93+.07*ramp(t,0,.95)-ramp(t,1.06,1.70)+.93*ramp(t,2.08,2.90)
  const a=16+101*open,b=96+19*open
  g.save()
  g.translate(319,294)
  // Iris sphincter: a near-circular aperture at low luminance, a pointed slit in light.
  function edge(x,y){
   const w=Math.abs(x)**(1.35-.35*open)
   return [a*Math.sign(x)*w,b*y]
  }
  g.beginPath()
  for(let j=0;j<=160;j++){
   const angle=tau*j/160
   g.lineTo(...edge(cos(angle),sin(angle)))
  }
  const grad=g.createRadialGradient(0,18,5,0,0,b)
  grad.addColorStop(0,'#100e0a');grad.addColorStop(.7,'#040507');grad.addColorStop(1,'#110f08')
  g.fillStyle=grad;g.fill()
  g.lineWidth=3;g.strokeStyle='#2b170c';g.stroke()
  // Different lengths keep the folded pupillary border irregular.
  for(let j=0;j<500;j++){
   const k=j*tau/500,x=cos(k),y=sin(k),[u,v]=edge(x,y)
   const len=2+(2+4*open)*(1+sin(49*k)*.4+cos(87*k)*.48)
   g.strokeStyle=j%3?'#55290589':'#ffbb4d7a'
   g.lineWidth=1.6
   g.beginPath();g.moveTo(u,v);g.lineTo(u+x*len-y*2,v+y*len+x*2);g.stroke()
  }
  g.restore()
  g.fillStyle='rgba(2,12,20,'+(.32-.32*light)+')';g.fillRect(0,0,627,627)
  g.save();g.translate(241,237);g.rotate(-.44)
  g.globalAlpha=.34+.26*light
  oval(0,0,19,8,'#f2faff');oval(30,0,4,5,'white');g.restore()
  label(313,65,['Слабке освітлення','Яскраве світло','Світло згасає'][Math.floor(t)])
 }
 // A fusiform belly with conserved approximate volume, projected fiber bundles
 // and a sarcomere whose thick and thin filaments retain their own lengths.
 function muscle(t){
  const c=ramp(t,1.02,1.87)-ramp(t,2.16,2.95)
  const x0=32,L=560-108*c,R=79*Math.sqrt(560/L)
  const y=153
  function band(points,color,width){
   g.strokeStyle=color;g.lineWidth=width;g.beginPath()
   for(const [x,y] of points)g.lineTo(x,y)
   g.stroke()
  }
  for(let j=0;j<110;j++){
   const angle=Math.PI*j/109,depth=sin(angle),offset=cos(angle)
   const fiber=[]
   for(let i=0;i<=38;i++){
    const f=i/38
    const r=14+(R-14)*Math.pow(sin(Math.PI*f),1.6)
    fiber.push([x0+L*f,y+offset*r+depth*(2.2*sin(17*f+j*.8)+2*cos(j*15))+9*sin(f*6.28)])
   }
   const z=(.36+.52*depth+.12*sin(j*11))*(1.07-offset*.27)
   const l=g.createLinearGradient(x0,0,x0+L,0)
   for(const [p,color] of [[0,[244,224,200]],[.09,[247,207,186]],[.21,[195,68,55]],[.42,[237,83,72]],[.7,[179,45,38]],[.86,[211,127,110]],[.93,[239,209,174]],[1,[251,237,206]]])
    l.addColorStop(p,'rgb('+color.map(v=>v*z).join(',')+')')
   band(fiber,l,9);band(fiber,'#ffe4b431',1)
  }
  const z=55+61*c
  label(313,284,'Саркомер')
  const goldWire='#e8a34c',blueWire='#51b4d3'
  function bead(x,y,r,base){
   oval(x,y,r,r,base)
   oval(x-r*.24,y-r*.34,r*.43,r*.31,'#fff8dc9c')
  }
  for(const sign of [-1,1]){
   const start=313+sign*(313-z)
   for(let j=0;j<27;j++){
    const x=start+3*sin(j*2.6)
    bead(x,337+8*j,7,'#bfa3ae')
   }
   for(const y of [361,439,517]){
    for(let i=0;i<24;i++){
     const x=start-sign*8*i
     for(const side of [-1,1])bead(x,y+side*3.4*sin(i*.76),5.4,side===1?goldWire:'#aa6227')
    }
   }
  }
  for(const y of [400,478]){
   band([[156,y],[470,y]],'#246380',19)
   for(let i=0;i<77;i++)bead(160+i*4,y+3*sin(i*.8),6,blueWire)
   for(const dir of [-1,1])for(let i=0;i<7;i++)for(const side of [-1,1]){
    const x=313+dir*(49+16*i)
    const f=(t*5+i*.3+side*.2)%1
    const reach=(x-313)*dir>313-z-181&&t>=1&&t<2
    const dx=dir*(reach?10*cos(tau*f):9),dy=side*(reach?30-8*Math.max(0,-sin(tau*f)):19)
    band([[x,y],[x+dir*4,y+side*14],[x+dx,y+dy]],blueWire,5)
    bead(x+dx,y+dy,5.5,'#8be4eb')
   }
  }
  const active=ramp(t,.05,.85)-ramp(t,2,2.6)
  if(active>0)for(let i=0;i<15;i++){
   const dy=i%2===0?1:-1
   const x=150+23*i+3*sin(t*11+i),y=439+dy*(134-67*active)+3*cos(i+t*6)
   spark(x,y,8,'#d6ff86')
  }
  g.fillStyle='#f8dfb2';g.font='600 23px system-ui';g.textAlign='center'
  for(const x of [z,626-z])g.fillText('Z',x,584)
  band([[z+19,576],[607-z,576]],'#ffe4b489',2)
 }
 const renderers=[neuron,muscle,eye,lymph]
 function paint(i,t){
  const row=systems[i]
  canvas.hidden=info.hidden=false
  info.textContent=row[7]
  g.save();g.setTransform(canvas.width/627,0,0,canvas.height/627,0,0)
  g.fillStyle='#031c18';g.fillRect(0,0,627,627)
  if(i!==1&&!atlas.naturalWidth){
   info.textContent=atlas.complete?'Не вдалося завантажити зображення. Оновіть сторінку.':'Завантаження…'
  }else{
   if(i!==1)g.drawImage(atlas,i%2*627,Math.floor(i/2)*627,627,627,0,0,627,627)
   renderers[i](t)
  }
  g.restore()
 }
 return {systems,paint,atlas}
})()
