// Entrance coordinates stay in the plan coordinate system so collisions and the
// georeferenced render use the same threshold, approach and facing direction.
const buildingEntries=[], entryWalkways=[];
const roadEdges=[];
const entranceLakes=CAMPUS.lakes.map(w=>({w,box:bounds(w.p)}));
function clearEntryPoint(x,z){
 if(nearBuilding(x,z,.54)||!inside(x,z,CAMPUS.boundary))return false;
 if(entranceLakes.some(({w,box:b})=>x>=b.l&&x<=b.r&&z>=b.a&&z<=b.b&&inLake(x,z,w))&&!bridgeAt(x,z))return false;
 return !trees.some(([tx,tz,r])=>Math.abs(tx-x)<1.7&&Math.abs(tz-z)<1.7&&Math.hypot(tx-x,tz-z)<r+.42);
}
function entryOffset(e,d,side=0){return [e.x+e.nx*d-e.nz*side,e.z+e.nz*d+e.nx*side]}
function clearEntryLine(a,b){
 const count=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.45));
 for(let i=0;i<=count;i++){const t=i/count;if(!clearEntryPoint(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false}
 return true;
}
function roadApproaches(e){
 const start=entryOffset(e,3.6),best=new Map();
 for(const seg of roadEdges){const {a,dx,dz,len2,r}=seg;
  const t=Math.min(1,Math.max(0,((start[0]-a[0])*dx+(start[1]-a[1])*dz)/len2));
  const x=a[0]+t*dx,z=a[1]+t*dz,vx=x-start[0],vz=z-start[1],d=Math.hypot(vx,vz);
  if(d>95)continue;
  const inset=Math.max(0,d-r.w*.48),factor=d?inset/d:0;
  const end=[start[0]+vx*factor,start[1]+vz*factor],along=e.nx*vx+e.nz*vz;
  const score=inset+Math.max(0,-along)*2+(along>0?3*(1-along/(d||1)):4);
  if(!best.has(r)||score<best.get(r).score)best.set(r,{score,end});
 }
 return [...best.values()].sort((a,b)=>a.score-b.score).slice(0,4);
}
function ordinaryEntrance(b){
 const p=cleanPoly(b.p),sign=Math.sign(p.reduce((s,a,i)=>{const q=p[(i+1)%p.length];return s+a[0]*q[1]-a[1]*q[0]},0))||1;
 const width=b.kind==='residential'?2.7:b.kind==='dining'?4.9:b.kind==='academic'?4.1:/报告厅|医院/.test(b.name)?3.6:2.45;
 const candidates=[];
 for(let i=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length],dx=q[0]-a[0],dz=q[1]-a[1],l=Math.hypot(dx,dz);
  if(l<1.6)continue;
  const positions=(l>18?[.5,.28,.72]:[.5]).map(t=>({t}));
  for(const hint of entranceEvidence[b.name]||[]){
   if(segmentDist(hint.x,hint.z,a,q)<=.9){
    const t=Math.max(0,Math.min(1,((hint.x-a[0])*dx+(hint.z-a[1])*dz)/(l*l)));
    positions.push({t,hint});
   }
  }
  for(const {t,hint} of positions){
   const e={x:a[0]+t*dx,z:a[1]+t*dz,nx:sign*dz/l,nz:-sign*dx/l,width:Math.min(width,l*.54),evidence:'门位和立面依据建筑轮廓、相邻道路估建'};
   const stop=entryOffset(e,.92),front=entryOffset(e,3.6);
   if(!clearEntryLine(stop,front))continue;
   const frontPenalty=l<width*1.8?12:0;
   const bias=frontPenalty+9/Math.max(2,l/4)+Math.abs(.5-t)*6-(hint?130:0);
   if(hint){e.label=entryDirection(e)+'侧入口';e.evidence='步道终点推定门位，门面估建';e.source=hint.source}
   const approaches=roadApproaches(e);
   candidates.push({e,stop,front,score:bias+105});
   for(const a of approaches)candidates.push({e,stop,front,end:a.end,score:bias+a.score});
  }
 }
 candidates.sort((a,b)=>a.score-b.score);
 const picked=candidates.find(c=>!c.end||clearEntryLine(c.front,c.end));
 if(!picked)throw Error('未找到可通行的楼门 '+b.name);
 const {e,front,end}=picked;
 e.landing=entryOffset(e,1.1);
 e.walkway=[e.landing,front];if(end)e.walkway.push(end);
 return e;
}
function entryFront(e){
 if(e.spawn&&clearEntryPoint(...e.spawn))return e.spawn;
 const stop=e.landing||entryOffset(e,1.08);
 for(const d of [8.8,7,5.5,4.3,3.4,2.5,1.6,1.12]){
  const pos=entryOffset(e,d);if(clearEntryLine(stop,pos))return pos;
 }
 if(e.walkway){for(const p of e.walkway.slice(1))if(clearEntryPoint(...p))return p}
 return stop;
}
function entryDirection(e){return Math.abs(e.nx)>Math.abs(e.nz)?(e.nx>0?'东':'西'):(e.nz>0?'南':'北')}
function logBuildingEntry(b,e,synth){
 e.building=b;e.index=buildingEntries.length;e.label=e.label||entryDirection(e)+'侧入口';
 e.displayName=b.name;
 if(b.name==='学生服务用房'){
  const pair=CAMPUS.buildings.filter(v=>v.name===b.name).sort((a,b)=>bounds(a.p).z-bounds(b.p).z);
  e.displayName+=b===pair[0]?'（北楼）':'（南楼）';
 }
 e.landing=e.landing||entryOffset(e,1.05);
 e.spawn=entryFront(e);
 e.synth=synth;
 const route=e.walkway?.slice()||[e.landing,e.spawn];
 const pts=[...route,e.spawn],pad=Math.max(2.4,Math.min(3.7,(e.width||3)*.68));
 entryWalkways.push({p:route,view:[e.landing,e.spawn],pad,box:bounds(pts)});
 if(synth){
  const start=entryOffset(e,.28),r=[start,...route];
  line(r,pad*1.7+.42,'#a0a091');line(r,pad*1.7,'#cccbbe');
 }
 buildingEntries.push(e);
}
function entranceReserved(x,z){
 return entryWalkways.some(({p,view,pad,box:b})=>x>b.l-pad-1&&x<b.r+pad+1&&z>b.a-pad-1&&z<b.b+pad+1&&(strokeNear(x,z,p,pad+.6)||strokeNear(x,z,view,pad+.6)));
}
function buildBuildingEntries(){
 for(const r of roads)for(let j=1;j<r.p.length;j++){const a=r.p[j-1],q=r.p[j],dx=q[0]-a[0],dz=q[1]-a[1],len2=dx*dx+dz*dz;if(len2>.01)roadEdges.push({a,dx,dz,len2,r})}
 for(const b of CAMPUS.buildings){
  if(b.name==='京友亭'){const e=pavilionEntry(b);e.label='开放柱廊';e.evidence='亭廓依据公共地图，柱式和屋顶估建';e.source='https://www.openstreetmap.org/way/1272439409';logBuildingEntry(b,e,false);continue}
  const entries=customBuildingEntries(b);
  if(entries){for(const e of entries)logBuildingEntry(b,e,false);continue}
  const e=ordinaryEntrance(b);drawExteriorEntry(b,e);logBuildingEntry(b,e,true);
 }
 const stand={name:'志义体育场看台',kind:'hall'};
 for(const e of customBuildingEntries(stand)||[])logBuildingEntry(stand,e,false);
}
