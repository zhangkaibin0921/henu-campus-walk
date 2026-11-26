// Courtyard office and Zhongzhou hotel north/south of the west gate.
// Footprints use the official campus plan; roof and elevations are
// proportioned from HENU's high-resolution west-gate photograph.
// The arrival court is cut diagonally into the southeast corner of the block.
const hotelFront=(()=>{
  const x=272,z=617.5,k=Math.SQRT1_2,f=academicModels.frame(x,z,-Math.PI/4);
  const point=(u,v)=>[x+(u+v)*k,z+(v-u)*k];
  const polygon=(l,a,r,b)=>[[l,a],[r,a],[r,b],[l,b]].map(([u,v])=>point(u,v));
  const columns=[-10.65,-3.57,3.57,10.65],bollards=[-8.7,-5.8,-2.9,2.9,5.8,8.7];
  const treads=[[5.9,.60],[6.35,.45],[6.80,.30],[7.25,.15]];
  function level(px,pz){
    if(Math.abs(px-x)>17||Math.abs(pz-z)>17)return 0;
    const u=((px-x)-(pz-z))*k,v=((px-x)+(pz-z))*k;
    if(Math.abs(u)>12.35||v<-.1)return 0;
    return treads.find(([edge])=>v<=edge)?.[1]||0;
  }
  function draw(){
    const block=(u,y,v,w,h,d,color,id=4)=>withMaterial(id,()=>f.block(u,y,v,w,h,d,color));
    const apron=polygon(-12.5,5.5,12.5,17.5);
    diningForecourts.push(apron);fill(apron,'#b6aea4');
    for(let u=-12;u<=12;u+=3)line([point(u,6),point(u,17.5)],.10,'#998e83');
    for(let v=8;v<17.5;v+=3)line([point(-12.5,v),point(12.5,v)],.12,'#a29287');
    let start=-.08;
    for(const [end,h] of treads){
      block(0,h/2,(start+end)/2,24.7,h,end-start,'#a99483');
      block(0,h-.017,end-.04,24.7,.035,.08,'#cdc0b0');start=end;
    }
    block(0,4,.06,23.8,7.1,.14,'#667b79',3);
    for(let i=-5;i<=5;i++)block(i*2.18,4,.17,.09,6.86,.12,'#aaa99a',5);
    for(const y of [3.6,5.4,7.23])block(0,y,.18,23.8,.10,.13,'#a9aaa0',5);
    // Curved glass sidelights flank the usable central entrance.
    for(const center of [-4.9,4.9]){
      for(let i=0;i<12;i++){
        const at=(j,y)=>{const a=Math.PI*j/12;return f.pos(center+1.45*Math.cos(a),y,.22+.83*Math.sin(a))};
        withMaterial(3,()=>quad(at(i,.61),at(i+1,.61),at(i+1,2.91),at(i,2.91),'#748a86'));
        withMaterial(5,()=>quad(at(i,2.91),at(i+1,2.91),at(i+1,3.19),at(i,3.19),'#bcbeb0'));
        if(i%3===0){const p=at(i,1.79);box(p[0],p[1],p[2],.07,2.36,.07,'#b6b7ab')}
      }
    }
    for(const u of columns){
      obstacle(polygon(u-.58,3.84,u+.58,5.02));
      block(u,1.24,4.43,1.16,1.28,1.18,'#49423d');
      block(u,4.54,4.43,1,5.45,1.02,'#b79572');
      for(const y of [1.84,2.02])block(u,y,4.43,1.16,.08,1.19,'#c6ad89');
    }
    block(0,7.42,2.64,25.7,.68,5.9,'#cfc7b7');
    block(0,7.79,2.64,25.82,.10,5.99,'#b49b75',5);
    block(0,7.42,5.606,14.2,.47,.065,'#542e29',5);
    for(let u=-10;u<=10;u+=2.5)for(const v of [1.25,3.45,4.75])
      block(u,7.065,v,.15,.06,.23,'#f4e4bd',5);
    for(let u=-7.2;u<=7.21;u+=2.4)block(u,8.92,5.18,.065,2.26,.07,'#9a9488',5);
    for(const y of [8.07,9.16,9.91])block(0,y,5.18,14.5,.052,.08,'#a29a8a',5);
    northModels.letters(f,'中州颐和酒店',0,9.35,5.33,14,1.22,'#ae3d39');
    northModels.letters(f,'ZHONGZHOU YIHE HOTEL',0,8.29,5.34,10.4,.46,'#97423c');
    northModels.letters(f,'ZH',0,10.81,5.34,1.85,.68,'#ab3c37');
    for(let i=0;i<32;i++){
      const oval=(j,r)=>{const a=Math.PI*j/16;return f.pos(1.40*r*Math.cos(a),10.81+.52*r*Math.sin(a),5.34)};
      withMaterial(5,()=>quad(oval(i,1),oval(i+1,1),oval(i+1,.89),oval(i,.89),'#ab3c37'));
    }
    // Freestanding stone screen and its high rectangular opening.
    for(const [v,d] of [[1.45,2.9],[6.15,3.2]])block(12.55,4.98,v,.49,9.96,d,'#c9bca7');
    block(12.55,3.13,3.72,.49,6.26,1.74,'#c9bca7');
    block(12.55,9.26,3.72,.49,1.4,1.74,'#c9bca7');
    obstacle(polygon(12.30,0,12.80,7.75));
    for(const u of bollards){
      const [px,pz]=point(u,9.65);
      withMaterial(4,()=>cyl(px,.235,pz,.26,.47,'#b3afa2',12));
      obstacle(polygon(u-.24,9.41,u+.24,9.89));
    }
  }
  return {point,level,draw,photo:'https://pavo.elongstatic.com/i/tHotel800_600/nw_HzByty70nC.jpg'};
})();
const plazaArchitecture=(()=>{
  const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const cx=251,cz=802.7,rx=33.6,rz=26.8,thickness=7.8;
  const start=-.39, sweep=5.34, segments=64;
  const ringPoint=(angle,offset)=>[cx+(rx+offset)*Math.cos(angle),cz+(rz+offset)*Math.sin(angle)];
  const axis=start+(sweep+Math.PI*2)/2;
  const courtPoint=(along,across)=>[cx+along*Math.cos(axis)-across*Math.sin(axis),cz+along*Math.sin(axis)+across*Math.cos(axis)];
  function courtReserved(x,z){
    const dx=x-cx,dz=z-cz,t=dx*Math.cos(axis)+dz*Math.sin(axis),u=-dx*Math.sin(axis)+dz*Math.cos(axis);
    return t>=-8&&t<=43&&Math.abs(u)<10;
  }
  function officeForecourt(){
    // The aerial at 00:48 shows paired rows lining the gap in the crescent.
    const strip=(t0,t1,u0,u1)=>[courtPoint(t0,u0),courtPoint(t1,u0),courtPoint(t1,u1),courtPoint(t0,u1)];
    const patio=strip(-8,43,-9.5,9.5);
    fill(patio,'#bebeb6');
    for(let t=-7;t<43;t+=2.1)line([courtPoint(t,-9.5),courtPoint(t,9.5)],.09,'#aaa9a2');
    for(let u=-8.4;u<9.4;u+=2.8)line([courtPoint(-8,u),courtPoint(43,u)],.09,'#aeaea5');
    for(const side of [-1,1]){
      for(const t of [-3,6,15,24,33,41]){
        const u=side*6.3,[x,z]=courtPoint(t,u);
        if(nearBuilding(x,z,1.65)||roads.some(r=>strokeNear(x,z,r.p,r.w/2+.6)))continue;
        fill(strip(t-1.18,t+1.18,u-1.18,u+1.18),'#a6a59b');
        fill(strip(t-.98,t+.98,u-.98,u+.98),'#767d5d');
        detailedTree(x,z,5.6+.55*Math.cos(t+side),'broadleaf');
      }
    }
  }
  function arc(i,offset){return ringPoint(start+i*sweep/segments,offset)}
  const wingPlans=[rect(212.3,779.1,242.2,790.6),rect(212.3,815.0,242.2,826.5)];
  const hotelPlans=[
    rect(215.5,555.5,228.1,621.5),   // low west-facing conference / reception wing
    [[215.5,615],[252.5,615],[276.9,639.4],[215.5,639.4]],
    [[228.0,555.5],[274.5,555.5],[274.5,568.3],[243.8,584.0],[228,584]],
    [[264.9,568.3],[274.5,568.3],[281.4,608.1],[269.5,608.1]],
    [[247,604],[268,584],[281.4,608.1],[262.6,626.9],[250,614.3]]
  ];
  const obstacles=[...wingPlans,...hotelPlans];
  const groundInset=1.75;
  for(let j=0;j<segments;j+=8){
    const chunk=[];
    for(let k=j;k<=Math.min(j+8,segments);k++)chunk.push(arc(k,-groundInset));
    for(let k=Math.min(j+8,segments);k>=j;k--)chunk.push(arc(k,-thickness));
    obstacles.push(chunk);
  }
  for(let j=0;j<=segments;j+=3){
    const [x,z]=arc(j,-.23);obstacles.push(rect(x-.22,z-.22,x+.22,z+.22));
  }
  const [endX,endZ]=arc(segments,-.23);
  obstacles.push(rect(endX-.22,endZ-.22,endX+.22,endZ+.22));

  const finish=(id,action)=>typeof withMaterial==='function'?withMaterial(id,action):action();
  function solid(x,y,z,w,h,d,color,id=4){finish(id,()=>box(x,y,z,w,h,d,color))}
  function face(a,b,c,d,color,id=0){
    finish(id,()=>{tri(a,b,c,color);tri(a,c,d,color)});
  }
  function wall(a,b,lo,hi,color,id=4,push=0,left=0,right=1){
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    const at=(t,y)=>[a[0]+dx*t+push*dz/len,y,a[1]+dz*t-push*dx/len];
    face(at(left,lo),at(left,hi),at(right,hi),at(right,lo),color,id);
  }
  function planSlab(poly,lo,hi,wallCol,roofCol,id=4){
    for(let j=0;j<poly.length;j++)wall(poly[j],poly[(j+1)%poly.length],lo,hi,wallCol,id);
    const outline=poly.map(v=>v.slice());
    if(outline.reduce((s,v,i)=>s+v[0]*outline[(i+1)%outline.length][1]-v[1]*outline[(i+1)%outline.length][0],0)<0)outline.reverse();
    roof(outline,hi,roofCol);
  }
  function beam(a,b,y,w,height,color,id=5){
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),u=dz*w/(2*l),v=-dx*w/(2*l);
    const p=[[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]];
    planSlab(p,y,y+height,color,color,id);
  }
  function coping(poly,top){
    for(let j=0;j<poly.length;j++)beam(poly[j],poly[(j+1)%poly.length],top,.23,.33,'#cac6b7',4);
  }
  function ribbon(i,ro,ri,lo,hi,color,top){
    const a=arc(i,ro),b=arc(i+1,ro),c=arc(i+1,ri),d=arc(i,ri);
    wall(a,b,lo,hi,color,4);wall(c,d,lo,hi,color,4);
    face([a[0],hi,a[1]],[d[0],hi,d[1]],[c[0],hi,c[1]],[b[0],hi,b[1]],top,0);
    if(i===0)wall(d,a,lo,hi,color,4);
    if(i+1===segments)wall(b,c,lo,hi,color,4);
  }
  function insetWindow(a,b,t0,t1,y0,y1,glazing='#758789',push=.045){
    wall(a,b,y0,y1,'#565e5b',5,push,t0,t1);
    const inset=(t1-t0)*.049,mid=(t0+t1)/2;
    wall(a,b,y0+.072,y1-.072,glazing,3,push+.012,t0+inset,t1-inset);
    wall(a,b,y0+.06,y1-.06,'#afa99a',5,push+.028,mid-inset*.33,mid+inset*.33);
    wall(a,b,y1-(y1-y0)*.285,y1-(y1-y0)*.265,'#b6b1a2',5,push+.035,t0,t1);
  }
  function office(){
    const endStone='#c4ac98',band='#eee9dd',cream='#ded3be',top='#828078';
    // The front of the crescent is lifted above a covered colonnade. The
    // enclosure is behind it, leaving a pedestrian strip below the slab.
    for(let i=0;i<segments;i++){
      const a=arc(i,0),b=arc(i+1,0),c=arc(i+1,-thickness),d=arc(i,-thickness);
      const ga=arc(i,-groundInset),gb=arc(i+1,-groundInset);
      wall(ga,gb,.03,3.39,'#665f54',0);wall(c,d,.03,3.4,cream,4);
      if(i%2===0)insetWindow(ga,gb,.10,.90,.40,2.85,'#6c8283');
      ribbon(i,.12,-thickness-.07,3.38,3.88,band,'#bcb8a9');
      if(i%3===0){
        const [x,z]=arc(i,-.23);
        finish(4,()=>cyl(x,1.76,z,.24,3.47,'#c5b39c',10));
      }
      wall(a,b,3.85,21.05,cream,4);
      wall(c,d,3.85,21.05,cream,4);
      // Street-side and inner-court windows alternate between a curved wall
      // of paired punched lights and wide shaded gallery openings at the back.
      const paired=i>=25&&i<=50;
      for(let j=0;j<5;j++){
        const floor=3.86+j*3.39;
        if(paired){
          insetWindow(a,b,.27,.80,floor+.63,floor+2.62,'#84918f');
        }else{
          insetWindow(a,b,.035,.975,floor+.51,floor+2.76,'#748587');
        }
        insetWindow(c,d,.055,.944,floor+.52,floor+2.81,'#778888');
        ribbon(i,.22,-thickness-.18,floor+3.09,floor+3.35,band,'#d4cfc2');
      }
      ribbon(i,.28,-thickness-.25,21.03,21.43,band,'#a7a79c');
      // Two dark grey perimeter rings and radial slats form the pergola
      // above the recessed top gallery, seen clearly from the west gate.
      ribbon(i,.26,-.28,23.35,23.69,'#9ba7a7','#b7c0bb');
      ribbon(i,-thickness+.36,-thickness-.11,23.35,23.69,'#8c9b9e','#b7c0bc');
      for(let k=0;k<2;k++){
        const angle=start+(i+k*.5)*sweep/segments;
        beam(ringPoint(angle,.05),ringPoint(angle,-thickness+.05),23.17,.14,.22,'#b9afa0');
      }
      if(i%2===0){
        const u=arc(i,-.52),v=arc(i,-thickness+.5);
        for(const q of [u,v])solid(q[0],22.38,q[1],.16,1.94,.16,'#b2b1a3',5);
      }
      if(i===0||i===segments-1){
        const idx=i===0?0:segments;
        const outer=arc(idx,0),inner=arc(idx,-thickness);
        if(i===0)wall(inner,outer,.10,21.4,cream,4);else wall(outer,inner,.10,21.4,cream,4);
        const [x,z]=arc(idx,-thickness/2);
        solid(x,22.36,z,3.6,2.0,4.0,'#c6b39f');
        solid(x,23.49,z,3.8,.26,4.15,band);
      }
    }
    const last=arc(segments,-.23);
    finish(4,()=>cyl(last[0],1.75,last[1],.24,3.5,endStone,10));
    // Strong rectangular ends flank the curved centre. Each has a single
    // vertical stairwell slit; their side elevations carry regular office bays.
    for(const p of wingPlans){
      planSlab(p,0,22.2,endStone,top);
      coping(p,22.2);
      const z=(p[0][1]+p[2][1])/2, west=p[0][0];
      const frontA=p[3],frontB=p[0];
      for(let j=0;j<6;j++){
        const y=.55+j*3.45;
        insetWindow(frontA,frontB,.46,.555,y,y+2.63,'#716c63');
        for(const t of [.16,.82])wall(frontA,frontB,y+.18,y+1.43,'#796e60',5,.052,t,t+.021);
        for(const fi of [0,2]){
          const a=p[fi],b=p[(fi+1)%4];
          for(let k=0;k<9;k++){
            const t=.047+k*.102;
            // The double-height north entrance takes the place of these bays.
            const bayX=a[0]+(b[0]-a[0])*(t+.0305);
            if(p===wingPlans[0]&&fi===0&&j<2&&Math.abs(bayX-225.5)<3.55)continue;
            insetWindow(a,b,t,t+.061,y+.32,y+2.14,'#858985');
          }
        }
        for(let k=0;k<4;k++)wall(p[k],p[(k+1)%4],y+2.82,y+2.94,'#afa392',4,.053);
      }
      for(let k=0;k<4;k++)wall(p[k],p[(k+1)%4],21.54,21.73,'#dfd2bd',4,.085);
      solid(west+18.5,22.86,z,4.1,1.22,2.12,'#d8cbb5');
      for(let k=0;k<3;k++)solid(west+12+k*1.12,22.74,z+2.1,.80,.87,1.24,'#a4a99f',5);
    }
  }

  function hotel(){
    const limestone='#c8b9a5', edge='#ddd1bc',tar='#89887f';
    const tops=[8.8,20.0,7.5,10.2,7.5];
    hotelPlans.forEach((plan,j)=>{
      planSlab(plan,0,tops[j],limestone,tar);
      coping(plan,tops[j]);
    });
    const lower=hotelPlans[0],guest=hotelPlans[1];
    // Continuous square windows face the approach. The taller southern wing
    // has a vertical dark stair ribbon between the guest rooms and service bay.
    for(const [a,b,floors,bays] of [
      [lower[3],lower[0],2,13],[guest[3],guest[0],6,6],
      [guest[2],guest[3],6,19],[guest[0],guest[1],6,16],
      [guest[1],guest[2],6,6]
    ]){
      const front=b[0]===a[0]&&a[0]<216;
      for(let k=0;k<floors;k++){
        const y=.42+k*(floors===2?3.72:3.14);
        for(let j=0;j<bays;j++){
          const t=(j+.16)/bays;
          insetWindow(a,b,t,t+.63/bays,y+.39,y+(floors===2?2.66:2.29),'#8b918a');
        }
        wall(a,b,y+2.74,y+2.86,'#bbaf99',4,.056);
      }
      if(front&&floors===6){
        wall(a,b,.07,19.75,'#6e7169',5,.08,.298,.336);
        for(let k=0;k<9;k++)wall(a,b,.4+k*2.05,.48+k*2.05,'#c7b8a1',5,.11,.298,.336);
      }
    }
    const gallery=hotelPlans[2];
    const a=gallery[2],b=gallery[3];
    wall(a,b,1.3,6.81,'#6f8385',3,.07,.02,.98);
    for(let i=0;i<10;i++)wall(a,b,1.2,6.96,edge,4,.09,i*.10,i*.10+.026);
    for(let k=0;k<3;k++){
      const xx=236+k*6.7;
      solid(xx,8.66,570.2,2.98,1.96,2.3,'#c2bba9');
      solid(xx,9.68,570.2,3.18,.13,2.56,'#a9afa4',5);
    }
    const west=academicModels.frame(215.5,627.2,Math.PI/2);
    solid(215.47,20.01,627.2,.4,1.54,24.5,edge);
    northModels.letters(west,'中州颐和酒店',-1,19.98,.29,16.2,1.27,'#ab403a');
    hotelFront.draw();
  }
  return {office,hotel,obstacles,courtPoint,courtReserved,officeForecourt};
})();
const officeObstacles=plazaArchitecture.obstacles;
function buildPlazaBuilding(b,dim){
  if(b.name==='办公楼北翼'){plazaArchitecture.office();return true}
  if(b.name==='办公楼南翼')return true;
  if(b.name==='中州颐和酒店'){plazaArchitecture.hotel();return true}
  return false;
}
