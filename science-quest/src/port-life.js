import * as T from './vendor/three.module.js'
export function portLife(scene,sun,sky,crane){
 const box=(parent,size,color,x,y,z)=>{
  const a=new T.Mesh(new T.BoxGeometry(...size),new T.MeshStandardMaterial({color}))
  a.position.set(x,y,z);parent.add(a);return a
 }
 const ship=new T.Group()
 scene.add(ship)
 box(ship,[7,1,2.4],0x194459,0,0,0)
 box(ship,[6.9,.23,2.42],0xff6847,0,.25,0)
 box(ship,[1.4,1.6,2],0xfdf3dd,-2,1,0)
 box(ship,[1.45,.4,2.04],0x226883,-2,1.45,0)
 for(let j=0;j<6;j++)box(ship,[1.3,.8,.94],[0xfdb332,0xeb6841,0x16aa95][j%3],-.5+j%3*1.4,.91,j<3?-.51:.51)
 const walkers=[0,1,2].map(i=>{
  const person=new T.Group();scene.add(person)
  box(person,[.45,.58,.32],[0xffb535,0xdf7046,0x2184aa][i],0,.78,0)
  box(person,[.34,.34,.34],[0x824f35,0xf2bc89,0xb26c3b][i],0,1.21,0)
  box(person,[.42,.15,.48],0xfad549,0,1.42,.03)
  const legs=[-.12,.12].map(x=>box(person,[.17,.53,.22],0x1e394b,x,.27,0))
  return {person,legs}
 })
 const birds=[0,1,2,3].map(()=>{
  const bird=new T.Group();scene.add(bird)
  return {bird,wings:[-1,1].map(j=>box(bird,[.58,.045,.16],0xfff7dc,j*.27,0,0))}
 })
 const drops=new T.BufferGeometry()
 const positions=new Float32Array(900).map(()=>Math.random()*32-16)
 drops.setAttribute('position',new T.BufferAttribute(positions,3))
 const rain=new T.Points(drops,new T.PointsMaterial({color:0xcef5ff,size:.09}))
 scene.add(rain)
 const blue=scene.background.clone(),dusk=new T.Color(0x394466)
 return time=>{
  const dim=(1-Math.cos(time/22))*.5
  scene.background.copy(blue).lerp(dusk,dim)
  scene.fog.color.copy(scene.background)
  sun.intensity=1.4-dim;sky.intensity=.9-.32*dim
  ship.position.set(Math.sin(time*.09)*23,-.3+.09*Math.sin(time*2),-17)
  ship.rotation.y=Math.cos(time*.09)<0?Math.PI:0
  crane.rotation.y=.9*Math.sin(time*.43)
  walkers.forEach(({person,legs},i)=>{
   const t=time*.35+i*2
   person.position.set(10.5-i*8,0,8+2*Math.sin(t))
   person.rotation.y=Math.cos(t)<0?Math.PI:0
   legs[0].rotation.x=Math.sin(time*6+i)*.48;legs[1].rotation.x=-legs[0].rotation.x
  })
  birds.forEach(({bird,wings},i)=>{
   const t=time*.25+i*.3
   bird.position.set(15*Math.cos(t),8+Math.sin(t*2+i),13*Math.sin(t))
   bird.rotation.y=-t
   wings[0].rotation.z=Math.sin(time*6+i)*.65;wings[1].rotation.z=-wings[0].rotation.z
  })
  rain.visible=dim>.90;rain.position.y=8-(time*9)%10
 }
}
