// Reuse Engineering Quest's pinned Three.js build.
import {W as Renderer,c as Scene,P as Camera,G as Group,M as Mesh,
 B as Box,f as Cylinder,g as Cone,n as Gem,av as Paint,H as Sky,D as Sun,
 l as Color,V as Vector,au as Fog,I as Instances} from '../assets/three.module-Do8Ym09H.js'
const $=id=>document.getElementById(id)
export function world(){
 const render=new Renderer({canvas:$('view'),antialias:true}),scene=new Scene(),camera=new Camera(50,1,.1,180)
 const pi=Math.PI, sin=Math.sin,cos=Math.cos
 function resize(){
  render.setPixelRatio(Math.min(devicePixelRatio,1.6))
  render.setSize(innerWidth,innerHeight,false)
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize)
 scene.background=new Color(0x9fe0fa);scene.fog=new Fog(0xb8e8ef,31,92)
 const sun=new Sun(0xffefcf,2.2);sun.position.set(6,10,4)
 scene.add(new Sky(0xfffaff,0xc7ebfc,1.8),sun)
 const mats=new Map(),cube=new Box(),round=new Cylinder(.5,.5,1,12),peak=new Cone(.5,1,7),gem=new Gem(.6,0)
 function part(g,c,x,y,z,w,h,d,shape=cube){
  if(!mats.has(c)) mats.set(c,new Paint({color:c,flatShading:true,shininess:4}))
  let m=new Mesh(shape,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
 }
 function group(g,x=0,z=0){let a=new Group();a.position.set(x,0,z);g.add(a);return a}
 const dark=0x234157,wood=0xb26738,gold=0xffb430,cream=0xfff0ce,glass=0x48c4de
 const land=group(scene),site=group(scene),hero=group(scene),body=group(hero),truck=group(scene)
 // Batch the fixed scenery so even a full district has few draw calls.
 function batch(root){
  let sets=new Map();root.updateMatrixWorld(true)
  root.traverse(o=>{if(o.isMesh){let k=o.geometry.uuid+o.material.uuid;if(!sets.has(k))sets.set(k,[]);sets.get(k).push(o)}})
  root.children.forEach(o=>{if(o.isInstancedMesh)o.dispose()});root.clear()
  for(const arr of sets.values()){
   let o=arr[0],m=new Instances(o.geometry,o.material,arr.length)
   arr.forEach((a,i)=>m.setMatrixAt(i,a.matrixWorld));root.add(m)
  }
 }
 const floor=group(scene);part(floor,0x7bc09c,0,-.3,0,8,.6,7);part(floor,0x478e88,0,-.85,0,7.6,.5,6.6);for(let i=-3;i<=3;i++){part(floor,0x9ad5af,i,.004,0,.024,.006,7);part(floor,0x9ad5af,0,.004,i,8,.006,.024)}
 const legs=[],arms=[]
 for(let s of [-1,1]){
  legs.push(part(body,dark,s*.17,.36,0,.28,.58,.32))
  arms.push(part(body,0xbc663f,s*.45,.96,0,.21,.66,.26))
  part(body,0x192c42,s*.17,.12,-.04,.31,.22,.46)
 }
 const jacket=part(body,0x149b9c,0,1,0,.72,.8,.46)
 part(body,gold,0,.89,0,.74,.13,.48)
 part(body,wood,0,1,.32,.58,.65,.28);part(body,cream,0,1.1,.48,.32,.1,.05)
 part(body,0xc87f50,0,1.71,0,.72,.66,.64)
 part(body,0x402d30,0,1.78,.21,.77,.58,.34)
 for(let s of [-1,1])part(body,dark,.15*s,1.7,-.33,.085,.11,.04)
 part(body,gold,0,2,-.06,1,.13,1,round);part(body,gold,0,2.14,0,.83,.28,.83,round)
 part(body,cream,0,2.28,0,.14,.05,.76)
 part(hero,0x5a775e,0,.02,0,1.25,.02,.84,round)
 part(truck,gold,0,.48,0,1.65,.55,.83);part(truck,glass,.42,.95,0,.64,.53,.82)
 for(let i of [-1,1])for(let j of [-1,1])part(truck,dark,i*.52,.26,j*.43,.49,.2,.49,round).rotation.x=pi/2
 let target,step,over=false,yaw=0,speed=0,hop=0,move=[0,0],keys={},last=0,working=false,testing=0,blocks=[],tint,active
 const pos=s=>[(s%5-2)*8,(2.5-Math.floor(s/5))*8]
 function tree(g,x,z,h){
  part(g,wood,x,h*.26,z,.36,h*.55,.36)
  for(let j=0;j<2;j++)part(g,j?0x46ad78:0x1c805d,x,h*(.58+j*.27),z,h*(.72-.18*j),h*.7,h*(.72-.18*j),peak)
 }
 function structure(g,type,level,r,turn,color,tiles){
  let a=group(g);a.rotation.y=turn*pi/2
  let h=Math.min(2.1,Math.max(.15,r))
  if(type===1){
   for(let x of [-2,2])for(let z of [-1,1])part(a,dark,x,.41,z,.3,.82,.3)
   part(a,0x229fce,0,.035,0,6,.07,3.6)
  }else part(a,0xa2acaa,0,.14,0,4.8,.28,3.8)
  if(!level)return
  if(tiles){
   let [w,d,mask]=tiles
   for(let i=0;i<w*d;i++)if(mask.includes(i))part(a,color,((i%w+.5)/w-.5)*4.6,type===1?.92:(active.key==="arithmetic.count"?2.34:.35),(Math.floor(i/w)+.5-d/2)*3.6/d,4.45/w,.15,3.48/d)
   if(active.key==="arithmetic.count"){
    for(let x of [-2,2])for(let z of [-1.58,1.58])part(a,wood,x,1.28,z,.2,2.1,.2)
    return
   }
   if(level<2)return; if(type===0){for(let s of [-1,1])for(let z of [-1.65,1.65])part(a,wood,2*s,1.3,z,.18,2,.18);for(let s of [-1,1])part(a,color,s*1.08,2.73,0,2.56,.27,3.65).rotation.z=-s*.4;return}
  }
  if(type===1){
   if(!tiles)part(a,wood,0,.9,0,5*h,.26,2.6)
   for(let z of [-1.37,1.37]){
    for(let x of [-2,0,2])part(a,cream,x,1.35,z,.15,.85,.15)
    if(level>1)part(a,color,0,1.75,z,5.3,.15,.15)
   }
  }else if(type===2){
   part(a,glass,0,.4+1.4*h,0,3,2.8*h,3,round)
   for(let y of [.5,.4+2.8*h])part(a,dark,0,y,0,3.2,.22,3.2,round)
   if(level>1)part(a,color,0,1+2.8*h,0,3.45,1.1,3.45,peak)
  }else if(type===3){
   part(a,cream,0,2*h+.3,0,.42,4*h,.42,round)
   let hub=group(a);hub.position.set(0,4*h+.3,.36)
   part(hub,gold,0,0,0,.55,.55,.55,gem)
   if(level>1)for(let i=0;i<3;i++){let blade=group(hub);blade.rotation.z=i*2*pi/3;part(blade,color,0,1,0,.32,2,.14)}
  }else if(type===4){
   for(let x of [-1.65,1.65])part(a,dark,x,1.3*h+.3,0,.38,2.6*h,.38)
   if(level>1){part(a,color,0,2.6*h+.35,0,4.8,.43,.6);part(a,gold,0,1.9*h+.25,0,.2,1.4*h,.2)}
  }else{
   part(a,cream,0,1.14*h+.44,0,4,2.28*h,3)
   part(a,wood,0,.4+.82*h,1.54,.8,1.64*h,.12)
   for(let x of [-1.22,1.22])part(a,glass,x,.42+1.3*h,1.55,.81,.76*h,.14)
   if(level>1)for(let s of [-1,1])part(a,color,s*1.08,2.28*h+.92,0,2.56,.27,3.65).rotation.z=-s*.4
  }
 }
 function reset(job,done,stage,shirt,beacon){
  active=job;step=stage;blocks=[];yaw=0;over=false;$('cam').textContent='Overhead'
  land.children.forEach(o=>o.dispose?.());land.clear()
  tint=[0xed6845,0x19a898,0x466fc1,0xf29c29,0x8b64bf][job.d%5]
  if(!mats.has(shirt))mats.set(shirt,new Paint({color:shirt}));jacket.material=mats.get(shirt)
  part(land,0x309ecc,0,-1.14,0,190,.4,190)
  part(land,0xecc997,0,-.76,0,46,1.16,54)
  part(land,[0x8fcd70,0x9bcfa3,0xc5cb85,0x98d0ad,0xc9b2a0][job.d%5],0,-.34,0,43,.68,50)
  for(let i=-3;i<=3;i++)part(land,0xf6d499,0,.01,i*8,42,.02,1.95)
  for(let i=-2.5;i<=2.5;i++)part(land,0xf6d499,i*8,.008,0,2,.018,48)
  for(let i=0;i<48;i++){
   let x=sin(i*13)*37,z=cos(i*13)*43
   part(land,i%2?0x72989e:0x587c95,x,-1,z,13,8+i%11,14,peak)
   if(i%3===0)part(land,cream,x,(8+i%11)*.32-1,z,4.7,(8+i%11)*.36,5,peak)
   tree(land,i%2?21:-21,i-24,2+i%4)
   if(i%3===0)tree(land,i*.86-20,-24,3+i%3)
  }
  for(let i=0;i<30;i++){
   let [x,z]=pos(i),g=group(land,x,z)
   if(i===job.slot)continue
   if(done[i]){
    let v=done[i]
    let prev=active;active={key:v.key}
    draw(v.type,2,1,v.turn,v.tiles,v.value,v.mode)
    while(site.children.length)g.add(site.children[0])
    active=prev;blocks.push([x,z])
   }else{
    tree(g,-1,-1,2.2+(i+job.d)%4)
    for(let j=0;j<4;j++)part(g,j%2?gold:cream,1+sin(j),.18,cos(j),.3,.45,.3,gem)
   }
  }
  let [x,z]=pos(job.slot);target={x,z};site.position.set(x,0,z)
  for(let dx of [-2.7,2.7])for(let dz of [-2.1,2.1]){
   part(land,wood,x+dx,.62,z+dz,.14,1.24,.14)
   part(land,gold,x+dx,1.27,z+dz,.3,.23,.3)
  }
  for(let j=0;j<3;j++){
   part(land,wood,x-3,.22+j*.41,z+3.3,1.6,.38,.38)
   part(land,0x7793a4,x+3,.19+j*.37,z+3.3,1.24,.34,.67)
  }
  let tower=group(land,x>0?-23:23,z-5)
  part(tower,0x6f8878,0,-.45,0,5,1,5,round)
  for(let i=0;i<beacon;i++)part(tower,i%4<2?cream:0xe54b3c,0,.4+i*.8,0,3-i*.12,.8,3-i*.12,round)
  if(beacon>=12){part(tower,gold,0,10.3,0,2,1.4,2,round);part(tower,dark,0,11.5,0,3,1,3,peak)}
  batch(land);home()
 }
 function home(){hero.position.set(target.x,0,target.z+4.6);yaw=0;body.rotation.y=0}
 function draw(type,level,ratio,turn,tiles,value,mode){
  site.clear()
  if(active.key==='arithmetic.mult'&&level){
   part(site,wood,0,.1,0,5,.18,4)
   for(let i of tiles[2])tree(site,i%5-2,Math.floor(i/5)-1.5,1.32)
   return
  }
  if(active.key==='arithmetic.shapes'&&level){
   for(let i of tiles[2]){
    let a=group(site);a.rotation.y=Math.floor(i/4)*pi/2
    part(a,wood,i%4-1.5,.65,2,.93,1.3,.16);part(a,cream,i%4-1.5,1.32,2,.95,.12,.2)
   }
   return
  }
  if(mode==='angle'&&level){
   part(site,dark,0,.24,0,5.2,.45,5.2,round)
   for(let i=0;i<36;i++){
    let a=group(site);a.rotation.y=i*pi/18;part(a,i%9?cream:gold,0,.5,2.28,.06,.07,i%9?.24:.52)
   }
   let arm=group(site);arm.rotation.y=-value*pi/180
   part(arm,gold,0,.7,-1.1,.2,.25,2.2);part(arm,tint,0,.85,-2.16,.52,.6,.52,gem)
   if(level>1)part(site,cream,0,1,0,.5,1.5,.5,round)
   return
  }
  if(mode==='beam'&&level){
   for(let x of [-2,2])part(site,dark,x,1.14,0,.36,2.3,1)
   let length=Math.min(6,4*Math.max(0,ratio))
   part(site,gold,-2+length/2,2.46,0,length,.32,.77)
   if(level===2)part(site,tint,-2+length/2,2.99,0,length,.7,.27)
   return
  }
  if(mode==='fluid'&&level){
   part(site,dark,0,.18,0,3.9,.34,3.9,round)
   for(let y=0;y<=10;y++)part(site,y===10?gold:cream,-1.9,.36+y*.25,0,.4,.07,.15)
   part(site,glass,0,.34+Math.min(1.5,ratio)*1.25,0,3.4,Math.min(1.5,ratio)*2.5,3.4,round)
   if(level===2)part(site,dark,0,3,0,3.8,.2,3.8,round)
   return
  }
  if(mode==='track'&&level){
   let stop=active.boss?5:4
   part(site,dark,0,.25,.83,5.8,.3,1.6)
   for(let i=0;i<stop;i++){
    const offset=value===(active.boss?30:12)?0:value===20?1:.5;const v=active.boss?10-2*(i+offset):2*(i+offset)
    part(site,i%2?tint:glass,(i+.5)*5/stop-2.5,.14+v*.15,-.75,4.85/stop,v*.3,.52)
   }
   let gate=-2.5+3.8*Math.min(1.42,ratio)
   for(let z of [.12,1.54])part(site,gold,gate,1,z,.12,1.2,.12)
   part(site,gold,gate,1.6,.83,.12,.12,1.62)
   return
  }
  if(mode==='signal'&&level){
   part(site,dark,0,1.48,0,5.6,3,.22)
   for(let i=0;i<=60;i++){
    let z=sin(i*pi*value/30)
    part(site,0x5cf2da,i/12-2.5,1.54+z*1.12,.17,.09,.11,.12)
   }
   return
  }
  structure(site,type,level,ratio,turn,tint,tiles)
 }
 function point(){
  let dx=step===0?-3:step===1?3:0
  return new Vector(target.x+dx,dx?1.6:1.9,target.z+(dx?3.3:1.8))
 }
 function distance(){let p=point();return Math.hypot(p.x-hero.position.x,p.z-hero.position.z)}
 function travel(){let p=point();hero.position.set(p.x,0,p.z+1.45);yaw=0;body.rotation.y=0}
 function jump(){if(!hop&&!working)speed=6}
 $('jump').onclick=jump
 $('cam').onclick=()=>{over=!over;$('cam').textContent=over?'Follow':'Overhead'}
 let pad=$('pad'),drag=null
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);stick(e)}
 function stick(e){
  if(!pad.hasPointerCapture(e.pointerId))return
  let r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,m=Math.max(32,Math.hypot(x,y))
  move=[x/m,y/m];pad.firstChild.style.transform='translate('+32*move[0]+'px,'+32*move[1]+'px)'
 }
 pad.onpointermove=stick;pad.onlostpointercapture=()=>{move=[0,0];pad.firstChild.style.transform=''}
 $('view').onpointerdown=e=>{drag=e.clientX;$('view').setPointerCapture(e.pointerId)}
 $('view').onpointermove=e=>{if(drag!==null){yaw-=(e.clientX-drag)*.009;drag=e.clientX}}
 $('view').onlostpointercapture=()=>drag=null
 onkeydown=e=>{if($('sheet').open||working)return;keys[e.code]=true;if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyE')$('act').click()}
 onkeyup=e=>delete keys[e.code];onblur=()=>keys={}
 function tick(t){
  requestAnimationFrame(tick)
  let dt=Math.min(.05,(t-last)/1000);last=t
  if(!target||$('sheet').open)return
  let p=hero.position,k=(a,b)=>Number(!!(keys[a]||keys[b]))
  let x=move[0]+k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),z=move[1]+k('KeyS','ArrowDown')-k('KeyW','ArrowUp')
  let walk=!working&&Math.hypot(x,z)>.1
  if(walk){
   let angle=Math.atan2(x,z)+yaw,dx=sin(angle)*dt*6,dz=cos(angle)*dt*6
   let allowed=(a,b)=>Math.abs(a)<20.8&&Math.abs(b)<24.9&&![...blocks,[target.x,target.z]].some(([u,v])=>Math.abs(a-u)<2.5&&Math.abs(b-v)<2.24)
   if(allowed(p.x+dx,p.z))p.x+=dx
   if(allowed(p.x,p.z+dz))p.z+=dz
   body.rotation.y=angle+pi
  }
  hop=Math.max(0,hop+speed*dt);speed=hop?speed-15*dt:0;body.position.y=hop
  legs.forEach((l,i)=>{l.rotation.x=walk?sin(t*.013+i*pi)*.65:0;arms[i].rotation.x=-l.rotation.x})
  hero.visible=!working;land.visible=!working;floor.visible=working;floor.position.copy(site.position)
  let focus=working?site.position:p,high=over&&!working
  let radius=high?4:working?Math.max(9,6/camera.aspect):Math.max(7.6,6.8/camera.aspect)
  camera.position.set(focus.x+radius*sin(yaw),high?25:working?radius*.74:radius*.59,focus.z+radius*cos(yaw))
  camera.lookAt(focus.x-(working?0:2)*sin(yaw),working?1.15:.95,focus.z-(working?0:2)*cos(yaw))
  truck.visible=t<testing
  if(truck.visible)truck.position.set(target.x+3-(testing-t)/340,active.key==='arithmetic.trial'?1.03:.05,target.z+(active.key==='arithmetic.trial'?0:3))
  if((active.key==='calculus.integral'||active.key==='calculus.trial')&&truck.visible){
   const t0=1-(testing-t)/2050
   truck.position.set(target.x-2.5+3.8*(active.boss?2*t0-t0*t0:t0*t0),.45,target.z+.83)
  }
  if(active.key==='arithmetic.trial'&&truck.visible&&site.children[0]){
   const offset=3-(testing-t)/340,ang=site.children[0].rotation.y
   truck.position.x=target.x+offset*cos(ang);truck.position.z=target.z-offset*sin(ang);truck.rotation.y=ang
  }else truck.rotation.y=0
  render.render(scene,camera)
  let v=point().project(camera),m=$('marker')
  m.hidden=working||v.z>1;m.style.left=Math.max(5,Math.min(95,(v.x+1)*50))+'%';m.style.top=(1-v.y)*50+'%'
 }
 requestAnimationFrame(tick)
 return {reset,draw,travel,distance,stage(n){step=n},work(b){working=b;keys={};yaw=0},test(){testing=performance.now()+2050}}
}
