// Permanent adjacent plots. Finished structures and construction sites are distinct.
const annexWalls=[];
const annex=G.annex=grp();annex.visible=false;annex.userData.pop=1;
const timber=mat('#664b37',.75),stone=mat('#c6bba8',.9),trim=mat('#36514a',.7);
function annexWall(x1,z1,x2,z2,h){
 const w=Math.abs(x2-x1)||.26,d=Math.abs(z2-z1)||.26;
 const x=(x1+x2)/2,z=(z1+z2)/2;
 annexWalls.push([x-w/2-.34,z-d/2-.34,x+w/2+.34,z+d/2+.34]);
 box(w,h,d,stone,x,h/2,z,annex);
 if(h<1.2)box(w,1.6,d*.75,mGlowWin,x,1.7,z,annex,false);
}
box(8.15,.18,7.2,mWoodFloor,-13,-.015,-4.6,annex,false);
annexWall(-17,-8,-17,-1,2.4);annexWall(-17,-8,-9,-8,2.5);annexWall(-9,-8,-9,-1,1.15);
annexWall(-17,-1,-14.5,-1,.86);annexWall(-11.5,-1,-9,-1,.86);
for(const x of [-17,-14.5,-11.5,-9])box(.25,2.95,.28,timber,x,1.475,-1,annex);
box(8.3,.24,.35,trim,-13,2.95,-1,annex);
box(3.2,.09,1.4,stone,-13,.015,-.3,annex,false);
box(3.3,.55,.18,trim,-13,3.35,-1,annex);
makeSprite('JEDÁLEŇ',3,annex,-13,3.35,-.85);
for(const x of [-16.6,-9.4]){
 box(.7,.5,.7,stone,x,.25,-.2,annex);
 ball(.36,mat('#4b7955',.9),x,.72,-.2,annex,false);
}
for(const x of [-15,-11]){cyl(.14,.14,.12,12,mLampBulb,x,2.75,-4.5,annex,false);}
const parking=G.parking=grp();parking.visible=false;parking.userData.pop=1;
box(8.8,.12,4.6,mat('#454a50',.93),13.1,-.025,11.6,parking,false);
for(let x=9.1;x<=17.2;x+=2.05)box(.075,.025,3.65,mat('#f3eee1',.84),x,.05,11.6,parking,false);
for(let x=10.1;x<=16.3;x+=2.05)box(1.45,.12,.17,stone,x,.1,9.85,parking,false);
box(8.9,.26,.23,stone,13.1,.13,9.2,parking,false);
box(.18,2.3,.18,timber,17.4,1.15,9.25,parking);
box(.72,.72,.12,mat('#29658f',.68),17.4,2.35,9.25,parking);
makeSprite('P',.55,parking,17.4,2.35,9.34);
const sites={};
for(const [key,x,z,w,d] of [['annex',-13,-4.6,8,7],['parking',13.1,11.6,8.8,4.6],['bakery',13,-8,8,9],['takeaway',-16,4.45,2.15,2],['delivery',-16,.65,2.15,2],['drive',22,10,3.8,3]]){
 const site=grp();site.visible=false;
 box(w,.07,d,mat('#a59c86',.95),x,.035,z,site,false);
 for(const dx of [-w/2+.18,w/2-.18])for(const dz of [-d/2+.18,d/2-.18]){
  box(.16,1.2,.16,mat('#bd8d43',.8),x+dx,.6,z+dz,site);
 }
 for(const dz of [-d/2+.18,d/2-.18])box(w-.3,.14,.12,mat('#d6a64f',.82),x,.95,z+dz,site);
 const marker=makeSprite('',3.2,site,x,1.5,z);sites[key]={site,marker};
}
function updateConstructionVisuals(){
 for(const [k,{site,marker}] of Object.entries(sites)){
  site.visible=!!S.builds[k];
  if(site.visible)marker.set('VÝSTAVBA '+Math.ceil(S.builds[k])+' s');
 }
}
