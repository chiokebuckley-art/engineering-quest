// Practice company economics. All dollar amounts in this module are fictional.
export const jobs=[
 ['Maya','Client director',320,550,'Adds two client points on completed days.'],
 ['Theo','Risk lead',280,400,'Adds three points for a plan rated 3/4 or better.'],
 ['Lena','Research lead',410,640,'Adds three points for finishing the briefing.']
];
export const properties=[
 ['Meridian Tower',15000,1250,200],
 ['Aurora Center',28000,2480,430],
 ['Summit Plaza',45000,4350,700]
];
export const funds=[['Harbor Angels',8000,12],['Atlas Ventures',20000,28]];
const num=(n,d=0)=>Number.isFinite(n)&&Math.abs(n)<1e12?n:d;
const flags=a=>jobs.map((_,i)=>a?.[i]===true);
const sum=a=>a.reduce((n,x)=>n+x,0);
const cents=n=>Math.round(n*100)/100;
export function books(s){
 const b=s.firm?.business??{};
 return {cash:num(b.cash,12500),team:flags(b.team),towers:flags(b.towers),fund:[0,1].includes(b.fund)?b.fund:-1,
 wins:num(b.wins),rounds:num(b.rounds),rescues:num(b.rescues),history:Array.isArray(b.history)?b.history.slice(-20):[],
 trades:num(b.trades),quality:b.quality===true};
}
export function project(s,b=books(s)){
 const n=s.day.n,full=!!s.loop.desk,lesson=!!s.loop.briefing,plan=b.quality;
 const branches=sum(jobs.map((_,i)=>Number(s.firm?.['branch'+i]===true)));
 const staff=sum(b.team.map(Number)),towers=sum(b.towers.map(Number));
 const salary=sum(jobs.map((j,i)=>b.team[i]?j[2]:0));
 const costs=350+branches*125+sum(properties.map((p,i)=>b.towers[i]?p[3]:0));
 const rent=sum(properties.map((p,i)=>b.towers[i]?p[2]:0));
 const fees=full?1450+branches*320+sum(jobs.map((j,i)=>b.team[i]?j[3]:0)):0;
 const rivals=[['Cobalt FX',5+(n*3)%6],['Pine Street',4+(n*7)%9],['Vertex Group',6+(n*5)%8]];
 const score=full?5+2*lesson+3*plan+2*b.team[0]+3*(b.team[1]&&plan)+3*(b.team[2]&&lesson)+branches:0;
 const rank=1+rivals.filter(r=>r[1]>=score).length;
 const prize=full?[1800,900,450,0][rank-1]:0;
 const gross=cents(fees+rent+prize+b.trades-salary-costs);
 const share=cents(Math.max(0,gross)*(funds[b.fund]?.[2]??0)/100);
 const net=cents(gross-share),cash=cents(b.cash+net);
 return {n,full,lesson,plan,branches,staff,towers,salary,costs,rent,fees,rivals,score,rank,prize,share,net,cash,trade:b.trades};
}
export function tradeResults(s,added){
 const b=books(s);
 for(const t of added)if(Number.isFinite(t.profit)){b.trades=cents(b.trades+t.profit);if(t.plan>=3)b.quality=true;}
 return {...s,firm:{...s.firm,business:b}};
}
export function settle(s){
 const b=books(s),r=project(s,b);b.cash=r.cash;b.trades=0;b.quality=false;
 if(r.full){b.rounds++;if(r.rank===1)b.wins++;}
 if(b.cash<0){b.cash=2500;b.team=flags();b.towers=flags();b.fund=-1;b.rescues++;r.rescue=true;}
 b.history=[...b.history.slice(-19),r];
 return {...s,firm:{...s.firm,business:b}};
}
export function change(s,task,i){
 const b=books(s);
 if(task==='hire'&&jobs[i]&&!b.team[i]&&b.cash>=jobs[i][2])b.team[i]=true;
 else if(task==='release'&&jobs[i]&&b.team[i])b.team[i]=false;
 else if(task==='buy'&&properties[i]&&s.firm?.['branch'+i]===true&&!b.towers[i]&&b.cash>=properties[i][1]){
 b.towers[i]=true;b.cash=cents(b.cash-properties[i][1]);
 }else if(task==='sell'&&b.towers[i]){b.towers[i]=false;b.cash=cents(b.cash+properties[i][1]*.75);}
 else if(task==='fund'&&funds[i]&&b.fund===-1){b.fund=i;b.cash=cents(b.cash+funds[i][1]);}
 else if(task==='repay'&&b.fund===i&&funds[i]&&b.cash>=funds[i][1]*1.25){b.fund=-1;b.cash=cents(b.cash-funds[i][1]*1.25);}
 else return s;
 return {...s,firm:{...s.firm,business:b}};
}
