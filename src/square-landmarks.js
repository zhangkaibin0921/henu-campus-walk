const confuciusSite={x:559,z:666.65,source:'https://edf.henu.edu.cn/news/news/show-1856.html'};
// The east and west ends meet the two mapped approaches to the north rim.
const statueWalk=[[487.7,660.83],[510,658.65],[531,660.3],[542,661.65],[558,661.65],[572,659.4],[587.56,657.85]];
const statueAxis=[[552,654.7],[552,663.2]];
function onStatueWalk(x,z){
 return x>484&&x<591&&z>649&&z<667&&(strokeNear(x,z,statueWalk,2.65)||strokeNear(x,z,statueAxis,2.65));
}
function paintStatueWalk(){
 for(const path of [statueWalk,statueAxis])line(path,4.95,'#a2a198');
 for(const path of [statueWalk,statueAxis])line(path,4.60,'#cac6b9');
 for(let i=1;i<statueWalk.length;i++){
  const a=statueWalk[i-1],b=statueWalk[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len;
  for(let t=1;t<len;t+=1.8){
   const x=a[0]+dx*t,z=a[1]+dz*t;
   if(!strokeNear(x,z,statueAxis,2.55))line([[x-dz*2.28,z+dx*2.28],[x+dz*2.28,z-dx*2.28]],.055,'#aaa89e');
  }
 }
}
function plantStatueWalk(){
 for(let x=496;x<586;x+=8.3){
  const i=statueWalk.findIndex(p=>p[0]>x),a=statueWalk[i-1],b=statueWalk[i];
  const pathZ=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
  for(const side of [-1,1]){
   const z=pathZ+side*4.4;
   if(onStatueWalk(x,z)||Math.hypot(x-confuciusSite.x,z-confuciusSite.z)<5.2||courtElevation(x,z)<-.09)continue;
   if(nearBuilding(x,z,1.4)||roads.some(r=>strokeNear(x,z,r.p,r.w*.5+.65))||trees.some(t=>Math.hypot(x-t[0],z-t[1])<4.0))continue;
   detailedTree(x,z,8.55+.75*Math.sin(x*1.7+side),'broadleaf');
  }
 }
}
const bookstoreEvidence={
 text:'河大发布的购书通知记载店址为金明校区1号综合楼B1室。按现场反馈，从综合楼方向进入楼体下方，顺着楼梯一直下到平台，正前方就是书店门。入口开间、净高、招牌和室内陈设为估建。',
 sources:[
  {title:'河南大学 · 马伯庸读者见面会购书地址',url:'https://m.sohu.com/a/496015278_121117453/'},
  {title:'新华书店协会 · 河南大学校园书店',url:'https://www.xinhuabookstores.cn/gxsd/shownews.php?id=885'}
 ]
};
function buildConfuciusMonument(){
 const {x,z}=confuciusSite;
 const base=courtElevation(x,z),rise=base+.08;
 const f=academicModels.frame(x,z,0);
 const stone='#373836',lip='#51504a',bronze='#615b50',ridge='#796e5e',deep='#403e35';
 // A few low grass blades at the foot of the stone make the lawn legible at walking height.
 let seed=6514;
 const grassRandom=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<240;i++){
  const px=x+(grassRandom()-.5)*9.0,pz=z+(grassRandom()-.5)*5.9;
  if(Math.abs(px-x)<2.19&&Math.abs(pz-z)<1.84||onStatueWalk(px,pz))continue;
  if(Math.abs(courtElevation(px,pz)-base)>.001)continue;
  const h=.035+grassRandom()*.065,c=['#788e57','#899d66','#82945f'][i%3];
  tri([px-.029,base+.002,pz],[px+.031,base+.002,pz],[px+.05,base+h,pz+.018],c);
  tri([px,base+.002,pz-.033],[px,base+.002,pz+.032],[px-.028,base+h,pz+.04],c);
 }
 paintStatueWalk();
 for(const [y,w,h,d,color] of [[.08,4.4,.32,3.7,lip],[.32,3.78,.22,3.22,stone],[.52,3.35,.18,2.88,lip],[1.14,3.09,1.09,2.61,stone],[1.75,3.30,.17,2.82,lip],[1.90,2.79,.13,2.28,stone]])
   withMaterial(0,()=>box(x,y+rise,z,w,h,d,color));
 northModels.letters(f,'万世师表',0,1.17+rise,1.319,2.03,.41,'#dab268');
 obstacle(rectPoints(x,z,4.4,3.7));
 // Heights above the plinth are expressed in metres, using the scene scale.
 const p=(u,y,v)=>[x+u/1.14,1.97+rise+y/1.14,z+v/1.14];
 function loft(rows,color,fold=0){
  const n=32;
  const ring=([cx,y,cz,rx,rz],i)=>{
   const a=i*Math.PI*2/n,flute=1+fold*Math.cos(8*a+.5*y);
   return p(cx+rx*flute*Math.cos(a),y,cz+rz*flute*Math.sin(a));
  };
  for(let k=1;k<rows.length;k++)for(let j=0;j<n;j++)
   quad(ring(rows[k-1],j+1),ring(rows[k-1],j),ring(rows[k],j),ring(rows[k],j+1),color);
  const last=rows.at(-1);for(let j=0;j<n;j++)tri(p(last[0],last[1],last[2]),ring(last,j+1),ring(last,j),color);
 }
 function oval(u,y,v,rx,ry,rz,color){
  const rows=[];for(let j=0;j<=10;j++){const a=-Math.PI/2+Math.PI*j/10;rows.push([u,y+ry*Math.sin(a),v,Math.max(.002,rx*Math.cos(a)),Math.max(.002,rz*Math.cos(a))])}loft(rows,color);
 }
 function cord(points,r,color){
  for(let j=1;j<points.length;j++){
   const a=p(...points[j-1]),b=p(...points[j]),d=unit(sub(b,a)),s=unit(cross(d,Math.abs(d[1])>.85?[1,0,0]:[0,1,0])),t=cross(d,s);
   const ring=(v,k)=>v.map((q,i)=>q+r*(s[i]*Math.cos(k*Math.PI/3)+t[i]*Math.sin(k*Math.PI/3)));
   for(let k=0;k<6;k++)quad(ring(a,k),ring(b,k),ring(b,k+1),ring(a,k+1),color);
  }
 }
 for(const s of [-1,1])oval(s*.26,.10,.21,.25,.11,.37,deep);
 loft([[0,.12,0,.67,.39],[.01,.30,0,.75,.43],[.02,1.02,-.02,.61,.40],[0,1.96,0,.50,.34],[0,2.43,0,.62,.37],[0,2.91,-.02,.69,.36],[0,3.10,-.02,.31,.24]],bronze,.085);
 for(let i=-2;i<=2;i++){const u=i*.21;cord([[u,.22,.40-.17*Math.abs(i)/2],[u*.82,.82,.41-.14*Math.abs(i)/2],[u*.74,1.55,.35-.13*Math.abs(i)/2]],.018,ridge)}
 // Long hanging sleeves enclose forearms raised to the joined hands.
 for(const s of [-1,1]){
  loft([[s*.56,1.10,.10,.14,.17],[s*.56,1.24,.10,.23,.26],[s*.61,1.88,.13,.24,.30],[s*.63,2.51,.15,.26,.32],[s*.53,2.87,.05,.24,.28],[s*.39,2.98,0,.17,.18]],bronze,.06);
  cord([[s*.72,1.28,.21],[s*.77,1.97,.30],[s*.77,2.47,.30],[s*.60,2.68,.46],[s*.19,2.79,.55]],.117,bronze);
  cord([[s*.74,2.36,.33],[s*.55,2.54,.48],[s*.19,2.68,.55]],.030,ridge);
  cord([[s*.47,2.97,.21],[s*.30,2.71,.34],[-s*.16,2.27,.31]],.032,ridge);
 }
 oval(.015,2.80,.54,.21,.118,.105,ridge);oval(-.11,2.83,.52,.14,.09,.10,bronze);
 for(const s of [-1,1]){
  cord([[s*.71,1.27,.27],[s*.68,1.19,.34],[s*.52,1.21,.38],[s*.41,1.41,.39],[s*.36,2.32,.44],[s*.20,2.64,.51]],.035,ridge);
  cord([[s*.67,1.37,.31],[s*.59,1.34,.38],[s*.51,1.42,.39],[s*.47,2.13,.43]],.016,deep);
 }
 oval(0,3.31,.035,.288,.343,.248,bronze);
 for(const s of [-1,1]){
  oval(s*.272,3.30,.03,.055,.105,.064,ridge);
  cord([[s*.055,3.40,.267],[s*.16,3.41,.242],[s*.205,3.38,.201]],.022,deep);
  cord([[s*.05,3.23,.282],[s*.14,3.20,.245],[s*.18,3.17,.206]],.025,deep);
 }
 oval(0,3.30,.275,.067,.085,.071,ridge);
 loft([[.03,2.87,.37,.031,.030],[.02,3.02,.34,.115,.055],[0,3.15,.26,.17,.083],[0,3.22,.22,.16,.087]],deep,.11);
 for(const s of [-1,0,1])cord([[s*.11,3.15,.33],[s*.075,3.02,.39],[.026+s*.018,2.91,.394]],.016,ridge);
 loft([[0,3.51,-.005,.29,.25],[0,3.62,-.035,.25,.22],[0,3.69,-.06,.16,.15]],deep);
 oval(0,3.69,-.08,.14,.11,.13,deep);
}

const bookstoreSteps=16,bookstoreDrop=2.56,bookstoreStepRun=.34,bookstoreLanding=3.55,bookstoreHalfWidth=1.60;
const bookstoreRun=bookstoreLanding+bookstoreSteps*bookstoreStepRun;
const bookstoreClearHeight=2.72;
function bookstoreDoor(b){
 const wing=bounds(b.p),x=wing.r-bookstoreRun,z=wing.a+7.33;
 const e=entryRecord(x,z,1,0,2.65,'新华书店 · 尚书房 B1',bookstoreEvidence.text,
  {bookshop:true,source:bookstoreEvidence.sources[0].url,base:-bookstoreDrop,height:2.23});
 e.spawn=entryOffset(e,bookstoreRun+1.65);
 e.landing=entryOffset(e,1.45);
 return e;
}
// The same three ground-floor masses define the visible opening and its collision walls.
function bookstoreWalls(b){
 const wing=bounds(b.p),s=shopThreshold,north=s.z-bookstoreHalfWidth,south=s.z+bookstoreHalfWidth;
 const rect=(l,a,r,z)=>rectPoints((l+r)/2,(a+z)/2,r-l,z-a);
 return [rect(wing.l,wing.a,wing.r,north),rect(wing.l,south,wing.r,wing.b),rect(wing.l,north,s.x-.12,south)];
}
function bookstoreFloor(out){
 const risers=Math.max(0,Math.min(bookstoreSteps,Math.floor((out-bookstoreLanding)/bookstoreStepRun)+1));
 return -bookstoreDrop+risers*(bookstoreDrop-.08)/bookstoreSteps;
}
function bookstoreOutsideFloor(x,z){
 const e=shopThreshold,dx=x-e.x,dz=z-e.z,out=dx*e.nx+dz*e.nz;
 if(out<-.2||out>bookstoreRun||Math.abs(dx*e.nz-dz*e.nx)>bookstoreHalfWidth)return null;
 return bookstoreFloor(out);
}
function buildBookstoreApproach(e){
 const f=academicModels.frame(e.x,e.z,Math.atan2(-e.nx,e.nz)),half=bookstoreHalfWidth,end=bookstoreRun,base=e.base;
 const rect=(u,v,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
  const [x,,z]=f.pos(u+i*w/2,0,v+j*d/2);return [x,z];
 });
 fill(rect(0,end+1,half*2+.3,2.3),'#ccc6b8');
 const block=(...args)=>withMaterial(4,()=>f.block(...args));
 block(0,base-.065,bookstoreLanding/2,half*2,.13,bookstoreLanding+.02,'#a8a399');
 for(let i=0;i<bookstoreSteps;i++){
  const v=bookstoreLanding+(i+.5)*bookstoreStepRun,top=bookstoreFloor(v),bottom=base-.14;
  block(0,(top+bottom)/2,v,half*2,top-bottom,bookstoreStepRun+.002,'#bcb7a9');
  block(0,top+.005,v-bookstoreStepRun*.42,half*2,.01,.045,'#d8d1bd');
 }
 function cheek(u,lo,hi){
  const mid=(lo+hi)/2,len=hi-lo;
  block(u,(base+.12)/2,mid,.20,.12-base,len,'#b9b4a7');
  block(u,.13,mid,.28,.10,len,'#d0cbbb');
  obstacle(rect(u,mid,.20,len));
 }
 for(const side of [-1,1])cheek(side*(half+.10),0,end);
 // The rail follows the stair pitch, then runs level across the landing.
 const u=-half+.12,railY=v=>base+.86+Math.max(0,v-bookstoreLanding)*(bookstoreDrop-.08)/(end-bookstoreLanding);
 withMaterial(5,()=>{
  for(const [lo,hi] of [[.28,bookstoreLanding],[bookstoreLanding,end]]){
   const ring=v=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([dx,dy])=>f.pos(u+dx*.03,railY(v)+dy*.03,v));
   const a=ring(lo),b=ring(hi);
   for(let i=0;i<4;i++)quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],'#a4aaa3');
  }
  for(const v of [.42,bookstoreLanding,end-2.6,end-.25])f.block(u-.08,railY(v)-.04,v,.18,.07,.06,'#8d958e');
 });
 for(const v of [1.55,end-1.25]){
  f.block(0,bookstoreClearHeight-.05,v,.76,.09,.26,'#858d89');
  f.block(0,bookstoreClearHeight-.105,v,.64,.025,.19,'#f6f0d8');
 }
 withMaterial(5,()=>f.block(0,bookstoreClearHeight+.32,end+.19,2.92,.53,.16,'#435b50'));
 northModels.letters(f,'新华书店　B1',0,bookstoreClearHeight+.32,end+.29,2.34,.32,'#f7e9cd');
 f.block(0,-.13,-.08,e.width+.15,.34,.24,'#aea99b');
 withMaterial(5,()=>f.block(0,.35,0,3.14,.68,.22,'#435b50'));
 northModels.letters(f,'新华书店　尚书房',0,.35,.13,2.89,.41,'#f7e9cd');
}
function furnishBookstore(r){
 const bottom=0,half=r.w/2,oak='#ba9872',edge='#906c4a';
 r.zone('尚书房 · 图书陈列区',0,r.d/2,r.w,r.d);
 const shelf=(x,z,label,colors)=>{
  r.solid(x,z,3.15,.67);
  r.box(x,bottom+.98,z+.29,3.15,1.96,.08,edge);
  for(const side of [-1,1])r.box(x+side*1.54,bottom+.99,z,.09,1.98,.67,oak);
  for(let row=0;row<4;row++){
   const y=bottom+.12+.47*row;r.box(x,y,z,3.13,.085,.67,oak);
   for(let j=0;j<17;j++){
    const w=.118+(j%3)*.012,h=.29+((row+3*j)%5)*.023,bx=x-1.40+j*.174;
    r.box(bx,y+.045+h/2,z-.02,w,h,.42,colors[(j+row*3)%colors.length]);
    r.box(bx,y+.11,z-.235,w*.6,.019,.009,'#dfd2ae');
   }
  }
  r.box(x,bottom+1.99,z,3.25,.09,.74,edge);
  r.label(label,x,bottom+2.15,z-.07,1.36,.26,'front','#f4ebdc','#56685b');
 };
 const colors=['#546c74','#d3c7a8','#ab664e','#778878','#c5a25f','#7a6b70'];
 for(const [i,label] of ['文学','人文社科','外语','考研'].entries())shelf((i%2?1:-1)*3.55,4+Math.floor(i/2)*3.8,label,colors);
 shelf(-3.62,r.d-.46,'新书',colors);
 shelf(-.34,r.d-.46,'推荐阅读',colors);
 r.box(0,bottom+2.97,r.d-.07,8.1,.88,.12,'#576a5e');
 r.label('新华书店　尚书房',0,bottom+2.98,r.d-.15,4.56,.62,'front','#f4e6cc','#4d6457');
 r.box(2.85,bottom+.53,r.d-1.45,3.0,1.06,.81,oak);r.solid(2.85,r.d-1.45,3,.81);
 r.label('收银台',2.85,bottom+.71,r.d-1.87,1.04,.28,'front','#fff1d8','#725942');
 for(const s of [-1,1]){
  r.label('尚书房　B1',s*(half-.03),1.65,4.3,1.37,.36,s<0?'right':'left','#f3ebdb','#4d675c');
  for(const z of [2.4,6.3,10.2,14])r.box(s*3.0,r.h-.05,z,2.85,.075,.18,'#fff6e1');
 }
}
