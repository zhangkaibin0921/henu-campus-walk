// Exterior leaf planes for hand-modelled buildings. Coordinates share the same
// local plan as the model and its collision geometry. Surveyed photographs are
// distinguished from explicit reconstructions of an unrecorded door position.
const customEntryCache=new WeakMap();
const entryPhotoSources={
  library:'https://ccce.henu.edu.cn/info/1534/85152.htm',
  east:'https://zbcg.henu.edu.cn/xwtz/5707.chtml',
  office:'https://www.henu.edu.cn/info/1068/1082.htm',
  life:'https://bio.henu.edu.cn/info/1058/3665.htm',
  chem:'https://y2.ifengimg.com/package/t_20121015__4294/images/huagongxueyuan.jpg',
  teach:'https://cep.henu.edu.cn/xuanchuan10.14.pdf#page=7',
  stadium:'https://i.henu.edu.cn/info/1105/1316.htm',
  report:'https://kfxq.henu.edu.cn/__local/4/51/41/40773BB5ABE7F68487C6B64596E_3D49094B_F9D2B4.pdf'
};
function entryRecord(x,z,nx,nz,width,label,evidence,options={}){
  const point=dist=>[x+nx*dist,z+nz*dist];
  return {x,z,nx,nz,width,label,evidence,landing:point(1.20),spawn:point(4.8),...options};
}
// The management committee's February maintenance photograph shows the front
// steps, light blue facing, red vertical strips and two stacked condenser units.
const diningStepEntry=entryRecord(341.5,1155.59,0,1,4.15,'教苑餐厅台阶入口',
 '台阶、浅蓝门面和并列门扇参考校区管委会维修照片。门在南侧外墙上的开间、台阶尺寸与空调细部为估建。',
 {source:entryPhotoSources.report+'#page=14',base:.54,stripe:'#5f979c',height:2.68});
const diningTreads=[{end:1.15,y:.54},{end:1.58,y:.405},{end:2.01,y:.27},{end:2.44,y:.135}];
function buildDiningSteps(){
 const e=diningStepEntry,p=academicModels.frame(e.x,e.z,0),width=7.10;
 let start=-.12;
 for(const {end,y} of diningTreads){
  p.block(0,y/2,(end+start)/2,width,y,end-start,'#abaaa1');
  p.block(0,y-.025,end-.055,width,.05,.11,'#cbc8b9');
  start=end;
 }
 for(const s of [-1,1]){
  const u=s*(e.width*.5+.38);
  p.block(u,1.82,-.06,.72,3.24,.20,'#b6caca');
  p.block(u,2.02,.054,.17,1.80,.033,'#a84939');
 }
 for(const y of [1.04,1.86]){
  const u=3.1;
  p.block(u,y,.31,.79,.67,.52,'#d3d3c9');
  for(let k=0;k<9;k++)p.block(u,y-.23+k*.056,.579,.60,.021,.020,'#8d9995');
  for(const s of [-1,1])p.block(u+s*.28,y-.38,.28,.05,.065,.64,'#818881');
 }
}
function renderBuildingPortal(e){
  const {x,z,nx,nz,width}=e,base=e.base||.025;
  const tx=nz,tz=-nx,height=e.height||2.66,n=width>4?4:2;
  const at=(u,y,v)=>[x+tx*u+nx*v,base+y,z+tz*u+nz*v];
  function block(u,y,v,w,h,d,col,material){
    const l=u-w/2,r=u+w/2,a=y-h/2,b=y+h/2,f=v-d/2,g=v+d/2;
    withMaterial(material,()=>{
      quad(at(l,a,g),at(r,a,g),at(r,b,g),at(l,b,g),col);
      quad(at(r,a,f),at(l,a,f),at(l,b,f),at(r,b,f),col);
      quad(at(l,a,f),at(l,a,g),at(l,b,g),at(l,b,f),col);
      quad(at(r,a,g),at(r,a,f),at(r,b,f),at(r,b,g),col);
      quad(at(l,b,f),at(l,b,g),at(r,b,g),at(r,b,f),col);
      quad(at(l,a,g),at(l,a,f),at(r,a,f),at(r,a,g),col);
    });
  }
  // A shallow reveal extends through the old planar wall and seats the jambs.
  const recess=e.recess??.23, h=height,trim=e.metal||'#a0aaa6';
  block(0,h*.5,-recess/2-.021,width+.29,h+.13,recess,'#50625f',5);
  block(0,h/2,-.018,width,h,.036,'#465a5f',5);
  const span=width/n,doorTop=Math.min(2.28,h-.27);
  for(let i=0;i<n;i++){
    const u=-width/2+(i+.5)*span;
    block(u,doorTop/2+.01,.011,span-.059,doorTop-.044,.015,e.glass||'#789498',3);
    block(u,(doorTop+h)/2,.012,span-.058,h-doorTop-.055,.018,'#839a9f',3);
    block(u-span/2+.016,h/2,.023,.042,h,.052,trim,5);
    block(u,.14,.031,span-.055,.20,.046,'#818e8b',5);
    // Opposing handles fall to either side of the meeting stile.
    const hu=u+(i%2===0?1:-1)*(span/2-.18);
    if(!e.automatic){
      block(hu,1.03,.105,.037,.56,.045,'#d0d3c9',5);
      for(const y of [.80,1.26])block(hu,y,.071,.041,.045,.069,trim,5);
    }
    if(e.stripe)block(u,1.03,.049,span-.064,.09,.017,e.stripe,0);
  }
  block(0,doorTop,.036,width,.072,.064,trim,5);
  for(const s of [-1,1])block(s*(width/2+.041),h/2,.042,.082,h+.17,.13,trim,5);
  block(0,h+.012,.051,width+.24,.13,.15,trim,5);
  block(0,.028,.12,width+.30,.055,.29,'#b8b6a9',4);
  if(e.canopy){
    const depth=Math.min(1.6,e.canopy);
    block(0,h+.28,depth/2-.08,width+.72,.14,depth,e.soffit||'#c3c4b7',4);
    block(0,h+.367,depth-.13,width+.76,.05,.16,'#a5aaa2',5);
  }
  if(e.automatic){
    block(0,doorTop+.11,.12,width+.12,.20,.24,'#cad1ca',5);
    block(0,doorTop+.17,.266,.36,.095,.085,'#47545b',5);
  }
  if(e.officeNorth){
    // The maintenance photo shows a glazed upper light over the message board.
    const facade=academicModels.frame(x,z,Math.atan2(tz,tx));
    const lintel=h+.38;
    block(0,lintel,.16,width+.64,.46,.22,'#34373a',5);
    northModels.letters(facade,'团结　勤奋　严谨',0,base+lintel,.278,width*.81,.28,'#c84840');
    for(let i=0;i<4;i++){
      const u=(i-1.5)*width/4;
      block(u,h+1.48,.09,width/4-.055,1.61,.046,'#9cacae',3);
    }
    for(const s of [-1,1]){
      block(s*(width/2+.13),h+1.44,.09,.22,1.70,.23,'#dddcd4',4);
      block(s*(width/2+.19),h+.68,.54,.055,.085,1.23,'#8a9291',5);
    }
    block(0,h+.73,.55,width+.57,.067,1.27,'#b9cbca',3);
    block(0,h+.72,1.18,width+.58,.066,.044,'#a2aba8',5);
  }
  if(e.steps){
    for(let j=0;j<4;j++){
      const level=(4-j)*.15,run=.43;
      block(0,-base+level/2,.35+run*j,width+1.25,level,run+.012,'#bcbcb3',4);
    }
    for(const s of [-1,1]){
      const u=s*(width*.5+.43);
      for(const [v,hh] of [[.32,.57],[1.60,.15]])block(u,-base+hh+.47,v,.053,.94,.053,trim,5);
      const a=at(u,-base+1.53,.20),b=at(u,-base+1.02,1.76);
      for(const shift of [-.026,.026]){
        const lift=q=>[q[0]+tx*shift,q[1],q[2]+tz*shift];
        const A=lift(a),B=lift(b);
        withMaterial(5,()=>quad(A,B,[B[0],B[1]+.054,B[2]],[A[0],A[1]+.054,A[2]],trim));
      }
    }
  }
  if(e.nameplate){
    for(const s of [-1,1])block(s*(width/2+.20),1.48,.4,.33,2.95,.84,'#cfcac0',4);
    const u=-width/2-.20;
    block(u,1.70,.855,.25,1.45,.035,'#d1ba88',5);
    if(typeof document!=='undefined'){
      const cv=document.createElement('canvas');cv.width=26;cv.height=26;
      const ctx=cv.getContext('2d');ctx.font='bold 22px SimSun,serif';ctx.textAlign='center';ctx.textBaseline='middle';
      for(const [k,ch] of Array.from(e.nameplate).entries()){
        ctx.clearRect(0,0,26,26);ctx.fillText(ch,13,14);const data=ctx.getImageData(0,0,26,26).data;
        for(let row=0;row<26;row++){let first=-1;for(let col=0;col<=26;col++){
          const ink=col<26&&data[(row*26+col)*4+3]>100;
          if(ink&&first<0)first=col;
          if(!ink&&first>=0){
            const l=u-.11+first*.0085,r=u-.11+col*.0085,y=2.30-k*.18-row*.0066;
            quad(at(l,y,.880),at(l,y-.0066,.880),at(r,y-.0066,.880),at(r,y,.880),'#40433a');first=-1;
          }
        }}
      }
    }
  }
}
function frameEntry(f,u,v,side,width,label,evidence,opts={}){
  const p=f.pos(u,0,v),p1=f.pos(u,0,v+side);
  return entryRecord(p[0],p[2],p1[0]-p[0],p1[2]-p[2],width,label,evidence,opts);
}
function customAcademicObstacles(b){
  if(b.name==='一号教学楼')return bookstoreWalls(b);
  const f=academicModels.rectFrame(b.p,b.name==='四号教学楼'?Math.PI/2:.194);
  const poly=(a,v0,c,v1)=>[[a,v0],[c,v0],[c,v1],[a,v1]].map(([u,v])=>{
    const p=f.pos(u,0,v);return [p[0],p[2]];
  });
  if(b.name==='四号教学楼'){
    return academicModels.eastSpans(f).spans.map(([a,c])=>poly(a,-f.d/2,c,f.d/2));
  }
  if(/^(物理与电子学院|土木建筑学院)/.test(b.name)||b.name==='地理与环境学院'){
    const {left,edge,arcade}=academicModels.sciencePlan(f),right=f.w/2,geo=b.name==='地理与环境学院';
    // Keep the full west stair gallery covered but set the two long walls at
    // the brick skin, allowing the visitor to stand immediately at the door.
    const plan=[poly(edge+.55,-f.d*.46,edge+1.75,f.d*.46)];
    if(arcade){
      for(const side of [-1,1]){
        const v=side*f.d*.32;
        plan.push(poly(left+1,v-.325,left+2,v+.325));
      }
      plan.push(poly(edge-3.3,-f.d*.39,edge+.1,f.d*.39));
      plan.push(poly(left-.05,-f.d*.20,left+1.75,f.d*.20));
    }else plan.push(poly(left,-f.d*.395,edge,f.d*.395));
    if(!geo)plan.push(poly(edge,-f.d*.42,right-.8,f.d*.42));
    if(geo){
      const door=edge+Math.min(10,f.w*.18);
      plan.push(poly(edge,-f.d*.42,door-2.47,f.d*.42),poly(door+2.47,-f.d*.42,right-6,f.d*.42),
        poly(door-2.47,-f.d*.42,door+2.47,f.d*.42-.94));
      const ctr=f.pos(right-3.9,0,0),radius=Math.min(5.4,f.d*.42);
      for(let i=0;i<8;i++){
        const x=ctr[0]+(radius-.7)*Math.cos(i*Math.PI/4),z=ctr[2]+(radius-.7)*Math.sin(i*Math.PI/4);
        plan.push([[x-.4,z-.4],[x+.4,z-.4],[x+.4,z+.4],[x-.4,z+.4]]);
      }
    }
    return plan;
  }
  return null;
}
function customBuildingEntries(b){
  if(customEntryCache.has(b))return customEntryCache.get(b);
  const name=b.name,src=entryPhotoSources,rows=[];
  const add=(x,z,nx,nz,w,label,evidence,opts)=>rows.push(entryRecord(x,z,nx,nz,w,label,evidence,opts));
  if(b.kind==='library'){
    const {x,z,w,d}=libraryPlan;
    // The west doors already have jambs, transoms, stainless pull handles and
    // a granite landing built by buildLibrary; keep those original leaves.
    for(const [v,width,label] of [[0,.056,'西门 · 中央门组'],[-.065,.029,'西门 · 北侧门组'],[.065,.029,'西门 · 南侧门组']]){
      add(x-.2075*w,z+v*d,-1,0,width*d,label,'校方西入口合影可见中央及两侧门组，位置按照片估计。',
        {source:src.library,base:44.6/1.14*.044,stripe:'#dfbd47',existing:true,landing:[x-.22*w,z+v*d],spawn:[x-.39*w,z+v*d]});
    }
    // East access sites are attested. The precise leaf positions below the
    // recessed atrium are estimated from interior layout and external massing.
    for(const [sign,label] of [[-1,'东门 · 北侧门组'],[1,'东门 · 南侧门组']]){
      add(x+.299*w,z+sign*.016*d,1,0,.023*d,label,'东侧广场实景可辨门厅，门扇落位在凹入的底层玻璃立面。',{source:src.east,recess:.019*w,height:2.6});
    }
  }else if(b===zengHall.building){
    rows.push(zengHall.entry());
  }else if(b===southThird.b){
    rows.push(southThird.entry());
  }else if(name==='综合服务楼（教苑餐厅）'){
    buildDiningSteps();rows.push(diningStepEntry);
  }else if(name===computerCollege||name==='软件学院'){
    rows.push(computingComplex.mainEntry(b));
  }else if(b===computingComplex.hallBuilding){
    rows.push(computingComplex.hallEntry());
  }else if(name==='中州颐和酒店'){
    const [x,z]=hotelFront.point(0,.32);
    add(x,z,Math.SQRT1_2,Math.SQRT1_2,3.55,'东南前场 · 石柱门廊','门廊、柱脚及玻璃门厅参照酒店正门实拍，斜向前场据卫星图定位，柱距、门位及标高为估建。',
      {source:hotelFront.photo,height:2.90,base:.60,metal:'#b3ac93',glass:'#738a83',spawn:hotelFront.point(0,12.2)});
  }else if(name==='办公楼北翼'||name==='办公楼南翼'){
    if(name==='办公楼北翼'){
      add(225.5,778.95,0,-1,4.35,'行政楼北门','校方维修记录确认北门为自动感应玻璃门，入口带石台阶及不锈钢扶手。门在北立面内的横向位置按开间估建。',
        {source:src.report+'#page=19',officeNorth:true,automatic:true,steps:true,stripe:'#5794ad',base:.60,height:2.91,spawn:[225.5,774.1]});
    }else{
      add(212.16,820.75,-1,0,2.18,'南翼西端入口','依据办公楼端墙底层开间估建，具体门位未实测。',{source:src.office,glass:'#747d76'});
    }
  }else if(name==='生命科学学院'){
    add(844.84,319.1,-1,0,4.43,'西侧台阶主入口','学院迎新实景可见宽台阶及框架内的玻璃门厅。',{source:src.life,base:3.485,height:2.85,spawn:[830.36,319.1],landing:[843.65,319.1],recess:1.11});
  }else if(name==='生命科学学院报告厅'){
    add(804.2,356.33,0,1,2.54,'圆厅南侧入口','按圆厅临路的南侧弧墙推定，门宽及门扇样式为估建。',{canopy:1.05,recess:.43});
  }else if(name==='化学化工学院'){
    add(759.74,305.14,0,1,4.35,'柱廊正门','校庆实景可见高柱门廊，校方维修照片可见浅色柱和玻璃蓝色防撞带。门位按柱廊后沿估建。',{source:src.report+'#page=147',base:.60,spawn:[759.74,321.6],height:3.23,stripe:'#458ba6'});
  }else if(name==='北苑餐厅'){
    const p=northModels.obstacles[6];
    // The long southwest face has a forecourt between the two stair towers.
    let edge=null;
    for(let i=0;i<p.length;i++){
      const a=p[i],c=p[(i+1)%p.length],dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;
      if(nx<-.35&&nz>.45&&(!edge||len>edge.len))edge={a,c,len,nx,nz};
    }
    if(edge){
      const {a,c,nx,nz}=edge,x=(a[0]+c[0])/2,z=(a[1]+c[1])/2;
      add(x+.13*nx,z+.13*nz,nx,nz,4.49,'西南侧餐厅入口','西南侧铺装前场和两端梯间按卫星影像定位，具体门组为估建。',{canopy:1.25,recess:.30});
    }
  }else if(name==='南苑餐厅'){
    // The concave east edge opens onto the light paved apron in the aerial view.
    const dim=bounds(b.p),edges=b.p.map((a,i)=>[a,b.p[(i+1)%b.p.length]]);
    const [a,q]=edges.filter(([a,q])=>Math.min(a[0],q[0])>dim.x&&q[1]>a[1]).sort(([a,b],[c,d])=>(d[1]-c[1])-(b[1]-a[1]))[0];
    const dx=q[0]-a[0],dz=q[1]-a[1],len=Math.hypot(dx,dz);
    const nx=dz/len,nz=-dx/len,x=(a[0]+q[0])/2+.18*nx,z=(a[1]+q[1])/2+.18*nz;
    const f=academicModels.frame(x,z,Math.atan2(-nx,nz));
    const plan=(u,v)=>{const p=f.pos(u,0,v);return [p[0],p[2]]};
    const apron=[plan(-9,0),plan(9,0),plan(9,16),plan(-9,16)];diningForecourts.push(apron);fill(apron,'#cec7b6');
    for(let v=1.8;v<16;v+=2.4)line([plan(-9,v),plan(9,v)],.07,'#b6ae9e');
    add(x,z,nx,nz,3.48,'东侧铺装前场入口','卫星影像可辨东侧铺装前场通向生活区道路；玻璃门在凹入立面内的位置为估建。',{canopy:1.15});
  }else if(name==='综合教学楼西廊'){
    const d=bounds(b.p);
    add(d.l-.018,d.z,-1,0,3.36,'马可广场侧主入口','广场实景可见入口雨棚和玻璃廊，中央门组按雨棚中心建模。',{source:'https://job.henu.edu.cn/module/newsdetail/id-119214/nid-10093',recess:1.15,height:2.96});
  }else if(/^[一二三四五六]号教学楼$/.test(name)){
    const isEast=name==='四号教学楼',f=academicModels.rectFrame(b.p,isEast?Math.PI/2:0);
    if(isEast){
      rows.push(frameEntry(f,16.0,-f.d/2-.132,-1,3.09,'东侧门厅','按东侧沿街立面设置，可从东廊外步道抵达，具体门位为估建。',{canopy:.97}));
    }else{
      const side=/六号|五号/.test(name)?-1:1;
      if(name==='一号教学楼'){
        const shop=bookstoreDoor(b);
        buildBookstoreApproach(shop);
        rows.push(shop);
      }
      rows.unshift(frameEntry(f,f.w*.13,side*(f.d/2+.143),side,3.12,side<0?'北侧楼门':'南侧楼门',
        /五号|三号/.test(name)?'按内院立面估建，可从综合楼东廊地面通廊进入院落。':'按教学翼的步行侧立面估建，门扇位置未实测。',{canopy:1.10}));
    }
  }else if(/^(物理与电子学院|土木建筑学院)/.test(name)||name==='地理与环境学院'){
    const f=academicModels.rectFrame(b.p,.194),{edge}=academicModels.sciencePlan(f);
    if(name==='地理与环境学院'){
      rows.push(frameEntry(f,edge+Math.min(10,f.w*.18),f.d*.42-.88,1,4.09,'地理与环境学院门厅',
        '按学院画册重建红砖侧墙、凹入的玻璃门、绿色防撞带及左侧竖牌。门在楼翼上的横向位置按开间估建。',
        {source:'https://cep.henu.edu.cn/xuanchuan10.14.pdf#page=9',nameplate:'地理与环境学院',stripe:'#739a80',height:2.93}));
    }else rows.push(frameEntry(f,edge+Math.min(10,f.w*.18),f.d*.42+.144,1,3.12,'教学翼南侧楼门',
      '依据旋转教学翼的底层开间估建，入口朝向楼间步道。',{source:src.teach,canopy:.94}));
  }else if(name==='志义体育场看台'){
    add(824.03,597.75,-1,0,3.32,'看台西侧门厅','按西侧看台底层玻璃廊估建。',{source:src.stadium,landing:[822.35,597.75],spawn:[819.35,597.75]});
  }else{return null}
  for(const e of rows)if(!e.existing)renderBuildingPortal(e);
  customEntryCache.set(b,rows);
  return rows;
}

// Four shallow treads immediately outside the documented north automatic door.
function customEntryGroundLevel(x,z){
 const hotelHeight=hotelFront.level(x,z);if(hotelHeight)return hotelHeight;
 const t=z-diningStepEntry.z;
 if(t>=-.12&&t<=2.44&&Math.abs(x-diningStepEntry.x)<=3.55)return diningTreads.find(s=>t<=s.end).y;
  if(Math.abs(x-225.5)>2.8)return 0;
  const v=778.95-z;
  if(v<-.2||v>1.86)return 0;
  return v<.57?.60:v<1.00?.45:v<1.43?.30:.15;
}
