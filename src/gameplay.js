/* --- HERNÁ LOGIKA --- */
const ST = {
  grill: [-6, -5.6], oven: [-3, -5.6], coffee: [0, -5.6], fridge: [3, -5.6],
  bin: [-6.1, -4.0], breaker: [6.8, -4.0], shelf: [-4, -11.3], dump: [4, -11.3]
};
const activeTable = i => Number.isInteger(i)&&tableEnabled(S,i);
const tableId=id=>typeof id==='string'&&/^T(?:[0-9]|1[01])$/.test(id)?+id.slice(1):-1;
function actionPosition(id){const i=tableId(id);return i>=0&&activeTable(i)?TP[i]:Object.hasOwn(ST,id)?ST[id]:null;}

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
  const f = { grill: 'burger', oven: 'pizza', coffee: 'coffee' }[id];
  if (f) {
    if (id === 'coffee' && S.br === 1) return h ? 'EMPTY_FIRST' : 2.6;
    if (S.br === 2) return undefined;
    if (!h) {
      if (S.ready[FOOD.indexOf(f)] > 0) return 0.25;
      if (S.stock > 0) return Math.max(0.8, 2.2 * fast);
    }
    return undefined;
  }
  if (id === 'shelf' && !h) return 0.9;
  if (id === 'fridge' && h === 'crate') return 0.9;
  if (id === 'bin' && ((h && h !== 'crate' && h !== 'trash') || (!h && S.bin > 0))) return 0.9;
  if (id === 'dump' && h === 'trash') return 0.9;
  if (id === 'breaker' && S.br === 2) return h ? 'EMPTY_FIRST' : 2.6;
  return undefined;
}

function doAct(id, p) {
  if(p!==0&&p!==1)return false;
  const target=actionPosition(id),pos=players[p].position;
  if(!target||Math.hypot(pos.x-target[0],pos.z-target[1])>1.85)return false;
  const h = S.hold[p];
  const actVal = getAction(id, h);
  if (actVal === undefined || actVal === 'EMPTY_FIRST') return false;
  if (id[0] === 'T') {
    const t = S.t[+id.slice(1)];
    if (t.s === 2) { t.s = 3; t.w = 6; S.hold[p] = ''; S.rep++; }
    else { Object.assign(t,freshTable()); S.bin++; }
    store(1);return true;
  }
  const fIdx = { grill: 0, oven: 1, coffee: 2 }[id];
  if (id === 'coffee' && S.br === 1) { S.br = 0; }
  else if (fIdx !== undefined) {
    if (S.ready[fIdx] > 0) S.ready[fIdx]--; else S.stock--;
    S.hold[p] = FOOD[fIdx];
  } else if (id === 'shelf') { S.hold[p] = 'crate'; van.position.x = -14; }
  else if (id === 'fridge') { S.stock += 10 + S.up.storage * 8; S.hold[p] = ''; }
  else if (id === 'bin') { if (h) S.hold[p] = ''; else { S.hold[p] = 'trash'; S.bin = 0; } }
  else if (id === 'dump') { S.hold[p] = ''; S.rep++; }
  else if (id === 'breaker') { S.br = 0; }
  store(1);return true;
}

let spawnT = 2, breakT = 65, cookT = 0, aiState = 'idle', aiTimer = 0, aiTarget = -1;
function simulate(dt) {
  advanceConstruction(dt);
  S.time += dt;if(S.time>=240){S.time-=240;S.day++;store(1);}
  const night = S.time > 140;

  if ((spawnT -= dt) < 0) {
    const free = S.t.map((_, i) => i).filter(i => activeTable(i) && S.t[i].s === 0);
    if (free.length) {
      const idx = free[Math.floor(Math.random() * free.length)];
      Object.assign(S.t[idx], { ...freshTable(),s: 1, f: FOOD[Math.floor(Math.random() * 3)] });
    }
    spawnT = 6.8 * [0.72, 1.0, 1.4][S.price] * (S.up.sign ? 0.68 : 1.0) * (S.up.parking ? .88 : 1);
  }

  S.t.forEach((t, i) => {
    if (t.s === 1) {
      t.k += dt / (i>=9?9.5:4.8);
      if (t.k >= 1) { t.s = 2; t.w = 60 + (night && S.up.lights ? 30 : 0); }
    } else if (t.s === 2) {
      t.w -= dt;
      if (t.w < 0) { t.s = 6; t.k = 0; t.dirty=false; S.rep = Math.max(0, S.rep - 1); }
    } else if (t.s === 3) {
      t.w -= dt;
      if (t.w < 0) { t.s = 4; t.pay = PRICES[S.price] + (S.up.plants ? 5 : 0) + S.up.brand*2; }
    } else if (t.s === 4) {
      if (players.some(p => p.visible && Math.hypot(p.position.x - TP[i][0], p.position.z - TP[i][1]) < 2.0)) {
        S.money += t.pay; t.pay=0; t.s=6;t.k=0;t.dirty=true;store(1);
      }
    } else if (t.s === 6) {
      t.k += dt / (i>=9?7:3.2);
      if (t.k >= 1) { if(t.dirty){t.s=5;t.k=0;}else Object.assign(t,freshTable()); }
    }
  });

  if ((breakT -= dt) < 0) {
    if (!S.br) S.br = Math.random() < 0.5 ? 1 : 2;
    breakT = 75 * (1 + S.up.appl) + Math.random() * 25;
  }

  // AI kuchár (synchronizovaná pozícia v S.ai)
  if (S.up.cook) {
    S.ai.cx = -3.8 + Math.sin(clock * 0.65) * 1.9;
    S.ai.cmv = 1;
    if ((cookT += dt) > 8.5) {
      cookT = 0;
      const f = FOOD.findIndex((n, i) => S.t.filter(t => t.s === 2 && t.f === n).length > S.ready[i]);
      if (f >= 0 && S.stock > 0 && S.br !== 2 && !(f === 2 && S.br === 1)) {
        S.ready[f]++; S.stock--;
      }
    }
  } else S.ai.cmv = 0;

  // AI čašník (plne synchronizovaný v S.ai)
  if (S.up.waiter) {
    if (aiTarget < 0) {
      const idx = S.t.findIndex(t => t.s === 2 && (S.ready[FOOD.indexOf(t.f)] > 0 || (S.stock > 0 && S.br!==2 && !(t.f==='coffee'&&S.br===1))));
      if (idx >= 0) { aiTarget = idx; aiState = 'toCounter'; aiTimer = 0; }
      S.ai.wmv = 0;
    } else {
      const t = S.t[aiTarget];
      if (!t || t.s !== 2) { aiTarget = -1; aiState = 'idle'; S.ai.wi = ''; S.ai.wmv = 0; }
      else {
        const dest = aiState === 'toCounter' ? new V(-1, 0, -1.2) : new V(TP[aiTarget][0] + 1.0, 0, TP[aiTarget][1]);
        const cur = new V(S.ai.wx, 0, S.ai.wz);
        const delta = dest.sub(cur);
        const dist = delta.length();
        if (dist > 0.25) {
          delta.normalize();
          const step = Math.min(dist, dt * 2.8);
          S.ai.wx += delta.x * step; S.ai.wz += delta.z * step;
          S.ai.wy = Math.atan2(delta.x, delta.z);
          S.ai.wmv = 1;
        } else {
          S.ai.wmv = 0; aiTimer += dt;
          if (aiState === 'toCounter' && aiTimer > 1.0) {
            aiState = 'toTable'; aiTimer = 0; S.ai.wi = t.f;
          } else if (aiState === 'toTable' && aiTimer > 0.45) {
            const fIdx = FOOD.indexOf(t.f);
            if (S.ready[fIdx] > 0 || (S.stock > 0 && S.br!==2 && !(fIdx===2&&S.br===1))) {
              if (S.ready[fIdx] > 0) S.ready[fIdx]--; else S.stock--;
              t.s = 3; t.w = 6; S.rep++;
            }
            S.ai.wi = ''; aiTarget = -1; aiState = 'idle';
          }
        }
      }
    }
  }
}
