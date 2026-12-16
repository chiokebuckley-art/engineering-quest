import * as T from './city-engine.js';
let cameraState={angle:.42,zoom:1,city:false};
export function cityView(canvas,{pos,spots,owned,branches,biz={team:[],towers:[]},night,name,visit,walk,reduced,openCity}){
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,4000);
 const sky=night?0x294064:0xaccfee;
 scene.background=new T.Color(sky);scene.fog=new T.Fog(sky,1430,2250);
 scene.add(new T.HemisphereLight(0xfffaff,0x98b6ee,1.92));
 const sun=new T.DirectionalLight(0xffedce,2.25);sun.position.set(-4,8,3);scene.add(sun);
 const geo=new T.BoxGeometry(),mat=new T.MeshLambertMaterial(),items=[],tmp=new T.Object3D(),colors=new Map();
 const navy=0x20304c,steel=0x476385,cream=0xfff6db,mint=0x43eabe,wood=0xd68449,gold=0xffbc3f,glass=0x80d9ec,ink=0x101d35;
 const block=(x,h,z,w,l,d,color,rot=0)=>items.push([x,h,z,w,l,d,color,rot]);
 function part(group,x,y,z,w,h,d,color){
 if(!colors.has(color))colors.set(color,new T.MeshLambertMaterial({color}));
 const m=new T.Mesh(geo,colors.get(color));m.scale.set(w,h,d);m.position.set(x,y,z);group.add(m);return m;
 }
 const agents=[];
 function human(x,z,suit,hair,skin,angle=0){
 const g=new T.Group();scene.add(g);g.position.set(x,0,z);g.rotation.y=angle;
 const legs=[],arms=[];
 for(const s of [-1,1]){
 legs.push(part(g,3.5*s,6,0,5,12,6,navy));part(g,3.5*s,1,1,6,3,9,ink);
 arms.push(part(g,s*8,18,0,4,12,6,suit));part(g,s*8,11,0,4,4,5,skin);
 }
 part(g,0,17,0,13,14,9,suit);part(g,0,22,4.6,6,5,1,cream);part(g,0,19,5,2,7,1,gold);
 part(g,0,31,0,15,14,14,skin);part(g,0,38,-1,17,5,16,hair);part(g,0,34,-6,16,7,4,hair);
 part(g,-5,35,6,7,4,3,hair);part(g,0,27,7,4,1,1,0xa44c48);
 for(let s of [-1,1]){part(g,3.5*s,31,7,2,3,1,ink);part(g,8*s,30,0,2,4,4,skin);}
 const shade=part(g,0,.45,0,21,.5,13,0x52637b);
 agents.push({g,legs,arms,angle,shade});return g;
 }
 const hero=human(pos.x,pos.y,0x12b69d,ink,0xc78154);
 const marker=part(hero,0,51,0,8,8,8,0xffdf49);marker.rotation.z=Math.PI/4;
 function plant(x,z,y=0){
 block(x,y+6,z,14,12,14,cream);block(x,y+13,z,15,3,15,wood);
 for(let i=-1;i<=1;i++)block(x+i*5,y+21-Math.abs(i)*3,z+i*3,7,17-Math.abs(i)*4,8,[0x208167,0x46c879,0x0e986c][i+1],.5);
 }
 // Street grid and roofs. Headquarters sits above the street on a two-storey podium.
 const road=-94;
 block(240,road-5,160,3400,10,3400,0x465675);
 let seed=185;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 const sites=[[-213,166],[697,166],[240,-205]];
 function tower(x,z,w,d,h,index){
 const base=road+6,skin=index>=0&&branches[index]?0x176b79:[0x416785,0x5f7898,0x384c70,0x747f9f][Math.floor(rand()*4)];
 block(x,base+h/2,z,w,h,d,skin);
 for(let y=base+15;y<base+h-6;y+=22){
 block(x,y,z,w+2,10,d+2,0x233a59);
 for(let j=-w/2+10;j<w/2-5;j+=18)block(x+j,y,z+d/2+1.5,13,8,1,rand()<.19?0xffd58a:0x7aa9c3);
 for(let s of [-1,1])block(x+s*(w/2+1.5),y,z,1,7,d-10,rand()<.15?gold:0x6a96ae);
 }
 block(x,base+h,z,w+6,5,d+6,index>=0&&branches[index]?mint:0x9eb4c4);
 block(x,base+h+9,z,w*.56,15,d*.46,steel);
 if(index>=0&&branches[index]){block(x,base+h+33,z,4,45,4,cream);block(x+20,base+h+49,z,40,17,4,mint);}
 }
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
 const x=240+i*455,z=166+j*371;
 if(!i&&!j)continue;
 const cx=x+(i>0?61:i<0?-61:0);
 block(cx,road+3,z,i?331:515,6,289,0x8399ad);
 const idx=sites.findIndex(([a,b])=>Math.abs(a-x)<5&&b===z);
 const height=idx>=0?(biz.towers[idx]?270+idx*34:branches[idx]?163:85):j>0&&Math.abs(i)<2?38:75+Math.floor(rand()*225);
 if(idx>=0){
 tower(cx,z,147,146,height,idx);
 if(biz.towers[idx]){
 const trim=[gold,0x5ff8eb,0xd794ff][idx];
 for(const side of [-1,1])for(const face of [-1,1])block(cx+side*73,road+height/2+8,z+face*73,7,height,7,trim);
 for(let k=0;k<4;k++)block(cx,road+height+10+k*8,z,158-k*22,7,156-k*22,k%2?navy:trim);
 block(cx,road+height+56,z,6,49,6,trim);
 }
 if(idx===1)for(const k of [-1,1])tower(cx+k*113,z,49,100,branches[idx]?110:54,-1);
 if(idx===2)for(let n=0;n<3;n++)block(cx,road+height+23+n*9,z,70-n*18,10,70-n*18,0x4f82a3);
 }else if((i+j)%4===0){
 block(cx,road+7,z,270,2,235,0x56a980);block(cx,road+9,z,158,2,85,glass);
 for(let k=-2;k<=2;k++){block(cx+k*39,road+26,z-84,7,33,7,wood);block(cx+k*39,road+53,z-84,32,39,33,0x389866,.4);}
 }else if((i+j)%2===0){
 tower(cx-62,z,86,132,height,-1);tower(cx+60,z+24,94,98,height*.55,-1);
 }else tower(cx,z,120+Math.floor(rand()*86),100+Math.floor(rand()*70),height,-1);
 for(let k of [-1,1])for(let m of [-1,1]){
 const tx=cx+k*121,tz=z+m*102;
 block(tx,road+19,tz,6,28,6,wood);block(tx,road+41,tz,31,36,32,0x358e76,.5);
 }
 }
 for(let i=-1200;i<=1600;i+=36)for(const z of [-20,351])block(i,road+1,z,18,1,2,cream);
 const cars=[];
 for(let i=0;i<14;i++){
 const g=new T.Group();scene.add(g);cars.push(g);part(g,0,5,0,32,9,15,[gold,cream,0xf97368,0x29aaae][i%4]);part(g,0,12,0,18,7,13,navy);
 for(const k of [-1,1])part(g,10*k,3,0,6,6,17,ink);
 }
 // Office shell, timber inlay, glass partitions and illuminated market wall.
 block(240,-90,166,520,8,290,0xd3cec9);
 block(240,-47,166,480,90,244,navy);
 for(let i=0;i<4;i++){block(240,-17-i*20,166,483,12,247,0x356687);for(let x=10;x<480;x+=20)block(x,-17-i*20,290,14,9,2,(x+i)%7===0?gold:glass);}
 block(240,-5,166,489,9,251,cream);
 for(let i=0;i<24;i++)for(let j=0;j<12;j++)block(10+20*i,-1,56+20*j,19.7,2,19.7,i>=16?((i+j)%2?0xeabb83:0xf5cd99):((i+j)%2?0xbbcee1:0xcedfea));
 block(240,36,45,485,73,5,navy);
 for(let i=0;i<12;i++){block(20+i*40,38,48,36,55,2,night?0x5373a5:glass);block(20+i*40,30,49,36,2,2,cream);}
 block(240,74,45,487,4,7,cream);
 block(240,.25,177,480,.4,32,0x43718b);for(let z of [162,192])block(240,.6,z,480,.4,2,0x75cfc5);
 for(const [z,d] of [[98,104],[244,81]]){
 block(318,8,z,5,16,d,steel);block(318,17,z,6,2,d,glass);
 for(let s of [-1,1])block(318,23,z+s*d*.48,4,46,4,navy);block(318,46,z,4,3,d,navy);
 }
 for(const x of [12,148,307,465])plant(x,70);
 if(owned(0))for(let x=25;x<475;x+=35)plant(x,54,10);
 const chart=(x,y,z,w,h)=>{
 block(x,y,z,w,h,3,ink);block(x,y,z+2,w-3,h-3,1,0x183455);
 for(let k=0;k<10;k++)block(x-w*.41+k*w*.091,y+Math.sin(k+1)*h*.17+(k-5)*h*.034,z+3,w*.059,h*(.14+rand()*.25),1,k%3?mint:0xff646e);
 };
 chart(234,42,53,120,50);
 function chair(x,z,color){
 block(x,2,z,20,3,18,navy);block(x,8,z,5,12,5,steel);block(x,14,z,22,5,19,color);block(x,24,z-9,22,24,5,color);
 }
 for(let i=0;i<6;i++){
 const x=spots[i][0],z=i<3?115:240,boss=i===2&&owned(2);
 const accent=[0x8a71d0,0x128882,0xc67944,0xc96058,0x4c83cb,0x0a827f][i];
 block(x,.25,z-10,120,.4,65,accent);block(x,.5,z-10,114,.25,59,i===2?0x80485c:0x7290a6);
 chair(x,z-23,navy);
 for(const s of [-1,1])block(x+s*40,10,z,12,20,26,navy);
 block(x,21,z,102,4,30,boss?gold:i>=2?wood:cream);block(x,15,z+12,90,9,3,accent);
 for(let j of i===1||i===4||i===2?[-1,1]:[1]){
 const a=x+j*20;block(a,28,z-2,4,12,4,steel);chart(a,38,z-3,36,23);
 }
 block(x,24,z+10,24,2,7,ink);block(x,25.2,z+10,20,.5,4,steel);block(x+42,27,z+7,6,8,6,cream);
 if(i===0||i===3||i===5){
 const colleague=human(x-30,z-20,accent,i===3?0x823e28:ink,i===0?0x995735:0xf4af79);
 colleague.scale.setScalar(1.14);
 }
 if(boss){block(x-43,33,z,5,20,5,gold);block(x-43,44,z,14,12,12,gold);}
 }
 if(owned(1))human(292,121,0x3484ff,wood,0xffbc88,-.45);
 if(biz.team[0])human(126,113,0x904ac4,ink,0xcb8866,-.3);
 if(biz.team[1])human(120,234,0x204e88,wood,0xf2b580,-.4);
 if(biz.team[2])human(184,226,0x9b315e,ink,0xcd976b,.4);
 const courier=human(56,179,0x405cb0,0x5d392e,0xf2b580);
 part(courier,12,11,0,6,11,14,0x823e28);
 const batch=new T.InstancedMesh(geo,mat,items.length);
 items.forEach(([x,y,z,w,h,d,color,r],i)=>{tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.y=r;tmp.updateMatrix();batch.setMatrixAt(i,tmp.matrix);batch.setColorAt(i,new T.Color(color));});scene.add(batch);
 // Movable office sign uses the profile's company name.
 const sign=document.createElement('canvas');sign.width=768;sign.height=144;
 const ctx=sign.getContext('2d');ctx.fillStyle='#162a46';ctx.fillRect(0,0,768,144);ctx.fillStyle='#8dfbe0';ctx.font='bold 85px sans-serif';ctx.textAlign='center';ctx.fillText(name.toUpperCase(),384,104,730);
 const tex=new T.CanvasTexture(sign);tex.colorSpace=T.SRGBColorSpace;
 const plaque=new T.Mesh(new T.PlaneGeometry(133,25),new T.MeshBasicMaterial({map:tex}));
 plaque.position.set(399,50,51);scene.add(plaque);
 const labels=[...document.querySelectorAll('[data-stop]')],hud=document.querySelector('#camHQ'),mode=cameraState;
 hud.hidden=false;canvas.style.touchAction='none';canvas.style.imageRendering='auto';
 const buttons=[...document.querySelectorAll('[data-site]')];
 buttons.forEach((b,i)=>b.onclick=()=>openCity(i));
 const vec=new T.Vector3(),ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0);
 let w=0,h=0,drag=null,angle=mode.angle,scale=1,lastX=pos.x,lastY=pos.y,dirty=true;
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 function center(){mode.city=false;mode.zoom=1;mode.angle=.42;dirty=true;}
 function control(cmd){
 if(cmd==='home')center();
 if(cmd==='city'){mode.city=!mode.city;mode.zoom=1;mode.angle=.42;}
 if(cmd==='follow'){mode.city=false;mode.zoom=mode.zoom>1.6?1:1.95;}
 if(cmd==='in'||cmd==='out')mode.zoom=clamp(mode.zoom*(cmd==='in'?1.25:.8),.75,2.1);
 if(cmd==='left'||cmd==='right')mode.angle+=(cmd==='left'?-.35:.35);
 dirty=true;
 }
 hud.querySelectorAll('button').forEach(b=>b.onclick=()=>control(b.dataset.cam));
 function anchor(b,x,y,z){
 vec.set(x,y,z).project(camera);
 b.style.left=(50+vec.x*50)+'%';b.style.top=(50-vec.y*50)+'%';
 }
 function frame(t,moving){
 if(!canvas.isConnected)return;
 const width=canvas.clientWidth,height=canvas.clientHeight;
 if(width!==w||height!==h){w=width;h=height;if(!w||!h)return;renderer.setPixelRatio(Math.min(1.65,devicePixelRatio));renderer.setSize(w,h,false);dirty=true;}
 const target=mode.zoom/(mode.city?2.55:1);
 angle+=(mode.angle-angle)*(reduced?1:.38);scale+=(target-scale)*(reduced?1:.38);
 const follow=clamp((scale-1)*1.4,0,1),x=240+(pos.x-240)*follow,z=166+(pos.y-166)*follow;
 const a=Math.sin(angle),b=Math.cos(angle),e=mode.city?.88:.76-.18*follow;
 const span=Math.max(587,425*w/h)/scale;
 camera.left=-span/2;camera.right=span/2;camera.top=span*h/w/2;camera.bottom=-camera.top;
 camera.position.set(x+1200*a*Math.cos(e),18+1200*Math.sin(e),z+1200*b*Math.cos(e));
 camera.lookAt(x,18,z);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 if(moving&&(lastX!==pos.x||lastY!==pos.y))hero.rotation.y=Math.atan2(pos.x-lastX,pos.y-lastY);
 hero.position.set(pos.x,1,pos.y);lastX=pos.x;lastY=pos.y;
 const step=moving&&!reduced?Math.sin(t/70):0;
 agents[0].legs.forEach((m,i)=>{m.rotation.x=step*(i?1:-1)*.65;agents[0].arms[i].rotation.x=-m.rotation.x;});
 marker.position.y=51+Math.sin(t/245)*3;marker.rotation.y=t/450;
 agents.slice(1).forEach(({g,angle},i)=>g.rotation.y=angle+Math.sin(t/950+i*2)*.26);
 const cycle=t/3000;courier.position.x=91+Math.sin(cycle)*60;courier.rotation.y=Math.cos(cycle)>0?1.57:-1.57;
 agents.at(-1).legs.forEach((l,i)=>l.rotation.x=Math.sin(t/104)*(i?1:-1)*.46);
 cars.forEach((g,i)=>g.position.set(((t*.064+i*157)%2060-1030)*(i%2?1:-1)+240,road+1,i%2?337:-11));
 labels.forEach((l,i)=>{l.hidden=mode.city;anchor(l,spots[i][0],3,i<3?136:263);});
 buttons.forEach((l,i)=>{l.hidden=!mode.city;anchor(l,sites[i][0]+(i===0?-61:i===1?61:0),biz.towers[i]?245+i*34:branches[i]?138:53,sites[i][1]);});
 const cityButton=hud.querySelector('[data-cam=city]'),caption=mode.city?'Back to HQ':'City map';
 if(cityButton.textContent!==caption)cityButton.textContent=caption;
 renderer.render(scene,camera);dirty=false;
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,angle:mode.angle};};
 canvas.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5){drag.moved=true;mode.angle=drag.angle-dx*4/w;dirty=true;}};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
 if(!drag||drag.moved){drag=null;return;}drag=null;
 const r=canvas.getBoundingClientRect();
 if(mode.city){center();return;}
 ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/w-1,1-2*(e.clientY-r.top)/h),camera);
 ray.ray.intersectPlane(plane,vec);
 const {x,z}=vec;
 // Test the monitor level as well as the ground so touching a screen works at an angle.
 ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-30),vec);
 const desk=spots.findIndex(([a,b])=>Math.abs(a-vec.x)<53&&Math.abs(b-31-vec.z)<20);
 if(desk>=0){visit(desk);return;}
 if(x<0||x>480||z<40||z>300)return;
 const i=spots.findIndex(([a,b])=>Math.abs(a-x)<61&&z>b-78&&z<b+2);
 if(i>=0)visit(i);else if(Math.abs(x-318)<14)walk(318,178);else walk(clamp(x,18,462),z>216?270:clamp(z,148,199));
 };
 canvas.onwheel=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();control(e.deltaY<0?'in':'out');}};
 return {frame,center,exitMap:()=>{if(mode.city)center();},needs:()=>dirty||Math.abs(mode.angle-angle)>.002||Math.abs(mode.zoom/(mode.city?2.55:1)-scale)>.002,
 direction:(x,y)=>[x*Math.cos(angle)+y*Math.sin(angle),y*Math.cos(angle)-x*Math.sin(angle)],
 dispose(){batch.dispose();mat.dispose();geo.dispose();colors.forEach(m=>m.dispose());tex.dispose();plaque.material.dispose();plaque.geometry.dispose();renderer.dispose();renderer.forceContextLoss();}};
}
