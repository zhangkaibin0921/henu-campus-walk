// The campus polygon supplies the alignment. Panel construction and dimensions
// are a visual interpretation of the visitor's description of the mesh fence.
const fenceRuns=[];
function fenceTexture(){
 const tile=document.createElement('canvas');tile.width=tile.height=128;
 const g=tile.getContext('2d');
 for(let k=-1;k<=2;k++)for(const s of [-1,1]){
   g.beginPath();g.moveTo(k*128,0);g.lineTo((k+s)*128,128);
   g.strokeStyle='#455e55';g.lineWidth=6;g.stroke();
   g.strokeStyle='#85938a';g.lineWidth=1.8;g.stroke();
 }
 return tile;
}
// Neighbouring courts share survey vertices. Mesh belongs on the outside of
// each bank so a player can walk between the courts inside the same enclosure.
function courtFenceLayout(){
 const kinds=['basketball','volleyball','tennis','badminton'],edges=new Map();
 for(const court of CAMPUS.sports.filter(s=>kinds.includes(s.kind))){
  const p=court.p||rectPoints(court.x,court.z,court.w,court.d);
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],key=court.kind+':'+[a.join(','),b.join(',')].sort().join('/');
   if(edges.has(key))edges.delete(key);else edges.set(key,{a,b,kind:court.kind});
  }
 }
 // Gate centres follow the cross aisles, with an additional entrance on the
 // track-facing side of the volleyball courts. Coordinates are approximate.
 const openings={
  basketball:[[722,1046.7],[722,1054.9],[672.2,1017],[770.4,1083],[883,732],[883,790],[842,761]],
  volleyball:[[779.4,1049],[819,1040.35],[802,984.3],[797,1094.6]],
  badminton:[[790,1100],[790,1121.2]],
  tennis:[[631.9,1013],[647.7,1046.8],[647.7,1050.4],[631.1,1081],[731,582.3]]
 };
 const panels=[],gates=[];
 for(const {a,b,kind} of edges.values()){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  const point=t=>[a[0]+t*dx,a[1]+t*dz];
  const gaps=[];
  for(const [x,z] of openings[kind]){
   const t=((x-a[0])*dx+(z-a[1])*dz)/(len*len);
   const [px,pz]=point(t),d=Math.hypot(px-x,pz-z);
   if(d>=2.15)continue;
   const half=Math.sqrt(2.15**2-d*d)/len,lo=Math.max(0,t-half),hi=Math.min(1,t+half);
   if(hi>lo)gaps.push([lo,hi]);
  }
  let start=0;
  for(const [lo,hi] of gaps.sort((u,v)=>u[0]-v[0])){
   if(lo>start)panels.push([point(start),point(lo)]);
   gates.push([point(lo),point(hi)]);start=Math.max(start,hi);
  }
  if(start<1)panels.push([point(start),b]);
 }
 return {panels,gates};
}
function buildCampusFence(){
 const openings=[gateForecourt,...otherGateForecourts,...minorGateForecourts];
 // Split against the forecourts before laying out equal-length panels, so
 // posts also finish cleanly at an oblique intersection or polygon corner.
 const posts=new Set(),cross=(ax,az,bx,bz)=>ax*bz-az*bx;
 function run(a,b,stadium=false,court=false){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  if(len<.16)return;
  const p=(s,y)=>[a[0]+dx*s,y,a[1]+dz*s];
  const m=academicModels.frame(a[0],a[1],Math.atan2(dz,dx));
  const ga=geoXZ(...a),gb=geoXZ(...b);
  const bays=Math.max(1,Math.round(Math.hypot(gb[0]-ga[0],gb[1]-ga[1])/2.64));
  if(!stadium)fenceRuns.push({a,b});
  const h=court?3.30:stadium?2.44:1.90,postColor=stadium?'#3c6256':'#44594e';
  const nx=-dz/len*.10,nz=dx/len*.10;
  obstacle([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]]);
  for(let j=0;j<=bays;j++){
    const t=j/bays,[x,,z]=p(t,0),key=Math.round(x*100)+','+Math.round(z*100);
    if(!posts.has(key)){
      posts.add(key);const end=!j||j===bays;
      box(x,.055,z,.25,.19,.25,'#acaca0');
      withMaterial(5,()=>{
        box(x,h/2-.01,z,end?.10:.077,h,end?.10:.077,postColor);
        box(x,h+.005,z,end?.135:.107,.048,end?.135:.107,'#849187');
      });
    }
    if(j===bays)continue;
    const next=(j+1)/bays,mid=len*(t+next)/2,w=len/bays;
    withMaterial(12,()=>quad(p(t,.17),p(next,.17),p(next,h-.08),p(t,h-.08),stadium?'#436c59':'#556d60'));
    withMaterial(5,()=>{
      m.block(mid,h-.063,0,w,.047,.057,'#667b6d');
      m.block(mid,.158,0,w,.031,.042,'#596c60');
    });
  }
 }
 const outline=CAMPUS.boundary;
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length],dx=b[0]-a[0],dz=b[1]-a[1],cuts=[0,1];
  const point=t=>[a[0]+t*dx,a[1]+t*dz];
  for(const poly of openings)for(let j=0;j<poly.length;j++){
    const c=poly[j],d=poly[(j+1)%poly.length],ex=d[0]-c[0],ez=d[1]-c[1],det=cross(dx,dz,ex,ez);
    if(Math.abs(det)<1e-8)continue;
    const vx=c[0]-a[0],vz=c[1]-a[1],t=cross(vx,vz,ex,ez)/det,u=cross(vx,vz,dx,dz)/det;
    if(t>0&&t<1&&u>=0&&u<=1)cuts.push(t);
  }
  cuts.sort((l,r)=>l-r);
  for(let j=1;j<cuts.length;j++){
    const mid=point((cuts[j-1]+cuts[j])/2);
    if(!openings.some(poly=>inside(...mid,poly)))run(point(cuts[j-1]),point(cuts[j]));
  }
 }
 for(const field of CAMPUS.sports){
  if(!field.fence)continue;
  for(const path of field.fence.runs)for(let i=1;i<path.length;i++)run(path[i-1],path[i],true);
  for(const [a,b] of field.fence.gates){
   for(const [x,z] of [a,b])withMaterial(5,()=>box(x,1.23,z,.145,2.50,.145,'#385749'));
  }
 }
 const courts=courtFenceLayout();
 for(const [a,b] of courts.panels)run(a,b,true,true);
}
