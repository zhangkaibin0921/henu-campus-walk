// North science precinct. Plans are aligned to the HENU map and Esri World
// Imagery. Life Sciences exterior: bio.henu.edu.cn/info/1058/3665.htm and
// PuU's exchange report (c040.pu.edu.tw/var/file/73/1073/img/907/810669802.pdf).
// Chemistry portico: photograph captioned 河南大学化学化工学院 in Phoenix's
// HENU centenary gallery. Beiyuan roof volumes follow the aerial image.
const northModels=(()=>{
  const stone='#c8c3b5', pale='#dedacb', soffit='#acaa9e', cool='#d1d1c9';
  const roofGray='#8b8980', glazed='#78969a', frameMetal='#a4aeaa';
  const rect=(loX,loZ,hiX,hiZ)=>[[loX,loZ],[hiX,loZ],[hiX,hiZ],[loX,hiZ]];
  function frame(x,z,angle=0){
    const c=Math.cos(angle),s=Math.sin(angle);
    const pos=(u,y,v)=>[x+c*u-s*v,y,z+s*u+c*v];
    const plan=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
    return {pos,plan};
  }
  const world=frame(0,0),entry=frame(846.7,319.1,Math.PI/2);
  const food=frame(819,405,.68),chem=frame(757,303);
  const lifeNorth=rect(837.7,290,880,305.8),lifeSouth=[[824.7,343],[832,334],[879.2,334],[879.2,354],[824.7,354]];
  const lifeCore=rect(845.9,305.5,865.7,334.5);
  const chemRear=[[705,291],[827,291],[821,305],[711,305],[711,298]];
  const chemEntrance=[[728,304.6],[783.8,304.6],[770.3,318.8],[743.0,318.8]];
  const foodMain=[[-19.1,-15.6],[16.8,-15.6],[17.9,20.6],[-19.2,20.2]].map(([u,v])=>food.plan(u,v));
  const foodSide=[[16.75,-18.65],[25.15,-18.65],[26.7,25.05],[18.4,25.05]].map(([u,v])=>food.plan(u,v));
  // Surveyed OSM footprint w716761648 includes the two stair towers at the
  // northwest face and the raised, long southeast range.
  const foodGround=typeof surveyedCampusParts!=='undefined'&&surveyedCampusParts.buildingUpdates['北苑餐厅']?
    surveyedCampusParts.buildingUpdates['北苑餐厅'].p:
    [[-21.4,-13.3],[-27.9,-13.3],[-28.3,-24.2],[-19.7,-24.1],[-19.4,-15.7],[-2.5,-15.6],[-2.5,-16.8],[16.7,-16.6],[16.6,-18.9],[25.3,-18.8],[27,25.3],[18.3,25.1],[18.2,21],[-19.4,20.4],[-19.3,24.3],[-26.4,24.2],[-26.7,13.9],[-20.7,13.9]].map(([u,v])=>food.plan(u,v));
  const circle=Array.from({length:40},(_,i)=>[804.2+12.3*Math.cos(i*Math.PI/20),344+12.3*Math.sin(i*Math.PI/20)]);
  const connector=rect(815,341.7,825.6,346.3);
  const obstacles=[lifeNorth,lifeSouth,lifeCore,circle,connector,chemRear,foodGround];
  for(const [x,z] of [[744.1,317.63],[750.2,317.63],[756.6,317.63],[762.9,317.63],[769.4,317.63],
    [730.2,305.7],[736,311.2],[781.8,305.7],[776.8,311.1]]){
    obstacles.push(rect(x-.34,z-.34,x+.34,z+.34));
  }
  for(const u of [-10.2,-3.45,3.45,10.2]){
    const [x,z]=entry.plan(u,5.6);obstacles.push(rect(x-.23,z-.23,x+.23,z+.23));
  }
  function quadMat(a,b,c,d,color,id){
    withMaterial(id,()=>{tri(a,b,c,color);tri(a,c,d,color)});
  }
  function solid(f,u,y,v,w,h,d,color,id=4){
    const a=u-w/2,b=u+w/2,lo=y-h/2,hi=y+h/2,m=v-d/2,n=v+d/2,P=f.pos;
    withMaterial(id,()=>{
      quad(P(a,lo,n),P(b,lo,n),P(b,hi,n),P(a,hi,n),color);
      quad(P(b,lo,m),P(a,lo,m),P(a,hi,m),P(b,hi,m),color);
      quad(P(a,lo,m),P(a,lo,n),P(a,hi,n),P(a,hi,m),color);
      quad(P(b,lo,n),P(b,lo,m),P(b,hi,m),P(b,hi,n),color);
      quad(P(a,hi,m),P(a,hi,n),P(b,hi,n),P(b,hi,m),color);
      quad(P(a,lo,n),P(a,lo,m),P(b,lo,m),P(b,lo,n),color);
    });
  }
  function wall(a,b,l,r,lo,hi,color,id=4,push=0){
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    const at=(t,y)=>[a[0]+t*dx+push*dz/len,y,a[1]+t*dz-push*dx/len];
    quadMat(at(l,lo),at(l,hi),at(r,hi),at(r,lo),color,id);
  }
  function slab(plan,lo,hi,color,top){
    for(let i=0;i<plan.length;i++)wall(plan[i],plan[(i+1)%plan.length],0,1,lo,hi,color);
    roof(plan.map(v=>v.slice()),hi,top);
  }
  function coping(plan,hi){
    for(let i=0;i<plan.length;i++)wall(plan[i],plan[(i+1)%plan.length],0,1,hi,hi+.28,pale,4,.028);
  }
  function pane(a,b,t0,t1,lo,hi,color=glazed,divisions=2){
    wall(a,b,t0,t1,lo,hi,'#556664',5,.043);
    wall(a,b,t0+.0015,t1-.0015,lo+.07,hi-.07,color,3,.056);
    const len=Math.hypot(a[0]-b[0],a[1]-b[1]);
    for(let i=1;i<divisions;i++){
      const t=t0+(t1-t0)*i/divisions;
      wall(a,b,t-.029/len,t+.029/len,lo,hi,frameMetal,5,.071);
    }
    wall(a,b,t0,t1,hi-.40,hi-.33,frameMetal,5,.078);
  }
  function letters(f,text,u,y,v,width,height,color){
    if(typeof document==='undefined')return;
    const cv=document.createElement('canvas');cv.width=320;cv.height=52;
    const g=cv.getContext('2d');g.font='bold 39px KaiTi,STKaiti,SimSun,serif';g.fillStyle='#000';
    g.textAlign='center';g.textBaseline='middle';g.fillText(text,160,27,310);
    const data=g.getImageData(0,0,320,52).data;
    let xmin=320,xmax=0,ymin=52,ymax=0;
    for(let row=0;row<52;row++)for(let k=0;k<320;k++)if(data[(row*320+k)*4+3]>100){
      xmin=Math.min(xmin,k);xmax=Math.max(xmax,k+1);ymin=Math.min(ymin,row);ymax=Math.max(ymax,row+1);
    }
    if(xmax<=xmin||ymax<=ymin)return;
    const W=xmax-xmin,H=ymax-ymin;
    for(let row=ymin;row<ymax;row++){
      let first=-1;
      for(let k=xmin;k<=xmax;k++){
        const ink=k<xmax&&data[(row*320+k)*4+3]>100;
        if(ink&&first<0)first=k;
        if(!ink&&first>=0){
          const l=u+width*((first-xmin)/W-.5),r=u+width*((k-xmin)/W-.5);
          const top=y+height*(.5-(row-ymin)/H);
          quadMat(f.pos(l,top,v),f.pos(l,top-height/H,v),f.pos(r,top-height/H,v),f.pos(r,top,v),color,5);
          first=-1;
        }
      }
    }
  }
  function cylinder(x,z,y0,y1,r,color,id=4,n=24){
    withMaterial(id,()=>cyl(x,(y0+y1)/2,z,r,y1-y0,color,n));
  }
  // Permanent entrance only; banners, painted stair decorations and welcome
  // installations in the 2023 inauguration photo were temporary.
  function life(){
    for(const [p,height] of [[lifeNorth,17.4],[lifeSouth,18.0],[lifeCore,16.6]]){
      slab(p,0,height,stone,roofGray);coping(p,height);
      for(let i=0;i<p.length;i++){
        const a=p[i],b=p[(i+1)%p.length],len=Math.hypot(a[0]-b[0],a[1]-b[1]);
        const bays=Math.max(1,Math.round(len/5.3)),southFace=p===lifeSouth&&i===3;
        for(let j=0;j<bays;j++){
          if(southFace&&j===bays-1)continue;
          const t0=(j+.14)/bays,t1=(j+.88)/bays;
          for(let k=0;k<4;k++){
            const y=.90+4.12*k;
            pane(a,b,t0,t1,y,y+2.38,k%2?'#82969a':'#7a8d91',3);
            wall(a,b,t0-.025/bays,t1+.025/bays,y-.14,y-.04,soffit,4,.165);
          }
          if(j%2===1)for(let k=1;k<4;k++){
            const t=(j+.89)/bays,xx=a[0]+(b[0]-a[0])*t,zz=a[1]+(b[1]-a[1])*t;
            const dx=b[0]-a[0],dz=b[1]-a[1],f=frame(xx,zz,Math.atan2(dz,dx));
            solid(f,0,1.04+k*4.12,-.22,.78,.48,.42,'#b3b4aa',5);
            solid(f,0,1.08+k*4.12,-.445,.48,.29,.03,'#888f85',5);
          }
        }
      }
    }
    // Gold, vertically stacked characters at the end of the south wing,
    // photographed next to the cylindrical auditorium in the exchange report.
    Array.from('生命科学学院').forEach((ch,i)=>letters(world,ch,827.4,15.55-i*1.76,354.085,1.29,1.48,'#b69655'));
    // Open structural grid across the stepped courtyard. Three bays rise in
    // front of a second tier of gallery glazing. An open square frame crowns it.
    const screenV=5.6,stepFront=18.5,stepBack=7.8;
    for(let i=0;i<16;i++){
      const dy=(i+1)*.217,v=stepFront-(i+.5)*(stepFront-stepBack)/16;
      solid(entry,0,dy/2,v,21.6,dy,(stepFront-stepBack)/16+.003,'#c6c3b8');
    }
    solid(entry,0,1.743,4.77,21.8,3.485,6.24,pale);
    const a=entry.plan(-10.5,1.74),b=entry.plan(10.5,1.74);
    // f.pos plane points west, so the projected glass is slightly farther west.
    for(let k=0;k<3;k++)for(let j=0;j<4;j++)
      pane(b,a,j/4+.012,(j+1)/4-.012,3.77+3.94*k,6.91+3.94*k,'#7c959a',3);
    for(const u of [-10.2,-3.45,3.45,10.2]){
      solid(entry,u,10.0,screenV,.49,13.1,.49,pale);
      solid(entry,u,15.99,3.7,.43,.43,4.2,pale);
    }
    for(const y of [7.48,11.64,16.30])solid(entry,0,y,screenV,21.05,.56,.57,pale);
    for(const v of [1.48,-2.94]){
      for(const u of [2.05,8.35])solid(entry,u,17.89,v,.61,3.44,.64,'#a6a8a3');
      solid(entry,5.20,19.46,v,6.91,.65,.65,'#acada8');
    }
    for(const u of [2.05,8.35])solid(entry,u,19.46,-.73,.62,.65,4.42,'#acada8');
    solid(entry,0,10.02,screenV+.37,9.1,1.67,.20,'#dedace');
    letters(entry,'生命科学学院',0,10.26,screenV+.50,7.43,.83,'#994c4b');
    letters(entry,'SCHOOL OF LIFE SCIENCES',0,9.58,screenV+.50,7.20,.26,'#92544d');
    // Faceted glazing stands in front of the flat rear doors. Its central span
    // starts above head height so the landing remains clear to the threshold.
    const glazing=[[-4.20,3.45],[-3.42,5.0],[-1.80,5.68],[0,5.92],[1.80,5.68],[3.42,5.0],[4.20,3.45]];
    for(let i=0;i<glazing.length-1;i++){
      const [a,v]=glazing[i],[b,w]=glazing[i+1],pt=(t,y)=>entry.pos(a+(b-a)*t,y,v+(w-v)*t);
      quadMat(pt(0,6.59),pt(1,6.59),pt(1,9.14),pt(0,9.14),i%2?'#62828b':'#708d94',3);
      for(const y of [6.64,7.91,9.10])quadMat(pt(0,y),pt(1,y),pt(1,y+.066),pt(0,y+.066),frameMetal,5);
      solid(entry,a,7.86,v+.02,.085,2.57,.092,frameMetal,5);
      quadMat(pt(0,6.62),entry.pos(a,6.65,1.7),entry.pos(b,6.65,1.7),pt(1,6.62),'#a2b2b0',5);
    }
    solid(entry,4.20,7.86,3.47,.085,2.57,.092,frameMetal,5);
    for(const u of [-10.95,10.95]){
      for(let i=0;i<6;i++){
        const v=stepFront-.50-i*2.02,ht=.30+i*.65;
        solid(entry,u,ht+.54,v,.085,1.08,.085,'#9ba59f',5);
      }
      const P=entry.pos;
      for(const h of [.42,.77,1.12])
        quadMat(P(u,h,stepFront),P(u,h+.072,stepFront),P(u,h+3.50,stepBack),P(u,h+3.428,stepBack),frameMetal,5);
    }
    // White drain stacks and silver ducts are visible on both courtyard wings.
    for(const [z,side] of [[306.0,1],[333.8,-1]])for(const [x,r] of [[839.9,.105],[843.1,.17]]){
      cylinder(x,z,1.1,16.9,r,'#b6bab5',5,10);
      for(let y=2.9;y<16.5;y+=2.35)cylinder(x,z,y,y+.11,r+.035,'#8c9795',5,10);
      solid(world,x,16.85,z-side*.31,r*2,.25,.80,'#bfc3bc',5);
    }
    for(const [x,z] of [[865,342],[871,342]])solid(world,x,18.40,z,3.9,.70,2.15,'#899ba5',5);
  }
  function hall(){
    // Low cylindrical volume and three parallel roof strips are distinct on
    // the aerial image. The handwritten student report shows its flush slit windows.
    cylinder(804.2,344,0,10.85,12.30,stone,4,44);
    cylinder(804.2,344,10.85,11.18,12.54,pale,4,44);
    cylinder(804.2,344,11.18,11.24,12.12,roofGray,0,44);
    for(let k=0;k<40;k++){
      const a=circle[k],b=circle[(k+1)%40];
      if(k%3===1){
        pane(a,b,.12,.86,5.16,5.93,'#84918c',1);
        pane(a,b,.12,.86,2.35,3.10,'#75817e',1);
      }
    }
    const f=frame(804.2,344,.63);
    for(const v of [-4.8,0,4.8]){
      solid(f,.4,11.43,v,13.5,.48,1.40,'#92948a',5);
      solid(f,.4,11.72,v,13.7,.13,1.52,'#a7aaa0',5);
    }
    slab(connector,0,3.55,stone,'#a3a295');
    for(const side of [-1,1])for(let i=0;i<5;i++){
      const z=344+side*2.31;
      solid(world,815.8+i*1.95,1.79,z,1.59,2.30,.07,'#849597',3);
    }
  }
  function chemistry(){
    slab(chemRear,0,18.10,'#d0cfc2',roofGray);coping(chemRear,18.10);
    for(let i=0;i<chemRear.length;i++){
      const a=chemRear[i],b=chemRear[(i+1)%chemRear.length],len=Math.hypot(a[0]-b[0],a[1]-b[1]);
      const bays=Math.max(2,Math.round(len/4.5));
      for(let j=0;j<bays;j++)for(let k=0;k<4;k++){
        const base=1.02+4.06*k;
        pane(a,b,(j+.11)/bays,(j+.89)/bays,base,base+2.40,'#81989a',3);
      }
      for(let k=1;k<4;k++)wall(a,b,0,1,4.0*k,4.0*k+.27,'#e1dfd1',4,.14);
    }
    // The trapezoid on the map is a portico. Its glass entrance is set at
    // the back, behind a high flat, white canopy resting on slim columns.
    slab(chemEntrance,13.48,14.47,pale,'#a6a597');
    const underneath=chemEntrance.map(([x,z])=>[x,13.48,z]);
    quadMat(...underneath,soffit,4);
    coping(chemEntrance,14.47);
    for(const x of [744.1,750.2,756.6,762.9,769.4]){
      cylinder(x,317.63,.27,13.49,.39,'#d3d4cd',4,16);
      cylinder(x,317.63,.05,.30,.57,'#b6b7aa',4,12);
    }
    for(const [x,z] of [[730.2,305.7],[736.0,311.2],[781.8,305.7],[776.8,311.1]]){
      cylinder(x,z,0,13.50,.32,'#c6c9c0',4,12);
    }
    // Lettering is from the labelled centenary-era image and the reference map.
    letters(chem,'化学化工学院',-.55,14.02,15.84,13.8,.67,'#a35a52');
    for(let i=0;i<6;i++){
      const dy=(i+1)*.10;
      solid(chem,0,dy/2,17.40-i*.42,27.1,dy,.43,'#c6c5b7');
    }
    solid(chem,0,.30,8.57,27.4,.6,14.96,'#d1cebf');
    for(let k=0;k<3;k++)for(let j=0;j<7;j++){
      const a=[773,305.025],b=[741,305.025];
      pane(a,b,j/7+.005,(j+1)/7-.005,.63+k*4.14,4.59+k*4.14,glazed,3);
    }
    // Small pale facing tiles above a heavier stone base in the hall repair photo.
    for(const u of [-5.95,-1.42,5.65,10.2]){
      solid(chem,u,3.07,2.105,.79,4.94,.13,'#d5c9c2');
      for(let y=1.86;y<5.55;y+=.25)solid(chem,u,y,2.178,.79,.012,.012,'#b8aea8');
      for(const offset of [-.24,0,.24])solid(chem,u+offset,3.68,2.179,.014,3.68,.012,'#b8aea8');
      solid(chem,u,1.22,2.15,.92,1.24,.20,'#b4aca6');
      solid(chem,u,1.83,2.16,.96,.055,.23,'#c4bbb2');
    }
    solid(chem,-1.42,1.18,2.256,.36,.32,.025,'#7c7b76',5);
    for(let j=0;j<5;j++)solid(chem,-1.42,1.06+j*.053,2.274,.32,.017,.022,'#aaa8a1',5);
    // Service plant and several small ridge lights appear on the long roof.
    for(let k=0;k<10;k++){
      const xx=716+k*10.9;
      solid(world,xx,18.54,298.3,2.18,.72,1.33,'#a5a89e',5);
      if(k%2===0)solid(world,xx+1.9,18.66,296.6,.52,1.02,.52,'#aab3ad',5);
    }
  }
  function cafeteria(){
    // The aerial view resolves the rotated square main volume, sunken central
    // roof, two light end canopies and narrow separate service range. Window
    // subdivisions are an approximation; individual tenant signs are omitted.
    const slabPlan=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>food.plan(u,v));
    // The pale forecourt widens along the canteen's southwest face in the aerial.
    const apron=[[-18,19],[15.5,19],[18.5,27],[11.8,31],[-13,30],[-19,26]].map(([u,v])=>food.plan(u,v));
    diningForecourts.push(apron);fill(apron,'#c9c6b8');
    paint.save();polyPath(apron);paint.clip();
    for(let u=-19;u<=19;u+=2)line([food.plan(u,18),food.plan(u,32)],.075,'#acaa9d');
    for(let v=19;v<32;v+=2)line([food.plan(-20,v),food.plan(20,v)],.075,'#b5b2a7');
    paint.restore();
    slab(foodGround,0,4.01,'#c0b9a9','#afa99b');
    slab(foodMain,4.01,8.50,'#c0b9a9','#a49884');
    slab(foodSide,4.01,8.08,'#c4c2ae','#a1a496');
    for(let i=0;i<foodGround.length;i++){
      const a=foodGround[i],b=foodGround[(i+1)%foodGround.length],n=Math.floor(Math.hypot(a[0]-b[0],a[1]-b[1])/3.8);
      for(let k=0;k<n;k++)pane(a,b,(k+.09)/n,(k+.88)/n,.64,3.06,'#81928f',3);
    }
    for(const [p,top] of [[foodMain,8.5],[foodSide,8.08]]){
      coping(p,top);
      for(let i=0;i<p.length;i++){
        const a=p[i],b=p[(i+1)%p.length],bays=Math.max(2,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/4.1));
        for(let j=0;j<bays;j++)pane(a,b,(j+.09)/bays,(j+.88)/bays,4.73,6.71,'#839595',3);
        wall(a,b,0,1,4.00,4.25,'#d0cbbb',4,.095);
      }
    }
    for(const p of [slabPlan(-16,-17,13,-11.2),slabPlan(-16,9.7,13,15.3),slabPlan(-16,-11.2,-10.1,9.7),slabPlan(7.8,-11.2,13,9.7)]){
      slab(p,8.51,10.15,'#a7a08e','#aba697');coping(p,10.15);
    }
    const central=slabPlan(-2.3,-6.8,6.5,4.4);
    slab(central,8.51,9.72,'#b09f85','#b9a389');coping(central,9.72);
    for(const v of [-18.4,18.9]){
      solid(food,-23.08,7.56,v,7.4,.40,7.0,'#e0ded1',5);
      for(const u of [-25.74,-20.66]){
        const q=food.plan(u,v);
        cylinder(q[0],q[1],4.02,7.36,.16,'#aeb9ac',5,10);
      }
    }
    for(let j=0;j<4;j++)solid(food,22.25,8.38,-15.9+j*4.13,2.66,.53,.99,'#adae9f',5);
  }
  function stairHeight(x,z){
    const u=z-319.1,v=846.7-x;
    if(Math.abs(u)<=10.8&&v>=7.80&&v<=18.5)return Math.min(16,Math.floor((18.5-v)/(18.5-7.8)*16)+1)*.217;
    if(Math.abs(u)<=10.9&&v>=1.65&&v<7.8)return 3.485;
    if(x>=743.4&&x<=770.6&&z>=304.1&&z<=318.2)return .60;
    if(x>=743.45&&x<=770.55&&z>318.20&&z<320.62)return Math.max(.1,Math.min(.6,(320.62-z)*.25));
    return 0;
  }
  return {obstacles,life,hall,chemistry,cafeteria,stairHeight,letters};
})();
const northObstacles=northModels.obstacles;
function buildNorthLandmark(b,dim){
  const model={'生命科学学院':northModels.life,'生命科学学院报告厅':northModels.hall,'化学化工学院':northModels.chemistry,'北苑餐厅':northModels.cafeteria}[b.name];
  if(!model)return false;
  model();return true;
}
function northGroundLevel(x,z){return northModels.stairHeight(x,z)}
