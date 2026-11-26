// Small illustrative fixtures use the completed road network, tree positions,
// entrance reservations and collision map. Run after vegetation is in place.
function buildCampusFinish() {
  const steel='#7f8e84',black='#424e49',bronze='#a08c70';
  const sits=[];
  const link=campusRoundTube;
  function local(x,z,tx,tz,nx,nz) {
    const p=(u,y,v)=>[x+tx*u+nx*v,y,z+tz*u+nz*v];
    const xy=(u,v)=>[x+tx*u+nx*v,z+tz*u+nz*v];
    const face=tx*nz-tz*nx<0?(a,b,c,d,color)=>quad(a,d,c,b,color):quad;
    function rect(u,v,w,d){return [xy(u-w/2,v-d/2),xy(u+w/2,v-d/2),xy(u+w/2,v+d/2),xy(u-w/2,v+d/2)];}
    function slab(u,y,v,w,d,c) {
      face(p(u-w/2,y,v-d/2),p(u-w/2,y,v+d/2),p(u+w/2,y,v+d/2),p(u+w/2,y,v-d/2),c);
    }
    function block(u,y,v,w,h,d,c) {
      const l=u-w/2,r=u+w/2,f=v+d/2,b=v-d/2,t=y+h/2,low=y-h/2;
      slab(u,t,v,w,d,c);
      face(p(l,low,b),p(l,t,b),p(r,t,b),p(r,low,b),c);
      face(p(r,low,f),p(r,t,f),p(l,t,f),p(l,low,f),c);
      face(p(l,low,f),p(l,t,f),p(l,t,b),p(l,low,b),c);
      face(p(r,low,b),p(r,t,b),p(r,t,f),p(r,low,f),c);
    }
    return {x,z,p,xy,rect,slab,block};
  }
  for(const e of buildingEntries) {
    if(!e.synth||!e.width||e.building?.kind==='gate')continue;
    const m=local(e.x,e.z,e.nz,-e.nx,e.nx,e.nz),w=Math.min(2.44,e.width*.84);
    m.slab(0,.016,1.15,w,.61,'#535d54');
    for(let j=0;j<7;j++)m.slab(0,.020,.91+j*.081,w-.08,.018,'#6a7164');
  }
  // Narrow ribbed strips lie within the pavement shoulders already drawn by
  // the road layer. Sections end before intersections and the door approaches.
  const sidewalks=[];
  for(const road of roads) {
    if(road.w<6||road.w>11)continue;
    for(let i=1;i<road.p.length;i++){
      const a=road.p[i-1],b=road.p[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<32)continue;
      const tx=dx/len,tz=dz/len;
      for(let at=14;at<len-12;at+=24){
        const px=a[0]+tx*at,pz=a[1]+tz*at;
        for(const side of [-1,1]){
          const nx=-tz*side,nz=tx*side;
          sidewalks.push({px,pz,tx,tz,nx,nz,road,w:road.w});
        }
      }
    }
  }
  const untouched=(x,z)=>inside(x,z,CAMPUS.boundary)&&!wet(x,z)&&!nearBuilding(x,z,.42)&&!entranceReserved(x,z);
  const awayFromCrossing=(x,z,road)=>!roads.some(r=>r!==road&&strokeNear(x,z,r.p,r.w*.5+.64));
  let strips=0;
  for(let i=0;i<sidewalks.length&&strips<11;i+=7) {
    const g=sidewalks[i],offset=g.w*.5+.73,f=local(g.px+g.nx*offset,g.pz+g.nz*offset,g.tx,g.tz,g.nx,g.nz);
    if(sits.some(q=>Math.hypot(q[0]-f.x,q[1]-f.z)<32))continue;
    if(![-6,-3,0,3,6].every(u=>{const [x,z]=f.xy(u,0);return untouched(x,z)&&awayFromCrossing(x,z,g.road);} ))continue;
    for(let k=0;k<20;k++) {
      const at=-5.70+k*.60;
      f.slab(at,.012,0,.588,.38,'#b5a37b');
      if(k===0||k===19){
        for(const u of [-.15,0,.15])for(const v of [-.10,.10])f.slab(at+u,.018,v,.057,.057,'#ccb98c');
      }else for(const v of [-.11,0,.11])f.slab(at,.018,v,.50,.034,'#c6b488');
    }
    sits.push([f.x,f.z]);strips++;
  }
  // Flush soil pits mark selected street trees on the hardscape margins.
  let pits=0;
  for(let i=0;i<trees.length&&pits<65;i+=3) {
    const [x,z,r]=trees[i];if(r>.60||entranceReserved(x,z))continue;
    let edge=Infinity;
    for(const rd of roads){
      if(rd.w<6||!strokeNear(x,z,rd.p,rd.w*.5+3.9))continue;
      for(let j=1;j<rd.p.length;j++)edge=Math.min(edge,Math.abs(segmentDist(x,z,rd.p[j-1],rd.p[j])-rd.w*.5));
    }
    if(edge<.65||edge>3.8||wet(x,z))continue;
    const m=local(x,z,1,0,0,1),w=1.49;
    fill(m.rect(0,0,w,w),'#b4b4a5');fill(m.rect(0,0,w-.20,w-.20),'#796f59');
    for(const s of [-1,1])for(let k=0;k<5;k++)fill(m.rect(s*.505,-.44+k*.22,.19,.055),'#696e5e');
    pits++;
  }
  function bike(f,u,v,color) {
    // Local v is the bicycle's direction of travel; each wheel has a thin
    // open rim and spokes, with the diamond frame and fork visible at eye level.
    const at=(long,y,shift=0)=>f.p(u+shift,y,v+long);
    for(const axle of [-.60,.60]){
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8,b=(i+1)*Math.PI/8;
        const rim=(t,r,offset)=>at(axle+Math.cos(t)*r,.341+Math.sin(t)*r,offset);
        quad(rim(a,.337,-.027),rim(b,.337,-.027),rim(b,.337,.027),rim(a,.337,.027),'#414944');
        for(const s of [-1,1])quad(rim(a,.337,s*.027),rim(b,.337,s*.027),rim(b,.297,s*.027),rim(a,.297,s*.027),'#5f6760');
        if(i%2===0)link(at(axle,.341),rim(a,.297,0),.008,'#aeb7a8',3);
      }
    }
    const rear=at(-.60,.341),pedal=at(-.06,.28),saddle=at(-.225,.78),head=at(.36,.72),front=at(.60,.341);
    for(const [a,b] of [[rear,pedal],[pedal,saddle],[saddle,rear],[saddle,head],[head,pedal],[head,front]])link(a,b,.031,color,5);
    link(saddle,at(-.24,.875),.023,steel);link(head,at(.36,.91),.025,steel);
    link(at(.36,.91,-.19),at(.36,.91,.19),.024,black);
    f.block(u,.88,v-.24,.15,.068,.27,black);link(at(-.06,.28,-.105),at(-.06,.28,.105),.024,black);
  }
  function rack(f,id) {
    for(let k=0;k<4;k++){
      const u=(k-1.5)*.91;
      for(const s of [-1,1]){
        link(f.p(u,.04,s*.43),f.p(u,.65,s*.43),.036,steel,6);
        link(f.p(u,.65,s*.43),f.p(u,.76,s*.34),.036,steel,6);
      }
      link(f.p(u,.76,-.34),f.p(u,.76,.34),.036,steel,6);
      if(k===1||k===3)bike(f,u-.15,0,['#638e8a','#a38b61','#78906b','#a16f59'][(id+k)%4]);
    }
    obstacle(f.rect(0,0,3.47,2.10));
  }
  function bench(f) {
    for(let j=0;j<4;j++)f.block(0,.46,-.23+j*.137,2.04,.078,.116,j%2?'#a38767':'#ad906d');
    for(let j=0;j<2;j++)f.block(0,.69+j*.14,.26,2.04,.111,.062,'#a78b69');
    for(const u of [-.69,.69]){
      f.block(u,.25,0,.093,.49,.41,black);f.block(u,.63,.23,.063,.48,.07,black);
    }
    obstacle(f.rect(0,0,2.06,.64));
  }
  function litterBins(f){
    for(const [i,color] of ['#547c86','#73786e'].entries()){
      const u=1.66+i*.49;
      f.block(u,.45,0,.46,.86,.44,'#748077');
      f.block(u,.33,-.225,.40,.45,.024,color);
      f.block(u,.72,-.228,.33,.17,.025,'#323e39');
      f.block(u,.92,0,.52,.062,.49,'#a2aaa0');
      f.block(u,.36,-.245,.16,.034,.014,'#d5d6c3');
    }
    obstacle(f.rect(1.91,0,1.01,.50));
  }
  // Bicycles stand outside the west row of noticeboards, clear of the passage.
  const strip=local(teachingNoticeWalk.x-2.64,teachingNoticeWalk.z-2.1,0,1,-1,0);
  for(const [i,u] of [-1.55,-.67,.35,1.51].entries()){
    bike(strip,u,(i%2)*.13,['#618a93','#718071','#88776a','#526f76'][i]);
    obstacle(strip.rect(u,(i%2)*.13,.44,1.85));
  }
  for(const [j,offset] of [-6.8,1.1,7.2].entries()){
    const {x,z}=libraryCycles,stand=local(x-1.2,z+offset,0,1,-1,0);
    rack(stand,j);sits.push([stand.x,stand.z]);
  }
  // Park against the two flanks of the gallery, clear of the through route.
  for(const x of [computingComplex.passage.west-1.9,computingComplex.passage.east+2.1]){
    const stand=local(x,598.8,1,0,0,1);
    rack(stand,1);sits.push([x,598.8]);
  }
  const facilities=buildingEntries.filter((e,i,arr)=>e.building&&/宿舍|公寓|餐厅|学院|图书馆|综合楼|教学楼/.test(e.building.name)&&
    arr.findIndex(v=>v.building===e.building)===i);
  let added=0,racks=0;
  for(const e of facilities) {
    if(added>=12)break;
    const parking=racks<4&&(/公寓|餐厅/.test(e.building.name)||added%4===0);
    const width=parking?3.8:2.28,depth=parking?2.18:.86;
    const candidates=sidewalks.map(g=>({g,distance:Math.hypot(g.px-e.x,g.pz-e.z)}))
        .filter(v=>v.distance<67).sort((a,b)=>a.distance-b.distance);
    for(const {g} of candidates){
      const off=g.w*.5+2.15+depth*.5,f=local(g.px+g.nx*off,g.pz+g.nz*off,g.tx,g.tz,g.nx,g.nz);
      if(sits.some(q=>Math.hypot(q[0]-f.x,q[1]-f.z)<15))continue;
      if(trees.some(([x,z,rad])=>Math.hypot(x-f.x,z-f.z)<width*.52+rad+.33))continue;
      const pts=[[f.x,f.z],...f.rect(0,0,width+.40,depth+.40)];
      if(!pts.every(([x,z])=>untouched(x,z)&&awayFromCrossing(x,z,g.road)&&
        !CAMPUS.sports.some(s=>Math.abs(s.x-x)<s.w*.5+1&&Math.abs(s.z-z)<s.d*.5+1)))continue;
      fill(f.rect(0,0,width+.62,depth+.56),'#c0bfae');
      if(parking){rack(f,racks);racks++;}else{
        bench(f);
        const footprint=f.rect(1.91,0,1.25,.74);
        if(footprint.every(([x,z])=>untouched(x,z)&&awayFromCrossing(x,z,g.road)&&
            !trees.some(([tx,tz,r])=>Math.hypot(x-tx,z-tz)<r+.92))){
          fill(footprint,'#c0bfae');litterBins(f);
        }
      }
      sits.push([f.x,f.z]);added++;break;
    }
  }
}
