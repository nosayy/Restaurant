// Takeaway and courier orders have independent demand and transactions.
// The host creates, expires and completes them, rather than the guest trusting the UI.
function channelForStation(id){return Object.keys(CHANNELS).find(k=>CHANNELS[k].station===id);}
function outstandingFood(f){return S.t.filter(t=>t.s===2&&t.f===f).length+Object.values(S.channels).filter(c=>c.order?.f===f).length;}
function creditSale(amount){
 const repay=Math.min(S.debt,amount);S.debt-=repay;S.money+=amount-repay;S.revenue+=amount;S.served++;
}
function canHandoff(k,item){const c=S.channels[k];return !!(S.up[k]&&c?.order&&c.order.wait>0&&c.arrival<=0&&c.order.f===item);}
function completeHandoff(k,p){
 if(p!==0&&p!==1||!canHandoff(k,S.hold[p]))return false;
 const pos=players[p].position,[x,z]=ST[CHANNELS[k].station];
 if(Math.hypot(pos.x-x,pos.z-z)>1.85)return false;
 const c=S.channels[k],o=c.order;c.order=null;c.next=CHANNELS[k].interval;c.arrival=0;c.departure=CHANNELS[k].departure||0;c.served++;
 S.hold[p]='';creditSale(o.quote);recordReview(waitRating(o.wait,CHANNELS[k].wait));S.rep++;store(1);return true;
}
function simulateChannels(dt){
 for(const [k,def] of Object.entries(CHANNELS)){
  if(!S.up[k])continue;const c=S.channels[k];
  if(c.departure>0){c.departure=Math.max(0,c.departure-dt);continue;}
  if(c.order){
   if(c.arrival>0){c.arrival=Math.max(0,c.arrival-dt);continue;}
   c.order.wait-=dt;
   if(c.order.wait<=0){c.order=null;c.lost++;S.lost++;recordReview(1);c.next=def.interval;c.departure=def.departure||0;store(1);}
  }else if((c.next-=dt)<=0){
   const q=newGuest();c.order={f:q.f,guest:q.guest,wait:def.wait,quote:orderQuote(S,q.f,q.guest,k)};
   c.next=0;c.arrival=def.arrival||0;store(1);
  }
 }
}
const channelViews={};
for(const [k,z,accent,label] of [['takeaway',4.45,'#855a35','SO SEBOU'],['delivery',.65,'#365a63','DONÁŠKA']]){
 const g=G[k]=grp();g.visible=false;g.userData.pop=1;
 box(2.15,.12,2.04,mKitchenTile,-16,.025,z,g,false);
 box(2.05,1.15,.95,mat(accent,.74),-16,.575,z,g);
 box(2.12,.13,1.12,mSteel,-16,1.21,z,g);
 for(const x of [-16.95,-15.05])box(.13,2.35,.14,timber,x,1.18,z-.34,g);
 box(2.33,.16,1.4,mat(accent,.68),-16,2.4,z,g);
 for(let i=0;i<5;i++)box(.43,.08,.92,mat(i%2?'#f5e8d0':accent,.79),-16.86+i*.43,2.33,z+.82,g,false);
 makeSprite(label,2.5,g,-16,2.75,z+.75);
 const ask=makeSprite('',2.1,g,-16,1.9,z+.35);
 const guest=makePerson(k==='delivery'?'#557d9d':'#b87852','',false);
 guest.visible=false;guest.position.set(-15.35,0,z+1.5);guest.rotation.y=Math.PI;
 if(k==='delivery'){
  box(.54,.56,.27,mat('#edb34d',.79),0,.95,-.36,guest);
  box(.5,.12,.02,mat('#384f56',.8),0,1.16,-.51,guest,false);
 }
 channelViews[k]={guest,ask};
}
function renderChannels(){
 renderDriveThrough();
 for(const [k,{guest,ask}] of Object.entries(channelViews)){
  const o=S.channels[k].order;guest.visible=!!(S.up[k]&&o);
  ask.set(o?ICONS[o.f]+' '+Math.ceil(o.wait)+'s':'');if(guest.visible)animateWalk(guest,false,false,clock);
 }
}
function channelHud(){
 return Object.entries(CHANNELS).filter(([k])=>S.up[k]&&S.channels[k].order).map(([k,c])=>{
  const o=S.channels[k].order;return '<div class="row">'+c.label+': '+ICONS[o.f]+' '+(S.channels[k].arrival>0?'prichádza':Math.ceil(o.wait)+'s')+'</div>';
 }).join('');
}
