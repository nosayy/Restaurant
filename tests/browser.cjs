const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const journey=require('./journey.cjs');
const root=path.join(__dirname,'..');
const output=path.join(root,'qa-screenshots');
fs.mkdirSync(output,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1150,height:690},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  // Browser loads the exact library version installed by CI; no external
  // signalling service is needed to exercise solo gameplay.
  const three=path.join(path.dirname(require.resolve('three')),'three.min.js');
  await page.route('https://cdnjs.cloudflare.com/**',r=>r.request().url().includes('three.js')?r.fulfill({path:three,contentType:'application/javascript'}):r.fulfill({body:'/* offline solo QA: no Peer signalling */',contentType:'application/javascript'}));
  await page.route('http://restaurant.test/**',async r=>{
   const uri=new URL(r.request().url());
   const file=path.join(root,uri.pathname==='/'?'index.html':uri.pathname);
   if(!fs.existsSync(file))return r.fulfill({status:404,body:''});
   await r.fulfill({path:file,contentType:file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':'text/html'});
  });
  await page.goto('http://restaurant.test/');
  await page.waitForSelector('#solo',{timeout:30000});
  await page.screenshot({path:path.join(output,'01-menu.png')});
  await page.click('#solo');
  await page.waitForFunction(()=>mode==='play'&&renderer.info.render.calls>0);
  assert.equal(await page.evaluate(()=>THREE.REVISION),'128');
  const before=await page.evaluate(()=>players[0].position.x);
  await page.keyboard.down('d');
  try{await page.waitForFunction(x=>players[0].position.x>x+.12,before,{timeout:15000});}finally{await page.keyboard.up('d');}
  await page.evaluate(()=>{cfg.sound=0;});
  await page.screenshot({path:path.join(output,'02-start.png')});
  const result=await page.evaluate(journey);
  console.log('Browser fresh-world journey:',JSON.stringify(result));
  assert.ok(result.served>=10,JSON.stringify(result));assert.equal(result.active,3);assert.ok(result.money>120);
  await page.screenshot({path:path.join(output,'03-after-service.png')});
  await page.click('#pause');await page.waitForSelector('#resume');await page.click('#resume');
  const savedMoney=await page.evaluate(()=>{store(1);return S.money;});
  await page.setViewportSize({width:844,height:390});await page.reload();
  await page.waitForSelector('#solo');await page.click('#solo');
  assert.equal(await page.evaluate(()=>S.money),savedMoney);
  await page.screenshot({path:path.join(output,'04-mobile.png')});
  // Separate late-game visual QA, not counted as legit earned progression.
  await page.evaluate(()=>{for(const k of Object.keys(UP))if(Number.isFinite(UP[k][3]))S.up[k]=UP[k][3];players[0].position.set(0,0,9);});
  await page.waitForFunction(()=>G.drive.visible&&G.bakery.visible);
  await page.screenshot({path:path.join(output,'05-expanded.png')});
  assert.deepEqual(errors,[]);
  console.log('Real WebGL browser QA passed. Screenshot artifacts saved.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
