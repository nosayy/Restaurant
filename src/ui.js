/* --- PANELY --- */
function panel(html) { const m = $('menu'); m.innerHTML = html; m.hidden = !html; if(html){clearInput();interactions.forEach(c=>c.progress=0);$('ring').style.display='none';$('pad-hint').hidden=true;} }
function mainMenu() {
  panel(`
    <div class="menu-brand"><span class="brand-mark">B</span><div><h2>Bistro vo dvoch</h2><p class="sub">Tvoja reštaurácia, tvoj podnik.</p></div></div>
    <button id="solo" class="primary">Hrať sólo</button>
    <button id="host" class="sec">Vytvoriť spoločnú hru</button>
    <input id="code" inputmode="numeric" maxlength="4" placeholder="4-miestny kód miestnosti">
    <button id="join" class="sec">Pripojiť sa do hry</button>
    <p class="sub menu-help">Pohyb: joystick alebo WASD. Pri pracovisku zastav. Hostia zaplatia automaticky.</p>
    <button id="set" class="sec">Nastavenia</button>
  `);
  $('solo').onclick = start; $('host').onclick = hostGame; $('join').onclick = joinGame; $('set').onclick = ()=>settings(mainMenu);
}
function settings(back=mainMenu) {
  panel(`
    <h3>Nastavenia</h3>
    <input id="nm" maxlength="12" placeholder="Tvoje meno">
    <div class="colors">${COLORS.map((c, i) => `<button data-c="${i}" style="background:${c};${i === cfg.color ? 'outline:3px solid #fff' : ''}"></button>`).join('')}</div>
    <button id="snd" class="sec">Zvuk: ${cfg.sound ? 'Zapnutý' : 'Vypnutý'}</button>
    <button id="sh" class="sec">Tiene: ${cfg.shadow ? 'Zapnuté' : 'Vypnuté'}</button>
    <button id="sv" class="sec">Uložiť postup</button>
    <button id="bk">Späť</button>
  `);
  const nm = $('nm'); nm.value = cfg.name;
  nm.oninput = () => { cfg.name = nm.value.trim() || 'Kuchár'; store(1); };
  $('menu').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cfg.color = +b.dataset.c; store(1); settings(back); });
  $('snd').onclick = () => { cfg.sound ^= 1; store(1); settings(back); };
  $('sh').onclick = () => {
    cfg.shadow ^= 1; renderer.shadowMap.enabled = !!cfg.shadow; renderer.shadowMap.needsUpdate = true;
    scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
    store(1); settings(back);
  };
  $('sv').onclick = () => { say(store(1)?'Postup uložený':'Uloženie zlyhalo'); };
  $('bk').onclick = back;
}
function openPrices() {
 const categories=Object.entries(PRICE_CATEGORIES).filter(([k])=>k!=='bakery'||S.up.bakery);
 panel(`
 <h3>Ceny jedál</h3>
 <p class="sub">Ceny ovplyvňujú dopyt. Prijatá objednávka cenu nemení.</p>
 ${categories.map(([k,label])=>`<section class="price-section"><strong>${label}</strong><div class="price-grid">${['Nízke','Bežné','Vysoké'].map((name,i)=>`<button data-cat="${k}" data-level="${i}" class="${priceLevel(S,k)===i?'active':'sec'}">${name}<span>${PRICES[i]+(k==='bakery'?9:0)}${k==='bakery'?'–'+(PRICES[i]+15):''} €</span></button>`).join('')}</div></section>`).join('')}
 <button id="overview" class="sec">Prehľad prevádzky</button>
 <button id="x" class="sec">Zavrieť</button>`);
 $('x').onclick=()=>panel('');
 $('overview').onclick=openBusiness;
 $('menu').querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{
  const category=b.dataset.cat,level=+b.dataset.level;
  if(isClient){sendPeer({price:{category,level}});panel('');}
  else {setCategoryPrice(category,level);openPrices();}
 });
}
function openBusiness(){
 const rating=S.reviewCount?(S.reviewStars/S.reviewCount).toFixed(1)+' / 5':'Zatiaľ bez hodnotení';
 panel(`<h3>Prehľad prevádzky</h3>
 <div class="business-summary"><div><span>Hotovosť</span><strong>${S.money} €</strong></div><div><span>Tržby od evidencie</span><strong>${S.revenue} €</strong></div><div><span>Výdavky od evidencie</span><strong>${S.spent} €</strong></div><div><span>Dodávateľská faktúra</span><strong>${S.debt} €</strong></div><div><span>Spokojnosť hostí</span><strong>${rating}</strong></div><div><span>Obslúžené / neobslúžené</span><strong>${S.served} / ${S.lost}</strong></div></div>
 ${Object.entries(CHANNELS).filter(([k])=>S.up[k]).map(([k,c])=>`<p class="business-channel">${c.label}: ${S.channels[k].served} vybavených · ${S.channels[k].lost} zrušených</p>`).join('')}
 <button id="backprices" class="sec">Ceny</button><button id="x" class="sec">Zavrieť</button>`);
 $('backprices').onclick=openPrices;$('x').onclick=()=>panel('');
}
function openPause(){
 panel(`<h3>Prestávka</h3><button id="resume" class="primary">Pokračovať</button><button id="options" class="sec">Nastavenia</button><button id="leave" class="sec">Uložiť a odísť do menu</button>`);
 $('resume').onclick=()=>panel('');$('options').onclick=()=>settings(openPause);
 $('leave').onclick=()=>{
  if(isClient){onLost();return;}
  recoverGuest(S);store(1);cleanPeer();code='';players[1].visible=false;returnToMenu();
 };
}
$('pause').onclick=openPause;
$('btns').querySelector('[data-p=price]').onclick = openPrices;
$('emo').onclick = () => { emoT = 2.4; beep(1180, 0.14); };
$('drop').onclick = () => {
  if (!S.hold[me]) return;
  beep(360, 0.1);
  if(isClient)sendPeer({drop:1});else dropHeld(me);
};
