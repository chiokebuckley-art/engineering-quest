import {index,detail,scene,subject,profileKey} from './subject.js'
const base=new URL('.',import.meta.url),host=document.createElement('aside')
const root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('motion.css',base)
root.append(css)
const norm=s=>String(s||'').toLowerCase().trim(),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const words=new Map(),groups=[...new Set(index.map(t=>t.group))]
const blocked=new Set('a an is be as at any all one it by on for of with or in to that the and go next close back more less over under after near right left your try see do play set yes no use study word name show count read check start change from home help time open view answer input output '.split(' '))
for(const t of index)for(let w of [t.name,...t.alias||[]]){
 w=norm(w);if((w.length>=3||w==='ph'||w==='pi')&&!blocked.has(w)&&!words.has(w))words.set(w,t)
}
const pat=new RegExp('(?<![\\p{L}\\p{N}])('+[...words.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}])','giu')
const hot=document.createElement('button'),dlg=document.createElement('dialog')
hot.className='launch';hot.textContent='▷ Terms';hot.title='Animated dictionary • drag to move'
dlg.setAttribute('aria-label',subject+' interactive definitions')
dlg.innerHTML='<nav><button id="back">‹ Terms</button><b>'+subject+' in motion</b><button id="close" aria-label="Close definitions">×</button></nav><main></main>'
root.append(hot,dlg)
const main=$('main')
let raf,serial=0,voice,history=[],current=null,search='',group='',highlight,targets=new WeakMap(),drag,ignore=false
function parent(){
 if(dlg.open)return
 let target=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body
 if(host.parentElement!==target)target.append(host)
}
parent()
function profile(){
 try{let d=JSON.parse(localStorage[profileKey]||'{}');return d.active||d.lastProfileId||'guest'}catch{return 'guest'}
}
const storage=()=>profileKey+'.motion.1.'+profile()
function marks(){try{return JSON.parse(localStorage[storage()]||'{}')}catch{return {}}}
function stop(){
 cancelAnimationFrame(raf);serial++
 if(voice){speechSynthesis.cancel();voice=null}
}
function open(){
 if(!dlg.open){parent();dlg.showModal()}
 stop();dlg.scrollTop=0
}
function linkText(s,t){
 let prev=0,html='',n=0
 for(const m of String(s).matchAll(pat)){
  let entry=words.get(norm(m[0]))
  if(!entry||t.id===entry.id||n++>14)continue
  html+=esc(s.slice(prev,m.index))+'<button class="link" data-id="'+esc(entry.id)+'">'+esc(m[0])+'</button>';prev=m.index+m[0].length
 }
 return html+esc(s.slice(prev))
}
function showList(){
 open();current=null;history=[];$('#back').textContent='‹ Game'
 main.innerHTML='<small>VISUAL DICTIONARY</small><h2>See it in action</h2><input type="search" class="find" aria-label="Search terms" placeholder="Search '+index.length+' entries…" value="'+esc(search)+'"><select aria-label="Filter lessons"><option value="">All topics</option>'+groups.map(g=>'<option '+(g===group?'selected':'')+'>'+esc(g)+'</option>').join('')+'</select><div id="near"></div><div id="list"></div>'
 let nearby=[],key=document.getElementById('goal')?.querySelector('b')?.textContent
 if(key)nearby=index.filter(t=>t.chapter===key)
 let seen=new Set()
 for(let n of document.querySelectorAll('dialog[open] h2,main h1,main h2,main h3,.wc-term,.wt-word,#goal,.wcard,.word-term,dialog[open] p,main p,#sheet small,#sheet h3,#sheet .panel,.lesson,.prompt,.chapter-title,.concept-title')){
  if(!n.getClientRects().length)continue
  let txt=norm(n.innerText)
  for(let t of index)if((t.alias||[]).some(a=>norm(a)===txt)||norm(t.name)===txt||(t.chapter&&txt.includes(norm(t.chapter))))nearby.push(t)
  for(let m of txt.matchAll(pat))nearby.push(words.get(norm(m[0])))
 }
 const row=t=>'<button class="entry" data-id="'+esc(t.id)+'">'+esc(t.name)+'<span>'+esc(t.chapter||t.group)+' · '+(saved[t.id]||0)+'/5</span></button>'
 let saved=marks()
 nearby=nearby.filter(t=>t&&!seen.has(t.id)&&seen.add(t.id)).slice(0,10)
 function list(limit=32){
  let q=norm(search),results=index.filter(t=>(!group||t.group===group)&&[t.name,t.chapter,t.group,...t.alias||[]].some(s=>norm(s).includes(q)))
  if(q)results.sort((a,b)=>score(b)-score(a))
  function score(t){return norm(t.name)===q?4:t.alias?.some(a=>norm(a)===q)?3:norm(t.name).startsWith(q)?2:1}
  $('#near').innerHTML=nearby.length&&!q&&!group?'<small>ON THIS SCREEN</small>'+nearby.map(row).join(''):''
  $('#list').innerHTML='<small>'+results.length+' ENTRIES · '+Object.values(saved).filter(v=>v===5).length+' MASTERED</small>'+results.slice(0,limit).map(row).join('')+(results.length>limit?'<button id="more">Load more</button>':'')
  if($('#more'))$('#more').onclick=()=>list(limit+40)
 }
 $('.find').oninput=e=>{search=e.target.value;list()}
 $('select').onchange=e=>{group=e.target.value;list()};list()
}
function pick(id,save=true){
 const t=index.find(a=>a.id===id);if(!t)return
 if(save&&current)history.push(current)
 current=id;open();$('#back').textContent=history.length?'‹ Back':'‹ Terms'
 main.innerHTML='<p>Loading '+esc(t.name)+'…</p>'
 const token=serial
 detail(t).then(a=>{if(token===serial)card(a,token)}).catch(e=>{console.error(e);main.innerHTML='<p>Unable to load this example. Check your connection and try again.</p>'})
}
function card(t,token){
 const saved=marks(),k=t.id
 let level=saved[k]||0,progress=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,slow=false,last=0,controller,attempted=false
 main.innerHTML='<small>'+esc(t.group)+' · '+esc(t.chapter||'FIELD GUIDE')+'</small><h2>'+esc(t.name)+'</h2><p class="blurb full">'+linkText(t.desc,t)+'</p><section class="stage"></section><input id="time" type="range" min="0" max="1000" value="0" aria-label="Animation timeline"><div class="controls"><button id="play" class="accent">Play</button><button id="reset">↺ Replay</button><button id="slow">½ speed</button><button id="listen">Listen</button></div><div class="steps"></div><div id="adjust"></div><div class="row"><button id="prev">‹ Step</button><button id="next">Step ›</button></div><details><summary>Go deeper</summary><p>'+linkText(t.more||t.desc,t)+'</p><p>'+linkText(t.use||'',t)+'</p><div id="symbols"></div></details><div class="track"></div><div id="status"></div><div id="test"></div>'
 if(t.keys?.length&&t.chapter){
 const siblings=index.filter(x=>x.chapter&&x.keys?.[0]===t.keys[0]&&x.id!==t.id)
 if(siblings.length)main.insertAdjacentHTML('beforeend','<details><summary>More in this chapter</summary>'+siblings.map(x=>'<button class="entry" data-id="'+esc(x.id)+'">'+esc(x.name)+'</button>').join('')+'</details>')
 }
 let steps=t.steps.filter(Boolean);if(!steps.length)steps=[t.desc,t.use]
 function earn(n){
  if(level>=n)return
  level=n;let s=marks();s[k]=n;try{localStorage[storage()]=JSON.stringify(s)}catch{}
  meter()
 }
 function meter(){
  $('.track').innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<level?'lit':'')+'"></i>').join('')
  $('#status').innerHTML='<small>'+level+'/5 · '+['Explore','Recognized','Meaning','Visual example','Hands-on','Applied'][level]+'</small><p class="blurb">'+['','Match the meaning below.','Watch or scrub to the end.','Adjust a model control.','Try the application question.','All five stages complete.'][level]+'</p>'
 }
 meter()
 let manipulated=level>=4,watched=level>=3,meaning=level>=2,applied=level>=5
 function update(){earn(applied&&meaning&&manipulated&&watched?5:meaning&&watched&&manipulated?4:meaning&&watched?3:meaning?2:1)}
 function touch(){playing=false;manipulated=true;update();paint();if(subject==='Math'&&$('.stage output'))$('.steps').innerHTML='<small>YOUR MODEL</small> '+esc($('.stage output').textContent)}
 controller=scene(t,$('.stage'),$('#adjust'),touch,esc)
 function paint(){
  if(!controller)return
  $('#play').textContent=playing?'Ⅱ Pause':'▶ Play'
  $('#time').value=progress*1000
  let n=Math.min(steps.length-1,Math.floor(progress*steps.length))
  $('.steps').innerHTML='<small>LESSON EXAMPLE · '+(n+1)+' / '+steps.length+'</small> '+esc(steps[n])
  $('#prev').disabled=n===0;$('#next').disabled=n===steps.length-1
  controller.paint(progress,n)
  if(progress>.88&&!watched){watched=true;update()}
 }
 function frame(ms){
  if(token!==serial)return
  if(playing&&ms-last>45){
   progress=Math.min(1,progress+Math.min(100,ms-last)/(Math.max(6500,steps.length*3200)*(slow?2:1)))
   last=ms;if(progress===1)playing=false;paint()
  }
  if(playing)raf=requestAnimationFrame(frame)
 }
 function run(){cancelAnimationFrame(raf);last=performance.now();paint();if(playing)raf=requestAnimationFrame(frame)}
 $('#play').onclick=()=>{if(progress>=1)progress=0;playing=!playing;run()}
 $('#reset').onclick=()=>{progress=0;playing=true;controller.reset?.();run()}
 $('#slow').onclick=e=>{slow=!slow;e.target.classList.toggle('on',slow);e.target.setAttribute('aria-pressed',slow)}
 $('#time').oninput=e=>{progress=+e.target.value/1000;playing=false;run()}
 function step(dir){playing=false;progress=Math.min(1,Math.max(0,(Math.floor(progress*steps.length-.000001*(progress===1))+dir+.55)/steps.length));if(dir===1&&progress>=(steps.length-1)/steps.length)progress=1;run()}
 $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
 if(!window.speechSynthesis)$('#listen').hidden=true
 $('#listen').onclick=()=>{
  if(voice){speechSynthesis.cancel();voice=null;$('#listen').textContent='Listen';return}
  let line=voice=new SpeechSynthesisUtterance(t.name+'. '+t.desc+'. '+steps.join('. '));line.rate=.92
  $('#listen').textContent='Stop audio';line.onend=line.onerror=()=>{if(voice===line){voice=null;if(token===serial)$('#listen').textContent='Listen'}};speechSynthesis.speak(line)
 }
 for(let sym of t.symbols||[]){let entry=index.find(a=>a.id==='sign.'+sym);if(entry)$('#symbols').insertAdjacentHTML('beforeend','<button data-id="'+esc(entry.id)+'">'+esc(entry.name)+'</button> ')}
 function quiz(){
  let same=index.filter(a=>a.group===t.group&&a.id!==k&&a.name!==t.name),other=same[Math.floor(Math.random()*same.length)]||index.find(a=>a.id!==k)
  let q=!meaning?['Which term matches this definition? '+t.desc,t.name,other.name]:t.quiz?[t.quiz[0],String(t.quiz[1]),typeof t.quiz[1]==='boolean'?String(!t.quiz[1]):t.quiz[3],t.quiz[2]]:['Which concept fits this example? '+(t.use||steps.at(-1)),t.name,other.name]
  const test=$('#test'),answers=[q[1],q[2]];if(Math.random()<.5)answers.reverse()
  test.innerHTML='<p>'+esc(q[0])+'</p>'+answers.map(v=>'<button class="entry">'+esc(v)+'</button>').join('')+'<p class="gold"></p>'
  test.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   if(answers[i]!==q[1]){test.querySelector('p.gold').textContent='Look again at the example and try another choice.';return}
   if(!meaning){meaning=true;update();quiz();return}
   applied=true;update();test.innerHTML='<p class="gold">Correct! '+esc(q[3]||'')+'</p>'
  })
 }
 quiz();update();run()
}
root.addEventListener('click',e=>{let id=e.target.closest('[data-id]')?.dataset.id;if(id)pick(id)})
$('#back').onclick=()=>{if(!current)dlg.close();else if(history.length)pick(history.pop(),false);else showList()}
$('#close').onclick=()=>dlg.close()
dlg.onclose=()=>{stop();current=null;history=[];parent()}
dlg.onkeydown=e=>e.stopPropagation()
hot.style.touchAction='none'
hot.onpointerdown=e=>{ignore=false;drag=[e.clientY,hot.getBoundingClientRect().top];hot.setPointerCapture(e.pointerId)}
hot.onpointermove=e=>{if(drag&&Math.abs(e.clientY-drag[0])>5){ignore=true;hot.style.top=Math.max(0,Math.min(innerHeight-50,drag[1]+e.clientY-drag[0]))+'px'}}
hot.onlostpointercapture=()=>drag=null
hot.onclick=()=>{if(!ignore){search='';group='';showList()}ignore=false}
const style=document.createElement('style')
style.textContent='::highlight(eqterms){text-decoration:underline dotted #3ebfba;text-underline-offset:3px}'
document.head.append(style)
function scan(){
 parent()
 if(dlg.open)return
 let ranges=[];targets=new WeakMap()
 for(const title of document.querySelectorAll('.concept h2,.wc-term,.wt-word')){
  if(title.closest('button,a,[role="button"]')||!title.getClientRects().length)continue
  const name=norm(title.textContent),t=index.find(v=>norm(v.name)===name)||words.get(name)
  if(!t)continue
  let b=title.nextElementSibling
  if(!b?.classList.contains('motion-example')){
   b=document.createElement('button');b.type='button';b.className='motion-example'
   b.style.cssText='display:inline-block;color:#9efce0;background:#12374b;font:700 14px system-ui;border:1px solid #55cbb2;border-radius:14px;margin:4px 0 10px;padding:10px 14px;min-height:44px;touch-action:manipulation'
   b.textContent='▶ See it in action'
   title.after(b)
  }
  b.onclick=e=>{e.stopPropagation();pick(t.id)}
 }
 const containers=document.querySelectorAll('p,main h1,main h2,h3,main li,.wc-term,.wc-def,.wc-ex,.wt-word,.concept dd,.wcard,.wc-meaning,.concept-name,.wcard-definition,.lesson-text,.mviz-caption,.sq-detail,.help-text,.panel,.explain,.math-text,.word-term,.prompt,.steps,.lesson,#goal,#bench,#sheet,.txt,.wcheck-stem,.wm-story,figcaption,.teach-card,.sq-sub,.story')
 for(const el of containers){
  if(!el.getClientRects().length||el.closest('button,a,[hidden],input,select,textarea,svg'))continue
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  for(let node;node=walker.nextNode();){
   if(targets.has(node)||node.parentElement.closest('button,a,input,select,textarea,svg,[role=button],summary,[contenteditable]'))continue
   let list=[]
   for(let m of node.data.matchAll(pat)){
    let r=new Range();r.setStart(node,m.index);r.setEnd(node,m.index+m[0].length);ranges.push(r)
    list.push([r,words.get(norm(m[0]))])
   }
   targets.set(node,list)
  }
 }
 if(window.Highlight&&CSS.highlights)CSS.highlights.set('eqterms',new Highlight(...ranges.slice(0,900)))
}
document.addEventListener('click',e=>{
 if(dlg.open||e.target===host||e.defaultPrevented||!getSelection()?.isCollapsed)return
 const x=e.clientX,y=e.clientY,r=document.caretPositionFromPoint?.(x,y)||document.caretRangeFromPoint?.(x,y)
 for(const [range,t]of targets.get(r?.offsetNode||r?.startContainer)||[]){
  if([...range.getClientRects()].some(b=>x>=b.left-1&&x<=b.right+1&&y>=b.top&&y<=b.bottom)){e.stopPropagation();e.preventDefault();pick(t.id);break}
 }
},true)
let queued=false
new MutationObserver(()=>{parent();if(!queued){queued=true;setTimeout(()=>{queued=false;scan()},240)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open']})
scan()
// Optional deep link. Leave the game's hash route and current mission untouched.
const requested=new URLSearchParams(location.search).get('term')||new URL(performance.getEntriesByType('navigation')[0]?.name||location.href).searchParams.get('term')
if(requested){
 const target=index.find(t=>t.id===requested||norm(t.name)===norm(requested))||words.get(norm(requested))
 const launch=()=>{if(!dlg.open){parent();if(target)pick(target.id);else{search=requested;showList()}}}
 if(document.readyState==='complete')launch()
 else window.addEventListener('load',launch,{once:true})
}
