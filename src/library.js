// HENU Jinming library. Local x increases eastwards, looking in from Mingde Square.
// The front elevation and roof use the university's aerial photo, the construction
// office elevation, and an August 2025 chemistry forum photo of the entrance.
function buildLibrary(x,z,w,d,h) {
  const stone='#c8beb0', lightStone='#d8cdbd', trim='#ddd7ca', tar='#7e8079';
  const frame='#505958', glass='#8a9da0', shadow='#384747', metal='#a6a8a1';
  const mat=(id,draw)=>typeof withMaterial==='function'?withMaterial(id,draw):draw();
  const p=(u,y,v)=>[x+u*w,y*h,z+v*d];
  function block(u,y,v,dx,dy,dz,color,id=0){
    mat(id,()=>box(x+u*w,y*h,z+v*d,dx*w,dy*h,dz*d,color));
  }
  function panel(a,b,c,e,color,id=0){
    mat(id,()=>{tri(a,b,c,color);tri(a,c,e,color)});
  }
  function column(u,v,y0,y1,r,color,id=0){
    mat(id,()=>cyl(x+u*w,h*(y0+y1)/2,z+v*d,r,(y1-y0)*h,color,16));
  }
  function flatRoof(u,v,dx,dz,top){
    block(u,top-.006,v,dx,.012,dz,tar);
    const rail=.004;
    for(const s of [-1,1]){
      block(u+s*(dx-rail)/2,top+.006,v,rail,.015,dz,trim,4);
      block(u,top+.006,v+s*(dz-rail)/2,dx,.015,rail,trim,4);
    }
  }
  // Glazing follows the actual sloped plan of each west return. Distance
  // offsets are perpendicular to the surface, including the north/south walls.
  function facade(a,b,facing){
    const ax=x+a[0]*w, az=z+a[1]*d, dx=(b[0]-a[0])*w, dz=(b[1]-a[1])*d;
    const len=Math.hypot(dx,dz), nx=-dz*facing/len, nz=dx*facing/len;
    const at=(t,y,off)=>[ax+dx*t+nx*off,y*h,az+dz*t+nz*off];
    return (l,r,bottom,top,color,id=0,off=0)=>{
      const v0=at(l,bottom,off),v1=at(r,bottom,off),v2=at(r,top,off),v3=at(l,top,off);
      if(facing>0)panel(v0,v1,v2,v3,color,id);
      else panel(v1,v0,v3,v2,color,id);
    };
  }
  function curtain(face,bays,lower,upper,levels,vents){
    face(0,1,lower,upper,frame,5);
    const dy=(upper-lower)/levels;
    const colors=['#91a2a3','#919fa0','#87999a','#8a9fa0','#899d9d'];
    for(let bay=0;bay<bays;bay++){
      const l=bay/bays,r=(bay+1)/bays;
      for(let k=0;k<levels;k++){
        const y0=lower+k*dy;
        face(l+.018/bays,r-.018/bays,y0+.014*dy,y0+.983*dy,colors[(bay+Math.floor(k/2))%5],11,.025);
        face(l,l+.026/bays,y0,y0+dy,'#737d80',5,.061);
        face(l,r,y0+.974*dy,y0+.998*dy,'#6e7779',5,.058);
        // A transom and small pivoting sash sit within each floor-high bay.
        face(l,r,y0+.42*dy,y0+.437*dy,'#647675',5,.040);
        if(vents && k>0 && bay%3===1){
          face(l+.05/bays,r-.04/bays,y0+.438*dy,y0+.638*dy,'#445759',3,.060);
          face(l+.05/bays,r-.04/bays,y0+.627*dy,y0+.645*dy,'#a0a7a3',5,.072);
        }
      }
    }
  }

  // Lower side halls have largely solid stone fronts, a narrow high window
  // band, vertical slit windows at the outer corners and a recessed glazed base.
  for(const s of [-1,1]){
    block(.02,.204,s*.420,.898,.408,.157,stone,4);
    flatRoof(.02,s*.420,.898,.157,.409);
    const west=facade([-.431,s*.342],[-.431,s*.498],s);
    west(.08,.91,.038,.135,shadow,3,.045);
    for(let j=1;j<5;j++)west(.08+j*.166,.097+j*.166,.035,.138,lightStone,4,.12);
    west(.075,.72,.335,.363,frame,5,.055);
    for(let j=0;j<12;j++)west(.084+j*.052,.130+j*.052,.341,.357,glass,3,.073);
    for(const y0 of [.155,.283])west(.817,.868,y0,y0+.07,shadow,3,.073);
    const end=facade([-.426,s*.500],[.462,s*.500],s);
    for(let j=0;j<9;j++){
      const t=.025+j*.108;
      end(t,t+.067,.058,.169,shadow,3,.035);
      end(t+.003,t+.064,.063,.163,glass,3,.076);
      end(t+.031,t+.034,.061,.166,trim,5,.090);
      end(t,t+.067,.272,.326,glass,3,.036);
    }
    // Lower glazed connectors, with a tall dark stairwell at the west end.
    for(const u of [-.273,.288]){
      block(u,.158,s*.315,.127,.316,.078,stone,4);
      flatRoof(u,s*.315,.128,.078,.317);
      const wall=facade([u-.064,s*.283],[u-.064,s*.347],s);
      wall(.21,.79,.052,.292,shadow,3,.04);
      for(let k=0;k<12;k++)wall(.215,.786,.062+k*.018,.064+k*.018,metal,5,.08);
    }
    // Parapet and an offset rooftop plant room/duct visible in the aerial photo.
    block(.291,.439,s*.438,.122,.063,.069,'#bcb6ab',4);
    flatRoof(.291,s*.438,.124,.072,.471);
    for(let j=0;j<2;j++){
      block(.26,.45,s*(.386+j*.007),.124,.013,.005,'#62665f',5);
      block(.198,.43,s*(.386+j*.007),.006,.052,.005,'#74766f',5);
    }
  }

  // The centre is set back from the projecting blade walls. Its two splayed
  // reading-room faces form a forecourt below the near-horizontal roof edge.
  const front=-.470, center=-.198, inner=.112, cheek=.222, outer=.276;
  block(.044,.440,0,.48,.880,.553,stone,4);
  block(.071,.462,0,.42,.924,.224,stone,4);
  const centerFace=facade([center,-inner],[center,inner],1);
  curtain(centerFace,18,.042,.864,7,true);
  for(const v of [-.108,-.072,-.036,.036,.072,.108]){
    block(center-.004,.478,v,.013,.876,.0043,'#c4b9a9',4);
  }
  for(const s of [-1,1]){
    block(-.068,.460,s*(outer+cheek)/2,.806,.920,outer-cheek,stone,4);
    const wall=facade([center,s*inner],[front,s*cheek],s);
    curtain(wall,10,.234,.840,5,true);
    curtain(wall,8,.042,.229,1,false);
    for(let j=0;j<=4;j++)wall(Math.max(0,j*.25-.009),Math.min(1,j*.25+.009),.044,.230,lightStone,4,.15);
    wall(0,1,.226,.249,'#d9cdb8',4,.26);
    wall(0,1,.823,.849,'#cebfab',4,.20);
    // Recessed strip of shadow and individual piers under the deep soffit.
    wall(0,1,.848,.916,shadow,3);
    for(let j=0;j<4;j++)wall(j*.25+.039,j*.25+.096,.846,.918,stone,4,.18);
    // Slab edges continue along the oblique glass only, not through the stone blades.
    for(let k=1;k<5;k++)wall(0,1,.245+k*.114,.252+k*.114,'#b8b5a9',5,.09);
    for(const v of [s*.16,s*.203])block(-.045,.925,v,.26,.022,.007,metal,5);
    const side=facade([-.462,s*outer],[.330,s*outer],s);
    for(let level=0;level<6;level++){
      for(let j=0;j<5;j++){
        const t=.19+j*.152;
        side(t,t+.102,.15+level*.114,.209+level*.114,frame,5,.03);
        side(t+.004,t+.098,.155+level*.114,.204+level*.114,glass,3,.058);
        side(t+.050,t+.053,.153+level*.114,.206+level*.114,metal,5,.085);
      }
    }
  }
  // Thin flying roof and its darker panelled soffit frame the whole elevation.
  block(-.071,.920,0,.822,.013,.553,'#7c807a',5);
  block(-.073,.932,0,.827,.012,.554,trim,5);
  flatRoof(-.073,0,.827,.554,.936);
  for(let k=0;k<17;k++){
    block(-.328,.912,k*.031-.248,.281,.002,.0011,'#8d9188',5);
  }
  // Skylight with a shallow raised ridge and narrow ribbed glazing, seen
  // between the two rooftop housings in the university's high-angle photograph.
  const skyW=.230, skyD=.220, skyU=.002, ridge=.975, eave=.953;
  for(const s of [-1,1]){
    const edgeU=skyU+s*skyW/2;
    for(let j=0;j<20;j++){
      const v0=-skyD/2+j*skyD/20, v1=v0+skyD/20;
      const a=p(edgeU,eave,v0),b=p(skyU,ridge,v0),c=p(skyU,ridge,v1),e=p(edgeU,eave,v1);
      if(s>0)panel(a,b,c,e,'#b5c4c5',3);else panel(b,a,e,c,'#b5c4c5',3);
      const v2=v0+.0015;
      panel(p(edgeU,eave+.002,v0),p(skyU,ridge+.002,v0),p(skyU,ridge+.002,v2),p(edgeU,eave+.002,v2),trim,5);
    }
    block(.028,.963,s*.158,.147,.055,.054,'#c3b9ab',4);
    block(.028,.993,s*.158,.150,.008,.057,trim,5);
    block(.030,.998,s*.158,.134,.004,.047,'#858781');
  }

  // Rounded horizontal nose of the metal portico, plus seams in the metal
  // sheet and the four cylindrical columns with dark footings and cap bands.
  const canopyU=-.302, cy=.262, ry=.047, rx=.035, half=.100;
  block(-.244,cy,0,.117,.091,.199,metal,5);
  const shell=(a,v,push=0)=>p(canopyU-(rx+push)*Math.sin(a),cy+(ry+push)*Math.cos(a),v);
  for(let k=0;k<16;k++){
    const a=k*Math.PI/16,b=(k+1)*Math.PI/16;
    panel(shell(a,half),shell(a,-half),shell(b,-half),shell(b,half),'#9c9f9c',5);
    for(const s of [-1,1]){
      mat(5,()=>tri(p(canopyU,cy,s*half),shell(a,s*half),shell(b,s*half),'#8e928d'));
    }
    for(let j=1;j<16;j++){
      const v=-half+j*(2*half)/16;
      panel(shell(a,v+.0003,.00055),shell(a,v-.0003,.00055),shell(b,v-.0003,.00055),shell(b,v+.0003,.00055),'#757c79',5);
    }
  }
  for(const v of [-.078,-.036,.036,.078]){
    const r=Math.min(.0082*d,.023*h);
    column(-.282,v,.043,.065,r*1.05,'#555a55',4);
    column(-.282,v,.065,.214,r,lightStone,4);
    column(-.282,v,.191,.204,r*1.12,'#858780',5);
    column(-.282,v,.214,.226,r*.95,'#a8aaa0',5);
  }
  // Door leaves, transoms, stainless handles and individual thresholds under the canopy.
  for(const [v,span,leaves] of [[-.065,.029,2],[0,.056,4],[.065,.029,2]]){
    block(center-.004,.086,v,.004,.082,span+.006,trim,5);
    block(center-.008,.086,v,.003,.074,span,shadow,3);
    block(center-.011,.108,v,.0018,.002,span,'#a3a7a0',5);
    for(let j=0;j<=leaves;j++){
      const vz=v-span/2+j*span/leaves;
      block(center-.012,.077,vz,.003,.060,.0009,metal,5);
        if(j<leaves)block(center-.014,.074,vz+span/(2*leaves),.0018,.0042,span/leaves-.0013,'#dfbd47');
      if(j>0&&j<leaves)for(const s of [-1,1])block(center-.014,.073,vz+s*.0017,.0018,.016,.0006,trim,5);
    }
  }
  if(typeof wordWall==='function'){
    for(const [char,v] of [['圖',-.064],['書',0],['館',.064]]){
      wordWall(char,x+(center-.020)*w,.354*h,z+v*d,.090*h*256/52,.090*h,'#be984e');
    }
  }
  buildLibraryApproach(x,z,w,d);
  // The Marco Square elevation and both stair towers are built in buildLibraryEast.
  for(let i=0;i<6;i++){
    const y=.005*(i+1);
    block(.385-i*.016,y/2,0,.016,y,.213,lightStone,4);
  }
}
