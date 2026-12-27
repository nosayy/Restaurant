// Drive-through occupies its own connected east plot. Car path remains separate
// from the player's walkway; the host controls arrival/departure phase.
const driveGroup=G.drive=grp();driveGroup.visible=false;driveGroup.userData.pop=1;
const asphalt=mat('#41464b',.92),driveTrim=mat('#2c5650',.7),lineMat=mat('#eee8cf',.84);
box(10,.12,3,asphalt,23.5,-.025,13,driveGroup,false);
box(3,.12,5,asphalt,27.05,-.025,14.4,driveGroup,false);
box(3,.12,5,asphalt,19.95,-.025,14.4,driveGroup,false);
box(9.7,.08,3.55,mKitchenTile,23.1,.005,9.3,driveGroup,false);
box(9.5,.18,.22,stone,23.6,.09,11.38,driveGroup,false);
for(const x of [20.6,23.5,26.4]){
 box(.1,.025,.75,lineMat,x,.05,12.9,driveGroup,false).rotation.y=Math.PI/4;
 box(.1,.025,.75,lineMat,x,.05,12.9,driveGroup,false).rotation.y=-Math.PI/4;
}
box(3.2,1.3,1.55,driveTrim,22,.65,10,driveGroup);
box(3.25,.12,1.65,mSteel,22,1.33,10,driveGroup);
for(const x of [20.53,23.47])box(.2,2.65,.2,driveTrim,x,1.325,10.48,driveGroup);
box(3.5,.19,1.9,driveTrim,22,2.7,10,driveGroup);
box(2.4,.74,.1,mGlowWin,22,1.84,10.8,driveGroup,false);
box(2.45,.12,.43,mSteel,22,1.39,10.95,driveGroup);
makeSprite('DRIVE-THROUGH',3.3,driveGroup,22,3.1,10.4);
const driveAsk=makeSprite('',2.6,driveGroup,22,2.1,8.9);
const driveCar=car('#b59b67');driveCar.visible=false;
// Use a length-parameterized route so a car travels at a steady speed along each leg.
function drivePath(points,t){
 t=Math.max(0,Math.min(1,t));
 const lengths=points.slice(1).map((b,i)=>Math.hypot(b[0]-points[i][0],b[1]-points[i][1]));
 let d=t*lengths.reduce((a,b)=>a+b,0);
 for(let i=0;i<lengths.length;i++){
  const a=points[i],b=points[i+1],len=lengths[i];
  if(d<=len||i===lengths.length-1){const p=Math.min(1,d/len);return {x:a[0]+(b[0]-a[0])*p,z:a[1]+(b[1]-a[1])*p,rot:Math.atan2(b[0]-a[0],b[1]-a[1])};}
  d-=len;
 }
}
function renderDriveThrough(){
 const c=S.channels.drive,o=c.order;
 driveCar.visible=!!(S.up.drive&&(o||c.departure>0));
 if(o){
  const p=drivePath([[27.05,16],[27.05,13],[22,13]],1-c.arrival/CHANNELS.drive.arrival);
  driveCar.position.set(p.x,0,p.z);driveCar.rotation.y=p.rot;
  driveAsk.set(c.arrival>0?'PRICHÁDZA':ICONS[o.f]+' '+Math.ceil(o.wait)+'s');
 }else if(c.departure>0){
  const p=drivePath([[22,13],[19.95,13],[19.95,16]],1-c.departure/CHANNELS.drive.departure);
  driveCar.position.set(p.x,0,p.z);driveCar.rotation.y=p.rot;driveAsk.set('');
 }else driveAsk.set('');
}
