// Adventure district. Only the original task buttons change curriculum progress.
const $=(q,r=document)=>r.querySelector(q), all=(q,r=document)=>[...r.querySelectorAll(q)]
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';')
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const active=()=>read('engineering-quest.profiles')?.active
const game=id=>read('engineering-quest.save'+(id==='p1'?'':'.'+id))?.data
const key=id=>'eq.expedition.1.'+id
const now=()=>new Date(), date=()=>now().toDateString(), day=()=>now().getDay()
const events=['Discovery trail','Meteor watch','Underground lab','Robot rally','Orbital flight','Tower showdown','Builders’ festival']
const featured=[9,0,3,1,7,6,8]
const themes=['Orbit','Atelier','Wildlife']
const places=['Power grid','Robot shop','Sky city','Neural lab','Lost archive','Equation works','Algebra tower','Spaceport','Bridge bay','Chance park']
const tasks=['Restore power','Repair the bot','Build the skyline','Connect the circuit','Decode the vault','Assemble a formula','Face the sentinel','Launch a rocket','Build a bridge','Test the spinner']
const colors=['#ffca4a','#64edf0','#9eaaff','#5ef6ba','#ff98c7','#ffc177','#c596ff','#80dcff','#80ef99','#ffa895']
const abilities=['Grid boost','Repair drone','Sky crane','Circuit link','Decoder','Engineer vision','Portal','Star drive','Bridge shield','Forecast']
const assets=['Power station','Robot lab','Skyline','Neural hub','Archive','Factory','Tower','Spaceport','Bridge','Park']
let id,p,home,box,route=[],pick=0,live=null,previous,session=0,ctx,toastTimer,delay,tour=0
const state=()=>({theme:0,voice:0,hue:0,sound:false,calm:matchMedia('(prefers-reduced-motion: reduce)').matches,done:{},runs:{},correct:0,tries:0,bricks:0,unlocks:{},feedback:true})
function save(){if(id&&active()===id)try{localStorage.setItem(key(id),JSON.stringify(p))}catch{alert('Storage is full. This adventure could not be saved.')}}
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const btn=(cmd,title,cls='')=>'<button type="button" data-do="'+cmd+'" class="'+cls+'">'+title+'</button>'
const svg=(body,v='0 0 100 100')=>'<svg viewBox="'+v+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'
const ring=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
function bolt(mood=''){
 const c=['#ffbf38','#40e5ff','#fc91ce','#a5fb74'][p.hue]
 return '<span class="bot '+mood+'">'+svg(`<path d="M50 22V9" stroke="#dcf7ff" stroke-width="5"/>${ring(50,8,6,c)}<path fill="#47eeff" d="M39 83L50 100 61 83Z"/><rect x="30" y="58" width="40" height="30" rx="13" fill="${c}"/><rect x="4" y="32" width="92" height="24" rx="10" fill="${c}"/><rect x="12" y="17" width="76" height="50" rx="19" fill="#e9f8ff"/><rect x="18" y="24" width="64" height="37" rx="15" fill="#102046"/><path stroke="#58f7fb" stroke-width="8" stroke-linecap="round" d="M35 37v9m30-9v9"/><path d="M45 50q5 5 10 0" stroke="white" stroke-width="2" fill="none"/><path d="M50 68l-9 10h8l-1 8 11-12h-8l3-6" fill="#192347"/>${ring(21,75,9,'#dceaff')}${ring(79,75,9,'#dceaff')}${p.correct>=5?'<path fill="#ffe14e" d="M31 21L26 4 43 12 50 1 57 12 74 4 69 21Z"/>':''}` )+'</span>'
}
function landmark(k,n=0){
 const c=colors[k], lit=i=>i<n?c:'#445782'
 const building=(x,y,w,j)=>`<rect x="${x}" y="${y}" width="${w}" height="${81-y}" rx="3" fill="#293869" stroke="${c}" stroke-width="2"/>${repeat(Math.floor((77-y)/9),i=>`<path stroke="${lit(j)}" stroke-width="4" d="M${x+4} ${y+6+i*9}h${w-8}"/>`)}`
 let art=[
 building(5,51,18,0)+building(24,37,18,1)+building(43,27,17,2)+building(61,39,16,3)+building(78,56,17,4)+'<path fill="#ffdd53" d="M54 3L29 42H47L42 63 73 25H54L64 3Z"/>',
 '<path d="M50 32V13M12 48H88" stroke="#b0c7ed" stroke-width="7"/>'+ring(50,12,6,c)+'<rect x="16" y="26" width="68" height="49" rx="16" fill="#bddeff"/><rect x="21" y="32" width="58" height="32" rx="12" fill="#0b1430"/>'+ring(37,47,7,c)+ring(63,47,7,c),
 building(7,39,22,0)+building(31,18,26,1)+building(58,48,30,2)+'<path stroke="#fff" stroke-width="3" d="M44 18V3M72 47V18H94M62 23H91V35"/>',
 '<path d="M50 12L86 40 71 78 29 78 14 40Z M14 40H86L29 78 50 12 71 78 14 40" fill="none" stroke="#8db8ec" stroke-width="3"/>'+[[50,12],[86,40],[71,78],[29,78],[14,40]].map(([x,y],i)=>ring(x,y,10,i<n?c:'#7591cc')+ring(x,y,5,'#ecffff')).join(''),
 '<path d="M6 33L50 6 94 33ZM8 74H92V82H8Z" fill="#ffdda4"/>'+repeat(5,i=>`<rect x="${13+i*16}" y="36" width="10" height="36" fill="${i<n?c:'#cc9b99'}"/>`),
 building(9,41,45,0)+building(59,23,18,1)+'<g class="spin">'+ring(53,55,25,c)+ring(53,55,14,'#162751')+repeat(8,i=>`<rect x="48" y="24" width="10" height="12" fill="${c}" transform="rotate(${i*45} 53 55)"/>`)+'</g>',
 '<path fill="#8063c4" stroke="#dfbfff" stroke-width="3" d="M22 80L28 37 17 30V11H31V21H44V11H56V21H69V11H83V30L72 37 78 80Z"/><path fill="#151b42" d="M38 81V63Q50 43 62 63V81Z"/><path stroke="#ffe15c" stroke-width="6" d="M33 36l12 6m10 0 12-6"/>',
 '<path fill="#ff8267" d="M39 58L19 79 23 52 42 33H58L77 52 81 79 61 58Z"/><path fill="#edfaff" d="M35 67Q25 26 50 3Q75 26 65 67Z"/>'+ring(50,36,11,'#3c68a5')+ring(50,36,7,c)+'<path fill="#ffcf41" d="M39 69L50 91 61 69Z"/>',
 '<path stroke="#b7e4ff" fill="none" stroke-width="4" d="M4 64L22 20Q50 89 78 20L96 64M22 80V17M78 80V17"/>'+repeat(5,i=>`<rect x="${4+i*18}" y="62" width="17" height="9" fill="${lit(i)}"/>`),
 '<path d="M31 81L50 43 69 81Z" fill="#7399d7"/><g class="spin">'+ring(50,43,36,'#f19385')+repeat(8,i=>`<g transform="rotate(${i*45} 50 43)"><path fill="${i%2?'#fbc850':'#ee507f'}" d="M50 43L37 11Q50 6 63 11Z"/></g>`)+ring(50,43,9,'white')+'</g>'
 ][k]
 return svg('<ellipse cx="50" cy="84" rx="47" ry="14" fill="#090f2e"/><ellipse cx="50" cy="80" rx="46" ry="13" stroke="'+c+'" stroke-width="2" fill="#334778"/>'+art)
}
function sky(){
 const wild=p.theme===2, pink=p.theme===1
 return svg(`<rect width="360" height="150" fill="${wild?'#135366':pink?'#733867':'#202754'}"/>${repeat(37,i=>ring(i*71%360,i*i*19%104,i%3*.55+.5,'#ffffff99'))}${ring(290,41,26,wild?'#ffdb7b':pink?'#ffbca7':'#ada4ff')}<path d="M0 101L53 47 112 88 175 42 238 88 318 54 360 89V150H0Z" fill="#25335c"/><path d="M0 110L94 71 184 126 291 83 360 103V150H0Z" fill="#152347"/>${repeat(16,i=>wild?`<path fill="#28967b" d="M${i*24-12} 124l12 -${25+i*19%43} 12 ${25+i*19%43}Z"/>`:`<rect x="${i*24}" y="${118-i*13%47}" width="19" height="60" fill="${pink?'#aa6190':'#384779'}"/>${repeat(3,j=>ring(i*24+6+j*4,124-i*13%47,1.4,'#ffdf90'))}`)}<path fill="#0a1734" d="M0 130H360V150H0Z"/><g class="fly"><path d="M0 36l24 -7 -8 7 8 5Z" fill="#86faff"/>${ring(16,36,3,'white')}</g>`,'0 0 360 150')
}
function scene(k,n,won=false){
 return `<div class="world w${k} ${won?'win':''}" style="--ink:${colors[k]};--n:${n}">${sky()}<div class="site">${landmark(k,n)}</div>${bolt(won?'flip':'')}<div class="lineup">${repeat(5,i=>'<i class="'+(i<n?'on':'')+'"></i>')}</div></div>`
}
function sound(ok=true){
 if(!p.sound)return
 try{ctx??=new AudioContext();ctx.resume();(ok?[523,659,784]:[350,294]).forEach((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.08;o.frequency.value=hz;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.21)})}catch{}
}
function say(t){if(window.speechSynthesis){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.rate=[.92,.78,1.08][p.voice];speechSynthesis.speak(u)}}
function district(s){
 return [/remember|percent|fraction/i,/notebook|repair/i,/^goal/i,/focus/i,/word study|vocab/i,/words.*math|expression/i,/quest|fight|boss/i,/spaced|fact/i,/geometry|area|bridge/i,/chance|probab/i].findIndex(r=>r.test(s))
}
function init(){
 if(active()!==id){id=active();p=Object.assign(state(),read(key(id)));live=null;previous=null;dlg.close();box?.remove();box=null;route=[]}
 if(!id){strip.remove();return}
 const h=$('[data-howto="home-today"]')
 if(!h){home=null;track();return}
 strip.remove()
 const rows=all('.home-task-rows button',h)
 if(h===home&&box?.isConnected&&rows.length===route.length&&rows.every((b,i)=>b===route[i].b&&b.textContent===route[i].raw))return
 live=null;if(home!==h)h.classList.add('aq-fold');home=h;box?.remove()
 route=rows.map((b,i)=>{const label=$('.main',b)?.textContent||'Daily practice',k=district(label)
 return {b,label,k:k<0?i%10:k,raw:b.textContent,done:b.classList.contains('done'),end:$('.end',b)?.textContent}})
 pick=Math.max(0,route.findIndex(t=>!t.done))
 box=document.createElement('section');box.className='aq';box.onclick=action;h.before(box)
 render()
}
function render(){
 if(!box)return
 box.classList.toggle('quiet',p.calm)
 const t=route[pick],k=t?.k??featured[day()],done=route.filter(t=>t.done).length
 const remaining=route.filter(z=>!z.done)
 const progress=t?.end?.match(/(\d+)\/(\d+)/)
 const n=t?.done?5:progress&&+progress[2]?Math.floor(5*progress[1]/progress[2]):0
 box.innerHTML=`<div class="aqrow"><b>✦ ${events[day()]}</b>${btn('settings','BOLT ⚙')}</div>
 ${scene(k,n)}<div class="aqbrief"><small>${esc(game(id)?.character?.name)} · ${themes[p.theme]} / ${done} of ${route.length} tasks</small>
 <h2>${t?tasks[k]:'Explore the city'}</h2>
 <p>${t?esc(t.label.replace(/\d+ (facts |reviews? )?due/ig,'review').replace(/ · \d+ to review/ig,'')):'Choose a practice game below.'}</p>
 ${t?btn('go',(t.done?'Replay':t.end==='resume'?'Resume':'Start')+' daily task →','gold wide'):''}
 <div class="aqrow">${btn('lab'+k,'Practice · '+places[k]+' ↗')}${btn('hear','Listen')}</div></div>
 ${remaining.length?'<div class="rounds"><small>Next adventure · '+Math.min(3,remaining.length)+' tasks</small>'+remaining.slice(0,3).map(z=>btn('pick'+route.indexOf(z),places[z.k])).join('')+'</div>':'<p>Daily work complete! Explore your island.</p>'}
 <div class="aqrow"><strong>Mission map</strong>${btn('gallery','All 10 games')}</div>
 <div class="map">${route.map(({k,done,end,label},i)=>`<button aria-label="${esc(label)}" data-do="pick${i}" class="${i===pick?'chosen':''}" style="--ink:${colors[k]}">${landmark(k,done?5:1)}<span>${places[k]}<small>${done?'✓ Done':esc(end)}</small></span></button>`).join('')}</div>
 <div class="aqrow">${btn('island','Build My Island →')}${btn('plan','Full daily plan ↓')}</div>`
}
const strip=document.createElement('aside')
strip.onclick=action
let feedback='',idleTimer,misses=0,fast=0
function track(redraw=false){
 const main=$('.app-main')
 if(live===null||!main||!p?.feedback||$('.menu .inner .stack')){strip.remove();return}
 if(!redraw&&strip.isConnected)return
 const step=session?((session-1)%5)+1:0
 strip.className='aq companion'+(p.calm?' quiet':'')
 strip.innerHTML=btn('coach',bolt(misses?'oops':step?'flip':'')+'<span><small>'+places[live]+' · '+step+'/5</small><strong>'+esc(feedback||tasks[live])+'</strong><span class="charge">'+repeat(5,i=>'<i class="'+(i<step?'on':'')+'"></i>')+'</span></span>'+landmark(live,step),'pilot')+btn('hide','×')
 if(!strip.isConnected)main.before(strip)
}
function coach(){
 const tips=['Think of 100% as the whole. For 25%, split it into four equal parts.','Find the first step that changed the value incorrectly. Try the opposite operation to check it.','Draw a quick model. What is known? What are you looking for?','Solve one smaller example. Explain why it works.','Say the word, then use it in an example.','Name the unknown. Look for groups, totals and differences.','Keep both sides equal. Undo the last operation first.','Use a fact you remember, then add or remove one group.','Label lengths before counting square units.','Count equally likely outcomes, then the ones that match.']
 const label=route[pick]?.label||''
 if(/powers of 10/i.test(label))tips[live]='Count the zeros in 100 or 1,000. Each factor of 10 moves every digit one place left when you multiply.'
 else if(/chance|probab/i.test(label))tips[live]=tips[9]
 else if(/fraction/i.test(label))tips[live]='The bottom number tells you how many equal parts make a whole. The top counts how many you have.'
 else if(/multiplication|times table/i.test(label))tips[live]='Draw equal rows. Count the dots in one row, then count the rows.'
 else if(live===0&&!/percent/i.test(label))tips[live]='Use a small example first. Draw what the numbers stand for, then explain it out loud.'
 show('BOLT · '+places[live],scene(live,session?1+(session-1)%5:0)+'<h2>'+session+' correct this trip</h2><p>Every five correct answers light a district. Your lesson tracks its own goal.</p><p id="tip">'+tips[live]+'</p>'+btn('tip','Listen')+btn('close','Back to work','gold wide'))
}
const dlg=document.createElement('dialog');dlg.className='aq';document.body.append(dlg)
const toast=document.createElement('div');toast.className='aq reaction';toast.setAttribute('role','status');document.body.append(toast)
dlg.onclose=()=>{clearTimeout(delay);if(window.speechSynthesis)speechSynthesis.cancel()}
function show(title,body){
 dlg.classList.toggle('quiet',p.calm)
 dlg.innerHTML='<div class="aqrow"><strong>'+title+'</strong>'+btn('close','Close ×')+'</div>'+body
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function gallery(){
 show('Practice games',`<p>Five steps earn 3 My Island bricks once per game each day. Today’s event earns 2 extra. Practice leaves daily tasks and grades unchanged.</p>
 ${btn('lab'+featured[day()],events[day()]+' · '+places[featured[day()]]+' →','gold wide')}
 <div class="map">${places.map((v,k)=>`<button style="--ink:${colors[k]}" data-do="lab${k}">${landmark(k,p.unlocks[k]?5:0)}<span>${v}<small>${p.done[k]===date()?'✓ Replay':p.runs[k]?.date===date()?p.runs[k].n+'/5':p.unlocks[k]?'★ Restored':'Play'}</small></span></button>`).join('')}</div>
 <p>${p.bricks} bricks earned · ${Object.keys(p.unlocks).length} of 10 landmarks restored</p><p>Get four steps right on your first try in a run to unlock a power. Powers narrow choices or move the slider one step from the answer.</p>`)
}
function settings(){
 show('Meet BOLT',`<div class="aqrow">${bolt()}<p>Choose your world. Each player keeps their own settings. Earn a crown with five correct practice steps.</p></div>
 ${[['theme','World',themes[p.theme]],['hue','Robot',['Gold','Ice','Rose','Lime'][p.hue]],['voice','Speech',['Normal','Slow','Quick'][p.voice]],['sound','Adventure sounds',p.sound?'On':'Off'],['calm','Reduce motion',p.calm?'On':'Off'],['feedback','Daily task reactions',p.feedback?'On':'Off']].map(([a,b,c])=>btn(a,b+' · '+c,'wide')).join('')}${btn('sample','Hear BOLT')}${btn('gallery','My games →')}`)
}
let k=0,r,q,value,miss=0,help=false,passed=false,stamp
const vocab=[
 ['sum','add','The sum of 3 and 4 is 7.'],['difference','subtract','The difference between 9 and 5 is 4.'],['product','multiply','The product of 3 and 5 is 15.'],['quotient','divide','The quotient of 12 and 3 is 4.'],['double','multiply by 2','Double 6 is 12.'],['half','divide by 2','Half of 8 is 4.'],['perimeter','distance around','Trace the outside edge.'],['area','surface covered','Count the squares inside.'],['volume','space inside','Imagine filling a box with cubes.'],['equal','same value','Both sides balance.']]
function puzzle(i,seed,level){
 const a=2+(seed+i*3)%5+level*2,b=2+(seed+i)%4,x=a*b,d=themes[p.theme],noun=['stars','beads','berries'][p.theme],u=[2,4,5,10,4][i]
 const dots=(n,unit='')=>'<div class="tiles">'+repeat(n,j=>'<i>'+unit+'</i>')+'</div>'
 const choices=(prompt,answer,opts,hint,why,model='')=>({prompt,answer,opts,hint,why,model})
 const number=(prompt,answer,max,hint,why,model)=>({prompt,answer,max,hint,why,model})
 switch(k){
 case 0:{
 const total=i===0?200:(a+1)*u*5,parts=i===4?3:1,count=i===0?4:u,amount=total/count*parts
 return {...number(['Hospital','School','Homes','Station','Harbor'][i]+' needs '+100*parts/count+'% of '+total+' energy units. Set the transfer.',amount,total,'Split '+total+' into '+count+' equal groups. Send '+parts+' of them.',total+' ÷ '+count+' × '+parts+' = '+amount+' units.',''),count,parts,step:5}}
 case 1:{
 const plus=i%2===0,good=plus?a+b:x,bad=good+1+i
 return number('BOLT found a faulty display. Replace '+bad+' with the correct number.',good,bad+5,plus?'Count both trays together.':'Count '+b+' trays of '+a+'.',a+(plus?' + ':' × ')+b+' = '+good,'<h2>'+a+(plus?' + ':' × ')+b+' = <s>'+bad+'</s></h2>'+(plus?dots(a)+dots(b):repeat(b,()=>dots(a))))}
 case 2:return number('Each floor holds '+a+' homes. Build space for exactly '+x+' homes.',b,b+3,'Add one floor at a time. Each row adds '+a+' homes.',x+' ÷ '+a+' = '+b+' floors.','')
 case 3:{
 const m=i%2?2:1,jump=i%2?0:b,seq=[a];while(seq.length<4)seq.push(seq.at(-1)*m+jump)
 return choices('Connect the next number in the circuit.',seq[3],[seq[3],seq[3]+b,seq[3]-1,seq[3]+1],m===2?'Each number doubles.':'Find the change between neighbors.',seq[2]+(m===2?' × 2':' + '+b)+' = '+seq[3],'<h2>'+seq.slice(0,3).join(' → ')+' → ?</h2>')}
 case 4:{
 const j=(seed+i)%10,[term,word,example]=vocab[j]
 return choices('Unlock the symbol. What does “'+term+'” mean?',word,[word,...[1,3,6].map(z=>vocab[(j+z)%10][1])],example,term+' means '+word+'. '+example)}
 case 5:{
 const m=i%3,op=['+','−','×'][m],ans='x '+op+' '+a
 return choices(['You have x '+noun+'. Collect '+a+' more.','You have x '+noun+'. Give away '+a+'.','You have x bags of '+a+' '+noun+' each.'][m]+' Build the expression.',ans,['+','−','×','÷'].map(o=>'x '+o+' '+a),['More means add.','Giving away reduces your total.','Equal groups mean multiply.'][m],ans+' gives the new total.','<h2>x &nbsp; □ &nbsp; '+a+'</h2>')}
 case 6:{
 const m=i>1,extra=i===4?b:0,t=m?x+extra:a+b
 return number('Break the sentinel’s shield. Find x.',a,a+b+4,m?(extra?'Subtract '+extra+', then divide by '+b+'.':'Divide both sides by '+b+'.'):'Take '+b+' off both sides.','Check by replacing x with '+a+'. '+(m?b+' × '+a+(extra?' + '+extra:''):a+' + '+b)+' = '+t,'<h2>'+(m?b+'x'+(extra?' + '+extra:''):'x + '+b)+' = '+t+'</h2>')}
 case 7:{
 const m=i%2
 return number('Fly at '+a+' km per minute for '+b+' minutes. How many kilometers?',x,x+8,'Each minute adds '+a+' km. Count '+b+' equal jumps.',a+' × '+b+' = '+x+' km.',dots(b,a))}
 case 8:return number('The bridge deck must cover '+x+' square meters. It is '+a+' meters wide. Draw rows down the grid or set the length in meters.',b,b+3,'Each row covers '+a+' squares. Count rows until you cover '+x+'.',a+' × '+b+' = '+x+' square meters.','')
 case 9:{
 const red=1+(seed+i)%7
 return choices('Spin the wheel. What is the chance of landing on coral on the next fair spin?',red+'/8',[red+'/8',((red+1)%8)+'/8',((red+3)%8)+'/8','8/8'],'Count coral slices out of eight equal slices. A previous spin does not change the wheel.',red+' coral slices out of 8 give '+red+'/8.',btn('spin','<span class="wheel" style="--angle:'+red*45+'deg"></span>Spin','turn')+'<b id="result"></b>')}
 }
}
function launch(n){
 k=n
 r=p.runs[k]
 if(!r||r.date!==date()||r.n>=5)r=p.runs[k]={date:date(),seed:Math.floor(Math.random()*500),n:0,clean:0,level:p.powers?.[k]?1:0}
 save();start()
}
function start(){
 stamp=Date.now();miss=0;help=!!r.assisted;passed=false;value=null
 q=puzzle(r.n,r.seed,r.level)
 if(q.opts){const j=(r.seed+r.n*3)%4;q.opts=q.opts.slice(j).concat(q.opts.slice(0,j))}
 draw()
}
function meter(){
 const v=value??0
 if(k===0)return '<div class="tank" style="--fill:'+100*v/q.max+'%;--unit:'+100/q.count+'%"></div><small>'+v+' of '+q.max+' units · '+q.count+' equal sections</small>'
 if(k===2||k===8)return '<div class="blocks">'+repeat(q.max,i=>'<div class="'+(i<v?'built':'empty')+'">'+repeat(2+(r.seed+r.n*3)%5+r.level*2,()=>'<i></i>')+'</div>')+'</div>'+(k===2?'<small>'+v+' floors</small>':'')
 if(k===6)return '<div class="scale" style="transform:rotate('+Math.sign(q.answer-v)*9+'deg)">◉ ━━━━━ ▲ ━━━━━ ◉</div>'
 if(k===7)return '<div class="track"><i style="left:'+90*v/q.max+'%">➤</i></div>'
 return ''
}
function draw(){
 const power=p.powers?.[k]
 const opts=q.opts?(r.power?[q.answer,q.opts.find(x=>x!==q.answer)].sort():q.opts):null
 const controls=opts?'<div class="options">'+opts.map(x=>btn('opt',esc(x),value===x?'selected':'')).join('')+'</div>':
 `<div id="model">${meter()}</div><div class="aqrow">${btn('minus','−')}<strong id="val">${value??0}</strong>${btn('plus','＋')}</div><input aria-label="Set answer" type="range" min="0" max="${q.max}" step="${q.step||1}" value="${value??0}">`
 show(places[k]+' · '+(r.n+(passed?0:1))+'/5',scene(k,r.n,passed)+
 `<div class="brief"><strong>${tasks[k]}</strong><p>${esc(q.prompt)}</p>${q.model}
 ${passed?'':controls}<div role="status" id="hint">${passed?'<b>✓ '+['Power restored','Bot repaired','Homes built','Circuit online','Vault open','Machine running','Shield cracked','Thrusters ready','Deck secure','Forecast complete'][k]+'!</b> '+esc(q.why):help?esc(q.hint):''}</div>
 ${passed?btn('next',r.n===5?'Collect reward →':'Continue →','gold wide'):btn('check','Check answer','gold wide')}
 <div class="aqrow">${btn('listen','Listen')}${passed?'':btn('hint','Show me')}${power&&!passed&&!r.power?btn('power',abilities[k]):''}</div></div>`)
 if(!passed&&k===8){
 const deck=$('#model',dlg)
 deck.setAttribute('aria-label','Drag down to draw rows or use the slider')
 deck.className='deck'
 deck.onpointerdown=e=>{deck.setPointerCapture(e.pointerId);paint(e)}
 deck.onpointermove=e=>{if(deck.hasPointerCapture(e.pointerId))paint(e)}
 function paint(e){const rect=deck.getBoundingClientRect();adjust(Math.ceil((e.clientY-rect.top)*q.max/rect.height))}
 }
 if(!passed&&k===5){
 const slot=$('.brief h2',dlg)
 slot.textContent=value||'x   □   '+(2+(r.seed+r.n*3)%5+r.level*2)
 slot.setAttribute('aria-label','Drop an expression here or tap a choice')
 all('.options button',dlg).forEach(el=>{el.draggable=true;el.ondragstart=e=>e.dataTransfer.setData('text/plain',el.textContent)})
 slot.ondragover=e=>e.preventDefault()
 slot.ondrop=e=>{e.preventDefault();all('.options button',dlg).find(x=>x.textContent===e.dataTransfer.getData('text/plain'))?.click()}
 }
 const input=$('input',dlg);if(input)input.oninput=()=>adjust(+input.value)
 clearTimeout(delay)
 if(!passed)delay=setTimeout(()=>{if(dlg.open&&$('#hint',dlg)&&!$('#hint',dlg).textContent)$('#hint',dlg).textContent='Want a clue? Tap Show me, or close to take a break. Your steps are saved.'},45000)
}
function adjust(v){
 value=Math.min(q.max,Math.max(0,v));$('#val',dlg).textContent=value;$('input',dlg).value=value;$('#model',dlg).innerHTML=meter()
}
function check(){
 if(passed)return
 const hint=$('#hint',dlg)
 if(value===null){hint.textContent='Choose an answer first.';return}
 p.tries++
 if(value!==q.answer){
 if(Date.now()-stamp<1200)r.quick=(r.quick||0)+1;stamp=Date.now()
 sound(false);miss++;r.assisted=true;help=true;save()
 hint.textContent=(r.quick>=2?'Pause and picture the groups. ':'')+(miss>1?'Let’s walk through it. '+q.why+' Set it yourself.':(q.opts?'Try another connection. ':value<q.answer?'Too low. ':'Too high. ')+q.hint)
 $('.bot',dlg).classList.remove('oops');void dlg.offsetHeight;$('.bot',dlg).classList.add('oops')
 return
 }
 passed=true;sound();p.correct++;r.n++
 if(!r.assisted)r.clean++
 r.assisted=false;r.power=false;r.quick=0
 if(r.n===5){
 r.earned=p.done[k]===date()?0:k===featured[day()]?5:3
 p.bricks+=r.earned;p.done[k]=date();p.unlocks[k]=true
 if(r.clean>=4)(p.powers??={})[k]=true
 }
 save();draw()
}
function finish(){
 show('District restored',scene(k,5,true)+'<h2>'+assets[k]+' online!</h2><p>'+r.clean+' of 5 solved independently. '+(r.earned?'You earned '+r.earned+' My Island bricks.':'Today’s bricks already collected.')+'</p><p>'+(p.powers?.[k]?abilities[k]+' ready. Tap it for an assist on your next run.':'Solve four without hints on the first try to unlock '+abilities[k]+'.')+'</p>'+btn('island','Build on My Island →','gold wide')+btn('gallery','Explore games')+btn('close','Back to daily tasks'))
}
function action(e){
 const b=e.target.closest('[data-do]');if(!b||active()!==id)return
 const a=b.dataset.do
 if(a.startsWith('pick')){pick=+a.slice(4);render();box.scrollIntoView({block:'start',behavior:p.calm?'instant':'smooth'});return}
 if(a.startsWith('lab'))return launch(+a.slice(3))
 if(['theme','hue','voice','sound','calm','feedback'].includes(a)){
 p[a]=typeof p[a]==='boolean'?!p[a]:(p[a]+1)%(a==='hue'?4:3);save();settings();render();sound();return}
 switch(a){
 case 'coach':coach();break
 case 'tip':say($('#tip',dlg).innerText);break
 case 'hide':live=null;strip.remove();break
 case 'settings':settings();break
 case 'gallery':gallery();break
 case 'sample':say('Hi, I’m Bolt. Pick a mission and let’s get building!');break
 case 'hear':say($('.aqbrief',box).innerText);break
 case 'go':sound();route[pick].b.click();break
 case 'plan':home.classList.remove('aq-fold');if(home.classList.contains('eqf-simple'))$('.eqf-plan',home)?.click();home.scrollIntoView();break
 case 'island':dlg.close();$('.island-entry')?.click();break
 case 'close':dlg.close();break
 case 'opt':value=q.opts.find(x=>String(x)===b.textContent);if(k===5)$('.brief h2',dlg).textContent=value;all('.options button',dlg).forEach(x=>x.classList.toggle('selected',x===b));break
 case 'plus':case 'minus':adjust((value??0)+(a==='plus'?1:-1)*(q.step||1));break
 case 'listen':say(q.prompt+' '+$('.brief',dlg).innerText.split('Check answer')[0].replace(q.prompt,''));break
 case 'hint':help=r.assisted=true;save();$('#hint',dlg).textContent=q.hint;break
 case 'power':r.power=r.assisted=help=true;if(!q.opts)value=Math.max(0,q.answer-(q.step||1));save();draw();break
 case 'check':check();break
 case 'next':r.n===5?finish():start();break
 case 'spin':{
 const j=Math.floor(Math.random()*8);$('.wheel',dlg).style.transform='rotate('+(++tour*720-j*45-22.5)+'deg)';$('#result',dlg).textContent=j<parseInt(q.answer)?'Coral':'Blue';sound();break}
 }
}
dlg.onclick=action
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!id)return
 const t=route.find(z=>z.b===b)||(b.matches('[data-howto="home-go"]')?route.find(z=>!z.done):null)
 if(t||b.textContent.includes('NEXT TASK')){
 if(!t&&route[pick])route[pick].done=true
 const next=t||route.find(z=>!z.done)
 live=next?.k??0;pick=next?route.indexOf(next):0;session=0;feedback='';misses=fast=0;previous=game(id)?.stats?.totalAnswered
 if(p.feedback)react(tasks[live],true);clearTimeout(idleTimer)
 }else if(b.closest('nav,.menu,.bottom-nav'))live=null
},true)
function react(msg,ok){
 toast.className='aq reaction visible'+(p.calm?' quiet':'')
 toast.innerHTML=bolt(ok?'flip':'oops')+'<div><small>'+places[live]+'</small><strong>'+esc(msg)+'</strong></div>'+landmark(live,session%5||(+!!session)*5)
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),1850)
}
function poll(){
 if(live===null||document.hidden||active()!==id)return
 const raw=localStorage.getItem('engineering-quest.save'+(id==='p1'?'':'.'+id));if(raw===poll.last)return;poll.last=raw
 const d=game(id),n=d?.stats?.totalAnswered
 if(n==null||n===previous)return
 const a=d.answers?.at(-1),last=previous;previous=n
 if(!a||last==null||last>=n)return
 if(a.correct){
 session++
 if(session%5===0){p.unlocks[live]=true;save()}
 }
 misses=a.correct?0:misses+1
 fast=!a.correct&&a.timeMs>0&&a.timeMs<1300?fast+1:0
 feedback=a.correct?(session%5===0?'District online!':['Building lit!','Circuit fixed!','Floor added!','Node linked!','Rune decoded!','Gear fitted!','Shield weakened!','Engine charged!','Span added!','Wheel powered!'][live]):fast>=2?'Slow down · tap BOLT':misses>=2?'Tap for a strategy':'Try a smaller step'
 track(true)
 clearTimeout(idleTimer)
 idleTimer=setTimeout(()=>{if(live!==null&&!home){feedback='Need a break?';track(true)}},90000)
 if(!p.feedback)return
 react(a.correct?(session%5===0?assets[live]+' online!':session+' correct · +1 island brick'): 'Try a hint or another way',a.correct)
 sound(a.correct)
}
new MutationObserver(()=>{if(!init.wait)init.wait=requestAnimationFrame(()=>{init.wait=0;init()})}).observe($('#root'),{childList:true,subtree:true})
init();setInterval(poll,650)

// Progressive enhancement. The daily plan remains playable if scenes cannot load.
import('./mission-engine.js?v=2').then(({attachMissions})=>attachMissions(()=>({
 player:id,enabled:!!(id&&p?.feedback),calm:p?.calm,theme:p?.theme,
 base:live,step:session?1+(session-1)%5:0,bolt,landmark
}))).catch(err=>console.warn('Mission scenes unavailable',err))
