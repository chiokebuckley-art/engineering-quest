import {board} from './island-art.js?v=1'
const types=[
 // name, unlock count, price, housing, food, energy, description
 ['Cottage',0,4,4,0,0,'Welcome four settlers. Your boat supplies four food.'],
 ['Farm',1,4,0,6,0,'Grow six food to feed your people.'],
 ['Market',1,4,4,0,0,'Open four homes above the shops.'],
 ['Windmill',1,4,0,0,3,'Generate three units of clean power.'],
 ['Workshop',3,6,0,0,1,'Make spare parts. Earn two extra bricks per supply job.'],
 ['Water tower',3,6,0,6,0,'Irrigate more fields for six extra food.'],
 ['School',4,6,4,0,0,'Open four student rooms. Unlock a bigger town.'],
 ['Robot lab',5,6,4,0,0,'Robots build four more homes.'],
 ['Power plant',6,8,0,0,4,'Generate four units of power for the island.'],
 ['Observatory',7,8,0,0,1,'Track the stars and provide one unit of solar power.'],
 ['Science center',8,8,0,6,0,'Grow six food in a rooftop greenhouse.'],
 ['Spaceport',11,10,0,0,2,'Build the launch pad and add two units of power.']
]
const names=types.map(t=>t[0])
const icons=['🏠','🌽','🛒','⚙️','🛠️','💧','🏫','🤖','⚡','🔭','🧪','🚀']
const key=id=>'eq.island.1.'+id
const get=k=>JSON.parse(localStorage.getItem(k)||'null')
const save=id=>get('engineering-quest.save'+(id==='p1'?'':'.'+id))?.data
const initial=()=>({plots:Array(12).fill(null),balance:4,rewarded:0,jobs:0,solved:0,tries:0,flights:0})
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const btn=(id,label,cls='')=>'<button type="button" data-act="'+id+'" class="'+cls+'">'+label+'</button>'
const rand=n=>Math.floor(Math.random()*n)
const reward=(id,d)=>Math.max(0,Math.floor(d.stats?.totalCorrect||0))+2*Number(get('eq.family.bridge.'+id)||0)+Number(get('eq.expedition.1.'+id)?.bricks||0)
function stats(s){
 const built=s.plots.filter(Boolean)
 const sum=i=>built.reduce((n,p)=>n+types[p.type][i]*p.level,0)
 const beds=sum(3),food=sum(4),power=sum(5)
 const pop=Math.min(beds,food+4)
 return {count:built.length,beds,food,power,pop,work:built.find(p=>p.type===4)?.level||0,
   stage:s.flights?'Space colony':built.length>=9?'City':built.length>=5?'Town':built.length>=2?'Village':'Outpost'}
}
export function islandReport(id){
 const s=get(key(id))
 if(!s)return null
 const {count,pop}=stats(s)
 return {count,pop,solved:s.solved,jobs:s.jobs,flights:s.flights}
}
function visual(q){
 const {a,b,mode}=q
 const dots=n=>'<span>'+ '<i></i>'.repeat(n)+'</span>'
 if(mode<2)return '<div class="civ-model"><div>'+dots(a)+'<b>'+a+' on hand</b></div><div>'+dots(b)+'<b>'+(mode===0?b+' arriving':'? needed')+'</b></div></div>'
 const captions=['','','Count all the dots.','Count just one group.','Skip the crossed-out group. Count the rest.','The extras are set aside. Count one group.']
 return '<div class="civ-model groups">'+Array.from({length:a},(_,i)=>'<div class="'+(mode===4&&!i?'used':'')+'">'+dots(b)+'</div>').join('')+'</div><small>'+captions[mode]+'</small>'
}
function problem(type,grade,level){
 const i=type<0?rand(12):type
 const [thing,unit]=[['walls','bricks'],['rows','seeds'],['stalls','apples'],['blades','bolts'],['boxes','gears'],['tanks','liters'],['desks','books'],['robots','wires'],['panels','cells'],['shelves','lenses'],['trays','plants'],['engines','fuel rods']][i]
 const mode=type===0&&level===1&&grade<=2?0:grade<=2?rand(2):grade<=4?rand(4):rand(6)
 let a=2+rand(grade<=2?5:grade<=4?6:10),b=2+rand(grade<=2?6:grade<=4?5:9)
 let text,answer,explain,hint
 const site=type<0?'Supply dock':names[i]
 if(mode===0){
  if(grade>2){a+=10*level;b+=10}
  text='We have '+a+' '+unit+'. A boat brings '+b+' more. How many '+unit+' do we have now?'
  answer=a+b;explain=a+' + '+b+' = '+answer;hint='Start at '+a+' and count up '+b+' more.'
 }else if(mode===1){
  if(grade>2)a+=10*level
  text='We need '+(a+b)+' '+unit+'. We have '+a+'. How many more do we need?'
  answer=b;explain=(a+b)+' − '+a+' = '+b;hint='Count up from '+a+' to '+(a+b)+'.'
 }else if(mode===2){
  text='We need '+a+' '+thing+', with '+b+' '+unit+' each. How many '+unit+' in all?'
  answer=a*b;explain=a+' × '+b+' = '+answer;hint='Add '+b+' a total of '+a+' times, once per group.'
 }else if(mode===3){
  text='Share '+a*b+' '+unit+' equally among '+a+' '+thing+'. How many go in each group?'
  answer=b;explain=a*b+' ÷ '+a+' = '+b;hint='What number times '+a+' makes '+a*b+'?'
 }else if(mode===4){
  text='We have '+a*b+' '+unit+'. We use 1/'+a+' of them. How many are left?'
  answer=a*b-b;explain=a*b+' − ('+a*b+' ÷ '+a+') = '+answer;hint='Divide '+a*b+' by '+a+' to find the part used. Subtract it from the total.'
 }else{
  const spare=1+rand(7)
  text='We have '+(a*b+spare)+' '+unit+'. After filling '+a+' equal groups, '+spare+' are left. How many are in each group?'
  answer=b;explain='('+(a*b+spare)+' − '+spare+') ÷ '+a+' = '+b;hint='Take away the '+spare+' extras first. Divide the rest into '+a+' groups.'
 }
 const choices=new Set([answer])
 while(choices.size<3)choices.add(Math.max(0,answer+rand(9)-4))
 const options=[...choices]
 for(let j=2;j>0;j--){const k=rand(j+1);[options[j],options[k]]=[options[k],options[j]]}
 return {site,text,answer,explain,hint,options,a,b,mode}
}

const dialog=document.createElement('dialog')
dialog.className='civ'
dialog.setAttribute('aria-label','My island')
document.body.append(dialog)
let id,state,raw,player,focus,moving,screen,build,question,note,launched,grade,night
function readState(){
 player=save(id)
 raw=localStorage.getItem(key(id))
 state=JSON.parse(raw)||initial()
}
function income(){return Math.max(0,reward(id,player)-state.rewarded)}
function commit(update){
 if(localStorage.getItem(key(id))!==raw || get('engineering-quest.profiles')?.active!==id){
  dialog.close()
  alert('Player progress changed. Open My Island again to see the latest town.')
  return false
 }
 const next=JSON.parse(JSON.stringify(state))
 next.balance+=income()
 next.rewarded+=income()
 next.grade=grade
 next.night=night
 update(next)
 const value=JSON.stringify(next)
 try{localStorage.setItem(key(id),value)}catch{
  alert('Could not save your town. Allow browser storage and try again.')
  return false
 }
 raw=value
 state=next
 return true
}
function home(msg=''){
 note=msg;screen='map';moving=false;question=null;build=null;focus=null;render()
}
export function openIsland(profile){
 id=profile
 readState()
 if(!player?.character){alert('Wait for your player to finish saving, then try again.');return}
 grade=state.grade||Number(player.journey?.grade)||3
 night=!!state.night;launched=false
 home()
 dialog.showModal()
}
dialog.onclose=()=>{window.speechSynthesis?.cancel();dialog.replaceChildren()}
function offer(type,up=false){
 const t=types[type],price=up?4+state.plots[focus].level*2:t[2]
 return {type,up,price,level:up?state.plots[focus].level+1:1}
}
function choose(o){
 build=o
 if(state.balance+income()<o.price){screen='fund';render();return}
 quiz(o)
}
function quiz(o){
 question={...problem(o?.type??-1,grade,o?.level||1),order:o,bonus:4+stats(state).work*2}
 screen='quiz';render()
}
function answer(n){
 const q=question
 if(q.done)return
 if(n!==q.answer){
  q.wrong=n
  if(commit(s=>s.tries++))render()
  return
 }
 const o=q.order
 if(!commit(s=>{
  s.solved++;s.tries++
  if(o){s.balance-=o.price;s.plots[focus]={type:o.type,level:o.level}}
  else {s.balance+=q.bonus;s.jobs++}
 }))return
 q.done=true
 render()
}
function goal(t){
 if(!t.count)return 'Tap a + to choose where your cottage goes. Solve a puzzle to build it.'
 if(t.beds>t.food+4 && t.pop<12)return 'Grow more food so new people can move in. Build or upgrade a farm.'
 if(t.count<3)return 'Choose another + for your next building. Need bricks? Try a supply job.'
 if(!t.work)return 'Build a workshop to earn more bricks from supply jobs.'
 if(t.count<11)return 'Build on another +. Fill all 12 sites to unlock your first flight.'
 if(t.count===11)return 'Build the spaceport on your last empty site.'
 if(t.pop<12)return 'Reach 12 residents. Upgrade homes or food buildings.'
 if(t.power<12)return 'You need 12 power. Tap the windmill or power plant to upgrade it.'
 return 'Ready for liftoff! Send your rocket into orbit.'
}
function panel(t){
 const money=state.balance+income()
 const p=state.plots[focus]
 if(screen==='guide')return '<h3>How to grow your island</h3><p>1. Choose a +, pick a building and solve its math puzzle. Tap an existing building to move it or improve it up to level 3.</p><p>2. Earn one brick per new correct answer in the main game, two per completed bridge, or '+(4+t.work*2)+' per supply job. Earlier progress counts too.</p><p>3. Each resident needs a bed and food. Your boat supplies four food. Buildings add more with each level.</p><p>4. Build all 12 landmarks, reach 12 residents and produce 12 power to launch.</p><p>This island saves on this browser for this player. It stays separate from the main save and game sync.</p><h3>Math level</h3><div class="row">'+[1,3,5].map((v,i)=>btn('grade'+v,['Add & subtract','× and ÷ too','Mixed + fractions'][i],(v===1?grade<=2:v===3?grade>2&&grade<=4:grade>4)?'gold':'')).join('')+'</div>'+btn('back','Back to island','wide')
 if(screen==='quiz'){
  const q=question
  if(q.done)return '<h3>'+q.explain+'</h3><p role="status">'+(q.order?q.site+' is now level '+q.order.level+'! '+types[q.order.type][6]:'Cargo delivered! You earned '+q.bonus+' bricks.')+'</p>'+
   (q.order?btn('back','Keep building →','gold wide'):build?btn('retry',money>=build.price?'Build '+names[build.type]:'Next supply job','gold wide'):btn('job','Another supply job','gold wide'))+(!q.order?btn('back','Back to island','wide'):'')
  return '<div class="line"><strong>'+q.site+' · '+(q.order?'Build check':'+'+q.bonus+' bricks')+'</strong>'+(window.speechSynthesis?btn('listen','Listen'):'')+'</div><p class="question">'+q.text+'</p><div class="row">'+q.options.map(v=>btn('ans'+v,v,q.wrong===v?'miss':'gold')).join('')+'</div><p role="status">'+(q.wrong!=null?'Try again. '+q.hint:q.help?q.hint:'')+'</p>'+(q.help||q.wrong!=null?visual(q):'')+'<div class="row">'+btn('hint','Show hint')+btn('back','Back to island')+'</div>'
 }
 if(screen==='fund')return '<h3>You need '+(build.price-money)+' more bricks</h3><p>Complete a supply job to earn '+(4+2*t.work)+' bricks, then finish your '+names[build.type]+'.</p>'+btn('job','Start supply job →','gold wide')+btn('back','Back to island','wide')
 if(moving)return '<h3>Move '+names[p.type]+'</h3><p>Tap another site on the map to move or swap buildings for free.</p>'+btn('back','Cancel move','wide')
 if(focus!==null){
  if(p){
   const v=types[p.type],o=offer(p.type,true)
   return '<h3>'+icons[p.type]+' '+v[0]+' · Level '+p.level+'</h3><p>'+['beds','food','power'].map((label,i)=>v[i+3]?v[i+3]*p.level+' '+label:'').filter(Boolean).join(' · ')+(p.type===4?' · +'+2*p.level+' bricks per job':'')+'</p>'+
    (p.level<3?btn('up','Upgrade · '+o.price+' bricks','gold wide'):'<p>Highest level reached!</p>')+'<div class="row">'+btn('move','Move or swap')+btn('back','Done')+'</div>'
  }
  const left=types.map((_,i)=>i).filter(i=>!state.plots.some(v=>v?.type===i))
  const options=left.filter(i=>types[i][1]<=t.count)
  const next=left.find(i=>types[i][1]>t.count)
  return '<div class="line"><h3>Choose a building</h3>'+btn('back','Cancel')+'</div>'+options.map(i=>btn('buy'+i,'<b>'+icons[i]+' '+names[i]+' · '+types[i][2]+' bricks</b><span>'+types[i][6]+'</span>','choice')).join('')+(next!=null?'<p>Next up · '+names[next]+' after '+types[next][1]+' buildings.</p>':'')
 }
 const ready=t.count===12&&t.pop>=12&&t.power>=12
 return '<h3>'+(launched?'Orbit reached!':t.count?t.stage+' · '+t.count+' of 12 buildings':'Welcome, builder!')+'</h3><p role="status">'+esc(note||goal(t))+'</p>'+
  (ready?btn('launch',state.flights?'Launch again':'Launch rocket →','gold wide'):'')+
  '<div class="row">'+(t.count<12?btn('plot',t.count?'Choose a site':'Build my cottage','gold'):'')+btn('job','Supply job · +'+(4+t.work*2),'teal')+'</div>'+
  '<div class="row">'+btn('guide','How to play')+btn('sky',night?'Sunrise':'Sunset')+btn('home','Home')+'</div>'+
  '<footer>'+t.beds+' beds · '+(4+t.food)+' food · '+state.solved+' puzzles solved'+(state.flights?' · '+state.flights+' flights':'')+'</footer>'
}
function render(){
 const t=stats(state)
 const compact=screen!=='map'
 dialog.innerHTML='<header><div><small>MY ISLAND · '+t.stage.toUpperCase()+'</small><h2>'+esc(player.character.name)+'’s Island</h2></div>'+btn('exit','Close')+'</header>'+
  '<div class="meters"><b>🧱 '+(state.balance+income())+' bricks</b><b>👥 '+t.pop+' people</b><b>⚡ '+t.power+' power</b></div>'+
  (!compact||question?.done?board(state.plots,focus,moving,launched,night,names):'')+
  '<section>'+panel(t)+'</section>'
 dialog.scrollTop=0
 if(focus!==null||compact)dialog.querySelector('section').scrollIntoView({block:'nearest'})
}
dialog.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 const site=button.dataset.plot,act=button.dataset.act
 if(site!=null){
  if(moving){
   if(commit(s=>{[s.plots[focus],s.plots[site]]=[s.plots[site],s.plots[focus]]}))home('Site updated! Tap any building to upgrade it.')
   return
  }
  screen='map';question=null;build=null;focus=Number(site);launched=false;note=''
 }else if(act==='exit'||act==='home'){dialog.close();return}
 else if(act==='back'){launched=false;home();return}
 else if(act==='sky'){night=!night;if(!commit(()=>{}))return}
 else if(act==='guide')screen='guide'
 else if(act.startsWith('grade')){grade=Number(act.slice(5));if(!commit(()=>{}))return}
 else if(act==='plot')focus=state.plots.indexOf(null)
 else if(act==='job'){quiz(null);return}
 else if(act==='retry'){if(state.balance+income()>=build.price)quiz(build);else quiz(null);return}
 else if(act==='move')moving=true
 else if(act==='up'){choose(offer(state.plots[focus].type,true));return}
 else if(act.startsWith('buy')){choose(offer(Number(act.slice(3))));return}
 else if(act.startsWith('ans')){answer(Number(act.slice(3)));return}
 else if(act==='hint')question.help=true
 else if(act==='listen'){
  speechSynthesis.cancel()
  speechSynthesis.speak(new SpeechSynthesisUtterance(question.text+' '+(question.help||question.wrong!=null?question.hint:'')))
  return
 }else if(act==='launch'){
  if(!commit(s=>s.flights++))return
  launched=true;note='Flight '+state.flights+' complete. Your civilization reached space! Upgrade the rest of your buildings to level 3.'
 }
 render()
})