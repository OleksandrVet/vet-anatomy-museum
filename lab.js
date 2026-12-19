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
function drawLab(t){
 const wave=x=>Math.exp(-x*x)
 function plot(n1,a,n2,b){trace($('#graph'),t/3,3,[[n1,blue,p=>a(p*3)],[n2,gold,p=>b(p*3)]])}
 if(organ===0){
  const volume=p=>smooth(p)-smooth(p-2)
  plot('Об’єм легень',volume,'Pальв − Pатм',p=>.5-.45*Math.sin(Math.PI*Math.min(p,1))+.45*Math.sin(Math.PI*Math.max(0,p-2)))
 }else if(organ===1){
  const pos=p=>.13*smooth(p-1)+.87*smooth(p-2),tone=p=>smooth(p-1)*(1-smooth((p-2.63)/.37))
  plot('Зсув хімусу',pos,'Тонус позаду',tone)
 }else if(organ===2){
  plot('Глюкоза',p=>smooth(p)-smooth(p-1),'Маркер секреції',p=>smooth(p-2))
 }else{
  plot('Пік ЛГ',p=>wave((p-.82)/.24),'Прогестерон',p=>.05+.9*smooth(p-1.75))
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
