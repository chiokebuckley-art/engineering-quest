// Isometric board. The same coordinates drive the drawings and accessible plot controls.
const colors=['#f77749','#2575a3','#c14344','#f6c23a','#35bbab','#5a619e','#ca6595','#50579f','#e88937','#5c86bf','#16a89c','#d94d45']
const poly=(points,fill,extra='')=>'<polygon points="'+points+'" fill="'+fill+'" '+extra+'/>'
const circle=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'
const group=(x,y,art,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+art+'</g>'
function block(w,h,c,l='#ffeac2',r='#cca374'){
 return poly(`0,0 ${-w},${-w*.5} ${-w},${-w*.5-h} 0,${-h}`,l)+
 poly(`0,0 ${w},${-w*.5} ${w},${-w*.5-h} 0,${-h}`,r)+
 poly(`0,${-h} ${w},${-w*.5-h} 0,${-h-w} ${-w},${-w*.5-h}`,c)
}
const tree=group(0,0,'<path d="M-2 0v-16h4V0" fill="#845331"/>'+poly('-13,-7 0,-38 13,-7 0,-2','#12664e')+poly('-13,-7 0,-38 0,-2','#23924f')+poly('-10,-17 0,-39 10,-17 0,-12','#3cb760')+poly('-10,-17 0,-39 0,-12','#9dd94c'))
const windows=poly('-16,-8 -16,-17 -8,-13 -8,-4','#244c69')+poly('7,-11 7,-18 16,-22 16,-15','#5bcee0')
function building(index,level,launch){
 const c=colors[index],h=18+(level-1)*8
 let art=block(22,h,c)+windows
 const roof=group(0,-h,poly('-26,-10 -13,-33 12,-20 0,3','#933c35')+poly('-13,-33 12,-20 26,-10 1,-23',c)+poly('0,3 12,-20 26,-10','#ffe6b3')+circle(13,-10,3,'#183e58'))
 if(index===0||index===2)art+=roof+(index===2?group(-12,0,block(8,7,'#f6423a')):'')
 if(index===1)art=group(-7,1,block(17,11,c)+group(0,-11,roof,.74))+
   [0,1,2].map(i=>group(4+i*7,9-i*4,block(6,3,'#81582d')+circle(-1,-7,4,'#fcc940')+circle(3,-9,3,'#9ec73a'))).join('')
 if(index===3)art=poly('-13,0 -5,-51 5,-51 13,0 0,5','#fdf3db')+poly('0,5 0,-51 5,-51 13,0','#b1b9c8')+
 '<g transform="translate(0 -46)"><g class="wind">'+[0,90,180,270].map(a=>poly('0,0 1,-27 8,-27 5,-9','#fff6cb','stroke="#9f643e" stroke-width="1.4" transform="rotate('+a+')"')).join('')+'</g>'+circle(0,0,5,'#ec6134')+'</g>'
 if(index===4)art+=group(6,-h-9,block(10,18,'#b4f6ef','#52b9ca','#237193'))+group(-12,-h-4,block(6,12,'#f4a63b'))
 if(index===5)art=group(0,-3,block(17,26,'#80d5f0','#b5edff','#4e9fc2'))+group(0,-28,block(20,6,'#379cd3','#35779c','#365886'))+circle(0,-45,12,'#84ddff')+circle(-4,-49,4,'white')
 if(index===6)art+=roof+group(-8,-h-21,block(8,14,'#ff9e53')+circle(-3,-10,4,'#fff'))
 if(index===7)art+=group(0,-h-8,block(15,17,'#cdddfd','#838fbc','#515787')+circle(-5,-11,3,'#86faff')+circle(6,-11,3,'#86faff')+circle(0,-35,5,'#ff7955'))
 if(index===8)art+=group(0,-h-8,block(14,12,'#ffbd53')+poly('-19,-17 0,-42 19,-17 0,-9','#ed773e')+circle(0,-40,5,'#ffec92'))
 if(index===9)art+=group(0,-h-13,circle(0,0,17,'#4c63ac')+circle(-5,-5,9,'#7085d8')+poly('1,-3 19,-26 25,-20 7,3','#cfecff')+circle(21,-24,5,'#273751')+group(0,13,block(21,5,'#6c8fd5','#e1efff','#aedeff')))
 if(index===10)art=group(0,0,block(24,9,c)+group(0,-15,block(18,15,'#38baac','#8ceee0','#438d9e')+group(0,-19,block(10,18,'#d0ffef','#efffff','#b6e1e7'))+circle(0,-47,6,'#ffcf43')))
 if(index===11)art=block(28,5,'#7089ae','#bfcfda','#8b99ac')+group(-15,-13,block(5,46,'#ef6545','#ea754d','#b4423c'))+
 '<g class="'+(launch?'liftoff':'')+'">'+(launch?poly('-6,-16 0,18 6,-16','#ffbe32'):'')+poly('-15,-9 -12,-26 0,-36 12,-26 15,-9 0,-18','#e44b46')+poly('-8,-14 -8,-46 0,-65 8,-46 8,-14','#fff')+poly('-8,-46 0,-65 8,-46','#ff5649')+circle(0,-37,6,'#2d456d')+circle(0,-37,4,'#6bd4ff')+'</g>'
 return group(0,9,art,.96+.05*level)
}
const boat=poly('-16,0 16,0 9,7 -10,7','#f9934a')+poly('-12,-2 0,-26 0,-2','#fff')+poly('3,-24 13,-3 3,-3','#ffdb70')
export function board(plots,focus,moving,launch,night,names){
 let tiles='',controls=''
 for(let sum=0;sum<=5;sum++)for(let i=0;i<12;i++){
  const a=i%4,b=Math.floor(i/4)
  if(a+b!==sum)continue
  const x=222+(a-b)*64,y=92+(a+b)*39,p=plots[i],selected=i===focus
  const fill=selected?'#ffdd6a':(a+b)%2?'#93d75e':'#a4e56d'
  let tile=poly('-61,0 0,-37 61,0 0,37',fill,'stroke="'+(selected?'#fff':'#d4ef8b')+'" stroke-width="'+(selected?4:1.5)+'"')
  if(p){
   tile+='<ellipse cy="2" rx="36" ry="15" fill="#357042" opacity=".34"/>'+building(p.type,p.level,launch)
   tile+=group(0,20,Array.from({length:p.level},(_,j)=>circle((j-(p.level-1)/2)*9,0,3.6,'#163d45')+circle((j-(p.level-1)/2)*9,0,2.4,'#ffed90')).join(''))
  }else tile+=circle(0,0,15,selected?'#1f5763':'#558b46')+'<path d="M-7 0H7M0 -7V7" stroke="white" stroke-width="3.5" stroke-linecap="round"/>'
  tiles+=group(x,y,tile)
  const label=(p?names[p.type]+' level '+p.level:'Empty plot')+', site '+(i+1)
  controls+='<button data-plot="'+i+'" aria-label="'+label+'" aria-pressed="'+selected+'" style="left:'+x/508*100+'%;top:'+y/370*100+'%"></button>'
 }
 const waves=Array.from({length:37},(_,i)=>group((i*137)%508,(i*43)%370,'<path d="M0 0q5 4 10 0t10 0" fill="none" stroke="#b8f8fb" stroke-width="2" opacity=".43"/>')).join('')
 return '<div class="iso '+(night?'night':'')+(moving?' moving':'')+'"><svg aria-hidden="true" viewBox="0 0 508 370">'+
 waves+group(416,75,'<g class="sail">'+boat+'</g>')+group(78,293,'<g class="sail">'+boat+'</g>',.8)+
 poly('9,170 222,39 499,209 286,345','#94f3e0','stroke="#93ede7" stroke-width="10" stroke-linejoin="round"')+
 poly('16,170 16,186 286,350 491,226 491,209','#966044')+poly('286,330 286,350 491,226 491,209','#684839')+
 poly('16,170 222,45 491,209 286,334','#f2d18a','stroke="#ffe3a1" stroke-width="5" stroke-linejoin="round"')+
 group(136,102,tree,.91)+group(157,88,tree,1.25)+group(326,106,tree)+tiles+group(65,205,tree)+group(87,217,tree,.78)+group(431,251,tree,1.23)+group(413,263,tree,.8)+
 (night?Array.from({length:14},(_,i)=>circle((i*107)%508,10+(i*57)%70,1.7,'#fffadc')).join(''):'')+
 '</svg>'+controls+'</div>'
}
