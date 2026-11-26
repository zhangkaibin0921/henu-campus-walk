// Furnishings for the Jinming library walkthrough. The room is a walkable
// composition of documented spaces on different floors; its plan is illustrative.
const libraryInteriorEvidence={
  text:'西门玻璃门上的黄色横带、进门后的金属闸机和红色地垫参照校园步行实拍。“河大文库”的书形展品、木饰面立柱和玻璃展柜参照馆内照片。此处将不同楼层的空间组合为一条游览路线，设备数量与陈设间距为估建。',
  sources:[
    {title:'校园步行实拍 · 西门玻璃门及进馆闸机（约 25–32 秒）',url:'https://www.bilibili.com/video/BV1qF411Y7uR/?t=25'},
    {title:'河南大学经济学院 · 金明馆内「河大文库」实景',url:'https://jjxy.henu.edu.cn/english/images/2020/11/12/new_campus_library_inside.jpg'},
    {title:'河南大学国际合作与交流处 · 阅览空间、馆藏楼层与自助借还',url:'https://iao.henu.edu.cn/yw/Campus/Library.htm'},
    {title:'河南大学图书馆 · 馆内学习空间',url:'https://lib.henu.edu.cn/engine2/general/13706710/detail?engineInstanceId=2928643&pageId=255302&typeId=6385398'}
  ]
};
function furnishLibrary(r){
  const wood='#9b714f',walnut='#67452f',oak='#b3916d',edge='#a8a69c';
  const paper='#e8e3d5';
  const box=(...args)=>r.box(...args),quad=(...args)=>r.quad(...args);
  const solid=(...args)=>r.solid(...args),label=(...args)=>r.label(...args);
  const floorTile='#e8e6dc';
  const tones=['#787c6d','#b2a18d','#b8b9a2','#748b8c','#887168','#c4b098','#a78172','#717d8a','#adad9e','#7c665a','#d0c6b0','#a49178'];
  let seed=241018;
  function fraction(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  // Draw short, readable inscriptions onto their actual mounting surfaces.
  // Conversion happens once when this room is streamed; no font or texture is downloaded.
  function ink(text,surface,col){
    if(typeof document==='undefined')return;
    const cv=document.createElement('canvas');cv.width=52;cv.height=52;
    const ctx=cv.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 44px KaiTi,STKaiti,SimSun,serif';ctx.fillText(text,26,28,48);
    const pixels=ctx.getImageData(0,0,52,52).data;
    for(let i=0;i<52;i++){let first=-1;
      for(let j=0;j<=52;j++){
        const on=j<52&&pixels[(52*i+j)*4+3]>96;
        if(on&&first<0)first=j;
        if(!on&&first>=0){
          const u0=first/52,u1=j/52,v0=i/52,v1=(i+1)/52;
          quad(surface(u0,v0),surface(u1,v0),surface(u1,v1),surface(u0,v1),col);
          first=-1;
        }
      }
    }
  }
  function displayCase(x,z,w,d){
    box(x,.34,z,w,.68,d,'#5b6060');
    box(x,.72,z,w+.045,.088,d+.045,'#474d4e',5);
    box(x,.786,z,w-.085,.047,d-.085,'#865b54');
    const h=1.25,y0=.785;
    for(const ex of [-1,1])for(const ez of [-1,1])
      box(x+ex*(w/2-.025),(y0+h)/2,z+ez*(d/2-.025),.026,h-y0,.026,'#a6b9b6',5);
    for(const ex of [-1,1])box(x+ex*(w/2-.02),h,z,.029,.028,d,'#a1b4b2',5);
    for(const ez of [-1,1])box(x,h,z+ez*(d/2-.02),w,.028,.029,'#a1b4b2',5);
    const count=w>d?Math.max(2,Math.floor(w/.85)):Math.max(2,Math.floor(d/.85));
    for(let j=0;j<count;j++){
      const along=(j+.5)/count-.5,xx=x+(w>d?w*along:0),zz=z+(w>d?0:d*along);
      box(xx,.827,zz,.38,.045,.46,j%3?'#b6a888':'#6d7881');
      box(xx,.853,zz,.36,.011,.44,paper);
      box(xx-.085,.866,zz,.165,.012,.40,'#d9ceac');
      for(let k=0;k<4;k++)box(xx+.071,.862,zz-.12+k*.063,.115,.006,.007,'#928b78');
      box(xx+.18,.817,zz-.29,.14,.016,.070,'#e3dfd0');
    }
    solid(x,z,w,d);
  }
  function monument(){
    const x=-8.9,z=19.7,plinth='#795137';
    box(x,.13,z,2.63,.26,1.80,walnut);
    box(x,.41,z,2.48,.30,1.67,plinth);
    box(x,.64,z,2.58,.17,1.72,walnut);
    // Both page blocks rise toward the outer margins, with a shallow fan of
    // separate page edges beneath the white, sloping stone reading surface.
    const corner=(u,v,drop=0)=>[x+u,1.17+v*.37+Math.sin(Math.abs(u)/1.57*Math.PI)*.12+Math.abs(u)*.05-drop,z+v];
    for(let side of [-1,1]){
      const steps=12;
      for(let j=0;j<steps;j++){
        const lo=side*j*1.57/steps,hi=side*(j+1)*1.57/steps;
        const a=corner(lo,-.97),b=corner(hi,-.97),c=corner(hi,.95),d=corner(lo,.95);
        if(side>0)quad(a,d,c,b,'#ece9e0');else quad(a,b,c,d,'#ece9e0');
        quad(corner(lo,-.97,.115),corner(hi,-.97,.115),b,a,'#c9c5ba');
        for(let k=0;k<3;k++)quad(corner(lo,-.973,.026+k*.026),corner(hi,-.973,.026+k*.026),corner(hi,-.973,.032+k*.026),corner(lo,-.973,.032+k*.026),'#e5dfd1');
      }
      const u=1.57*side;
      quad(corner(u,-.97),corner(u,.95),corner(u,.95,.115),corner(u,-.97,.115),'#d7d4c7');
    }
    // Fine typographic marks give scale without inventing the preface text.
    for(let j=0;j<20;j++){
      const u=-1.25+j*.122;
      const n=9+(j*13)%8;
      for(let k=0;k<n;k++){
        const v=.66-k*.065;
        const P=(u,v)=>{const q=corner(u,v);q[1]+=.004;return q};
        quad(P(u,v),P(u+.024,v),P(u+.024,v-.032),P(u,v-.032),'#7b786c');
      }
    }
    ['序','言'].forEach((ch,i)=>ink(ch,(u,v)=>{const q=corner(1.07+u*.29,.61-i*.35-v*.33);q[1]+=.012;return q},'#4e5048'));
    solid(x,z,3.14,1.94);
    const zz=22.8;
    box(x,2.64,zz,1.71,5.28,.73,'#714d37');
    box(x,2.80,zz-.38,1.19,3.80,.055,'#e3e1d5');
    ['河','大','文','库'].forEach((ch,i)=>ink(ch,(u,v)=>[x+(u-.5)*.72,4.07-i*.69-v*.67,zz-.423],'#653d32'));
    box(x,4.50,zz-.422,.56,.022,.019,'#a58d66',5);
    solid(x,zz,1.71,.73);
  }
  function deskAndChair(x,z){
    const maple='#c0a27c', graphite='#5f6259';
    box(x,.765,z,3.75,.10,1.40,maple);
    box(x,.646,z,3.48,.16,.87,oak);
    for(const dx of [-1.47,1.47])for(const dz of [-.43,.43])
      box(x+dx,.325,z+dz,.095,.65,.095,graphite,5);
    // Paired reading lights on a shared slim upright, kept below sight level.
    for(const dx of [-.91,.91]){
      r.cyl(x+dx,.835,z,.105,.045,'#686f65',10);
      r.cyl(x+dx,1.066,z,.024,.44,'#858b7f',8);
      box(x+dx,1.31,z,.66,.045,.13,'#777f70',5);
      box(x+dx,1.283,z,.60,.013,.09,'#e6e7d4');
    }
    solid(x,z,3.75,1.40);
    for(const s of [-1,1])for(const dx of [-1.24,0,1.24]){
      const xx=x+dx,zz=z+s*1.04;
      box(xx,.465,zz,.48,.075,.44,'#aa8d6a');
      box(xx,.755,zz+s*.184,.48,.34,.058,wood);
      for(const lx of [-.165,.165])for(const lz of [-.15,.15])
        box(xx+lx,.218,zz+lz,.039,.435,.039,graphite,5);
      for(const lx of [-.17,.17])box(xx+lx,.606,zz+s*.188,.039,.30,.039,graphite,5);
      solid(xx,zz,.48,.45);
    }
    // An occasional open volume, with a visible hinge, rests on a reading desk.
    if(z>16){
      box(x-.78,.825,z-.37,.40,.022,.27,'#b3aaa0');
      box(x-.87,.843,z-.37,.177,.019,.247,paper);
      box(x-.681,.843,z-.37,.177,.019,.247,'#e4ddc8');
    }
  }
  function shelving(x,z,title){
    const w=.74,d=5.22,top=2.10;
    box(x,.10,z,w+.10,.20,d+.11,'#635b4e');
    box(x,1.09,z,.058,1.92,d-.08,'#7c715e');
    for(const s of [-1,1]){
      box(x,1.10,z+s*d/2,w+.088,2.04,.095,'#976f50');
      box(x,2.10,z+s*d/2,w+.10,.095,.13,'#ae8d68');
    }
    box(x,top,z,w+.10,.088,d+.08,oak);
    const levels=[.25,.70,1.15,1.60];
    for(const yy of levels){
      box(x,yy,z,w+.025,.055,d,'#ad9776');
      // One draw face per spine and per visible top keeps the dense rows of
      // books economical. End boards and shelf lips mask the concealed edges.
      for(const side of [-1,1]){
        const face=(a,b,c,d,color)=>side<0?quad(a,b,c,d,color):quad(d,c,b,a,color);
        let zz=z-d/2+.085;
        while(zz<z+d/2-.11){
          if(fraction()<.065){zz+=.09+fraction()*.14;continue}
          const thick=.053+fraction()*.063,high=.232+fraction()*.144;
          const dep=.19+fraction()*.068,front=x+side*(.32-fraction()*.027),back=front-side*dep;
          const col=tones[Math.floor(fraction()*tones.length)],y0=yy+.028,y1=y0+high;
          const z1=Math.min(zz+thick,z+d/2-.06);
          face([front,y0,zz],[front,y0,z1],[front,y1,z1],[front,y1,zz],col);
          face([front,y1,zz],[front,y1,z1],[back,y1,z1],[back,y1,zz],paper);
          if(fraction()<.49){
            const z0=zz+.008,z2=Math.max(z0+.006,z1-.008),xx=front+side*.002;
            face([xx,y0+.050,z0],[xx,y0+.050,z2],[xx,y0+.075,z2],[xx,y0+.075,z0],'#e0dcca');
          }
          zz=z1+.006;
        }
      }
    }
    solid(x,z,w+.10,d+.12);
    label(title,x,1.83,z-d/2-.059,.65,.21,'front','#f8f3dd','#5c6254');
  }
  // Light gallery floor inlay and pale acoustic ceiling. Fine joints are local
  // to this hall, so the shell can keep the same exterior threshold for every door.
  box(-8.82,.011,20.29,12.70,.018,13.06,floorTile,20);
  for(const z of [13.78,26.80])box(-8.82,.024,z,12.72,.008,.052,'#c0bcad');
  for(const x of [-15.14,-2.50])box(x,.024,20.29,.052,.008,13.06,'#c0bcad');
  for(const x of [-12,-8,-4,0,4,8,12])box(x,r.h-.026,18.55,.026,.026,36.7,'#c8c7b9');
  for(let z=2.35;z<r.d;z+=2.45)box(0,r.h-.025,z,31.7,.025,.025,'#cbc9b9');
  for(const x of [-11.5,-4,4,11.5])for(const z of [5.1,12.2,19.5,26.8,33.8]){
    box(x,r.h-.052,z,1.48,.05,.71,'#c6c8be',5);
    box(x,r.h-.083,z,1.35,.016,.60,'#f3f2df');
    for(const off of [-.47,-.23,.0,.23,.47])box(x+off,r.h-.093,z,.027,.012,.56,'#d8d9cb');
  }
  // Warm curtained window bays on each side recall the photo without adding
  // openings to the room shell. Tall dark mullions give them visible depth.
  for(const side of [-1,1]){
    const xx=side*(r.w/2-.085);
    for(const z of [12.6,18.4,24.2,30.0,35]){
      const span=z>32?2.7:3.86;
      box(xx,2.61,z,.065,3.81,span,'#bfcbc4',3);
      for(const oz of [-span/2,0,span/2])box(xx-side*.052,2.59,z+oz,.11,3.90,.084,edge,5);
      box(xx-side*.054,.70,z,.25,.105,span+.28,paper);
      for(const edgeSign of [-1,1]){
        const zz=z+edgeSign*(span/2-.28);
        for(let j=0;j<4;j++)box(xx-side*(.075+.045*(j%2)),2.62,zz+j*.092,.09,3.79,.089,j%2?'#e6ddc6':'#d9ceb8');
      }
    }
  }
  // The west lobby in the walk-through has red runners between metal gate housings.
  if(r.e.nx<-.9){
    for(const x of [-2.64,-.88,.88,2.64]){
      box(x,.50,3.25,.30,.90,1.29,'#aab0aa',5);
      for(const z of [2.61,3.89])r.cyl(x,.50,z,.15,.90,'#afb5af',12);
      box(x,.974,2.96,.19,.032,.24,'#32474a',5);
      box(x,.994,2.89,.09,.012,.035,'#83b797');
      solid(x,3.25,.30,1.58);
    }
    for(const x of [-1.76,0,1.76])box(x,.012,3.23,1.32,.023,2.35,'#aa5147');
    r.zone('入馆闸机',0,3.25,6.3,2);
  }
  // Service desk and self-service circulation terminals.
  box(-6.1,.49,7.05,6.7,.98,1.03,wood);
  box(-6.1,1.015,7.05,6.87,.09,1.17,'#d7cbb3');
  box(-6.1,.47,6.525,6.46,.65,.031,'#ad8b64');
  for(let j=0;j<18;j++)box(-9.05+j*.35,.48,6.493,.037,.63,.025,'#957653');
  box(-9.01,.49,8.30,.87,.98,2.0,wood);
  box(-9.01,1.015,8.30,1.03,.09,2.03,'#d7cbb3');
  label('读者服务',-6.11,.59,6.470,2.05,.32,'front','#584535','#d3bf99');
  for(const x of [-7.13,-4.48]){
    box(x,1.109,7.15,.38,.07,.25,'#636b67');
    box(x,1.28,7.16,.076,.29,.076,'#697370',5);
    box(x,1.51,7.16,.61,.39,.075,'#474e4c',5);
  }
  solid(-6.1,7.05,6.70,1.04);solid(-9.01,8.3,1,2.02);
  for(const x of [5.4,7.45]){
    box(x,.102,6.51,.87,.203,.62,'#858a83');
    box(x,.57,6.51,.67,.80,.47,'#bbc1b8');
    box(x,.993,6.49,.92,.092,.76,'#748079',5);
    box(x,.998,6.2,.47,.014,.18,'#4d6c69');
    box(x,1.31,6.65,.66,.53,.095,'#586461',5);
    box(x,1.32,6.594,.55,.40,.027,'#819fa2');
    label('自助借还',x,1.34,6.575,.52,.18,'front','#e7eee1','#658387');
    solid(x,6.51,.92,.76);
  }
  // Interior wayfinding and the three principal spaces in this composite.
  label('开放书架',0,2.61,36.83,3.95,.53,'front','#f4eddb','#6e5845');
  for(const [x,name] of [[-8.9,'河大文库'],[8.7,'自然科学阅览']]){
    for(const dx of [-1.35,1.35])r.cyl(x+dx,5.14,12.75,.028,2.86,'#92968a',8);
    box(x,3.68,12.75,3.7,.49,.10,'#6d5947');
    label(name,x,3.70,12.688,3.66,.42,'front','#f0e6d4','#6d5947');
  }
  // U-shaped case group leaves two broad entrances into the exhibition.
  for(const x of [-13.95,-3.70])displayCase(x,20.35,.92,4.68);
  displayCase(-8.86,25.22,5.15,.95);monument();
  for(const x of [5.95,12.15])for(const z of [16.5,21.1,25.7])deskAndChair(x,z);
  for(const [x,title] of [[-13.2,'经管教育'],[-8.2,'科学技术'],[-3.6,'数理化医学'],[4.2,'社会科学'],[9.3,'语言文学'],[13.8,'艺术']])shelving(x,32.50,title);
  r.zone('读者服务与自助借还',0,7.1,26,7.7);
  r.zone('河大文库 · 展陈',-8.5,20.2,13,13.7);
  r.zone('自然科学阅览区',8.7,20.3,13,14.5);
  r.zone('开放书架',0,32.5,30.9,7.8);
}
