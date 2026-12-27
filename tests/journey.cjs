module.exports=`(()=>{
 start();let elapsed=0,steps=0;
 function tick(seconds){for(let t=0;t<seconds;t+=.05){simulate(.05);elapsed+=.05;}}
 function walk(goal,reach=.45){
  const p=players[0].position,route=findWalkPath([p.x,p.z],goal,reach);
  if(!route)return false;
  for(const [x,z] of route){while(Math.hypot(x-p.x,z-p.z)>.02){
   const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),step=Math.min(d,.235);
   p.x+=dx/d*step;p.z+=dz/d*step;if(blocked(p.x,p.z))return false;
   simulate(.05);elapsed+=.05;
  }}
  return true;
 }
 function action(id,reach=.45){if(!walk(actionPosition(id),reach))throw new Error('inaccessible '+id);const dur=getAction(id,S.hold[0]);if(!Number.isFinite(dur))return false;tick(dur+.05);return doAct(id,0);}
 const stations={burger:'grill',pizza:'oven',coffee:'coffee'};
 while(S.served<10&&steps++<110){
  if(S.hold[0]&&FOOD.includes(S.hold[0])){
   const i=S.t.findIndex(t=>t.s===2&&t.f===S.hold[0]);
   if(i>=0){action('T'+i,1.45);continue;}
   dropHeld(0);
  }
  if(S.br===2){action('breaker');continue;}
  if(S.br===1){action('coffee');continue;}
  if(S.stock===0){action('shelf');action('fridge');continue;}
  const i=S.t.findIndex(t=>t.s===2);
  if(i>=0){action(stations[S.t[i].f]);continue;}
  tick(1);
 }
 tick(18);store(1);
 return {served:S.served,day:S.day,money:S.money,elapsed,active:S.t.filter((_,i)=>activeTable(i)).length};
 })()`;
