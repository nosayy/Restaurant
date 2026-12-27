// Persistent game state and the single economy catalogue. Loaded first.
const $ = id => document.getElementById(id);
const COLORS = ['#e8534a','#3b8fd8','#43ad6c','#f0b438','#9b63d0','#ef79a8'];
const ICONS = {burger:'🍔',pizza:'🍕',coffee:'☕',croissant:'🥐',tart:'🥧',dough:'Cesto',crate:'📦',trash:'🗑️'};
const FOOD = ['burger','pizza','coffee','croissant','tart'];
const PRICES = [20,26,35];
const PRICE_CATEGORIES={main:'Hlavné jedlá',drink:'Nápoje',bakery:'Pečivo'};
const foodCategory=f=>f==='coffee'?'drink':['croissant','tart'].includes(f)?'bakery':'main';
const priceLevel=(s,k)=>[0,1,2].includes(s.prices?.[k])?s.prices[k]:s.price;
const priceFor=(s,f)=>PRICES[priceLevel(s,foodCategory(f))]+(RECIPE_BONUS[f]||0);
function orderQuote(s,f,guest,channel=null){
 const base=priceFor(s,f)+s.up.brand*2;
 return channel?base+CHANNELS[channel].bonus:base+(s.up.plants?5:0)+GUESTS[guestType(guest)].tip;
}
const RECIPE_BONUS={croissant:9,tart:15};
const foodUnlocked=(s,f)=>FOOD.includes(f)&&(!['croissant','tart'].includes(f)||!!s.up.bakery);
const UP = {
  tables:   ['Nový stôl', 'Pridá ďalší stôl do jedálne', 140, 3, 0],
  terrace:  ['Terasa s pergolou', 'Rozšíri mapu o vonkajšie sedenie', 450, 1, 8],
  storage:  ['Väčší sklad', 'Viac surovín z každej debničky', 180, 2, 0],
  appl:     ['Lepšie spotrebiče', 'Rýchlejšia príprava a menej porúch', 240, 2, 0],
  speed:    ['Rýchlejšia chôdza', 'Pohodlnejšie behanie po bistre', 140, 3, 0],
  waiter:   ['AI Čašník', 'Sám nosí jedlo z kuchyne k stolom', 550, 1, 14],
  cook:     ['AI Kuchár', 'Automaticky pripravuje zásoby jedál', 750, 1, 22],
  plants:   ['Kvetináče a zeleň', '+5 € prepitné pri každom stole', 120, 1, 0],
  lights:   ['Svetelné reťaze', 'Hostia večer dlhšie vydržia čakať', 170, 1, 0],
  sign:     ['Strešný nápis', 'Rýchlejší príchod zákazníkov', 210, 1, 0],
  fountain: ['Fontánka na dvore', 'Okamžite +10 reputácie', 280, 1, 0],
  annex: ['Nová jedáleň', 'Tri nové stoly v samostatnej prístavbe', 950, 1, 24],
  parking: ['Parkovisko', 'Zákazníci prichádzajú o 12 % rýchlejšie', 520, 1, 12],
  bakery: ['Pekáreň', 'Nová prístavba s prípravou cesta a dvomi pecami', 1350, 1, 32],
  baker: ['Pekár', 'Pripravuje cesto, pečie a nosí hotové pečivo na pult', 1800, 1, 45],
  cleaner: ['Upratovač', 'Čistí stoly po odchode zákazníkov', 1100, 1, 40],
  service: ['Preventívny servis', 'Znižuje opotrebenie spotrebičov', 380, 2, 10],
  recycling: ['Recyklácia', 'Získava 1 € za jednotku odovzdaného odpadu', 420, 1, 16],
  takeaway: ['Výdajňa so sebou', 'Samostatné objednávky mimo stolov', 850, 1, 18],
  delivery: ['Výdajňa donášok', 'Objednávky pre kuriérov s vyšším výnosom', 1600, 1, 35],
  drive: ['Drive-through', 'Samostatný prejazd s objednávkami z auta', 2600, 1, 50],
  brand: ['Rozvoj podniku', 'Trvalý bonus +2 € za objednávku; bez konca', 600, Infinity, 30]
};
const CRATE_PRICE=32;
const stockCapacity=s=>34+s.up.storage*20;
const crateSize=s=>10+s.up.storage*8;
// Each permanent build purchase lives beside what it changes. Ground
// markers are compact inlays, not a row of unrelated shop buttons.
const PAD_RADIUS=.72;
const PAD_SECONDS=1.15;
const PADS={
 tables:[-6.55,5.25],terrace:[6.5,3.55],storage:[-6.35,-11.2],
 appl:[-4.45,-4.55],speed:[-3,9.7],waiter:[2.6,2.9],cook:[1.65,-4.6],
 plants:[-4.5,8.95],lights:[6.5,6.85],sign:[6.7,9.9],fountain:[-12,5.2],
 brand:[0,11.9],annex:[-10,6],parking:[4.8,11.8],bakery:[6.5,-11.2],
 baker:[8.25,-10],cleaner:[-2.5,6.55],service:[6.5,-4.8],recycling:[1,-11],
 takeaway:[-16,7.25],delivery:[-13.6,6.8],drive:[17.4,12.1]
};
const padVisible=k=>S.up[k]<UP[k][3]&&!(k==='baker'&&!S.up.bakery)&&!(k==='lights'&&!S.up.terrace);
const BUILD_SECONDS={annex:18,parking:10,bakery:22,takeaway:14,delivery:18,drive:26};
const CHANNELS={
 takeaway:{label:'So sebou',station:'takeawayHandoff',bonus:4,wait:70,interval:18},
 delivery:{label:'Donáška',station:'deliveryHandoff',bonus:9,wait:85,interval:22},
 drive:{label:'Drive-through',station:'driveHandoff',bonus:12,wait:75,interval:20,arrival:5,departure:5}
};
const freshChannel=()=>({order:null,next:6,served:0,lost:0,arrival:0,departure:0});
const TABLE_LAYOUT=[
 [-4.8,1.2],[0,1.6],[4.8,1.2],[-4.8,5.1],[0,5.1],[4.8,5.1],
 [11.7,.2],[11.7,3.6],[11.7,7],
 [-14.8,-5.7],[-11.2,-5.7],[-13,-2.8]
];
const tableEnabled=(s,i)=>i>=0&&i<TABLE_LAYOUT.length&&(i<6?i<3+s.up.tables:i<9?!!s.up.terrace:!!s.up.annex);
const DEFAULT_CFG = {name:'Kuchár',color:0,sound:1,shadow:1};
let cfg = {...DEFAULT_CFG};
const GUESTS={local:{patience:60,tip:0},worker:{patience:45,tip:3},regular:{patience:80,tip:2},tourist:{patience:65,tip:5}};
const QUEUE_LIMIT=3;
const freshTable=()=>({s:0,f:'',k:0,w:0,pay:0,quote:0,patience:0,rating:0,dirty:false,guest:'local',origin:'street'});
const guestType=v=>Object.hasOwn(GUESTS,v)?v:'local';
const freshWorker=(x,z)=>({x,z,rot:0,moving:false,item:'',stage:'idle',target:null,timer:0});
const freshState=()=>({
 money:120,rep:0,stock:14,prepaid:0,debt:0,dough:0,revenue:0,spent:0,served:0,lost:0,reviewCount:0,reviewStars:0,queue:[],bin:0,wear:0,recycled:0,trashLoad:[0,0],br:0,price:1,prices:{main:null,drink:null,bakery:null},time:25,day:1,
 hold:['',''],up:Object.fromEntries(Object.keys(UP).map(k=>[k,0])),
 channels:Object.fromEntries(Object.keys(CHANNELS).map(k=>[k,freshChannel()])),staff:{baker:freshWorker(11,-11),cleaner:freshWorker(5.7,.1)},builds:{},t:Array.from({length:TABLE_LAYOUT.length},freshTable),ready:FOOD.map(()=>0),
 ai:{wx:2,wz:-3.4,wy:0,wi:'',wmv:0,cx:-4,cz:-5,cmv:0,reserved:false}
});
let S=freshState(),mode='menu',isClient=false,peer=null,conn=null,code='';
const num=(v,d,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
const integer=(v,d,min=0,max=Number.MAX_SAFE_INTEGER)=>Math.floor(num(v,d,min,max));
const validHold=v=>['',...FOOD,'dough','crate','trash'].includes(v)?v:'';
function normalizeState(raw){
 const s=freshState();if(!raw||typeof raw!=='object')return s;
 for(const k of ['money','rep','stock','bin','day','prepaid','debt','dough','revenue','spent','served','lost','recycled','reviewCount','reviewStars'])s[k]=integer(raw[k],s[k],k==='day'?1:0);
 s.wear=num(raw.wear,0,0,100);s.br=integer(raw.br,0,0,2);s.price=integer(raw.price,1,0,2);s.time=num(raw.time,25,0,239.999);
 for(const k of Object.keys(PRICE_CATEGORIES))if([0,1,2].includes(raw.prices?.[k]))s.prices[k]=raw.prices[k];
 s.reviewStars=Math.min(s.reviewStars,s.reviewCount*5);
 for(const k of Object.keys(UP))s.up[k]=integer(raw.up?.[k],0,0,UP[k][3]===Infinity?Math.floor(Number.MAX_SAFE_INTEGER/600):UP[k][3]);
 for(const [k,duration] of Object.entries(BUILD_SECONDS)){
  if(!s.up[k]&&Number.isFinite(raw.builds?.[k])&&raw.builds[k]>0)s.builds[k]=num(raw.builds[k],duration,.01,duration);
 }
 for(const [k,c] of Object.entries(CHANNELS)){
  const r=raw.channels?.[k];if(!r||!s.up[k])continue;
  const channel=s.channels[k];channel.next=num(r.next,6,0,c.interval);channel.served=integer(r.served,0);channel.lost=integer(r.lost,0);channel.arrival=num(r.arrival,0,0,c.arrival||0);channel.departure=num(r.departure,0,0,c.departure||0);
  const o=r.order;if(o&&foodUnlocked(s,o.f)&&Number.isFinite(o.wait)&&o.wait>0)channel.order={f:o.f,wait:num(o.wait,c.wait,0,c.wait),quote:integer(o.quote,PRICES[s.price]+c.bonus,1),guest:guestType(o.guest)};
 }
 s.hold=[validHold(raw.hold?.[0]),validHold(raw.hold?.[1])];
 s.trashLoad=s.hold.map((h,i)=>h==='trash'?integer(raw.trashLoad?.[i],1,1):0);
 s.ready=FOOD.map((_,i)=>integer(raw.ready?.[i],0));
 s.queue=Array.isArray(raw.queue)?raw.queue.filter(q=>q&&FOOD.includes(q.f)&&Number.isFinite(q.wait)&&q.wait>0).slice(0,QUEUE_LIMIT).map(q=>({f:q.f,guest:guestType(q.guest),wait:num(q.wait,30,0,60)})):[];
 s.t=s.t.map((_,i)=>{
  const t=raw.t?.[i];if(!t||!FOOD.includes(t.f))return freshTable();
  const enabled=tableEnabled(s,i);
  if(!enabled)return freshTable();
  return {s:integer(t.s,0,0,6),f:t.f,k:num(t.k,0,0,1),w:num(t.w,0,0,120),pay:integer(t.pay,0),quote:integer(t.quote,t.s>=1&&t.s<=3?orderQuote(s,t.f,t.guest):0),patience:num(t.patience,0,0,140),rating:integer(t.rating,0,0,5),dirty:!!t.dirty,guest:guestType(t.guest),origin:t.origin==='queue'?'queue':'street'};
 });
 const b=raw.staff?.baker?.item;if(b==='dough')s.dough++;else if(['croissant','tart'].includes(b))s.ready[FOOD.indexOf(b)]++;
 // Return an actually reserved waiter meal, but never synthesize old visual-only meals.
 if(raw.ai?.reserved===true&&FOOD.includes(raw.ai.wi))s.ready[FOOD.indexOf(raw.ai.wi)]++;
 return s;
}
function recoverGuest(s){
 const item=s.hold[1];if(FOOD.includes(item))s.ready[FOOD.indexOf(item)]++;
 if(item==='trash'){s.bin+=s.trashLoad[1]||1;s.trashLoad[1]=0;}if(item==='crate')s.prepaid++;if(item==='dough')s.dough++;s.hold[1]='';
}
function store(save){
 try{
  if(save){
   if(!isClient)localStorage.setItem('bistroV3',JSON.stringify({version:13,cfg,p:S}));
   else {const raw=JSON.parse(localStorage.getItem('bistroV3')||'{}');raw.cfg=cfg;localStorage.setItem('bistroV3',JSON.stringify(raw));}
   return true;
  }
  const raw=JSON.parse(localStorage.getItem('bistroV3')||'null');
  if(raw?.cfg){cfg={name:String(raw.cfg.name||'Kuchár').slice(0,12),color:integer(raw.cfg.color,0,0,COLORS.length-1),sound:raw.cfg.sound===0?0:1,shadow:raw.cfg.shadow===0?0:1};}
  if(raw?.p){S=normalizeState(raw.p);recoverGuest(S);}
  return true;
 }catch(e){console.warn('Uloženie sa nepodarilo',e);return false;}
}
const upPrice=k=>UP[k]?Math.min(Number.MAX_SAFE_INTEGER,UP[k][2]*(S.up[k]+1)):Infinity;
const upLocked=k=>!UP[k]||S.rep<UP[k][4]||(k==='lights'&&!S.up.terrace)||(k==='baker'&&!S.up.bakery);
const canBuy=k=>!!UP[k]&&!S.builds[k]&&S.up[k]<UP[k][3]&&!upLocked(k)&&S.money>=upPrice(k);
const padDistance=(k,p)=>PADS[k]?Math.hypot(p.x-PADS[k][0],p.z-PADS[k][1]):Infinity;
function buy(k,p){
 if(!p||padDistance(k,p)>PAD_RADIUS+.08||!canBuy(k))return false;
 const price=upPrice(k);S.money-=price;S.spent+=price;
 if(BUILD_SECONDS[k])S.builds[k]=BUILD_SECONDS[k];else S.up[k]++;
 if(k==='fountain')S.rep+=10;
 store(1);return true;
}
function advanceConstruction(dt){
 let changed=false;
 for(const k of Object.keys(BUILD_SECONDS)){
  if(!S.builds[k])continue;
  S.builds[k]=Math.max(0,S.builds[k]-dt);
  if(S.builds[k]===0){delete S.builds[k];S.up[k]=1;changed=true;}
 }
 if(changed)store(1);
}
store(0);
