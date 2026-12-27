/* --- 3D SVET --- */
box(80, 0.3, 70, new THREE.MeshStandardMaterial({ map: makeTex('#879d70', 'grass', 18, 16), roughness: 0.95 }), 0, -0.32, 0, scene, false);
box(80, 0.12, 4.2, new THREE.MeshStandardMaterial({ map: makeTex('#d6d1c4', 'tile', 26, 2), roughness: 0.82 }), 0, -0.06, 11.2, scene, false);
box(80, 0.12, 5.4, new THREE.MeshStandardMaterial({ map: makeTex('#52585b', 'plain', 20, 2), roughness: 0.9 }), 0, -0.08, 16.0, scene, false);
box(10,.12,7.6,new THREE.MeshStandardMaterial({map:makeTex('#bbb8a9','tile',5,4),roughness:.88}),-14.5,-.06,9.5,scene,false);
for (let i = -34; i <= 34; i += 4.5) box(2.0, 0.03, 0.18, '#f0f0f0', i, -0.01, 16.0, scene, false);
// West pedestrian plaza replaces the old crowded parking-like upgrade yard.

box(16.2, 0.16, 10.2, mWoodFloor, 0, -0.02, 3, scene, false);
box(16.2, 0.16, 6.2, mKitchenTile, 0, -0.02, -5, scene, false);
box(16.2, 0.12, 7.2, new THREE.MeshStandardMaterial({ map: makeTex('#8c867e', 'tile', 6, 3), roughness: 0.88 }), 0, -0.04, -11.6, scene, false);
box(16.6, 0.25, 16.6, mat('#706a64', 0.9), 0, -0.20, 0, scene, false);

const walls = [];
function addWall(x1, z1, x2, z2, h, material, collide = true) {
  const w = Math.abs(x2 - x1) || 0.28, d = Math.abs(z2 - z1) || 0.28;
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  if (collide) walls.push([cx - w / 2 - 0.34, cz - d / 2 - 0.34, cx + w / 2 + 0.34, cz + d / 2 + 0.34]);
  return box(w, h, d, material, cx, h / 2, cz);
}

addWall(-8, -8, -8, 8, 2.2, mWallPlaster);
box(0.32, 0.8, 16.2, mat('#6b5b49',0.8), -8, 0.4, 0);
addWall(-8, -8, 5.2, -8, 2.6, mWallPlaster);
box(13.4, 0.8, 0.32, mat('#6b5b49',0.8), -1.4, 0.4, -8);

// Predná fasáda s rozsvietiteľnými oknami (mGlowWin)
addWall(-8, 8, -1.6, 8, 0.85, mWallPlaster);
addWall(1.6, 8, 8, 8, 0.85, mWallPlaster);
box(6.4, 1.8, 0.12, mGlowWin, -4.8, 1.75, 8, scene, false);
box(6.4, 1.8, 0.12, mGlowWin, 4.8, 1.75, 8, scene, false);
for (const x of [-8, -5.8, -3.7, -1.6, 1.6, 3.7, 5.8, 8]) box(0.28, 3.1, 0.34, mat('#344b43',.68), x, 1.55, 8);
box(16.8, 0.32, 0.46, mat('#344b43',.68), 0, 3.15, 8);
box(0.46, 0.32, 16.6, mat('#344b43',.68), -8, 3.15, 0);
box(0.46, 0.32, 16.6, mat('#344b43',.68), 8, 3.15, 0);

// Pravá stena so širším priechodom na terasu
addWall(8, -8, 8, 1.3, 1.2, mWallPlaster);
addWall(8, 5.7, 8, 8, 1.2, mWallPlaster);
const terraceDoor = box(0.28, 1.3, 4.4, mat('#8a5a3b', 0.7), 8, 0.65, 3.5);

// Výdajný pult + viditeľné hotové jedlá (S.ready)
addWall(-6.2, -2, 4.2, -2, 1.0, mat('#536b5f',.68));
box(10.6, 0.12, 0.72, mat('#f0eae0', 0.35, 0.08), -1, 1.06, -2);
box(0.8, 0.4, 0.55, mDarkMetal, 3.1, 1.32, -2);
box(0.6, 0.32, 0.06, mat('#1f262c', 0.2), 3.1, 1.68, -1.85);
box(0.5, 0.24, 0.02, mat('#6de89c', 0.4), 3.1, 1.68, -1.81);

const readyMeshes = FOOD.map((f, i) => {
  const m = makeItemMesh(f);
  m.position.set(-4.5 + i * 1.4, 1.13, -2);
  m.visible = false;
  scene.add(m);
  return m;
});

// Markíza
for (let i = 0; i < 8; i++) {
  const s = box(0.62, 0.08, 1.7, mat(i % 2 === 0 ? '#416357' : '#e5dec7', 0.8), -2.18 + i * 0.62, 3.05, 8.85);
  s.rotation.x = 0.28;
}
box(3.4, 0.22, 0.3, mat('#344b43',.68), 0, 2.75, 8);
box(0.18, 2.6, 0.2, mat('#6f472c', 0.7), -1.55, 1.3, 8.15);
box(0.18, 2.6, 0.2, mat('#6f472c', 0.7), 1.55, 1.3, 8.15);

// Kuchyňa
box(1.9, 1.0, 1.25, mSteel, -6, 0.5, -7);
box(1.6, 0.14, 0.9, mDarkMetal, -6, 1.06, -7);
for (let i = 0; i < 5; i++) box(0.08, 0.06, 0.86, mat('#1c1e22', 0.5, 0.7), -6.56 + i * 0.28, 1.15, -7);
cyl(0.16, 0.16, 0.07, 10, mat('#592d19', 0.8), -6.35, 1.22, -7.1);
cyl(0.16, 0.16, 0.07, 10, mat('#592d19', 0.8), -5.85, 1.22, -6.9);
box(2.0, 0.35, 1.1, mSteel, -6, 2.95, -7.1);
cyl(0.22, 0.22, 1.2, 10, mSteel, -6, 3.65, -7.1);

box(2.0, 1.05, 1.55, mBrick, -3, 0.52, -7);
box(1.7, 0.9, 1.35, mBrick, -3, 1.48, -7.05);
const ovenGlow = box(0.86, 0.42, 0.12, mFire, -3, 1.36, -6.32);
cyl(0.18, 0.18, 1.3, 10, mDarkMetal, -3, 2.55, -7.2);

box(1.7, 1.0, 1.15, mat('#584438', 0.7), 0, 0.5, -7);
box(1.76, 0.08, 1.2, mSteel, 0, 1.04, -7);
const coffeeMachine = grp(0, -7);
box(0.95, 0.62, 0.58, mat('#c0392b', 0.32, 0.4), 0, 1.38, 0, coffeeMachine);
box(0.98, 0.12, 0.62, mSteel, 0, 1.72, 0, coffeeMachine);
box(0.7, 0.3, 0.08, mDarkMetal, 0, 1.28, 0.28, coffeeMachine);
cyl(0.08, 0.06, 0.12, 8, mat('#ffffff', 0.3), -0.2, 1.14, 0.38, coffeeMachine);
cyl(0.08, 0.06, 0.12, 8, mat('#ffffff', 0.3), 0.18, 1.14, 0.38, coffeeMachine);
const coffeeWarn = makeSprite('⚠️', 1.4, scene, 0, 2.5, -7); coffeeWarn.visible = false;

box(1.5, 2.55, 1.05, mSteel, 3, 1.28, -7);
box(1.42, 1.2, 0.06, mat('#eef4f7', 0.25, 0.3), 3, 1.88, -6.45);
box(1.42, 1.15, 0.06, mat('#eef4f7', 0.25, 0.3), 3, 0.64, -6.45);
box(0.06, 0.55, 0.08, mDarkMetal, 3.55, 1.8, -6.38);
box(0.06, 0.45, 0.08, mDarkMetal, 3.55, 0.72, -6.38);
const stockWarn = makeSprite('📦!', 1.4, scene, 3, 3.1, -6.6); stockWarn.visible = false;

// Kôš + vizuálny odpad keď je plný
cyl(0.42, 0.34, 0.85, 12, mat('#4b5563', 0.55, 0.4), -7, 0.42, -4);
cyl(0.45, 0.45, 0.08, 12, mDarkMetal, -7, 0.87, -4);
const binPile = grp(-7, -4);
for (let i = 0; i < 3; i++) ball(0.18, mat('#2d3748', 0.8), (i-1)*0.16, 1.02 + (i%2)*0.12, (i%2)*0.1-0.05, binPile);
binPile.visible = false;

const breakerBox = box(0.28, 0.95, 0.68, mat('#d1d5db', 0.4, 0.4), 7.82, 1.3, -4);
const breakerLed = ball(0.09, mat('#22c55e', 0.3), 7.64, 1.55, -4);
const breakerWarn = makeSprite('⚡', 1.4, scene, 7.2, 2.35, -4); breakerWarn.visible = false;

// Sklad, kontajner, dodávka
for (let y = 0; y < 3; y++) {
  box(2.8, 0.1, 0.95, mat('#8a5a3b', 0.75), -4, 0.32 + y * 0.72, -12.6);
  for (let i = 0; i < 3; i++) box(0.62, 0.46, 0.62, mat('#c99a5b', 0.85), -4.85 + i * 0.85, 0.6 + y * 0.72, -12.6);
}
for (const x of [-5.3, -2.7]) box(0.12, 2.2, 0.9, mDarkMetal, x, 1.1, -12.6);
box(2.5, 1.35, 1.35, mat('#2f7d55', 0.65, 0.2), 4, 0.68, -12.6);
box(2.6, 0.14, 1.45, mDarkMetal, 4, 1.4, -12.6);

const van = grp(-14, -12.6);
box(3.2, 1.65, 1.8, mat('#f4f1e8', 0.45, 0.1), 0, 1.15, 0, van);
box(1.15, 1.25, 1.76, mat('#e8734a', 0.45, 0.15), 2.15, 0.95, 0, van);
box(0.08, 0.65, 1.5, mGlowWin, 2.72, 1.18, 0, van);
for (const x of [-1.0, 1.85]) for (const z of [-0.9, 0.9]) {
  cyl(0.38, 0.38, 0.24, 12, mDarkMetal, x, 0.38, z, van).rotation.x = Math.PI / 2;
}

for (const x of [-18, -8.5, 8.5, 18.5]) {
  cyl(0.09, 0.12, 3.6, 8, mDarkMetal, x, 1.8, 12.6);
  ball(0.28, mLampBulb, x, 3.7, 12.6);
}
function addTree(x, z, s = 1) {
  const t = grp(x, z);
  cyl(0.18 * s, 0.26 * s, 1.6 * s, 8, mat('#724c32', 0.9), 0, 0.8 * s, 0, t);
  ball(1.15 * s, mat('#448545', 0.88), 0, 2.2 * s, 0, t);
  ball(0.8 * s, mat('#599e53', 0.88), 0.55 * s, 2.6 * s, 0.35 * s, t);
  ball(0.75 * s, mat('#3b753d', 0.88), -0.5 * s, 2.5 * s, -0.3 * s, t);
}
[[-20, -6, 1.1], [-12, -16, 1.0], [12.5, -15, 1.2], [20, -9, 1.1], [30, 2, 1.0], [-20, 4, 1.2]].forEach(a => addTree(...a));
for (let x = -18; x <= 20; x += 2.2) box(2.1, 0.9, 0.8, mat('#3f7841', 0.9), x, 0.45, -16.5);

// Architectural finish: clear cutaway interior, timber trims, glazing and entrance plinth.
box(3.2,.06,1.25,mat('#726c62',.9),0,.035,8.65,scene,false);
const baseSign=grp();
box(4.5,.66,.25,mat('#294b43',.65),0,3.55,8.02,baseSign);
makeSign('BISTRO',4.24,.54,0,3.55,8.16,baseSign);
for(const x of [-4.8,4.8]){
 box(6.42,.13,.22,mat('#4b382d',.72),x,2.52,8.05);
 box(6.42,.14,.22,mat('#4b382d',.72),x,.9,8.05);
 box(.11,1.7,.22,mat('#4b382d',.72),x,1.72,8.05);
}
for(const x of [-7.1,7.1]){
 box(.8,.52,.78,mat('#6a675e',.85),x,.26,8.85);
 for(const d of [-.21,.2])ball(.32,mat('#4f7852',.9),x+d,.75,8.85,scene,false);
}
box(9.4,.05,4.0,mat('#c5b7a3',.9),-11.05,.012,10.6,scene,false);

makeSprite('DODÁVKY · 32 €',2.8,scene,-4,2.7,-12.6);
makeSprite('VÝDAJ JEDÁL',2.6,scene,-1,2.05,-2);

// The bistro has a continuous, coherent pedestrian network from the first day.
const pathMat=new THREE.MeshStandardMaterial({map:makeTex('#cdc8bb','tile',8,3),roughness:.86});
box(3.0,.07,17.4,pathMat,-9.6,.005,.4,scene,false);
box(8.8,.07,3.8,pathMat,-13,.008,6.1,scene,false);
box(2.4,.07,8.35,pathMat,6.1,.006,-10,scene,false);
box(7.5,.07,2.4,pathMat,3.4,.008,9.9,scene,false);
const brass=mat('#b4a078',.43,.55),olive=mat('#536b5f',.67),ivory=mat('#f2f0e5',.7);
for(let z=-6.8;z<=6.8;z+=2.7){
 box(.1,1.12,.08,brass,-7.77,.67,z,scene,false);
}
for(const x of [-4.8,0,4.8]){
 // Pendant fixture high over the dining area; no extra per-table point lights.
 cyl(.035,.035,.6,8,brass,x,2.9,1.4,scene,false);
 cyl(.44,.16,.29,18,olive,x,2.52,1.4,scene);
 cyl(.35,.34,.035,18,mLampBulb,x,2.36,1.4,scene,false);
}
// Copper trim and individual counter panels give the kitchen a distinct identity.
for(let x=-5.85;x<=3.9;x+=1.2)box(.055,.81,.045,brass,x,.48,-1.62,scene,false);
box(10.65,.065,.09,brass,-1,1.06,-1.57,scene,false);
box(2.6,.72,.10,olive,-5.7,2.25,-7.8,scene,false);
makeSprite('KUCHYŇA',2.3,scene,-5.7,2.25,-7.65);
box(2.5,.72,.1,olive,1.15,2.25,-7.8,scene,false);
makeSprite('KÁVA',1.8,scene,1.15,2.25,-7.65);
for(const [x,z] of [[-7.25,4.2],[7.25,1.7],[-7.3,-1.0]]){
 cyl(.29,.23,.46,16,ivory,x,.23,z,scene);
 ball(.35,mat('#647d53',.85),x,.65,z,scene,false);
 ball(.23,mat('#819b61',.85),x-.12,.87,z,scene,false);
}
