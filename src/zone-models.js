// Shapes checked against the Jinming aerial films and the university plan.
// The startup centre's map outline describes the eaves. Its recessed storefront
// follows the curved bay visible below those eaves in the 2021 aerial.
function reviseCampusModels(){
  for(const [oldName,name] of [['综合教学楼东廊','四号教学楼'],['综合教学楼北翼','六号教学楼']]){
    const wing=CAMPUS.buildings.find(b=>b.name===oldName);
    const number=name.slice(0,2);
    Object.assign(wing,{name,aliases:[oldName,number+'楼','综合楼'+number+'楼','综合教学楼'+number+'楼']});
  }
  const hotel=CAMPUS.buildings.find(b=>b.name==='中州金明国际酒店');
  hotel.aliases=[hotel.name,'中州国际金明酒店'];
  hotel.name='中州颐和酒店';
  const cone=CAMPUS.buildings.find(b=>b.name==='报告厅');
  const center=bounds(conePlan);
  const auditorium=conePlan.map(([x,z])=>[center.x+(x-center.x)*1.32,center.z+(z-center.z)*1.32]);
  Object.assign(cone,{name:'锥形报告厅',p:auditorium,osm:'w1272439408',h:25.7});
  const shop=CAMPUS.buildings.find(b=>b.name==='创业中心'),[a,b]=shop.p;
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  shop.eaves=shop.p.map(p=>p.slice());shop.h=8.6;
  const curve=[];
  for(let j=0;j<=18;j++){
    const t=j/18,u=.22+.47*t,depth=10.8*Math.sin(Math.PI*t);
    curve.push([a[0]+u*dx+depth*dz/len,a[1]+u*dz-depth*dx/len]);
  }
  shop.p=[a,...curve,...shop.p.slice(1)];
  CAMPUS.buildings.find(b=>b.name==='学十五公寓').h=22.2;
  CAMPUS.buildings.find(b=>b.name==='综合服务楼').name='综合服务楼（教苑餐厅）';
}
reviseCampusModels();

function paintCampusLawns(){
  for(const [i,p] of campusLawns.entries()){
    fill(p,['#8ba078','#91a581','#95a981'][i%3]);paint.save();polyPath(p);paint.clip();
    const b=bounds(p);
    for(let z=b.a;z<=b.b;z+=4.3)
      line([[b.l,z],[b.r,z+.12*b.w]],1.75,'rgba(190,196,135,.12)');
    paint.restore();
  }
}

function drawCone(b,dim){
  obstacle(b.p);
  const {x,z,w,d}=dim,rad=Math.min(w,d)*.5;
  extrude(b.p,3.25,'#cdcac0','#acada7');
  const bands=[[3.25,1.01],[3.64,1],[4.12,.885],[6.92,.78],[7.14,.79],[9.86,.66],
    [10.04,.667],[12.35,.556],[12.51,.557],[14.86,.445],[15,.449],[17.5,.31],[19.5,.18],[21.1,.028]];
  const colors=['#888f8f','#c8ccca','#677e85','#c0c5c2','#d3d4cf','#aab3b1','#607680',
    '#aebbb9','#d2d5d0','#adb8b5','#657c83','#c1c9c8','#d7dad5'];
  const rise=(b.h-3.25)/(21.1-3.25);
  const point=(y,r,t)=>[x+rad*r*Math.cos(t),3.25+(y-3.25)*rise,z+rad*r*Math.sin(t)];
  for(let j=0;j<bands.length-1;j++){
    const [y,r]=bands[j],[yy,rr]=bands[j+1];
    for(let i=0;i<64;i++){
      const l=i*Math.PI/32,q=(i+1)*Math.PI/32;
      const panel=(a,b,cc)=>quad(point(y,r,a),point(yy,rr,a),point(yy,rr,b),point(y,r,b),cc);
      // The long dark faces have individual pale windows. Only the silver
      // collars and the cap run uninterrupted around the cone.
      const dark=[2,4,5,8,9,10,11].includes(j);
      withMaterial(5,()=>panel(l,q,dark?(i%8<4?'#46525a':'#505961'):j===6?'#c5cbd0':colors[j]));
      if(dark&&(j===4||j===9)&&i%8<3){
        const pale=(t,angle)=>point(y+(yy-y)*t,r+(rr-r)*t+.005,angle);
        withMaterial(3,()=>quad(pale(.18,l+.006),pale(.86,l+.006),pale(.86,q-.006),pale(.18,q-.006),'#b6c4cb'));
      }
      if(i%2===0)withMaterial(5,()=>quad(point(y,r+.002,l),point(yy,rr+.002,l),
        point(yy,rr+.002,l+.006),point(y,r+.002,l+.006),'#969f9f'));
    }
  }
  cyl(x,b.h+.13,z,.065,.33,'#9faaa8',8);
}

function drawStartup(b){
  obstacle(b.p);extrude(b.p,b.h,'#d7d6cf','#b1b3ad');
  for(let i=0;i<b.p.length;i++){
    const a=b.p[i],q=b.p[(i+1)%b.p.length],dx=q[0]-a[0],dz=q[1]-a[1],len=Math.hypot(dx,dz);
    const f=academicModels.frame(a[0],a[1],Math.atan2(dz,dx)),test=f.pos(len/2,0,.12);
    const sign=inside(test[0],test[2],b.p)?-1:1;
    const n=Math.max(1,Math.round(len/4.6)),width=len/n;
    for(let j=0;j<n;j++){
      const left=width*j+.09,right=width*(j+1)-.09;
      f.face(left,right,.18,3.18,sign*.055,'#526469',sign);
      f.face(left,right,3.19,3.69,sign*.059,['#9a5a4b','#767f78','#a58c6d'][j%3],sign);
      const pier=j%4===0&&len>18?.42:.055;
      f.face(left+pier,right-.05,4.68,7.53,sign*.055,'#404b50',sign);
      for(let u=left+.91;u<right;u+=1.05)f.face(u,u+.047,4.68,7.53,sign*.07,'#a3aeaa',sign);
      f.block(width*j+.09,1.98,.03*sign,.17,3.96,.29,'#b09283');
    }
    f.block(len/2,4.05,.19*sign,len,.36,.57,'#dbdbd4');
    f.block(len/2,8.47,.12*sign,len,.27,.40,'#dadbd5');
  }
  // Shallow fan-shaped canopy and a separate rounded roof lantern.
  const [a,q]=b.eaves,dx=q[0]-a[0],dz=q[1]-a[1],len=Math.hypot(dx,dz);
  const f=academicModels.frame(a[0],a[1],Math.atan2(dz,dx));
  const apron=(u,v)=>{const [x,,z]=f.pos(u*len,0,v);return [x,z]};
  const apronBack=Array.from({length:21},(_,i)=>apron(.22+.47*i/20,-10.8*Math.sin(Math.PI*i/20)));
  fill([apron(0,0),...apronBack,apron(1,0),apron(1,2.8),apron(0,2.8)],'#bc9077');
  const canopy=(t,v,y)=>f.pos((.22+.47*t)*len,y,v*Math.sin(Math.PI*t));
  for(let i=0;i<40;i++){
    const t=i/40,u=(i+1)/40;
    quad(canopy(t,2.5,9.10),canopy(u,2.5,9.10),canopy(u,-11.3,9.10),canopy(t,-11.3,9.10),'#c6c6c0');
    quad(canopy(t,2.5,8.54),canopy(t,2.5,9.10),canopy(u,2.5,9.10),canopy(u,2.5,8.54),'#e3dfd4');
    quad(canopy(t,2.5,8.54),canopy(u,2.5,8.54),canopy(u,-11.3,8.54),canopy(t,-11.3,8.54),'#a6a397');
    if(i%4===1)campusSteelTube(canopy(t,-10.7,9.12),canopy(t,2.2,9.12),.034,'#aeafa9');
  }
  cyl(805,9.28,776,6.6,1.32,'#525c5d',48);
  cyl(805,10.03,776,6.85,.22,'#cbc9c1',48);
  box(813,9.25,778,10.2,1.3,8.8,'#7d7470');
  box(813,9.98,778,10.6,.22,9.2,'#a3998d');
  for(let x=765;x<827;x+=8)for(let z=737;z<824;z+=11){
    if(!inside(x,z,b.p)||strokeNear(x,z,[...b.p,b.p[0]],4)||Math.hypot(x-807,z-777)<14)continue;
    cyl(x,8.99,z,.19,.78,'#acaea8',8);
    cyl(x,9.40,z,.28,.09,'#c4c5be',8);
  }
}

function measuredDorm(b,h){
  const enclosed=b.name==='学十五公寓',eighteen=b.name.startsWith('学十八');
  if(!enclosed&&!eighteen&&!/^学[一二三五]公寓$/.test(b.name))return false;
  const levels=enclosed?7:6;
  for(let i=0;i<b.p.length;i++){
    const a=b.p[i],q=b.p[(i+1)%b.p.length],dx=q[0]-a[0],dz=q[1]-a[1],len=Math.hypot(dx,dz);
    if(len<12)continue;
    const f=academicModels.frame(a[0],a[1],Math.atan2(dz,dx)),probe=f.pos(len/2,0,.15);
    const s=inside(probe[0],probe[2],b.p)?-1:1;
    if(eighteen)withMaterial(6,()=>f.face(0,len,0,h,.035*s,'#ac694e',s));
    const worldA=geoXZ(...a),worldB=geoXZ(...q);
    const bays=Math.max(2,Math.round(1.14*Math.hypot(worldB[0]-worldA[0],worldB[1]-worldA[1])/3.33));
    const pitch=len/bays,balcony=1.22*s;
    for(let storey=0;storey<levels;storey++){
      const y=storey*h/levels;
      for(let k=0;k<bays;k++){
        const l=k*pitch+.13,r=(k+1)*pitch-.13,c=(l+r)/2;
        if(b.name==='学五公寓'&&storey<=1){
          const [x,,z]=f.pos(c,0,0);
          if(parcelPassage.brickBay(x,z))continue;
        }
        if(storey===0){if(eighteen)f.face(l+.22,r-.22,.90,2.16,.08*s,'#778b90',s);continue}
        const top=y+h/levels-.18;
        f.face(l,r,y+.18,top,.06*s,'#64787b',s);
        f.face(c-.042,c+.042,y+.18,top,.085*s,'#b6bab3',s);
        f.block(c,y+.12,balcony/2,r-l,.16,1.24,'#d5d1c5');
        f.block(l+.045,(top+y)/2,balcony/2,.090,top-y,1.20,eighteen?'#d4c6b4':'#d8d4c8');
        if(enclosed){
          withMaterial(11,()=>f.face(l+.04,r-.04,y+.34,top-.04,balcony,'#8fa2a5',s));
          f.face(c-.044,c+.044,y+.3,top,balcony+.018*s,edgeMetal,s);
          f.face(l,r,y+1.13,y+1.19,balcony+.018*s,edgeMetal,s);
        }else{
          f.face(l,r,y+.20,y+.96,balcony,eighteen?'#9eafab':'#c4c0b5',s);
          f.block(c,y+1.04,balcony,r-l,.063,.067,edgeMetal);
        }
      }
    }
  }
  return true;
}
const edgeMetal='#939e99';

// The tree-lined paved strip and the diagonal garden walks appear west of
// Huayuan's roof in the aerial. Surface colours and individual tree positions
// are approximate. Paint before mapped roads so intersections stay continuous.
function paintHuayuanWalks(){
  const f=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const court=f(627.8,1145.4,646.4,1186.8);
  diningForecourts.push(court);
  fill(court,'#c6c2ac');
  paint.save();polyPath(court);paint.clip();
  for(let z=1145.4;z<1188;z+=2.15)line([[627.8,z],[646.4,z]],.09,'#ada998');
  for(let x=628.4;x<647;x+=2.15)line([[x,1145],[x,1187]],.09,'#ada998');
  paint.restore();
  const lawn=f(593.8,1149.8,626.1,1180.7);
  fill(lawn,'#8e9d73');
  const nodes=[[608.3,1157.7],[614.5,1166.1],[605.6,1172.8]];
  const paths=[[[598,1149.8],nodes[0],nodes[1],[626.1,1173.8]],
    [[625.7,1151.8],nodes[0],[594,1163.9]],[[626.1,1162.7],nodes[1],nodes[2],[597,1180.7]],
    [nodes[2],[594,1170.7]]];
  for(const p of paths){line(p,1.52,'#a19880');line(p,1.25,'#bba68b')}
  line([...lawn,lawn[0]],1.30,'#b9b09c');
}
function plantHuayuanWalk(){
  for(const x of [629.1,638.8]){
    for(const z of [1150.8,1158.5,1166.2,1173.9,1181.6]){
      if(entranceReserved(x,z)||nearBuilding(x,z,1)||roads.some(r=>strokeNear(x,z,r.p,r.w/2+.45)))continue;
      fill(rectPoints(x,z,1.65,1.65),'#a39c86');fill(rectPoints(x,z,1.38,1.38),'#736e58');
      detailedTree(x,z,4.3+.42*Math.cos(z),'broadleaf');
    }
  }
}

function huayuanRoof(b){
  const f=academicModels.frame(663.5,1167.9,-.007),y=b.h+.44;
  const block=(u,v,w,d,h,color)=>f.block(u,y+h/2,v,w,h,d,color);
  withMaterial(4,()=>{
    block(-3.2,.4,19.5,31.2,.13,'#555752');
    block(10.6,.8,8.3,31,.32,'#838177');
    block(-3.0,-10.9,12.8,5.8,.78,'#a6a598');
  });
  withMaterial(3,()=>f.block(-3,y+.84,-10.9,11.7,.17,4.9,'#8ea6af'));
  withMaterial(5,()=>{
    for(let k=-2;k<=2;k++)f.block(-3+k*2.32,y+.95,-10.9,.09,.09,4.92,'#ced0c7');
    f.block(-3,y+.95,-10.9,11.75,.09,.09,'#ced0c7');
    for(let k=0;k<12;k++)f.block(-11.8+k*1.54,y+.37,-3.5,.16,.46,6.1,'#aeafa3');
    for(const v of [-6.25,-.85])f.block(-3.25,y+.35,v,18.4,.20,.19,'#a7a79b');
    for(const [u,v,w,d,h] of [[10.6,7.4,3.5,11.4,1],[11,-6.8,2.3,3.2,.8],[13,-12.5,2.7,2.7,.82]]){
      f.block(u,y+.32+h/2,v,w,h,d,'#acab9f');
      f.block(u,y+.37+h,v,w+.14,.10,d+.14,'#c4c4b8');
    }
  });
}

function southDiningRoof(b){
  const f=bounds(b.p),x=f.x+.8,z=f.z,h=b.h;
  for(const sign of [-1,1]){
    for(let i=0;i<26;i++){
      const t0=sign*Math.PI*.5-.88+1.76*i/26,t1=t0+1.76/26;
      const p=(a,r,y)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r*1.03];
      quad(p(t0,21.1,h+1.80),p(t1,21.1,h+1.80),p(t1,22.0,h+1.80),p(t0,22.0,h+1.80),'#d0cfc3');
      if(i%2===0){
        const start=p(t0,18.6,h+.35),tip=p(t1,21.55,h+1.78);
        const edge=q=>[q[0]+.12,q[1],q[2]];
        quad(start,tip,edge(tip),edge(start),'#d8d8d1');
        quad(p(t0,18.46,h+.39),p(t0+2*1.76/26,18.46,h+.39),p(t0+2*1.76/26,18.78,h+.39),p(t0,18.78,h+.39),'#c9ccc5');
      }
      cyl(x+21.55*Math.cos(t0),h+.91,z+22.20*Math.sin(t0),.105,1.8,'#b9bdaf',6);
    }
  }
  box(x,h+.78,z-7.1,11.1,1.55,11.4,'#aab3ad');box(x,h+.86,z+7.3,3.8,1.72,12.1,'#a3afaa');
}

// Observed at 00:54 in the Jinming campus walk. The shore segment and lettering
// scale are estimates; the water polygon supplies the actual line of the bank.
const snowStone={x:546.6,z:467.7};
const snowLakePath=[];
function buildSnowLakeWalk(){
  const lake=CAMPUS.lakes.find(l=>l.name==='雪垠湖'),path=snowLakePath;
  for(let i=0;i<lake.p.length;i++){
    const [x,z]=lake.p[i];
    if(x>556||x<529||z<437||z>495)continue;
    // Follow the western bank only. Both ends rejoin the surrounding grass.
    if(i&&lake.p[i-1][1]<z-1)continue;
    const a=lake.p[(i-1+lake.p.length)%lake.p.length],b=lake.p[(i+1)%lake.p.length];
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    let nx=-dz/len,nz=dx/len;
    if(inside(x+.6*nx,z+.6*nz,lake.p)){nx=-nx;nz=-nz}
    path.push([x+5.2*nx,z+5.2*nz]);
    const tx=x+1.5*nx,tz=z+1.5*nz;
    if(i%4===0&&Math.hypot(tx-snowStone.x,tz-snowStone.z)>4&&!wet(tx,tz)&&!nearBuilding(tx,tz,2)&&!roads.some(r=>strokeNear(tx,tz,r.p,r.w/2+1)))
      detailedTree(tx,tz,6.4+(i%3)*.5,'willow');
  }
  line(path,2.6,'#aca695');line(path,2.26,'#c7c2b5');
  const normals=path.slice(1).map(([x,z],i)=>{const dx=x-path[i][0],dz=z-path[i][1],len=Math.hypot(dx,dz);return [-dz/len,dx/len]});
  const joins=path.map((p,i)=>{
    const a=normals[Math.max(0,i-1)],b=normals[Math.min(i,normals.length-1)];
    const m=1/(1+a[0]*b[0]+a[1]*b[1]);return [(a[0]+b[0])*m,(a[1]+b[1])*m];
  });
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    const at=(dist,u)=>{
      const t=dist/len,l=joins[i-1],r=joins[i];
      return [a[0]+dx*t+u*(l[0]*(1-t)+r[0]*t),-.055,a[1]+dz*t+u*(l[1]*(1-t)+r[1]*t)];
    };
    for(let row=0;row<4;row++){
      const left=-1.13+row*.565;
      for(let t=-(row%2)*.44;t<len;t+=.88){
        const start=Math.max(0,t)+.012,end=Math.min(len,t+.88)-.012;if(end<=start)continue;
        quad(at(start,left+.012),at(start,left+.553),at(end,left+.553),at(end,left+.012),
          ['#bbb8ab','#c5c1b7','#bfbcb2'][(i+row+Math.floor((t+.46)/.88))%3]);
      }
    }
  }
  const {x,z}=snowStone,f=academicModels.frame(x,z,1.15);
  const outline=[[-1.54,.09],[-1.73,.54],[-1.64,1.29],[-1.30,1.69],[-.73,1.58],[-.17,1.48],[.55,1.55],[1.10,1.78],[1.61,1.58],[1.70,.98],[1.42,.16],[.64,.03],[-.63,.01]];
  const ring=(i,s,v)=>f.pos(outline[i][0]*s,.83+(outline[i][1]-.83)*s,v);
  for(let i=0;i<outline.length;i++){
    const j=(i+1)%outline.length,stone=['#a69b8a','#a29788','#a49b90','#968b7e'][i%4];
    withMaterial(13,()=>{
      tri(f.pos(0,.88,.47),ring(i,.88,.47),ring(j,.88,.47),'#b3a69a');
      quad(ring(i,.88,.47),ring(j,.88,.47),ring(j,1,.22),ring(i,1,.22),stone);
      quad(ring(i,1,.22),ring(j,1,.22),ring(j,.79,-.53),ring(i,.79,-.53),stone);
      tri(f.pos(0,.88,-.55),ring(j,.79,-.53),ring(i,.79,-.53),stone);
    });
  }
  northModels.letters(f,'雪垠湖',0,.90,.481,2.12,.61,'#973c32');
  obstacle(rectPoints(x,z,1.82,2.86));
}

const jinglanSite={x:505,z:1016};
function buildJinglanGarden(){
  const {x,z}=jinglanSite,f=academicModels.frame(x,z,.19);
  // The group portrait shows a dark bust, a stand collar and a light inscribed plinth.
  for(const [y,w,h,d,col] of [[.08,1.72,.16,1.52,'#aaa99f'],[.22,1.53,.12,1.37,'#d1cfc2'],[.93,1.33,1.34,1.19,'#d8d6ca'],[1.68,1.47,.16,1.32,'#e5e2d7']])
    withMaterial(4,()=>f.block(0,y,0,w,h,d,col));
  northModels.letters(f,'冯景兰',0,1.13,.604,.83,.26,'#666459');
  northModels.letters(f,'1898—1976',0,.93,.604,.55,.071,'#716e63');
  const layers=[[1.75,.43,.20,0],[1.84,.55,.23,.01],[1.99,.62,.27,0],[2.09,.52,.25,.01],[2.21,.23,.18,.02],[2.31,.15,.14,0],[2.38,.18,.18,.018],[2.50,.22,.20,.012],[2.64,.235,.195,-.01],[2.75,.19,.17,-.025],[2.80,.095,.11,-.03],[2.81,.02,.03,-.03]];
  const pt=([y,rx,rz,off],a)=>f.pos(rx*Math.cos(a),y,off+rz*Math.sin(a));
  for(let k=1;k<layers.length;k++)for(let j=0;j<20;j++){
    const a=j*Math.PI/10,b=(j+1)*Math.PI/10;
    withMaterial(5,()=>quad(pt(layers[k-1],b),pt(layers[k-1],a),pt(layers[k],a),pt(layers[k],b),k<6?'#615c55':k<10?'#71695e':'#534f49'));
  }
  tri(f.pos(-.046,2.56,.197),f.pos(-.016,2.49,.26),f.pos(.045,2.51,.205),'#766c60');
  for(const s of [-1,1]){
    const cheek=f.pos(s*.105,2.515,.185);
    tri(f.pos(s*.043,2.535,.204),cheek,f.pos(s*.16,2.515,.132),'#766d61');
    quad(f.pos(s*.214,2.563,.058),f.pos(s*.243,2.565,.045),f.pos(s*.235,2.478,.040),f.pos(s*.21,2.470,.058),'#6b6359');
    quad(f.pos(s*.042,2.59,.196),f.pos(s*.139,2.60,.158),f.pos(s*.153,2.578,.15),f.pos(s*.044,2.57,.202),'#48423c');
    quad(f.pos(s*.162,2.24,.115),f.pos(s*.13,2.30,.112),f.pos(s*.016,2.26,.166),f.pos(s*.02,2.21,.18),'#70695f');
  }
  f.block(0,2.435,.204,.116,.015,.014,'#49423c');
  f.block(.245,2.014,.247,.163,.019,.018,'#746e62');
  obstacle(rectPoints(x,z,1.8,1.64));
  const [tx,,tz]=f.pos(-4.3,0,.65);detailedTree(tx,tz,4.8,'broadleaf');
  const marker=academicModels.frame(tx+1.14,tz+1.30,.19);
  marker.block(0,.38,0,1.23,.78,.39,'#ad9e86');northModels.letters(marker,'焦桐记',0,.46,.207,.82,.23,'#784b35');
  obstacle(rectPoints(tx+1.14,tz+1.30,1.3,.56));
  fill(rectPoints(x,z+1.85,2.52,1.6),'#c5c1b4');
}

// Land-side stone walkway at the classroom end of Jingru Lake. Ramp the
// inside shoulder down to the existing paths and leave each bridge mouth open.
const stoneBanks=[];
function academicBank(a,b,nx,nz){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const p=(t,w,y)=>[a[0]+(b[0]-a[0])*t+nx*w,y,a[1]+(b[1]-a[1])*t+nz*w];
  const sides=Math.max(1,Math.ceil(l/1.45)),top=.51;
  for(let j=0;j<sides;j++){
    const lo=j/sides,hi=(j+1)/sides;
    quad(p(lo,0,-.078),p(lo,0,top),p(hi,0,top),p(hi,0,-.078),j%3?'#978d7e':'#a89a89');
    // Broken-joint grey masonry above the darker waterline in the lakeside photograph.
    for(let row=0;row<3;row++){
      const cut=(row===1?.31:.61)+.07*Math.sin(j*3+row);
      for(const [left,right] of [[0,cut],[cut,1]]){
        const a=lo+(left+.009)/sides,b=lo+(right-.009)/sides;
        const low=row*.16+.012,high=low+.142;
        quad(p(a,-.017,low),p(a,-.017,high),p(b,-.017,high),p(b,-.017,low),
          ['#908d83','#9d9a8d','#878980','#94968b'][(j+row+(left?2:0))%4]);
      }
    }
    quad(p(lo,-.12,top+.06),p(hi,-.12,top+.06),p(hi,.34,top+.06),p(lo,.34,top+.06),'#d8ccb6');
    quad(p(lo,.34,top),p(hi,.34,top),p(hi,2.1,top),p(lo,2.1,top),j%2?'#c5beb0':'#c0b8a9');
    quad(p(lo,2.1,top),p(hi,2.1,top),p(hi,3.50,-.066),p(lo,3.50,-.066),'#c6bead');
  }
  stoneBanks.push({a,b,nx,nz,l});
}
function academicBankFloor(x,z){
  if(x<284||x>491||z<798||z>1061)return null;
  for(const {a,b,nx,nz,l} of stoneBanks){
    const dx=x-a[0],dz=z-a[1],out=dx*nx+dz*nz,t=(dx*(b[0]-a[0])+dz*(b[1]-a[1]))/(l*l);
    if(t>=0&&t<=1&&out>=0&&out<3.50)return out<.34?.57:out<2.1?.51:.51-(out-2.1)*.576/1.40;
  }
  return null;
}
function squareFixtures(){
  buildWestBook();
  const u=553,v=756;
  for(const dx of [-.43,.43])box(u+dx,1.21,v,.074,2.42,.074,'#515b58');
  box(u,1.70,v,.96,1.29,.10,'#686f68');
  for(const side of [-1,1])box(u,1.74,v+side*.063,.77,1.04,.017,'#a8b0a0');
  obstacle(rectPoints(u,v,1.00,.15));
}
