/* --- HERNÁ LOGIKA --- */
const ST = {
  grill: [-6, -5.6], oven: [-3, -5.6], coffee: [0, -5.6], fridge: [3, -5.6],
  doughPrep:[11,-11.0],croissantOven:[13.8,-11.0],tartOven:[15.45,-8.5],
  counterIn: [-1, -3.15], counterOut: [-1, -.85],
  takeawayHandoff:[-16,5.9],deliveryHandoff:[-16,2.1],driveHandoff:[22,8.5],
  bin: [-6.1, -4.0], breaker: [6.8, -4.0], shelf: [-4, -11.3], dump: [4, -11.3]
};
const activeTable = i => Number.isInteger(i)&&tableEnabled(S,i);
const tableId=id=>typeof id==='string'&&/^T(?:[0-9]|1[01])$/.test(id)?+id.slice(1):-1;
function actionPosition(id){const i=tableId(id);return i>=0&&activeTable(i)?TP[i]:Object.hasOwn(ST,id)?ST[id]:null;}

// An emergency delivery on supplier credit prevents a permanent bankruptcy lock.
function equipmentUse(amount){
 if(S.br)return;
 S.wear=Math.min(100,S.wear+Math.max(0,amount)*(1-.18*S.up.appl)*(1-.24*S.up.service));
 if(S.wear>=100){S.br=Math.random()<.5?1:2;store(1);}
}
function serviceEquipment(){S.br=0;S.wear=0;}
const canUseCredit=()=>S.stock===0&&!S.hold.includes('crate')&&S.prepaid===0;
function getAction(id, h) {
  const fast = 1 - S.up.appl * 0.2;
  const i=tableId(id);
  if (i>=0) {
    if(!activeTable(i))return undefined;
    const t = S.t[i];
    if (t.s === 2 && h === t.f) return 0.38;
    if (t.s === 5 && !h) return 1.3;
    return undefined;
  }
  if(!Object.hasOwn(ST,id))return undefined;
  const channel=channelForStation(id);if(channel)return canHandoff(channel,h)?.55:undefined;
  if(['doughPrep','croissantOven','tartOven'].includes(id)){
    if(!S.up.bakery||S.br===2)return undefined;
    if(id==='doughPrep'&&!h&&(S.dough>0||S.stock>=2))return 1.65;
    if(id==='croissantOven'&&h==='dough')return 2.8*fast;
    if(id==='tartOven'&&h==='dough')return 3.6*fast;
    return undefined;
  }
  const f = { grill: 'burger', oven: 'pizza', coffee: 'coffee' }[id];
  if (f) {
    if (id === 'coffee' && S.br === 1) return h ? 'EMPTY_FIRST' : 2.6;
    if (S.br === 2) return undefined;
    if (!h) {
      if (S.stock > 0) return Math.max(0.8, 2.2 * fast);
    }
    return undefined;
  }
  if(id==='counterIn'&&FOOD.includes(h))return .35;
  if(id==='counterOut'&&!h&&S.ready.some(n=>n>0))return .35;
  if(id==='shelf'&&h==='crate')return .4;
  if(id==='shelf'&&!h&&S.stock+crateSize(S)<=stockCapacity(S)&&(S.prepaid>0||S.money>=CRATE_PRICE||canUseCredit()))return .9;
  if(id==='fridge'&&h==='crate'&&S.stock+crateSize(S)<=stockCapacity(S))return .9;
  if (id === 'bin' && ((h && h !== 'crate' && h !== 'trash') || (!h && S.bin > 0))) return 0.9;
  if (id === 'dump' && h === 'trash') return 0.9;
  if (id === 'breaker' && (S.br === 2||(!S.br&&S.wear>=25))) return h ? 'EMPTY_FIRST' : 2.6;
  return undefined;
}

function doAct(id, p) {
  if(p!==0&&p!==1)return false;
  const target=actionPosition(id),pos=players[p].position;
  if(!target||Math.hypot(pos.x-target[0],pos.z-target[1])>1.85)return false;
  const h = S.hold[p];
  const actVal = getAction(id, h);
  if (actVal === undefined || actVal === 'EMPTY_FIRST') return false;
  const channel=channelForStation(id);if(channel)return completeHandoff(channel,p);
  if (id[0] === 'T') {
    const t = S.t[+id.slice(1)];
    if (t.s === 2) {serveTable(t);S.hold[p]='';}
    else { Object.assign(t,freshTable()); S.bin++; }
    store(1);return true;
  }
  const fIdx = { grill: 0, oven: 1, coffee: 2 }[id];
  if (id === 'coffee' && S.br === 1) { serviceEquipment(); }
  else if (fIdx !== undefined) {
    S.stock--;
    S.hold[p] = FOOD[fIdx];equipmentUse(4);
  } else if(id==='doughPrep'){if(S.dough>0)S.dough--;else S.stock-=2;S.hold[p]='dough';}
  else if(id==='croissantOven'||id==='tartOven'){S.hold[p]=id==='croissantOven'?'croissant':'tart';equipmentUse(5);}
  else if(id==='counterIn'){S.ready[FOOD.indexOf(h)]++;S.hold[p]='';}
  else if(id==='counterOut'){const i=FOOD.findIndex((f,i)=>S.ready[i]>0&&S.t.some(t=>t.s===2&&t.f===f));const j=i<0?S.ready.findIndex(n=>n>0):i;S.ready[j]--;S.hold[p]=FOOD[j];}
  else if(id==='shelf'){
   if(h==='crate'){S.prepaid++;S.hold[p]='';}
   else{if(S.prepaid>0)S.prepaid--;else{const cash=Math.min(S.money,CRATE_PRICE);S.money-=cash;S.debt+=CRATE_PRICE-cash;S.spent+=CRATE_PRICE;}S.hold[p]='crate';van.position.x=-14;}
  }
  else if(id==='fridge'){S.stock+=crateSize(S);S.hold[p]='';}
  else if (id === 'bin') { if (h) {S.hold[p] = '';S.bin++;} else { S.hold[p] = 'trash'; S.trashLoad[p]=S.bin;S.bin = 0; } }
  else if (id === 'dump') {const load=S.trashLoad[p]||1;S.trashLoad[p]=0;S.hold[p]='';S.rep++;if(S.up.recycling){S.recycled+=load;const repay=Math.min(S.debt,load);S.debt-=repay;S.money+=load-repay;S.revenue+=load;} }
  else if (id === 'breaker') { serviceEquipment(); }
  store(1);return true;
}

let spawnT = 2, cookT = 0, aiState = 'idle', aiTimer = 0, aiTarget = -1;
function simulate(dt) {
  advanceConstruction(dt);
  S.time += dt;if(S.time>=240){S.time-=240;S.day++;store(1);}
  const night = S.time > 140;

  updateDemand(dt);
  simulateChannels(dt);
  S.t.forEach((t, i) => {
    if (t.s === 1) {
      t.k += dt / (i>=9?9.5:4.8);
      if (t.k >= 1) { t.s = 2; t.w = GUESTS[guestType(t.guest)].patience + (RECIPE_BONUS[t.f]?20:0) + (night && S.up.lights ? 30 : 0);t.patience=t.w; }
    } else if (t.s === 2) {
      t.w -= dt;
      if (t.w < 0) { t.s = 6; t.k = 0; t.dirty=false;S.lost++;recordReview(1); S.rep = Math.max(0, S.rep - 1); }
    } else if (t.s === 3) {
      t.w -= dt;
      if (t.w < 0) { t.s = 4; t.pay=t.quote||orderQuote(S,t.f,t.guest); }
    } else if (t.s === 4) {
      // Payment is automatic. No customer can reserve a table forever waiting
      // for an invisible collection action.
      creditSale(t.pay);recordReview(t.rating||3);t.pay=0;t.s=6;t.k=0;t.dirty=true;store(1);
    } else if (t.s === 6) {
      t.k += dt / (i>=9?7:3.2);
      if (t.k >= 1) { if(t.dirty){t.s=5;t.k=0;t.w=12;}else Object.assign(t,freshTable()); }
    } else if(t.s===5){
      // A slow self-clear keeps the business open; a player or cleaner
      // can clear the table immediately and improve turnover.
      t.w-=dt;
      if(t.w<=0){Object.assign(t,freshTable());S.bin++;store(1);}
    }
  });

  if(S.t.some(t=>t.s>0&&t.s<5))equipmentUse(dt*.06);

  // AI kuchár (synchronizovaná pozícia v S.ai)
  if (S.up.cook) {
    S.ai.cx = -3.8 + Math.sin(clock * 0.65) * 1.9;
    S.ai.cmv = 1;
    if ((cookT += dt) > 8.5) {
      cookT = 0;
      const f = FOOD.findIndex((n, i) => i<3&&outstandingFood(n) > S.ready[i]+S.hold.filter(h=>h===n).length+Number(S.ai.reserved&&S.ai.wi===n));
      if (f >= 0 && S.stock > 0 && S.br !== 2 && !(f === 2 && S.br === 1)) {
        S.ready[f]++; S.stock--;equipmentUse(4);
      }
    }
  } else S.ai.cmv = 0;

  simulateWaiter(dt);
  simulateStaff(dt);
}
function dropHeld(p){
 const h=S.hold[p];if(h==='crate')S.prepaid++;else if(h==='trash'){S.bin+=S.trashLoad[p]||1;S.trashLoad[p]=0;}else if(h==='dough')S.dough++;
 S.hold[p]='';store(1);
}
