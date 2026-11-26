// Marked campus openings at the two surveyed road/boundary crossings. The
// piers and short boundary returns are visual estimates, without a ground
// photograph for their finish, height or hardware.
const minorGateEntries=[
  {x:150.042,z:1236.968,nx:-1,nz:0,width:6.35,label:'公寓路通口',displayName:'小西门',
   evidence:'校方平面图与道路边界交点定位，门柱外观估建。',source:'https://www.openstreetmap.org/way/712688979'},
  {x:935.606,z:961.942,nx:.99828,nz:.05865,width:6.20,label:'武夷大街侧通口',displayName:'小东门',
   evidence:'校方平面图与道路边界交点定位，门柱外观估建。',source:'https://www.openstreetmap.org/way/712688962'}
];
function minorGatePoint(e,across,out) {
  return [e.x+e.nz*across+e.nx*out,e.z-e.nx*across+e.nz*out];
}
function minorGateRect(e,u,v,w,d) {
  return [[u-w/2,v-d/2],[u+w/2,v-d/2],[u+w/2,v+d/2],[u-w/2,v+d/2]].map(([a,b])=>minorGatePoint(e,a,b));
}
const minorGateObstacles=[],minorGateForecourts=[];
for(const e of minorGateEntries) {
  e.spawn=minorGatePoint(e,0,5.8);
  e.landing=minorGatePoint(e,0,1.14);
  e.walkway=[minorGatePoint(e,0,-3.6),e.landing,e.spawn];
  e.existing=true;
  // Include the road leading from the surveyed campus outline to the gate.
  minorGateForecourts.push(minorGateRect(e,0,-7.1,e.width+3.2,31.3));
  for(const s of [-1,1]) {
    minorGateObstacles.push(minorGateRect(e,s*(e.width/2+.35),0,.69,.77));
    minorGateObstacles.push(minorGateRect(e,s*(e.width/2+2.31),-.07,3.45,.21));
  }
}
function buildMinorGates(){
  for(const [i,e] of minorGateEntries.entries()) {
    const h=i?1.65:1.78,stone=i?'#b4afa2':'#b9af9f';
    const p=(u,y,d)=>{const [x,z]=minorGatePoint(e,u,d);return [x,y,z];};
    function block(u,y,d,w,hh,depth,c) {
      const a=u-w/2,b=u+w/2,j=y-hh/2,k=y+hh/2,l=d-depth/2,r=d+depth/2;
      quad(p(a,j,r),p(b,j,r),p(b,k,r),p(a,k,r),c);
      quad(p(b,j,l),p(a,j,l),p(a,k,l),p(b,k,l),c);
      quad(p(a,j,l),p(a,j,r),p(a,k,r),p(a,k,l),c);
      quad(p(b,j,r),p(b,j,l),p(b,k,l),p(b,k,r),c);
      quad(p(a,k,r),p(b,k,r),p(b,k,l),p(a,k,l),c);
    }
    for(const s of [-1,1]) {
      const pier=s*(e.width/2+.35),rail=s*(e.width/2+2.31);
      // Keep the continuous road and the clear opening between both piers.
      fill(minorGateRect(e,rail,-.11,3.47,.78),'#b3b4a8');
      withMaterial(4,()=>{
        block(pier,.07,0,.69,.14,.77,'#9b9d91');
        block(pier,h/2,0,.58,h,.65,stone);
        block(pier,h-.035,0,.62,.08,.69,'#a9a799');
        block(pier,h+.046,0,.68,.075,.74,'#cecabb');
      });
      withMaterial(5,()=>{
        for(const y of [.23,.87])block(rail,y,-.07,3.45,.055,.066,'#748175');
        for(let k=0;k<14;k++)block(rail-1.60+k*.245,.55,-.07,.037,.76,.039,'#829185');
        block(rail+s*1.68,.57,-.07,.11,1.14,.13,'#728074');
      });
    }
  }
}
