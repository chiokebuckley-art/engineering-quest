import {missions as list,ranks,eras} from './expeditions.js'
import {scene,launch} from './expedition-scene.js'
import {esc} from './visuals.js'
import {ADVENTURE_CONFIGS as regions} from './adventures-3d-data.js'

const coats=['#ff923d','#4ddfc3','#b38bff','#e96b96']
const btn=(cmd,t,cl='')=>`<button type="button" class="${cl}" data-ex="${cmd}">${t}</button>`
const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
const shuffled=()=>[0,1,2].map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
const fresh=()=>({level:0,stats:[],logs:[],stars:0,mode:0,coat:0,worlds:{}})
export function campaign(p){return p.expedition??=fresh()}
export function mount({player,profiles,save,visit,settings,auto,world}){
 const d=campaign(player),dialog=document.createElement('dialog')
 dialog.id='expedition'
 dialog.setAttribute('aria-label','Discovery Islands expedition')
 const opener=document.createElement('button')
 opener.className='ex-open'
 opener.textContent='⚑  Story missions'
 const root=document.querySelector('.adventure-3d-wrap')
 root.append(opener,dialog)
 let tab='play',message='',busy=false,parent=false,order=shuffled(),review=null
 const record=()=>save('expedition')
 function next(){
  const i=Math.min(d.level,list.length-1)
  return {i,step:0,k:list[i].a,hints:0,miss:0}
 }
 d.run??=next()
 const open=()=>{paint();if(!dialog.open)dialog.showModal()}
 opener.onclick=open
 dialog.onclose=()=>{opener.dispatchEvent(new Event('refresh'));parent=false;tab='play';review=null;message='';speechSynthesisSafe()?.cancel()}
 function speechSynthesisSafe(){return window.speechSynthesis}
 dialog.oncancel=e=>{if(busy)e.preventDefault()}
 const state=()=>review||d.run
 function due(){
  const now=day()
  for(let i=0;i<d.level;i++){
   const s=d.stats[i]
   for(const delay of [7,30])if(now-s.day>=delay&&!s['r'+delay])return {i,delay}
  }
  return {i:now%Math.max(1,d.level),delay:0}
 }
 function targetIndex(r,m){return r.step===5?r.goal:r.step===4?m.c:m.b}
 function exercise(){
  if(!review&&d.level>=list.length&&d.run.step!==6)return `<h2>A home beyond Earth</h2>${scene(list[8],8,4,30,true,true,coats[d.coat])}<p>Your colony has food, water, power and a working supply route. You reached Civilization Architect!</p>${btn('daily','Run a field challenge','gold')}`
  const r=state(),{i,step,k}=r,m=list[i],v=m.values[k],goal=m.calc(m.values[step===6?k:targetIndex(r,m)]),s=d.stats[i]??={tests:0,hints:0,miss:0}
  const choices=(arr)=>order.map(j=>btn('pick-'+j,arr[j])).join('')
  const select=m.values.map((n,j)=>d.difficulty===1&&step>=4&&targetIndex(r,m)!==j&&Math.abs(j-targetIndex(r,m))>1?'':btn('set-'+j,n+' '+m.unit,k===j?'selected':'')).join('')
  const stage=['Briefing','Prediction','Fair test','Explain','Rescue','New target','Restored'][step]
  const target=step>=4&&step<=5
  let panel=''
  if(step===0)panel=`<p>${m.story}</p><div class="pip"><b>Pip’s field note</b> ${m.lesson}</div>${btn('begin','Make a prediction →','gold')}`
  if(step===1)panel=`<p>${m.label}: <b>${m.values[m.a]} → ${m.values[m.b]} ${m.unit}</b></p><p>${m.predict}</p>${choices(m.options)}`
  if(step===2)panel=`<p>Change only <b>${m.label.toLowerCase()}</b>. Test ${m.values[m.a]} ${m.unit}, then ${m.values[m.b]} ${m.unit}.</p>${btn('test','Test '+v+' '+m.unit+' →','gold')}`
  if(step===3)panel=`<p>${m.check}</p>${choices(m.answers)}`
  if(target)panel=`<p>${step===5?'New request! ':''}Reach <b>${goal} ${m.u}</b>. Choose the ${m.label.toLowerCase()}.</p> ${d.difficulty===2?`<input type="number" step="any" aria-label="Calculated setting" placeholder="Enter ${m.unit}">`:`<div class="ex-steps">${select}</div>`}${btn('test',i<2?'Launch rover →':'Run test →','gold')}`
  if(step===6)panel=`<p>${review?'Field challenge complete.':m.tech+' unlocked. '+m.resource+' now supplies '+(list[i+1]?.site||'the colony')+'. Your 3D island received a facility upgrade and $150.'}</p>${btn('claim',review?'Return to story':i===8?'Visit the colony':'Next mission →','gold')}${btn('visit','Explore '+regions[m.region].regionName)}`
  const trail=d.logs.filter(l=>l.i===i).slice(-2).map(l=>Number(l.v)+' '+m.unit+' → '+Number(l.y)+' '+m.u).join('　·　')
  return `<div class="ex-grid"><section><small>${regions[m.region].regionName}　/　${m.site}</small><h2>${m.title}</h2>
  ${scene(m,i,k,goal,!!r.show,step===6,coats[d.coat])}
  <div class="ex-log">${trail||'Field log · Take a measurement to begin.'}</div>
  <div class="ex-tools">${btn('visit','Explore in 3D')}${btn('read','Listen')}${btn('math',d.mode?'Hide math':'Show math')}</div>
  ${d.mode||d.difficulty===2?'<p>'+m.math+'</p>':''}</section>
  <section class="ex-panel"><small>${review?'Challenge':('Mission '+(i+1)+' / 9')}　·　${stage}</small>
  <div class="ex-meter">${Array.from({length:7},(_,j)=>'<i class="'+(j<=step?'lit':'')+'"></i>').join('')}</div>
  ${panel}${step>0&&step<6?btn('hint','Ask Pip for a hint','quiet'):''}
  ${r.help?'<div class="pip">'+m.lesson+' '+(r.hints>1?m.math:'')+'</div>':''}
  ${d.coop?'<small>Pass to '+(step%2?'the navigator':'the engineer')+'</small>':''}
  <div role="status">${message}</div></section></div>`
 }
 function route(){
  const q=due()
  return `<h2>Technology route</h2><p>Each delivery supplies the next station. Each route adds $2 per second to its home island.</p>
  ${d.level?btn('daily',q.delay?q.delay+'-day review · '+list[q.i].title:d.daily===day()?'Practice again':'Daily field challenge · +1 star','gold'):''}
  <div class="ex-route">${list.map((m,i)=>`<article class="${i<=d.level?'lit':''}"><small>${i+1} · ${eras[i]}</small><h3>${m.tech}</h3>${i<d.level?'✓ '+m.resource+' → '+(list[i+1]?.site||'Lunar base')+btn('practice-'+i,'Replay challenge'):i===d.level?btn('play','Continue rescue →'):'Needs '+list[i-1].resource.toLowerCase()}</article>`).join('')}</div>`
 }
 function journal(){
  const finds=d.worlds.motion?.finds||0
  const facts=['Ramp crystal · Gravity pulls the rover downhill.','Crane crystal · A longer lever can lift a load with less force.','Dock crystal · Sliding friction transfers mechanical energy into heat.']
  return `<h2>Discovery museum</h2><p>Walk through the three gold crystals in Motion Harbor to collect field notes and earn $50 each.</p>${facts.map((fact,i)=>finds&(1<<i)?'<article>'+fact+'</article>':'').join('')}${btn('harbor','Hunt crystals in 3D')}<h3>Research log</h3>${d.logs.length?d.logs.slice(-25).reverse().map(l=>{const m=list[l.i];return `<p>${m.site} · ${Number(l.v)} ${m.unit} → <b>${Number(l.y)} ${m.u}</b> ${esc(l.result)}</p>`}).join(''):'Your measurements will appear here.'}`
 }
 function family(){
  return `<h2>Expedition crew</h2><p>${esc(player.name)} · ${ranks[d.level]} · ${Number(d.stars)} stars</p>
  <p>Choose a rover and expedition jacket color.</p><div class="ex-tools">${coats.map((c,j)=>btn('coat-'+j,['Amber','Mint','Violet','Rose'][j],d.coat===j?'selected':'')).join('')}</div>
  <h3>Challenge level</h3>${btn('difficulty',['Standard · five choices','Guided · fewer choices','Engineer · calculate the setting'][d.difficulty||0]+' ↻')}<p>Tap to change the level. Pip adds help after two misses.</p>${btn('coop',d.coop?'Switch to solo':'Play together · take turns')}${btn('profiles','Manage player profiles')}
  <h3>Parent report</h3>${parent?profiles.map(p=>{
   const f=campaign(p)
   return `<article><h3>${esc(p.name)} · ${Number(f.level)} rescues</h3>${f.stats.map((s,i)=>s?`<p><b>${list[i].site}</b> · ${+s.tests} tests · ${+s.hints} hints · ${+s.miss} misses · ${s.day?(s.independent?'Independent':'With support'):'In progress'}<br>7 days · ${esc(s.r7||'Pending')}　30 days · ${esc(s.r30||'Pending')}</p>`:'').join('')}</article>`
  }).join('')+btn('lock','Lock report'):`<p>Local profiles only. This PIN keeps the report out of casual view on this browser.</p><input aria-label="Parent PIN" type="password" inputmode="numeric" maxlength="6" placeholder="4–6 digit PIN">${btn('pin',localStorage.getItem('sq-family-pin')?'Unlock':'Set PIN and open')}${message}`}`
 }
 function paint(){
  dialog.innerHTML=`<header><div><small>SCIENCE QUEST　 /　 DISCOVERY ISLANDS</small><strong>${esc(player.name)}　·　${ranks[d.level]}　 ★ ${Number(d.stars)}</strong></div>${btn('close','Free play ×')}</header>
  <nav>${['play','route','log','crew'].map((x,j)=>btn(x,['Mission','Tech tree','Log','Crew'][j],tab===x?'selected':'')).join('')}</nav>
  <main>${({play:exercise,route,log:journal,crew:family})[tab]()}</main>`
 }
 function step(n){const r=state();r.step=n;r.help=false;order=shuffled();if(n===2)r.k=list[r.i].a}
 function finish(r,s,m){
  step(6)
  if(review){
   if(r.delay)s['r'+r.delay]=r.hints||r.miss?'With support':'Independent'
   if(r.daily&&d.daily!==day()){d.stars++;d.daily=day()}
  }else{
   s.day=day();s.independent=!r.hints&&!r.miss;d.level++;d.stars+=s.independent?3:2
   const w=world(m.region),b=regions[m.region].buildings[1+r.i%3].id
   w.funds+=150;w.buildingLevels[b]=Math.min(3,(w.buildingLevels[b]||0)+1)
   w.routes=(w.routes||0)+1
   if(r.i<2){w.height=m.values[r.k]/100;w.surface=r.i?'rubber':'smooth'}
  }
 }
 dialog.addEventListener('click',async e=>{
  const action=e.target.closest('[data-ex]')?.dataset.ex
  if(!action||busy)return
  const [a,num]=action.split('-'),j=Number(num),r=state(),m=list[r.i],s=d.stats[r.i]
  message=''
  if(['play','route','log','crew'].includes(a)){tab=a;parent=false}
  if(a==='close'){dialog.close();return}
  if(a==='profiles'){dialog.close();settings();return}
  if(a==='visit'||a==='harbor'){dialog.close();visit(a==='harbor'?'motion':m.region);return}
  if(a==='math'){if(r.step>0&&r.step<6&&!d.mode&&d.difficulty!==2){r.hints++;s.hints++}d.mode=1-d.mode}
  if(a==='difficulty')d.difficulty=((d.difficulty||0)+1)%3
  if(a==='coop')d.coop=!d.coop
  if(a==='coat'){d.coat=j;world('motion').coat=j}
  if(a==='lock')parent=false
  if(a==='pin'){
   const val=dialog.querySelector('input').value
   if(!/^\d{4,6}$/.test(val))message='Use 4 to 6 digits.'
   else{
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('sq:'+val))
    const hash=Array.from(new Uint8Array(digest)).join('.')
    if(!localStorage.getItem('sq-family-pin'))localStorage.setItem('sq-family-pin',hash)
    parent=localStorage.getItem('sq-family-pin')===hash
    if(!parent)message='Check the PIN.'
   }
  }
  if(a==='read'){
   if(speechSynthesisSafe()){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(m.title+'. '+dialog.querySelector('.ex-panel').innerText))}
   else{message='Read aloud is unavailable in this browser.';paint()}
   return
  }
  if(a==='begin')step(1)
  if(a==='hint'){s.hints++;r.hints++;r.help=true}
  if(a==='pick'){
   if(j===0){step(r.step+1);message=r.step===2?'Test your prediction.':'Use what you discovered.';r.show=false}
   else{s.miss++;r.miss++;r.help=true;message='Try again. Compare what changed with what stayed fixed.'}
  }
  if(a==='set'){r.k=j;r.show=false}
  if(a==='test'){
   if(d.difficulty===2&&r.step>=4){
    const answer=Number(dialog.querySelector('input').value)
    const ix=m.values.indexOf(answer)
    if(ix<0){message='Use one of the available settings: '+m.values.join(', ')+' '+m.unit;paint();return}
    r.k=ix;r.show=false;paint()
   }
   busy=true;dialog.querySelectorAll('button').forEach(b=>b.disabled=true)
   await launch(m,r.i,r.k,matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('reduced'))
   busy=false
   const v=m.values[r.k],y=m.calc(v),goal=m.calc(m.values[targetIndex(r,m)]),hit=y===goal
   d.logs.push({i:r.i,v,y,result:r.step===2?'Observation':hit?'✓ Delivered':'Target '+goal+' '+m.u})
   d.logs=d.logs.slice(-150);s.tests++;r.show=true
   if(r.step===2){
    if(r.k===m.a){r.k=m.b;r.show=false;message='First reading: '+y+' '+m.u+'. Now compare.'}
    else{step(3);message='Check the two measurements in your field log.'}
   }else if(!hit){
    s.miss++;r.miss++;message='Measured '+y+' '+m.u+'. '+(y<goal?'Too low.':'Too high.')+' Try changing one setting.'
    if(r.miss>=2){r.help=true;message+=" "+m.math}
   }else if(r.step===4){
    step(5);r.goal=[0,1,2,3,4].find(x=>![m.a,m.b,m.c].includes(x));r.show=false;message='Delivery made. Can you do it again at another target?'
   }else finish(r,s,m)
  }
  if(a==='claim'){if(review)review=null;else d.run=next()}
  if(a==='daily'||a==='practice'){
   const q=a==='daily'?due():{i:j,delay:0}
   const goal=Math.floor(Math.random()*5)
   review={...q,step:5,k:(goal+2)%5,goal,hints:0,miss:0,daily:a==='daily'}
   tab='play'
  }
  paint()
  if(['claim','begin','pick','play','route','crew','log','daily','practice'].includes(a))dialog.scrollTop=0
  if(!['pin','lock','read','play','route','crew','log'].includes(a))await record()
 })
 if(auto)open()
}
