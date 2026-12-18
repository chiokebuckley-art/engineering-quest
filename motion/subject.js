import names from './names.js'
export const subject='Math',profileKey='engineering-quest.profiles'
async function decode(str){
 const bytes=Uint8Array.from(atob(str),c=>c.charCodeAt(0))
 const flow=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 return new Response(flow).json()
}
export const index=await decode(names)
const cache=new Map()
export async function detail(t){
 if(!cache.has(t.pack))cache.set(t.pack,import('./set'+t.pack+'.js').then(m=>decode(m.default)))
 return (await cache.get(t.pack))[t.pos]
}
const green='#6ee9c4',amber='#ffbf5b',blue='#6ebaff',muted='#31516e',white='#ebf6ff'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const line=(x,y,X,Y,c=muted,w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'
const rect=(x,y,w,h,c,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const label=(x,y,s,c=white,n=14)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+n+'" font-weight="700">'+s+'</text>'
const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const fmt=n=>+n.toFixed(3)
function choose(t){
 let id=t.id,m=t.m?.kind
 if(/^(meas\.(volume|cubic-unit)|geo.cube-rectangular-prism|sign.unit.cubic)$/.test(id))return 'volume'
 if(/^(meas\.(area|square-unit|perimeter)|sign.unit.square)$/.test(id))return 'area'
 if(/^(addsub\.(add|subtract|minus-sign|plus-sign|sum|addend|difference|minuend|subtrahend)|sign\.(plus|minus)|arithmetic\.(add|sub)\.0)$/.test(id))return /subtract|minus|difference|minuend|subtrahend|\.sub\./.test(id)?'subtract':'add'
 if(/^(multdiv\.(multiply|factor|product|times-multiplication-sign|array|equal-groups|area-model|divi.*|quotient|remainder)|sign\.(divide|times|dot.times)|arithmetic\.(mult|div)\.0)$/.test(id))return /divi|quotient|remainder|\.div\./.test(id)?'divide':'array'
 if(/^(frac\.(fraction|numerator|denominator|fraction-bar|equal-parts|whole|equivalent-fractions|improper-fraction|mixed-number|fraction-strip)|sign.fraction.bar)$/.test(id)||m==='fracbar')return 'fraction'
 if(/^(numth.exponent|arithmetic.exp.0)$/.test(id)||m==='power')return 'power'
 if(/^(func\.(slope|rate-of-change)|algebra1.slope.0)$/.test(id))return 'slope'
 if(m==='secant'||/^(sign.prime.derivative|sign.d.dx)$/.test(id))return 'derivative'
 if(m==='riemann'||id==='sign.integral')return 'integral'
 if(m==='counters')return 'count'
 if(m==='balance')return 'equation'
 if(m==='angle'||m==='unitcircle'||/^sign\.(trig|theta|angle.sign|degree)$/.test(id))return 'angle'
 if(id==='sign.rho')return 'density'
 if(t.svg||t.lines||m==='table')return ''
 let field=id.split('.')[0]
 if(field==='geo'){
  if(/circle|radius|circumference|\.pi/.test(id))return 'circle'
  if(/angle|degree/.test(id))return 'angle'
  if(/-lines|segment|ray|endpoint/.test(id))return 'line'
  if(/translation|reflection|image|transformation/.test(id))return 'transform'
  if(/polygon|quadrilateral|pentagon/.test(id))return 'polygon'
 }
 if(field==='count')return /line|count-on/.test(id)?'number':'count'
 if(field==='multdiv')return 'array'
 if(field==='int'||m==='numberline')return 'number'
 if(field==='addsub')return 'add'
 if(field==='ratio'||m==='ratiotable')return 'ratio'
 if(field==='prob'&&!/compound|independent|tree/.test(id))return 'chance'
 if(field==='data'&&!/frequency|graph|plot|scale/.test(id))return 'stats'
 if(field==='expr'||field==='func')return field==='expr'?'equation':'function'
 if(field==='numth'&&!/tree|sieve/.test(id))return 'factor'
 if(field==='place'&&!/decimal|thousandth|hundredth|tenth|round/.test(id))return 'place'
 if(field==='dec'&&!/multiply|line-up/.test(id)||m==='percent')return 'percent'
 if(field==='meas'&&/time|second|clock/.test(id))return 'clock'
 if(field==='meas'&&/length|meter|ruler/.test(id))return 'measure'
 return ''
}
const settings={
 add:[['First',1,8,4],['Add',1,8,3]],subtract:[['Start',5,12,9],['Remove',1,5,4]],
 count:[['Objects',1,20,7]],array:[['Rows',1,6,3],['In each row',1,10,4]],divide:[['Total',1,30,14],['Groups',2,6,4]],
 area:[['Length',1,10,4],['Width',1,6,3]],volume:[['Length',1,6,4],['Width',1,5,3],['Height',1,4,2]],
 fraction:[['Numerator',1,9,3],['Denominator',2,9,4]],slope:[['Rise',-5,5,3],['Run',1,10,6]],
 derivative:[['Point x',-2,2,1,.1],['Gap h',.01,1,.7,.01]],integral:[['Rectangles',1,40,4],['Sample 0 left · 1 middle · 2 right',0,2,1]],
 angle:[['Degrees',0,360,60]],circle:[['Radius',1,8,5]],polygon:[['Sides',3,12,5]],
 line:[['Direction °',0,180,45]],transform:[['Move right',1,6,4]],
 number:[['Start',-5,5,-2],['Jump',-5,5,4]],ratio:[['Blue',1,6,2],['Gold',1,6,3],['Copies',1,4,2]],
 equation:[['Input x',0,7,2]],function:[['Input x',-4,4,2]],chance:[['Winning sectors',0,8,3]],
 place:[['Hundreds',0,9,2],['Tens',0,9,4],['Ones',0,9,3]],power:[['Base',2,4,2],['Exponent',1,4,3]],
 stats:[['Last reading',4,12,9]],percent:[['Hundredths',0,100,65]],measure:[['Centimeters',1,10,6]],
 factor:[['Number',1,30,12]],clock:[['Minutes',0,720,135]],density:[['Mass (g)',1,15,6],['Volume (cm³)',1,10,3]]
}
function model(t,kind,stage,tools,touch,esc){
 const spec=settings[kind].map(a=>a.slice())
 if(kind==='chance')spec[0][3]=({impossible:0,unlikely:2,'equally-likely':4,likely:6,certain:8})[t.id.split('.')[1]]??3
 if(kind==='divide'&&!/remainder/.test(t.id))spec[0][3]=12
 if(kind==='angle')spec[0][3]=/right/.test(t.id)?90:/obtuse/.test(t.id)?120:/straight/.test(t.id)?180:60
 if(kind==='fraction'&&/mixed|improper/.test(t.id))spec[0][3]=7
 if(kind==='line')spec[0][3]=/perpendicular/.test(t.id)?90:/parallel/.test(t.id)?0:45
 if(kind==='polygon'&&/quad/.test(t.id))spec[0][3]=4
 if(kind==='factor'&&/prime-number/.test(t.id))spec[0][3]=7
 if(kind==='equation'&&t.m?.a)spec[0]=['Input x',-10,10,2,.5]
 const v=spec.map(a=>a[3])
 tools.innerHTML=spec.map(([name,min,max,value,step=1])=>'<label class="axis">'+name+'<input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><b>'+value+'</b></label>').join('')
 const inputs=[...tools.querySelectorAll('input')]
 inputs.forEach((el,i)=>el.oninput=()=>{v[i]=+el.value;el.nextElementSibling.textContent=el.value;touch()})
 return {paint(p){
 let [a,b,c]=v,s='',out='',u=Math.min(1,p*1.2),r=Math.PI/180
 const panel=(x,y,w,h,color)=>rect(x,y,w,h,color)
 if(['add','subtract','count'].includes(kind)){
  let sub=kind==='subtract',n=kind==='add'?a+b:a,h=Math.ceil(n/8)
  for(let i=0;i<n;i++){
   let x=38+i%8*40,y=80-(h-1)*21+42*Math.floor(i/8)
   let fraction=Math.max(0,Math.min(1,(u*n-i)*1.6))
   if(sub&&i>=a-b)y+=u*67
   if(kind==='add'&&i>=a)y+=55*(1-u)
   s+=dot(x,y,14,kind==='count'&&!fraction?muted:sub?i>=a-b?amber:green:i>=a?amber:green)
   if(kind!=='count'||fraction)s+=label(x,y+4,i+1,'#0c2639',12)
  }
  out=kind==='count'?Math.ceil(n*u)+' of '+n:sub?a+' − '+b+' = '+(a-b):a+' + '+b+' = '+(a+b)
 }else if(['array','area','divide','factor'].includes(kind)){
  let div=kind==='divide',f=kind==='factor',area=kind==='area',rows=area?b:div?b:a,cols=area?a:div?Math.floor(a/b):b
  if(f){let factors=Array.from({length:a},(_,i)=>i+1).filter(i=>a%i===0);rows=factors[Math.floor(p*(factors.length-1))];cols=a/rows;out=rows+' × '+cols+' = '+a+' · factors '+factors.join(', ')}
  let scale=Math.min(310/Math.max(1,cols),128/rows,38)
  if(div) s+=loop(rows,i=>line(16,16+(i+1)*scale,342,16+(i+1)*scale))
  s+=loop(rows*cols,i=>{let X=div?Math.floor(i/rows):i%cols,Y=div?i%rows:Math.floor(i/cols);return rect(180-cols*scale/2+X*scale,16+Y*scale,scale-2,scale-2,i<Math.ceil(u*cols*rows)?Y%2?blue:green:muted,2)})
  if(div){s+=loop(a%b,i=>dot(170+i*18,162,6,amber));out=a+' ÷ '+b+' = '+cols+' each · '+a%b+' left'}
  else if(!f)out=area&&t.id.includes('perimeter')?'P = 2 × ('+a+' + '+b+') = '+2*(a+b):a+' × '+b+' = '+a*b+(area?' square units':'')
 }else if(kind==='volume'){
  let N=a*b*c
  for(let z=0;z<c;z++)for(let j=0;j<b;j++)for(let i=0;i<a;i++){
   if(z*a*b+j*a+i>=Math.max(1,Math.ceil(N*u)))continue
   let x=180+(i-j-(a-b)/2)*18,y=92+(i+j-(a+b-2)/2)*8-(z-(c-1)/2)*19
   s+='<g transform="translate('+x+' '+y+')"><path d="M-18 0L0 -8L18 0L0 8Z" fill="#98f9e2"/><path d="M-18 0L0 8V27L-18 19Z" fill="#1b9aaa"/><path d="M18 0L0 8V27L18 19Z" fill="#377bbb"/></g>'
  }
  out='V = '+a+' × '+b+' × '+c+' = '+N+' cubic units'
 }else if(kind==='fraction'||kind==='percent'){
  if(kind==='percent'){
   s=loop(100,i=>rect(108+i%10*14,11+Math.floor(i/10)*14,12,12,i<a*u?green:muted,1));out=a+'/100 = '+(a/100).toFixed(2)+' = '+a+'%'
  }else{
   let n=Math.ceil(a/b),h=Math.min(50,138/n)
   s=loop(n*b,i=>rect(20+(i%b)*320/b,85-n*h/2+Math.floor(i/b)*h,320/b-3,h-4,i<a*u?green:muted))
   out=a+'/'+b+' = '+fmt(a/b)+(Number.isInteger(a/b)?'':' (decimal rounded if needed)')+' · '+2*a+'/'+2*b+' is equivalent'
  }
 }else if(kind==='slope'||kind==='function'){
  const dy=kind==='slope'?a:2*a,dx=kind==='slope'?b:a
  let x=kind==='slope'?38:180,Y=86,X=x+dx*28,y=Y-dy*9
  if(kind==='slope'){X=x+dx*14;y=Y-dy*14}
  s=line(16,Y,345,Y)+line(x,6,x,164)+line(x,Y,X,Y,amber,4)+line(X,Y,X,y,blue,4)+line(x,Y,X,y,green,4)+dot(x+(X-x)*u,Y+(y-Y)*u,7,white)
  out=kind==='slope'?'Slope = '+a+' / '+b+' ≈ '+fmt(a/b):'f('+a+') = 2 × '+a+' = '+2*a
 }else if(kind==='derivative'){
  const X=x=>165+50*x,Y=y=>150-15*y,h=Math.max(.01,b*(1-u)+.01*u)
  s=line(16,150,340,150)+line(165,10,165,160)+loop(60,i=>{let x=i/10-3;return line(X(x),Y(x*x),X(x+.1),Y((x+.1)**2),blue)})
  let m=2*a+h
  s+=line(X(a-2),Y(a*a-2*m),X(a+2),Y(a*a+2*m),amber,3)+dot(X(a),Y(a*a),6,green)+dot(X(a+h),Y((a+h)**2),4,white)
  out='y = x² · gap '+fmt(h)+' · slope '+fmt(m)+' → '+2*a
 }else if(kind==='integral'){
  let sum=0
  s=loop(a,i=>{let height=8*(i+b/2)/a;sum+=height*4/a;return rect(36+i*288/a,144-height*15,288/a-1,height*15,i<u*a?blue:muted,0)})
  s+=line(36,144,324,24,amber,3)+line(36,144,324,144,white)+label(185,165,'Time (s) • 0 to 4')+label(94,22,'v = 2t m/s')
  out='Estimate '+fmt(sum)+' m · exact area ½ × 4 × 8 = 16 m'
 }else if(kind==='angle'||kind==='circle'||kind==='polygon'||kind==='clock'){
  let radius=kind==='circle'?a*9:66,angle=(kind==='angle'?a:360)*r*u
  let point=d=>[180+radius*Math.cos(d),86-radius*Math.sin(d)]
  if(kind==='polygon'){
   s=loop(a,i=>line(...point(i*2*Math.PI/a),...point((i+1)*2*Math.PI/a),i<a*u?green:muted,4));out=a+' sides · '+(a-2)*180+'° interior sum'
  }else{
   s='<circle cx="180" cy="86" r="'+radius+'" stroke="'+muted+'" stroke-width="3" fill="none"/>'
   if(kind==='clock'){
    let m=Math.round(a*u)
    s+=loop(12,i=>label(180+55*Math.sin(i*Math.PI/6),91-55*Math.cos(i*Math.PI/6),i||12))+line(180,86,180+36*Math.sin(m*r*.5),86-36*Math.cos(m*r*.5),amber,5)+line(180,86,180+50*Math.sin(m*r*6),86-50*Math.cos(m*r*6),green,3)
    out=(Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')
   }else{
    s+=line(180,86,...point(0),amber,3)+line(180,86,...point(angle),green,3)+dot(...point(angle),6,white)
    out=kind==='circle'?'r = '+a+' · diameter '+2*a+' · circumference ≈ '+fmt(2*Math.PI*a):fmt(a*u)+'° · sin ≈ '+fmt(Math.sin(angle))+' · cos ≈ '+fmt(Math.cos(angle))
   }
  }
 }else if(kind==='number'||kind==='measure'){
  let measure=kind==='measure',start=measure?0:a,delta=measure?a:b
  s=line(20,95,340,95,white)+loop(21,i=>line(20+i*16,88,20+i*16,102,blue)+(i%2?'':label(20+i*16,120,measure?i/2:i-10)))
  let x=measure?20:180+16*a,X=x+delta*(measure?32:16)*u
  s+=line(x,72,X,72,amber,4)+dot(X,72,6,green)
  out=measure?a+' cm = '+10*a+' mm':a+' + ('+b+') = '+(a+b)
 }else if(kind==='equation'){
  const m=t.m||{},A=m.a??2,B=m.b??1,C=m.c??0,D=m.d??7,L=A*a+B,R=C*a+D
  let offset=Math.tanh((L-R)/4)*u*38
  s=line(180,84,180,145,white,6)+line(42,85+offset,318,85-offset,amber,6)+dot(180,85,9,white)+label(92,70+offset,u<.4?'?':L,green,20)+label(264,70-offset,u<.6?'?':R,blue,20)
  out=A+'x + ('+B+') '+(L===R?'=':L>R?'>':'<')+' '+C+'x + ('+D+')'
 }else if(kind==='chance'){
  s=loop(8,i=>{let v=i*Math.PI/4,w=v+Math.PI/4;return '<path fill="'+(i<a?green:muted)+'" stroke="#0c2034" d="M180 85L'+(180+73*Math.cos(v))+' '+(85+73*Math.sin(v))+' A73 73 0 0 1 '+(180+73*Math.cos(w))+' '+(85+73*Math.sin(w))+'Z"/>'})
  s+=line(180,85,180+60*Math.cos(17*u),85+60*Math.sin(17*u),amber,5);out='P(green) = '+a+'/8 = '+a*12.5+'%'
 }else if(kind==='ratio'){
  s=loop(c,i=>loop(a+b,j=>dot(180-(a+b-1)*12+j*24,86-(c-1)*18+i*36,10,i>=u*c?muted:j<a?blue:amber)))
  out=a+' : '+b+' = '+a*c+' : '+b*c
 }else if(kind==='power'){
  let n=Math.max(1,Math.ceil(u*b)),N=a**n
  s=loop(N,i=>dot(46+i%16*18,14+Math.floor(i/16)*9,4,green));out=a+'^'+n+' = '+Array(n).fill(a).join(' × ')+' = '+N
 }else if(kind==='stats'){
  let vals=[1,2,2,4,a]
  s=vals.map((x,i)=>rect(48+i*55,139-10*x*u,39,x*u*10,i===4?amber:green)+label(68+i*55,158,x)).join('')
  out='Mean '+(9+a)/5+' · median 2 · mode '+(a===4?'2 and 4':'2')+' · range '+(a-1)
 }else if(kind==='place'){
  s=v.map((x,i)=>rect(23+105*i,15,99,140,muted)+label(72+105*i,50,['100s','10s','1s'][i])+label(72+105*i,100,i<=u*3?x:'?',green,38)+label(72+105*i,137,x*10**(2-i))).join('')
  out=100*a+' + '+10*b+' + '+c+' = '+(100*a+10*b+c)
 }else if(kind==='line'){
  let dy=64*Math.sin(a*r*u),dx=64*Math.cos(a*r*u)
  s=line(38,110,320,110,blue,4)+line(175-dx*u,75+dy*u,175+dx*u,75-dy*u,amber,4)
  out='Direction from horizontal • '+fmt(a*u)+'°'
 }else if(kind==='transform'){
  const x=/reflection/.test(t.id)?68+224*u:68+34*a*u
  s=line(180,12,180,153)+loop(2,i=>{let q=i?x:68;return '<path d="M'+q+' 48v70h'+(i&&/reflection/.test(t.id)?-46:46)+'Z" fill="'+(i?green:blue)+'"/>'})
  out=/reflection/.test(t.id)?'Flip across the center line':'Translation • '+a+' units right'
 }else if(kind==='density'){
  s=rect(180-14*b,30,28*b,105,muted)+loop(a,i=>dot(180-14*b+28*b*((i%5)+.5)/5,55+Math.floor(i/5)*27,Math.min(7,2.5*b),i<a*u?amber:blue))
  out=a+' g ÷ '+b+' cm³ ≈ '+fmt(a/b)+' g/cm³'
 }
 stage.innerHTML='<svg viewBox="0 0 360 180" role="img" aria-label="'+esc(out)+'">'+s+'</svg><output>'+esc(out)+'</output>'
 }}
}
function guided(t,stage,tools,touch,esc){
 let fragment=0,manual=false,total=1,parts,paint
 const bind=(n,name)=>{
  total=Math.max(1,n)
  tools.innerHTML='<label class="axis">'+name+'<input type="range" min="0" max="'+total+'" value="0"><b>0</b></label><button style="width:100%" class="reveal">Show the full example</button>'
  tools.querySelector('input').oninput=e=>{manual=true;fragment=+e.target.value;touch()}
  tools.querySelector('.reveal').onclick=()=>{manual=true;fragment=total;touch()}
 }
 if(t.svg){
  stage.innerHTML=t.svg+'<output></output>'
  let svg=stage.querySelector('svg')
  let traces=[...svg.querySelectorAll('path,polyline')].filter(e=>!e.closest('defs,marker,clipPath')&&(e.getAttribute('d')||e.getAttribute('points')||'').length>95)
  parts=[...svg.querySelectorAll('path,rect,circle,line,ellipse,polygon,polyline,text,image')].filter(e=>!e.closest('defs,marker,clipPath'))
  if(t.range&&traces.length){
   let tracer=document.createElementNS(svg.namespaceURI,'circle')
   tracer.setAttribute('fill',amber);tracer.setAttribute('r',4);svg.append(tracer)
   let curve=0
   bind(100,'Trace curve')
   if(traces.length>1){
    let btn=document.createElement('button');btn.textContent='Next curve';tools.append(btn)
    btn.onclick=()=>{curve=(curve+1)%traces.length;touch()}
   }
   paint=u=>{
    const node=traces[curve],len=node.getTotalLength(),pt=node.getPointAtLength(len*u)
    tracer.setAttribute('cx',pt.x);tracer.setAttribute('cy',pt.y)
    traces.forEach((a,i)=>a.style.opacity=i===curve?1:.45)
    let [x,X,y,Y]=t.range,w=svg.viewBox.baseVal.width,h=svg.viewBox.baseVal.height
    stage.querySelector('output').textContent='Trace '+(curve+1)+' · x ≈ '+fmt(x+(pt.x-22)*(X-x)/(w-44))+' · y ≈ '+fmt(Y-(pt.y-22)*(Y-y)/(h-44))
   }
  }else{
   bind(Math.max(2,Math.min(parts.length,35)),'Build diagram')
   paint=u=>{
    parts.forEach((e,i)=>{e.style.opacity=String(.13+.87*Math.min(1,Math.max(0,u*parts.length-i)))})
    stage.querySelector('output').textContent=u===1?'Complete diagram':Math.round(u*100)+'% assembled'
   }
  }
 }else if(t.m?.kind==='table'){
  let m=t.m
  stage.innerHTML='<table><tr>'+(m.rowLabels?'<th></th>':'')+(m.cols||[]).map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr>'+m.rows.map((row,i)=>'<tr>'+(m.rowLabels?'<th>'+esc(m.rowLabels[i])+'</th>':'')+row.map(c=>'<td>'+esc(c??'?')+'</td>').join('')+'</tr>').join('')+'</table><p>'+esc(m.label||'Read each row in order.')+'</p>'
  parts=[...stage.querySelectorAll('td')];bind(parts.length,'Inspect cells')
  paint=u=>parts.forEach((e,i)=>{e.style.opacity=i<=u*parts.length?1:.24;e.style.background=i===Math.min(parts.length-1,Math.floor(u*parts.length))?'#156457':''})
 }else{
  let lines=(t.lines?.length?t.lines:t.steps).filter(Boolean)
  if(t.group==='Notation')lines=[t.name,t.desc,t.use]
  if(lines.length<2)lines=[t.name,...lines]
  const units=lines.map(s=>String(s).split(/(\s+|[+−=×÷→])/).filter(v=>v.trim()))
  stage.innerHTML='<div class="worked">'+units.map((parts,i)=>'<div class="sceneLine"><small>'+(i+1)+'</small> '+parts.map(p=>'<span>'+esc(p)+'</span>').join(' ')+'</div>').join('')+'</div>'
  parts=[...stage.querySelectorAll('.sceneLine')];bind(parts.length*6,'Work through the example')
  let tokens=parts.map(el=>[...el.querySelectorAll('span')])
  paint=u=>parts.forEach((el,i)=>{
   let f=Math.min(1,Math.max(0,u*parts.length-i)),on=i===Math.min(parts.length-1,Math.floor(u*parts.length))
   el.style.opacity=on?1:f?'.84':'.26'
   el.style.borderLeft='3px solid '+(on?amber:muted)
   el.hidden=i>Math.floor(u*parts.length)+1
   tokens[i].forEach((token,j)=>{
    const move=Math.min(1,Math.max(0,f*tokens[i].length-j))
    token.style.display='inline-block';token.style.opacity=.18+.82*move
    token.style.transform='translateY('+(1-move)*7+'px)'
    token.style.color=/[=+−×÷→]/.test(token.textContent)?amber:/[0-9]/.test(token.textContent)?green:white
    if(j===Math.floor(f*tokens[i].length)&&on)token.style.background='#305475'
    else token.style.background='none'
   })
  })
 }
 let previous=-1
 return {paint(p){if(previous>=0&&p!==previous)manual=false;previous=p
  let f=manual?fragment:Math.min(1,p*1.1)*total
  tools.querySelector('input').value=f;tools.querySelector('b').textContent=Math.round(f)
  paint(f/total)
 },reset(){manual=false}}
}
export function scene(t,stage,tools,touch,esc){
 const kind=choose(t)
 if(!kind)return guided(t,stage,tools,touch,esc)
 let active=model(t,kind,stage,tools,touch,esc)
 if(t.svg||t.lines||t.steps.length){
  let btn=document.createElement('button')
  btn.textContent='See the lesson example';tools.append(btn)
  btn.onclick=()=>{active=guided(t,stage,tools,touch,esc);touch()
   const back=document.createElement('button');back.textContent='Return to the model';tools.append(back)
   back.onclick=()=>{active=model(t,kind,stage,tools,touch,esc);tools.append(btn);touch()}
  }
 }
 return {paint:p=>active.paint(p),reset:()=>active.reset?.()}
}
