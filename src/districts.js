// South Garden building 3, east end. Plan from the map, balcony front and
// recessed ground floor from the campus maintenance photographs (p.126).
const southThird=(()=>{
 const b=CAMPUS.buildings.find(b=>b.name==='学三公寓'),dim=bounds(b.p);
 const tip=dim.r,wall=tip-3.60;
 const outer=b.p.filter(([x])=>x>tip-.23).map(p=>p[1]);
 const low=Math.min(...outer),high=Math.max(...outer),z=(low+high)/2,width=high-low;
 const f=academicModels.frame(wall,z,-Math.PI/2),levels=6,floor=b.h/levels;
 const main=[];
 for(let i=0;i<b.p.length;i++){
  const a=b.p[i],q=b.p[(i+1)%b.p.length];
  if(a[0]<=wall)main.push(a);
  if((a[0]<=wall)!==(q[0]<=wall))main.push([wall,a[1]+(q[1]-a[1])*(wall-a[0])/(q[0]-a[0])]);
 }
 function build(){
  obstacle(main);extrude(main,b.h,'#d6cbb8','#b3afa2',0,true);
  measuredDorm(b,b.h);extrude(main,b.h+.27,'#e2dcce','#b4afa3',b.h);
  const projecting=tip-wall;
  // Two inset window bays share the projecting end slab. The path passes
  // immediately beneath the eastern edge of the balconies at ground level.
  for(let k=1;k<=levels;k++){
   const y=k*floor;
   f.block(0,y-.11,projecting/2,width,.23,projecting+.06,'#dbd6c9');
   if(k===levels)break;
   for(const s of [-1,1]){
    const u=s*width*.235,ww=width*.38;
    withMaterial(3,()=>f.face(u-ww/2,u+ww/2,y+.21,y+floor-.21,projecting-.47,'#8b9fa3'));
    for(const v of [-1,0,1])f.block(u+v*ww/2,y+floor*.5,projecting-.435,.074,floor-.36,.075,'#d0d1c8');
    f.block(u,y+1.12,projecting-.435,ww,.066,.078,'#c6c9c2');
    for(const ry of [.26,.50,.75,1.02])f.block(u,y+ry,projecting+.025,ww+.08,.051,.058,'#697773');
    for(const off of [-.49,0,.49])f.block(u+off*ww,y+.56,projecting+.025,.054,.95,.064,'#7f8b85');
   }
  }
  for(const u of [-width/2+.22,0,width/2-.22]){
   f.block(u,b.h/2,projecting-.19,.48,b.h,.41,'#d9d4c5');
   const [x,,zz]=f.pos(u,0,projecting-.19);obstacle(rectPoints(x,zz,.42,.49));
  }
  const pipe=width/2-.80,p=f.pos(pipe,0,.33);
  cyl(p[0],1.46,p[2],.069,2.92,'#945540',8);
  f.block(pipe,2.90,1.0,.14,.14,1.48,'#985d46');
  const lane=[[tip+1.80,low-7],[tip+1.80,high+8]];
  line(lane,2.24,'#b4b3a4');line(lane,2.04,'#c6bfb2');
 }
 const spawn=[tip+2.65,z-width*.235];
 function entry(){return entryRecord(wall+.10,z-width*.235,1,0,2.44,'三号公寓东侧廊下入口',
   '东侧窗栏与底层退进参照校方维修近照，门扇及具体开间估建。',
   {spawn,source:entryPhotoSources.report+'#page=126',glass:'#849798'});}
 function under(x,pz){return x>=wall&&x<=tip+.12&&pz>=low&&pz<=high}
 return {b,build,entry,spawn,under,floor,focus:[tip,6,z]};
})();

// The field's east-side fitness path is documented in the same report.
// Position its reconstructed surface in the strip between the outer lane and
// the east mesh fence; the two existing fence openings stay unobstructed.
const fitnessWalk=(()=>{
 const field=CAMPUS.sports.find(s=>s.name==='志义体育场');
 const east=field.fence.runs.find(run=>run[0][0]>925&&run.at(-1)[1]-run[0][1]>100);
 const gate=field.fence.gates.find(([a,b])=>a[1]>650&&b[1]>650);
 const gx=(gate[0][0]+gate[1][0])/2,gz=(gate[0][1]+gate[1][1])/2;
 const path=[[gx,gz-.35],[gx+1,gz-2.7],[gx+4,gz-3.8],[916,gz-3.1],[926.5,667.8],[928.7,662],[930.3,648],
   ...east.slice(1).reverse().map(([x,z])=>[x-3.05,z]),[930.2,507.1],[927.5,504.8],[917,504.6]];
 const plantFree=(x,z)=>x>860&&z>498&&z<676&&strokeNear(x,z,path,2.3);
 function build(){
  line(path,3.45,'#b3ae9d');line(path,3.10,'#b47368');
  // Set the wheeled bin off the running surface, towards the fence.
  for(const i of [4,9]){
   const [x,z]=path[i],xx=x+2.08;
   box(xx,.47,z,.57,.82,.55,'#657c69');
   box(xx,.91,z,.64,.10,.61,'#526959');
   for(const sign of [-1,1])box(xx+sign*.22,.10,z-.17,.087,.18,.17,'#444c45');
   obstacle(rectPoints(xx,z,.64,.61));
  }
 }
 return {path,plantFree,build};
})();
