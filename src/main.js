/* --- HLAVNÁ SLUČKA --- */
let last = performance.now(), netT = 0, saveT = 0, clock = 0, lastMoney = S.money;
const look = new V();let previousHud='',previousClock='';

function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - last) / 1000, 0.05); last = now; clock += dt;
  const p = players[me]; let moving = false;

  if (mode === 'play') {
    const direction=$('menu').hidden?inputDirection():{x:0,y:0};
    if (direction.x || direction.y) {
      const oldX=p.position.x,oldZ=p.position.z;
      const sp = (4.7 + S.up.speed * 0.75) * dt;
      const nx = p.position.x + direction.x * sp, nz = p.position.z + direction.y * sp;
      if (!blocked(nx, p.position.z)) p.position.x = nx;
      if (!blocked(p.position.x, nz)) p.position.z = nz;
      p.rotation.y = Math.atan2(direction.x,direction.y);moving=Math.hypot(p.position.x-oldX,p.position.z-oldZ)>.001;
    }
    emoT = Math.max(0, emoT - dt);
    p.u.emote.visible = emoT > 0; p.u.tag.set(conn?.open?cfg.name:'');
    p.u.body.material = mat(COLORS[cfg.color], 0.65);
    $('drop').hidden = !S.hold[me];$('emo').hidden=!conn?.open;

    if (!isClient && ($('menu').hidden||conn?.open)) {
      simulate(dt);
      if (S.money > lastMoney) flyCash(S.money - lastMoney);
      lastMoney = S.money;
      if ((saveT += dt) > 6) { saveT = 0; store(1); }
    }
    if($('menu').hidden)interactPlayer(me,dt,moving,true);
    if(!isClient&&conn?.open){remoteAge+=dt;if(remotePositionSeen&&remoteAge<.5&&!remotePaused)interactPlayer(1,dt,remoteMoving,false);else interactions[1].progress=0;}

    if ((netT += dt) > 0.09 && conn && conn.open) {
      netT = 0;
      const payload = { pos: [p.position.x, p.position.z, p.rotation.y], n: cfg.name, c: cfg.color, e: emoT > 0, moving: moving,paused: !$('menu').hidden };
      sendPeer(isClient ? payload : { S, p: payload.pos, n: cfg.name, c: cfg.color, e: payload.e });
    }
  }

  players.forEach((q, i) => {
    const mv = i === me ? moving : q.position.distanceTo(q.u.last) > 0.008;
    q.u.last.copy(q.position);
    animateWalk(q, mv, !!S.hold[i], clock);
    q.u.setHold(S.hold[i]);
  });

  // Stoly, zákazníci (s chôdzou cez dvere) a 3D jedlo
  tables.forEach((o, i) => {
    const t = S.t[i], on = activeTable(i);
    o.g.visible = on;
    o.c.visible = on && t.s > 0 && (t.s <= 4 || t.s === 6);
    o.cash.visible = t.s === 4;
    o.mess.visible = t.s === 5;
    for (const f of FOOD) o.plates[f].visible = (t.s === 3 && t.f === f);
    o.ask.set(t.s===2?ICONS[t.f]+(t.w<15?' '+Math.ceil(t.w)+'s':''):t.s===5?'Upratať':'');
    if (t.s === 1 || t.s === 6) {
      const wp = customerPos(i, t.k, t.s === 6);
      o.c.position.set(wp.x, 0, wp.z);
      o.c.rotation.y = wp.rot;
      animateWalk(o.c, true, false, clock);
    } else {
      o.c.position.set(TP[i][0], 0, TP[i][1]-1.12);
      o.c.rotation.y = 0;
      animateWalk(o.c, false, false, clock);if(t.s>=2&&t.s<=4)seatCustomer(o.c);
    }
  });

  // Viditeľné hotové jedlo na pulte
  readyMeshes.forEach((m, i) => m.visible = S.ready[i] > 0);

  // Synchronizovaní AI pomocníci
  waiter.visible = !!S.up.waiter;
  waiter.position.set(S.ai.wx, 0, S.ai.wz);
  waiter.rotation.y = S.ai.wy;
  waiter.u.setHold(S.ai.wi);
  animateWalk(waiter, !!S.ai.wmv, !!S.ai.wi, clock);

  cook.visible = !!S.up.cook;
  cook.position.set(S.ai.cx, 0, S.ai.cz);
  animateWalk(cook, !!S.ai.cmv, false, clock);

  // Upgrady pop-in + vizuálne stavy
  for (const k in G) {
    const g = G[k], on = S.up[k] > 0;
    if (on && !g.visible) { g.visible = true; g.userData.pop = 0; chime(); }
    else if (!on) g.visible = false;
    if (g.userData.pop < 1) {
      g.userData.pop = Math.min(1, g.userData.pop + dt * 2.6);
      const s = g.userData.pop + Math.sin(g.userData.pop * Math.PI) * 0.25;
      g.scale.set(1, Math.max(0.01, s), 1);
    }
  }
  renderStaff();
  renderChannels();
  updateStreetScenery(dt);
  updateConstructionVisuals();
  renderPads();
  terraceDoor.visible = !S.up.terrace;
  van.position.x += ((S.stock < 6 ? -6.2 : -14.0) - van.position.x) * dt * 1.8;
  binPile.visible = S.bin >= 2;
  stockWarn.visible = S.stock === 0;
  coffeeWarn.visible = S.br === 1;
  breakerWarn.visible = S.br === 2;

  steam.forEach(s => {
    const f = (clock * 0.9 + s.userData.phase) % 1;
    s.position.set(-6 + Math.sin(clock * 2 + s.userData.phase) * 0.35, 1.25 + f * 1.55, -7);
    s.scale.setScalar(0.6 + f * 1.1); s.material.opacity = (1 - f) * 0.38;
  });
  ovenGlow.material.emissiveIntensity = 1.1 + Math.sin(clock * 7) * 0.35;
  coffeeMachine.rotation.z = S.br === 1 ? Math.sin(clock * 28) * 0.06 : 0;
  breakerLed.material = mat(S.br === 2 ? '#ef4444' : '#22c55e', 0.3);

  const n = THREE.MathUtils.smoothstep(S.time, 120, 165) * (1 - THREE.MathUtils.smoothstep(S.time, 220, 240));
  scene.background.set('#a6d8f5').lerp(new THREE.Color('#1f213d'), n);
  scene.fog.color.copy(scene.background);
  sun.intensity = 1.02 - 0.76 * n; hemi.intensity = 0.63 - 0.28 * n;
  baseSign.visible=!S.up.sign;
  mLampBulb.emissiveIntensity = 0.1 + 1.35 * n; mGlowWin.emissiveIntensity = 0.08 + 0.95 * n;
  warmLights.forEach((l, idx) => {
    l.intensity = S.br === 2 ? 0.05 : (l.userData.base + n * (idx === 3 && !S.up.lights ? 0.25 : 0.95));
  });

  if (mode === 'menu') {
    cam.position.set(Math.sin(clock * 0.14) * 23, 13.5, Math.cos(clock * 0.14) * 23);
    cam.lookAt(0, 1.0, 0);
  } else {
    const far = cam.aspect < 1 ? 1.22 : 1.0;
    look.lerp(p.position, 1-Math.exp(-dt*9));
    cam.position.set(look.x, 15.0 * far, look.z + 9.2 * far);
    cam.lookAt(look.x, .6, look.z);
  }

  const hudText = `
    <div class="hud-top"><strong>${S.money.toLocaleString('sk-SK')} €</strong><span>★ ${S.rep}</span></div>
    <div class="hud-stock"><span>Zásoby</span><b>${S.stock}/${stockCapacity(S)}</b></div>
    <div class="stock-meter"><i style="width:${Math.min(100,S.stock/stockCapacity(S)*100)}%"></i></div>
    <div class="hud-micro">Hostia ${S.t.filter(t=>t.s>0&&t.s<5).length}/${S.t.filter((_,i)=>activeTable(i)).length} · čaká ${S.queue.length}</div>
    ${channelHud()}
    ${S.bin>0?'<div class="hud-micro">Odpad '+S.bin+'</div>':''}
    ${S.debt?'<div class="hud-micro">Faktúra '+S.debt+' €</div>':''}
    ${Object.keys(S.builds).length?'<div class="hud-micro">Výstavba '+Object.keys(S.builds).length+'</div>':''}
    ${!S.br&&S.wear>=25?'<div class="hud-micro">Údržba '+Math.floor(S.wear)+' %</div>':''}
    ${S.br?`<div class="warn">${S.br===1?'Pokazený kávovar':'Vypadol istič'}</div>`:''}
  `;
  if(hudText!==previousHud){$('hud').innerHTML=hudText;previousHud=hudText;}
  const clockText = `Deň ${S.day} · ${n > 0.45 ? '🌙 ' : '☀️ '}${demandPeriod(S.time).label}${code ? `<br><b>Kód ${code}</b>` : ''}`;
  if(clockText!==previousClock){$('clk').innerHTML=clockText;previousClock=clockText;}
  renderer.render(scene, cam);
}
mainMenu();
requestAnimationFrame(loop);
