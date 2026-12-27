// Distance-parameterized paths use the actual entrances and table world coordinates.
const customerRoutes=new Map();
function customerPath(tableIdx){
 const [x,z]=TP[tableIdx],seat=[x,z-1.12],origin=S.t[tableIdx]?.origin==='queue'?[2.3,9.55]:[-4.5,11.2];
 const key=[tableIdx,...origin,S.up.tables,S.up.terrace,S.up.annex,S.up.fountain,S.up.parking].join(',');
 if(customerRoutes.has(key))return customerRoutes.get(key).map(p=>p.slice());
 if(activeTable(tableIdx)){
  const route=findWalkPath(origin,seat,.34);
  if(route&&walkLine(route.at(-1),seat)){
   const result=[origin,...route,seat];if(customerRoutes.size>80)customerRoutes.clear();customerRoutes.set(key,result);
   return result.map(p=>p.slice());
  }
 }
 const path=[origin,[0,9.3],[0,7.5]];
 if(tableIdx>=9){
  path.splice(1);path.push([-9.7,9.3],[-9.7,-.15],[-13,-.15],[-13,-1.7]);
  const aisle=tableIdx===9?-16:tableIdx===10?-10:-15.2;
  path.push([aisle,-1.7],[aisle,z-1.12],seat);
 } else if(tableIdx>5)path.push([2.4,6.8],[6.5,3.5],[8.7,3.5],[10.1,z-1.12],seat);
 else {
  const aisle=x<0?-2.4:x>0?2.4:1.75;
  path.push([aisle,6.8],[aisle,z-1.12],seat);
 }
 if(customerRoutes.size>80)customerRoutes.clear();customerRoutes.set(key,path);
 return path.map(p=>p.slice());
}
function customerPos(tableIdx,progress,leaving=false){
 const path=customerPath(tableIdx);if(leaving)path.reverse();
 const lengths=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1]));
 let d=Math.max(0,Math.min(1,progress))*lengths.reduce((a,b)=>a+b,0);
 for(let i=0;i<lengths.length;i++){
  const a=path[i],b=path[i+1],len=lengths[i];
  if(d<=len||i===lengths.length-1){const k=len?Math.min(1,d/len):1;return {x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,rot:Math.atan2(b[0]-a[0],b[1]-a[1])};}
  d-=len;
 }
}
