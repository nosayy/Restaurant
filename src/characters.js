/* --- 3D POSTAVIČKY S SKUTOČNÝMI PREDMETMI V RUKÁCH --- */
function makePerson(color, name, isChef = false) {
  const g = grp();
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.46, 14), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.26, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.02; g.add(sh);

  const legL = grp(-0.16, 0, g); legL.position.y = 0.56;
  box(0.2, 0.46, 0.22, mat('#343a4d', 0.8), 0, -0.24, 0, legL);
  box(0.22, 0.14, 0.3, mDarkMetal, 0, -0.49, 0.05, legL);
  const legR = grp(0.16, 0, g); legR.position.y = 0.56;
  box(0.2, 0.46, 0.22, mat('#343a4d', 0.8), 0, -0.24, 0, legR);
  box(0.22, 0.14, 0.3, mDarkMetal, 0, -0.49, 0.05, legR);

  const body = cyl(0.32, 0.38, 0.72, 12, mat(color, 0.65), 0, 0.92, 0, g);
  box(0.44, 0.54, 0.08, mat('#fafaf7', 0.75), 0, 0.82, 0.34, g);

  const armL = grp(-0.42, 0, g); armL.position.y = 1.15;
  box(0.16, 0.46, 0.18, mat(color, 0.65), 0, -0.2, 0, armL);
  ball(0.1, mat('#f1c59d', 0.7), 0, -0.46, 0, armL);
  const armR = grp(0.42, 0, g); armR.position.y = 1.15;
  box(0.16, 0.46, 0.18, mat(color, 0.65), 0, -0.2, 0, armR);
  ball(0.1, mat('#f1c59d', 0.7), 0, -0.46, 0, armR);

  // Držiak na 3D predmet pred rukami
  const hand = new THREE.Group();
  hand.position.set(0, 0.98, 0.58);
  g.add(hand);
  const handItems = {};
  for (const k of ['burger', 'pizza', 'coffee', 'crate', 'trash']) {
    handItems[k] = makeItemMesh(k);
    handItems[k].visible = false;
    hand.add(handItems[k]);
  }

  ball(0.32, mat('#f1c59d', 0.68), 0, 1.56, 0, g);
  if (isChef) {
    cyl(0.28, 0.26, 0.22, 12, mat('#ffffff', 0.6), 0, 1.88, 0, g);
    ball(0.3, mat('#ffffff', 0.6), 0, 2.02, 0, g);
  } else {
    ball(0.3, mat('#593724', 0.85), 0, 1.72, -0.07, g);
  }
  ball(0.045, mDarkMetal, -0.11, 1.59, 0.28, g, false);
  ball(0.045, mDarkMetal, 0.11, 1.59, 0.28, g, false);

  const tag = makeSprite(name, 1.9, g, 0, 2.38, 0);
  const emote = makeSprite('❤️', 1.5, g, 0, 3.0, 0);
  emote.visible = false;

  g.u = {
    legs: [legL, legR], arms: [armL, armR], body, tag, emote, handItems, last: g.position.clone(),
    setHold: k => { for (const key in handItems) handItems[key].visible = (key === k); }
  };
  return g;
}

function animateWalk(g, moving, carrying, t) {
  const s = moving ? Math.sin(t * 11) * 0.65 : 0;
  g.u.legs[0].rotation.x = s;
  g.u.legs[1].rotation.x = -s;
  if (carrying) {
    g.u.arms[0].rotation.x = -1.25;
    g.u.arms[1].rotation.x = -1.25;
  } else {
    g.u.arms[0].rotation.x = -s * 0.7;
    g.u.arms[1].rotation.x = s * 0.7;
  }
}

const players = [
  makePerson(COLORS[cfg.color], cfg.name, true),
  makePerson(COLORS[1], 'Hráč 2', true)
];
players[0].position.set(-1.2, 0, 2.5);
players[1].position.set(1.2, 0, 2.5);
players[1].visible = false;

const waiter = makePerson('#2c3340', 'AI Čašník', false);
const cook = makePerson('#f4f4f6', 'AI Kuchár', true);

/* --- STOLY S 3D JEDLOM --- */
function makeChair(parent, x, z, rotY) {
  const c = grp(x, z, parent); c.rotation.y = rotY;
  box(0.56, 0.08, 0.54, mat('#3b627a', 0.72), 0, 0.44, 0, c);
  box(0.54, 0.52, 0.08, mat('#3b627a', 0.72), 0, 0.72, -0.23, c);
  for (const lx of [-0.22, 0.22]) for (const lz of [-0.2, 0.2]) cyl(0.035, 0.035, 0.44, 6, mat('#4e3220', 0.8), lx, 0.22, lz, c);
  return c;
}

const TP = [
  [-4.8, 1.2], [0, 1.6], [4.8, 1.2],
  [-4.8, 5.1], [0, 5.1], [4.8, 5.1],
  [11.7, 0.2], [11.7, 3.6], [11.7, 7.0]
];

const tables = TP.map(([x, z], i) => {
  const g = grp(x, z);
  cyl(0.45, 0.52, 0.08, 12, mDarkMetal, 0, 0.04, 0, g);
  cyl(0.09, 0.1, 0.78, 10, mDarkMetal, 0, 0.44, 0, g);
  cyl(0.86, 0.86, 0.09, 18, mat('#a87046', 0.65), 0, 0.85, 0, g);
  cyl(0.62, 0.64, 0.03, 16, mat('#faf5ee', 0.78), 0, 0.905, 0, g);
  cyl(0.08, 0.06, 0.18, 8, mat('#e8eef2', 0.2), 0, 0.99, 0, g);
  ball(0.11, mat('#e86c88', 0.7), 0, 1.12, 0, g);
  makeChair(g, 0, -1.12, 0);
  makeChair(g, 0, 1.12, Math.PI);

  const cash = grp(0.25, 0.2, g);
  box(0.44, 0.12, 0.26, mat('#4cd160', 0.55), 0, 0.97, 0, cash);
  box(0.38, 0.08, 0.22, mat('#3fb550', 0.55), 0.04, 1.04, -0.02, cash);

  const mess = grp(0, 0, g);
  for (let m = 0; m < 4; m++) ball(0.085, mat('#9e8f7c', 0.85), Math.cos(m * 1.6) * 0.42, 0.94, Math.sin(m * 1.6) * 0.42, mess);

  // Skutočné 3D jedlá na stole počas jedenia
  const plates = {};
  for (const f of FOOD) {
    const pm = makeItemMesh(f);
    pm.position.set(0, 0.92, -0.45);
    pm.visible = false;
    g.add(pm);
    plates[f] = pm;
  }

  const ask = makeSprite('', 2.0, g, 0, 2.55, 0);
  const cust = makePerson(COLORS[(i * 2 + 1) % COLORS.length], '', false);
  return { g, cash, mess, plates, ask, c: cust };
});

/* --- PARA NAD GRILOM --- */
const steam = Array.from({ length: 10 }, (_, i) => {
  const s = ball(0.12, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4 }), -6, 1.3, -7, scene, false);
  s.userData.phase = i * 0.35; return s;
});

function seatCustomer(g){g.position.y=-.12;g.u.legs.forEach(l=>l.rotation.x=-Math.PI/2);g.u.arms.forEach(a=>a.rotation.x=-.58);}
