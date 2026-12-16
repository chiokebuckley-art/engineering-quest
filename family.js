import {openIsland,islandReport} from './island.js?v=2'
// Family Edition. Separate from the game bundle. Never write a player save.
const $ = (selector, root=document) => root.querySelector(selector)
const read = key => JSON.parse(localStorage.getItem(key)||'null')
const profiles = () => read('engineering-quest.profiles')||{profiles:[]}
const save = id => read('engineering-quest.save'+(id==='p1'?'':'.'+id))
const shareKey = id => 'eq.family.share.'+id
const bridgeKey = id => 'eq.family.bridge.'+id
const vault = 'eq.family.v1'
const esc = value => String(value??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const num = n => Number.isFinite(n)?Math.max(0,n):0
const day = (back=0) => {
  const d=new Date()
  d.setDate(d.getDate()-back)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function expeditionReport(id){
  const a=read('eq.expedition.1.'+id)
  return a?{tries:a.tries,correct:a.correct,bricks:a.bricks,places:Object.keys(a.unlocks||{}).length}:null
}
function summary(id) {
  const data=save(id)?.data
  if(!data?.character || !data.stats) return null
  const {character,stats,journey}=data
  const days={}
  for(let i=0;i<30;i++){
    const key=day(i), d=stats.days?.[key]
    if(d) days[key]=[num(d.answered),num(d.correct),num(d.timeMs)]
  }
  const skills=new Map()
  for(const a of (data.answers||[]).slice(-100)){
    if(!a.skillId)continue
    const pair=skills.get(a.skillId)||[0,0]
    pair[0]++
    if(a.correct)pair[1]++
    skills.set(a.skillId,pair)
  }
  const practice=[...skills].filter(([,a])=>a[1]<a[0]).sort(([,a],[,b])=>a[1]/a[0]-b[1]/b[0]).slice(0,3)
  return {v:1,name:character.name,level:character.level,grade:journey?.grade,
    streak:stats.dayStreak,last:stats.lastPlayedDate,answered:stats.totalAnswered,correct:stats.totalCorrect,
    lessons:stats.lessonsCompleted?.length,days,practice,expedition:expeditionReport(id),island:islandReport(id),bridges:num(read(bridgeKey(id)))}
}

// A family secret derives a storage address and a separate AES key. Only encrypted
// summaries use the FP namespace. Existing EQ player credentials never leave the game.
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const encode=s=>new TextEncoder().encode(s)
const base64=b=>btoa(String.fromCharCode(...new Uint8Array(b)))
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function credentials(code){
  const hash=async label=>new Uint8Array(await crypto.subtle.digest('SHA-256',encode(label+code)))
  const address='FP'+Array.from((await hash('address')).slice(0,10),n=>alphabet[n%32]).join('')
  const key=await crypto.subtle.importKey('raw',await hash('report'),'AES-GCM',false,['encrypt','decrypt'])
  return {key,url:'https://wordraiders-sync.wordraiders.workers.dev/v1/save/'+address}
}
async function seal(key,value){
  const iv=random(12)
  return {iv:base64(iv),body:base64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,encode(JSON.stringify(value))))}
}
async function openBox(key,box){
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(box.iv)},key,bytes(box.body))))
}
async function request(url,options={}){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000)
  try{
    const response=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal,...options})
    if(response.status===404)throw Error('No report yet. Check the family code and tap Send now on the player’s device.')
    if(!response.ok)throw Error('Sync unavailable. Try again when connected.')
    return await response.json()
  }finally{clearTimeout(timer)}
}
async function download(code){
  const {key,url}=await credentials(code)
  const result=await request(url)
  const report=await openBox(key,JSON.parse(result.data))
  if(report.v!==1||!report.days)throw Error('Invalid report')
  return report
}
const sending=new Map(),sent=new Map()
function upload(id,force=false){
  if(sending.has(id))return sending.get(id).then(()=>upload(id,force))
  const task=(async()=>{
    const link=read(shareKey(id)), report=summary(id)
    if(!link||!report)return
    const fingerprint=JSON.stringify(report)
    if(!force && sent.get(id)===fingerprint)return
    const {key,url}=await credentials(link.code)
    const savedAt=Date.now(),data=JSON.stringify(await seal(key,{...report,savedAt}))
    if(read(shareKey(id))?.code!==link.code)return
    const post=baseRev=>request(url,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({baseRev,savedAt,data})})
    let result
    try{result=await post(link.rev)}catch(error){
      // A lost response can leave the revision behind. Verify ownership before retry.
      const current=await request(url)
      await openBox(key,JSON.parse(current.data))
      if(read(shareKey(id))?.code!==link.code) return
      result=await post(current.rev)
    }
    if(!Number.isInteger(result.rev))throw Error('No revision')
    if(read(shareKey(id))?.code===link.code){
      localStorage.setItem(shareKey(id),JSON.stringify({...link,rev:result.rev,savedAt}))
      sent.set(id,fingerprint)
    }
  })().finally(()=>sending.delete(id))
  sending.set(id,task)
  return task
}
function sync(){
  for(const {id} of profiles().profiles)if(read(shareKey(id)))upload(id).catch(()=>{})
}
setInterval(sync,20000)
document.addEventListener('visibilitychange',sync)
setTimeout(sync,1800)

const modal=document.createElement('dialog')
modal.className='eqf'
document.body.append(modal)
let session,timer,version=0
function clear(){
  version++
  session=null
  clearTimeout(timer)
  modal.replaceChildren()
  speechSynthesisSafe()?.cancel()
}
function close(){modal.close();clear()}
modal.addEventListener('cancel',event=>{event.preventDefault();close()})
function timeout(){
  clearTimeout(timer)
  if(session)timer=setTimeout(close,180000)
}
for(const event of ['input','click','scroll'])modal.addEventListener(event,timeout)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&modal.open)close()})
window.addEventListener('pagehide',close)
function view(title,html,label='Family edition'){
  version++
  modal.innerHTML='<header><div><small>'+esc(label)+'</small><h2>'+esc(title)+'</h2></div><button aria-label="Close" id="eqClose">×</button></header>'+html+'<p role="status"></p>'
  $('#eqClose',modal).onclick=close
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  timeout()
}
function message(text){$('[role=status]',modal).textContent=text}
function share(id){
  const report=summary(id)
  if(!report)return view('Saving your player','<p>Wait a moment, then open Family sharing again.</p>')
  const link=read(shareKey(id))
  view('Share progress','<p>For a grown-up on <b>'+esc(report.name)+'’s device</b>. Share this player’s name, grade, math stats, island milestones, adventure totals and bridge progress with your parent portal.</p>'+
    (link?'<code>'+link.code.match(/.{4}/g).join('-')+'</code><p>Keep this code private. Anyone with it can read updates. On your own phone, open Parent portal and add this code.</p><p>Last sent · '+(link.savedAt?new Date(link.savedAt).toLocaleString():'Waiting for sync')+'</p><button class="primary" id="send">Send now</button> <button id="stop">Stop sharing</button>':
    '<p>Reports are encrypted and sent while this browser is playing. Stopping sharing leaves the last report on the sync service. Your game save stays separate.</p><button class="primary" id="send">Create family code</button>'))
  if(link)$('#stop',modal).onclick=()=>{
    if(confirm('Stop future updates? A new code will be needed to share again.')){
      localStorage.removeItem(shareKey(id));sent.delete(id);share(id)
    }
  }
  $('#send',modal).onclick=async e=>{
    const token=version
    e.target.disabled=true
    message('Sending…')
    try{
      if(!link)localStorage.setItem(shareKey(id),JSON.stringify({code:Array.from(random(20),n=>alphabet[n%32]).join(''),rev:0}))
      await upload(id,true)
      if(token===version){share(id);message('Report sent.')}
    }catch{
      if(token===version){share(id);message('Report not sent. Check your connection and try Send now.')}
    }
  }
}
async function pinKey(pin,salt){
  const raw=await crypto.subtle.importKey('raw',encode(pin),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:bytes(salt)},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function persist(s,codes){
  const box=await seal(s.key,codes)
  if(s!==session)return
  if(localStorage.getItem(vault)!==s.previous)throw Error('Changed in another tab')
  const next=JSON.stringify({salt:s.salt,...box})
  localStorage.setItem(vault,next)
  s.previous=next
  s.codes=codes
}
function portal(){
  const previous=localStorage.getItem(vault)
  const input='<input required type="password" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="off" placeholder="6 digits" '
  view('Parent portal','<form><p>'+(previous?'Enter your PIN to see progress.':'Create a six-digit PIN on your own device. It protects saved family codes in this browser. Use a trusted device and keep a copy of the codes.')+'</p><label>Parent PIN'+input+'name="pin"></label>'+
    (previous?'':'<label>Repeat PIN'+input+'name="again"></label>')+'<button class="primary">'+(previous?'Unlock':'Create PIN')+'</button></form>'+
    (previous?'<button id="reset">Forgot PIN?</button>':'<p>Each player can share a code from Home → Family sharing. Local player profiles remain accessible through the game.</p>'))
  if(previous)$('#reset',modal).onclick=()=>{
    if(confirm('Remove the saved family codes from this browser and reset the PIN? Game progress will stay intact.')){
      localStorage.removeItem(vault);portal()
    }
  }
  $('form',modal).onsubmit=async e=>{
    e.preventDefault()
    const form=e.target,token=version,pin=form.elements.pin.value
    if(!previous&&form.elements.again.value!==pin)return message('PINs do not match.')
    $('button',form).disabled=true
    try{
      const box=JSON.parse(previous),salt=box?.salt||base64(random(16)),key=await pinKey(pin,salt)
      const codes=box?await openBox(key,box):[]
      if(version!==token)return
      session={codes,salt,key,previous}
      if(!previous)await persist(session,[])
      if(version===token)dashboard()
    }catch{
      if(token===version){session=null;message(previous?'Could not unlock. Check your PIN.':'Could not save. Allow storage in this browser.');$('button',form).disabled=false}
    }
  }
}
function card(r){
  const pct=(a,b)=>b?Math.round(100*a/b)+'%':'—'
  const week=Array.from({length:7},(_,i)=>day(6-i))
  const values=week.map(key=>r.days[key]||[0,0,0])
  const peak=Math.max(1,...values.map(d=>num(d[0])))
  const total=i=>values.reduce((a,d)=>a+num(d[i]),0)
  const today=values[6]
  return '<small>Level '+num(r.level)+(r.grade?' · Grade '+esc(r.grade):'')+'</small><h3>'+esc(r.name)+'</h3>'+
    '<div class="metrics">'+[[num(today[0]),'Today'],[pct(num(today[1]),num(today[0])),'Correct today'],[Math.round(num(today[2])/60000)+'m','Answer time']].map(([n,l])=>'<div><b>'+n+'</b>'+l+'</div>').join('')+'</div>'+
    '<p>Last 7 days · '+total(0)+' answers · '+pct(total(1),total(0))+' correct</p>'+
    '<div class="bars">'+week.map((key,i)=>'<div>'+num(values[i][0])+'<i style="height:'+Math.max(2,46*num(values[i][0])/peak)+'px"></i>'+new Date(key+'T12:00:00').toLocaleDateString('en',{weekday:'short'})+'</div>').join('')+'</div>'+
    (r.expedition?'<p><b>Adventure practice</b> · '+num(r.expedition.places)+'/10 districts · '+num(r.expedition.correct)+' correct in '+num(r.expedition.tries)+' attempts · '+num(r.expedition.bricks)+' bricks</p>':'')+
    (r.island?'<p><b>My Island</b> · '+num(r.island.count)+'/12 buildings · '+num(r.island.pop)+' people</p><p>'+num(r.island.solved)+' island puzzles · '+num(r.island.jobs)+' supply jobs · '+num(r.island.flights)+' flights</p>':'')+
    '<details><summary>Practice &amp; milestones</summary><p>Recent misses by skill · correct / attempted in up to 100 recent answers</p>'+
    (r.practice.map(([k,[n,c]])=>'<p><b>'+esc(k.replace(/[-_.:]+/g,' '))+'</b> · '+num(c)+' / '+num(n)+'</p>').join('')||'<p>No recent misses recorded.</p>')+
    '<p>All time · '+num(r.answered)+' answers · '+pct(num(r.correct),num(r.answered))+' correct</p><p>'+num(r.lessons)+' lessons · '+num(r.bridges)+' bridges · '+num(r.streak)+' day streak at last play</p></details>'+
    '<footer>'+(r.savedAt?'Report sent '+new Date(r.savedAt).toLocaleString():'On this device')+'</footer>'
}
function dashboard(){
  const s=session
  const locals=profiles().profiles.map(({id})=>summary(id)).filter(Boolean)
  view('Family progress','<div class="tools"><button id="refresh">Refresh</button><button id="lock">Lock</button></div>'+
    '<details '+(s.codes.length?'':'open')+'><summary>Add a player</summary><p>On their device open Home → Family sharing → Create family code. Enter the 20 characters below.</p><form><input aria-label="Family code" autocomplete="off" required maxlength="30" placeholder="Family code"><button class="primary">Link player</button></form><p id="notice" role="alert"></p></details>'+
    '<div id="remote"></div>'+(locals.length?'<h3>On this device</h3>'+locals.map(r=>'<article>'+card(r)+'</article>').join(''):'')+
    '<p>Counts cover answers recorded by the game. Answer time is rounded to minutes. Bridge puzzles count separately on each device. Refresh for the latest reports.</p>')
  const token=version
  $('#lock',modal).onclick=close
  $('#refresh',modal).onclick=dashboard
  $('form',modal).onsubmit=async e=>{
    e.preventDefault()
    const code=$('input',e.target).value.toUpperCase().replace(/[-\s]/g,'')
    const notice=$('#notice',modal)
    if(code.length!==20||[...code].some(c=>!alphabet.includes(c)))return notice.textContent='Use a 20-character family code, separate from game sync.'
    if(s.codes.includes(code))return notice.textContent='Already linked.'
    const button=$('button',e.target)
    button.disabled=true
    notice.textContent='Checking report…'
    try{
      await download(code)
      if(version!==token)return
      await persist(s,[...s.codes,code])
      if(version===token)dashboard()
    }catch{
      notice.textContent='Could not link. Check your code, connection and last send time.'
      button.disabled=false
    }
  }
  s.codes.forEach(async(code,i)=>{
    const row=document.createElement('article')
    $('#remote',modal).append(row)
    row.innerHTML='<div>Loading player '+(i+1)+'…</div><button>Unlink</button>'
    $('button',row).onclick=async()=>{
      if(confirm('Remove this link from your portal?')){
        try{await persist(s,s.codes.filter(c=>c!==code));if(version===token)dashboard()}
        catch{if(version===token)message('Please lock and reopen the portal.')}
      }
    }
    try{
      const r=await download(code)
      if(token===version)$('div',row).innerHTML=card(r)
    }catch{$('div',row).textContent='Player '+(i+1)+' · Report unavailable. Check your connection and refresh.'}
  })
}

function speechSynthesisSafe(){return window.speechSynthesis}
function speak(text){
  if(!window.speechSynthesis)return
  speechSynthesis.cancel()
  speechSynthesis.speak(new SpeechSynthesisUtterance(text))
}
const stages=[[4,1],[6,2],[12,3],[20,4],[24,3],[35,5],[42,7],[72,9]]
function bridge(id,stage=num(read(bridgeKey(id)))){
  if(stage>=stages.length){
    view('Forest crossing complete','<p>You built eight bridges! You found how many equal pieces fit into a distance. That’s division.</p><button class="primary" id="again">Play again</button> <button id="back">Back home</button>')
    $('#again',modal).onclick=()=>bridge(id,0)
    $('#back',modal).onclick=close
    return
  }
  const [width,size]=stages[stage],goal=width/size
  const instruction='Help the rover cross '+width+' meters. Each plank is '+size+' meter'+(size===1?'':'s')+' long. How many planks will fit?'
  let count=0
  view('Build the bridge','<p>'+instruction+'</p>'+
    '<div class="scene"><div class="river"></div><div class="deck"></div><div class="rover">🛻</div><span>⚑</span></div>'+
    '<h3 id="measure" aria-live="polite"></h3><div class="tools"><button id="minus">− Remove</button><button id="plus" class="primary">+ Add plank</button></div>'+
    '<p id="hint"></p><button id="check" class="primary">Test my bridge</button> '+(window.speechSynthesis?'<button id="speak">Listen</button>':''),'Fraction Forest · '+(stage+1)+' / 8')
  function draw(){
    $('.deck',modal).innerHTML=Array.from({length:count},()=>'<i style="width:'+100/goal+'%"></i>').join('')
    $('#measure',modal).textContent=count+' × '+size+' m = '+count*size+' m'
    $('#minus',modal).disabled=!count
    $('#plus',modal).disabled=count===goal+1
    $('#hint',modal).textContent=count>goal?'Too long! Remove a plank.':count===goal?'The ends meet. Test it!':(width-count*size)+' m left to cross.'
  }
  $('#minus',modal).onclick=()=>{count--;draw()}
  $('#plus',modal).onclick=()=>{count++;draw()}
  if($('#speak',modal))$('#speak',modal).onclick=()=>speak(instruction+' '+$('#hint',modal).textContent)
  $('#check',modal).onclick=e=>{
    if(count!==goal){
      $('#hint',modal).textContent=count<goal?'There’s still a gap. Add another plank.':'Your bridge runs past the flag. Try one fewer.'
      return
    }
    $('.scene',modal).classList.add('won')
    $('#hint',modal).textContent='You did it! '+width+' ÷ '+size+' = '+goal+' planks. Each plank covers one equal part.'
    localStorage.setItem(bridgeKey(id),String(Math.max(stage+1,num(read(bridgeKey(id))))))
    $('.tools',modal).hidden=true
    e.target.textContent=stage===7?'Finish':'Next bridge →'
    e.target.onclick=()=>bridge(id,stage+1)
    upload(id).catch(()=>{})
  }
  draw()
}

function mount(){
  const menu=$('.menu .inner .stack')
  if(menu&&!$('.family-entry',menu)){
    const button=document.createElement('button')
    button.className='btn block family-entry'
    button.textContent='Parent portal'
    button.onclick=portal
    const target=$('.btn.big',menu)||$('.btn',menu)
    if(target)target.after(button)
    else menu.append(button)
  }
  const home=$('[data-howto="home-today"]')
  if(!home)return
  const go=$('[data-howto="home-go"]',home)
  const task=$('[aria-current="step"] .main',home)?.textContent
  if(go&&go.textContent==='GO ▸')go.textContent='GO · Start my mission →'
  const heading=$('h2',home)
  if(go&&heading?.textContent==='Choose any task')heading.textContent='Start here'
  if(go&&!$('.eqf-plan',home)){
    const toggle=document.createElement('button')
    toggle.className='eqf-plan'
    toggle.type='button'
    const expand=show=>{
      home.classList.toggle('eqf-simple',!show)
      toggle.textContent=show?'Hide mission list ↑':'See all missions ↓'
      toggle.setAttribute('aria-expanded',String(show))
    }
    toggle.onclick=()=>expand(home.classList.contains('eqf-simple'))
    home.append(toggle)
    expand(false)
  }
  if($('.eqf-tools',home.parentNode))return
  const box=document.createElement('div')
  box.className='eqf-tools'
  box.innerHTML='<button class="island-entry"><svg viewBox="0 0 90 66" aria-hidden="true"><path fill="#bd7639" d="M2 40 44 23 88 40V47L45 65 2 46Z"/><path fill="#ade46a" d="M2 40 44 21 88 40 45 58Z"/><path fill="#ffe9a5" d="M19 41V24L33 10 54 22V40L36 48Z"/><path fill="#f4673c" d="M13 26 31 7 54 16 63 30 39 24 31 16 21 29Z"/><path fill="#724332" d="M26 43V32L34 35V46Z"/><path fill="#168053" d="M53 39 65 9 78 38 65 44Z"/><path fill="#5bbc5c" d="M53 39 65 9 65 44Z"/></svg><strong><span>Build a civilization</span>My Island →</strong></button><button class="forest" ><span>Bonus mission · Fraction Forest</span>Build the bridge →</button><div>'+(window.speechSynthesis?'<button id="listen">Listen</button>':'')+'<button id="family">Family sharing</button><button id="parent">Parent portal</button></div>'
  home.after(box)
  $('.island-entry',box).onclick=()=>openIsland(profiles().active)
  $('.forest',box).onclick=()=>bridge(profiles().active)
  $('#family',box).onclick=()=>share(profiles().active)
  $('#parent',box).onclick=portal
  if($('#listen',box))$('#listen',box).onclick=()=>speak(task?'Your next mission is '+task+'. Tap Start my mission to begin.':'Your tasks are done! Try the bridge challenge.')
}
new MutationObserver(mount).observe($('#root'),{childList:true,subtree:true})
mount()
