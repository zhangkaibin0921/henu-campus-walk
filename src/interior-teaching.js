// Representative Jinming teaching interior. It combines two documented classroom types
// in a playable cutaway; it does not reproduce a named room's surveyed floor plan.
const teachingInteriorEvidence = {
  text:'综合楼设有基础型与拓展型智慧教室。模型参考校方资料中的双屏黑板、吊麦、讲台读卡器、分组显示屏和研讨桌。两类教室在这里并列展示，间距、桌椅数量、窗位与板书内容为场景设计。',
  sources:[
    {title:'河南大学就业中心 · 综合楼多媒体设备实拍与操作说明',url:'https://job.henu.edu.cn/module/newsdetail/id-119214/nid-10093'},
    {title:'河南大学信息化管理办公室 · 智慧教室设备操作培训通知（转载）',url:'https://edudigital123.com/article/288215/'},
    {title:'河南大学开封校区智慧教室设备系统采购公告',url:'https://www.ccgp.gov.cn/cggg/dfgg/zbgg/202607/t20260710_26914169.htm'}
  ]
};
function furnishTeaching(r){
  const plaster='#e7e5da',lower='#d2d5c9',trim='#b7b7a7',floor='#bdb8a4',oak='#b69063',edge='#815f43';
  const steel='#858d88',dark='#455452',green='#476554',blue='#577485',offWhite='#f3efe3';
  const box=(x,y,z,w,h,d,c,m=0)=>r.box(x,y,z,w,h,d,c,m);
  const wall=(x,z,w,d)=>{
    box(x,2.1,z,w,4.2,d,plaster);box(x,.49,z,w+.024,.98,d+.024,lower);box(x,.107,z,w+.047,.214,d+.047,trim);
    r.solid(x,z,w,d);
  };
  const label=(t,x,y,z,w,h,face='front',ink='#e5e9d9',base='#3e6258')=>r.label(t,x,y,z,w,h,face,ink,base);
  const corridor=1.85,begin=4.5,end=32.8,frontBoard=32.56;
  r.zone('教学楼内廊',0,17,3.5,32);
  // The first 4.5 m opens directly into a full-width foyer. The two entrances to each
  // classroom have uninterrupted 1.85 m reveals, without collision beneath their lintels.
  for(const side of [-1,1]){
    const x=side*corridor,roomX=side*7.35,face=side<0?'right':'left';
    wall(roomX,begin,10.86,.18);
    const ends=[[begin,6.22],[8.12,26.78],[28.68,end]];
    for(const [a,b] of ends)wall(x,(a+b)/2,.17,b-a);
    for(const z of [7.17,27.73]){
      const fw=1.90;
      box(x,3.42,z,.17,1.56,fw,plaster);
      for(const dz of [-.955,.955])box(x,1.32,z+dz,.22,2.64,.10,'#818c83');
      box(x,2.63,z,.22,.11,fw+.1,'#8c958e');
      box(x,2.87,z,.11,.34,1.69,'#b0c7c2',3);
      for(const dz of [-.80,0,.80])box(x,2.88,z+dz,.14,.34,.04,steel);
      // Door leaf stowed inside against the partition, beyond the walkable threshold.
      const leafX=x+side*.17,leafZ=z+1.42;
      box(leafX,1.25,leafZ,.068,2.49,.88,'#b79b78');
      box(leafX-side*.041,1.69,leafZ,.013,.56,.36,'#a3b7b1',3);
      box(leafX-side*.082,1.01,leafZ+.29,.10,.057,.14,'#a7aeaa',5);
      const signX=x-side*.12;
      if(z<10){
        box(signX,1.62,z+1.55,.10,.58,.94,dark);
        label(side<0?'智慧教室':'研讨教室',signX-side*.062,1.67,z+1.55,.78,.30,face,'#e7f0e6','#4e7169');
        box(signX-side*.067,1.46,z+1.55,.025,.035,.57,'#9eb5a6');
      }
    }
    // The floor and the wall plinth stop separately at each threshold.
    box(roomX,.013,(begin+end)/2,10.9,.023,end-begin,'#c8c2ae',4);
    box(x-side*.13,.021,17,.125,.032,28.45,'#b3b29e');
    // Large windows have deep sills, slim aluminium frames, lower kick panels and curtains.
    const glassX=side*12.79;
    for(let j=0;j<7;j++){
      const z=6.55+j*3.66;
      box(glassX,2.23,z,.10,2.24,2.72,'#a0b4ad',3);
      const trimX=glassX-side*.074;
      for(const dz of [-1.36,-.46,.46,1.36])box(trimX,2.23,z+dz,.11,2.28,.057,'#c9cdc0',5);
      for(const y of [1.12,2.53,3.34])box(trimX,y,z,.11,.065,2.80,'#d6d7c9',5);
      box(glassX-side*.13,1.09,z,.31,.115,2.90,'#d0ccba');
      box(glassX-side*.10,3.53,z,.18,.13,3.02,'#c8bdae');
      for(const sign of [-1,1])for(let fold=0;fold<3;fold++){
        const curtainX=glassX-side*(.14+fold%2*.07);
        box(curtainX,2.25,z+sign*(1.32-fold*.09),.10,2.37,.14,
          fold===1?'#b9a995':'#c5b5a1');
      }
      if(j%2===0){ // Daylight patch below the window, integrated into the floor.
        const px=side*11.97;
        r.quad([px,.032,z-1.15],[px-side*1.20,.032,z-.68],[px-side*1.20,.032,z+1.64],[px,.032,z+1.17],'#d8d0b8',0);
      }
    }
    for(let j=0;j<6;j++)for(const dx of [-2.45,2.45]){
      const z=7.9+j*4.15;
      box(roomX+dx,4.08,z,.58,.14,1.71,'#bec0b4');box(roomX+dx,3.995,z,.49,.043,1.59,'#eee9cf');
    }
    const outer=side*12.76;
    for(const z of [12.5,23]){
      box(outer-side*.08,3.45,z,.29,.49,.76,'#dddfd3');
      for(let j=0;j<5;j++)box(outer-side*.24,3.35+j*.049,z,.035,.016,.60,'#9ba7a1');
    }
    r.zone(side===-1?'基础型智慧教室':'研讨型智慧教室',roomX,19,10.6,27.6);
  }
  // Front classroom wall: framed digital panels and narrow writing wings, with an accessible
  // teaching area at both sides of the low equipment console.
  function teachingWall(cx,group){
    box(cx,2.09,frontBoard,8.40,1.95,.13,'#88928c',5);
    for(const dx of [-3.39,3.39])box(cx+dx,2.09,frontBoard-.083,1.51,1.78,.057,green);
    for(const dx of [-1.24,1.24]){
      box(cx+dx,2.1,frontBoard-.094,2.50,1.66,.085,'#343f3e');
      box(cx+dx,2.11,frontBoard-.15,2.40,1.53,.036,group?'#477073':'#43595a',3);
    }
    if(group){
      label('空间分析',cx-1.24,2.55,frontBoard-.19,1.54,.34,'front','#e4ead8','#477073');
      label('距离与方向',cx-1.24,2.03,frontBoard-.19,1.64,.25,'front','#dce8d6','#477073');
      // A contour diagram on the second screen, composed of a small number of antialiased-looking strokes.
      for(let j=1;j<=4;j++)for(let k=0;k<24;k++){
        const angle=k*Math.PI/12,next=(k+1)*Math.PI/12;
        const p=t=>[cx+1.24+Math.cos(t)*j*.205+Math.sin(2*t)*j*.025,2.08+Math.sin(t)*j*.125,frontBoard-.185];
        const a=p(angle),b=p(next);
        r.quad(a,b,[b[0],b[1]+.014,b[2]],[a[0],a[1]+.014,a[2]],'#aaced1',0);
      }
    }else{
      label('高等数学',cx-1.24,2.58,frontBoard-.19,1.76,.41,'front','#e6eddf','#43595a');
      label('导数与切线',cx-1.24,2.04,frontBoard-.19,1.58,.26,'front','#cadcd5','#43595a');
      label('y = x²',cx+1.24,2.67,frontBoard-.19,1.52,.26,'front','#e2e5d2','#43595a');
      const plane=frontBoard-.19;
      box(cx+1.24,1.77,plane,1.74,.014,.015,'#a7bbb3');box(cx+1.24,2.02,plane,.014,.79,.015,'#a7bbb3');
      for(let k=0;k<20;k++){const a=(k-10)*.074,b=a+.074;
        const p=[cx+1.24+a,1.78+a*a*.72,plane-.018],q=[cx+1.24+b,1.78+b*b*.72,plane-.018];
        r.quad(p,q,[q[0],q[1]+.023,q[2]],[p[0],p[1]+.023,p[2]],'#d2d8b0',0);}
    }
    box(cx,1.12,frontBoard-.14,8.52,.065,.30,'#a9b0a5',5);
    for(let i=0;i<3;i++) box(cx-3.52+i*.13,1.166,frontBoard-.21,.086,.035,.039,['#e7e8dc','#dac8a5','#cad3a9'][i]);
    for(const sign of [-1,1]){
      box(cx+sign*4.74,2.96,32.55,.30,.69,.24,'#555b57');
      for(let j=0;j<5;j++)box(cx+sign*4.74,2.73+j*.091,32.418,.24,.045,.024,'#414b49');
    }
    // The published campus close-up shows a cream housing with a white-edged card-reader.
    const lx=cx-2.6, lz=30.27;
    box(lx,.52,lz,1.5,1.04,.77,'#c9c8bc');box(lx,1.06,lz,1.62,.11,.84,'#babbb0');
    box(lx,1.34,lz+.07,.67,.43,.068,'#434d4b');box(lx,1.34,lz+.027,.58,.34,.018,'#8aa8a3',3);
    box(lx,1.14,lz-.23,.42,.032,.18,'#71807d');
    box(lx+.48,.84,lz-.391,.18,.27,.019,'#e5e5d9');
    box(lx+.48,.88,lz-.407,.134,.129,.016,'#444d50');box(lx+.48,.918,lz-.422,.098,.04,.01,'#88bbc1');
    for(let row=0;row<2;row++)for(let col=0;col<3;col++)box(lx+.444+.035*col,.863-.029*row,lz-.421,.015,.013,.007,'#d4d6cb');
    for(let j=0;j<4;j++)box(lx,.19+j*.068,lz-.396,.75,.017,.014,'#afb1a7');
    r.solid(lx,lz,1.64,.87);
    r.cyl(cx,3.82,16.7,.019,.70,'#898f89',6);r.cyl(cx,3.44,16.7,.077,.11,dark,8);
    box(cx,3.45,32.56,.28,.26,.21,'#99a5a2');r.cyl(cx,3.28,32.51,.102,.14,'#4d5958',10);
  }
  teachingWall(-7.31,false);teachingWall(7.31,true);
  // The traditional rows face +z; two table banks flank a continuous 1.6 m centre aisle.
  function lectureBank(x,z){
    const w=3.36;
    box(x,.78,z,w,.083,.55,oak);box(x,.737,z+.257,w,.092,.047,edge);
    box(x,.53,z+.196,w-.22,.257,.05,'#aa8865');
    for(const dx of [-1.31,1.31]){
      box(x+dx,.41,z,.064,.74,.24,steel,5);
      box(x+dx,.076,z-.19,.14,.082,.75,steel,5);
    }
    for(const dx of [-1.04,0,1.04]){
      box(x+dx,.46,z-.40,.74,.072,.38,'#bc9b71');
      box(x+dx,.73,z-.575,.72,.36,.058,'#b0946e');
      for(const arm of [-.27,.27])box(x+dx+arm,.36,z-.50,.045,.47,.055,steel,5);
    }
    r.solid(x,z-.13,w+.03,.91);
  }
  for(let row=0;row<9;row++){
    const z=9.70+row*2.05;
    for(const x of [-9.77,-4.86])lectureBank(x,z);
  }
  // Group tables get clear perimeter routes and individual 2.75 m crossings between clusters.
  function groupSet(x,z,idx){
    const wood='#c6aa80';
    box(x,.76,z,2.35,.085,1.17,wood);
    for(const dx of [-.88,.88]){box(x+dx,.40,z,.10,.68,.59,'#9aa29c',5);box(x+dx,.075,z,.31,.07,.79,'#858f87',5)}
    for(const sign of [-1,1])for(const dx of [-.66,.66]){
      const zx=z+sign*.89,shade=['#74999b','#8c9e86','#a99b77'][idx%3];
      box(x+dx,.455,zx,.63,.079,.46,shade);box(x+dx,.71,zx+sign*.21,.60,.35,.061,shade);
      for(const ll of [-.22,.22])box(x+dx+ll,.23,zx,.036,.43,.28,'#89918c',5);
    }
    r.solid(x,z,2.42,2.27);
  }
  for(let i=0;i<4;i++)for(const [j,x] of [[0,4.88],[1,9.72]])groupSet(x,10.05+4.78*i,i+j);
  for(const z of [12.5,22.1]){
    box(12.69,2.04,z,.16,1.12,1.96,'#384949');
    box(12.599,2.04,z,.035,1.00,1.82,'#64888a',3);
    label('小组讨论',12.57,2.06,z,1.19,.30,'left','#e7eddc','#64888a');
  }
  // Ceiling lights and measured-looking expansion joints keep the long gallery legible.
  for(let z=3;z<33;z+=4.4){
    box(0,4.09,z,1.12,.13,.36,'#b9bdb1');box(0,4.012,z,1.00,.034,.29,'#f1edd8');
  }
  for(let z=3.8;z<33;z+=1.75)box(0,.021,z,3.49,.023,.022,'#b2b0a3');
  for(const x of [-.88,.88])box(x,.023,18,.020,.018,29.4,'#b2b0a3');
  // Sidelights at the corridor end, and the exit indicator facing arrivals from inside.
  box(0,2.24,32.82,2.62,2.03,.075,'#a5b9ad',3);
  for(const x of [-1.31,-.44,.44,1.31])box(x,2.24,32.77,.05,2.07,.09,offWhite);
  box(0,2.61,32.77,2.66,.056,.09,offWhite);box(0,1.19,32.72,2.80,.09,.19,'#c1bdad');
  label('安全出口',0,3.18,.22,.92,.27,'back','#e5eed0','#617a60');
}
