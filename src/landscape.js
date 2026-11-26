const terrain=document.createElement('canvas');terrain.width=terrain.height=4096;
const paint=terrain.getContext('2d'), scale=terrain.width/1800;
paint.setTransform(scale,0,0,scale,300*scale,100*scale);
const polyPath=(p)=>{paint.beginPath();p.forEach(([x,z],i)=>i?paint.lineTo(x,z):paint.moveTo(x,z));paint.closePath()};
function fill(p,c){polyPath(p);paint.fillStyle=c;paint.fill()}
function line(p,w,c){paint.beginPath();p.forEach(([x,z],i)=>i?paint.lineTo(x,z):paint.moveTo(x,z));paint.strokeStyle=c;paint.lineWidth=w;paint.lineJoin='round';paint.lineCap='round';paint.stroke()}
function ellipse(x,z,rx,rz,c){paint.beginPath();paint.ellipse(x,z,rx,rz,0,0,Math.PI*2);paint.fillStyle=c;paint.fill()}
function inside(x,z,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit}return hit}
function bounds(p){const xs=p.map(v=>v[0]),zs=p.map(v=>v[1]);const l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...zs),b=Math.max(...zs);return {x:(l+r)/2,z:(a+b)/2,w:r-l,d:b-a,l,r,a,b}}
function segmentDist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)}
function strokeNear(x,z,p,d){for(let i=1;i<p.length;i++)if(segmentDist(x,z,p[i-1],p[i])<d)return true;return false}
function area2(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function cleanPoly(p){let a=p.map(v=>v.slice());for(let i=a.length-1;i>=0&&a.length>3;i--){const n=a.length;if(Math.abs(area2(a[(i+n-1)%n],a[i],a[(i+1)%n]))<.01)a.splice(i,1)}return a}
function roof(p,h,color,underside=false){const a=p.slice();while(a.length>2){let cut=false;for(let i=0;i<a.length;i++){const b=a[(i+a.length-1)%a.length],c=a[i],d=a[(i+1)%a.length];if(area2(b,c,d)<=0)continue;
 if(a.some(v=>v!==b&&v!==c&&v!==d&&area2(b,c,v)>-.001&&area2(c,d,v)>-.001&&area2(d,b,v)>-.001))continue;
 const second=underside?c:d,third=underside?d:c;
 tri([b[0],h,b[1]],[second[0],h,second[1]],[third[0],h,third[1]],color);a.splice(i,1);cut=true;break}if(!cut)break}}
function extrude(input,h,wall,top,base=0,windows=false){let p=cleanPoly(input);if(p.reduce((s,v,i)=>s+v[0]*p[(i+1)%p.length][1]-v[1]*p[(i+1)%p.length][0],0)<0)p.reverse();
 surface=windows?1:0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];quad([a[0],base,a[1]],[a[0],h,a[1]],[b[0],h,b[1]],[b[0],base,b[1]],wall)});surface=0;roof(p,h,top)}
const trees=[],buildingBounds=[],planeMin=-300,water=CAMPUS.lakes,roads=CAMPUS.roads;
const diningForecourts=[];
function nearBuilding(x,z,pad=1){return buildingBounds.some(v=>x>=v.l-pad&&x<=v.r+pad&&z>=v.a-pad&&z<=v.b+pad&&(inside(x,z,v.p)||strokeNear(x,z,[...v.p,v.p[0]],pad)))}
function bridgeAt(x,z){return (CAMPUS.bridges||[]).some(v=>{const p=v.p||v;return Array.isArray(p)&&strokeNear(x,z,p,(v.w||10)/2+1)})}
function inLake(x,z,w){return inside(x,z,w.p)&&!(w.holes||[]).some(p=>inside(x,z,p))}
function wet(x,z){return water.some(w=>inLake(x,z,w))&&!bridgeAt(x,z)}
function tree(x,z,size){if(onStatueWalk(x,z)||plazaArchitecture.courtReserved(x,z)||fitnessWalk.plantFree(x,z)||southThird.under(x,z)||zengHall.insidePlan(x,z)||diningForecourts.some(p=>inside(x,z,p))||x>518&&x<566&&z>425&&z<511&&strokeNear(x,z,snowLakePath,1.7))return;
 const shore=lakeBounds.some(b=>x>b.l-9&&x<b.r+9&&z>b.a-9&&z<b.b+9)&&water.some(w=>strokeNear(x,z,[...w.p,w.p[0]],12));const eastAllee=x>841&&x<931&&Math.abs(z-701)<21;detailedTree(x,z,size*(eastAllee?.81:shore?1.18:1.06),eastAllee?'cherry':shore&&rand()<.38?'willow':'broadleaf')}
function paintSport(s){
 if(paintSurveySport(s))return;
 const {x,z,w,d}=s;paint.save();paint.translate(x,z);
 if(s.kind==='skating'){
  paint.beginPath();paint.roundRect(-w/2,-d/2,w,d,d/2);
  paint.fillStyle='#aeb5ad';paint.fill();paint.strokeStyle='#899788';paint.lineWidth=.75;paint.stroke();
  paint.restore();return;
 }
 const stadium=/stadium|track|田径|运动场|体育场/.test(s.kind+' '+s.name);
 paint.fillStyle='#95a67d';paint.fillRect(-w/2,-d/2,w,d);
 if(stadium){
 const sw=w*.87,sd=d*.95,r=Math.min(sw/2,sd/2);const capsule=(inset,c,stroke=false)=>{paint.beginPath();paint.roundRect(-sw/2+inset,-sd/2+inset,sw-2*inset,sd-2*inset,Math.max(.2,r-inset));if(stroke){paint.strokeStyle=c;paint.lineWidth=.48;paint.stroke()}else{paint.fillStyle=c;paint.fill()}};
 capsule(0,'#ae624f');for(let i=1;i<=7;i++)capsule(i*.99,'#efdfcd',true);capsule(8.2,'#8ca171');
 const fw=sw*.60,fd=sd*.54;for(let i=0;i<8;i++){paint.fillStyle=i%2?'#819c68':'#91a879';paint.fillRect(-fw/2,-fd/2+fd*i/8,fw,fd/8+.05)}
 paint.strokeStyle='#e6ecce';paint.lineWidth=.75;paint.strokeRect(-fw/2,-fd/2,fw,fd);line([[-fw/2,0],[fw/2,0]],.65,'#e6ecce');paint.beginPath();paint.arc(0,0,fw*.15,0,Math.PI*2);paint.stroke();for(let sign of [-1,1]){paint.strokeRect(-fw*.26,sign*fd/2,fw*.52,-sign*fd*.14);paint.strokeRect(-fw*.12,sign*fd/2,fw*.24,-sign*fd*.06)}
 if(s.name!=='志义体育场'){for(let i=0;i<5;i++)box(x-w*.49-i*.85,.3+i*.4,z,1.35,.6+i*.8,d*.62,i%2?'#c9bcb0':'#d3c6b2')}
 }else{const cols=Math.max(1,Math.round(w/17)),rows=Math.max(1,Math.round(d/28)),cw=w/cols,cd=d/rows;
 for(let a=0;a<cols;a++)for(let b=0;b<rows;b++){const xx=-w/2+a*cw+1,zz=-d/2+b*cd+1;paint.fillStyle=/basket|篮球/.test(s.kind+s.name)?'#bc8d73':'#81a38a';paint.fillRect(xx,zz,cw-2,cd-2);paint.strokeStyle='#e5e6c9';paint.lineWidth=.45;paint.strokeRect(xx+1,zz+1,cw-4,cd-4);line([[xx+1,zz+(cd-2)/2],[xx+cw-3,zz+(cd-2)/2]],.45,'#e5e6c9');}}
 paint.restore()
}
function buildLandscape(){
 paint.fillStyle='#e7e6d8';paint.fillRect(-300,-100,1800,1800);
 for(let x=-280;x<1520;x+=46)line([[x,-100],[x,1710]],.5,'#d4d7ca');
 for(let z=-100;z<1710;z+=46)line([[-300,z],[1520,z]],.5,'#d4d7ca');
 for(let i=0;i<360;i++){const x=-240+rand()*1650,z=-80+rand()*1700;if(inside(x,z,CAMPUS.boundary))continue;const w=14+rand()*31,d=7+rand()*14;paint.fillStyle='#d9dccf';paint.fillRect(x,z,w,d);paint.strokeStyle='#cdd2c6';paint.lineWidth=.55;paint.strokeRect(x,z,w,d)}
 fill(CAMPUS.boundary,'#96ab7d');paint.save();polyPath(CAMPUS.boundary);paint.clip();
 for(let i=0;i<5900;i++){const x=110+rand()*850,z=230+rand()*1210,r=2+rand()*16;ellipse(x,z,r,r*.71,i%2?'rgba(156,178,127,.13)':'rgba(184,199,155,.14)')}
 paint.restore();
 paintCampusLawns();
 for(const v of CAMPUS.plazas){fill(v.p,'#dbd2ba');paint.save();polyPath(v.p);paint.clip();const b=bounds(v.p);for(let x=b.l;x<=b.r;x+=4)line([[x,b.a],[x,b.b]],.28,'#c1bba9');for(let z=b.a;z<=b.b;z+=4)line([[b.l,z],[b.r,z]],.28,'#c1bba9');paint.restore()}
 for(const lake of water){fill(lake.p,'#789584');line([...lake.p,lake.p[0]],3,'#a7c4a6');paint.save();polyPath(lake.p);paint.clip();const b=bounds(lake.p);for(let k=0;k<b.w*b.d/45;k++){const x=b.l+rand()*b.w,z=b.a+rand()*b.d;line([[x,z],[x+2+rand()*6,z-.15]],.4,'rgba(208,232,211,.65)')}paint.restore();for(const island of lake.holes||[]){fill(island,'#91aa76');line([...island,island[0]],1.1,'#a5b593')}}
 for(const s of CAMPUS.sports)paintSport(s);
 paintSouthCourtAisles();
 southFitness.build();
 paintHuayuanWalks();
 for(const r of roads){line(r.p,r.w+3.2,'#adb29d');line(r.p,r.w+2.4,'#e3dfcd');line(r.p,r.w,r.w>=15?'#848b88':r.w>=7?'#9b9f99':'#dcd9c5')}
 for(const r of roads.filter(v=>v.w>=15)){paint.setLineDash([5,7]);line(r.p,.45,'#e6e3cc');paint.setLineDash([])}
 for(const p of [...gateObstacles,...otherGateObstacles,...minorGateObstacles,...academicObstacles,...officeObstacles,...northObstacles])obstacle(p);
 for(const b of CAMPUS.buildings){const dim=bounds(b.p),h=b.h||16;fill(b.p.map(([x,z])=>[x+h*.26,z+h*.22]),'rgba(67,78,59,.22)');line([...b.p,b.p[0]],3.2,'#d5d0ba');
 if(b===zengHall.building){zengHall.build();continue}
 if(b===southThird.b){southThird.build();continue}
 if(b.name==='京友亭'){buildOpenPavilion(b);pavilionObstacles(b).forEach(obstacle);continue}
 if(b.name==='锥形报告厅'){drawCone(b,dim);continue}
 if(b.name==='创业中心'){drawStartup(b);continue}
 if(computingComplex.draw(b))continue;if(buildNorthLandmark(b,dim))continue;if(buildPlazaBuilding(b,dim))continue;if(buildDetailedAcademic(b,dim)){(customAcademicObstacles(b)||[orientedEnvelope(b)]).forEach(obstacle);continue}if(b.kind==='library')libraryCollision();else obstacle(b.p);
 if(b.kind==='library'){buildLibrary(dim.x,dim.z,dim.w,dim.d,44.6/1.14);buildLibraryEast();continue}
 const residential=/dorm|residential|公寓/.test(b.kind+' '+b.name),roofColor=residential?['#ae8471','#b99b82','#b5947d'][Math.floor(rand()*3)]:['#bbbcb2','#c4c2b4','#cabdac','#abb5a7'][Math.floor(rand()*4)];
 ordinaryDetails(b,h);
 const wall=residential?'#d6bc9f':rand()<.5?'#d8d0ba':'#ccc8b5';extrude(b.p,h,wall,roofColor,0,true);
 extrude(b.p,h+.44,'#ede2c9',b.name==='华苑餐厅'?'#77796f':roofColor,h);if(b.name==='华苑餐厅')huayuanRoof(b);else if(b.name==='南苑餐厅')southDiningRoof(b);else if(dim.w>11&&dim.d>8&&inside(dim.x,dim.z,b.p)){box(dim.x,h+1.2,dim.z,Math.min(9,dim.w*.3),1.6,Math.min(5,dim.d*.35),'#b0b2a6');if(dim.w>30)box(dim.x+4,h+.95,dim.z,2,1.9,2,'#9caa9e')}
 }
 const shoreRoad=wenlanRoad.p.slice(0,2);
 line(shoreRoad,wenlanRoad.w+2.4,'#e3dfcd');line(shoreRoad,wenlanRoad.w,'#9b9f99');
 buildWestGate();buildOtherGates();buildMinorGates();mingdeSquare();squareFixtures();gardenObstacles.forEach(obstacle);buildStadiumDetails();withMaterial(4,buildMarcoCourt);modelLakeEdges();buildSnowLakeWalk();buildJinglanGarden();buildCampusFence();buildBuildingEntries();
 fitnessWalk.build();plantHuayuanWalk();buildLibraryCyclePaving();parcelPassage.build();teachingNoticeWalk.draw();buildTeachingBin();
 detailedTree(516,612,8.7,'broadleaf');
 plazaArchitecture.officeForecourt();
 plantStatueWalk();
 const validTree=(x,z)=>!computingComplex.forecourt(x,z)&&!libraryApproachReserved(x,z)&&!entranceReserved(x,z)&&!minorGateForecourts.some(p=>inside(x,z,p))&&!otherGateForecourts.some(p=>inside(x,z,p))&&!(x>=477&&x<601&&Math.abs(z-707)<35)&&!(x>204&&x<390&&Math.abs(z-705)<39)&&inside(x,z,CAMPUS.boundary)&&!nearBuilding(x,z,2)&&!water.some(v=>inLake(x,z,v))&&!CAMPUS.sports.some(v=>Math.abs(x-v.x)<v.w/2+2&&Math.abs(z-v.z)<v.d/2+2)&&!CAMPUS.plazas.some(v=>inside(x,z,v.p))&&!roads.some(v=>strokeNear(x,z,v.p,v.w*.5+1.1));
 for(const r of roads.filter(v=>v.w>=6)){for(let j=1;j<r.p.length;j++){const a=r.p[j-1],b=r.p[j],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);for(let t=8;t<l-4;t+=14+rand()*3){for(const side of [-1,1]){const k=(r.w/2+3.8)*side,x=a[0]+(dx*t-dz*k)/l,z=a[1]+(dz*t+dx*k)/l;if(validTree(x,z))tree(x,z,7.8+rand()*3.4)}}}}
 for(let i=0;i<1500;i++){const x=150+rand()*795,z=248+rand()*1170;if(validTree(x,z)&&!trees.some(t=>Math.hypot(x-t[0],z-t[1])<6))tree(x,z,6.7+rand()*6)}
 plantCourtMargins();
 // Carry the spacing around bends, including survey segments shorter than a tree interval.
 for(const road of roads){
  const eastGate=road.p.some(([x,z])=>x>840&&Math.abs(z-701)<10)&&road.w>=6&&road.w<8;
  if(!eastGate&&!['文澜路','雪垠路','教学区东路'].includes(road.name))continue;
  let offset=5;
  for(let j=1;j<road.p.length;j++){
   const a=road.p[j-1],b=road.p[j],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
   for(;offset<len;offset+=10.8){
    for(const side of [-1,1]){
     const margin=side*(road.w/2+3.0),x=a[0]+(offset*dx-margin*dz)/len,z=a[1]+(offset*dz+margin*dx)/len;
     if(validTree(x,z)&&!trees.some(t=>Math.hypot(x-t[0],z-t[1])<7.0))tree(x,z,8.5+1.1*Math.sin(x+z));
    }
   }
   offset-=len;
  }
 }
 // Slender pedestrian lights establish human scale along the main internal roads.
 for(const r of roads.filter(v=>v.w>=7&&v.w<=16)){for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);for(let t=17;t<l;t+=42){const off=r.w*.5+.75,x=a[0]+(dx*t-dz*off)/l,z=a[1]+(dz*t+dx*off)/l;if(!inside(x,z,CAMPUS.boundary)||wet(x,z)||nearBuilding(x,z)||zengHall.insidePlan(x,z)||computingComplex.forecourt(x,z)||libraryApproachReserved(x,z)||entranceReserved(x,z))continue;cyl(x,2.3,z,.12,4.6,'#69756a',5);box(x+.5,4.6,z,1.25,.18,.45,'#ece2c5')}}}
 // Low stone name wall at the west gate, with clear pedestrian passages on both sides.

 surface=2;for(let x=-300;x<1500;x+=24)for(let z=-100;z<1700;z+=24){quad([x,-.08,z],[x,-.08,z+24],[x+24,-.08,z+24],[x+24,-.08,z],'#ffffff')}surface=0
}
