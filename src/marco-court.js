// Plan coordinates follow the campus map. Terrace profile, paving bands, stair
// openings and east library elevation follow the university's campus gallery.
const marcoX=552,marcoZ=707,marcoRX=42,marcoRZ=44;
const courtFloor=-2.25;
const courtWestApproach=a=>Math.cos(a)<-.813;
const courtStairs=a=>courtWestApproach(a)||Math.abs(Math.sin(a*4))<.23;
// Widen only the upper grass shelf next to the north stair. At its two ends
// the seat lines meet the existing terraces at their original radii.
function upperGrassEdge(angle){
 const fromNorth=Math.atan2(Math.cos(angle),-Math.sin(angle));
 const blend=Math.max(0,Math.min(1,(fromNorth-.075)/.037,(.38-fromNorth)/.06));
 return .945-.132*blend;
}
function terraceRadius(r,edge){
 return r>=.945?1-(1-r)*(1-edge)/.055:.78+(r-.78)*(edge-.78)/.165;
}
const terraceCat={x:marcoX+marcoRX*.927*Math.cos(.47),z:marcoZ+marcoRZ*.927*Math.sin(.47)};
// One small scene from the alumni photo gallery: a ginger-and-white cat
// leaning down from the terrace. Its location and pose are illustrative.
function buildTerraceCat(){
 const {x,z}=terraceCat,y=courtElevation(x,z);
 const f=academicModels.frame(x,z,-2.42),p=(u,h,v)=>f.pos(u,y+h,v);
 const ginger='#aa6443',white='#e3ddd0',ear='#bc8e7e',fur='#8d5137';
 // Cross sections along the spine follow the change of colour at the chest.
 function body(rows,coat){
  const ring=(r,i)=>{const a=i*Math.PI/7;return p(r[0],r[1]+Math.cos(a)*r[3],r[2]+Math.sin(a)*r[4])};
  for(let j=1;j<rows.length;j++)for(let i=0;i<14;i++)
   quad(ring(rows[j-1],i),ring(rows[j],i),ring(rows[j],i+1),ring(rows[j-1],i+1),coat(j,i));
 }
 body([[-.25,.29,0,.015,.015],[-.21,.30,0,.096,.084],[-.12,.30,0,.137,.112],[.015,.28,0,.123,.106],[.136,.24,0,.102,.078],[.22,.204,0,.059,.052],[.24,.20,0,.012,.014]],
   (j,i)=>i>=5&&i<=8||j>=5&&i>3&&i<10?white:ginger);
 body([[.14,.216,0,.015,.012],[.18,.212,0,.079,.076],[.239,.193,0,.085,.083],[.295,.171,0,.048,.057],[.326,.166,0,.018,.023]],
   (j,i)=>j>3||i>4&&i<10?white:ginger);
 for(const s of [-1,1]){
  const a=p(.163,.252,s*.037),b=p(.231,.246,s*.064),c=p(.165,.320,s*.076);
  tri(a,b,c,ginger);tri(p(.211,.256,s*.056),b,c,ear);
  const eye=p(.277,.215,s*.062);
  tri(eye,p(.269,.211,s*.069),p(.278,.204,s*.064),'#423f32');
 }
 function limb(points,colors){
  for(let j=1;j<points.length;j++)for(let k=0;k<8;k++){
   const at=(r,i)=>p(r[0]+Math.cos(i*Math.PI/4)*r[3],r[1],r[2]+Math.sin(i*Math.PI/4)*r[3]);
   quad(at(points[j-1],k),at(points[j-1],k+1),at(points[j],k+1),at(points[j],k),colors[j-1]);
  }
 }
 for(const s of [-1,1]){
  const lead=s===1?.070:0;
  limb([[-.15,.28,s*.066,.051],[-.13,.16,s*.073,.038],[-.187,.084,s*.075,.025],[-.177,.023,s*.076,.025],[-.149,.012,s*.076,.030]],[ginger,ginger,white,white]);
  limb([[.088,.236,s*.061,.044],[.114,.149,s*.059,.031],[.145+lead,.066,s*.06,.022],[.177+lead,.016,s*.06,.026]],[white,white,white]);
 }
 const tail=[[-.18,.34,0,.045],[-.28,.375,.01,.036],[-.34,.425,.035,.030],[-.37,.49,.07,.025],[-.365,.55,.09,.021],[-.335,.571,.10,.011]];
 limb(tail,[ginger,fur,ginger,fur,white]);
}
function courtElevation(x,z){
 const u=(x-marcoX)/marcoRX,v=(z-marcoZ)/marcoRZ;
 let r=Math.hypot(u,v);
 if(r>=1)return -.08;
 if(r<.78){
  if(r<.301){const square=Math.max(Math.abs(u+v),Math.abs(u-v));return square<.251?courtFloor-.085:courtFloor-.24}
  return courtFloor;
 }
 const a=Math.atan2(v,u),sector=Math.floor(a*192/(Math.PI*2));
 if(u>0&&v<0){
  const step=Math.PI*2/192,t=a/step-sector;
  const edge=upperGrassEdge(sector*step)*(1-t)+upperGrassEdge((sector+1)*step)*t;
  r=r>=edge?1-(1-r)*.055/(1-edge):.78+(r-.78)*.165/(edge-.78);
 }
 const count=courtStairs((sector+.5)*Math.PI*2/192)?14:4;
 const level=Math.min(count,1+Math.floor((1-r)*count/.22)),inner=1-.22*level/count;
 return -.08-level*(2.17/count)+(count===4&&r<inner+.016?.055:0);
}
function buildMarcoCourt(){
 withMaterial(0,buildConfuciusMonument);
 const n=192,tau=Math.PI*2;
 const p=(r,a,y)=>{
  if(r>.78&&r<1)r=terraceRadius(r,upperGrassEdge(a));
  return [marcoX+marcoRX*r*Math.cos(a),y,marcoZ+marcoRZ*r*Math.sin(a)];
 };
 function ring(r0,r1,y,color){for(let i=0;i<n;i++){const a=tau*i/n,b=tau*(i+1)/n;quad(p(r0,a,y),p(r0,b,y),p(r1,b,y),p(r1,a,y),color)}}
 function tread(r0,r1,a,b,y,color){quad(p(r0,a,y),p(r0,b,y),p(r1,b,y),p(r1,a,y),color)}
 for(let i=0;i<n;i++){
  const a=tau*i/n,b=tau*(i+1)/n,stair=courtStairs((a+b)/2),levels=stair?14:4;
  for(let j=0;j<levels;j++){
   const outer=1-.22*j/levels,inner=outer-.22/levels,hi=-.08-2.17*j/levels,lo=hi-2.17/levels;
   quad(p(outer,a,hi),p(outer,b,hi),p(outer,b,lo),p(outer,a,lo),'#858b89');
   withMaterial(stair?4:7,()=>tread(inner,outer,a,b,lo,stair?(courtWestApproach((a+b)/2)?'#c4b7a3':'#b7b9b6'):'#71814b'));
   if(stair){tread(inner,inner+.0018,a,b,lo+.015,'#d7d8d4');continue}
   const end=inner+.016;
   tread(inner,end,a,b,lo+.051,'#707977');
   // Long pale stone seats have visible butt joints above a narrow dark riser.
   tread(inner,end,a+.00065,b-.00065,lo+.055,['#bdc0b7','#c4c5bb','#babeb8'][(i+j)%3]);
   quad(p(inner,a,lo-.035),p(inner,b,lo-.035),p(inner,b,lo+.055),p(inner,a,lo+.055),'#848c88');
   for(let k=0;k<6;k++){
    const offset=((i*19+j*7+k*11)%23+.5)/23,at=a+(b-a)*offset;
    const radius=end+.004+((k*7+i+j)%13)/13*(outer-end-.008);
    const root=p(radius,at,lo+.005),h=.064+.056*offset;
    const tone=['#848052','#9b9467','#757c4e'][(k+i+j)%3];
    tri([root[0]-.028,root[1],root[2]],[root[0]+.031,root[1],root[2]],[root[0]+.033,root[1]+h,root[2]+.045],tone);
    tri([root[0],root[1],root[2]-.026],[root[0],root[1],root[2]+.029],[root[0]-.042,root[1]+h*.82,root[2]],tone);
   }
  }
 }
 withMaterial(0,buildTerraceCat);
 ring(.301,.78,courtFloor,'#c5c7c3');
 for(let i=0;i<n;i++){
  const a=i*tau/n,b=(i+1)*tau/n;
  if(courtWestApproach((a+b)/2))tread(.61,.78,a,b,courtFloor+.006,'#cbbb9f');
 }
 for(const r of [.305,.476,.610,.774]){
  ring(r-.006,r+.006,courtFloor+.012,'#697078');
  ring(r+.001,r+.0022,courtFloor+.018,'#a6aaa8');
 }
 for(let j=0;j<32;j++){
  const a=j*tau/32;for(const [l,r] of [[.311,.469],[.483,.603],[.617,.767]]){
   const t0=.17/(l*marcoRX),t1=.17/(r*marcoRX);
   quad(p(l,a-t0,courtFloor+.012),p(l,a+t0,courtFloor+.012),p(r,a+t1,courtFloor+.012),p(r,a-t1,courtFloor+.012),'#74797c');
  }
 }
 for(let i=0;i<n;i++){const a=i*tau/n,b=(i+1)*tau/n;
  quad(p(.301,a,courtFloor),p(.301,b,courtFloor),p(.301,b,courtFloor-.24),p(.301,a,courtFloor-.24),'#656b71');
  tri([marcoX,courtFloor-.24,marcoZ],p(.301,b,courtFloor-.24),p(.301,a,courtFloor-.24),'#ccbfad');
 }
 const dia=[[marcoX+.251*marcoRX,marcoZ],[marcoX,marcoZ+.251*marcoRZ],[marcoX-.251*marcoRX,marcoZ],[marcoX,marcoZ-.251*marcoRZ]];
 extrude(dia,courtFloor-.085,'#99938c','#d8c9b7',courtFloor-.24);
 for(let dx=-6;dx<=6;dx+=2)for(let dz=-6;dz<=6;dz+=2)if(Math.abs(dx)+Math.abs(dz)<9)cyl(marcoX+dx,courtFloor-.080,marcoZ+dz,.069,.014,'#817f78',6);
}
function buildLibraryEast(){
 const {x,z,w,d}=libraryPlan,h=44.6/1.14;
 const part=(u,y,v,ww,hh,dd,c,id=4)=>withMaterial(id,()=>box(x+u*w,y*h,z+v*d,ww*w,hh*h,dd*d,c));
 const stone='#ded9ce',edge='#e4dfd5',dark='#344c50',metal='#a4aca5';
 function eastWindow(u,v,y,width,height){
  part(u,y,v,.0018,height+.003,width+.003,'#888b86');
  part(u+.002,y,v,.0018,height,width,dark,3);
  part(u+.0035,y,v,.0015,height,.0009,metal,5);
  part(u+.0036,y+height*.15,v,.0015,.0018,width,metal,5);
 }
 for(const s of [-1,1]){
  // Projecting stair towers and shorter outer window bays enclose the recessed atrium.
  part(.333,.481,s*.135,.147,.962,.058,stone);
  part(.337,.964,s*.135,.152,.007,.060,edge);
  part(.301,.445,s*.205,.169,.89,.085,stone);
  part(.306,.893,s*.205,.174,.009,.088,edge);
  for(let j=0;j<8;j++){
   const y=.054+j*.107;
   eastWindow(.408,s*.113,y,.0084,.052);
   for(const v of [.177,.206,.231])eastWindow(.388,s*v,y,.015,j<4?.054:.066);
  }
  for(let j=0;j<5;j++){
   const v=s*(.176+.027*(j%3)),y=.19+.107*j;
   part(.397,y,v,.018,.014,.008,'#b1b8b1',5);
  }
  obstacle(rectPoints(x+.333*w,z+s*.135*d,.147*w,.058*d));
  obstacle(rectPoints(x+.301*w,z+s*.205*d,.169*w,.085*d));
 }
 // A wide blue recessed window, open upper gallery and solid middle transom.
 part(.293,.646,0,.0118,.377,.207,'#385e74',8);
 for(let j=-8;j<=8;j++)part(.302,.647,j*.0126,.004,.377,.0012,metal,5);
 for(const y of [.477,.546,.611,.673,.742,.814])part(.302,y,0,.005,.003,.206,'#859897',5);
 part(.306,.474,0,.039,.041,.219,edge);
 part(.305,.852,0,.060,.013,.218,edge);
 for(const v of [-.101,-.034,.034,.101])part(.31,.888,v,.007,.069,.0032,edge);
 part(.31,.925,0,.067,.012,.219,edge);part(.306,.398,0,.016,.084,.209,'#4d6266',3);
 part(.324,.342,0,.045,.036,.218,stone);
 part(.293,.164,0,.009,.262,.208,'#74858a',3);
 for(const v of [-.087,-.06,-.031,0,.031,.06,.087])part(.300,.150,v,.004,.15,.010,edge);
 part(.305,.206,0,.024,.072,.212,stone);
 for(let j=-5;j<=5;j++)eastWindow(.318,j*.017,.211,.0044,.026);
 for(const v of [-.09,-.04,0,.04,.09])part(.331,.227,v,.005,.193,.004,edge);
 for(const s of [-1,1]){
  const v=s*.416;
  part(.472,.375,v,.010,.066,.126,'#596970',3);
  for(let j=-3;j<=3;j++)part(.479,.375,v+j*.018,.008,.067,.003,edge);
  part(.478,.400,v,.027,.010,.162,edge);
  part(.474,.104,v,.01,.143,.044,'#424e4d',3);
  part(.492,.178,v,.043,.011,.057,edge);
 }
 // The detached display and terraced planting appear on the library side of the court.
 const sx=495.4;
 withMaterial(5,()=>{box(sx,3.12,marcoZ,.39,3.35,7.35,'#a3a9a5');box(sx+.213,3.13,marcoZ,.048,3.02,7.02,'#293336');
 for(const sign of [-1,1])box(sx,.80,marcoZ+sign*2.65,.26,1.6,.27,'#78827f')});
 obstacle(rectPoints(sx,marcoZ,.48,7.35));
 for(const sign of [-1,1])for(let j=0;j<3;j++){
  const cx=494.1+j*3.9,cz=marcoZ+sign*(14+j*.7);
  fill(rectPoints(cx,cz,3.45,12.7),'#6e824e');
  box(cx,.25,cz,3.25,.5,12.1,j%2?'#658043':'#755250');
  obstacle(rectPoints(cx,cz,3.25,12.1));
 }
 for(const s of [-1,1]){
  for(const [xx,v] of [[487,30],[501,38],[503,27],[497,s<0?52:48]])detailedTree(xx,marcoZ+s*v,5.0+rand()*1.8,'ginkgo');
  part(.324,.165,s*.309,.061,.330,.066,stone);
  for(const side of [.289,.309,.329])for(let row=0;row<3;row++)eastWindow(.356,s*side,.062+.099*row,.014,.060);
 }
}
