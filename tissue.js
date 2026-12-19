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
    float v=smoothstep(.45,.79,y);
    float atr=mound(p,vec2(.5,.40),vec2(.4,.12));
    float m=x<.457?.26:.68;
    float l=mound(p,vec2(m,.52),vec2(.105,.075));
    float wall=bell((x-.49)/.052);
    z=.125*mound(p,vec2(.5,.5),vec2(.43,.62))-.068*mound(p,vec2(m,.52),vec2(.104,.23))+.033*wall;
    z+=a*.048*v+.024*l*b;
    p.x-=(x-.5)*(.148*a*v+.107*atr*state.z);
    p.y-=a*.116*max(0.,y-.48)+state.z*atr*.026;
    p.x+=.037*a*v*(y-.48);
    p.y+=l*(b*.052-.024);
    p.x+=(x-m)*l*b*.67;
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
    if(organId==4)uv=vec2(.5,.46)+uv*vec2(.499,.54);
    else uv=vec2(float(organId)*.5,0.)+uv*vec2(.5,.466);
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
 const ovary=new Image()
 const villus=new Image()
 const detail=new Image()
 if(!heart){
  detail.onload=()=>{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh);else refresh()}
  villus.onload=ovary.onload=detail.onload
  villus.src="villus.png"
  ovary.src='ovary-atlas.png'
  detail.src='micro-motion.png'
 }
 function closeUp(n,k,u){
  const g=ink,cyan='#54ecff',gold='#ffce4a'
  const plate=i=>i>1?g.drawImage(ovary,(i-2)*887,0,887,887,0,0,400,400):g.drawImage(detail,i%2?630:2,2,622,622,0,0,400,400)
  function call(x,y,text,X,Y){
   g.lineWidth=1.6;g.strokeStyle='#ffedbb';g.beginPath();g.moveTo(x,y-4);g.lineTo(X,Y);g.stroke()
   dot(X,Y,4,gold);badge(x,y,text)
  }
  function stream(points,col){
   g.save();g.shadowColor='#071516';g.shadowBlur=5
   flow(points,u*2,col,5)
   const [x,y]=points.at(-1),[a,b]=points.at(-2)
   g.translate(x,y);g.rotate(Math.atan2(y-b,x-a))
   g.beginPath();g.moveTo(-12,-8);g.lineTo(2,0);g.lineTo(-12,8)
   g.lineWidth=4;g.strokeStyle=col;g.stroke();g.restore()
  }
  if(n===1){
   g.drawImage(villus,0,0,400,400)
   badge(201,20,'Просвіт кишки')
   if(k===0){
    stream([[27,145],[79,145],[116,145],[142,145],[160,145],[143,174],[141,213],[164,236]],cyan)
    call(320,92,'Ентероцит',260,128)
    call(102,295,'Капіляр',141,260)
   }else if(k===1){
    stream([[366,170],[322,170],[283,170],[259,170]],gold)
    for(let i=0;i<5;i++)dot(262+7*Math.cos(i*2.51),173+7*Math.sin(i*2.51),3+smooth(u)*2,gold)
    call(110,96,'Ентероцит',261,156)
    call(311,264,'Хіломікрон',260,182)
   }else{
    stream([[260,170],[238,171],[210,170],[192,182],[192,240],[192,295],[192,348]],gold)
    call(106,300,'Лімфа',193,276)
    call(308,104,'Хіломікрон',246,170)
   }
   badge(200,385,['Глюкоза й амінокислоти → кров','Утворення хіломікронів','Хіломікрони → лімфа'][k])
   return
  }
  if(n===2&&renalOverview){
   g.drawImage(image,0,587,625,667,14,5,365,390)
   // Keep the overview and the magnified view in the same coordinate frame.
   const source=k===0?[112,65]:k===1?[83,189]:[228,194]
   const [x,y]=source
   const r=58+3*Math.sin(u*12.566)
   g.strokeStyle='#ffe7a5';g.lineWidth=1.6
   g.beginPath();g.arc(x,y,10,0,7);g.stroke()
   g.beginPath();g.moveTo(x+8,y-5);g.lineTo(316,76);g.stroke()
   g.save();g.beginPath();g.arc(321,74,r,0,7);g.clip()
   if(k===0)g.drawImage(detail,4,4,617,617,321-r,74-r,2*r,2*r)
   else if(k===1)g.drawImage(detail,635,0,610,610,321-r,74-r,2*r,2*r)
   else g.drawImage(image,279,841,187,187,321-r,74-r,2*r,2*r)
   g.restore();g.stroke()
   if(k===0){
    stream([[355,149],[323,152],[289,159],[259,160],[239,149]],'#ff7772')
    stream([[313,76],[323,98],[344,106],[359,118]],cyan)
    call(112,325,'Кіркова речовина',61,246)
    badge(183,26,'Клубочок')
   }else if(k===1){
    for(const X of [298,343])stream(X===298?[[X,97],[X,75],[X,50]]:[[X,50],[X,75],[X,97]],X===298?cyan:gold)
    badge(173,26,'Каналець')
    call(90,322,'Піраміда',152,270)
    for(const path of [[[112,127],[147,143],[179,156],[205,183]],[[92,176],[145,175],[182,178],[205,183]],[[101,246],[152,225],[178,212],[206,190]]])stream(path,gold)
   }else{
    stream([[293,62],[319,71],[338,88],[350,109]],gold)
    stream([[208,182],[230,190],[249,211],[265,241],[272,278],[274,316],[275,350],[275,388]],gold)
    call(116,288,'Ниркова миска',218,192)
    call(337,289,'Сечовід',274,319)
    badge(160,26,'Відтік сечі')
   }
   return
  }
  if(n===2){
   plate(k?1:0)
   if(!k){
    stream([[145,209],[149,248],[161,300],[229,296],[277,299],[328,339],[372,374]],cyan)
    stream([[269,167],[303,178],[321,200],[300,250],[278,295]],cyan)
    call(123,38,'Капіляри клубочка',191,121)
    call(320,73,'Капсула',354,138)
    call(113,364,'Первинна сеча',211,301)
   }else{
    const col=k===1?cyan:gold
    for(const x of [88,198,309]){
     const path=[[x,270],[x+4,229],[x,191],[x-3,154],[x,113]]
     stream(k===1?path:path.reverse(),col)
    }
    badge(200,41,'Кров у капілярі')
    badge(200,319,'Просвіт канальця')
    badge(200,385,k===1?'Глюкоза повертається у кров':'Речовина переходить у сечу')
   }
   return
  }
  plate(2)
  const t=k+u, growth=smooth(t),release=smooth((t-1.1)/.67)
  const X=281,Y=120
  function contour(r,h,fold){
   g.beginPath()
   for(let j=0;j<=120;j++){
    const a=j*Math.PI/60,m=1+fold*(Math.sin(a*11)+.4*Math.sin(17*a))
    g.lineTo(X+r*m*Math.cos(a),Y+h*m*Math.sin(a))
   }
   g.closePath()
  }
  // Model the antrum, then the inward folding of the follicular wall.
  const collapse=smooth((t-1.48)/.52)
  const radius=42+43*growth-55*collapse
  const inner=radius*.88
  g.save()
  contour(91,82,.01);g.clip()
  if(t<1||t>1.48){
   const wall=g.createRadialGradient(X,Y,radius*.77,X,Y,94)
   wall.addColorStop(0,'#782538');wall.addColorStop(.52,'#da8779');wall.addColorStop(1,'#a4454a')
   g.globalAlpha=.58*(1-growth+collapse);g.fillStyle=wall;g.fillRect(185,26,200,185)
   for(let j=0;j<140;j++){
    const a=j*2.4,r=radius+(91-radius)*((j*47)%139)/139
    dot(X+r*Math.cos(a),Y+r*.89*Math.sin(a),1+j%3,'#d37e72')
   }
   g.globalAlpha=1
  }
  contour(radius,inner,.09*collapse);g.clip()
  const fluid=g.createRadialGradient(X-8,Y+20,2,X,Y,radius)
  fluid.addColorStop(0,'#ffccac');fluid.addColorStop(1,'#823449')
  g.fillStyle=fluid;g.globalAlpha=.79*(1-growth+collapse);g.fillRect(184,28,200,200)
  g.restore()
  if(k===1){
   const w=20*Math.sin(Math.PI*smooth((u-.03)/.94))
   g.save();g.beginPath();g.moveTo(326-w,18);g.lineTo(326+w,18);g.lineTo(307+w,67);g.lineTo(307-w,67);g.closePath()
   g.fillStyle='#062020';g.fill();g.restore()
   for(let i=0;i<10;i++){
    const q=(release*1.5+i/10)%1
    dot(311+q*(27+i*2),64-q*41,Math.max(.01,w*.17),'#ffcb9e')
   }
  }
  if(k<2){
   const x=268-26*growth+86*release+21*smooth((release-.86)/.14),y=133+28*growth-139*release
   g.save();g.translate(x,y);g.rotate(release*1.2)
   for(let j=0;j<34;j++)dot((16+j%3)*Math.cos(j*2.4),(16+j%3)*Math.sin(j*2.4),3.5,'#f5bc87')
   g.fillStyle='#fff5d6';g.beginPath();g.arc(0,0,13,0,7);g.fill()
   dot(0,0,12,'#f08846');dot(3,-2,5,'#8f354b');g.restore()
   call(105,205,'Ооцит',x-15,y+4)
   if(!k)call(127,40,'Фолікул',X-radius*.7,Y-inner*.64)
   else call(138,38,'Місце розриву',317,42)
  }else{
   // Luteal tissue replaces the collapsed follicle from the periphery.
   g.save()
   g.globalAlpha=smooth(u*1.35);plate(3);g.restore()
   call(126,39,'Жовте тіло',260,73)
  }
  badge(200,374,['Ріст фолікула','Вихід ооцита','Утворення жовтого тіла'][k])
 }
 function airTree(k,u,volume){
  // Branch coordinates on the atlas plate, projected with the breathing surface.
  function point(x,y){
   if(!project||gl.isContextLost())return [400*x/627,400*y/584]
   let a=x/627,b=y/584
   const w=Math.max(0,Math.min(1,(b-.18)/.54))
   const z=(.088+.059*volume)*Math.exp(-(((a-(a<.5?.253:.756))/.208)**2+((b-.55)/.36)**2))
   const scale=400/(1-.28*z)
   return [200+scale*(a-.5)*(1+w*w*(3-2*w)*(.125*volume-.087)),200+scale*(b-.5+Math.max(0,b-.24)*(.158*volume-.132))]
  }
  const tracks=[
   [[314,16],[314,90],[314,150],[313,203]],
   [[313,203],[272,237],[229,282],[193,340],[163,375]],
   [[313,203],[357,236],[397,286],[421,327],[453,370]],
   [[272,237],[252,203],[225,163],[188,137]],
   [[357,236],[381,200],[403,163],[451,137]],
   [[272,237],[221,242],[171,233],[119,221]],
   [[357,236],[414,239],[458,225],[508,211]],
   [[229,282],[175,278],[125,268],[86,285]],
   [[397,286],[446,287],[480,302],[524,292]],
   [[193,340],[158,350],[113,373],[68,395]],
   [[421,327],[467,339],[514,373],[554,394]],
   [[163,375],[140,401],[117,446],[92,480]],
   [[163,375],[152,421],[154,458],[146,494]],
   [[453,370],[489,412],[501,449],[536,480]],
   [[453,370],[446,413],[448,444],[436,488]]
  ]
  const tips=[]
  for(const [i,branch] of tracks.entries()){
   if(i<3)continue
   const [x,y]=branch.at(-1),[a,b]=branch.at(-2)
   for(const sign of [-1,1]){
    const end=[x+.37*(x-a)+sign*.27*(y-b),y+.37*(y-b)-sign*.27*(x-a)]
    tips.push([[x,y],end])
   }
  }
  const progress=k===0?smooth(u):k===1?1:1-smooth(u)
  ;[...tracks,...tips].forEach((branch,i)=>{
   const nodes=branch.map(v=>point(...v))
   const start=i===0?0:i<3?.19:i<9?.34:i<11?.47:i<15?.57:.76
   const level=Math.min(1,Math.max(0,(progress-start)/(i===0?.19:i<3?.38:i<15?.24:.15)))
   ink.save()
   ink.beginPath();nodes.forEach(([x,y])=>ink.lineTo(x,y))
   ink.lineWidth=i===0?12:i<3?9:i<15?5:2.4
   ink.strokeStyle='rgba(3,52,80,'+(.15+.59*level)+')';ink.stroke()
   ink.lineWidth*=.48;ink.strokeStyle='rgba(68,230,255,'+(.14+.68*level)+')';ink.stroke()
   if(k!==1){
    const count=i<3?6:i<15?4:2
    for(let j=0;j<count;j++){
     const q=((progress*3+j/count)%1)
     if(q>level)continue
     const p=q*(nodes.length-1),h=Math.floor(p),r=p-h
     const [x,y]=nodes[h],[X,Y]=nodes[h+1]
     dot(x+(X-x)*r,y+(Y-y)*r,i<3?4:i<15?3:2,'#79faff')
    }
   }
   if(i>=15){
    const [x,y]=nodes.at(-1)
    for(let j=0;j<4;j++){
     ink.beginPath();ink.arc(x+3*Math.cos(1.57*j),y+3*Math.sin(1.57*j),2+level*1.65,0,7)
     ink.fillStyle=level>.4?'#9ef6ffee':'#ffcfacaa';ink.fill()
     ink.lineWidth=.7;ink.strokeStyle='#124953';ink.stroke()
    }
   }
   ink.restore()
  })
  badge(82,32,k===0?'Вдих ↓':k===1?'Потік = 0':'Видих ↑')
 }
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
  if(n===2||n===3||(n===1&&absorbing)){closeUp(n,k,u);ink.restore();return}
  if(zoom){ink.translate(-132,-180);ink.scale(1.8,1.8)}
  if(project&&!gl.isContextLost())project(n,n===4?systole:n===1?x:volume,n===4?open:pinch,smooth(t-1)-smooth((t-2)/2),t)
  else{
   const w=image.width/2
   ink.drawImage(image,heart?w:n*w,heart?577:0,w,heart?677:584,0,0,400,400)
  }
  if(n===4){
   if(k<2){
    flow([[79,40],[79,94],[81,159],[104,217],[111,271]],t*2,sky)
    flow([[366,129],[317,137],[270,162],[274,211],[263,280]],t*2,rose)
   }else if(k===3){
    flow([[128,277],[148,219],[174,166],[195,122],[252,88],[328,83]],u*2,sky)
    flow([[248,286],[226,235],[211,178],[169,128],[138,91],[159,56],[215,40]],u*2,rose)
   }
  }else if(n===0){
   airTree(k,u,volume)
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
  }
  ink.restore()
  if(labels){
   if(n===4){
    for(const [x,y,X,Y,title] of [[79,zoom?115:113,zoom?55:104,zoom?211:215,'Тристулковий'],[318,zoom?114:111,zoom?353:269,zoom?191:204,'Мітральний']]){
     ink.strokeStyle='#ffe6a9';ink.lineWidth=1.6;ink.beginPath();ink.moveTo(x,y);ink.lineTo(X,Y);ink.stroke();dot(X,Y,4,amber);badge(x,y,title)
    }
   }else if(n===0)badge(200,377,['Вдих','Рівновага тисків','Видих'][k])
   else if(n===1){badge(200,71,'Перистальтична хвиля →');badge(400*x,321,'Хімус')}
  }
 }
 function refresh(){if(heart)paint();else if(video)render()}
 switcher.onclick=()=>{natural=!natural;refresh();if(!heart&&video)render()}
 image.onload=()=>{ready=true;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh);else refresh()}
 image.onerror=()=>{switcher.hidden=true}
 image.src='organ-atlas.png'
 return (n,t,active)=>{
  const loaded=n===3?ovary.naturalWidth:n===2?detail.naturalWidth&&ready:n===1&&absorbing?villus.naturalWidth:ready
  const show=(natural||(n===2&&renalOverview||n===1&&absorbing))&&loaded&&active
  old.style.display=show?'none':''
  out.hidden=!show;switcher.hidden=!loaded||!active||(n===2&&renalOverview||n===1&&absorbing)
  switcher.textContent=show?'Схема':'Атлас'
  info.hidden=!show
  info.textContent=['Блакитні частинки показують рух повітря.','Звуження позаду хімусу просуває його вперед.','Збільшено окремі процеси в нефроні.','Зміни одного фолікула показано умовно.','Кольорові траєкторії показують напрямок кровотоку умовно.'][n]
  if(show&&n===2)info.textContent=['Фільтрація · з крові в порожнину капсули','Реабсорбція · з канальця у кров','Секреція · з крові в каналець'][Math.floor(t)]
  if(show&&n===0)info.textContent=['Трахея → бронхи → бронхіоли → альвеоли','Світлі грона на кінцях бронхіол — альвеоли','Повітря виходить із легень до трахеї'][Math.floor(t)]
  if(show&&n===1&&absorbing)info.textContent='Кишкова ворсинка у поздовжньому розрізі'
  if(show&&n===2&&renalOverview)info.textContent=['Кров надходить до нирки · У капсулі утворюється фільтрат','У канальці відбувається обмін із кров’ю · У пірамідах сеча прямує до чашечок','Миска → сечовід → сечовий міхур'][Math.floor(t)]
  if(show&&n===3)info.textContent=['Рідина накопичується всередині фолікула','Ооцит виходить через розрив стінки','Клітини стінки утворюють жовте тіло'][Math.floor(t)]
  if(show)draw(n,t)
 }
})()
