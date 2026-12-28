export const recipes=Object.freeze([{id:'burger',price:1200,cost:350,time:12},{id:'fries',price:500,cost:120,time:8},{id:'coffee',price:400,cost:80,time:5}]);
export function createState(){return {version:1,tick:0,cash:500000,stock:100,served:0,revenue:0,expenses:0,nextId:1,open:true,tables:[0,1,2].map(id=>({id,guest:null})),guests:[],cook:null,waiter:null};}
export function command(s,c){if(c.type==='table'){if(s.tables.length>=5||s.cash<60000)return false;s.cash-=60000;s.expenses+=60000;s.tables.push({id:s.tables.length,guest:null});return true;}if(c.type==='upgrade'&&['kitchen','service','decor'].includes(c.item)){s.upgrades??={kitchen:0,service:0,decor:0};const level=s.upgrades[c.item];const cost=[45000,70000,100000][level];if(!cost||s.cash<cost)return false;s.cash-=cost;s.expenses+=cost;s.upgrades[c.item]++;return true;}if(c.type==='open'&&typeof c.value==='boolean'){s.open=c.value;return true;}if(c.type==='restock'&&s.cash>=3500&&s.stock<=990){s.cash-=3500;s.expenses+=3500;s.stock+=10;return true;}return false;}
export function step(s,arrival={guest:()=>true,waiter:()=>true}){s.tick++;
if(s.open&&s.tick%Math.max(4,8-(s.upgrades?.decor||0))===0){const t=s.tables.find(t=>t.guest===null);if(t){const id=s.nextId++;t.guest=id;s.guests.push({id,table:t.id,recipe:(id-1)%recipes.length,phase:'arriving',left:9});}}
for(const g of s.guests){if(g.phase==='arriving'&&--g.left<=0&&arrival.guest(g.id))g.phase='order';}
for(const g of s.guests){if(g.phase==='eat'&&--g.left<=0){g.phase='pay';}}
if(s.cook!==null){const g=s.guests.find(g=>g.id===s.cook);if(--g.left<=0){g.phase='ready';s.cook=null;}}
if(s.waiter!==null){const g=s.guests.find(g=>g.id===s.waiter);if(--g.left<=0&&arrival.waiter(g.id,g.phase)){if(g.phase==='ordering')g.phase='queued';else if(g.phase==='serving'){g.phase='eat';g.left=10;}else if(g.phase==='cleaning'){s.tables[g.table].guest=null;s.guests=s.guests.filter(x=>x.id!==g.id);}s.waiter=null;}}
for(const g of s.guests){if(g.phase==='pay'){const p=recipes[g.recipe].price;s.cash+=p;s.revenue+=p;s.served++;g.phase='departing';g.left=6;}}
for(const g of s.guests){if(g.phase==='departing'&&--g.left<=0)g.phase='dirty';}
if(s.cook===null&&s.stock>0){const g=s.guests.find(g=>g.phase==='queued');if(g){s.stock--;g.phase='cook';g.left=Math.max(3,recipes[g.recipe].time-2*(s.upgrades?.kitchen||0));s.cook=g.id;}}
if(s.waiter===null){const g=s.guests.find(g=>g.phase==='ready')||s.guests.find(g=>g.phase==='dirty')||s.guests.find(g=>g.phase==='order');if(g){g.phase={ready:'serving',dirty:'cleaning',order:'ordering'}[g.phase];g.left=Math.max(4,10-2*(s.upgrades?.service||0));s.waiter=g.id;}}
if(s.stock===0){for(const g of s.guests.filter(g=>g.phase==='queued')){g.phase='dirty';}}
return s;}
