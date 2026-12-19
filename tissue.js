// Surface relief in specimen coordinates. Depth is illustrative, not scan data.
const specimen=(()=>{
 const heart=!!document.querySelector('#cycle')
 const out=document.createElement('canvas'),ink=out.getContext('2d')
 out.width=out.height=800;out.id='tissue'
 out.setAttribute('aria-label','Анімована реконструкція органа')
 const old=document.querySelector(heart?'figure svg':'#study canvas')
 old.before(out)
 const switcher=document.createElement('button')
 switcher.id='styleSwitch';switcher.textContent='Схема'
 switcher.setAttribute('aria-label','Перемкнути реконструкцію та схему')
 out.before(switcher)
 const info=document.createElement('div')
 info.className='tissueInfo'
 document.querySelector('#graph').before(info)
 let natural=true,ready=false
 const image=new Image()
 const layer=document.createElement('canvas')
 layer.width=layer.height=800
 const gl=layer.getContext('webgl2',{alpha:false,antialias:true})
 let project
 if(gl)try{
  const program=gl.createProgram()
  function shader(type,src){
   const sh=gl.createShader(type)
   gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src)
   gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
   gl.attachShader(program,sh)
  }
  shader(gl.VERTEX_SHADER,`
  layout(location=0) in vec2 uv;
  uniform vec4 state;
  uniform highp int organId;
  out vec3 surface;
  out vec2 tex;
  float bell(float a){return exp(-a*a);}
  float mound(vec2 p,vec2 m,vec2 size){vec2 d=(p-m)/size;return exp(-dot(d,d));}
  void main(){
   vec2 p=uv;
   float x=p.x,y=p.y,z=0.,a=state.x,b=state.y;
   tex=p;
   if(organId==3 && state.w>1.){
    float f=smoothstep(1.,1.18,state.w);
    tex.y-=.092*f*(1.-smoothstep(.033,.082,length(p-vec2(.718,.534))));
   }
   if(organId==4){
    float v=smoothstep(.27,.66,y);
    float atr=mound(p,vec2(.5,.22),vec2(.4,.12));
    float m=x<.462?.29:.634;
    float l=mound(p,vec2(m,.39),vec2(.105,.075));
    float wall=bell((x-.49)/.052);
    z=.125*mound(p,vec2(.5,.5),vec2(.43,.62))-.068*mound(p,vec2(m,.52),vec2(.104,.23))+.033*wall;
    z+=a*.048*v+.024*l*b;
    p.x-=(x-.5)*(.148*a*v+.107*atr*state.z);
    p.y-=a*.116*max(0.,y-.32)+state.z*atr*.026;
    p.x+=.037*a*v*(y-.32);
    p.y+=l*(b*.087-.037);
    p.x+=(x-m)*l*b*.92;
   }else if(organId==0){
    float m=x<.5?.253:.756;
    float w=smoothstep(.18,.72,y);
    z=(.088+.059*a)*mound(p,vec2(m,.55),vec2(.208,.36));
    p.x+=(x-.5)*w*(.125*a-.087);
    p.y+=max(y-.24,0.)*(.158*a-.132);
   }else if(organId==1){
    float d=x-a;
    float r=1.+.16*bell(d/.146)-.57*b*bell((d+.19)/.081);
    float h=(y-.49)*4.75;
    z=.062*r*(h*h-.48)*bell(h*.67)+.009*sin(80.*x+5.*h)*bell(h);
    p.y=.49+(y-.49)*r;
    p.x+=.011*b*sin(21.*d)*bell(d/.22);
   }else if(organId==2){
    z=.109*mound(p,vec2(.46,.53),vec2(.34,.49))-.058*mound(p,vec2(.55,.48),vec2(.17,.2));
   }else{
    vec2 d=p-vec2(.695,.40);
    float r=length(d/vec2(.224,.199));
    float q=bell(r*.82);
    z=.096*mound(p,vec2(.5,.5),vec2(.48,.32))+.082*a*q;
    p+=d*q*(a-.82)*.78;
   }
   surface=vec3(p,z);
   float perspective=1./(1.-.28*z);
   vec2 clip=(p-.5)*vec2(2.,-2.)*perspective;
   gl_Position=vec4(clip,-z,1.);
  }`)
  shader(gl.FRAGMENT_SHADER,`
   uniform sampler2D specimenMap;
   uniform highp int organId;
   in vec2 tex;
   in vec3 surface;
   out vec4 color;
   void main(){
    vec2 uv=clamp(tex,.002,.998);
    if(organId!=4)uv=(uv+vec2(organId%2,organId/2))*.5;
    vec3 albedo=texture(specimenMap,uv).rgb;
    vec3 normal=normalize(cross(dFdy(surface),dFdx(surface)));
    vec3 light=normalize(vec3(-.5,-.6,1.));
    float wet=pow(max(0.,dot(normal,normalize(vec3(-.22,-.31,1.)))),44.);
    float mask=smoothstep(.085,.21,albedo.r);
    color=vec4(mix(vec3(.027,.093,.086),albedo*(.81+.28*dot(normal,light))+.066*wet,mask),1.);
   }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const verts=[],idx=[],N=108
  for(let y=0;y<=N;y++)for(let x=0;x<=N;x++){
   verts.push(x/N,y/N)
   const i=y*(N+1)+x
   if(x<N&&y<N)idx.push(i,i+1,i+N+1,i+1,i+N+2,i+N+1)
  }
  for(const [target,arr] of [[gl.ARRAY_BUFFER,new Float32Array(verts)],[gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx)]]){
   gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,arr,gl.STATIC_DRAW)
  }
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
  const tex=gl.createTexture(),loc=gl.getUniformLocation(program,'state'),id=gl.getUniformLocation(program,'organId')
  gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.clearColor(.027,.093,.086,1)
  let uploaded=false
  project=(n,a,b,d,stage)=>{
   if(!uploaded){
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
    gl.generateMipmap(gl.TEXTURE_2D);uploaded=true
   }
   gl.clear(gl.COLOR_BUFFER_BIT)
   gl.uniform4f(loc,a,b,d,stage);gl.uniform1i(id,n)
   gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)
   ink.drawImage(layer,0,0,400,400)
  }
 }catch(err){console.warn(err)}
 function badge(x,y,str){
  ink.font='600 14px system-ui';ink.textAlign='center'
  const w=ink.measureText(str).width+18
  ink.fillStyle='#061816df';ink.beginPath();ink.roundRect(x-w/2,y-17,w,25,9);ink.fill()
  ink.fillStyle='#ffe4b4';ink.fillText(str,x,y)
 }
 function dot(x,y,r,col){
  const g=ink.createRadialGradient(x-r*.2,y-r*.3,0,x,y,r)
  g.addColorStop(0,'#fff');g.addColorStop(.43,col);g.addColorStop(1,col+'44')
  ink.beginPath();ink.arc(x,y,r,0,7);ink.fillStyle=g;ink.fill()
 }
 function flow(points,p,col,count=8){
  ink.save();ink.beginPath();ink.moveTo(...points[0])
  for(const a of points.slice(1))ink.lineTo(...a)
  ink.lineWidth=7;ink.lineJoin='round';ink.strokeStyle=col+'45';ink.stroke()
  for(let i=0;i<count;i++){
   const u=((p+i/count)%1)*(points.length-1),j=Math.floor(u),f=u-j
   const [x,y]=points[j],[X,Y]=points[j+1]
   dot(x+(X-x)*f,y+(Y-y)*f,4.5,col)
  }
  ink.restore()
 }
 const sky='#53d6ff',rose='#ff534b',amber='#ffd064'
 function draw(n,t){
  const k=Math.floor(t),u=t-k
  const zoom=heart&&document.querySelector('#zoom').getAttribute('aria-pressed')==='true'
  const labels=!heart||document.querySelector('#names').getAttribute('aria-pressed')==='true'
  const volume=smooth(t)-smooth(t-2)
  const systole=1-.77*smooth(t)-.23*smooth(t-1)+smooth(t-3)
  const open=smooth(t*5)*(1-smooth((t-1.77)*4.35))
  const x=.25+.5*(.13*smooth(t-1)+.87*smooth(t-2))
  const pinch=smooth(t-1)*(1-smooth((t-2.63)/.37))
  ink.setTransform(2,0,0,2,0,0)
  ink.fillStyle='#071816';ink.fillRect(0,0,400,400)
  ink.save()
  if(zoom){ink.translate(-146,-108);ink.scale(1.8,1.8)}
  if(project&&!gl.isContextLost())project(n,n===4?systole:n===1?x:volume,n===4?open:pinch,smooth(t-1)-smooth((t-2)/2),t)
  else{
   const w=image.width/(heart?1:2)
   ink.drawImage(image,n%2*w,heart?0:Math.floor(n/2)*w,w,w,0,0,400,400)
  }
  if(n===4){
   if(k<2){
    flow([[118,80],[117,121],[116,166],[116,205],[132,245]],t*2,sky)
    flow([[258,80],[257,121],[252,166],[248,211],[251,264]],t*2,rose)
   }else if(k===3){
    flow([[134,240],[144,204],[167,158],[178,106],[200,59]],u*2,sky)
    flow([[249,263],[221,210],[202,156],[211,98],[222,38]],u*2,rose)
   }
  }else if(n===0){
   if(k!==1)for(const s of [-1,1]){
    const p=[[201,17],[201,60],[201,107],[201+s*38,151],[201+s*64,184],[201+s*87,220+18*volume]]
    flow(k?p.reverse():p,volume*(k?-2:2)+3,sky)
   }
  }else if(n===1){
   ink.save();ink.translate(400*x,197)
   for(let i=0;i<160;i++){
    const theta=2.4*i+t*.12+Math.sin(i*7)*.5,r=2.9*Math.sqrt(i)*(1+.14*Math.sin(3*i))
    ink.fillStyle=['#a25928bd','#f8bf6bbf','#cc813abf','#ffde96cc'][Math.floor(i*1.31)%4]
    ink.beginPath();ink.ellipse(r*Math.cos(theta),.77*r*Math.sin(theta),6+i%5,4+i%3,theta,0,7);ink.fill()
   }
   ink.restore()
   if(pinch>.15)for(const s of [-1,1]){
    const X=400*x-76,Y=197+s*(102-39*pinch)
    ink.strokeStyle=amber;ink.lineWidth=3;ink.beginPath();ink.moveTo(X-7,Y+s*8);ink.lineTo(X,Y);ink.lineTo(X+7,Y+s*8);ink.stroke()
   }
  }else if(n===2){
   const X=[145,118,177][k],Y=[51,186,133][k]
   ink.strokeStyle=amber;ink.lineWidth=2;ink.beginPath();ink.arc(X,Y,16,0,7);ink.stroke()
   ink.beginPath();ink.moveTo(X+16,Y);ink.lineTo(303,120);ink.stroke()
   ink.save()
   ink.beginPath();ink.arc(298,185,96,0,7);ink.stroke();ink.clip()
   ink.fillStyle='#182928';ink.fillRect(198,86,200,200)
   ink.drawImage(old,k===0?0:2*(k===1?103:206),122,388,440,199,92,198,189)
   ink.restore()
  }else{
   if(k===1){
    const f=smooth(u)
    for(let i=0;i<15;i++)dot(280+f*89+13*Math.cos(i*2.51),209-164*f+13*Math.sin(i*2.51),4,'#ffa790')
    dot(280+f*89,209-164*f,13,amber)
   }
   if(k===2){
    const r=4+61*smooth(u)
    ink.save();ink.beginPath();for(let j=0;j<=80;j++){const a=j*Math.PI/40,h=r*(1+.05*Math.cos(9*a));ink.lineTo(277+h*Math.cos(a),161+h*Math.sin(a))}ink.closePath();ink.clip()
    ink.drawImage(image,706,903,156,154,277-r,161-r,2*r,2*r)
    ink.restore()
   }
  }
  ink.restore()
  if(labels){
   if(n===4){
    badge(90,zoom?81:67,'Тристулковий');badge(312,zoom?81:67,'Мітральний')
   }else if(n===0)badge(200,377,['Вдих','Рівновага тисків','Видих'][k])
   else if(n===1){badge(200,71,'Перистальтична хвиля →');badge(400*x,321,'Хімус')}
   else if(n===2){badge(303,68,'Нефрон · схема');badge(204,369,['Фільтрація','Реабсорбція','Секреція'][k])}
   else badge(200,373,['Ріст фолікула','Вихід ооцита','Жовте тіло'][k])
  }
 }
 function refresh(){if(heart)paint();else if(video)render()}
 switcher.onclick=()=>{natural=!natural;refresh();if(!heart&&video)render()}
 image.onload=()=>{ready=true;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh);else refresh()}
 image.onerror=()=>{switcher.hidden=true}
 image.src=heart?'heart-section.png':'systems.png'
 return (n,t,active)=>{
  const show=natural&&ready&&active
  old.style.display=show?'none':''
  out.hidden=!show;switcher.hidden=!ready||!active
  switcher.textContent=show?'Схема':'Реалістичний вигляд'
  info.hidden=!show
  info.textContent=['Блакитні частинки показують рух повітря.','Звуження позаду хімусу просуває його вперед.','Збільшено окремі процеси в нефроні.','Зміни одного фолікула показано умовно.','Кольорові траєкторії показують напрямок кровотоку умовно.'][n]
  if(show)draw(n,t)
 }
})()
