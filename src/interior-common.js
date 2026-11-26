// Public-space reconstructions. The room shell and its exit are supplied by
// the indoor scene. Furniture is grouped on either side of a continuous aisle.
function furnishCommon(r) {
  const b=r.e.building, name=b.name||'', kind=b.kind||'';
  const half=r.w*.5, d=r.d, ceiling=r.h||3.65, left=-half*.64, right=half*.64;
  const mid=Math.max(4.5,d*.47),rear=d-1.82;
  const wood='#a7825d',oak='#bc9971',ink='#46524e',sage='#71877a',stone='#c2c1b0';
  const zone=(s,x,z,w,depth)=>r.zone(s,x,z,w,depth);
  const backLabel=(s,x,y,width,h,col,back)=>r.label(s,x,y,d-.067,width,h,'front',col,back);
  function board(title,side,z,accent=ink) {
    const x=side*(half-.082),face=side<0?'right':'left';
    r.box(x,1.65,z,.075,1.25,2.54,'#938f7d');
    r.box(x-side*.050,1.64,z,.042,1.14,2.44,'#d8d3bc');
    r.label(title,x-side*.077,2.04,z,1.94,.21,face,'#f3efdd',accent);
    for(let i=0;i<4;i++){
      const at=z-.84+i*.56;
      r.box(x-side*.083,1.55,at,.023,.56,.435,i%2?'#ebe9d8':'#e2dfc9');
      for(let k=0;k<4;k++)r.box(x-side*.101,1.71-k*.095,at,.012,.014,k%2?.25:.33,'#b6b4a4');
    }
  }
  function desk(x,z,width,title,front=wood,top=stone) {
    r.solid(x,z,width,.80);
    r.box(x,.13,z,width-.12,.24,.66,ink);
    r.box(x,.58,z,width-.07,.85,.74,front,0);
    r.box(x,1.03,z,width+.08,.091,.84,top,0);
    r.box(x,.83,z-.385,width-.14,.045,.024,'#c3b398');
    r.label(title,x,.54,z-.415,Math.min(1.58,width-.20),.24,'front','#ebe9d7',ink);
    r.box(x+.20,1.095,z+.09,.39,.035,.22,'#455451',5);
    r.box(x+.20,1.17,z+.12,.058,.15,.07,'#566461',5);
    r.box(x+.20,1.35,z+.13,.59,.34,.055,'#445352',5);
    r.box(x+.20,1.35,z+.094,.535,.275,.015,'#72908a',0);
  }
  function bench(x,z,width,upholstery=sage) {
    r.solid(x,z,width,.58);
    r.box(x,.40,z,width,.11,.53,upholstery);
    r.box(x,.68,z+.235,width,.39,.072,upholstery);
    for(const sign of [-1,1])r.box(x+sign*width*.35,.19,z,.07,.38,.39,'#757d72',5);
  }
  function linkedSeats(x,z,num,tone) {
    const pitch=.66,span=num*pitch-.04;
    r.solid(x,z,span,.66);
    r.box(x,.33,z,span,.068,.07,'#68776f',5);
    for(const side of [-1,1])r.box(x+side*span*.35,.17,z,.075,.33,.44,'#737d73',5);
    for(let i=0;i<num;i++) {
      const px=x+(i-(num-1)/2)*pitch;
      r.box(px,.44,z,.56,.088,.53,tone);
      r.box(px,.70,z+.23,.55,.45,.077,tone);
      r.box(px-.31,.59,z+.02,.041,.066,.40,'#67766d',5);
    }
  }
  function locker(x,z,cols,rows,finish) {
    const width=Math.min(3.0,half*.76),h=1.91,w=width/cols,cell=h/rows,depth=.44;
    r.solid(x,z,width,depth);
    r.box(x,h/2+.09,z,width,h,depth,'#697970');
    r.box(x,.067,z,width-.09,.13,depth-.06,'#58655d');
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const a=x-width/2+(i+.5)*w,y=.09+(j+.5)*cell;
      r.box(a,y,z-depth/2-.016,w-.025,cell-.025,.038,finish,0);
      r.box(a+w*.28,y,z-.259,.051,.092,.018,'#59685d');
      r.box(a-w*.24,y+cell*.25,z-.263,.105,.04,.012,'#d4d6c5');
    }
  }
  function plant(x,z) {
    r.solid(x,z,.40,.40);r.cyl(x,.21,z,.22,.41,'#a8a292',10);
    for(let j=0;j<9;j++){
      const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),rim=.18+.07*(j%3),h=.64+.1*(j%4);
      const tip=[x+dx*rim,h,z+dz*rim],l=[x+dx*.14-dz*.085,.59,z+dz*.14+dx*.085];
      const rr=[x+dx*.14+dz*.085,.59,z+dz*.14-dx*.085];
      r.quad([x,.40,z],l,tip,rr,j%2?'#708961':'#526f56');
    }
  }
  function returnUnit(x,z,title) {
    r.solid(x,z,.91,.65);
    r.box(x,.48,z,.91,.96,.65,'#8f9d8c',5);
    r.box(x,1.00,z,.96,.11,.69,'#adb5a5',5);
    r.box(x,.79,z-.337,.65,.20,.020,'#414e44');
    r.label(title,x,.44,z-.352,.73,.15,'front','#f2edda','#687a69');
  }
  function tableGroup(x,z) {
    r.solid(x,z,1.50,1.81);
    r.box(x,.76,z,1.44,.07,.71,'#d6cbb3');
    for(const s of [-1,1]){
      r.box(x+s*.46,.38,z,.09,.75,.44,'#809084',5);
      r.box(x,.46,z+s*.67,1.28,.086,.34,'#96a88a');
      for(const v of [-1,1])r.box(x+v*.44,.23,z+s*.67,.078,.43,.24,'#718273',5);
    }
  }
  function windowCounter(x,z,w,title) {
    r.solid(x,z,w,.74);
    r.box(x,.50,z,w,1,.74,'#b0b4a3',5);
    r.box(x,1.035,z-.01,w+.08,.082,.83,'#c4cbba',5);
    for(const s of [-1,1])r.box(x+s*(w/2-.06),1.47,z+.20,.047,.84,.047,'#8e9a8d',5);
    r.box(x,1.90,z+.16,w,.075,.27,'#b8c3b3',5);
    r.box(x,1.79,z+.23,w-.13,.26,.033,'#afa77c');
    r.label(title,x,1.79,z+.196,w-.24,.21,'front','#fff3d7','#817453');
    for(let k=0;k<3;k++){
      const px=x+(k-1)*w*.267;
      r.box(px,1.083,z,w*.231,.035,.43,'#d0d2bf',5);
      r.box(px,1.105,z,w*.195,.012,.33,['#a37f4c','#799052','#b6986c'][k]);
    }
  }
  function checkInKiosk(x,z) {
    r.solid(x,z,.57,.55);
    r.box(x,.07,z,.60,.14,.50,'#8a958a',5);
    r.box(x,.70,z,.33,1.15,.32,'#99a79c');
    r.box(x,1.45,z,.53,.53,.21,'#7e9287');
    r.box(x,1.45,z-.115,.42,.40,.018,'#4d6d69',8);
    r.box(x,.97,z-.175,.215,.045,.018,'#51685c');
  }
  // Two inset lighting runs strengthen depth without lowering head clearance.
  for(const s of [-1,1])for(const z of [mid,rear-1.5]){
    r.box(s*half*.56,ceiling-.043,z,.19,.07,1.42,'#d4d7c6');
    r.box(s*half*.56,ceiling-.089,z,.13,.021,1.32,'#f3eacf');
  }
  if(/宿舍|公寓/.test(name)||kind==='residential'){
    desk(left,mid,Math.min(2.42,half*.64),'值班台','#a3896b','#c6c5b2');
    board('生活公告',-1,mid+2.1);
    locker(right,rear,5,4,'#9fae98');
    backLabel('公共寄存',right,2.34,1.63,.26,ink,'#e0dbc5');
    bench(right,mid,Math.min(2.26,half*.66),'#8a9c84');plant(left,rear);
    zone('宿舍值班区',left,mid-1.2,3,2);zone('公共寄存区',right,rear-1.1,2.8,2.0);
  }else if(/餐厅|食堂/.test(name)||kind==='dining'){
    const w=Math.min(3.25,half*.79);
    windowCounter(left,rear,w,'供餐窗口');
    for(const zz of [mid-.2,rear-.15])tableGroup(right,zz);
    returnUnit(left,mid,'餐具回收');board('就餐公约',-1,mid+1.0,'#7c6b52');
    zone('供餐区',left,rear-1.22,3.6,1.8);zone('公共就餐区',right,mid+1.30,3.2,3);
  }else if(/医院|卫生所/.test(name)){
    desk(left,mid,Math.min(2.8,half*.72),'预检分诊','#90ab9e','#ced3c0');
    linkedSeats(right,mid,3,'#8aaea4');linkedSeats(right,rear-.65,3,'#8aaea4');
    checkInKiosk(left,rear);board('就诊指引',-1,mid+2.4,'#4f8678');
    backLabel('候诊区',right,2.14,1.49,.30,'#edf3de','#577f70');
    zone('分诊接待区',left,mid-1.15,3.1,2);zone('公共候诊区',right,mid+1.36,3.1,2.2);
  }else if(/报告厅|礼堂|会堂/.test(name)){
    const rearWall=d-.2,base=d-2.4,tone='#976456';
    r.box(0,.017,d-1.20,r.w-.64,.034,2.20,'#aa8d69');
    r.box(0,2.12,rearWall,r.w*.58,1.55,.12,'#5b625b');
    r.box(0,2.12,rearWall-.078,r.w*.58-.12,1.43,.025,'#e3e3d3');
    for(const s of [-1,1]){
      const xx=s*half*.62;
      for(let j=0;j<3;j++)linkedSeats(xx,3.98+(base-4.4)*j/3,3,tone);
      for(let k=0;k<4;k++)r.box(s*(half-.07),1.67,mid+1.45+k*.59,.09,1.50,.35,'#b6a68b');
      r.box(s*half*.83,2.07,rearWall-.075,.30,.72,.245,ink);
    }
    r.solid(left,base+.79,.68,.53);r.box(left,.55,base+.79,.65,1.06,.52,'#997956');
    r.box(left,1.11,base+.79,.74,.075,.60,'#aa8968');
    zone('报告厅座席',0,mid+.25,3.2,3.5);zone('讲台区',0,base+.91,3.3,1.84);
  }else if(/器材室|体育场|看台|运动场|体育馆/.test(name)){
    locker(left,rear,4,2,'#9dae99');bench(right,mid,2.4,'#ac8f6a');
    desk(left,mid,2.32,'服务台','#95a28e','#c4c4ae');
    const x=right,z=rear;r.solid(x,z,1.74,.68);r.box(x,.19,z,1.72,.13,.66,'#778779',5);
    for(const sign of [-1,1])r.box(x+sign*.80,.69,z,.058,1.08,.57,'#7f9082',5);
    for(let j=0;j<5;j++)r.cyl(x-.60+j*.30,.62,z,.118,.73,['#948b69','#819681','#a18a6a'][j%3],10);
    board('运动须知',1,mid+2.1);backLabel('器材存放',right,2.16,1.61,.26,ink,'#d9ddc4');
    zone('器材服务区',left,mid-1.2,3,2);zone('运动休息区',right,mid-.90,3,2);
  }else if(/锅炉|泵房|动力|仓库|配电|污水/.test(name)){
    desk(left,mid,2.11,'来访登记','#979e8c','#b8bba8');board('来访须知',-1,mid+2);
    const xx=right,zz=d-.15;
    r.box(xx,1.20,zz,2.04,2.4,.15,'#6e796e',5);
    for(const s of [-1,1]){
      r.box(xx+s*.50,1.16,zz-.09,.94,2.23,.04,'#929c8e',5);
      for(let j=0;j<5;j++)r.box(xx+s*.50,1.77+j*.078,zz-.123,.61,.024,.024,'#626f65',5);
    }
    r.label('工作区',xx,1.41,zz-.13,1.20,.22,'front','#efead3','#6c7566');
    for(let j=0;j<7;j++)r.box(xx-.79+j*.27,.025,zz-.52,.13,.024,.13,j%2?'#a89a70':'#646b61');
    bench(right,mid,1.72,'#8e9682');
    zone('来访登记区',left,mid-1.1,2.8,1.9);zone('工作区门厅',right,rear-.45,3.0,1.7);
  }else if(/酒店|宾馆|招待所/.test(name)){
    desk(left,rear,Math.min(3.20,half*.78),'接待台','#977a60','#c9bca3');
    backLabel('接待服务',left,2.26,1.85,.33,'#6c5c48','#e0d4b8');
    bench(right,mid,2.33,'#9c9681');bench(right,rear-.31,2.15,'#9c9681');
    plant(left,mid);
    zone('大堂接待区',left,rear-1.05,3.4,2.1);zone('休息区',right,mid+1.08,3,2);
  }else if(name==='曾宪梓楼'||/服务|办公|行政|综合楼|中心/.test(name)&&!/学院|实验|教学/.test(name)){
    desk(left,mid,Math.min(2.95,half*.75),'咨询服务','#a8ab98','#d0cbb8');
    board('办事指南',-1,rear-1.16);checkInKiosk(right,mid+.1);linkedSeats(right,rear,3,'#8a9d92');
    if(name==='曾宪梓楼')backLabel('招标采购服务大厅',0,2.38,3.05,.37,'#48645d','#e1ded0');
    zone('公共咨询区',left,mid-1.12,3,2);zone('办事等候区',right,rear-1.05,3,2.1);
  }else{
    desk(left,mid,Math.min(2.54,half*.70),'咨询台','#a58e70','#c7c6b3');
    board('教学公告',-1,mid+2.17);
    const w=Math.min(2.64,half*.70),xx=right,zz=rear;
    r.solid(xx,zz,w,.67);
    r.box(xx,.38,zz,w,.75,.64,wood);
    r.box(xx,.78,zz,w+.05,.075,.69,oak);
    for(const s of [-1,1])r.box(xx+s*(w/2-.038),1.05,zz,.04,.56,.55,'#8d978c',5);
    r.box(xx,1.36,zz,w+.02,.048,.65,'#a6b9ab',8);
    for(let j=0;j<3;j++)r.box(xx-w*.27+j*w*.27,.87,zz,.29,.10,.38,['#879c91','#a18f73','#7e8f78'][j]);
    backLabel('教学展示',xx,2.16,1.78,.28,ink,'#dddcc8');bench(right,mid,2.18);
    zone('学院接待区',left,mid-1.15,3,2);zone('教学展示区',right,rear-1.12,3,2.1);
  }
}
