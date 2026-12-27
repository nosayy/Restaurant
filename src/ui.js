/* --- PANELY --- */
function panel(html) { const m = $('menu'); m.innerHTML = html; m.hidden = !html; if(html){clearInput();interactions.forEach(c=>c.progress=0);$('ring').style.display='none';$('pad-hint').hidden=true;} }
function mainMenu() {
  panel(`
    <h2>Bistro vo dvoch</h2>
    <p class="sub">3D reštaurácia • spoločný progres</p>
    <p class="sub" style="margin-top:0">Vylepšenia kupuješ na sivých plochách pred bistrom.</p>
    <button id="solo">Pokračovať sólo</button>
    <button id="host">Vytvoriť co-op miestnosť</button>
    <input id="code" inputmode="numeric" maxlength="4" placeholder="4-miestny kód miestnosti">
    <button id="join" class="sec">Pripojiť sa do hry</button>
    <button id="set" class="sec">Nastavenia</button>
  `);
  $('solo').onclick = start; $('host').onclick = hostGame; $('join').onclick = joinGame; $('set').onclick = settings;
}
function settings() {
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
  $('menu').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cfg.color = +b.dataset.c; store(1); settings(); });
  $('snd').onclick = () => { cfg.sound ^= 1; store(1); settings(); };
  $('sh').onclick = () => {
    cfg.shadow ^= 1; renderer.shadowMap.enabled = !!cfg.shadow; renderer.shadowMap.needsUpdate = true;
    scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
    store(1); settings();
  };
  $('sv').onclick = () => { say(store(1)?'Postup uložený':'Uloženie zlyhalo'); };
  $('bk').onclick = mainMenu;
}
function openPrices() {
  panel(`
    <h3>Cenová stratégia</h3>
    ${['Nízke ceny (viac hostí)', 'Bežné ceny (rovnováha)', 'Vysoké ceny (väčší zisk)'].map((txt, i) =>
      `<button data-i="${i}" class="${S.price === i ? 'active' : 'sec'}">${txt} — ${PRICES[i]} €</button>`
    ).join('')}
    <button id="x" class="sec">Zavrieť</button>
  `);
  $('x').onclick = () => panel('');
  $('menu').querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; if(isClient)sendPeer({price:i});else {S.price=i;store(1);} panel('');
  });
}
$('btns').querySelector('[data-p=price]').onclick = openPrices;
$('emo').onclick = () => { emoT = 2.4; beep(1180, 0.14); };
$('drop').onclick = () => {
  if (!S.hold[me]) return;
  beep(360, 0.1);
  if(isClient)sendPeer({drop:1});else {S.hold[me]='';store(1);}
};
