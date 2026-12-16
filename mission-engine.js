// Engineering Quest | in-lesson mission renderer. The original UI owns all grading.
// No imports from the hashed game bundle, save writes, answer keys or dispatch calls.
const one=(root,selector)=>root.querySelector(selector)
const list=(root,selector)=>Array.from(root.querySelectorAll(selector))
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const plain=s=>String(s||'').replace(/\s+/g,' ').trim()
const clip=(x,min,max)=>Math.max(min,Math.min(max,x))
const choices='.choice-btn,.verb-btn,.wcheck-btn,.wmatch-word,.focus-check .row button,.mm-choice button'
const roots='.challenge,.focus-check,.wcheck,.wm-panel,.understanding-card,.mill-q,.rl-q,.mm-ask,.jy-teach-top,.focus-cardtext,.number-answer-form'
const targets=['Light the grid','Rebuild the rover','Raise the skyline','Link the nodes','Open the archive','Turn the gears','Break the spell','Fly to orbit','Span the river','Spin the wheel']
const results=['Power restored','Rover repaired','Floor complete','Signal received','Lock opened','Gears running','Shield broken','Launch complete','Bridge secure','Wheel online']
const symbols=['⚡','✦','▦','✧','◆','⚙','✷','➤','▰','◉']
const inks=['#ffd35b','#72eaff','#9cbcff','#77f3c7','#ffa4d6','#ffc489','#d4afff','#86eaff','#92f49a','#ffb494']
const button=(act,txt,label='')=>'<button type="button" data-a="'+act+'" '+(label?'aria-label="'+safe(label)+'"':'')+'>'+txt+'</button>'
const cleanNumber=v=>/^[-+]?\d*\.?\d+$/.test(v)?Number(v):null
const dynamicText=el=>{
 if(!el)return ''
 const c=el.cloneNode(true)
 list(c,'.typed,.timer,eq-mission,.caret,button.wc-say').forEach(x=>x.replaceWith(x.matches('.typed')?'?':''))
 return plain(c.textContent)
}
function modelFor(text,expression,base){
 const s=plain(text).replace(/[−–]/g,'-'),x=plain(expression||s).replace(/[−–]/g,'-')
 let m
 if((m=x.match(/^(\d{1,2}|\?)\s*[x×*]\s*(\d{1,2}|\?)\s*=\s*(\d{1,3})\s*$/))&&((m[1]==='?')!==(m[2]==='?'))){
  const rows=m[1]==='?',known=Number(rows?m[2]:m[1]),total=+m[3]
  if(known>=1&&known<=12&&total>0&&total<=known*12)return {k:2,type:'missing',rows,known,total,max:12,caption:rows?'Build rows':'Fill each row'}
 }
 if((m=x.match(/^(\d{1,2}|\?)\s*([+-])\s*(\d{1,2}|\?)\s*=\s*(\d{1,2})\s*$/))&&((m[1]==='?')!==(m[3]==='?'))){
  const left=m[1]==='?',known=Number(left?m[3]:m[1]),total=+m[4]
  return {k:1,type:'missingSum',left,op:m[2],known,total,max:Math.max(20,total+known)}
 }
 if((m=s.match(/(?:^|\s)(\d+(?:\.\d+)?)\s*%\s*(?:of|×)\s*\$?([\d,]+(?:\.\d+)?)/i))){
  const whole=Number(m[2].replaceAll(',',''))
  if(whole>0&&whole<=1e8&&Number(m[1])<=100)return {k:0,type:'tank',whole,percent:Number(m[1]),caption:m[1]+'% of '+m[2],max:whole}
 }
 if((m=x.match(/^\s*(-?\d{1,6}(?:\.\d+)?)\s*([+×*÷x/-])\s*(\d{1,6}(?:\.\d+)?)\s*(?:=\s*\??)?$/))){
  const a=+m[1],b=+m[3],op=m[2]
  if(/^[×*x]$/.test(op)&&a>0&&b>0&&Number.isInteger(a)&&Number.isInteger(b)&&a<=12&&b<=12)
   return {k:base??2,type:'array',a,b,caption:a+' rows of '+b,max:Math.max(20,Math.ceil(a*b/20)*20)}
  if((op==='÷'||op==='/')&&b>0&&Number.isInteger(a)&&a>0&&a<=100&&Number.isInteger(b)&&b<=12&&op==='÷')
   return {k:base??5,type:'share',a,b,caption:a+' items · '+b+' groups',max:Math.max(a,10)}
  if(['+','-'].includes(op)&&a>=0&&a<=36&&b<=36&&Number.isInteger(a)&&Number.isInteger(b))
   return {k:base??1,type:'cargo',a,b,op,caption:op==='+'?'Join the cargo':'Unload the cargo',max:Math.max(20,(a+b)*2)}
  if((a===10||b===10||[100,1000,10000].includes(b))&&['×','x','*','÷'].includes(op))
   return {k:7,type:'shift',a,b,caption:'Place value drive',max:100}
 }
 if(/powers? of (?:10|ten)|place value|10[²³⁴⁵⁶]|10\^/i.test(s))return {k:7,type:'shift',caption:'Place value drive',max:100}
 if(/probabilit|chance|equally likely|spinner|outcomes/i.test(s))return {k:9,type:'wheel',caption:'Probability lab',max:100}
 if(/\b(area|perimeter|square units|rectangle|triangle|volume|geometry)\b/i.test(s))return {k:8,type:'deck',caption:'Draw the deck',max:100}
 if((m=s.match(/(?:^|\s)(\d{1,2})\s*\/\s*(\d{1,2})(?!\d)/))&&+m[2]>1&&+m[2]<=16&&+m[1]<=+m[2])
  return {k:0,type:'fraction',a:+m[1],b:+m[2],caption:m[1]+' of '+m[2]+' parts',max:100}
 if(/\bsolve\b|[xyz]\s*[+\-=]|[0-9][xyz]\b/i.test(s))return {k:6,type:'balance',caption:'Balance lab',max:100}
 return {k:base??3,type:'route',caption:'Pilot the signal',max:100}
}
function snapshot(root,base){
 const wm=root.matches('.wm-panel'),word=root.matches('.wcheck'),focus=root.matches('.focus-check')
 const teach=root.matches('.jy-teach-top,.focus-cardtext')||wm&&!one(root,'#wm-expression')
 const form=root.matches('.number-answer-form')?root:one(root,'.number-answer-form')
 const keys=form&&one(form,'.number-pad')
 const raw=plain(one(form||root,'.number-readout')?.textContent).replace(/−/g,'-')
 const typed=/^-?[0-9.]+(?:\/[0-9]*)?$/.test(raw)?raw:''
 const expr=dynamicText(one(root,'.expr,.ask,.verb-ask'))
 const lead=dynamicText(one(root,'.prompt,.wcheck-stem,.wm-story,caption,.story,.txt,.verb-ask,:scope > p:not(.sq-eyebrow),:scope > h2'))
 const text=plain([lead,expr].filter(Boolean).join(' '))||dynamicText(root.matches('.mm-ask,.rl-q')?root:root.previousElementSibling).slice(0,180)
 const opts=list(root,choices)
 const feedback=one(root,'.feedback.correct,.feedback.wrong,.wcheck-fb,.wm-feedback')
 const good=!!feedback?.matches('.correct,.ok,.wm-good')||focus&&root.matches('.right')
 const bad=!!feedback&&!good||focus&&root.matches('.wrong')||!!one(root,'.wmatch-meanings .wrong')
 const pairs=list(root,'.wmatch-word'),matched=pairs.filter(x=>x.disabled).length
 const status=good||pairs.length&&matched===pairs.length?'win':bad?'retry':'play'
 const tokens=one(root,'#wm-expression')?.value||''
 const model=wm?{k:5,type:'assembly',caption:'Build an expression'}:word?{k:4,type:'lock',caption:'Find the meaning'}:focus?{k:3,type:'switch',caption:'Test the statement'}:modelFor(text,expr,base)
 model.options=opts.length
 const identity=[text,expr,model.type,...(pairs.length?pairs:opts).map(el=>el.getAttribute('aria-label')||plain(el.textContent))].join('|')
 return {model,identity,text,expr,typed,form,keys,tokens,pairs,matched,teach,opts,status,wm,focus,word}
}
function cells(n,on,color='var(--ink)',cols=10){
 return '<span class="cells" style="--cols:'+cols+'">'+repeat(n,i=>'<i style="background:'+(i<on?color:'#ffffff19')+'"></i>')+'</span>'
}
function picture(m,draft,phase,build){
 const n=cleanNumber(draft),v=n??0
 const value=safe(draft||'?')
 const {type,a,b}=m
 if(type==='missing'){
  const count=clip(Math.trunc(v),0,12)
  const cols=m.rows?m.known:12,amount=m.rows?count*m.known:m.known*count
  return '<div class="matrix" style="--cols:'+cols+'">'+repeat(12*m.known,i=>'<i class="'+((m.rows?i<amount:i%12<count)?'lit':'')+'"></i>')+'</div><strong>'+value+' '+(m.rows?'rows':'per row')+'</strong>'
 }
 if(type==='missingSum')return '<div class="digits"><b>'+(m.left?value:m.known)+'</b>'+m.op+'<b>'+(m.left?m.known:value)+'</b> = '+m.total+'</div>'
 if(type==='lock'||type==='switch')return '<div class="locks">'+repeat(type==='switch'?2:clip(m.options||4,1,8),i=>'<i class="'+(phase==='win'||draft===String.fromCharCode(65+i)?'lit':'')+'">'+(type==='switch'?['T','F'][i]:['◆','★','✦','●','▲','✚','■','♣'][i])+'</i>')+'</div><strong>'+value+'</strong>'

 if(type==='tank')return '<div class="tank" style="--fill:'+clip(v/m.whole*100,0,100)+'%"><em style="left:'+m.percent+'%"></em></div><strong>'+value+' / '+m.whole+'</strong>'
 if(type==='array')return cells(a*b,phase==='win'?a*b:clip(v,0,a*b),'var(--ink)',b)+'<strong>'+value+'</strong>'
 if(type==='cargo')return '<div class="cargo">'+cells(a,a,'#64e6ff',Math.min(a||1,9))+'<b>'+m.op+'</b>'+cells(b,b,'#ffbd64',Math.min(b||1,9))+'</div><strong>'+value+'</strong>'
 if(type==='share')return '<div class="trays">'+repeat(b,i=>'<i style="--fill:'+clip((build-i)/b,0,1)*100+'%">'+(build>i?Math.ceil((build-i)/b):'·')+'</i>')+'</div><strong>'+value+'</strong>'
 if(type==='fraction')return '<div class="fraction">'+repeat(b,i=>'<i class="'+(i<a?'fill':'')+'"></i>')+'</div><strong>'+value+'</strong>'
 if(type==='deck')return cells(50,Math.min(50,v),'var(--ink)',10)+'<strong>'+value+'</strong>'
 if(type==='shift')return '<div class="digits">'+(draft||'000').slice(-10).split('').map(c=>'<b>'+safe(c)+'</b>').join('')+'</div>'
 if(type==='balance')return '<div class="balance"><span style="transform:rotate('+(phase==='win'?0:draft?4:-8)+'deg)"><b>'+value+'</b><b>'+(phase==='win'?'✓':'?')+'</b></span></div>'
 if(type==='assembly')return '<div class="digits">'+(draft||'□').slice(-10).split('').map(c=>'<b>'+safe(c)+'</b>').join('')+'</div>'
 if(type==='route'&&m.options>1&&m.options<=8){
  const selected=draft.length===1?draft.charCodeAt(0)-65:-1
  return '<div class="gates">'+repeat(m.options,i=>'<i class="'+(selected===i||phase==='win'?'active':'')+'">'+String.fromCharCode(65+i)+'</i>')+'</div>'
 }
 if(type==='route'&&draft!=='✓'){
  return '<div class="rail"><i style="left:'+clip(phase==='win'?95:Math.abs(v)%101*0.88+4,4,95)+'%">'+symbols[m.k]+'</i></div><strong>'+value+'</strong>'
 }
 if(type==='wheel')return '<div class="wheel"></div><strong>'+value+'</strong>'
 return '<div class="beam"><span style="width:'+(phase==='win'?100:phase==='retry'?15:Math.min(86,20+draft.length*12))+'%"></span></div><strong>'+value+'</strong>'
}
const skin=`
:host{display:block;box-sizing:border-box;width:100%;min-width:0;margin:7px auto 10px;max-width:670px;color:#eefaff;text-align:left;font:600 14px/1.25 system-ui,sans-serif;letter-spacing:normal}
*{box-sizing:border-box}
.stage{background:radial-gradient(ellipse at 80% 10%,#294475,transparent 57%),#101d40;border:1px solid #395381;border-radius:16px;overflow:hidden;position:relative;isolation:isolate;box-shadow:0 4px 12px #03102433}
.stage:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.3;background:radial-gradient(#9aeaff 1px,transparent 1px) 0 0/29px 23px;z-index:-1}
.row,.pad,.slots,.cargo,.digits,.head,.trays,.mini{display:flex;gap:6px;align-items:center}
.row{min-height:75px;padding:5px 9px;gap:10px}
.view{flex:1;min-width:0}
.head{justify-content:space-between;color:var(--ink);font-size:12px;font-weight:800}
.hero,.end{width:54px;flex:none;position:relative}
.hero{width:42px;animation:float 2.6s ease-in-out infinite}
.hero svg,.end svg{width:100%;display:block}
.end{filter:drop-shadow(0 2px 6px #74d5ff44)}
.mini{height:38px;justify-content:center;gap:9px;margin:2px 0;overflow:hidden}
strong{font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;max-width:100%}
small{display:block;color:#b8d1ea;font-size:11px;line-height:1.25}
button{border-radius:10px;background:#233b68;border:1px solid #446291;min-height:38px;min-width:38px;color:white;font:inherit;cursor:pointer;padding:6px 9px;touch-action:manipulation}
button:focus-visible{outline:3px solid gold;outline-offset:-3px}
button:hover{background:#304e84}
button:active{transform:scale(.95)}
button[data-a="open"]{padding:0;background:transparent;border:0;color:inherit;text-align:left;width:100%;display:block}
button[data-a="close"]{background:transparent;border:0;padding:2px;min-width:26px;color:#adc3e2;align-self:flex-start}
button[data-a="send"]{background:var(--ink);color:#111a38;font-weight:850;flex:auto}
button:disabled{opacity:.53;cursor:default}
.work{background:#0c1734;padding:9px 11px;border-top:1px solid #344c79}
.work p{margin:0 0 7px;color:#c2d5f3;font-size:13px}
.pad{flex-wrap:wrap;margin-top:5px;justify-content:center}
input[type=range]{width:100%;min-height:30px;accent-color:var(--ink);cursor:pointer}
.tank,.beam,.fraction{position:relative;overflow:hidden;flex:1;min-width:35px;height:20px;border-radius:6px;background:#122447;border:1px solid #7593c4;display:flex}
.tank{background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#081839aa calc(10% - 1px) 10%),linear-gradient(90deg,#46cfec var(--fill),#203459 var(--fill))}
.tank em{position:absolute;top:0;bottom:0;border-left:3px solid gold;transform:translateX(-1px)}
.fraction i{flex:1;border:1px solid #172442;background:#39517e}
.fraction .fill,.beam span{background:var(--ink)}
.beam{height:8px;overflow:visible;border:0;background:#48648d}
.beam span{display:block;height:100%;border-radius:9px;transition:width .45s;position:relative}
.beam span:after{content:'◆';position:absolute;right:-7px;top:-6px;color:#fff}
.gates,.rail{display:flex;align-items:center;justify-content:space-evenly;flex:1;gap:4px}
.gates i{font:700 12px system-ui;padding:4px;background:#263a65;border:1px solid #6796c8;min-width:16px;border-radius:20px 20px 4px 4px;text-align:center}
.gates i.active{background:var(--ink);color:#131733;box-shadow:0 0 8px var(--ink)}
.rail{height:6px;position:relative;border-radius:8px;background:repeating-linear-gradient(90deg,#4d6f97 0 calc(10% - 3px),#293b66 calc(10% - 3px) 10%)}
.rail i{position:absolute;font:700 20px system-ui;color:var(--ink);transform:translateX(-50%);text-shadow:0 0 8px var(--ink)}
.matrix{display:grid;grid-template-columns:repeat(var(--cols),1fr);gap:1px;height:36px;flex:1;max-width:210px}
.matrix i{background:#ffffff22;border-radius:3px;transition:background .2s}
.matrix .lit{background:var(--ink);box-shadow:0 0 4px var(--ink)}
.locks{display:flex;flex:1;justify-content:space-evenly;gap:4px}
.locks i{display:grid;place-items:center;border:1px solid #486795;background:#192d50;color:#8ca3c5;border-radius:6px;width:27px;height:27px;font-style:normal}
.locks i.lit{background:var(--ink);color:#131b31;box-shadow:0 0 10px var(--ink)}
.cells{display:grid;grid-template-columns:repeat(var(--cols),minmax(2px,1fr));grid-auto-rows:1fr;gap:1px;width:100%;height:34px;max-width:170px}
.cells i{display:block;min-height:1px;border-radius:2px}
.cargo,.trays{flex:1;justify-content:center}
.cargo .cells{max-width:43%;height:25px}
.trays{gap:2px;flex-wrap:wrap}
.trays i{font-size:11px;font-style:normal;background:#38557f;text-align:center;min-width:18px;border-radius:4px}
.digits{gap:3px;overflow:hidden}
.digits b{display:grid;place-items:center;min-width:16px;background:#355382;padding:4px;border-radius:5px;border-bottom:2px solid var(--ink);animation:pop .23s}
.balance{position:relative;width:80%;height:35px;background:linear-gradient(90deg,transparent 48%,#bde3ff 48% 52%,transparent 52%) center bottom/100% 10px no-repeat}
.balance span{display:flex;justify-content:space-between;padding:0 6px;border-bottom:3px solid var(--ink);height:25px;transition:transform .4s}
.wheel{width:36px;height:36px;border-radius:50%;background:repeating-conic-gradient(#81eaff 0 45deg,#ffab84 45deg 90deg);animation:spin 12s linear infinite}
.win .hero{animation:spin .6s ease-out}
.win .end{animation:pop .6s;filter:drop-shadow(0 0 10px var(--ink))}
.win .mini:after{content:'✦   ✧   ★   ✧   ✦';position:absolute;color:#ffda65;font-size:21px;white-space:pre;animation:burst 1s both;pointer-events:none}
.retry .hero{animation:shake .5s ease-out}
.retry .head{color:#ffb495}
.win .head{color:#97ffbb}
.pad output{color:var(--ink);min-width:48px;text-align:center;font-size:18px;overflow-wrap:anywhere}
.slots{justify-content:center;flex-wrap:wrap}
.slots button{flex:1 1 40%;font-size:13px;max-width:100%;overflow-wrap:anywhere}
.slots button[aria-pressed=true]{outline:2px solid var(--ink);background:#314f76}
.slots button.done{background:#306861}
.sketch{width:100%;height:116px;touch-action:none;background:radial-gradient(#5b79a7 1px,transparent 1px) 0 0/15px 15px,#17294c;border-radius:10px}
.flight{position:absolute;pointer-events:none;top:40%;left:10%;z-index:3;color:var(--ink);opacity:0;font-size:20px;text-shadow:0 0 12px currentColor;animation:flight .62s ease-out}
@keyframes flight{0%{opacity:1;left:8%}50%{top:12%}90%{opacity:1}100%{left:86%;opacity:0}}
@keyframes float{50%{transform:translateY(-4px) rotate(4deg)}}
@keyframes pop{from{transform:scale(.72)}65%{transform:scale(1.08)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes burst{0%{transform:scale(.4);opacity:0}40%{opacity:1}100%{transform:translateY(-30px) scale(1.7);opacity:0}}
@keyframes shake{25%{transform:rotate(14deg)}75%{transform:rotate(-14deg)}}
@media(max-width:450px){.hero{width:32px}.end{width:41px}.row{padding:5px;gap:6px}.mini{height:34px}.head{font-size:11px}small{font-size:11px}.cells{height:30px}.pad button{padding:5px 8px}}
@media(max-width:345px){.hero{display:none}}
@media(prefers-reduced-motion:reduce){*,*:after{animation:none!important;transition:none!important}}
:host([calm]) *,:host([calm]) *:after{animation:none!important;transition:none!important}
`
function readout(s,selected){
 const {typed,tokens,pairs,matched,opts,status}=s
 if(pairs.length)return matched+'/'+pairs.length
 if(status==='win')return typed||tokens||'✓'
 if(s.wm)return tokens
 if(s.teach)return '✦'
 if(s.focus)return selected<0?'T / F':selected?'B':'A'
 if(opts.length)return selected>=0?String.fromCharCode(65+selected):opts.length+' paths'
 return typed
}
function initSketch(canvas){
 if(!canvas)return
 const c=canvas.getContext('2d')
 c.lineWidth=4;c.lineCap='round';c.strokeStyle='#70f3ff'
 function pos(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);c.beginPath();c.moveTo(...pos(e))}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){c.lineTo(...pos(e));c.stroke()}}
}
function slots(options,selected,letter=false){
 return '<div class="slots">'+options.map((b,i)=>{
  const label=b.getAttribute('aria-label')||plain(b.textContent)||'Route '+(i+1)
  return '<button data-a="pick'+i+'" type="button" aria-pressed="'+(selected===i)+'" class="'+(b.disabled?'done':'')+'" '+(b.disabled?'disabled':'')+'>'+(letter?String.fromCharCode(65+i)+' · ':'')+safe(label)+'</button>'
 }).join('')+'</div>'
}
function paint(root,s,host,u,api){
 const sh=host.shadowRoot,{model:m,status,opts,form,keys,wm,teach}=s
 const edit=status==='play'&&!teach
 const numeric=edit&&keys&&one(keys,'button:enabled')
 const choose=edit&&opts.length&&!s.pairs.length&&opts.every(b=>plain(b.textContent)&&plain(b.textContent).length<100&&!one(b,'svg,img,canvas'))&&opts.length<=8
 const build=wm&&one(root,'#wm-expression:not(:disabled)')
 const mood=status==='win'?'flip':status==='retry'?'oops':''
 const label=status==='win'?results[m.k]:status==='retry'?'Check the clue below':teach?'Explore the idea':m.type==='missing'?m.caption:targets[m.k]
 const hint=status==='win'?'Ready for the next step':status==='retry'?'Read the feedback, then try again':teach?'Tap to sketch what you learned':s.pairs.length?'Connect a word to its meaning':build?'Tap to assemble the parts':choose?'Choose a route or tap an answer':numeric?'Tap to build your answer':'Use the controls below · tap to sketch'
 const preview=status==='win'&&u.accepted?u.accepted:readout(s,u.selected)
 root.toggleAttribute('data-eq-pick',!!(choose&&u.open))
 root.toggleAttribute('data-eq-parts',!!(build&&u.open))
 if(choose&&u.open)root.setAttribute('data-eq-pick','on')
 if(build&&u.open)root.setAttribute('data-eq-parts','on')
 const stamp=[status,!!numeric,!!choose,!!build,u.open,s.matched,api.theme,api.calm].join('/')
 if(u.stamp!==stamp){
  u.stamp=stamp
  let work=''
  if(u.open){
   if(numeric){
    const fraction=list(keys,'button').some(b=>b.textContent==='/')
    const negative=list(keys,'button').some(b=>b.textContent==='−')
    const max=clip(Math.ceil(m.max||100),1,1e8)
    const extra=m.type==='share'?button('deal','Deal one')+button('reset','Reset trays'):m.type==='shift'?button('times','× 10')+button('tenth','÷ 10'):''
    work='<p>'+safe(({missing:(m.rows?'Set how many rows of '+m.known+' to build.':'Set how many lights go in each of the '+m.known+' rows.')+' Aim for '+m.total+' lights.',missingSum:'Move the slider to fill the missing number.',tank:'Move the blue charge toward the gold target. Use the number pad for decimals.',array:'Light one square for each unit of your answer.',cargo:'Use the two groups to work out your load.',share:'Tap Deal one to share the items equally. Set your answer separately.',fraction:'Gold shows the given fraction. Use the keypad for an exact fraction.',deck:'Slide to lay square tiles. Each tile represents one unit.',shift:'Set a starting number, then move the digits one place at a time.',balance:'Set your proposed value. Check it with the original question.'})[m.type]||'Set a number here or use the original keypad.')+'</p>'+
     '<div class="pad">'+extra+'</div><input aria-label="Set whole number" type="range" step="1" min="'+(negative?-max:0)+'" max="'+max+'">'+
     '<div class="pad">'+button('minus','−','Subtract one')+'<output>?</output>'+button('plus','＋','Add one')+button('zero','Clear')+button('send','Check →')+'</div>'+
     (fraction?'<small>For a fraction, use the / key on the number pad.</small>':'')
   }else if(choose)work='<p>Pick a route, then launch your answer.</p>'+slots(opts,u.selected,true)+'<div class="pad">'+button('send','Launch →')+'</div>'
   else if(build)work='<p>Tap parts to assemble your expression. Choose your reason in the lesson.</p>'+slots(list(root,'.wm-palette button'),-1)
   else work='<p>Draw your idea here. Use the lesson controls to answer.</p><canvas width="700" height="232" class="sketch" aria-label="Scratch paper"></canvas>'+button('erase','Erase')
  }
  sh.innerHTML='<style>'+skin+'</style><div class="stage '+status+'" style="--ink:'+inks[m.k]+'"><div class="row"><div class="hero">'+api.bolt(mood)+'</div><div class="view"><button data-a="open" aria-expanded="'+u.open+'" type="button"><span class="head">'+safe(label)+'<span>'+(u.open?'−':'+')+'</span></span><span class="mini"></span><small>'+safe(u.open?'Tap to fold':hint)+'</small></button></div><div class="end">'+api.landmark(m.k,status==='win'?5:Math.min(4,s.matched||api.step||1))+'</div>'+button('close','×','Hide this animation')+'</div>'+(work?'<div class="work">'+work+'</div>':'')+'</div>'
  initSketch(one(sh,'canvas'))
  if(status==='win')fire(sh,m.k)
 }
 const draft=numeric&&u.open&&u.draft!==undefined?u.draft:preview
 const key=[draft,u.build,status,u.selected].join('/')
 if(u.last!==key||!one(sh,'.mini').childNodes.length){
  one(sh,'.mini').innerHTML=picture(m,draft,status,u.build)
  if(u.last&&status==='play'&&draft&&Date.now()-(u.fired||0)>350){fire(sh,m.k);u.fired=Date.now()}
  u.last=key
 }
 const range=one(sh,'input')
 if(range){
  range.value=String(clip(cleanNumber(draft)??0,+range.min,+range.max))
  one(sh,'output').textContent=draft||'?'
 }
 if(choose)list(sh,'.slots button').forEach((el,i)=>el.setAttribute('aria-pressed',String(u.selected===i)))
 const send=one(sh,'[data-a="send"]')
 if(send)send.disabled=u.busy||(choose?u.selected<0||opts[u.selected]?.disabled:!draft)
}
function fire(sh,k){
 const el=document.createElement('span')
 el.className='flight';el.textContent=symbols[k];one(sh,'.stage')?.append(el);setTimeout(()=>el.remove(),750)
}
function padKey(keys,c){return list(keys,'button').find(b=>!b.disabled&&b.textContent.trim()===(c==='-'?'−':c))}
const tick=()=>new Promise(done=>setTimeout(done,0))
async function relay(u,root){
 const {keys,form,identity}=u.s
 const submit=one(form,'button[type=submit],.big-answer,button.btn.teal')
 const value=String(u.draft??u.s.typed)
 if(!submit||!value||!/^-?\d+(\.\d+)?(\/\d+)?$/.test(value)||value.length>22)return
 const valid=()=>root.isConnected&&form.isConnected&&u.host.isConnected&&u.s.identity===identity&&u.s.status==='play'
 if(!valid()||!padKey(keys,'Clear')||[...value].some(c=>!padKey(keys,c)))return
 u.accepted=value
 if(u.s.typed!==value){
  for(const c of ['Clear',...value]){
   if(!valid())return
   const key=padKey(keys,c);if(!key)return
   key.click();await tick()
  }
 }
 if(valid()&&!submit.disabled&&plain(one(form,'.number-readout')?.textContent).replace(/−/g,'-')===value)submit.click()
}
function wire(root,u,refresh){
 const sh=u.host.shadowRoot
 sh.addEventListener('keydown',e=>e.stopPropagation())
 sh.addEventListener('input',e=>{if(e.target.matches('input[type=range]')){u.draft=e.target.value;refresh()}})
 sh.addEventListener('click',async e=>{
  const b=e.target.closest('[data-a]');if(!b||u.busy)return
  const a=b.dataset.a,{opts,keys,wm,model}=u.s
  if(a==='close'){root.removeAttribute('data-eq-pick');root.removeAttribute('data-eq-parts');u.hidden=true;u.host.hidden=true;u.host.style.display='none';return}
  if(a==='open'){u.open=!u.open;u.draft=undefined;u.selected=-1}
  if(a==='erase'){const c=one(sh,'canvas');c.getContext('2d').clearRect(0,0,c.width,c.height)}
  if(a==='deal'){u.build=Math.min(model.a,u.build+1);if(u.build===model.a)one(sh,'[data-a="deal"]').disabled=true}
  if(a==='reset'){u.build=0;one(sh,'[data-a="deal"]').disabled=false}
  if(['minus','plus','times','tenth','zero'].includes(a)){
   const current=cleanNumber(u.draft??u.s.typed)??0
   const n=Number(({minus:current-1,plus:current+1,times:current*10,tenth:current/10,zero:0})[a].toPrecision(12))
   if([...String(n)].every(c=>padKey(keys,c)))u.draft=String(n)
   else one(sh,'.work p').textContent='That entry needs a different key. Use the number pad below.'
  }
  if(a.startsWith('pick')){
   const idx=Number(a.slice(4))
   if(wm)list(root,'.wm-palette button')[idx]?.click()
   else u.selected=idx
  }
  if(a==='send'&&u.s.status==='play'){
   u.busy=true;b.disabled=true
   try{
    if(keys)await relay(u,root)
    else if(opts[u.selected]?.isConnected&&!opts[u.selected].disabled)opts[u.selected].click()
    await tick()
   }finally{u.busy=false;u.draft=undefined;u.selected=-1}
  }
  if(u.host.isConnected)refresh()
 })
}
export function attachMissions(getContext){
 const app=document.getElementById('root')
 const panels=new Map()
 const style=document.createElement('style')
 style.textContent=`
 [data-eq-pick="on"] :is(.choice-row,.wcheck-choices,.verb-choices,.mm-choice),.focus-check[data-eq-pick="on"] .row,[data-eq-parts="on"] .wm-palette{display:none!important}
 [data-eq-live] :is(.choice-btn,.wcheck-btn,.wmatch-word,.verb-btn,.wm-palette button,.number-pad button){transition:transform .13s,box-shadow .2s}
 [data-eq-live] :is(.choice-btn,.wcheck-btn,.wmatch-word,.verb-btn,.wm-palette button,.number-pad button):active{transform:translateY(2px) scale(.96);box-shadow:inset 0 0 12px #57dcff55}
 [data-eq-live] :is(.choice-btn,.wcheck-btn,.verb-btn):not(:disabled){border-bottom:3px solid #6e91c8}
 [data-eq-live] :is(.feedback.correct,.wm-good,.wcheck-fb.ok){box-shadow:0 0 14px #4af1bb33}
 @media(max-width:500px){.challenge[data-eq-live]{padding:9px 10px}.challenge[data-eq-live] .number-entry{margin-block:2px}.challenge[data-eq-live] .number-pad{gap:5px;margin-top:5px}}
 `
 document.head.append(style)
 function remove(root,u){u.host.remove();root.removeAttribute('data-eq-live');root.removeAttribute('data-eq-pick');root.removeAttribute('data-eq-parts');panels.delete(root)}
 function sync(){
  frame=0
  const api=getContext()
  const candidates=api?.enabled?list(app,roots).filter(root=>{
   if(root.matches('.number-answer-form')&&root.parentElement.closest(roots))return false
   if(root.matches('.challenge')&&!one(root,'.prompt,.expr,.number-entry,.verb-choices,.feedback,.model-answer,.verb-ask,button'))return false
   if(root.matches('.wm-panel')&&!one(root,'.wm-story,caption,#wm-expression'))return false
   if(root.matches('.mm-ask,.rl-q')&&root.parentElement.closest('.challenge,.understanding-card'))return false
   if(root.matches('.focus-cardtext,.jy-teach-top,.mm-ask,.rl-q')&&api.base==null)return false
   return !root.closest('[hidden],[aria-hidden="true"],.gallery,.wprint')
  }):[]
  for(const [root,u] of panels)if(!candidates.includes(root)||u.player!==api?.player)remove(root,u)
  for(const root of candidates){
   const s=snapshot(root,api.base)
   let u=panels.get(root)
   if(u&&(!u.host.isConnected||s.identity!==u.s.identity)){remove(root,u);u=null}
   if(!u){
    const host=document.createElement('eq-mission');host.attachShadow({mode:'open'})
    u={host,s,player:api.player,selected:-1,build:0,open:!!(s.keys&&s.status==='play'&&['missing','tank','share','array','missingSum'].includes(s.model.type))}
    panels.set(root,u)
    root.setAttribute('data-eq-live','')
    // Keep React's form, option ordering, focus and event handlers intact.
    if(root.matches('.mm-ask,.rl-q,.jy-teach-top,.number-answer-form'))root.before(host)
    else {
     const anchor=one(root,':scope > .expr')||one(root,':scope > .verb-ask,:scope > .wcheck-stem,:scope > .wm-story,:scope > .story,:scope > .txt,:scope > .prompt,:scope > p:not(.sq-eyebrow)')
     if(anchor)anchor.after(host);else root.prepend(host)
    }
    wire(root,u,()=>{if(u.host.isConnected)paint(root,u.s,u.host,u,getContext())})
   }
   if(u.hidden)continue
   if(s.status==='win'&&u.s.typed)u.accepted=u.s.typed
   if(s.status!==u.s.status){if(s.status==='play')u.accepted='';u.open=false;u.selected=-1;u.build=0;u.draft=undefined}
   if(!u.busy&&s.typed!==u.s.typed)u.draft=undefined
   u.s=s
   u.host.toggleAttribute('calm',api.calm)
   paint(root,s,u.host,u,api)
  }
  app.toggleAttribute('data-eq-scenes',candidates.length>0)
 }
 let frame=0
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)}
 new MutationObserver(schedule).observe(app,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['class','disabled','aria-pressed']})
 app.addEventListener('input',schedule,true)
 app.addEventListener('click',schedule,true)
 schedule()
}
