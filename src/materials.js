/* --- TEXTÚRY & MATERIÁLY --- */
function makeTex(base, type = 'plain', rx = 4, ry = 4) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  if(type==='wood'){
    // Offset plank joints, restrained grain and narrow dark seams.
    for(let y=0;y<256;y+=32){
      const offset=(y/32%3)*49;
      g.fillStyle='rgba(30,18,8,.13)';g.fillRect(0,y,256,2);
      for(let x=-offset;x<256;x+=112){
       g.fillStyle='rgba(255,244,209,.055)';g.fillRect(x+2,y+2,110,29);
       g.fillStyle='rgba(38,23,11,.16)';g.fillRect(x,y+2,1.5,30);
       for(let n=0;n<12;n++){const q=(n*31+y*7+x*3)%100;g.fillStyle=n%2?'rgba(255,255,255,.025)':'rgba(24,16,8,.035)';g.fillRect(x+q,y+4+(n*7)%23,24,1);}
      }
    }
  } else if(type==='tile'){
    for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){
      g.fillStyle=(x+y)%128===0?'rgba(255,255,255,.065)':'rgba(36,45,38,.04)';g.fillRect(x,y,64,64);
      g.strokeStyle='rgba(81,84,76,.18)';g.lineWidth=1.5;g.strokeRect(x+.75,y+.75,62.5,62.5);
    }
  } else if (type === 'brick') {
    for (let y = 0; y < 256; y += 32) {
      const off = (y / 32) % 2 ? 32 : 0;
      for (let x = -32; x < 256; x += 64) {
        g.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.09)';
        g.fillRect(x + off + 2, y + 2, 60, 28);
      }
    }
  } else if (type === 'grass') {
    for (let i = 0; i < 900; i++) {
      g.fillStyle = i % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
      g.fillRect(Math.random() * 256, Math.random() * 256, 3, 7);
    }
  } else {
    for (let i = 0; i < 600; i++) {
      g.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
      g.fillRect(Math.random() * 256, Math.random() * 256, 4, 4);
    }
  }
  const t = new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t;
}

const matCache = {};
function mat(color, rough = 0.78, metal = 0.05) {
  if (color && color.isMaterial) return color;
  const key = `${color}_${rough}_${metal}`;
  if (!matCache[key]) matCache[key] = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  return matCache[key];
}
function addMesh(geo, material, x, y, z, parent = scene, cast = true) {
  const m = new THREE.Mesh(geo, material && material.isMaterial ? material : mat(material));
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
}
// Geometry is reused by shape/dimensions; instances keep their own transform.
const geometries=new Map();
function cachedGeo(key,factory){if(!geometries.has(key))geometries.set(key,factory());return geometries.get(key);}
const box=(w,h,d,m,x,y,z,p=scene,c=true)=>addMesh(cachedGeo('b:'+w+','+h+','+d,()=>new THREE.BoxGeometry(w,h,d)),m,x,y,z,p,c);
const cyl=(rt,rb,h,seg,m,x,y,z,p=scene,c=true)=>addMesh(cachedGeo('c:'+rt+','+rb+','+h+','+seg,()=>new THREE.CylinderGeometry(rt,rb,h,seg)),m,x,y,z,p,c);
const ball=(r,m,x,y,z,p=scene,c=true)=>addMesh(cachedGeo('s:'+r,()=>new THREE.SphereGeometry(r,16,12)),m,x,y,z,p,c);
const grp = (x = 0, z = 0, p = scene) => { const g = new THREE.Group(); g.position.set(x, 0, z); p.add(g); return g; };

function makeSprite(text, scaleW = 1.8, parent = scene, x = 0, y = 2.2, z = 0) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const tex = new THREE.CanvasTexture(c); tex.encoding=THREE.sRGBEncoding;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true,toneMapped:false }));
  s.scale.set(scaleW, scaleW / 4, 1); s.position.set(x, y, z); parent.add(s);
  s.set = txt => {
    if (s._t === txt) return; s._t = txt;
    const g = c.getContext('2d'); g.clearRect(0, 0, 256, 64);
    if (!txt) { s.visible = false; return; }
    s.visible = true; g.font = 'bold '+Math.min(34,Math.floor(230/Math.max(1,txt.length)*1.6))+'px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 4; g.strokeStyle = 'rgba(20,16,26,0.9)'; g.strokeText(txt, 128, 34);
    g.fillStyle = '#fff'; g.fillText(txt, 128, 34); tex.needsUpdate = true;
  };
  s.set(text); return s;
}

// Physical signage is part of the building, not a floating name tag.
function makeSign(text,w,h,x,y,z,parent=scene){
 const c=document.createElement('canvas');c.width=1024;c.height=128;
 const g=c.getContext('2d');g.fillStyle='#244d41';g.fillRect(0,0,1024,128);
 g.strokeStyle='#c9ac70';g.lineWidth=3;g.strokeRect(12,10,1000,108);
 g.font='bold 64px Georgia, serif';g.fillStyle='#f6e5bb';g.textAlign='center';g.textBaseline='middle';g.fillText(text,512,66);
 const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
 return addMesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),x,y,z,parent,false);
}

const mSteel = new THREE.MeshStandardMaterial({ color: '#c8cfd6', roughness: 0.25, metalness: 0.85 });
const mDarkMetal = new THREE.MeshStandardMaterial({ color: '#393f48', roughness: 0.4, metalness: 0.65 });
const mWoodFloor = new THREE.MeshStandardMaterial({ map: makeTex('#bc9970', 'wood', 6, 4), roughness: 0.72, metalness: 0.02 });
const mKitchenTile = new THREE.MeshStandardMaterial({ map: makeTex('#e2e4dd', 'tile', 8, 4), roughness: 0.48, metalness: 0.05 });
const mWallPlaster = new THREE.MeshStandardMaterial({ map: makeTex('#ede5d7', 'plain', 3, 2), roughness: 0.85 });
const mBrick = new THREE.MeshStandardMaterial({ map: makeTex('#a84d38', 'brick', 2, 2), roughness: 0.88 });
const mGlowWin = new THREE.MeshStandardMaterial({ color: '#c2d8d1', emissive: '#ffbb5c', emissiveIntensity: 0.08, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.48 });
const mLampBulb = new THREE.MeshStandardMaterial({ color: '#fff6cc', emissive: '#ffcc66', emissiveIntensity: 0.1, roughness: 0.3 });
const mFire = new THREE.MeshStandardMaterial({ color: '#ff7b29', emissive: '#ff5500', emissiveIntensity: 1.4, roughness: 0.5 });

/* --- 3D MINIATÚRY JEDÁL A PREDMETOV (pre ruky, stoly a výdajný pult) --- */
function makeItemMesh(type) {
  const g = new THREE.Group();
  if (type === 'burger') {
    cyl(0.24, 0.24, 0.04, 10, mat('#f4f4f6', 0.4), 0, 0.02, 0, g); // tanier
    cyl(0.14, 0.14, 0.05, 10, mat('#e09f4c', 0.75), 0, 0.06, 0, g); // žemľa
    cyl(0.15, 0.15, 0.04, 10, mat('#592d19', 0.85), 0, 0.10, 0, g); // mäso
    cyl(0.15, 0.15, 0.02, 10, mat('#58b847', 0.8), 0, 0.13, 0, g);  // šalát
    ball(0.14, mat('#e09f4c', 0.75), 0, 0.14, 0, g).scale.y = 0.6;
  } else if (type === 'pizza') {
    cyl(0.26, 0.26, 0.03, 12, mat('#f4f4f6', 0.4), 0, 0.02, 0, g);
    cyl(0.22, 0.22, 0.04, 12, mat('#e5b25d', 0.78), 0, 0.05, 0, g);
    cyl(0.19, 0.19, 0.02, 12, mat('#d94e3b', 0.65), 0, 0.075, 0, g);
    for (let i = 0; i < 4; i++) cyl(0.035, 0.035, 0.015, 8, mat('#8f2018', 0.7), Math.cos(i*1.6)*0.09, 0.09, Math.sin(i*1.6)*0.09, g);
  } else if (type === 'coffee') {
    cyl(0.14, 0.12, 0.03, 10, mat('#f4f4f6', 0.4), 0, 0.02, 0, g);
    cyl(0.09, 0.07, 0.16, 10, mat('#ffffff', 0.3), 0, 0.10, 0, g);
    cyl(0.075, 0.075, 0.02, 10, mat('#4e2b18', 0.4), 0, 0.175, 0, g);
  } else if(type==='dough'){
    box(.43,.025,.32,mat('#ae9069',.85),0,.015,0,g);
    ball(.16,mat('#f3d9a8',.8),0,.095,0,g).scale.set(1.25,.48,.9);
  } else if(type==='croissant'){
    cyl(.24,.24,.03,14,mat('#faf4e5',.7),0,.02,0,g);
    for(let i=0;i<7;i++){const angle=(i-3)*.33;const m=ball(.08+(.04*(1-Math.abs(i-3)/3)),mat(i%2?'#b46c26':'#d9973e',.69),Math.sin(angle)*.16,.11,Math.cos(angle)*.12-.06,g);m.scale.set(.9,.65,1.1);}
  } else if(type==='tart'){
    cyl(.22,.22,.025,14,mat('#faf4e5',.7),0,.02,0,g);
    cyl(.16,.18,.08,16,mat('#bf813c',.76),0,.075,0,g);
    cyl(.14,.14,.025,16,mat('#e7c589',.65),0,.127,0,g);
    for(let i=0;i<5;i++)ball(.037,mat('#af3146',.63),Math.cos(i*1.25)*.082,.159,Math.sin(i*1.25)*.082,g);
  } else if (type === 'crate') {
    box(0.56, 0.38, 0.44, mat('#c99a5b', 0.85), 0, 0.19, 0, g);
    box(0.58, 0.06, 0.08, mat('#8a5a3b', 0.8), 0, 0.39, 0, g);
  } else if (type === 'trash') {
    ball(0.24, mat('#374151', 0.7), 0, 0.22, 0, g).scale.set(1, 1.2, 1);
    cyl(0.08, 0.12, 0.1, 8, mat('#1f2937', 0.7), 0, 0.48, 0, g);
  }
  return g;
}
