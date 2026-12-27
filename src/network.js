// Host owns all economy, table/station and pad interactions. Guest sends only
// movement and explicit drop/price intentions; no remote buy/action RPC.
let remoteMoving=false,remotePaused=false,remoteAge=Infinity,remotePositionSeen=false;
function sendPeer(payload){if(!conn?.open)return false;try{conn.send(payload);return true;}catch(e){console.warn('Co-op send',e);return false;}}
function start(){mode='play';panel('');['hud','clk','btns'].forEach(id=>$(id).hidden=false);chime();if(S.served<3)say('Zastav pri spotrebiči, potom podaj jedlo hosťovi.');}
function returnToMenu(){
 mode='menu';clearInput();resetInteractions();for(const id of ['hud','clk','btns','pad-hint'])$(id).hidden=true;
 $('ring').style.display='none';mainMenu();
}
function onLost(){
 const guest=isClient;conn=null;remoteMoving=false;remoteAge=Infinity;remotePositionSeen=false;
 players[1-me].visible=false;resetInteractions();
 if(guest){
  isClient=false;me=0;S=freshState();store(0);players[0].visible=true;players[1].visible=false;
  players[0].position.set(-1.2,0,2.5);players[1].position.set(1.2,0,2.5);
  code='';try{peer?.destroy();}catch{}peer=null;returnToMenu();
 }else {recoverGuest(S);store(1);}
 say('Spojenie sa prerušilo');
}
function cleanPeer(){if(peer){try{peer.destroy();}catch{}peer=null;}conn=null;}
function validPosition(pos){return Array.isArray(pos)&&pos.length===3&&pos.every(Number.isFinite)&&!blocked(pos[0],pos[1]);}
function applyRemote(d){
 if(!d||typeof d!=='object')return;
 const p=players[1];const pos=d.pos;
 if(validPosition(pos)){
  const dist=Math.hypot(pos[0]-p.position.x,pos[1]-p.position.z);
  const elapsed=Number.isFinite(remoteAge)?Math.min(1,Math.max(.09,remoteAge)):.1;
  if((!remotePositionSeen&&dist<1.5)||(remotePositionSeen&&dist<=(4.7+S.up.speed*.75)*elapsed+.85)){
   remoteMoving=!!d.moving||dist>.12;remotePaused=!!d.paused;remoteAge=0;remotePositionSeen=true;p.visible=true;
   p.position.set(pos[0],0,pos[1]);p.rotation.y=pos[2];
   p.u.tag.set(String(d.n||'Hráč 2').slice(0,12));p.u.emote.visible=!!d.e;
   p.u.body.material=mat(COLORS[d.c]||COLORS[1],.65);
  }
 }
 if(d.drop)dropHeld(1);
 if(d.price&&typeof d.price==='object')setCategoryPrice(d.price.category,d.price.level);
}
function hostGame(){
 if(typeof Peer==='undefined')return say('Co-op služba nie je dostupná. Sólo funguje.');
 if(peer)return say('Pripojenie už prebieha');
 code=String(1000+Math.floor(Math.random()*9000));say('Vytváram miestnosť...');
 peer=new Peer('bistrov13-'+code);
 peer.on('open',()=>{start();say('Kód miestnosti: '+code);});
 peer.on('error',e=>{say('Chyba spojenia: '+e.type);if(!conn){cleanPeer();code='';}});
 peer.on('connection',c=>{
  if(conn){c.on('open',()=>c.close());return;}
  conn=c;remotePositionSeen=false;remoteAge=Infinity;
  players[1].position.set(1.2,0,2.5);
  c.on('close',()=>{if(conn===c)onLost();});c.on('data',d=>{if(conn===c)applyRemote(d);});
 });
}
function validSnapshot(s){
 return !!s&&typeof s==='object'&&Number.isFinite(s.money)&&Array.isArray(s.t)&&s.t.length===TABLE_LAYOUT.length&&s.t.every(t=>t&&Number.isFinite(t.s))&&
 Array.isArray(s.hold)&&s.hold.length===2&&Array.isArray(s.ready)&&s.ready.length===FOOD.length&&s.ai&&s.prices&&Number.isFinite(s.reviewCount)&&Number.isFinite(s.reviewStars)&&s.channels&&Object.keys(CHANNELS).every(k=>s.channels[k]&&Number.isFinite(s.channels[k].next))&&s.staff?.baker&&s.staff?.cleaner&&Number.isFinite(s.prepaid)&&Number.isFinite(s.debt)&&Number.isFinite(s.dough)&&Number.isFinite(s.wear)&&Array.isArray(s.trashLoad)&&s.trashLoad.length===2&&Number.isFinite(s.served)&&Array.isArray(s.queue)&&s.queue.length<=QUEUE_LIMIT&&s.up&&s.builds&&Object.keys(UP).every(k=>Number.isFinite(s.up[k]));
}
function joinGame(){
 if(typeof Peer==='undefined')return say('Co-op služba nie je dostupná. Sólo funguje.');
 if(peer)return say('Pripojenie už prebieha');
 code=$('code').value.trim();if(!/^\d{4}$/.test(code))return say('Zadaj 4 číslice');
 say('Pripájam...');
 peer=new Peer();
 peer.on('error',e=>{say(e.type==='peer-unavailable'?'Miestnosť neexistuje':'Chyba: '+e.type);if(!conn){cleanPeer();code='';}});
 peer.on('open',()=>{
  const c=peer.connect('bistrov13-'+code,{reliable:true});
  c.on('close',()=>{if(conn===c)onLost();});
  c.on('open',()=>{conn=c;isClient=true;me=1;players[0].visible=players[1].visible=true;players[1].position.set(1.2,0,2.5);start();});
  c.on('data',d=>{
   if(conn!==c||!validSnapshot(d?.S)||!Array.isArray(d.p)||d.p.length!==3||!d.p.every(Number.isFinite))return;
   if(d.S.money>S.money)flyCash(d.S.money-S.money);
   S=d.S;const h=players[0];h.position.set(d.p[0],0,d.p[1]);h.rotation.y=d.p[2];
   h.u.tag.set(String(d.n||'Hráč 1').slice(0,12));h.u.emote.visible=!!d.e;h.u.body.material=mat(COLORS[d.c]||COLORS[0],.65);
  });
 });
}
function flyCash(val){
 chime();const el=document.createElement('div');el.className='fly';el.textContent='+'+val+' €';
 el.style.left='50%';el.style.top='52%';document.body.append(el);
 setTimeout(()=>Object.assign(el.style,{left:'34px',top:'28px',opacity:'0'}),40);
 setTimeout(()=>el.remove(),1100);
}
window.addEventListener('pagehide',()=>{if(!isClient)store(1);});
