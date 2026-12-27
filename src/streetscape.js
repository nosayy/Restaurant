// Low-cost original street details: queue rail, awnings, parked cars, landscaping.
const queuePeople=Array.from({length:QUEUE_LIMIT},(_,i)=>makePerson(COLORS[(i+2)%COLORS.length],'',false));
const curb=mat('#bcb7ac',.92),steel=mat('#4b5155',.66,.35);
box(4.5,.08,1.55,mat('#ddd4c3',.9),3.7,.015,9.65,scene,false);
for(const x of [1.75,5.75]){cyl(.075,.1,.86,8,steel,x,.43,10.35);ball(.09,steel,x,.9,10.35);}
box(4,.05,.06,steel,3.75,.75,10.35);
function car(color){
 const g=grp(),paint=mat(color,.35,.28),glass=mat('#314955',.23,.25);
 box(1.62,.49,3.4,paint,0,.62,0,g);
 box(1.48,.46,1.7,glass,0,1.05,-.2,g);
 box(1.43,.09,1.53,paint,0,1.31,-.2,g);
 for(const x of [-.7,.7]){
  box(.09,.46,1.7,paint,x,1.05,-.2,g);
  box(.23,.14,.08,mat('#fff0cd',.35),x,.66,1.72,g);
  box(.23,.13,.08,mat('#9e292d',.42),x,.68,-1.72,g);
  for(const z of [-1.03,1.03]){cyl(.32,.32,.24,12,mDarkMetal,x*1.1,.35,z,g).rotation.z=Math.PI/2;}
 }
 box(1.66,.12,.16,steel,0,.39,1.72,g);box(1.66,.12,.16,steel,0,.39,-1.72,g);return g;
}
const parked=['#a2b3bb','#7f5042','#e1dfd4'].map((c,i)=>{const g=car(c);g.position.set(10.1+i*2.05,0,11.75);return g;});
const traffic=car('#536e84');traffic.rotation.y=Math.PI/2;traffic.position.set(-36,0,15);
function updateStreetScenery(dt){
 queuePeople.forEach((g,i)=>{g.visible=i<S.queue.length;g.position.set(2.3+i*1.1,0,9.55);g.rotation.y=-Math.PI/2;});
 parked.forEach(g=>g.visible=!!S.up.parking);
 traffic.position.x+=dt*6;if(traffic.position.x>39)traffic.position.x=-39;
}
