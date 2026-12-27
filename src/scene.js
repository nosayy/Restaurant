if(typeof THREE==='undefined'){ $('menu').textContent='3D knižnica sa nenačítala. Skús obnoviť stránku.';throw new Error('Three.js unavailable'); }
const V = THREE.Vector3;
/* --- THREE.JS SCÉNA A OSVETLENIE --- */
const renderer = (()=>{try{return new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}catch(e){$('menu').textContent='WebGL nie je dostupné. Otvor hru v prehliadači s podporou WebGL.';throw e;}})();
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
renderer.shadowMap.enabled = !!cfg.shadow;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#a6d8f5');
scene.fog = new THREE.FogExp2('#a6d8f5', 0.013);

const cam = new THREE.PerspectiveCamera(43, window.innerWidth / window.innerHeight, 0.1, 130);
function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  cam.aspect = window.innerWidth / window.innerHeight;
  cam.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const hemi = new THREE.HemisphereLight(0xfff6e8, 0x798271, 0.82);
const sun = new THREE.DirectionalLight(0xffebce, 1.15);
sun.position.set(16, 26, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 70;
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24 });
sun.shadow.bias = -0.0008;
scene.add(hemi, sun);

const warmLights = [
  { pos: [-3, 3.2, -5.2], dist: 12, base: 0.55 },
  { pos: [0, 3.0, 2.5],   dist: 14, base: 0.25 },
  { pos: [0, 3.0, 9.2],   dist: 11, base: 0.20 },
  { pos: [11.7, 3.0, 3.5],dist: 12, base: 0.0 }
].map(c => {
  const l = new THREE.PointLight(0xffbe73, c.base, c.dist, 1.6);
  l.position.set(...c.pos); l.userData.base = c.base;
  scene.add(l); return l;
});
