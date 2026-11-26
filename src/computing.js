// The south frontage is based on the college's entrance panorama. The three
// outlines, including the oblique classroom wings, use the registered survey.
const computerPanorama='https://www.720yun.com/t/067jrzevvO3?scene_id=27121262';
const computerCollege='计算机与信息工程学院';
const computingComplex=(()=>{
  const cream='#e2e0d6',edge='#c8c8c0',iron='#758281',shade='#525e60';
  const lobbyBase=.48;
  const hallBuilding=CAMPUS.buildings.find(b=>b.name==='计算机大楼报告厅');
  const passage={west:544.0,east:560.4,clear:3.58,front:601.7};
  // Split the surveyed footprint only at ground level. The second floor spans both halves.
  function clipAtX(p,limit,westSide){
    const result=[];
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length],keepA=westSide?a[0]<=limit:a[0]>=limit,keepB=westSide?b[0]<=limit:b[0]>=limit;
      if(keepA)result.push(a);
      if(keepA!==keepB)result.push([limit,a[1]+(b[1]-a[1])*(limit-a[0])/(b[0]-a[0])]);
    }
    return result;
  }
  const groundWings=[clipAtX(hallBuilding.p,passage.west,true),clipAtX(hallBuilding.p,passage.east,false)];
  const soffit=clipAtX(clipAtX(hallBuilding.p,passage.west,false),passage.east,true);
  if(soffit.reduce((area,p,i)=>{const q=soffit[(i+1)%soffit.length];return area+p[0]*q[1]-q[0]*p[1]},0)<0)soffit.reverse();
  function covered(x,z){
    return z>=551&&z<=passage.front&&x>=passage.west&&x<=passage.east||
      z>=594&&z<=passage.front&&x>=539.5&&x<=571.8;
  }
  function hallEntry(){
    return entryRecord(passage.west+.075,560.2,1,0,2.84,'架空通道西侧门厅',
      '报告厅位于计算机大楼二楼。模型在底层通道侧面设置门厅，具体门位为估建。',
      {height:2.75,base:0,source:'https://w2022.henu.edu.cn/info/1232/115889.htm'});
  }
  function frontage(b){
    const east=b.name==='软件学院';
    const [l,r]=east?[b.p[10],b.p[9]]:[b.p[4],b.p[3]];
    const dx=r[0]-l[0],dz=r[1]-l[1],length=Math.hypot(dx,dz),angle=Math.atan2(dz,dx);
    const f=academicModels.frame(l[0],l[1],angle);
    return {...f,length,nx:-dz/length,nz:dx/length,door:east?8:length-8.7,east,
      local:(x,z)=>[((x-l[0])*dx+(z-l[1])*dz)/length,(-(x-l[0])*dz+(z-l[1])*dx)/length]};
  }
  function mainEntry(b){
    const f=frontage(b),p=f.pos(f.door,0,-1.29);
    return entryRecord(p[0],p[2],f.nx,f.nz,5.45,f.east?'东翼南门（估建）':'南侧学院正门',
      f.east?'按东翼轮廓和相连的南侧立面估建。':'院门全景可见玻璃门组、浅台阶和竖排院名，门位按南侧临街楼翼配准。',
      {base:lobbyBase,height:2.88,source:computerPanorama,metal:'#c8cdca',glass:'#879594'});
  }
  function pane(f,l,r,b,t,v,sign=1){
    if(r<=l)return;
    const at=(y1,y2,x1,x2,offset,c,mat)=>withMaterial(mat,()=>f.face(x1,x2,y1,y2,v+offset*sign,c,sign));
    at(b,t,l,r,0,shade,5);
    const n=Math.max(1,Math.round((r-l)/1.40)),span=(r-l)/n;
    for(let i=0;i<n;i++)
      at(b+.045,t-.05,l+i*span+.034,l+(i+1)*span-.034,.028,
        ['#8f9e9c','#a6b1ae','#96a6a6','#849597'][(Math.floor(Math.abs(l))+i)%4],11);
    at(t-(t-b)*.28-.035,t-(t-b)*.28+.035,l,r,.061,iron,5);
  }
  function railing(f,l,r,y,v){
    f.block((l+r)/2,y+1.06,v,r-l,.065,.074,'#858d88');
    f.block((l+r)/2,y+.23,v,r-l,.055,.056,iron);
    const count=Math.ceil((r-l)/.23);
    for(let i=0;i<=count;i++)f.block(l+(r-l)*i/count,y+.64,v,.036,.87,.036,iron);
  }
  function bay(f,l,r,y,railed){
    pane(f,l+.14,r-.14,y+.18,y+2.88,-1.29);
    if((Math.round(l*3)+Math.round(y))%3!==0){
      const end=l+(r-l)*.34;
      f.face(l+.19,end,y+.27,y+2.77,-1.21,'#a6aeaa');
      for(let u=l+.22;u<end;u+=.14)f.face(u,u+.025,y+.28,y+2.76,-1.20,'#919e98');
    }
    withMaterial(4,()=>{
      f.block((l+r)/2,y+.075,-.60,r-l,.16,1.55,cream);
      f.block(l+.13,y+1.58,-.60,.26,3.16,1.55,cream);
    });
    if(railed)railing(f,l+.21,r-.21,y+.16,.035);
  }
  function lettering(f,text,u,y,pitch,size){
    const c=document.createElement('canvas');c.width=c.height=36;
    const ctx=c.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 31px "KaiTi","SimSun",serif';
    [...text].forEach((ch,i)=>{
      ctx.clearRect(0,0,36,36);ctx.fillText(ch,18,19);
      const bytes=ctx.getImageData(0,0,36,36).data;
      for(let row=0;row<36;row++){
        let start=-1;
        for(let col=0;col<=36;col++){
          const ink=col<36 && bytes[(row*36+col)*4+3]>100;
          if(ink && start<0)start=col;
          if(!ink && start>=0){
            const top=y-i*pitch+(18-row)*size/36;
            f.face(u+(start-18)*size/36,u+(col-18)*size/36,top-size/36,top,.30,'#ac802b');
            start=-1;
          }
        }
      }
    });
  }
  function entranceBlock(f){
    const c=f.door, left=c-8.3,right=Math.min(f.length,c+8.3);
    withMaterial(4,()=>{
      for(const u of [left+.42,right-.42])f.block(u,3.08,-.55,.84,6.16,1.84,cream);
      f.block(c,6.16,-.57,right-left,.48,2.0,cream);
    });
    pane(f,left+.74,right-.74,3.17,5.91,-1.29);
    for(const [l,r] of [[left+.74,c-2.79],[c+2.79,right-.74]])
      pane(f,l,r,lobbyBase,3.14,-1.29);
    f.block(c,3.17,-.91,right-left-1.0,.22,.91,edge);
    // A wide upper landing and a short flight immediately in front of the doors.
    for(let i=0;i<4;i++){
      const y=(4-i)*lobbyBase/4,v=i===0?-.64:.035+(i-.5)*.43;
      const depth=i===0?1.35:.43;
      withMaterial(4,()=>f.block(c,y/2,v,14.8,y,depth,'#b7aea2'));
      f.block(c,y+.006,v+depth/2-.033,14.8,.012,.069,'#d0c9bd');
    }
    if(!f.east){
      // The panorama shows two small freestanding notice cases left of the steps.
      for(const [index,u] of [left-4.8,left-1.9].entries()){
        for(const off of [-.88,.88])f.block(u+off,1.18,1.76,.062,2.36,.062,iron);
        f.block(u,1.48,1.77,1.94,1.24,.12,'#695f54');
        f.block(u,1.48,1.845,1.79,1.10,.035,index?'#ded4ba':'#975442');
        for(let k=0;k<5;k++)
          f.block(u,1.79-k*.145,1.87,index?1.31:.91,.032,.012,index?'#908c78':'#e0c8a1');
        f.block(u,2.25,1.68,2.22,.095,.76,'#726f65');
      }
      const hedge=f.pos(left-4.6,.46,2.90);
      box(hedge[0],.51,hedge[2],6.35,.85,1.00,'#526745');
      obstacle(rectPoints(hedge[0],hedge[2],6.35,1.0));
    }
    for(let i=0;i<4;i++){
      const y=6.4+i*3.13;
      bay(f,left,left+3.14,y,true);
      bay(f,right-5.2,right,y,true);
    }
    const l=left+3.08,r=right-5.08;
    withMaterial(4,()=>f.block((l+r)/2,12.69,-.54,r-l,12.58,1.60,cream));
    for(let i=0;i<4;i++)pane(f,l+.46,l+1.26,7.06+i*3.13,9.38+i*3.13,.274);
    if(!f.east){
      lettering(f,'计算机与',r-1.12,17.62,1.08,1.22);
      lettering(f,'信息工程学院',r-3.08,15.66,1.12,1.23);
    }
    // Open roof bay with a deep overhang and two upstand walls.
    withMaterial(4,()=>{
      f.block(c,19.04,-.59,right-left,.27,1.84,edge);
      f.block(c,21.44,-2.65,right-left+.85,.37,8.34,cream);
      for(const u of [left+.19,right-.19])f.block(u,20.27,-2.8,.38,2.36,6.9,cream);
    });
    return [left,right];
  }
  function wing(b){
    const f=frontage(b),shift=f.east?[9,10]:[3,4];
    const shell=b.p.map(([x,z],i)=>shift.includes(i)?[x-1.38*f.nx,z-1.38*f.nz]:[x,z]);
    obstacle(shell);
    extrude(shell,18.98,'#d6d6ce','#9a9b94');
    const [l,r]=entranceBlock(f);
    for(const [a,bayEnd] of [[0,l],[r,f.length]]){
      if(bayEnd-a<1)continue;
      const n=Math.max(1,Math.round((bayEnd-a)/3.76)),pitch=(bayEnd-a)/n;
      for(let j=0;j<n;j++){
        const u=a+j*pitch;
        for(const y of [.04,3.21,6.4,9.53,12.66,15.79])bay(f,u,u+pitch,y,j%3!==1);
      }
      f.block((a+bayEnd)/2,19.10,-.60,bayEnd-a,.25,1.72,cream);
    }
    // Short end returns and long diagonals follow the surveyed polygon,
    // preserving the planted triangular courts behind the street-facing wings.
    for(let i=0;i<shell.length;i++){
      const a=shell[i],b=shell[(i+1)%shell.length];
      if(shift.includes(i)&&shift.includes((i+1)%shell.length))continue;
      const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<3.3)continue;
      const fr=academicModels.frame(a[0],a[1],Math.atan2(dz,dx));
      const probe=fr.pos(len/2,0,.15),s=inside(probe[0],probe[2],shell)?-1:1;
      const n=Math.max(1,Math.round(len/4.1)),pitch=len/n;
      for(let row=0;row<6;row++)for(let j=0;j<n;j++)
        pane(fr,pitch*j+.34,pitch*(j+1)-.34,.76+row*3.12,2.73+row*3.12,s*.042,s);
      withMaterial(4,()=>fr.block(len/2,19.13,0,len,.32,.44,cream));
    }
    // Outer jambs project ahead of the recessed glazing on the ground floor.
    for(const u of [l+.42,r-.42]){
      const poly=[[u-.42,-1.38],[u+.42,-1.38],[u+.42,.37],[u-.42,.37]];
      obstacle(poly.map(([x,z])=>{const p=f.pos(x,0,z);return [p[0],p[2]]}));
    }
  }
  function hall(b){
    const {west,east,clear,front}=passage;
    for(const wall of groundWings){
      obstacle(wall);extrude(wall,clear,'#ac8779','#b4afa5');
      for(let i=0;i<wall.length;i++){
        const a=wall[i],q=wall[(i+1)%wall.length],len=Math.hypot(q[0]-a[0],q[1]-a[1]);
        if(len<4||a[0]===q[0]&&(a[0]===west||a[0]===east))continue;
        const fr=academicModels.frame(a[0],a[1],Math.atan2(q[1]-a[1],q[0]-a[0])),point=fr.pos(len/2,0,.12);
        const sign=inside(point[0],point[2],wall)?-1:1,n=Math.max(1,Math.round(len/8));
        for(let j=0;j<n;j++)pane(fr,len*j/n+.79,len*(j+1)/n-.79,.79,2.88,.07*sign,sign);
      }
    }
    extrude(b.p,8.55,'#b38c7e','#a19a90',clear);
    roof(soffit,clear,'#c5c1b5',true);
    const gallery=academicModels.frame(555.65,front,0),width=32.4;
    withMaterial(4,()=>{
      gallery.block(0,(clear+8.55)/2,-3.65,width,8.55-clear,7.3,'#ab8174');
      gallery.block(0,clear+.11,-3.65,width+.10,.22,7.38,'#cbc7bb');
      gallery.block(0,8.59,-3.65,width+.21,.16,7.52,'#c9c7bc');
    });
    for(let i=0;i<4;i++){
      const l=-width/2+i*width/4;
      pane(gallery,l+.55,l+width/4-.55,clear+.56,8.23,.059);
    }
    for(const z of [555,564,573,582,591,599]){
      box((west+east)/2,clear-.10,z,east-west,.20,.48,'#b4afa4');
      for(const x of [west+2.05,east-2.05]){
        box(x,clear-.20,z,.90,.08,.28,'#848780');
        box(x,clear-.25,z,.75,.025,.20,'#f2edda');
      }
    }
    for(let i=0;i<b.p.length;i++){
      const a=b.p[i],q=b.p[(i+1)%b.p.length],dx=q[0]-a[0],dz=q[1]-a[1],len=Math.hypot(dx,dz);
      if(len<5)continue;
      const f=academicModels.frame(a[0],a[1],Math.atan2(dz,dx)),p=f.pos(len/2,0,.12);
      const s=inside(p[0],p[2],b.p)?-1:1, bays=Math.max(1,Math.round(len/9.4));
      for(let j=0;j<bays;j++){
        const l=len*j/bays+.62,r=len*(j+1)/bays-.62;
        pane(f,l,r,clear+.52,8.18,.075*s,s);
      }
      f.block(len/2,8.65,0,len,.21,.39,'#d4d0c4');
    }
    // Two broad dark roof fields with a blue-green longitudinal light strip.
    withMaterial(5,()=>{
      box(544,8.66,573.0,16.3,.18,35.4,'#777e80');
      box(564.1,8.66,573.0,16.1,.18,35.4,'#777e80');
      box(554.1,8.83,573.0,3.43,.38,35.3,'#84abb4');
      for(let i=0;i<14;i++)box(554.1,9.03,556.3+i*2.56,3.47,.056,.079,'#bac6c3');
    });
    fill([[487,609],[526,607],[531,596],[573,594],[579,607],[610,607],[611,617],[488,619]],'#bfbdb4');
    for(let x=490;x<610;x+=2.35)line([[x,610],[x+.18,616.8]],.054,'#adaaa2');
    for(const z of [610.6,612.7,614.8,616.8])line([[489,z+1.4],[609,z]],.068,'#aaa79e');
    fill([[west,551.75],[east,551.5],[east,609],[west,609]],'#bfbcb1');
    for(let z=552;z<609;z+=1.55)line([[west,z],[east,z]],.055,'#a29e95');
    for(let x=west+.8;x<east;x+=2.20)line([[x,552],[x,609]],.048,'#aaa69b');
  }
  function forecourt(x,z){
    return x>517&&x<583&&z>594&&z<639||x>passage.west-1&&x<passage.east+1&&z>545&&z<600;
  }
  function draw(b){
    if(b.name==='计算机大楼报告厅')hall(b);
    else if(b.name===computerCollege||b.name==='软件学院')wing(b);
    else return false;
    return true;
  }
  const fronts=new Map();
  function steps(x,z){
    if(x<475||x>625||z<605||z>613)return 0;
    for(const name of [computerCollege,'软件学院']){
      if(!fronts.has(name))fronts.set(name,frontage(CAMPUS.buildings.find(b=>b.name===name)));
      const f=fronts.get(name),[u,v]=f.local(x,z);
      if(Math.abs(u-f.door)>7.4 || v< -1.39 || v>1.325)continue;
      return v<.035?lobbyBase:Math.max(0,3-Math.floor((v-.035)/.43))*lobbyBase/4;
    }
    return 0;
  }
  return {draw,mainEntry,steps,forecourt,passage,covered,hallEntry,hallBuilding,groundWings};
})();
