// Mobile joystick + keyboard, interaction selection and per-player hold progress.
let me=0,joy=null,dir={x:0,y:0},emoT=0;
const heldKeys=new Set();
function clearInput(){joy=null;dir={x:0,y:0};heldKeys.clear();$('joy').style.display='none';$('joy').firstChild.style.transform='';}
function inputDirection(){
 if(!joy&&heldKeys.size){
  const x=Number(heldKeys.has('KeyD')||heldKeys.has('ArrowRight'))-Number(heldKeys.has('KeyA')||heldKeys.has('ArrowLeft'));
  const y=Number(heldKeys.has('KeyS')||heldKeys.has('ArrowDown'))-Number(heldKeys.has('KeyW')||heldKeys.has('ArrowUp'));
  const l=Math.max(1,Math.hypot(x,y));return {x:x/l,y:y/l};
 }
 return dir;
}
renderer.domElement.addEventListener('pointerdown',e=>{
 if(mode!=='play'||!$('menu').hidden||joy||e.clientX>window.innerWidth*.6)return;
 joy={id:e.pointerId,x:e.clientX,y:e.clientY};
 Object.assign($('joy').style,{display:'block',left:e.clientX+'px',top:e.clientY+'px'});
 renderer.domElement.setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener('pointermove',e=>{
 if(!joy||e.pointerId!==joy.id)return;
 const x=(e.clientX-joy.x)/48,y=(e.clientY-joy.y)/48,l=Math.max(1,Math.hypot(x,y));dir={x:x/l,y:y/l};
 $('joy').firstChild.style.transform=`translate(${dir.x*38}px,${dir.y*38}px)`;
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])renderer.domElement.addEventListener(event,e=>{if(joy?.id===e.pointerId)clearInput();});
window.addEventListener('blur',clearInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInput();store(1);}});
document.addEventListener('keydown',e=>{if(mode==='play'&&$('menu').hidden&&/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code)){heldKeys.add(e.code);e.preventDefault();}});
document.addEventListener('keyup',e=>heldKeys.delete(e.code));
renderer.domElement.addEventListener('contextmenu',e=>e.preventDefault());
function blocked(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||x<-17.2||x>(S.up.drive&&z>=7.75&&x>=17.75?28.4:z>=8.75?18.4:S.up.bakery&&z<-2.7?17.45:S.up.terrace?15.05:7.45)||z<-13.6||z>12.85)return true;
 if(S.up.drive&&x>19&&z>11.45)return true;
 if(S.up.bakery&&bakeryWalls.some(w=>x>w[0]&&x<w[2]&&z>w[1]&&z<w[3]))return true;
 if(S.up.annex&&annexWalls.some(w=>x>w[0]&&x<w[2]&&z>w[1]&&z<w[3]))return true;
 if(!S.up.annex&&x>-16.8&&x<-9.2&&z>-8.15&&z<-1.05)return true;
 if(S.up.parking&&Math.abs(z-11.75)<2.05&&[10.1,12.15,14.2].some(px=>Math.abs(x-px)<1.02))return true;
 if(S.up.fountain&&Math.hypot(x+12,z-2.5)<2.05)return true;
 if(walls.some(w=>x>w[0]&&x<w[2]&&z>w[1]&&z<w[3]))return true;
 if(!S.up.terrace&&x>7.4&&z>1&&z<6)return true;
 const obstacles=[...(S.up.drive?[[22,10]]:[]),...(S.up.takeaway?[[-16,4.45]]:[]),...(S.up.delivery?[[-16,.65]]:[]),...(S.up.recycling?[[1.7,-13.1],[2.7,-13.1]]:[]),...(S.up.bakery?bakeryObstacles:[]),[-6,-7],[-3,-7],[0,-7],[3,-7],[-7,-4],[-4,-12.6],[4,-12.6],...TP.filter((_,i)=>activeTable(i))];
 return obstacles.some(o=>Math.hypot(x-o[0],z-o[1])<.9);
}
const newInteraction=()=>({target:null,progress:0,done:null});
const interactions=[newInteraction(),newInteraction()];
function resetInteractions(){for(const c of interactions)Object.assign(c,newInteraction());}
function selectInteraction(index){
 const p=players[index].position;
 for(const [key,pos] of Object.entries(PADS))if(padVisible(key)&&padDistance(key,p)<=PAD_RADIUS)
  return {id:'U:'+key,pos,dur:canBuy(key)?PAD_SECONDS:0,pad:key};
 let best=null,bd=1.85;
 const all=[...Object.entries(ST),...TP.map((v,i)=>['T'+i,v]).filter((_,i)=>activeTable(i))];
 for(const [id,pos] of all){
  const dur=getAction(id,S.hold[index]);if(dur===undefined)continue;
  const d=Math.hypot(p.x-pos[0],p.z-pos[1]);if(d<bd){bd=d;best={id,pos,dur};}
 }
 return best;
}
// Progress is tied to one action. A completed ground pad must be left and
// re-entered for another purchase (even if it still has available tiers).
function advanceInteraction(ctx,target,dt,moving){
 if(!target){Object.assign(ctx,newInteraction());return false;}
 if(ctx.target!==target.id){ctx.target=target.id;ctx.progress=0;ctx.done=null;}
 if(ctx.done===target.id||!Number.isFinite(target.dur)||target.dur<=0){ctx.progress=0;return false;}
 if(moving&&!target.pad){ctx.progress=0;return false;}
 ctx.progress=Math.min(1,ctx.progress+Math.max(0,dt)/target.dur);
 if(ctx.progress<1)return false;
 ctx.progress=0;ctx.done=target.id;return true;
}
let warnLockT=0;
function interactPlayer(index,dt,moving,show){
 const ctx=interactions[index],target=selectInteraction(index);
 const completed=advanceInteraction(ctx,target,dt,moving);
 if(show){
  const ring=$('ring'),hint=$('pad-hint');ring.style.display='none';hint.hidden=!target;
  if(target?.pad){
   const u=UP[target.pad];
   hint.textContent=u[0]+' · '+padDescription(target.pad)+(ctx.progress>0?' · '+Math.round(ctx.progress*100)+' %':'');
  }
  if(target&&!target.pad){
   const labels={driveHandoff:'Odovzdať do auta',takeawayHandoff:'Odovzdať objednávku so sebou',deliveryHandoff:'Odovzdať kuriérovi',doughPrep:'Príprava cesta · 2 suroviny',croissantOven:'Pečenie croissantu',tartOven:'Pečenie koláča',grill:'Gril · burger',oven:'Pec · pizza',coffee:'Kávovar',counterIn:'Odložiť hotové jedlo',counterOut:'Vyzdvihnúť jedlo',shelf:S.hold[index]==='crate'?'Vrátiť debničku':S.prepaid?'Vyzdvihnúť zaplatenú debničku':S.money<CRATE_PRICE&&canUseCredit()?'Zásoby · na faktúru':'Zásoby · '+CRATE_PRICE+' €',fridge:'Doplniť sklad',bin:'Odpad',dump:'Kontajner',breaker:S.br===2?'Opraviť istič':'Preventívna údržba'};
   hint.textContent=(labels[target.id]||(S.t[tableId(target.id)]?.s===5?'Upratať stôl':'Podaj '+(ICONS[S.t[tableId(target.id)]?.f]||'jedlo')))+(ctx.progress>0?' · '+Math.round(ctx.progress*100)+' %':'');
  }
  if(!target&&S.served<3){const t=S.t.find(t=>t.s===2);if(t){hint.hidden=false;hint.textContent=S.hold[index]?'Podaj '+(ICONS[S.hold[index]]||'predmet')+' zákazníkovi':'Objednávka: '+ICONS[t.f]+' · zastav pri pracovisku';}}
  if(target?.dur==='EMPTY_FIRST'&&(warnLockT-=dt)<0){say('Najprv uvoľni ruky');warnLockT=2;}
  if(target&&!target.pad&&ctx.progress>0){
   const proj=new V(target.pos[0],1.5,target.pos[1]).project(cam);
   if(proj.z<1)Object.assign(ring.style,{display:'block',left:(proj.x+1)/2*window.innerWidth+'px',top:(1-proj.y)/2*window.innerHeight+'px',background:`conic-gradient(#e9bc72 ${ctx.progress*360}deg,rgba(0,0,0,.4) 0)`,webkitMask:'radial-gradient(transparent 56%,#000 58%)'});
  }
 }
 if(!completed||isClient)return;
 const ok=target.pad?buy(target.pad,players[index].position):doAct(target.id,index);
 if(ok&&show){beep(680,.12);if(target.pad){chime();say(UP[target.pad][0]+(BUILD_SECONDS[target.pad]?' — stavba začala':' — vylepšené'));}}
}
