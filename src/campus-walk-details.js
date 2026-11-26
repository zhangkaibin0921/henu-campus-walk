// The maintenance report shows the book on the library's west plaza (p.118),
// permeable paving at its cycle parking (p.124), and the steel stair and drying
// rails beside the South Garden building 5 parcel station (pp.120, 124).
const westDisplay={x:398,z:694};
// The campus plan identifies this east wing as teaching building 4. The
// glass-covered noticeboards and low kerb are visible on report p.109.
const teachingNoticeWalk=(()=>{
  const x=690.8,z=753.8,half=5.38,width=3.35,deck=.23;
  function level(px,pz){
    const d=Math.abs(pz-z);
    if(Math.abs(px-x)>width/2||d>half+.55)return null;
    return d>half?.085:deck;
  }
  function draw(){
    const steel='#4e5454',blue=['#4b7996','#456f92','#5387a1'];
    const p=rectPoints(x,z,5.7,2*half+1.35);
    diningForecourts.push(p);
    box(x,deck/2-.04,z,width,deck+.08,half*2,'#a8a397');
    for(const side of [-1,1])box(x,.015,z+side*(half+.26),width,.14,.54,'#bbb5a7');
    for(let row=0;row<34;row++){
      const zz=z-half+(row+.5)*2*half/34;
      for(let k=-3;k<3;k++){
        const lo=Math.max(-width/2,(k+(row%2)*.5)*.74),hi=Math.min(width/2,(k+1+(row%2)*.5)*.74);
        if(hi-lo>.04)box(x+(lo+hi)/2,deck+.011,zz,hi-lo-.02,.024,2*half/34-.018,['#c7bba7','#c3b7a6','#bcb09c'][(k+row+3)%3]);
      }
    }
    const bays=5,span=(2*half-.42)/bays,first=z-half+.21;
    for(const side of [-1,1]){
      const xx=x+side*1.46;
      obstacle(rectPoints(xx,z,.13,2*half-.32));
      withMaterial(5,()=>{
        for(let i=0;i<=bays;i++){
          const zz=first+i*span;
          box(xx,1.55,zz,.103,2.66,.11,steel);
          box(xx,.37,zz,.14,.25,.15,'#797467');
          if(side===1)box(x,2.90,zz,3.18,.095,.10,steel);
        }
        box(xx,2.91,z,.10,.13,half*2,steel);
      });
      for(let i=0;i<bays;i++){
        const zz=first+(i+.5)*span;
        box(xx,1.64,zz,.068,1.16,span-.14,steel);
        box(xx-side*.05,1.64,zz,.028,1.07,span-.21,blue[(i+(side+1))%3]);
        if((i+(side+1))%3!==1){
          const paperX=xx-side*.076;
          box(paperX,1.64,zz-.18,.019,.43,.31,'#e6e2d4');
          for(const y of [1.53,1.59,1.65,1.73])box(paperX-side*.013,y,zz-.18,.012,.014,.21,'#969c98');
        }
      }
    }
    for(let i=0;i<bays;i++){
      const zz=first+(i+.5)*span;
      const h=2.97,d=(span-.085)/2;
      withMaterial(15,()=>quad([x-1.58,h,zz-d],[x-1.58,h,zz+d],[x+1.58,h,zz+d],[x+1.58,h,zz-d],'#bfcccb'));
    }
  }
  return {x,z,draw,level};
})();

// Twin rounded green hoods and vented steel fronts, beside teaching building 2.
function buildTeachingBin(){
  const x=691.3,z=770.4,f=academicModels.frame(x,z,-Math.PI/2);
  for(const u of [-.31,.31]){
    f.block(u,.43,0,.59,.84,.50,'#467e72');
    f.block(u,.42,.259,.49,.73,.034,'#a8a99a');
    for(let j=0;j<3;j++)for(let k=0;k<5;k++)f.block(u+(k-2)*.074,.20+j*.071,.281,.040,.027,.015,'#5b6760');
    f.block(u,.80,.289,.43,.12,.046,'#344741');
    for(let j=0;j<12;j++){
      const at=(v,i)=>{const a=i*Math.PI/12;return f.pos(v,.84+.23*Math.sin(a),.28*Math.cos(a))};
      quad(at(u-.301,j),at(u+.301,j),at(u+.301,j+1),at(u-.301,j+1),'#538d80');
      for(const a of [u-.301,u+.301])tri(f.pos(a,.84,0),at(a,j),at(a,j+1),'#4c7e75');
    }
  }
  f.block(0,.88,.27,.11,.21,.05,'#9ea497');
  obstacle(rectPoints(x,z,.59,1.26));
}
const libraryCycles={x:391.9,z:651.0};
function buildLibraryCyclePaving(){
  const {x,z}=libraryCycles,w=9.1,d=23.0;
  const court=rectPoints(x,z,w,d);
  diningForecourts.push(court);fill(court,'#b3aaa0');
  paint.save();polyPath(court);paint.clip();
  for(let row=0;row<42;row++){
    const zz=z-d/2+row*.57;
    for(let col=-1;col<9;col++){
      paint.fillStyle=['#bdb3a5','#c5baab','#b7ada0'][(row*7+col+4)%3];
      paint.fillRect(x-w/2+col*1.19+(row%2)*.59,zz,1.12,.51);
    }
  }
  paint.restore();
  for(const v of [-8.5,-1.2,7.8]){
    const tx=x+3.4,tz=z+v;
    fill(rectPoints(tx,tz,1.72,1.72),'#928c7f');
    fill(rectPoints(tx,tz,1.49,1.49),'#726957');
    detailedTree(tx,tz,7+.23*Math.sin(v),'broadleaf');
    cyl(tx,.55,tz,.205,1.15,'#d1cfc0',9);
  }
}
function buildWestBook(){
  const {x,z}=westDisplay,f=academicModels.frame(x,z,Math.PI/2+.12);
  const mesh=(u,v,offset=0)=>{
    const t=Math.abs(u)/2.25;
    const y=.56+.51*Math.sin(t*Math.PI*.85)+.10*t+v*.16;
    return f.pos(u,y+offset,v);
  };
  const halfDepth=1.37;
  // Bent sheets meet at a low spine. Red boards project beyond the pale
  // page block. The little printed panels follow the curvature of each page.
  function panel(u0,u1,v0,v1,h,color){
    quad(mesh(u0,v0,h),mesh(u0,v1,h),mesh(u1,v1,h),mesh(u1,v0,h),color);
  }
  const baseRing=(w,d,y)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([s,t])=>f.pos(s*w/2,y,t*d/2));
  const rim=baseRing(5.55,3.65,-.075),turf=baseRing(5.16,3.29,.22);
  quad(...turf,'#536e43');
  for(let k=0;k<4;k++)quad(rim[k],rim[(k+1)%4],turf[(k+1)%4],turf[k],'#526e46');
  f.block(0,.30,0,.75,.44,1.95,'#9c3e35');
  withMaterial(4,()=>{
    for(let i=0;i<36;i++){
      const a=-2.25+i*.125,b=a+.125,d=halfDepth;
      panel(a,b,-d-.055,d+.055,-.10,'#b94d48');
      for(const v of [-d-.055,d+.055])
        quad(mesh(a,v,-.17),mesh(b,v,-.17),mesh(b,v,-.10),mesh(a,v,-.10),'#a7433d');
      panel(a,b,-d,d,.015,'#e7dfce');
      for(const v of [-d,d]){
        quad(mesh(a,v,-.10),mesh(b,v,-.10),mesh(b,v,.015),mesh(a,v,.015),'#cabda9');
        for(const y of [-.062,-.025])quad(mesh(a,v,y),mesh(b,v,y),mesh(b,v,y+.009),mesh(a,v,y+.009),'#ac9f8b');
      }
    }
    for(const u of [-2.25,2.25])quad(mesh(u,-halfDepth,-.16),mesh(u,halfDepth,-.16),mesh(u,halfDepth,.015),mesh(u,-halfDepth,.015),'#aa5146');
    for(const s of [-1,1]){
      for(let row=0;row<7;row++){
        const v=-.55+row*.15;
        const end=row===6?1.21:1.70;
        for(let a=.36;a<end;a+=.14)panel(s*a,s*Math.min(a+.10,end),v,v+.019,.023,'#aaa397');
      }
      for(let a=.51;a<1.57;a+=.14)panel(s*a,s*(a+.095),.65,.73,.025,'#aa6257');
    }
  });
  obstacle(rim.map(([px,,pz])=>[px,pz]));
}

const parcelPassage=(()=>{
  const b=CAMPUS.buildings.find(b=>b.name==='学五公寓');
  const edge=b.p.map((p,i)=>[p,b.p[(i+1)%b.p.length]])
    .filter(([a,q])=>Math.abs(a[0]-q[0])>70).sort((a,c)=>a[0][1]+a[1][1]-c[0][1]-c[1][1])[0];
  const [a,q]=edge,k=(q[1]-a[1])/(q[0]-a[0]),x=419,z=a[1]+(x-a[0])*k,angle=Math.PI+Math.atan(k);
  const f=academicModels.frame(x,z,angle),c=Math.cos(angle),s=Math.sin(angle);
  const foot=-4,run=.335,rise=.175,count=18,top=foot+run*count,end=top+2.60,deck=count*rise;
  const near=.80,far=3.06;
  function world(u,v){const p=f.pos(u,0,v);return [p[0],p[2]]}
  function uv(px,pz){return [(px-x)*c+(pz-z)*s,-(px-x)*s+(pz-z)*c]}
  function brickBay(px,pz){const [u,v]=uv(px,pz);return Math.abs(u-.6)<7.5&&Math.abs(v)<.45}
  function rect(l,r,n,g){return [world(l,n),world(r,n),world(r,g),world(l,g)]}
  function level(px,pz){
    if(Math.abs(px-x)>7||Math.abs(pz-z)>5)return null;
    const [u,v]=uv(px,pz);
    if(u<foot||u>end||v<near-.06||v>far+.06)return null;
    return Math.min(count,Math.floor((u-foot)/run)+1)*rise;
  }
  function build(){
    const court=rect(-8.8,10.4,.1,10.6);
    diningForecourts.push(court);fill(court,'#b6b0a1');
    for(let i=-8;i<10;i+=1.6)line([world(i,.2),world(i,10.5)],.075,'#a49d90');
    for(let v=.7;v<10.6;v+=1.3)line([world(-8.7,v),world(10.3,v)],.075,'#a49d90');
    const gray='#536067',tread='#798183',rail='#899194';
    withMaterial(6,()=>f.block(.6,3.09,.35,15,6.18,.49,'#b36551'));
    withMaterial(5,()=>f.block(.6,.26,.57,15,.52,.12,'#8c786a'));
    for(const u of [top+.95,-4.55]){
      withMaterial(3,()=>f.block(u,4.28,.65,2.28,2.02,.14,'#8ba2aa'));
      for(const off of [-1.09,0,1.09])f.block(u+off,4.28,.76,.065,2.1,.065,rail);
      for(const y of [3.25,4.33,5.30])f.block(u,y,.76,2.25,.065,.065,rail);
      f.block(u,3.20,.73,2.42,.11,.29,'#c2b4a4');
    }
    function slope(u0,y0,u1,y1,v,depth,h,col){
      const A=f.pos(u0,y0,v-depth/2),B=f.pos(u1,y1,v-depth/2);
      const C=f.pos(u1,y1,v+depth/2),D=f.pos(u0,y0,v+depth/2);
      const up=p=>[p[0],p[1]+h,p[2]];
      quad(A,B,up(B),up(A),col);quad(C,D,up(D),up(C),col);quad(up(A),up(B),up(C),up(D),col);
    }
    withMaterial(5,()=>{
      for(let j=0;j<count;j++){
        const u=foot+(j+.5)*run,y=(j+1)*rise;
        f.block(u,y-.038,(near+far)/2,run+.012,.076,far-near,tread);
        f.block(u-run*.41,y+.005,(near+far)/2,.042,.016,far-near,'#afada0');
      }
      f.block((top+end)/2,deck-.09,(near+far)/2,end-top,.18,far-near,gray);
      for(const v of [near,far]){
        slope(foot,.005,top,deck-.16,v,.13,.15,gray);
        for(const h of [.49,.94])slope(foot,rise+h,top,deck+h,v,.055,.055,rail);
        for(let j=0;j<=count;j+=3){
          const y=Math.min(count,j+1)*rise;
          f.block(foot+j*run,y+.46,v,.055,.98,.055,rail);
        }
        f.block(end-.09,deck/2,v,.13,deck,.13,gray);
        for(const h of [.49,.96])f.block((top+end)/2,deck+h,v,end-top,.06,.06,rail);
        f.block(end,deck+.47,v,.062,.98,.062,rail);
        obstacle(rect(foot+.12,end,v-.035,v+.035));
      }
      for(const h of [.49,.96])f.block(end,deck+h,(near+far)/2,.06,.06,far-near,rail);
      obstacle(rect(end-.05,end+.05,near,far));
      for(const v of [6.5,8.2]){
        for(const u of [-1.8,4.65]){
          f.block(u,.99,v,.086,1.98,.086,'#47788b');
          obstacle(rect(u-.055,u+.055,v-.055,v+.055));
        }
        f.block(1.425,1.98,v,6.65,.058,.058,'#a39b84');
        obstacle(rect(-1.8,4.65,v-.034,v+.034));
      }
    });
  }
  return {world,level,brickBay,build,foot,top,end,deck};
})();
