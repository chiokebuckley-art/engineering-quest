const range=n=>Array.from({length:n},(_,i)=>i)
export function scene(m,i,k,target,shown,won,coat){
 const rover=i<2, space=i>6, night=space||i===5
 const h=m.values[k]*1.9, scale=rover?180:430/m.calc(m.values[4])
 const goal=182+scale*target, x=shown?182+scale*m.calc(m.values[k]):60
 const water=i===2||i===3
 const clouds=range(4).map(j=>`<path fill="#fff" opacity=".65" transform="translate(${j*202-40} ${26+j%2*31})" d="M0 18Q0 6 16 8Q28 -14 45 6Q64 4 65 18Z"/>`).join('')
 const marks=range(6).map(j=>{let a=rover?j/2:j*m.calc(m.values[4])/5;return `<path d="M${182+a*scale} 218v10" stroke="#9cc7ce" stroke-width="2"/><text x="${182+a*scale}" y="249">${+a.toFixed(1)}</text>`}).join('')
 return `<svg viewBox="0 0 700 266" role="img" aria-label="${m.site}. Gold target at ${target} ${m.u}" class="ex-art">
 <defs><linearGradient id="ex-sky" x2="0" y2="1"><stop stop-color="${night?'#121734':'#54c4ed'}"/><stop offset="1" stop-color="${night?'#675fa7':'#f8f8c2'}"/></linearGradient>
 <linearGradient id="ex-sea" x2=".2" y2="1"><stop stop-color="#2aa7b8"/><stop offset="1" stop-color="#095376"/></linearGradient></defs>
 <rect width="700" height="266" fill="url(#ex-sky)"/>
 <circle cx="543" cy="56" r="33" fill="#fff1aa"/><circle cx="543" cy="56" r="45" fill="#ffedb5" opacity=".2"/>
 ${space?range(48).map(j=>`<circle cx="${j*173%700}" cy="${j*37%160}" r="1.4" fill="white"/>`).join(''):clouds}
 <path fill="#518c9e" d="M0 90L78 45 140 95 247 64 390 141 505 120 626 49 700 95V170H0Z"/>
 <path fill="${space?'#9293ac':'#287777'}" d="M0 130L96 81 160 117 232 100 370 146 580 116 652 81 700 92V160H0Z"/>
 <path fill="${space?'#626487':'url(#ex-sea)'}" d="M0 149H700V211H0Z"/>
 ${range(31).map(j=>`<path d="M${j*137%690} ${154+j*23%46}h${10+j%5*7}" stroke="#c3f9eb" opacity=".45" stroke-width="2"/>`).join('')}
 ${!space?`<g transform="translate(615 69)"><path d="M0 76L8 13H26L34 76Z" fill="#fffbdf"/><path fill="#ef6248" d="M4 43H30L32 59H2ZM-2 12L17 -4 36 12ZM6 20H28V30H6Z"/><path fill="#143556" d="M11 12H23V21H11Z"/></g>`:''}
 ${rover?`<g class="${won?'ex-sail':'ex-ship'}"><path fill="#163b52" d="M340 137H532L511 160H365Z"/><path fill="#f37348" d="M354 150H521L511 160H365Z"/><path fill="#fff9e9" d="M367 107H407V137H367Z"/><path stroke="#185574" stroke-width="6" stroke-dasharray="6 4" d="M371 115H405"/><path fill="#193d56" d="M375 107V91H385V107Z"/>${range(won?6:4).map(j=>`<rect x="${412+j%3*33}" y="${118-20*Math.floor(j/3)}" width="31" height="18" rx="2" fill="${['#efa92f','#f47543','#32baa2'][j%3]}"/>`).join('')}</g>
 <path stroke="#15374e" stroke-width="8" fill="none" d="M81 185V36L203 36 80 79M80 36L133 78V186"/><path stroke="#ffb729" stroke-width="11" d="M51 37H219M81 36V182"/><path stroke="#13394c" stroke-width="2" d="M200 42V101"/><rect x="187" y="100" width="26" height="19" rx="3" fill="#f47639"/>
 <path fill="#1d4057" stroke="#f5cd87" stroke-width="6" d="M-5 ${208-h}H60L182 208H-5Z"/>
 <path stroke="${i?'#344554':'#b8764e'}" stroke-width="10" d="M180 211H700"/>
 <rect x="${goal-19}" y="166" width="38" height="44" rx="5" fill="#ffd246" opacity=".54"/><path d="M${goal} 206v-49l30 10-30 10" stroke="#ffe069" fill="#ffba22" stroke-width="4"/>
 ${shown?`<path stroke="#fff" stroke-dasharray="6 5" stroke-width="4" d="M182 202H${x}"/>`:''}
 <g id="ex-rover" transform="translate(${x} ${shown?204:204-h})"><rect x="-20" y="-21" width="40" height="16" rx="5" fill="${coat}" stroke="#102f40" stroke-width="3"/><rect x="-6" y="-33" width="18" height="14" rx="4" fill="#fff" stroke="#102f40" stroke-width="3"/><rect x="3" y="-29" width="8" height="6" rx="2" fill="#12627d"/>${[-12,12].map(cx=>`<circle cx="${cx}" cy="-4" r="8" fill="#10283d"/><circle cx="${cx}" cy="-4" r="3" fill="#abcbd5"/>`).join('')}</g>`:
 `<g transform="translate(320 97)">${space?`<ellipse rx="${42+28*k}" ry="${18+10*k}" fill="none" stroke="#fff" stroke-dasharray="5 4"/><circle r="18" fill="#ffca44"/><g transform="translate(${42+28*k} 0)"><path d="M-33 -8H33V8H-33Z" fill="#2568c2" stroke="white"/><rect x="-9" y="-12" width="18" height="24" fill="#ffc73c"/></g>`:i===6?`<path d="M0 0l-26 65h52Z" fill="#1d485b"/><rect x="-166" width="332" height="10" fill="#fdb637"/><rect x="${-30*(k+1)-12}" y="-25" width="24" height="25" fill="#df6040"/>`:`<rect x="-100" y="-52" width="200" height="114" rx="11" fill="#14374b" stroke="#ffecd2" stroke-width="5"/><rect id="ex-fill" x="-90" y="-39" width="${shown?180*m.calc(m.values[k])/m.calc(m.values[4]):0}" height="88" rx="6" fill="${water?'#3dbedc':'#ffac42'}"/><text y="14" style="font-size:28px;stroke:#183944;stroke-width:4;paint-order:stroke">${shown?m.calc(m.values[k])+' '+m.u:m.site}</text>`}</g>
 <path d="M182 203H612" stroke="#153649" stroke-width="14"/><path id="ex-bar" d="M182 203H${shown?x:182}" stroke="#53edc0" stroke-width="10"/><path d="M${goal} 184v29" stroke="#ffcf39" stroke-width="7"/>`}
 <rect y="216" width="700" height="50" fill="#103146"/><text x="80" y="248">${m.u}</text>${marks}</svg>`
}
export function launch(m,i,k,fast){
 const node=document.getElementById('ex-rover'),bar=document.getElementById('ex-bar')
 const start=performance.now(),v=m.values[k]
 return new Promise(done=>{function frame(t){
 const p=Math.max(0,Math.min(1,(t-start)/(fast?1:1600))), q=Math.max(0,(p-.35)/.65)
 if(node)node.setAttribute('transform',p<.35?`translate(${60+122*(p/.35)**2} ${204-v*1.9*(1-(p/.35)**2)})`:`translate(${182+180*m.calc(v)*(2*q-q*q)} 204)`)
 if(bar)bar.setAttribute('d','M182 203H'+(182+430*p*m.calc(v)/m.calc(m.values[4])))
 if(p<1)requestAnimationFrame(frame);else done()
 }requestAnimationFrame(frame)})
}
