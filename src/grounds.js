const gardenObstacles=[];
function obstacle(p){buildingBounds.push({...bounds(p),p})}
const rectPoints=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
const libraryPlan=bounds(CAMPUS.buildings.find(b=>b.kind==='library').p);
function libraryCollision(){
 const {x,z,w,d}=libraryPlan;
 const poly=pts=>obstacle(pts.map(([u,v])=>[x+w*u,z+d*v]));
 const rect=(l,r,a,b)=>poly([[l,a],[r,a],[r,b],[l,b]]);
 rect(-.198,.284,-.276,.276);
 for(const s of [-1,1]){
  poly([[-.47,s*.276],[-.47,s*.222],[-.198,s*.112],[-.198,s*.276]]);
  rect(-.429,.469,s*.3415,s*.4985);
  for(const u of [-.273,.288])rect(u-.0635,u+.0635,s*.276,s*.344);
 }
 for(const v of [-.078,-.036,.036,.078])obstacle(rectPoints(x-.282*w,z+v*d,1.8,1.8));
}
function orientedEnvelope(b){
 const angle=/^(物理与电子学院|土木建筑学院|地理与环境学院)/.test(b.name)?.194:0;
 const c=Math.cos(angle),s=Math.sin(angle),box=bounds(b.p.map(([x,z])=>[x*c+z*s,-x*s+z*c]));
 return [[box.l,box.a],[box.r,box.a],[box.r,box.b],[box.l,box.b]].map(([u,v])=>[u*c-v*s,u*s+v*c]);
}
function groundLevel(x,z){
 const roomFloor=roomGround(x,z);if(roomFloor!==null)return roomFloor;
 const terrace=standAisles.level(x,z);if(terrace!==null)return terrace;
 const boards=teachingNoticeWalk.level(x,z);if(boards!==null)return boards;
 const stair=parcelPassage.level(x,z);if(stair!==null)return stair;
 const shopFloor=bookstoreOutsideFloor(x,z);if(shopFloor!==null)return shopFloor;
 if(lakeDeckAt(x,z))return .545;
 const computerSteps=computingComplex.steps(x,z);if(computerSteps>0)return computerSteps;
 const admin=customEntryGroundLevel(x,z);if(admin>0)return admin;
 for(const e of buildingEntries){if(e.synth&&Math.abs(e.x-x)<6&&Math.abs(e.z-z)<6){const h=entryModelHeight(e,x,z);if(h>0)return h}}
 const north=northGroundLevel(x,z);if(north>0)return north;
 const lib=libraryPlan,u=(x-lib.x)/lib.w,v=(z-lib.z)/lib.d;
 const approach=libraryApproachHeight(u,v);
 if(approach!==null)return approach;
 const bank=academicBankFloor(x,z);return bank===null?courtElevation(x,z):bank;
}
function mingdeSquare(){
 const plaza=CAMPUS.plazas.find(p=>p.name==='明德广场');paint.save();polyPath(plaza.p);paint.clip();
 paint.fillStyle='#adb0aa';paint.fillRect(197,658,210,94);
 for(let x=209;x<400;x+=5.5)for(let z=674;z<738;z+=5.5){
  paint.fillStyle=(Math.round((x-209)/5.5)+Math.round((z-674)/5.5))%2?'#b5b4ab':'#bebbb2';paint.fillRect(x+.13,z+.13,5.22,5.22);
 }
 for(let x=231;x<376;x+=13)for(const s of [-1,1]){
  const z=705+s*5.25;paint.fillStyle='#8d928b';paint.fillRect(x-5.85,z-4.62,11.7,9.24);
  paint.fillStyle='#b9b8ad';paint.fillRect(x-1.7,z-2.25,3.4,4.5);paint.fillStyle='#a1a399';paint.fillRect(x-1.28,z-1.8,2.56,3.6);
 }
 // The west-end photograph shows transverse grey panels with russet squares
 // at their intersections. Narrow pale joints lead towards the lamp plinths.
 for(let j=0;j<5;j++){
  const xx=210+j*3.8;
  for(let col=-4;col<=4;col++){
   const zz=705+col*4.25;
   paint.fillStyle=(j+col)%2?'#91958e':'#a1a59e';
   paint.fillRect(xx+.18,zz+.16,3.41,3.88);
   if(col%2===0){paint.fillStyle='#a37767';paint.fillRect(xx+.12,zz+.13,1.0,.94)}
  }
 }
 for(const off of [-16,-12,0,12,16])line([[210,705+off],[386,705+off]],.28,'#cdbca8');
 for(const side of [-1,1])for(let j=0;j<8;j++){
  const x=225+j*18.4,z=705+side*23.8;
  fill([[x-7,z],[x+6.6,z],[x+6.6,z+side*4.1],[x-8.4,z+side*4.1]],'#7b895e');
  line([[x-7,z],[x+6.6,z]],.25,'#c8c5b2');
 }
 paint.restore();
 for(let j=-7;j<=7;j++){
  const x=215.6,z=705+j*2.8+1.4;
  box(x,.25,z,.47,.50,.47,'#c5c1af');
  box(x,.508,z,.52,.052,.52,'#dbd6c3');
  gardenObstacles.push(rectPoints(x,z,.52,.52));
 }
 for(const side of [-1,1]){
  for(let j=0;j<8;j++){
   const x=225+j*18.4,z=705+side*28.3,p=rectPoints(x,z,11.2,6.8);
   fill(p,'#6d8055');box(x,.12,z,11.5,.25,7.05,'#a5a291');
   box(x,.31,z,11.1,.23,6.7,'#587342');
   for(let k=0;k<5;k++){const xx=x-4.8+k*2.38;box(xx,.82,z+side*1.35,2.43,1.26,2.65,k%2?'#683f46':'#5c3b41');
    for(let t=0;t<3;t++)leafCard(xx+(rand()-.5),1.20,z+side*1.35+(rand()-.5),1.32,.73,3,'#b06977')}
   detailedTree(x,705+side*35,8+rand()*2,'ginkgo');gardenObstacles.push(p);
  }
  for(let j=0;j<11;j++){
   const x=227+j*13.8,z=705+side*15.8;
   box(x,.16,z,2.35,.32,2.65,'#a49c8a');box(x,.34,z,2.09,.16,2.4,'#686b54');
   cyl(x,1.76,z,.087,2.83,'#586365',8);cyl(x,.58,z,.17,.54,'#727771',8);
   for(let k=0;k<5;k++){const a=k*Math.PI*2/5,xx=x+.38*Math.cos(a),zz=z+.38*Math.sin(a);
    railSegment([x,z],[xx,zz],.065,2.96,.08,'#626e6b');cyl(xx,3.12,zz,.070,.33,'#656d6c',6);
    cyl(xx,3.34,zz,.154,.29,'#eaece1',8);cyl(xx,3.51,zz,.096,.06,'#d8daca',8)}
   gardenObstacles.push(rectPoints(x,z,2.35,2.65));
  }
 }
}
function modelLakeEdges(){
 const waterfront=CAMPUS.buildings.filter(b=>/^(土木建筑学院|物理与电子学院)/.test(b.name));
 for(const lake of CAMPUS.lakes){if(lake.name==='连接水道')continue;const p=lake.p;
  for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.3)continue;
   const mid=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];if(bridgeAt(...mid))continue;
   const sign=inside(mid[0]-dz/l,mid[1]+dx/l,p)?-1:1,nx=-dz/l*sign,nz=dx/l*sign;
   if(lake.name==='镜如湖'&&waterfront.some(b=>strokeNear(mid[0],mid[1],[...b.p,b.p[0]],21))){academicBank(a,b,nx,nz);continue}
   const h=.20+.19*noiseBank(mid);quad([a[0],-.073,a[1]],[b[0],-.073,b[1]],[b[0]+nx*.65,h,b[1]+nz*.65],[a[0]+nx*.65,h,a[1]+nz*.65],'#979b82');
   for(let j=1;j<l;j+=1+rand()*2.4){
    const x=a[0]+dx*j/l+nx*(.7+rand()),z=a[1]+dz*j/l+nz*(.7+rand());if(roads.some(r=>strokeNear(x,z,r.p,r.w/2)))continue;
    for(let n=0;n<5;n++){const xx=x+(rand()-.5)*.6,zz=z+(rand()-.5)*.6,hh=.26+rand()*.58;tri([xx-.045,.08,zz],[xx+.05,.08,zz+.03],[xx+.10,hh,zz+.07],n%2?'#677c46':'#8c9a5b')}
   }
  }
 }
}
function noiseBank(p){return (Math.sin(p[0]*.17+p[1]*.29)+1)*.5}
function ordinaryDetails(b,h){
 const dorm=b.kind==='residential'&&!measuredDorm(b,h);const p=cleanPoly(b.p);let area=0;
 for(let i=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length];area+=a[0]*q[1]-a[1]*q[0]}
 for(let i=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length],dx=q[0]-a[0],dz=q[1]-a[1],length=Math.hypot(dx,dz);if(length<8)continue;
  const ux=dx/length,uz=dz/length,nx=uz*Math.sign(area),nz=-ux*Math.sign(area);
  const at=(t,o)=>[a[0]+ux*t+nx*o,a[1]+uz*t+nz*o];
  railSegment(at(0,-.12),at(length,-.12),.32,h+.30,.56,'#c9c6b7');
  railSegment(at(0,.02),at(length,.02),.35,.02,.63,'#9b978a');
  if(dorm&&length>20&&Math.abs(ux)>.65){
   for(let floor=3.5;floor<h-1;floor+=3.5){
    railSegment(at(.9,.48),at(length-.9,.48),1.1,floor,.17,'#c8b9a7');
    railSegment(at(1,1.0),at(length-1,1.0),.105,floor+.94,.075,'#697977');
    for(let t=1.5;t<length-1;t+=3.2){const [x,z]=at(t,1);box(x,floor+.54,z,.10,.88,.10,'#818d89')}
   }}
 }
}
