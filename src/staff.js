// Each employee owns a real job, a route and any reserved item. Only host simulates.
const staffMeshes={baker:makePerson('#d5a56b','Pekár',true),cleaner:makePerson('#597e78','Upratovač',false)};
const staffRoutes={};
function moveWorker(role,dt,goal,reach,key){
 const w=S.staff[role],start=[w.x,w.z];
 if(Math.hypot(w.x-goal[0],w.z-goal[1])<=reach&&!blocked(w.x,w.z)){w.moving=false;return true;}
 let r=staffRoutes[role];
 if(!r||r.key!==key){r=staffRoutes[role]={key,path:null,retry:0};}
 if(!r.path?.length||!walkLine(start,r.path[0])){
  if(r.retry>0){r.retry-=dt;w.moving=false;return false;}
  r.path=findWalkPath(start,goal,reach);
  if(!r.path?.length){r.retry=1;w.moving=false;return false;}
 }
 const next=r.path[0],dx=next[0]-w.x,dz=next[1]-w.z,d=Math.hypot(dx,dz);
 if(d<.025){r.path.shift();return false;}
 const step=Math.min(d,dt*3.1);w.x+=dx/d*step;w.z+=dz/d*step;w.rot=Math.atan2(dx,dz);w.moving=true;return false;
}
function stageWorker(role,stage,target=S.staff[role].target){
 const w=S.staff[role];w.stage=stage;w.target=target;w.timer=0;w.moving=false;delete staffRoutes[role];
}
function simulateBaker(dt){
 const w=S.staff.baker;
 if(!S.up.baker||!S.up.bakery){w.moving=false;return;}
 if(w.stage==='idle'){
  const f=['croissant','tart'].find(f=>S.t.filter(t=>t.s===2&&t.f===f).length>S.ready[FOOD.indexOf(f)]+S.hold.filter(h=>h===f).length+Number(S.ai.reserved&&S.ai.wi===f));
  if(!f||S.br===2||(S.stock<2&&!S.dough)){w.moving=false;return;}
  stageWorker('baker','prep',f);
 }
 if(w.stage==='prep'){
  if(!moveWorker('baker',dt,ST.doughPrep,.45,'prep')||S.br===2)return;
  if((w.timer+=dt)<2.1)return;
  if(S.dough>0)S.dough--;else if(S.stock>=2)S.stock-=2;else{stageWorker('baker','idle',null);return;}
  w.item='dough';stageWorker('baker','bake');store(1);
 }else if(w.stage==='bake'){
  const recipe=w.target,station=recipe==='croissant'?'croissantOven':'tartOven';
  if(!moveWorker('baker',dt,ST[station],.45,station)||S.br===2)return;
  if((w.timer+=dt)<(recipe==='croissant'?3.2:4.2))return;
  w.item=recipe;equipmentUse(5);stageWorker('baker','deliver');store(1);
 }else if(w.stage==='deliver'){
  if(!moveWorker('baker',dt,ST.counterIn,.45,'counterIn'))return;
  if((w.timer+=dt)<.45)return;
  if(FOOD.includes(w.item))S.ready[FOOD.indexOf(w.item)]++;
  w.item='';stageWorker('baker','idle',null);store(1);
 }
}
function simulateCleaner(dt){
 const w=S.staff.cleaner;
 if(!S.up.cleaner){w.moving=false;return;}
 if(w.stage==='idle'){
  const target=S.t.findIndex((t,i)=>activeTable(i)&&t.s===5);
  if(target<0){w.moving=false;return;}
  stageWorker('cleaner','clean',target);
 }
 const t=S.t[w.target];
 if(!t||t.s!==5||!activeTable(w.target)){stageWorker('cleaner','idle',null);return;}
 if(!moveWorker('cleaner',dt,TP[w.target],1.45,'table'+w.target))return;
 if((w.timer+=dt)<1.9)return;
 Object.assign(t,freshTable());S.bin++;stageWorker('cleaner','idle',null);store(1);
}
function simulateStaff(dt){simulateBaker(dt);simulateCleaner(dt);}
function renderStaff(){
 for(const [role,g] of Object.entries(staffMeshes)){
  const w=S.staff[role];g.visible=!!S.up[role];if(!g.visible)continue;
  g.position.set(w.x,0,w.z);g.rotation.y=w.rot;g.u.setHold(w.item);animateWalk(g,w.moving,!!w.item,clock);
 }
}
