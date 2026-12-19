// Relative curves. The horizontal scale follows teaching stages, not clock time.
function trace(node,t,n,rows){
 const g=node.getContext('2d')
 g.setTransform(2,0,0,2,0,0)
 g.fillStyle='#081e1e';g.fillRect(0,0,400,108)
 g.fillStyle='#ffffff0c';g.fillRect(151+240*Math.floor(t*n)/n,0,240/n,108)
 function stroke(x,y,a,b,col){g.strokeStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
 for(let i=0;i<=n;i++)stroke(151+i*240/n,7,151+i*240/n,100,'#ffffff30')
 rows.forEach(([name,col,fn],i)=>{
  const y=47+51*i
  g.fillStyle=col;g.font='15px system-ui';g.fillText(name,9,y-12)
  stroke(151,y,391,y,'#ffffff29')
  g.beginPath()
  for(let x=0;x<=240;x++)g.lineTo(151+x,y-36*fn(x/240))
  g.lineWidth=2;g.strokeStyle=col;g.stroke();g.lineWidth=1
  g.beginPath();g.arc(151+t*240,y-36*fn(t),4,0,7);g.fill()
 })
 stroke(151+t*240,4,151+t*240,103,'#fff9')
}
const smooth=x=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,x))))/2
function cardiac(x){

 trace(document.querySelector('#graph'),x,5,[
 ['Об’єм ЛШ','#78e6da',p=>.77*smooth(p*5)+.23*smooth(p*5-1)-smooth(p*5-3)],
 ['Тиск у ЛШ','#ffc381',p=>.07+.09*smooth(p*5-1)+.56*smooth(p*5-2)+.26*Math.sin(Math.PI*Math.max(0,Math.min(1,p*5-3)))-.65*smooth(p*5-4)]])
 document.querySelector('#reading').textContent=['Наповнення · об’єм зростає','Скорочення передсердь · додаткове наповнення','Обидва клапани закриті · тиск зростає','Аортальний клапан відкритий · об’єм падає','Обидва клапани закриті · тиск падає'][Math.floor(x*5)]
}
function drawLab(t,k,u,f){
 const tau=Math.PI*2, wave=x=>Math.exp(-x*x)
 function tissue(x,y,r,a,b,d){
  const g=c.createRadialGradient(x-r*.24,y-r*.34,0,x,y,r)
  ;[a,b,d].forEach((color,i)=>g.addColorStop(i*.5,color))
  return g
 }
 function bead(x,y,r,col){
  oval(x,y,r,r,col);oval(x-r*.24,y-r*.32,r*.34,r*.25,'#ffffff88')
 }
 function pipe(d,w){
  line(d,'#602d34',w+5);line(d,'#c88065',w+3);line(d,'#f9cdaa',w);line(d,'#653f42',w*.57)
 }
 function tag(x,y,txt){
  c.font='bold 15px system-ui';const w=c.measureText(txt).width+16
  c.fillStyle='#051b1be8';c.beginPath();c.roundRect(x-w/2,y-17,w,24,7);c.fill()
  c.fillStyle='#fff0cb';c.fillText(txt,x,y)
 }
 function plot(n1,a,n2,b){trace($('#graph'),t/3,3,[[n1,blue,p=>a(p*3)],[n2,gold,p=>b(p*3)]])}
 const bg=tissue(200,180,252,'#225350','#113733','#061a1c')
 c.fillStyle=bg;c.fillRect(0,0,400,360)
 for(let i=0;i<400;i+=25){line('M'+i+' 0v360M0 '+i+'h400','#ffffff08',1)}
 label(200,26,data[organ][3])
 if(organ===0){
  const volume=p=>smooth(p)-smooth(p-2),a=volume(t)
  plot('Об’єм легень',volume,'Pальв − Pатм',p=>.5-.45*Math.sin(Math.PI*Math.min(p,1))+.45*Math.sin(Math.PI*Math.max(0,p-2)))
  for(const s of [-1,1]){
   c.save();c.translate(200,95);c.scale(s*(.84+.16*a),.75+.25*a)
   const lung=new Path2D('M16 42Q39 -50 87 -19C145 17 162 125 155 198Q151 213 129 199Q81 174 19 177Q2 119 16 42')
   c.fillStyle=tissue(87,85,130,'#ffd4bc','#cd665e','#572034');c.fill(lung)
   c.save();c.clip(lung)
   for(let j=1;j<430;j++)oval((j*37.39)%160,95+115*Math.sin(j*15.17),2+j%6,3+j%5,j%3?'#5a152217':'#ffdec428')
   line('M34 134Q104 105 160 64','#63242b99',3)
   function branch(x,y,h,len,n){
    const X=x+Math.cos(h)*len,Y=y+Math.sin(h)*len
    line('M'+x+' '+y+'L'+X+' '+Y,'#743a3c',n*2+2)
    line('M'+x+' '+y+'L'+X+' '+Y,'#ffe2c0',n*1.85)
    if(n>1){branch(X,Y,h-.55,len*.69,n-1);branch(X,Y,h+.54,len*.76,n-1)}
    else bead(X,Y,3+a*2,'#efbab0')
   }
   branch(35,62,.92,37,5);branch(40,65,-.35,31,4)
   c.restore();c.restore()
   for(let j=0;j<6;j++){
    const y=80+j*34
    line('M'+(200+s*96)+' '+y+'q'+s*64+' 16 '+s*70+' 45','#fff0ce28',8)
   }
  }
  pipe('M200 47V116',24)
  for(let i=0;i<9;i++)line('M188 '+(51+i*7)+'q12 4 24 0','#ffe9bd88',2)
  for(const s of [-1,1]){
   pipe('M200 116L'+(200+s*51)+' '+(148+a*17),15)
   if(k!==1)for(let i=0;i<7;i++){
    let p=(a*2+i/7)%1
    bead(200+s*Math.max(0,2*p-1)*51,p<.5?49+134*p:116+(2*p-1)*(32+a*17),3,blue)
   }
  }
  for(let j=0;j<9;j++)line('M30 '+(310+j)+'Q200 '+(161+121*a+j*2)+' 370 '+(310+j),j===0?gold:'#cb6861',2)
  tag(200,340,'Діафрагма')
  tag(82,58,k===0?'Pальв < Pатм':k===1?'Pальв = Pатм':'Pальв > Pатм')
  tag(313,58,['Вхід повітря','Потік = 0','Вихід повітря'][k])
 }else if(organ===1){
  const pos=p=>.13*smooth(p-1)+.87*smooth(p-2),tone=p=>smooth(p-1)*(1-smooth((p-2.63)/.37))
  plot('Зсув хімусу',pos,'Тонус позаду',tone)
  const x=100+197*pos(t),q=tone(t)
  function gap(j){return 37+19*wave((j-x)/54)-36*q*wave((j-x+67)/24)+10*q*wave((j-x-65)/36)}
  for(const s of [-1,1]){
   function track(offset){
    let d=''
    for(let j=13;j<=387;j+=2)d+=(j===13?'M':'L')+j+' '+(180+s*(gap(j)+offset))
    return d
   }
   line(track(16),'#692e35',56)
   line(track(30),'#bd5650',23)
   for(let j=17;j<388;j+=5){
    const h=gap(j)
    line('M'+j+' '+(180+s*(h+19))+'l1 '+s*20,'#ffaea388',2)
    line('M'+j+' '+(180+s*(h+7))+'l-2 '+(-s*(12+4*Math.sin(j))),'#f9b68f',4)
   }
   line(track(11),'#ffd19c',9)
   line(track(44),'#fbab89',3)
   if(q>.1)arrow(x-67,180+s*(gap(x-67)+62),-s*1.57,gold)
  }
  oval(x,180,43,39,tissue(x,180,44,'#ffe0a1','#cb893d','#734225'))
  for(let i=1;i<45;i++)bead(x+32*Math.cos(i*4),180+19*Math.sin(i*3.3),2+i%4,'#edb965')
  tag(200,64,'Коловий м’язовий шар')
  tag(x,185,'Хімус')
  tag(200,299,'Слизова оболонка')
  line('M200 278V'+(192+gap(200)),gold,1)
  label(200,340,'Орально   ⟶   Аборально')
 }else if(organ===2){
  // Two independent example markers, normalized to their own final/initial amounts.
  plot('Глюкоза',p=>smooth(p)-smooth(p-1),'Маркер секреції',p=>smooth(p-2))
  const cap='M28 94H369'
  line(cap,'#f8a48c',44);line(cap,'#72253c',38)
  for(let i=0;i<14;i++){
   const x=26+(i*25+t*110)%350,y=94+8*Math.sin(i*5)
   oval(x,y,10,6,'#f27c6f');oval(x,y,6,3,'#a83541')
  }
  line('M76 243H373','#ffb796',78)
  line('M76 243H373','#4c342a',42)
  for(let i=118;i<378;i+=12)for(const s of [-1,1]){
   const y=243+s*30
   oval(i,y,6,10,'#ef9474');oval(i,y+s,3,4,'#863847')
   for(let j=0;j<4;j++)line('M'+(i-4+j*3)+' '+(y-s*9)+'v'+(-s*6),gold,1)
  }
  oval(68,168,61,80,'#e6a579');oval(68,169,55,74,'#51382f')
  const tuft='M38 94C4 139 105 203 104 144S21 122 35 167S109 153 81 125S20 167 61 179S91 123 87 96'
  line(tuft,'#752838',18);line(tuft,'#d36262',13);line(tuft,'#ffb49d',3)
  const x=[69,195,321][k]
  for(let i=0;i<10;i++){
   const p=(u*2+i/10)%1
   bead(x+13*Math.sin(i*7),k===0?178+62*p:k===1?239-143*p:96+143*p,3.7,k===2?gold:blue)
  }
  arrow(x+21,k===0?210:157,k===1?-1.57:1.57)
  tag(230,59,'Кров у капілярах')
  if(document.querySelector('#tissue').hidden)tag(270,194,'Каналець')
  tag(68,301,'Клубочок');line('M45 280L26 178',gold,1)
  tag(273,301,'Фільтрат →')
  label(200,341,'Кількість речовини в канальці')
 }else{
  const growth=p=>smooth(p)*(1-smooth(p-1))
  plot('Пік ЛГ',p=>wave((p-.82)/.24),'Прогестерон',p=>.05+.9*smooth(p-1.75))
  const shell=new Path2D('M44 242C-2 144 100 75 191 89Q322 83 314 201C318 304 120 334 44 242')
  c.fillStyle=tissue(160,190,166,'#f9bc9f','#c7756c','#803440');c.fill(shell)
  c.strokeStyle='#ffc3a0';c.lineWidth=4;c.stroke(shell)
  function follicle(x,y,r){
   oval(x,y,r,r,'#9d384d');oval(x,y,r*.91,r*.91,tissue(x,y,r,'#78303a','#cc7774','#ffd7ae'))
   for(let i=0;i<r;i++)bead(x+.91*r*Math.cos(i*tau/r),y+.91*r*Math.sin(i*tau/r),2,'#f7ad91')
  }
  for(let i=1;i<8;i++)follicle(45+18*i,192+63*Math.sin(i*2.3),7+2*i)
  for(let j=0;j<7;j++)line('M63 250Q125 '+(228+j*10)+' 218 '+(209+j*9),'#88334b77',2)
  const r=32+51*growth(t),x=237,y=153
  follicle(x,y,r)
  if(k===1)line('M'+(x+r*.52)+' '+(y-r*.63)+'L317 68','#123733',5+f*22)
  if(k<2){
   const a=k?270+88*f:x+r*.4,b=k?116-53*f:y-r*.45
   for(let j=0;j<16;j++)bead(a+16*Math.sin(j),b+16*Math.cos(j),3,'#ffb699')
   bead(a,b,13,gold);oval(a,b,5,5,'#a95340')
  }else{
   for(let j=0;j<16;j++){
    const h=j*tau/16
    const a=x+(24+8*f)*Math.cos(h),b=y+(24+8*f)*Math.sin(h),size=10+f*(23+5*Math.sin(7*h))
    oval(a,b,size,size,tissue(a,b,size,'#ffea95','#efa834','#b35620'))
   }
  }
  tag(101,64,'Фолікули')
  tag(214,327,['Зріючий фолікул','Вихід ооцита','Жовте тіло'][k])
 }
}
// Scrub either set of curves directly during a classroom demonstration.
const plotArea=document.querySelector('#graph')
plotArea.style.touchAction='pan-y'
plotArea.style.cursor='crosshair'
plotArea.title='Торкніться кривої, щоб зупинити анімацію'
function seekPlot(e){
 const rect=plotArea.getBoundingClientRect()
 const p=Math.max(0,Math.min(1,((e.clientX-rect.left)*400/rect.width-151)/240))
 const input=document.querySelector('#time,#clock')
 input.value=Math.round(p*Number(input.max))
 input.dispatchEvent(new Event('input'))
}
plotArea.onpointerdown=e=>{plotArea.setPointerCapture(e.pointerId);seekPlot(e)}
plotArea.onpointermove=e=>{if(plotArea.hasPointerCapture(e.pointerId))seekPlot(e)}
