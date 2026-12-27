// Bakery on the existing northeast parcel, with a west entrance from the rear yard.
const bakeryWalls=[],bakeryObstacles=[[11,-12.1],[13.8,-12.1],[16.65,-8.5]];
const bakery=G.bakery=grp();bakery.visible=false;bakery.userData.pop=1;
function bakeryWall(x1,z1,x2,z2,h){
 const w=Math.abs(x2-x1)||.26,d=Math.abs(z2-z1)||.26,x=(x1+x2)/2,z=(z1+z2)/2;
 bakeryWalls.push([x-w/2-.34,z-d/2-.34,x+w/2+.34,z+d/2+.34]);
 box(w,h,d,mWallPlaster,x,h/2,z,bakery);
 if(h<1.2)box(w,1.35,d,mGlowWin,x,1.7,z,bakery,false);
}
box(8.15,.16,9.1,mKitchenTile,13,-.02,-8,bakery,false);
bakeryWall(9,-12.5,17,-12.5,2.4);bakeryWall(17,-12.5,17,-3.5,1.05);
bakeryWall(9,-3.5,17,-3.5,.9);bakeryWall(9,-12.5,9,-11.7,2.2);bakeryWall(9,-8.4,9,-3.5,2.2);
box(.42,.28,9.25,trim,9,3,-8,bakery);
box(8.2,.3,.38,trim,13,3,-3.5,bakery);
box(3.2,.08,1.6,stone,8.5,.02,-10.05,bakery,false);
box(.25,.78,3.8,trim,8.98,3.1,-10.05,bakery);
const signBakery=makeSprite('PEKÁREŇ',3.3,bakery,8.7,3.17,-10.05);
box(2.2,.93,.95,timber,11,.465,-12.07,bakery);
box(2.23,.1,1.02,mSteel,11,.98,-12.07,bakery);
ball(.22,mat('#eed4a7',.8),10.75,1.12,-12.05,bakery).scale.y=.5;
cyl(.075,.075,.68,10,timber,11.42,1.11,-12.12,bakery).rotation.z=Math.PI/2;
function pastryOven(x,z,rot){
 const g=grp(x,z,bakery);g.rotation.y=rot;
 box(1.28,1.62,1.0,mSteel,0,.81,0,g);
 box(1.1,.77,.07,mDarkMetal,0,.92,.53,g);
 box(.93,.57,.055,mFire,0,.92,.58,g,false);
 box(.73,.09,.1,timber,0,1.27,.64,g);
 for(const a of [-.38,.38])ball(.065,mLampBulb,a,1.49,.54,g,false);
}
pastryOven(13.8,-12.1,0);pastryOven(16.65,-8.5,-Math.PI/2);
makeSprite('CESTO',1.8,bakery,11,1.95,-12);
makeSprite('CROISSANT',2.2,bakery,13.8,2.25,-12);
makeSprite('KOLÁČ',1.8,bakery,16.3,2.25,-8.5);
for(const [x,z] of [[11,-5.5],[14,-5.5]]){box(1.6,1.0,.62,timber,x,.5,z,bakery);box(1.65,.08,.67,mSteel,x,1.03,z,bakery);}
bakeryObstacles.push([11,-5.5],[14,-5.5]);
