// The same world continues through breakfast, lunch, dinner and the quiet night.
function demandPeriod(t){
 if(t<45)return {label:'Raňajky',interval:6.5,foods:['coffee','coffee','burger'],guests:['local','worker','regular']};
 if(t<110)return {label:'Obed',interval:4.7,foods:['burger','pizza','pizza','coffee'],guests:['worker','worker','tourist','local']};
 if(t<155)return {label:'Popoludnie',interval:7.6,foods:['coffee','coffee','pizza'],guests:['regular','local','tourist']};
 if(t<215)return {label:'Večera',interval:5.5,foods:['pizza','burger','pizza'],guests:['regular','tourist','local']};
 return {label:'Noc',interval:11,foods:['coffee','burger'],guests:['local','regular']};
}
const choose=(arr,r=Math.random())=>arr[Math.min(arr.length-1,Math.floor(r*arr.length))];
function newGuest(){const p=demandPeriod(S.time);const foods=S.up.bakery?(S.time<45?[...p.foods,'croissant','croissant','tart']:[...p.foods,'croissant','tart']):p.foods;return {f:choose(foods),guest:choose(p.guests),wait:36};}
function seatGuest(q,origin){
 const i=S.t.findIndex((t,i)=>activeTable(i)&&t.s===0);
 if(i<0)return false;
 Object.assign(S.t[i],freshTable(),{s:1,f:q.f,guest:q.guest,origin});return true;
}
function updateDemand(dt){
 for(const q of S.queue)q.wait-=dt;
 const old=S.queue.length;S.queue=S.queue.filter(q=>q.wait>0);S.lost+=old-S.queue.length;
 while(S.queue.length&&seatGuest(S.queue[0],'queue'))S.queue.shift();
 if((spawnT-=dt)>=0)return;
 const q=newGuest();
 if(!S.queue.length&&seatGuest(q,'street')){}
 else if(S.queue.length<QUEUE_LIMIT)S.queue.push(q);
 else S.lost++;
 spawnT=demandPeriod(S.time).interval*[.72,1,1.4][S.price]*(S.up.sign?.68:1)*(S.up.parking?.88:1);
}
