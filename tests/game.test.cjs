const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const T=require(process.env.THREE_TEST_PATH||'three');
const root=path.join(__dirname,'..');
function boot(saved){
 const map=new Map(),storage=new Map();if(saved)storage.set('bistroV3',JSON.stringify(saved));
 const listener=()=>{};
 function elem(tag='div'){
  return {tagName:tag.toUpperCase(),style:{},hidden:true,innerHTML:'',textContent:'',value:'',firstChild:{style:{}},addEventListener:listener,setPointerCapture:listener,append:listener,prepend:listener,remove:listener,querySelector:()=>elem(),querySelectorAll:()=>[],getContext:()=>({fillRect:listener,clearRect:listener,strokeRect:listener,strokeText:listener,fillText:listener,beginPath:listener,arc:listener,fill:listener,stroke:listener})};
 }
 const doc={getElementById:id=>{if(!map.has(id))map.set(id,elem());return map.get(id);},createElement:elem,body:elem(),addEventListener:listener,hidden:false};
 class Renderer{constructor(){this.domElement=elem('canvas');this.shadowMap={};}setPixelRatio(){}setSize(){}render(){}}
 const context=vm.createContext({THREE:{...T,WebGLRenderer:Renderer},document:doc,window:{devicePixelRatio:1,innerWidth:1000,innerHeight:650,addEventListener:listener},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},performance:{now:()=>0},requestAnimationFrame:listener,setTimeout:()=>0,clearTimeout:listener,console});
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 for(const m of html.matchAll(/src="(src\/[^"]+\.js)"/g))vm.runInContext(fs.readFileSync(path.join(root,m[1]),'utf8'),context,{filename:m[1]});
 return {run:source=>vm.runInContext(source,context),storage,doc};
}
test('first boot renders entire scene and runs game loop without GPU',()=>{
 const {run}=boot();run('loop(16);start();loop(32);loop(48)');
 assert.equal(run('mode'),'play');assert.equal(run('tables.length'),12);assert.equal(run('padVisuals.length'),22);
 assert.ok(run('scene.children.length')>100);
});
test('migration preserves existing money and upgrades and fills missing fields',()=>{
 const {run}=boot({cfg:{name:'Dávid',color:1},p:{money:4321,rep:17,stock:7,price:2,up:{tables:2,terrace:1}}});
 assert.equal(run('S.money'),4321);assert.equal(run('S.up.tables'),2);assert.equal(run('S.up.brand'),0);assert.equal(run('S.day'),1);assert.equal(run('cfg.name'),'Dávid');
});
test('full world progress survives reload; guest food recovered',()=>{
 const g=boot();g.run("S.money=890;S.up.brand=3;S.day=12;S.bin=4;S.br=1;S.ready[1]=2;S.hold[0]='coffee';S.hold[1]='pizza';S.t[0]={s:4,f:'burger',k:1,w:0,pay:26,dirty:false};store(1)");
 const h=boot(JSON.parse(g.storage.get('bistroV3')));
 assert.equal(h.run('S.money'),890);assert.equal(h.run('S.up.brand'),3);assert.equal(h.run('S.day'),12);assert.equal(h.run('S.bin'),4);assert.equal(h.run('S.br'),1);assert.equal(h.run('S.t[0].s'),4);assert.equal(h.run('S.ready[1]'),3);assert.equal(h.run('S.hold[0]'),'coffee');assert.equal(h.run('S.hold[1]'),'');
});
test('bad save values cannot corrupt new fields or spawn inactive tables',()=>{
 const {run}=boot({p:{money:-20,up:{tables:999,terrace:0},price:99,t:Array.from({length:9},()=>({s:4,f:'coffee',pay:100}))}});
 assert.equal(run('S.money'),0);assert.equal(run('S.up.tables'),3);assert.equal(run('S.price'),2);assert.equal(run('S.t[8].s'),0);
});
test('all build plates are physically reachable at their centers before any upgrades',()=>{
 const {run}=boot();assert.equal(run('Object.entries(PADS).filter(([k])=>padVisible(k)).every(([k,[x,z]])=>!blocked(x,z))'),true);
});
test('remote or off-pad purchase is rejected, exact purchase deducts once',()=>{
 const {run}=boot();run('S.money=1000');
 assert.equal(run("buy('tables',{x:0,z:0})"),false);
 assert.equal(run("buy('tables',{x:PADS.tables[0],z:PADS.tables[1]})"),true);
 assert.equal(run('S.money'),860);assert.equal(run('S.up.tables'),1);
});
test('locked and unaffordable purchases cannot deduct money',()=>{
 const {run}=boot();
 assert.equal(run("buy('tables',{x:PADS.tables[0],z:PADS.tables[1]})"),false);
 run('S.money=10000');
 assert.equal(run("buy('terrace',{x:PADS.terrace[0],z:PADS.terrace[1]})"),false);
 assert.equal(run('S.money'),10000);
});
test('repeatable permanent development raises level and price without reset',()=>{
 const {run}=boot();run('S.money=100000000;S.rep=100;S.up.tables=3');
 for(let i=0;i<50;i++)assert.equal(run("buy('brand',{x:PADS.brand[0],z:PADS.brand[1]})"),true);
 assert.equal(run('S.up.brand'),50);assert.equal(run('S.up.tables'),3);assert.equal(run("upPrice('brand')"),30600);
});
test('standing on a purchase plate buys once; re-entry is required',()=>{
 const {run}=boot();run("S.money=10000;players[0].position.set(PADS.tables[0],0,PADS.tables[1]);for(let i=0;i<80;i++)interactPlayer(0,.05,false,false)");
 assert.equal(run('S.up.tables'),1);
 run("players[0].position.set(0,0,9);interactPlayer(0,.05,false,false);players[0].position.set(PADS.tables[0],0,PADS.tables[1]);for(let i=0;i<30;i++)interactPlayer(0,.05,false,false)");
 assert.equal(run('S.up.tables'),2);
});
test('interaction progress cannot transfer to another station',()=>{
 const {run}=boot();assert.equal(run("(()=>{const c=newInteraction();advanceInteraction(c,{id:'grill',dur:2},1.9,false);return advanceInteraction(c,{id:'oven',dur:2},.2,false)})()"),false);
});
test('moving cancels station progress; pad progress can start on entry',()=>{
 const {run}=boot();assert.equal(run("(()=>{const c=newInteraction();advanceInteraction(c,{id:'grill',dur:1},.9,false);advanceInteraction(c,{id:'grill',dur:1},.1,true);return advanceInteraction(c,{id:'grill',dur:1},.2,false)})()"),false);
 assert.equal(run("advanceInteraction(newInteraction(),{id:'U:tables',dur:1,pad:'tables'},1,true)"),true);
});
test('invalid station and inactive table IDs cannot crash or mutate state',()=>{
 const {run}=boot();assert.equal(run("getAction('T99','')"),undefined);assert.equal(run("getAction('T8','')"),undefined);assert.equal(run("doAct('__proto__',0)"),false);
});
test('station actions require proximity and preserve stock on invalid request',()=>{
 const {run}=boot();assert.equal(run("doAct('grill',0)"),false);assert.equal(run('S.stock'),14);
 run('players[0].position.set(-6,0,-5.6)');
 assert.equal(run("doAct('grill',0)"),true);assert.equal(run('S.stock'),13);assert.equal(run('S.hold[0]'),'burger');
 assert.equal(run("doAct('grill',0)"),false);assert.equal(run('S.stock'),13);
});
test('customer starts at entrance walkway and ends at each unique table in world coordinates',()=>{
 const {run}=boot();for(let i=0;i<12;i++){
  assert.equal(run(`customerPos(${i},0).x`),-4.5);
  assert.equal(run(`Math.abs(customerPos(${i},1).x-TP[${i}][0])<1e-8`),true);
  assert.equal(run(`Math.abs(customerPos(${i},1).z-(TP[${i}][1]-1.12))<1e-8`),true);
 }
 run("S.t[2]={s:2,f:'coffee',k:1,w:20,pay:0};loop(16)");
 assert.equal(run('tables[2].c.position.x'),run('TP[2][0]'));
});
test('paid customer leaves and table becomes dirty; payment is credited once',()=>{
 const {run}=boot();run("players[0].position.set(TP[0][0]+1.2,0,TP[0][1]);S.t[0]={s:4,f:'coffee',k:1,w:0,pay:26,dirty:false};simulate(.1)");
 assert.equal(run('S.money'),146);assert.equal(run('S.t[0].s'),6);
 run('simulate(3.3)');assert.equal(run('S.t[0].s'),5);assert.equal(run('S.money'),146);
});
test('power outage blocks manual and AI food production',()=>{
 const {run}=boot();run("S.br=2;S.up.waiter=1;S.t[0]={s:2,f:'burger',k:1,w:60,pay:0};players[0].position.set(-6,0,-5.6);simulate(.05)");
 assert.equal(run("getAction('grill','')"),undefined);assert.equal(run('aiTarget'),-1);assert.equal(run('S.stock'),14);
});
test('host ignores unauthorized guest buy and station RPC',()=>{
 const {run}=boot();run("S.money=1000;applyRemote({buy:'tables',a:'grill',pos:[1.2,2.5,0]})");
 assert.equal(run('S.money'),1000);assert.equal(run('S.up.tables'),0);assert.equal(run('S.stock'),14);
});
test('day rolls forward without resetting funds or buildings',()=>{
 const {run}=boot();run('S.day=20;S.time=239.99;S.money=1234;S.up.tables=2;simulate(.05)');
 assert.equal(run('S.day'),21);assert.equal(run('S.money'),1234);assert.equal(run('S.up.tables'),2);
});
test('guest local settings cannot overwrite saved restaurant',()=>{
 const g=boot({p:{money:777,up:{tables:2}}});g.run('isClient=true;S.money=999999;cfg.name="Guest";store(1)');
 assert.equal(JSON.parse(g.storage.get('bistroV3')).p.money,777);
});
test('no prestige, reset or shop purchase button in interface',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),ui=fs.readFileSync(path.join(root,'src/ui.js'),'utf8');
 assert.doesNotMatch(html,/data-p="shop"/);assert.doesNotMatch(ui,/id="rs"|Postup vymazaný|openShop|\.send\(\{ buy/);
});

test('construction charges once, persists queue and completes without another charge',()=>{
 const g=boot();g.run("S.money=2000;S.rep=30");
 assert.equal(g.run("buy('annex',{x:PADS.annex[0],z:PADS.annex[1]})"),true);
 assert.equal(g.run('S.money'),1050);assert.equal(g.run('S.up.annex'),0);assert.equal(g.run('activeTable(9)'),false);
 assert.equal(g.run("buy('annex',{x:PADS.annex[0],z:PADS.annex[1]})"),false);
 g.run('advanceConstruction(7);store(1)');
 const h=boot(JSON.parse(g.storage.get('bistroV3')));
 assert.equal(h.run('S.builds.annex'),11);
 h.run('advanceConstruction(11);loop(16)');
 assert.equal(h.run('S.up.annex'),1);assert.equal(h.run('activeTable(11)'),true);assert.equal(h.run('G.annex.visible'),true);assert.equal(h.run('S.money'),1050);
});
test('new plots require reputation and stay locked until construction completes',()=>{
 const {run}=boot();run('S.money=10000;S.rep=10');
 assert.equal(run("canBuy('parking')"),false);
 run("S.rep=30;buy('parking',{x:PADS.parking[0],z:PADS.parking[1]});advanceConstruction(9)");
 assert.equal(run('S.up.parking'),0);assert.equal(run("canBuy('parking')"),false);
 run('advanceConstruction(1)');assert.equal(run('S.up.parking'),1);
});
test('annex has accessible door and all three tables are reachable from bistro entrance',()=>{
 const {run}=boot();run('S.up.annex=1;S.up.fountain=1;S.up.tables=3');
 assert.equal(run('blocked(-13,-1)'),false);
 assert.equal(run('blocked(-16.9,-4)'),true);
 assert.equal(run('blocked(-12,2.5)'),true);
 assert.equal(run(`(()=>{
 const start=[0,9],queue=[start],seen=new Set(['0,9']),step=.5;
 for(let i=0;i<queue.length;i++){
  const [x,z]=queue[i];for(const [dx,dz] of [[step,0],[-step,0],[0,step],[0,-step]]){
   const a=x+dx,b=z+dz,k=a+','+b;if(!seen.has(k)&&!blocked(a,b)){seen.add(k);queue.push([a,b]);}
  }
 }
 return TP.slice(9).every(([x,z])=>queue.some(([a,b])=>Math.hypot(a-x,b-z)<1.65));
 })()`),true);
});
test('old nine-table save preserves money, upgrades and table data after map expansion',()=>{
 const {run}=boot({p:{money:900,up:{terrace:1},t:Array.from({length:9},()=>({s:2,f:'coffee',w:40}))}});
 assert.equal(run('S.t.length'),12);assert.equal(run('S.t[8].s'),2);assert.equal(run('S.t[9].s'),0);assert.equal(run('S.money'),900);
});

test('supplier charges once, crate returns are prepaid and inventory cannot exceed capacity',()=>{
 const {run}=boot();run("players[0].position.set(-4,0,-11.3)");
 assert.equal(run("doAct('shelf',0)"),true);assert.equal(run('S.money'),88);assert.equal(run('S.hold[0]'),'crate');
 assert.equal(run("doAct('shelf',0)"),true);assert.equal(run('S.prepaid'),1);
 assert.equal(run("doAct('shelf',0)"),true);assert.equal(run('S.money'),88);assert.equal(run('S.prepaid'),0);
 run('players[0].position.set(3,0,-5.6);S.stock=30');
 assert.equal(run("doAct('fridge',0)"),false);
 run('S.stock=14');assert.equal(run("doAct('fridge',0)"),true);assert.equal(run('S.stock'),24);
});
test('prepared meals are handed off at the counter without creating or losing stock',()=>{
 const {run}=boot();run("players[0].position.set(-6,0,-5.6);doAct('grill',0);players[0].position.set(-1,0,-3.15)");
 assert.equal(run("doAct('counterIn',0)"),true);assert.equal(run('S.ready[0]'),1);assert.equal(run('S.hold[0]'),'');
 run('players[1].position.set(-1,0,-.85)');assert.equal(run("doAct('counterOut',1)"),true);
 assert.equal(run('S.ready[0]'),0);assert.equal(run('S.hold[1]'),'burger');assert.equal(run('S.stock'),13);
});
test('route planner finds collision-free paths from kitchen to all twelve table areas',()=>{
 const {run}=boot();run('S.up.annex=1;S.up.terrace=1;S.up.tables=3;S.up.fountain=1');
 assert.equal(run(`(()=>{
  const a=[2,-3.4],b=ST.counterOut,first=findWalkPath(a,b,.48);
  if(!first||!first.every((p,i)=>walkLine(i?first[i-1]:a,p)))return false;
  return TP.every(g=>{const route=findWalkPath(b,g,1.45);return route&&route.every((p,i)=>walkLine(i?route[i-1]:b,p));});
 })()`),true);
});
test('waiter reserves one real meal, reaches annex table, never walks through collision',()=>{
 const {run}=boot();run("S.up.annex=1;S.up.waiter=1;S.up.fountain=1;S.ready[0]=1;S.t[9]={s:2,f:'burger',k:1,w:60,pay:0}");
 assert.equal(run(`(()=>{for(let i=0;i<2000&&S.t[9].s===2;i++){simulateWaiter(.05);if(blocked(S.ai.wx,S.ai.wz))return false;}return S.t[9].s===3;})()`),true);
 assert.equal(run('S.ready[0]'),0);assert.equal(run('S.stock'),14);assert.equal(run('S.ai.reserved'),false);
});
test('reserved waiter meal is restored after cancellation or save reload exactly once',()=>{
 const g=boot();g.run("S.up.waiter=1;S.ready[0]=1;S.t[0]={s:2,f:'burger',k:1,w:60,pay:0};for(let i=0;i<500&&!S.ai.reserved;i++)simulateWaiter(.05);store(1)");
 assert.equal(g.run('S.ai.reserved'),true);assert.equal(g.run('S.ready[0]'),0);
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.ready[0]'),1);assert.equal(h.run('S.ai.reserved'),false);
 g.run('S.t[0].s=0;simulateWaiter(.05)');assert.equal(g.run('S.ready[0]'),1);g.run('simulateWaiter(.05)');assert.equal(g.run('S.ready[0]'),1);
});
test('bankruptcy cannot permanently lock the restaurant; supplier credit is repaid from sales',()=>{
 const {run}=boot();run("S.money=0;S.stock=0;players[0].position.set(-4,0,-11.3)");
 assert.equal(run("doAct('shelf',0)"),true);assert.equal(run('S.debt'),32);assert.equal(run('S.money'),0);
 assert.equal(run("getAction('shelf','')"),undefined);
 run("players[0].position.set(3,0,-5.6);doAct('fridge',0);players[0].position.set(TP[0][0]+1.2,0,TP[0][1]);S.t[0]={s:4,f:'coffee',k:1,w:0,pay:26};simulate(.1)");
 assert.equal(run('S.debt'),6);assert.equal(run('S.money'),0);assert.equal(run('S.revenue'),26);assert.equal(run('S.served'),1);
 run("S.t[0]={s:4,f:'coffee',k:1,w:0,pay:26};simulate(.1)");assert.equal(run('S.debt'),0);assert.equal(run('S.money'),20);assert.equal(run('S.served'),2);
});
test('full dining room queues customers, seats FIFO and preserves queue across reload',()=>{
 const g=boot();g.run("S.t.slice(0,3).forEach(t=>Object.assign(t,{s:2,f:'coffee',w:60}));spawnT=0;updateDemand(.1)");
 assert.equal(g.run('S.queue.length'),1);g.run("S.queue[0].f='pizza';S.queue[0].guest='tourist';store(1)");
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.queue.length'),1);assert.equal(h.run('S.queue[0].f'),'pizza');
 h.run('S.t[1]=freshTable();spawnT=10;updateDemand(.1)');
 assert.equal(h.run('S.queue.length'),0);assert.equal(h.run('S.t[1].f'),'pizza');assert.equal(h.run('S.t[1].guest'),'tourist');assert.equal(h.run('S.t[1].origin'),'queue');
 assert.equal(h.run('customerPos(1,0).x'),2.3);
});
test('queue is bounded; expired guests leave without erasing progress or cash',()=>{
 const {run}=boot();run("S.money=500;S.up.tables=2;S.t.forEach(t=>Object.assign(t,{s:2,f:'coffee',w:60}));for(let i=0;i<5;i++){spawnT=0;updateDemand(.1)}");
 assert.equal(run('S.queue.length'),3);assert.equal(run('S.lost'),2);
 run('spawnT=100;updateDemand(40)');assert.equal(run('S.queue.length'),0);assert.equal(run('S.lost'),5);assert.equal(run('S.money'),500);assert.equal(run('S.up.tables'),2);
});
test('demand periods and guest types affect menus, patience and tips',()=>{
 const {run}=boot();assert.equal(run("demandPeriod(10).label"),'Raňajky');assert.equal(run("demandPeriod(80).label"),'Obed');assert.ok(run('demandPeriod(80).interval<demandPeriod(230).interval'));
 run("S.t[0]={s:1,f:'pizza',k:.999,w:0,guest:'worker'};simulate(.1)");assert.equal(run('S.t[0].w'),45);
 run("S.t[0]={s:3,f:'pizza',k:1,w:0,guest:'tourist'};simulate(.1)");assert.equal(run('S.t[0].pay'),31);
});
test('parking cars and queue people correspond to persistent unlock and state',()=>{
 const {run}=boot();run("updateStreetScenery(0)");assert.equal(run('parked[0].visible'),false);assert.equal(run('queuePeople[0].visible'),false);
 run("S.up.parking=1;S.queue.push({f:'coffee',guest:'local',wait:30});updateStreetScenery(.1)");
 assert.equal(run('parked[0].visible'),true);assert.equal(run('queuePeople[0].visible'),true);assert.equal(run('blocked(10.1,11.75)'),true);
});
test('customer paths to every built table avoid walls in the complete map',()=>{
 const {run}=boot();run('S.up.annex=1;S.up.terrace=1;S.up.tables=3;S.up.fountain=1;S.up.parking=1');
 assert.equal(run(`TP.every((_,i)=>{const a=customerPath(i);return a.every((p,j)=>j===0||walkLine(a[j-1],p));})`),true);
});
test('bakery has a reachable grey pad, persistent construction and all stations accessible from main kitchen',()=>{
 const g=boot();g.run("S.money=2000;S.rep=32;buy('bakery',{x:PADS.bakery[0],z:PADS.bakery[1]});advanceConstruction(8);store(1)");
 assert.equal(g.run('S.money'),650);assert.equal(g.run('S.up.bakery'),0);assert.equal(g.run("getAction('doughPrep','')"),undefined);
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.builds.bakery'),14);
 h.run('advanceConstruction(14);loop(16)');assert.equal(h.run('G.bakery.visible'),true);
 assert.equal(h.run("['doughPrep','croissantOven','tartOven'].every(id=>!!findWalkPath([3,-5],ST[id],.5))"),true);
});
test('bakery recipes require purchased building and real dough; each batch consumes exactly two supplies',()=>{
 const {run}=boot();run("S.up.bakery=1;players[0].position.set(...[11,0,-11])");
 assert.equal(run("doAct('doughPrep',0)"),true);assert.equal(run('S.stock'),12);assert.equal(run('S.hold[0]'),'dough');
 run('players[0].position.set(13.8,0,-11)');
 assert.equal(run("doAct('croissantOven',0)"),true);assert.equal(run('S.hold[0]'),'croissant');assert.equal(run('S.stock'),12);
 assert.equal(run("doAct('croissantOven',0)"),false);
 run("players[0].position.set(-1,0,-3.15);doAct('counterIn',0)");
 assert.equal(run('S.ready[3]'),1);assert.equal(run('S.hold[0]'),'');
});
test('bakery dough is recovered from guest disconnect and drop without creating stock',()=>{
 const {run}=boot();run("S.up.bakery=1;S.hold[1]='dough';recoverGuest(S);S.hold[0]='dough';dropHeld(0)");
 assert.equal(run('S.dough'),2);assert.equal(run('S.stock'),14);
 run("players[0].position.set(11,0,-11);doAct('doughPrep',0);players[0].position.set(15.45,0,-8.5);doAct('tartOven',0)");
 assert.equal(run('S.hold[0]'),'tart');assert.equal(run('S.dough'),1);assert.equal(run('S.stock'),14);
});
test('old ready inventory migrates to five recipes without changing existing items',()=>{
 const {run}=boot({p:{ready:[2,4,1],money:350}});assert.equal(run('S.ready.join(",")'),'2,4,1,0,0');assert.equal(run('S.money'),350);
});
test('bakery demand is locked before construction and AI cook does not fabricate premium recipes',()=>{
 const {run}=boot();assert.equal(run("Array.from({length:200},()=>newGuest().f).every(f=>!['croissant','tart'].includes(f))"),true);
 run("S.up.bakery=1;S.up.cook=1;S.t[0]={s:2,f:'tart',w:60,k:1};cookT=10;simulate(.1)");
 assert.equal(run('S.ready[4]'),0);assert.equal(run('S.stock'),14);
 run("S.t[0]={s:3,f:'tart',k:1,w:0,guest:'local'};simulate(.1)");assert.equal(run('S.t[0].pay'),41);
});
test('baker requires a finished bakery and both employee pads are reachable',()=>{
 const {run}=boot();run('S.money=10000;S.rep=80');
 assert.equal(run("canBuy('baker')"),false);assert.equal(run("canBuy('cleaner')"),true);
 run("S.up.bakery=1");assert.equal(run("buy('baker',{x:PADS.baker[0],z:PADS.baker[1]})"),true);
 assert.equal(run('S.money'),8200);assert.equal(run('S.up.baker'),1);
});
test('baker physically prepares, bakes and carries one pastry to the counter without teleporting',()=>{
 const {run}=boot();run("S.up.bakery=1;S.up.baker=1;S.t[0]={s:2,f:'tart',k:1,w:100}");
 assert.equal(run(`(()=>{for(let i=0;i<2000&&S.ready[4]===0;i++){
 const w=S.staff.baker,a=[w.x,w.z];simulateBaker(.05);
 if(blocked(w.x,w.z)||Math.hypot(w.x-a[0],w.z-a[1])>.16)return false;
 }return S.ready[4]===1;})()`),true);
 assert.equal(run('S.stock'),12);assert.equal(run('S.staff.baker.item'),'');assert.equal(run('S.staff.baker.stage'),'idle');
 run('for(let i=0;i<30;i++)simulateBaker(.05)');assert.equal(run('S.stock'),12);
});
test('baker pauses during power failure and recovered dough is not duplicated',()=>{
 const g=boot();g.run("S.up.bakery=1;S.up.baker=1;S.t[0]={s:2,f:'croissant',k:1,w:100};for(let i=0;i<150&&!S.staff.baker.item;i++)simulateBaker(.05)");
 assert.equal(g.run('S.staff.baker.item'),'dough');assert.equal(g.run('S.stock'),12);
 g.run('S.br=2;for(let i=0;i<500;i++)simulateBaker(.05);store(1)');
 assert.equal(g.run('S.ready[3]'),0);assert.equal(g.run('S.staff.baker.item'),'dough');
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.dough'),1);assert.equal(h.run('S.staff.baker.item'),'');assert.equal(h.run('S.stock'),12);
});
test('cleaner routes to new dining room and cleans only once',()=>{
 const {run}=boot();run("S.up.cleaner=1;S.up.annex=1;S.up.fountain=1;S.t[9]={s:5,f:'pizza',dirty:true,w:12}");
 assert.equal(run(`(()=>{for(let i=0;i<1600&&S.t[9].s===5;i++){simulateCleaner(.05);const w=S.staff.cleaner;if(blocked(w.x,w.z))return false;}return S.t[9].s===0;})()`),true);
 assert.equal(run('S.bin'),1);run('simulateCleaner(1)');assert.equal(run('S.bin'),1);
});
test('cleaner cancels if another player cleans same table first',()=>{
 const {run}=boot();run("S.up.cleaner=1;S.t[0]={s:5,f:'pizza',dirty:true,w:12};simulateCleaner(.1);players[0].position.set(TP[0][0]+1.2,0,TP[0][1]);doAct('T0',0);simulateCleaner(.1)");
 assert.equal(run('S.bin'),1);assert.equal(run('S.staff.cleaner.stage'),'idle');
});
test('equipment wear follows usage, service prevents failures and purchased service reduces wear',()=>{
 const {run}=boot();run("S.wear=26;players[0].position.set(6.8,0,-4)");
 assert.equal(run("getAction('breaker','')"),2.6);assert.equal(run("doAct('breaker',0)"),true);assert.equal(run('S.wear'),0);
 run('equipmentUse(20)');assert.equal(run('S.wear'),20);
 run('S.wear=0;S.up.service=2;equipmentUse(20)');assert.equal(run('S.wear'),10.4);
 run('S.wear=99;equipmentUse(4)');assert.equal(run('S.wear'),100);assert.ok(run('S.br')>0);
});
test('equipment wear survives reload, and repairing a real fault clears it',()=>{
 const g=boot();g.run('S.wear=83;S.br=1;store(1)');
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.wear'),83);assert.equal(h.run('S.br'),1);
 h.run('players[0].position.set(0,0,-5.6)');assert.equal(h.run("doAct('coffee',0)"),true);
 assert.equal(h.run('S.br'),0);assert.equal(h.run('S.wear'),0);
});
test('garbage bag preserves its actual contents during guest reconnect and player drop',()=>{
 const {run}=boot();run("S.bin=7;players[1].position.set(-6.1,0,-4);doAct('bin',1)");
 assert.equal(run('S.bin'),0);assert.equal(run('S.trashLoad[1]'),7);
 run('recoverGuest(S)');assert.equal(run('S.bin'),7);assert.equal(run('S.trashLoad[1]'),0);
 run("players[0].position.set(-6.1,0,-4);doAct('bin',0);dropHeld(0)");assert.equal(run('S.bin'),7);assert.equal(run('S.trashLoad[0]'),0);
});
test('recycling pays only actual collected waste once, including supplier debt repayment',()=>{
 const {run}=boot();run("S.up.recycling=1;S.money=100;S.debt=3;S.bin=8;players[0].position.set(-6.1,0,-4);doAct('bin',0);players[0].position.set(4,0,-11.3)");
 assert.equal(run("doAct('dump',0)"),true);assert.equal(run('S.money'),105);assert.equal(run('S.debt'),0);assert.equal(run('S.recycled'),8);
 assert.equal(run("doAct('dump',0)"),false);assert.equal(run('S.money'),105);
});
test('old garbage saves migrate without losing bag and maintenance pads are reachable',()=>{
 const {run}=boot({p:{hold:['trash','trash'],bin:2}});assert.equal(run('S.trashLoad[0]'),1);assert.equal(run('S.bin'),3);
 assert.equal(run("!blocked(...PADS.service)&&!blocked(...PADS.recycling)"),true);
});
test('takeaway and delivery have distinct pads, active orders only after construction and reachable handoff points',()=>{
 const {run}=boot();run("S.money=4000;S.rep=40;buy('takeaway',{x:PADS.takeaway[0],z:PADS.takeaway[1]});buy('delivery',{x:PADS.delivery[0],z:PADS.delivery[1]});simulateChannels(20)");
 assert.equal(run('S.channels.takeaway.order'),null);assert.equal(run('S.money'),1550);
 run('advanceConstruction(18);simulateChannels(7)');
 assert.equal(run('S.up.takeaway'),1);assert.equal(run('S.up.delivery'),1);
 assert.equal(run('!!S.channels.takeaway.order&&!!S.channels.delivery.order'),true);
 assert.equal(run("['takeawayHandoff','deliveryHandoff'].every(id=>!!findWalkPath([0,9],ST[id],.5))"),true);
});
test('handoff requires correct item and actual proximity and pays the fixed quote once',()=>{
 const {run}=boot();run("S.up.takeaway=1;S.channels.takeaway.order={f:'pizza',quote:38,wait:50,guest:'local'};S.hold[0]='pizza'");
 assert.equal(run("doAct('takeawayHandoff',0)"),false);
 run("players[0].position.set(-16,0,5.9);S.hold[0]='burger'");assert.equal(run("doAct('takeawayHandoff',0)"),false);
 run("S.hold[0]='pizza';S.price=2");assert.equal(run("doAct('takeawayHandoff',0)"),true);
 assert.equal(run('S.money'),158);assert.equal(run('S.served'),1);assert.equal(run('S.channels.takeaway.served'),1);
 assert.equal(run("doAct('takeawayHandoff',0)"),false);assert.equal(run('S.money'),158);
});
test('courier order and its timeout survive reload and cannot be claimed after expiration',()=>{
 const g=boot();g.run("S.up.delivery=1;S.channels.delivery.order={f:'coffee',quote:35,wait:21,guest:'worker'};store(1)");
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.channels.delivery.order.wait'),21);assert.equal(h.run('S.channels.delivery.order.quote'),35);
 h.run("simulateChannels(22);S.hold[0]='coffee';players[0].position.set(-16,0,2.1)");
 assert.equal(h.run("doAct('deliveryHandoff',0)"),false);assert.equal(h.run('S.lost'),1);assert.equal(h.run('S.money'),120);
});
test('cook counts external orders without occupying tables or fabricating food',()=>{
 const {run}=boot();run("S.up.cook=1;S.up.delivery=1;S.channels.delivery.order={f:'burger',quote:35,wait:60,guest:'local'};cookT=10;simulate(.1)");
 assert.equal(run('S.ready[0]'),1);assert.equal(run('S.stock'),13);assert.equal(run('S.t.every(t=>t.s===0)'),true);
 run('cookT=10;simulate(.1)');assert.equal(run('S.stock'),13);
});
test('drive-through construction opens reachable walkway but keeps vehicle lane separate',()=>{
 const {run}=boot();run("S.money=4000;S.rep=60;buy('drive',{x:PADS.drive[0],z:PADS.drive[1]})");
 assert.equal(run('S.money'),1400);assert.equal(run('blocked(22,8.5)'),true);
 run('advanceConstruction(26)');
 assert.equal(run('S.up.drive'),1);assert.equal(run('blocked(22,8.5)'),false);assert.equal(run('blocked(22,12.5)'),true);
 assert.equal(run('!!findWalkPath([0,9],ST.driveHandoff,.5)'),true);
});
test('drive-through car must arrive before service; departure persists and cannot be paid twice',()=>{
 const g=boot();g.run("S.up.drive=1;simulateChannels(7);S.channels.drive.order.f='burger';S.channels.drive.order.quote=38;players[0].position.set(22,0,8.5);S.hold[0]='burger'");
 assert.equal(g.run('S.channels.drive.arrival'),5);assert.equal(g.run("doAct('driveHandoff',0)"),false);
 g.run('simulateChannels(5)');assert.equal(g.run('S.channels.drive.order.wait'),75);
 assert.equal(g.run("doAct('driveHandoff',0)"),true);assert.equal(g.run('S.money'),158);assert.equal(g.run('S.channels.drive.departure'),5);
 assert.equal(g.run("doAct('driveHandoff',0)"),false);
 g.run('simulateChannels(2);store(1)');const h=boot(JSON.parse(g.storage.get('bistroV3')));
 assert.equal(h.run('S.channels.drive.departure'),3);h.run('simulateChannels(3)');assert.equal(h.run('S.channels.drive.order'),null);assert.equal(h.run('S.money'),158);
});
test('drive-through car follows the actual arrival and departure phases',()=>{
 const {run}=boot();run('S.up.drive=1;simulateChannels(7);renderDriveThrough()');
 assert.equal(run('driveCar.visible'),true);assert.equal(run('driveCar.position.x'),27.05);
 run('simulateChannels(5);renderDriveThrough()');assert.equal(run('driveCar.position.x'),22);assert.equal(run('driveCar.position.z'),13);
 run('S.channels.drive.order.wait=.1;simulateChannels(.2);renderDriveThrough()');assert.equal(run('S.channels.drive.departure'),5);
 run('simulateChannels(5);renderDriveThrough()');assert.equal(run('driveCar.visible'),false);
});
test('category pricing changes only the chosen category and affects demand weights',()=>{
 const {run}=boot();assert.equal(run("setCategoryPrice('main',2)"),true);
 assert.equal(run("priceFor(S,'burger')"),35);assert.equal(run("priceFor(S,'coffee')"),26);
 assert.equal(run("setCategoryPrice('bakery',2)"),false);assert.equal(run("setCategoryPrice('__proto__',0)"),false);
 assert.ok(run("demandWeight(S,'burger')<demandWeight(S,'coffee')"));
 run("S.up.bakery=1;setCategoryPrice('bakery',0)");assert.equal(run("priceFor(S,'croissant')"),29);
});
test('accepted table price is permanent across price changes, upgrades and save reload',()=>{
 const g=boot();g.run("seatGuest({f:'burger',guest:'local'},'street');setCategoryPrice('main',2);S.up.brand=3;store(1)");
 assert.equal(g.run('S.t[0].quote'),26);
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.t[0].quote'),26);
 h.run("S.t[0].s=3;S.t[0].w=0;simulate(.1)");assert.equal(h.run('S.t[0].pay'),26);
});
test('legacy saves migrate pricing; co-op validates category and tier',()=>{
 const {run}=boot({p:{price:2,money:777}});assert.equal(run("priceFor(S,'pizza')"),35);
 run("applyRemote({price:{category:'drink',level:0}})");assert.equal(run("priceFor(S,'coffee')"),20);
 run("applyRemote({price:{category:'drink',level:99}})");assert.equal(run("priceFor(S,'coffee')"),20);
 assert.equal(run('S.money'),777);
});
test('guest reviews are credited once at completed sale and persist; expiration adds one low review',()=>{
 const g=boot();g.run("S.t[0]={s:2,f:'coffee',k:1,w:50,patience:60};players[0].position.set(TP[0][0]+1.2,0,TP[0][1]);S.hold[0]='coffee';doAct('T0',0);simulate(6.1);simulate(.1)");
 assert.equal(g.run('S.reviewCount'),1);assert.equal(g.run('S.reviewStars'),5);
 g.run('simulate(.1);S.up.delivery=1;S.channels.delivery.order={f:"coffee",quote:30,wait:.1};simulateChannels(.2);store(1)');
 assert.equal(g.run('S.reviewCount'),2);assert.equal(g.run('S.reviewStars'),6);
 const h=boot(JSON.parse(g.storage.get('bistroV3')));assert.equal(h.run('S.reviewCount'),2);assert.equal(h.run('S.reviewStars'),6);
});
test('fresh bistro never stalls after first three guests: ten paid customers through three tables without purchased automation',()=>{
 const {run}=boot();
 const result=run(require('./journey.cjs'));
 assert.equal(result.active,3);assert.ok(result.served>=10,JSON.stringify(result));assert.ok(result.money>120);
 console.log('Fresh-world journey:',JSON.stringify(result));
});
test('all finished guest tables automatically pay and become available even when both players stay far away',()=>{
 const {run}=boot();run("spawnT=100;players[0].position.set(0,0,10);for(let i=0;i<3;i++)S.t[i]={...freshTable(),s:3,f:'coffee',w:.1,quote:26};for(let i=0;i<400;i++)simulate(.05)");
 assert.equal(run('S.served'),3);assert.equal(run('S.money'),198);assert.equal(run('S.t.slice(0,3).every(t=>t.s===0)'),true);
 run('spawnT=0;simulate(.1)');assert.equal(run('S.t.slice(0,3).some(t=>t.s===1)'),true);
});
test('redesigned purchase markers disappear after ownership and gated locations are reachable after unlocking',()=>{
 const {run}=boot();run("S.money=10000;S.rep=80;S.up.terrace=1;S.up.bakery=1;S.up.drive=1;S.up.parking=1;S.up.annex=1;S.up.fountain=1;S.up.tables=3;renderPads()");
 assert.equal(run("padVisuals.find(p=>p.key==='terrace').group.visible"),false);
 assert.equal(run("padVisuals.find(p=>p.key==='tables').group.visible"),false);
 assert.equal(run("Object.entries(PADS).filter(([k])=>padVisible(k)).every(([k,pos])=>!blocked(...pos))"),true);
});
test('full map QA: all 22 purchase markers are connected and every finite upgrade survives reload',()=>{
 const g=boot();g.run('S.money=1000000;S.rep=100;start()');
 const result=g.run(`(()=>{
  const bought=[],origin=[0,9];
  for(const k of Object.keys(UP)){
   if(k==='brand')continue;
   if(!padVisible(k))return {error:'hidden '+k};
   const route=findWalkPath(origin,PADS[k],.45);
   if(!route)return {error:'unreachable '+k};
   const [x,z]=route.at(-1);
   players[0].position.set(x,0,z);
   for(let i=0;i<UP[k][3];i++)if(!buy(k,players[0].position))return {error:'purchase failed '+k};
   advanceConstruction(BUILD_SECONDS[k]||0);bought.push(k);
  }
  store(1);return {count:bought.length,money:S.money};
 })()`);
 assert.equal(result.error,undefined,JSON.stringify(result));assert.equal(result.count,21);
 const h=boot(JSON.parse(g.storage.get('bistroV3')));
 assert.equal(h.run("Object.keys(UP).filter(k=>k!=='brand').every(k=>S.up[k]===UP[k][3])"),true);
 assert.equal(h.run('S.money'),result.money);
});
