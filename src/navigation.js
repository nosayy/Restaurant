// Grid routing shares the player collision rules. Recomputed only for a new job
// or invalidated segment, never for every render frame.
function walkLine(a,b){
 const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.16));
 for(let i=1;i<=n;i++){const t=i/n;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false;}
 return true;
}
function findWalkPath(start,goal,reach=.45){
 const step=.5, key=(x,z)=>x+','+z;
 const sx=Math.round(start[0]/step),sz=Math.round(start[1]/step);
 const queue=[],visited=new Set(),parents=new Map();
 for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
  const x=sx+dx,z=sz+dz,p=[x*step,z*step],k=key(x,z);
  if(!blocked(...p)&&walkLine(start,p)){queue.push([x,z]);visited.add(k);parents.set(k,null);}
 }
 let found=null;
 for(let i=0;i<queue.length;i++){
  const [x,z]=queue[i],p=[x*step,z*step],k=key(x,z);
  if(Math.hypot(p[0]-goal[0],p[1]-goal[1])<=reach){found=k;break;}
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const a=x+dx,b=z+dz,nk=key(a,b),q=[a*step,b*step];
   if(visited.has(nk)||blocked(...q)||!walkLine(p,q))continue;
   visited.add(nk);parents.set(nk,k);queue.push([a,b]);
  }
 }
 if(!found)return null;
 const raw=[];for(let k=found;k!==null;k=parents.get(k))raw.push(k.split(',').map(v=>Number(v)*step));
 raw.reverse();
 const path=[];let current=start;
 for(let i=0;i<raw.length;){
  let j=raw.length-1;while(j>i&&!walkLine(current,raw[j]))j--;
  path.push(raw[j]);current=raw[j];i=j+1;
 }
 return path;
}
let waiterRoute=null,waiterRouteKey='',waiterRetry=0;
function resetWaiterRoute(){waiterRoute=null;waiterRouteKey='';waiterRetry=0;}
function returnWaiterMeal(){
 if(S.ai.reserved&&FOOD.includes(S.ai.wi))S.ready[FOOD.indexOf(S.ai.wi)]++;
 S.ai.reserved=false;S.ai.wi='';aiTarget=-1;aiState='idle';aiTimer=0;S.ai.wmv=0;resetWaiterRoute();
}
function moveWaiter(dt,goal,reach,key){
 const start=[S.ai.wx,S.ai.wz];
 if(Math.hypot(start[0]-goal[0],start[1]-goal[1])<=reach&&!blocked(...start)){S.ai.wmv=0;return true;}
 if(waiterRouteKey!==key){resetWaiterRoute();waiterRouteKey=key;}
 if(!waiterRoute?.length||!walkLine(start,waiterRoute[0])){
  if(waiterRetry>0){waiterRetry-=dt;S.ai.wmv=0;return false;}
  waiterRoute=findWalkPath(start,goal,reach);if(!waiterRoute?.length){waiterRetry=1;S.ai.wmv=0;return false;}
 }
 const next=waiterRoute[0],dx=next[0]-start[0],dz=next[1]-start[1],dist=Math.hypot(dx,dz);
 if(dist<.025){waiterRoute.shift();return false;}
 const step=Math.min(dist,dt*2.8);
 S.ai.wx+=dx/dist*step;S.ai.wz+=dz/dist*step;S.ai.wy=Math.atan2(dx,dz);S.ai.wmv=1;return false;
}
function simulateWaiter(dt){
 if(!S.up.waiter){if(aiTarget>=0||S.ai.reserved)returnWaiterMeal();return;}
 if(aiTarget<0){
  const idx=S.t.findIndex((t,i)=>activeTable(i)&&t.s===2&&S.ready[FOOD.indexOf(t.f)]>0);
  if(idx<0){S.ai.wmv=0;return;}
  aiTarget=idx;aiState='toCounter';aiTimer=0;resetWaiterRoute();
 }
 const t=S.t[aiTarget];
 if(!t||t.s!==2||!activeTable(aiTarget)){returnWaiterMeal();return;}
 if(aiState==='toCounter'){
  if(!moveWaiter(dt,ST.counterOut,.48,'counter'))return;
  if((aiTimer+=dt)<.6)return;
  const i=FOOD.indexOf(t.f);
  if(!S.ready[i]){returnWaiterMeal();return;}
  S.ready[i]--;S.ai.wi=t.f;S.ai.reserved=true;aiState='toTable';aiTimer=0;resetWaiterRoute();store(1);
 }else if(aiState==='toTable'){
  if(!moveWaiter(dt,TP[aiTarget],1.45,'table'+aiTarget))return;
  if((aiTimer+=dt)<.45)return;
  if(S.ai.reserved&&S.ai.wi===t.f){t.s=3;t.w=6;S.rep++;S.ai.reserved=false;S.ai.wi='';}
  returnWaiterMeal();store(1);
 }
}
