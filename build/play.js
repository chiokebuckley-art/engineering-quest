import jobs from './contracts.js'
import {world} from './world.js'
const $=id=>document.getElementById(id), sheet=$('sheet'),bench=$('bench')
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const read=k=>JSON.parse(localStorage.getItem(k)||'null')
const profiles=read('engineering-quest.profiles')||{profiles:[]},id=profiles.active||'guest'
const key='eq.construction.v1.'+id,name=profiles.profiles.find(p=>p.id===id)?.name||'Guest'
const fresh=()=>({current:0,coins:25,shirt:0x149b9c,builds:{},drafts:{},stats:{},depot:0,dates:{}})
let mode, data=read(key)||fresh(),game,job,d,stats,idx,tiles,type,busy=false,timer
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0)
const count=s=>Object.keys(s.builds).length
const today=()=>new Date().toLocaleDateString('sv-SE')
const grid={'arithmetic.count':[3,2],'arithmetic.mult':[5,4],'arithmetic.shapes':[4,4],'arithmetic.trial':[12,4],'geometry.quads':[8,3],'geometry.slices':[4,4],'vectorcalc.surface-int':[3,3]}
const actionNames={track:'Place the finish gate',angle:'Set turntable bearing',fluid:'Fill the vessel',beam:'Cut the beam',signal:'Tune the signal',scale:'Calibrate the model'}
const parts=['Cottage','Crossing','Cistern','Turbine','Gantry']
const palette=[0x149b9c,0xed5441,0x7349be,0x1d58a1,0xeb8b21]
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}
 catch{alert('Storage is full or disabled. This session cannot be saved.')}
}
function note(t){clearTimeout(timer);$('note').textContent=t;$('note').style.display='block';timer=setTimeout(()=>$('note').style.display='none',3000)}
function panel(title,body){
 sheet.innerHTML='<button class="close" aria-label="Close">×</button><small>Engineering Quest • '+esc(name)+'</small><h2>'+esc(title)+'</h2>'+body
 sheet.querySelector('.close').onclick=()=>sheet.close()
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const btn=(text,id,cls='')=>'<button class="'+cls+'" id="'+id+'">'+esc(text)+'</button>'
const on=(id,fn)=>$(id).onclick=fn
function lighthouse(){
 return Math.min(12,data.depot+sum(profiles.profiles.filter(p=>p.id!==id).map(p=>read('eq.construction.v1.'+p.id)?.depot||0)))
}
function project(){
 return ({'arithmetic.mult':'Orchard','arithmetic.shapes':'Fence','arithmetic.count':'Shelter','calculus.integral':'Test track','calculus.trial':'Braking track'})[job.key]||({angle:'Turntable',beam:'Beam',fluid:'Vessel',signal:'Oscilloscope'})[mode]||parts[type]
}
function load(i){
 idx=i;data.current=i;job=jobs[i]
 const k=job.key
 stats=data.stats[k]??={miss:0,hints:0,tests:0,fixes:0}
 d=data.drafts[k]??={step:0,value:job.answer===0?1:0,turn:0,mask:[],layer:0}
 tiles=grid[k]
 type=data.builds[k]?.type??(k==='arithmetic.trial'?1:tiles?0:/tank|flow|liters|pump|volume|liquid|water/i.test(job.task)?2:/angle|wheel|wave|frequency|rotate/i.test(job.task)?3:/bridge|cable|length|distance|span|track|rail/i.test(job.task)?1:(job.slot+job.d)%5)
 mode=tiles?'tile':/degrees|° hinge|alternate interior angle|angle in a 50|supplement/.test(job.task)&&job.answer>2?'angle':
 /frequency in Hz|frequency index|frequency of|frequency at/.test(job.task)?'signal':/tank|fill|flow|liters|pump|volume|liquid|water|L of| L |cistern/.test(job.task)&&job.answer>0?'fluid':/bridge|cable|length|distance|span|track|rail|cut|beam|brace/i.test(job.task)&&job.answer>0?'beam':'scale'
 if(['calculus.integral','calculus.trial'].includes(k))mode='track'
 let done={}
 for(let j of jobs)if(j.d===job.d&&data.builds[j.key])done[j.slot]=data.builds[j.key]
 game.reset(job,done,d.step,data.shirt,lighthouse())
 sheet.close();leave();save()
}
function draw(){
 const r=job.answer===0?1+Math.abs(d.value):d.value/job.answer
 game.draw(type,d.layer,Math.max(0,r),d.turn,tiles?[...tiles,d.mask]:null,d.value,mode)
}
function hud(){
 game.stage(d.step)
 let built=data.builds[job.key]
 let stage=['Collect cedar from the left stack.','Pick up steel at the right stack.','Approach the gold posts and open your plans.'][d.step]
 $('goal').innerHTML='<small>'+esc(job.world)+' • '+(job.boss?'Emergency':'Site '+(job.slot+1))+' · '+data.coins+' gears</small><b>'+esc(job.title)+'</b>'+(built?'✓ '+project()+' complete. Explore or take another contract.':stage)
 $('act').textContent=built?'Next site ▸':['Get cedar','Get steel','Build'][d.step]
 $('goto').textContent=built?'Visit build':'Go to '+['cedar','steel','site'][d.step]
 draw()
}
function leave(){
 if(d.practice)d=data.drafts[job.key]
 bench.innerHTML=''
 document.body.classList.remove('building');bench.hidden=true;game.work(false);hud()
}
function next(){load((idx+1)%jobs.length)}
on('goto',()=>game.travel())
on('act',()=>{
 if(data.builds[job.key])return next()
 if(game.distance()>2.55){game.travel();return note('You’re in reach. Tap '+$('act').textContent+' again.')}
 if(d.step<2){d.step++;save();hud();note(d.step===1?'Cedar packed • find the steel':'Supplies ready • head to the gold posts');return}
 build()
})
function begin(){
 clearTimeout(timer);$('note').style.display='none'
 game.work(true);document.body.classList.add('building');bench.hidden=false
 $('goal').innerHTML='<small>'+project()+' • '+esc(job.title)+'</small><b>'+esc(job.task)+'</b>'
}
function build(){
 begin()
 if(d.layer===2)return testPanel()
 if(d.layer===1)return assemble()
 bench.innerHTML='<small>1 / 3 • Align foundation</small><p>Drag the scene to inspect. Rotate the footprint, then snap it to the posts.</p><div class="row">'+btn('Back','back')+btn('Rotate','turn')+btn('Place','place','primary')+'</div>'
 on('back',leave);on('turn',()=>{d.turn=(d.turn+1)%4;draw();save();note('Facing '+d.turn*90+'°')})
 on('place',()=>{d.layer=1;save();assemble()})
}
function assemble(){
 begin()
 let max=Math.max(5,Math.ceil(Math.abs(job.answer)*1.65)),step=Number.isInteger(job.answer)?1:.01
 let signed=job.answer<0||/negative|sign|elevation|reflect|imaginary/i.test(job.task)
 bench.innerHTML='<small>2 / 3 • '+(tiles?(job.key==='arithmetic.mult'?'Plant orchard':job.key==='arithmetic.shapes'?'Fence the boundary':'Lay the tiles'):actionNames[mode])+'</small>'+
 (tiles?'<div class="grid" style="grid-template-columns:repeat('+tiles[0]+',1fr)">'+Array.from({length:tiles[0]*tiles[1]},(_,i)=>'<button aria-label="Tile '+(i+1)+'" data-tile="'+i+'"></button>').join('')+'</div><div class="row">'+btn('Lay row','row')+btn('Clear','clear')+'<b id="total"></b></div>':
 '<div class="row">'+btn('−','minus')+'<input style="flex:2" id="value" aria-label="Blueprint value" type="text" inputmode="decimal" value="'+d.value+'">'+btn('+','plus')+(signed?btn('±','sign'):'')+'</div><input type="range" aria-label="Adjust blueprint" id="range" min="'+(signed?-max:0)+'" max="'+max+'" step="'+step+'" value="'+d.value+'"><div id="gauge"></div>')+
 '<div class="row">'+btn('Back','back')+btn('Formula','formula')+btn('Fit parts','fit','primary')+'</div>'
 function update(){
  if(tiles){
   d.value=d.mask.length
   bench.querySelectorAll('[data-tile]').forEach((el,i)=>el.classList.toggle('on',d.mask.includes(i)))
   $('total').textContent=d.value+(job.key==='arithmetic.mult'?' trees':job.key==='arithmetic.shapes'?' segments':' tiles')
  }else{
   $('range').value=d.value
   $('gauge').textContent=({track:'Set the gate distance. Try left and right sums to estimate the trip.',angle:'Rotate from the north mark • clockwise',beam:'Span the gap between the two supports.',fluid:'Bring the fill level to the gold mark.',signal:'Count the waves on the display.',scale:'Drag to experiment or type the exact value.'})[mode]
  }
  draw();save()
 }
 if(tiles){
  bench.querySelectorAll('[data-tile]').forEach((el,i)=>el.onclick=()=>{d.mask=d.mask.includes(i)?d.mask.filter(n=>n!==i):[...d.mask,i];update()})
  on('row',()=>{for(let i=0;i<tiles[0]*tiles[1];i+=tiles[0]){
   let row=Array.from({length:tiles[0]},(_,j)=>i+j)
   if(row.some(j=>!d.mask.includes(j))){d.mask=[...new Set([...d.mask,...row])];break}
  }update()})
  on('clear',()=>{d.mask=[];update()})
 }else{
  const set=n=>{d.value=Number(n.toFixed(4));$('value').value=d.value;update()}
  $('value').oninput=e=>{let n=Number(e.target.value.replace(',','.'));if(Number.isFinite(n)&&Math.abs(n)<1e7){d.value=n;update()}}
  $('range').oninput=e=>set(+e.target.value)
  on('plus',()=>set(d.value+1));on('minus',()=>set(d.value-1))
  if(signed)on('sign',()=>set(-d.value))
 }
 if(mode==='track'){
  $('gauge').insertAdjacentHTML('afterend','<div class="row">'+btn('Left sum','left')+btn('Right sum','right')+btn('Midpoints','mid')+'</div>')
  for(let [id,offset] of [['left',0],['right',1],['mid',.5]])on(id,()=>{
   const stop=job.boss?5:4
   let heights=Array.from({length:stop},(_,i)=>job.boss?10-2*(i+offset):2*(i+offset))
   d.value=sum(heights);$('value').value=d.value;update()
   $('gauge').textContent='('+heights.join(' + ')+') m/s × 1 s = '+d.value+' m'
  })
 }
 update()
 on('formula',guide);on('back',leave)
 on('fit',()=>{
  if(!tiles&&(!$('value').value.trim()||Number($('value').value.replace(',','.'))!==d.value))return note('Enter a number first.')
  d.layer=2;draw();save();testPanel()
 })
}
function testPanel(){
 begin()
 bench.innerHTML='<small>3 / 3 • Commission the '+project()+'</small><h3>Installed value • '+d.value+'</h3><div class="row">'+btn('Adjust','adjust')+btn('Formula','formula')+btn('Test build','test','primary')+'</div>'
 on('adjust',()=>{d.layer=1;save();assemble()});on('formula',guide)
 on('test',()=>{
  if(busy)return
  stats.tests++
  let error=Math.abs(job.answer-d.value)
  if(error>1e-6){
   stats.miss++;d.layer=1;save();assemble()
   panel('Inspection failed','<p>'+(tiles?error+' uncovered spaces remain. Tap the missing tiles.':d.value+' is too '+(d.value<job.answer?'low':'high')+' for the plan. Check the units and try again.')+'</p><div class="tip">'+esc(job.method)+'</div>'+btn('Repair','repair','primary'))
   on('repair',()=>sheet.close());return
  }
  if(d.practice){
   stats.reviews=(stats.reviews||0)+1;save();leave();note('Review passed • original build preserved');return
  }
  busy=true;stats.fixes+=Number(stats.miss>0)
  let bonus=job.boss?60:15
  if(!data.dates[today()])bonus+=10
  data.dates[today()]=(data.dates[today()]||0)+1
  data.coins+=bonus;data.builds[job.key]={type,turn:d.turn,key:job.key,mode,value:d.value,tiles:tiles?[...tiles,d.mask]:null,day:today(),independent:!stats.miss&&!stats.hints}
  save();bench.hidden=true;$('goal').innerHTML='<small>Commissioning</small><b>✓ Design matched • '+d.value+'</b>Delivery on the way'
  $('moves').inert=true;document.querySelector('header').inert=true;game.test()
  setTimeout(()=>{
   busy=false;$('moves').inert=false;document.querySelector('header').inert=false;leave()
   panel(job.boss?'Emergency resolved':'Site commissioned','<h3>+'+bonus+' gears • '+count(data)+' sites built</h3><p>'+esc(job.task)+'</p><div class="tip">'+esc(job.method)+'<br>Final setting • '+d.value+'</div><div class="row">'+btn('Explore','explore')+btn('Next site','next','primary')+'</div>')
   on('next',next);on('explore',()=>sheet.close())
  },2100)
 })
}
function guide(){
 if(!data.builds[job.key]){stats.hints++;save()}
 panel(job.title,'<p>'+esc(job.task)+'</p><div class="tip"><small>Method</small><br>'+esc(job.method)+'</div><div id="lesson"></div><details><summary>How to play</summary>Walk with the pad or WASD. Drag to turn. Use Go to for a shortcut. Collect cedar and steel, place the foundation, then fit the parts. The model scales with your setting. Tests check the math. The buildings are illustrations, not structural simulations.</details>')
 let slot=$('lesson')
 import('./lessons/'+job.d+'.js').then(({default:cards})=>{
  let card=cards[job.slot]
  if(!card)return
  slot.innerHTML='<details open><summary>'+esc(card.title)+'</summary><p>'+esc(card.text)+'</p>'+card.steps.map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>'+card.terms.map(([k,v])=>'<details><summary>'+esc(k)+'</summary>'+esc(v)+'</details>').join('')
 }).catch(()=>slot.textContent='The example is offline. The method above still works.')
}
on('book',guide)
function recommended(){
 let pool=jobs.filter(j=>!data.builds[j.key]&&!j.boss)
 let weak=jobs.filter(j=>data.stats[j.key]?.miss).map(j=>j.d)
 let focus=pool.filter(j=>weak.includes(j.d))
 return [...new Set([...focus.slice(0,1),...pool.filter(j=>j.d===job.d),...pool])].slice(0,3)
}
function map(district=job.d){
 const worlds=jobs.filter(j=>j.boss)
 const list=arr=>arr.map(j=>'<button data-job="'+jobs.indexOf(j)+'" class="list '+(data.builds[j.key]?'done':'')+'">'+(data.builds[j.key]?'✓ ':j.boss?'⚡ ':j.slot+1+'. ')+esc(j.title)+'<span>'+esc(j.academy)+' · '+esc(j.world)+'</span></button>').join('')
 panel('Contracts','<small>Daily shift • '+(data.dates[today()]||0)+' built today</small><p>First build each day earns 10 extra gears. Repair practice comes first.</p>'+list(recommended())+'<hr><select id="district" aria-label="Academy">'+worlds.map(j=>'<option value="'+j.d+'" '+(district===j.d?'selected':'')+'>'+esc(j.academy)+' · '+esc(j.world)+'</option>').join('')+'</select>'+list(jobs.filter(j=>j.d===district)))
 $('district').onchange=e=>map(+e.target.value)
 sheet.querySelectorAll('[data-job]').forEach(el=>el.onclick=()=>load(+el.dataset.job))
}
on('map',()=>map())
on('bag',()=>{
 let n=count(data),rank=['Apprentice','Builder','Structural engineer','Systems engineer','Chief engineer','Civilization architect'][[5,20,50,100,200].filter(v=>n>=v).length]
 panel('Field pack','<h3>'+rank+' · '+data.coins+' gears</h3><p>'+n+' / 292 sites • '+Object.values(data.builds).filter(v=>v.independent).length+' independent</p><p>Cedar × '+Number(d.step>0&&!data.builds[job.key])+' · Steel × '+Number(d.step>1&&!data.builds[job.key])+'</p><h3>Work jacket</h3><div class="row">'+palette.map(c=>'<button aria-label="Jacket '+c+'" data-color="'+c+'" style="background:#'+c.toString(16)+'">'+(data.shirt===c?'✓':'')+'</button>').join('')+'</div><p>Switch colors free. Spend gears in Crew to build the family lighthouse.</p>'+btn('Field guide','guide')+(data.builds[job.key]?btn('Practice again','practice','list'):''))
 if($('practice'))on('practice',()=>{
  let saved=data.builds[job.key]
  d={step:2,value:0,turn:saved.turn,mask:[],layer:1,practice:true}
  sheet.close();game.travel();build()
 })
 sheet.querySelectorAll('[data-color]').forEach(el=>el.onclick=()=>{data.shirt=+el.dataset.color;load(idx)})
 on('guide',guide)
})
function crew(){
 let people=[...profiles.profiles]
 if(!people.some(p=>p.id===id))people.push({id,name})
 let total=0
 let rows=people.map(p=>{
  let s=p.id===id?data:read('eq.construction.v1.'+p.id)||fresh()
  total+=s.depot
  const stat=k=>sum(Object.values(s.stats).map(v=>v[k]))
  return '<h3>'+esc(p.name)+'</h3><p>'+count(s)+' builds · '+Object.values(s.builds).filter(v=>v.independent).length+' independent · '+stat('hints')+' guide opens · '+stat('miss')+' failed tests · '+stat('fixes')+' repairs · '+Object.values(s.stats).reduce((n,v)=>n+(v.reviews||0),0)+' reviews · '+s.depot+' lighthouse blocks</p>'
 }).join('')
 panel('Family lighthouse','<p>Team project for profiles in this browser. Every 25 gears adds a block.</p><div style="background:linear-gradient(#398fb9,#94d9de);padding:10px;border-radius:16px;text-align:center">'+(total>=12?'🌟':'')+Array.from({length:12},(_,i)=>'<div style="height:10px;margin:auto;width:'+(26+i*4)+'px;background:'+(12-i>total?'#22537755':i%4<2?'#fff7d8':'#df593c')+'"></div>').join('')+'🌊 🌊 🌊 🌊</div><p>'+total+' / 12 blocks • '+data.coins+' gears available</p>'+(total<12?btn('Contribute 25 gears','give','primary'):'<h3>Beacon online!</h3>')+'<hr>'+rows+'<small>Independent = first test passed without opening the guide.</small>')
 if($('give'))on('give',()=>{if(data.coins<25){$('give').textContent='Build more sites to earn gears';return}data.depot++;data.coins-=25;save();if(bench.hidden)hud();crew()})
}
on('family',crew)
try{
 game=world();const params=new URLSearchParams(location.search),start=params.has("district")?jobs.findIndex(j=>j.d===Number(params.get("district"))&&j.slot===Number(params.get("site"))):-1;load(start<0?data.current:start);history.replaceState(null,"",location.pathname)
 if(!data.intro){
  panel('Build Your World','<h3>Welcome, '+esc(name)+'</h3><p>Build the marked site. Use the joystick to walk toward the gold diamond, or tap Go to cedar. Collect both supplies, build and test.</p><p>Drag to turn. Open Contracts to visit any academy. Each profile saves on this browser.</p>'+(id==='guest'?'<p>Guest world • create or select a player in Engineering Quest for a personal world.</p>':'')+btn('Start building','start','primary'))
  on('start',()=>{data.intro=true;save();sheet.close()})
 }
}catch(e){console.error(e);panel('Could not start the world','<p>'+esc(e.message)+'</p><p>Open in a browser with WebGL 2 enabled.</p>')}
