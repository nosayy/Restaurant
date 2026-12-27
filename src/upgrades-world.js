/* --- UPGRADY --- */
const G = {};
for (const k of ['terrace', 'storage', 'appl', 'plants', 'lights', 'sign', 'fountain']) {
  G[k] = grp(); G[k].visible = false; G[k].userData.pop = 1;
}
box(7.2, 0.14, 10.2, new THREE.MeshStandardMaterial({ map: makeTex('#c48f62', 'wood', 3, 4), roughness: 0.72 }), 11.7, 0.0, 3.5, G.terrace);
for (const x of [8.5, 15.0]) for (const z of [-1.2, 8.2]) box(0.24, 3.1, 0.24, mat('#f7f5f0', 0.7), x, 1.55, z, G.terrace);
for (let z = -1.2; z <= 8.2; z += 1.15) box(6.8, 0.14, 0.2, mat('#f7f5f0', 0.7), 11.75, 3.1, z, G.terrace);
for (let i = 0; i < 24; i++) ball(0.11, mLampBulb, 8.75 + (i % 8) * 0.86, 2.86, [0.2, 3.6, 7.0][Math.floor(i / 8)], G.lights, false);
for (const [x, z] of [[-7.2, 7.1], [7.2, 7.1], [-7.2, 0.4], [7.2, -1.0], [-2.7, 9.1], [2.7, 9.1]]) {
  cyl(0.32, 0.24, 0.52, 10, mat('#b5623c', 0.8), x, 0.26, z, G.plants);
  ball(0.46, mat('#3b9952', 0.85), x, 0.85, z, G.plants);
  ball(0.28, mat('#59b86c', 0.85), x + 0.18, 1.12, z, G.plants);
}
box(9.2, 1.3, 0.34, mat('#5c243c', 0.45, 0.3), 0, 4.15, 7.9, G.sign);
makeSprite('★ BISTRO VO DVOCH ★', 8.4, G.sign, 0, 4.15, 8.15);
cyl(1.6, 1.75, 0.52, 16, mat('#b0b5bd', 0.7), -12, 0.26, 2.5, G.fountain);
cyl(1.35, 1.35, 0.08, 16, mat('#4cb7eb', 0.15, 0.2), -12, 0.54, 2.5, G.fountain);
cyl(0.22, 0.32, 1.4, 12, mat('#b0b5bd', 0.7), -12, 1.0, 2.5, G.fountain);
ball(0.36, mat('#92dcff', 0.15, 0.1), -12, 1.9, 2.5, G.fountain);
for (let i = 0; i < 6; i++) box(0.62, 0.48, 0.62, mat('#c99a5b', 0.82), -7.1 + i * 0.72, 0.24 + (i % 2) * 0.48, -10.1, G.storage);
box(1.96, 0.12, 1.3, mat('#f0b53a', 0.25, 0.8), -6, 1.02, -7, G.appl);
box(1.8, 0.12, 1.4, mat('#f0b53a', 0.25, 0.8), -3, 1.96, -7.05, G.appl);

// Discrete recessed pavement markers: one per nearby physical upgrade.
// Completed markers disappear; secondary requirements only appear once relevant.
const padVisuals=Object.entries(PADS).map(([key,[x,z]])=>{
 const group=grp(x,z);
 const surf=box(1.48,.018,1.35,mat('#536061',.92),0,.085,0,group,false);
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=320;
 const texture=new THREE.CanvasTexture(canvas);
 const top=new THREE.Mesh(new THREE.PlaneGeometry(1.43,1.3),new THREE.MeshBasicMaterial({map:texture}));
 top.rotation.x=-Math.PI/2;top.position.y=.101;group.add(top);
 return {key,group,canvas,texture,status:''};
});
const padNames={tables:'STÔL',terrace:'TERASA',storage:'SKLAD',appl:'SPOTREBIČE',speed:'POHYB',waiter:'ČAŠNÍK',cook:'KUCHÁR',plants:'ZELEŇ',lights:'SVETLÁ',sign:'NÁPIS',fountain:'FONTÁNA',brand:'ROZVOJ',annex:'JEDÁLEŇ',parking:'PARKOVISKO',bakery:'PEKÁREŇ',baker:'PEKÁR',cleaner:'UPRATOVAČ',service:'SERVIS',recycling:'RECYKLÁCIA',takeaway:'SO SEBOU',delivery:'DONÁŠKA',drive:'DRIVE-THRU'};
function padDescription(k){
 const u=UP[k],level=S.up[k];
 return S.builds[k]?'Výstavba '+Math.ceil(S.builds[k])+' s':level>=u[3]?'Postavené':upLocked(k)?'Reputácia '+u[4]:upPrice(k).toLocaleString('sk-SK')+' €';
}
function renderPads(){
 for(const p of padVisuals){
  const k=p.key,u=UP[k],level=S.up[k];
  p.group.visible=padVisible(k)&&mode==='play'&&padDistance(k,players[me].position)<9.5;
  if(!p.group.visible)continue;
  const label=padDescription(k),afford=canBuy(k),locked=upLocked(k);
  const status=[level,label,afford,locked].join('|');if(status===p.status)continue;p.status=status;
  const g=p.canvas.getContext('2d');g.fillStyle=afford?'#334b43':'#404b4b';g.fillRect(0,0,384,320);
  g.strokeStyle=afford?'#b8d5b9':'#8c9794';g.lineWidth=7;g.strokeRect(12,12,360,296);
  g.textAlign='center';g.fillStyle=afford?'#c9e6cd':'#b8c2bd';g.font='bold 46px system-ui';g.fillText('+',192,83);
  g.fillStyle='#f0eee3';g.font='bold 32px system-ui';g.fillText(padNames[k],192,150);
  g.fillStyle=afford?'#e1d3a9':'#bec5c1';g.font='bold 29px system-ui';g.fillText(label,192,209);
  g.fillStyle='#a5b1ad';g.font='24px system-ui';g.fillText(u[3]===Infinity?'Úroveň '+level:u[3]>1?level+' / '+u[3]:'',192,267);
  p.texture.needsUpdate=true;
 }
}

// Visible equipment for purchased preventive service and recycling.
const serviceGroup=G.service=grp();serviceGroup.visible=false;serviceGroup.userData.pop=1;
box(.19,.62,.65,mat('#286b72',.6),7.8,2.1,-4,serviceGroup);
box(.06,.3,.44,mDarkMetal,7.66,2.1,-4,serviceGroup);
const recycleGroup=G.recycling=grp();recycleGroup.visible=false;recycleGroup.userData.pop=1;
for(const [x,color] of [[1.7,'#c8af39'],[2.7,'#3b83b2']]){
 box(.58,.8,.58,mat(color,.7),x,.4,-13.1,recycleGroup);
 box(.64,.1,.64,mDarkMetal,x,.84,-13.1,recycleGroup);
}
makeSprite('RECYKLÁCIA',2.2,recycleGroup,2.2,1.35,-13.1);
