// Academic references: HENU Department of Geography's October 2024 prospectus, pp.7 and 9,
// HENU's 2021 athletics meet photographs, and the labelled frontal photograph of the teaching group.
// All heights, roof spans, mullion counts and seat subdivisions below are approximations.
const standAisles=(()=>{
  const centers=[550.5,568.5,624.5,642.5],width=1.88,front=844.24,depth=1.28,rows=14;
  const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const obstacles=[rect(823,532,front-depth*rows,661),rect(844.25,580.75,845.9,612.25)];
  let edge=532;
  for(const z of centers){obstacles.push(rect(front-depth*rows,edge,844.26,z-width/2));edge=z+width/2}
  obstacles.push(rect(front-depth*rows,edge,844.26,661));
  const steps=[];
  for(let i=0;i<6;i++)steps.push({east:front+(6-i)*.32,west:front+(5-i)*.32,y:1.11*(i+1)/7});
  for(let row=0;row<rows;row++){
    const east=front-row*depth,y=1.11+row*.51;
    for(let i=0;i<3;i++)steps.push({east:east-i*depth/3,west:east-(i+1)*depth/3,y:y+(row===rows-1?0:i*.17)});
  }
  function level(x,z){
    if(x<steps.at(-1).west||x>steps[0].east||!centers.some(c=>Math.abs(z-c)<=width/2))return null;
    return steps.find(s=>x>=s.west-.00001)?.y??null;
  }
  function draw(){
    for(const z of centers)for(const {east,west,y} of steps){
      const len=east-west;
      const bottom=east>front?-.08:y-.35;
      box((east+west)/2,(y+bottom)/2,z,len,y-bottom,width,'#bcbdb4');
      box(east-.035,y+.003,z,.07,.012,width,'#d7d3bd');
    }
  }
  return {obstacles,level,draw,centers};
})();
const academicObstacles=standAisles.obstacles;
const wenlanRoad=CAMPUS.roads.find(r=>r.osm==='w712688980');
const lakeTowerDecks=[];
function lakeDeckAt(x,z){return lakeTowerDecks.find(p=>inside(x,z,p))}

const academicModels = (() => {
  const ivory='#e4e1d6', sill='#c5c9c3', concrete='#c4c6be', brick='#a75f47';
  const dark='#58666a', metal='#bac6c7', windowBlue='#819da6';
  const mat=(id,draw)=>withMaterial(id,draw);

  // A right-handed horizontal frame for the rotated building wings. Local v is across the wing.
  function frame(x,z,angle) {
    const c=Math.cos(angle),s=Math.sin(angle);
    const pos=(u,y,v)=>[x+u*c-v*s,y,z+u*s+v*c];
    function face(u1,u2,y1,y2,v,col,sign=1) {
      const a=pos(u1,y1,v),b=pos(u2,y1,v),c=pos(u2,y2,v),d=pos(u1,y2,v);
      if(sign>0)quad(a,b,c,d,col);else quad(d,c,b,a,col);
    }
    function block(u,y,v,w,h,d,col) {
      const u1=u-w/2,u2=u+w/2,y1=y-h/2,y2=y+h/2,v1=v-d/2,v2=v+d/2;
      face(u1,u2,y1,y2,v1,col,-1);face(u1,u2,y1,y2,v2,col,1);
      quad(pos(u1,y1,v1),pos(u1,y1,v2),pos(u1,y2,v2),pos(u1,y2,v1),col);
      quad(pos(u2,y2,v1),pos(u2,y2,v2),pos(u2,y1,v2),pos(u2,y1,v1),col);
      quad(pos(u1,y2,v1),pos(u1,y2,v2),pos(u2,y2,v2),pos(u2,y2,v1),col);
      quad(pos(u2,y1,v1),pos(u2,y1,v2),pos(u1,y1,v2),pos(u1,y1,v1),col);
    }
    return {pos,face,block};
  }
  function rectFrame(p,angle) {
    const c=Math.cos(angle),s=Math.sin(angle);
    const us=p.map(([x,z])=>x*c+z*s),vs=p.map(([x,z])=>-x*s+z*c);
    const lo=Math.min(...us),hi=Math.max(...us),a=Math.min(...vs),b=Math.max(...vs);
    const u=(lo+hi)/2,v=(a+b)/2;
    return {...frame(u*c-v*s,u*s+v*c,angle),w:hi-lo,d:b-a};
  }
  function pane(f,u,v,level,w,h,sign) {
    const d=v+sign*.024;
    const color=['#819eaa','#728f99','#8199a2','#a4b6b8'][Math.abs(Math.floor(u*2+level*3))%4];
    mat(3,()=>f.face(u-w/2,u+w/2,level,level+h,d,color,sign));
    mat(5,()=>{
      const offset=d+.025*sign;
      f.face(u-.055,u+.055,level,level+h,offset,metal,sign);
      f.face(u-w/2,u+w/2,level+h*.72,level+h*.72+.07,offset,metal,sign);
    });
  }
  function wallWindows(f,u0,u1,v,levels,h,sign,bay=3.6,ratio=.72,passages=[]) {
    const n=Math.max(2,Math.round((u1-u0)/bay)),pitch=(u1-u0)/n;
    for(let row=0;row<levels;row++)for(let col=0;col<n;col++){
      const u=u0+pitch*(col+.5);
      if(row===0&&passages.some(c=>Math.abs(c-u)<2.3+pitch*ratio/2))continue;
      pane(f,u,v,h*(row+.25),pitch*ratio,h*.58,sign);
    }
  }
  function dome(x,z,bottom,r,rise) {
    const p=(lat,lon)=>[x+r*Math.cos(lat)*Math.cos(lon),bottom+rise*Math.sin(lat),z+r*Math.cos(lat)*Math.sin(lon)];
    mat(5,()=>{
      for(let j=0;j<7;j++)for(let i=0;i<24;i++) {
        const t=i*2*Math.PI/24,b=(i+1)*2*Math.PI/24,a=j*Math.PI/14,k=(j+1)*Math.PI/14;
        // The last ring is triangular at the pole.
        const tone=['#c3cdd2','#d7dcdf','#cdd5d8','#bfc9cd'][i%4];
        if(j===6)tri(p(a,b),p(a,t),[x,bottom+rise,z],tone);
        else quad(p(a,b),p(a,t),p(k,t),p(k,b),tone);
      }
      cyl(x,bottom,z,r+.12,.36,'#9faeb4',24);
    });
  }
  // At the four lakeward wings Wenlan Road passes beneath the galleries.
  // Project both road shoulders into the local frame, allowing for its skew.
  function sciencePlan(f){
    const road=wenlanRoad,[a,b]=road.p;
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    const distance=p=>((p[0]-a[0])*dz-(p[2]-a[1])*dx)/len;
    const slope=distance(f.pos(1,0,0))-distance(f.pos(0,0,0));
    const at=v=>-distance(f.pos(0,0,v))/slope;
    const half=(road.w/2+.85)/Math.abs(slope),v=f.d/2;
    const low=Math.min(at(-v),at(v))-half,high=Math.max(at(-v),at(v))+half;
    const left=-f.w/2,edge=left+Math.min(12,f.w*.21);
    if(high<left||low>f.w/2)return {left,edge,arcade:false};
    return {left:Math.min(left,low-2.25),edge:Math.max(edge,high+4.1),arcade:true};
  }
  function science(b) {
    const geo=b.name==='地理与环境学院';
    const f=rectFrame(b.p,.194),w=f.w,d=f.d,h=geo?17:16, floors=5;
    const {left,edge,arcade}=sciencePlan(f),right=w/2;
    // The lakeward ends stand on exposed columns. A glass circulation core catches the light
    // behind open landings. The long ochre-red classroom slab sits inland.
    const end=geo?right-6:right-.8;
    const length=end-edge,u=(end+edge)/2;
    const geoDoor=edge+Math.min(10,w*.18),opening=4.94,reveal=.94;
    mat(6,()=>{
      if(!geo){f.block(u,h/2,0,length,h,d*.84,brick);return}
      f.block(u,(h+3.12)/2,0,length,h-3.12,d*.84,brick);
      const l=geoDoor-opening/2,r=geoDoor+opening/2;
      f.block((l+edge)/2,1.56,0,l-edge,3.12,d*.84,brick);
      f.block((end+r)/2,1.56,0,end-r,3.12,d*.84,brick);
      f.block(geoDoor,1.56,-reveal/2,opening,3.12,d*.84-reveal,brick);
    });
    for(const sign of [-1,1]){
      const v=d*.42*sign;
      wallWindows(f,edge+.5,end-.5,v,5,h/floors,sign,3.6,.68,geo&&sign===1?[geoDoor]:[]);
      mat(4,()=>{
        for(let j=1;j<=floors;j++) {
          f.block(u,j*h/floors-.25,v+sign*.08,length+.14,.26,.24,sill);
        }
      });
    }
    const shaft=edge-1.6;
    mat(3,()=>f.block(shaft,(h+2)*.5,0,3.4,h+2,d*.70,'#78919a'));
    mat(6,()=>f.block(edge+1.15,(h+2.35)*.5,0,1.15,h+2.35,d*.92,'#965642'));
    mat(4,()=>{
      for(const side of [-1,1]){
        f.block(left+1.5,(h+1.1)/2,side*d*.32,1.0,h+1.1,.65,ivory);
        f.block(shaft,(h+1.1)/2,side*d*.375,.39,h+1.1,.48,ivory);
      }
      for(let j=arcade?1:0;j<=floors;j++){
        const y=.35+j*h/floors;
        f.block((left+edge)/2,y,0,edge-left+.05,.33,d*.76,sill);
        if(j<floors)for(const side of [-1,1]){
          const v=side*d*.365;
          f.block((left+edge)/2,y+.46,v,edge-left,.50,.16,ivory);
          f.block((left+edge)/2,y+.99,v,edge-left,.074,.08,dark);
          const bays=Math.ceil((edge-left)/1.5);
          for(let k=0;k<=bays;k++)f.block(left+(edge-left)*k/bays,y+.82,v,.047,.35,.054,dark);
        }
      }
      // Floating white canopy and thin supports, prominent on the campus photograph.
      const roofStart=geo?edge+8.35:edge-.55,roofEnd=geo?end+.4:right+.55;
      const roofLength=roofEnd-roofStart,center=(roofStart+roofEnd)/2;
      f.block(center,h+2.8,0,roofLength,.38,d+1.0,ivory);
      for(let k=0;k<6;k++)for(const side of [-1,1])
        f.block(roofStart+.5+(roofLength-1)*k/5,h+1.28,side*d*.35,.25,2.56,.25,metal);
    });
    if(arcade)lakeTower(f,left,edge,h);
    else if(!geo)mat(4,()=>f.block((left+edge)/2,h+2.8,0,edge-left,.38,d+1,ivory));
    if(geo) {
      const pos=f.pos(right-3.9,0,0),r=Math.min(5.4,d*.42);
      mat(4,()=>{cyl(pos[0],h-.2,pos[2],r,.6,ivory,24);for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(pos[0]+(r-.7)*Math.cos(a),h*.5,pos[2]+(r-.7)*Math.sin(a),.42,h,ivory,8)}});
      dome(pos[0],pos[2],h+.2,r,r*.86);
      // In the university courtyard view the smaller silver dome sits directly
      // over a stack of bowed white balconies beside the vertical brick blade.
      const bay=edge+5.25,v=d*.42,small=f.pos(bay,0,v-.42);
      const glazingLeft=edge+1.55,glazingRight=edge+9.05;
      mat(3,()=>f.face(glazingLeft,glazingRight,3.28,h+.09,v+.245,'#8ba4ad'));
      mat(5,()=>{
        for(let u=glazingLeft;u<=glazingRight+.03;u+=1.25)
          f.block(u,(h+3.4)/2,v+.27,.073,h-3.23,.074,metal);
        for(let j=1;j<=5;j++){
          f.block((glazingLeft+glazingRight)/2,j*h/5,v+.29,glazingRight-glazingLeft,.145,.12,ivory);
          if(j<5)f.block((glazingLeft+glazingRight)/2,(j+.72)*h/5,v+.29,glazingRight-glazingLeft,.065,.09,metal);
        }
      });
      for(let floor=1;floor<5;floor++){
        const y=floor*h/5,rad=2.14;
        for(let i=0;i<14;i++){
          const at=(i,dy,r)=>{const a=i*Math.PI/14;return f.pos(bay+r*Math.cos(a),y+dy,v-.42+r*Math.sin(a))};
          mat(3,()=>quad(at(i,.13,rad-.29),at(i+1,.13,rad-.29),at(i+1,2.85,rad-.29),at(i,2.85,rad-.29),'#829ba1'));
          mat(4,()=>{
            quad(at(i,0,rad),at(i+1,0,rad),at(i+1,.53,rad),at(i,.53,rad),ivory);
            quad(at(i,.53,rad),at(i+1,.53,rad),at(i+1,.53,rad-.32),at(i,.53,rad-.32),sill);
          });
          if(i%3===0){const p=at(i,1.52,rad-.245);mat(5,()=>box(p[0],p[1],p[2],.066,2.72,.066,metal))}
        }
      }
      mat(3,()=>cyl(small[0],h+.94,small[2],2.13,1.76,'#839da7',24));
      mat(4,()=>{for(const dy of [.13,1.90])cyl(small[0],h+dy,small[2],2.32,.26,ivory,24)});
      for(let k=0;k<12;k++){
        const a=k*Math.PI/6;
        mat(5,()=>cyl(small[0]+2.13*Math.cos(a),h+.98,small[2]+2.13*Math.sin(a),.055,1.68,metal,6));
      }
      dome(small[0],small[2],h+2.15,2.42,2.4);
    }
  }
  // The university's lakeside photograph shows the curtain wall at the very tip,
  // balconies behind it and daylight between the roof beams above the gallery.
  function lakeTower(f,left,edge,h){
    const d=f.d,tip=left+.85,half=d*.20,cap=h+2.8;
    // The projecting pale sill rests on separate feet above the lake surface.
    // Its inland edge meets the level of the stone bank.
    const deckStart=left-1.58,deckEnd=left+2.05,deckHalf=d*.40;
    const corners=[[deckStart,-deckHalf],[deckEnd,-deckHalf],[deckEnd,deckHalf],[deckStart,deckHalf]];
    lakeTowerDecks.push(corners.map(([u,v])=>{const [x,,z]=f.pos(u,0,v);return [x,z]}));
    mat(4,()=>{
      for(const s of [-1,1])f.block(left+.05,.06,s*deckHalf*.73,2.10,.61,.76,'#6e716a');
      f.block((deckStart+deckEnd)/2,.38,0,deckEnd-deckStart,.26,2*deckHalf,'#a49f90');
      f.block((deckStart+deckEnd)/2,.518,0,deckEnd-deckStart+.06,.055,2*deckHalf+.06,'#ccc6b3');
    });
    mat(3,()=>f.block(tip,h*.5+.5,0,1.8,h+1,half*2,'#687f89'));
    mat(5,()=>{
      for(let k=0;k<=4;k++)
        f.block(tip-.93,h*.5+.54,-half+2*half*k/4,.085,h+1.08,k===0||k===4?.20:.052,metal);
      for(let row=0;row<=10;row++){
        const y=.66+row*h/10;
        f.block(tip-.95,y,0,.065,.055,half*2,metal);
        for(const s of [-1,1])f.block(tip,y,s*(half+.021),1.82,.055,.055,metal);
      }
      for(let k=0;k<3;k++)f.block(tip,h+1.1+k*.34,0,2.8,.12,half*2+1,'#737e80');
    });
    mat(4,()=>{
      // A solid cap over the glass tower, then an open strip under the projecting eaves.
      f.block(tip-.25,cap,0,3.65,.34,d+1,ivory);
      const start=tip+1.575,stop=edge-.55,n=Math.max(1,Math.ceil((stop-start)/1.55));
      for(const side of [-1,1])f.block((start+stop)/2,cap,side*(d/2+.36),stop-start,.34,.28,ivory);
      for(let k=0;k<n;k++)f.block(start+(k+.5)*(stop-start)/n,cap-.03,0,.18,.25,d+.65,metal);
      for(let j=1;j<=5;j++){
        const y=.35+j*h/5,balcony=left-.46;
        f.block(balcony,y,0,1.15,.23,d*.76,concrete);
        for(const dz of [-1,1]){
          const v=dz*d*.31;
          f.block(balcony-.57,y+.85,v,.070,.065,d*.135,dark);
          f.block(balcony-.57,y+.52,v,.065,.045,d*.135,dark);
          for(const end of [-1,1])f.block(balcony-.57,y+.48,v+end*d*.066,.06,.90,.06,dark);
        }
      }
    });
  }
  function westGallery(b,dim) {
    const f=frame(dim.x,dim.z,Math.PI/2); // increasing local v faces west towards the square
    const w=dim.d,d=dim.w,h=15.15;
    // Subdivide the long wall so its survey transform follows the same
    // interpolation grid as the small panes and leaves them in front of it.
    const spans=Math.ceil(w/4.0);
    mat(4,()=>{for(let i=0;i<spans;i++)f.block(-w/2+w*(i+.5)/spans,h/2,-.66,w/spans,h,d-1.32,ivory)});
    const screenWidth=49,front=d/2-.92;
    // Long, almost transparent central facade with horizontal shading in front of its windows.
    for(let side of [-1,1]){
      const u0=side<0?-w*.5:screenWidth*.5,u1=side<0?-screenWidth*.5:w*.5;
      wallWindows(f,u0+.6,u1-.6,front+.06,4,h/4,1,3.4,.75);
      const tower=side*(screenWidth/2+3.7);
      mat(4,()=>f.block(tower,9.9,.3,9.3,19.8,d-.6,ivory));
      mat(6,()=>f.block(tower,11.0,front+.97,5.35,12.7,.4,brick));
      for(let k=0;k<5;k++)pane(f,tower+side*3.25,front+1.01,.8+k*3.7,.85,2.4,1);
      mat(4,()=>f.block(tower,20.1,0,9.7,.6,d+.08,ivory));
    }
    const bays=22,plate=screenWidth/bays;
    for(let bay=0;bay<bays;bay++){
      const u=-screenWidth/2+bay*plate;
      for(let floor=0;floor<4;floor++){
        if(floor===0&&Math.abs(u+plate/2)<2.2)continue;
        const y=.16+floor*3.63;
        mat(3,()=>f.face(u+.032,u+plate-.032,y,y+3.47,d/2+.12,'#809995'));
      }
    }
    mat(5,()=>{
      for(let u=-screenWidth/2+.25;u<screenWidth/2;u+=2.25){
        const bottom=Math.abs(u)<6?3.38:0;
        f.block(u,(h+bottom)/2,d/2+.14,.11,h-bottom,.13,'#9cabad');
      }
      function band(y,v,width,hh,depth,color){
        if(y>3.32){f.block(0,y,v,width,hh,depth,color);return}
        const span=width/2-6;
        for(const sign of [-1,1])f.block(sign*(6+span/2),y,v,span,hh,depth,color);
      }
      for(let j=0;j<=4;j++)band(1.02+j*3.35,d/2+.16,screenWidth+.35,.36,.5,sill);
      for(let j=0;j<4;j++)for(let k=0;k<3;k++)band(2.75+j*3.35+k*.27,d/2+.32,screenWidth-.2,.10,.24,metal);
    });
    mat(4,()=>{f.block(0,3.46,d/2+.6,16,.38,2.1,ivory);for(const t of [-6,-2,2,6])f.block(t,1.6,d/2+.94,.31,3.2,.31,concrete)});
    const signFace=d/2-.45;
    for(const [i,ch] of Array.from('综合楼').entries()){
      const u=(i-1)*6.2;
      mat(5,()=>{for(const dx of [-.63,.63])f.block(u+dx,h+1.12,signFace-.16,.075,2.22,.10,'#858b86')});
      northModels.letters(f,ch,u,h+1.94,signFace,2.68,2.73,'#a17a3e');
      northModels.letters(f,ch,u-.035,h+1.99,signFace+.10,2.68,2.73,'#e4bc63');
    }
  }
  function eastSpans(f){
    const z=f.pos(0,0,0)[2],gaps=[667,706,746].map(k=>k-z),spans=[];
    let last=-f.w/2;
    for(const gap of gaps){spans.push([last,gap-2.30]);last=gap+2.30}
    spans.push([last,f.w/2]);
    return {gaps,spans};
  }
  function teachingWing(b,dim) {
    const alongZ=b.name==='四号教学楼',f=rectFrame(b.p,alongZ?Math.PI/2:0);
    const w=f.w,d=f.d,h=b.h,levels=5,pitch=h/levels;
    const pass=alongZ?eastSpans(f):null;
    mat(4,()=>{
      if(b.name==='一号教学楼'){
        f.block(0,(h+bookstoreClearHeight)/2,0,w,h-bookstoreClearHeight,d,ivory);
        for(const p of bookstoreWalls(b)){
          const wall=bounds(p);box(wall.x,bookstoreClearHeight/2,wall.z,wall.w,bookstoreClearHeight,wall.d,ivory);
        }
        return;
      }
      if(!pass){f.block(0,h/2,0,w,h,d,ivory);return}
      f.block(0,(h+3.12)/2,0,w,h-3.12,d,ivory);
      for(const [a,b] of pass.spans)f.block((a+b)/2,1.56,0,b-a,3.12,d,ivory);
    });
    for(const sign of [-1,1]) {
      const v=sign*d/2;
      if(b.name==='一号教学楼'&&sign<0){
        mat(6,()=>f.face(-w/2+4.7,w/2-4.2,2.86,h-.26,v-.045,brick,-1));
        for(let row=1;row<levels;row++)for(let j=0;j<10;j++){
          const u=-w/2+6.8+j*(w-14)/9;
          pane(f,u,v-.09,row*pitch+.72,1.21,1.33,-1);
        }
        continue;
      }
      wallWindows(f,-w/2+.9,w/2-.9,v,levels,pitch,sign,3.85,.70,pass?.gaps||[]);
      mat(4,()=>{for(let k=1;k<levels;k++)f.block(0,k*pitch-.11,v+sign*.035,w,.20,.22,sill)});
    }
    // Mostly blank white stair end walls, small vertical stair lights and roof parapets.
    const shaft=-w/2+2.8;
    mat(4,()=>{
      f.block(shaft,h/2+.34,.05,5.4,h+.68,d+.55,'#dedfd8');
      f.block(0,h+.16,0,w+.32,.32,d+.38,'#ced1c8');
    });
    for(const v of [-1,1])for(let j=0;j<levels;j++)
      pane(f,shaft+.75,v*(d/2+.275),.95+j*pitch,.67,pitch*.49,v);
    const roofUnit=Math.max(3,Math.min(6,d/3));
    mat(5,()=>f.block(w*.29,h+.67,0,roofUnit,1,2.4,'#adb6b3'));
  }
  function draw(b,dim) {
    if(/^(物理与电子学院|土木建筑学院)/.test(b.name)||b.name==='地理与环境学院'){science(b);return true}
    if(b.name==='综合教学楼西廊'){westGallery(b,dim);return true}
    if(/^[一二三四五六]号教学楼$/.test(b.name)){teachingWing(b,dim);return true}
    return false;
  }
  function stadium() {
    const x=834,z=596.5,length=128;
    // White west-side ground-floor hall below an east-facing bank of coloured terraces.
    // Only the middle pavilion has a roof. Outer sections of the grandstand remain open.
    mat(4,()=>box(x-3.8,2.15,z,12.1,4.3,length,ivory));
    mat(3,()=>{for(let j=0;j<14;j++)box(x-9.89,2.19,z-length/2+4.2+j*9.15,.12,2.63,6.7,'#78959b')});
    const rows=14,rowDepth=1.28,rowRise=.51,front=843.6;
    const aisles=[-63,-46,-28,-13,13,28,46,63];
    const seatShade=t=>t< -46?'#d9b352':t< -28?'#bd5149':t< -13?'#73b8bb':t<13?'#4e8ab3':t<28?'#568f6e':t<46?'#dbab54':'#b9524c';
    for(let r=0;r<rows;r++){
      const xx=front-r*rowDepth,h=.60+(r+1)*rowRise;
      mat(4,()=>box(xx,h/2,z,rowDepth+.03,h,length,'#c9c9bf'));
      for(let j=0;j<aisles.length-1;j++) {
        const lo=aisles[j]+.94,hi=aisles[j+1]-.94;
        const chairColor=seatShade((lo+hi)/2);
        if(r<5&&lo<13&&hi>-13)continue;
        mat(0,()=>{
          const count=Math.max(1,Math.floor((hi-lo)/.69)),pitch=(hi-lo)/count;
          for(let j=0;j<count;j++) {
            const mid=z+lo+(j+.5)*pitch,l=mid-.29,r=mid+.29,back=xx-.45;
            quad([back,h+.15,l],[back,h+.15,r],[xx+.19,h+.14,r],[xx+.19,h+.14,l],chairColor);
            quad([back,h+.14,r],[back,h+.14,l],[back-.12,h+.47,l+.05],[back-.12,h+.47,r-.05],chairColor);
          }
        });
      }
    }
    // Centre dais and white retaining walls are visible beneath the covered portion.
    mat(4,()=>{
      for(let k=0;k<4;k++)box(842.02-k*1.26,1.20+k*.20,z,1.28,2.4+k*.40,26.3,'#426f9b');
      // Low stone risers below the sloping inscribed face of the rostrum.
      for(let k=0;k<4;k++)box(845.63-k*.33,.11*(k+1),z,.51,.22*(k+1),31.5,'#c6c3b7');
      const low=844.87,high=844.06;
      for(let k=0;k<8;k++){
        const a=z-13.2+k*3.3,b=a+3.3;
        quad([low,.87,a],[low,.87,b],[high,2.44,b],[high,2.44,a],k%2?'#ddd6c6':'#e2dccc');
      }
      box(843.4,1.22,z,1.33,2.44,26.4,'#ded7c9');
      for(const side of [-1,1]){
        for(let k=0;k<9;k++)box(845.61-k*.43,(k+1)*.135,z+side*14.45,.46,(k+1)*.27,2.35,'#cdcac0');
        for(const edge of [13.34,15.55]){
          const zz=z+side*edge;
          for(let k=0;k<5;k++)box(845.61-k*.86,(2*k+1)*.27+.46,zz,.075,.92,.075,metal);
          for(const height of [.60,.92]){
            const a=[845.61,.27+height,zz],b=[842.17,2.43+height,zz];
            quad(a,b,[b[0],b[1]+.075,zz],[a[0],a[1]+.075,zz],metal);
          }
        }
      }
      const inscription={pos:(u,y,v)=>[low+(high-low)*(y-.87)/1.57+v,y,z-u]};
      northModels.letters(inscription,'体育强则中国强',-6.7,1.66,.04,11.4,.88,'#924030');
      northModels.letters(inscription,'国运兴则体育兴',6.7,1.66,.04,11.4,.88,'#924030');
      box(824.4,7.44,z,.68,2.4,length,'#d9dcd8');
      box(824,9.67,z,.72,5.90,51.3,'#c8c9bf');
      // The front concourse has a white parapet and a thin metal rail across it.
      for(const side of [-1,1])for(const [a,b] of [[13.18,26.98],[29.02,31.52]]){
        const mid=z+side*(a+b)/2;
        box(838.2,3.67,mid,.31,1.18,b-a,ivory);
        box(838.2,4.70,mid,.075,.085,b-a,metal);
        const bays=Math.ceil((b-a)/1.82);
        for(let i=0;i<=bays;i++)box(838.2,4.46,z+side*(a+(b-a)*i/bays),.069,.51,.069,metal);
      }
      standAisles.draw();
    });
    const roofBack=823.6,roofFront=838.6,roofZ=25.5;
    const roofY=x=>15.55+(x-roofBack)*.047;
    const p=(xx,zz,drop=0)=>[xx,roofY(xx)-drop,zz];
    mat(5,()=>{
      const n=z-roofZ,s=z+roofZ;
      quad(p(roofBack,n),p(roofBack,s),p(roofFront,s),p(roofFront,n),'#8daeba');
      for(let zz=n+.14;zz<s-.1;zz+=.47){
        quad(p(roofBack,zz),p(roofFront,zz),p(roofFront,zz+.055,-.08),p(roofBack,zz+.055,-.08),'#aec7ce');
        quad(p(roofBack,zz+.055,-.08),p(roofFront,zz+.055,-.08),p(roofFront,zz+.11),p(roofBack,zz+.11),'#829fac');
      }
      quad(p(roofFront,n,.28),p(roofFront,s,.28),p(roofBack,s,.28),p(roofBack,n,.28),'#a9b3b4');
      quad(p(roofFront,n),p(roofFront,s),p(roofFront,s,.29),p(roofFront,n,.29),'#c6d0ce');
      for(let zz=n;zz<s+.12;zz+=8.5){
        {const xx=825.2,foot=.6+Math.min(rows,Math.round((front-xx)/rowDepth)+1)*rowRise;box(xx,(roofY(xx)+foot)/2,zz,.56,roofY(xx)-foot,.56,ivory)}
        const xx=830.8,foot=.6+(Math.round((front-xx)/rowDepth)+1)*rowRise;
        box(xx,(roofY(xx)+foot-.75)/2,zz,.62,roofY(xx)-foot-.75,.65,'#adb0a6');
        for(let i=0;i<5;i++) {
          const xa=roofBack+i*3,xb=xa+3;
          const a=p(xa,zz,.32),b=p(xb,zz,1.22);
          quad(a,[a[0],a[1]-.17,a[2]],b,[b[0],b[1]+.17,b[2]],dark);
          const c=p(xb,zz,.32),d=p(xa,zz,1.22);
          quad(c,[c[0],c[1]-.17,c[2]],d,[d[0],d[1]+.17,d[2]],dark);
        }
        box((roofBack+roofFront)/2,15.0,zz,roofFront-roofBack,.18,.28,'#8a9a99');
      }
      for(const xx of [roofFront-.13,830.8,roofBack+.3]){
        for(let k=0;k<17;k++){
          const za=n+3*k,zb=za+3;
          for(const [a,b] of [[p(xx,za,.28),p(xx,(za+zb)/2,1.64)],[p(xx,(za+zb)/2,1.64),p(xx,zb,.28)]]){
            quad(a,[a[0],a[1]-.15,a[2]], [b[0],b[1]-.15,b[2]],b,'#566365');
          }
        }
        box(xx,roofY(xx)-1.67,z,.18,.17,roofZ*2,'#677474');
      }
      for(let xx=roofBack+1;xx<roofFront;xx+=2.2)box(xx,roofY(xx)-.38,z,.18,.24,2*roofZ,'#a2afae');
      // The real underside has a two-direction space frame. Lower nodes sit
      // between upper chords; each tube has thickness when viewed from below.
      for(let i=0;i<4;i++)for(let j=0;j<12;j++){
        const xa=roofBack+i*3.75,za=n+j*4.25,bottom=p(xa+1.875,za+2.125,1.18);
        for(const [dx,dz] of [[0,0],[3.75,0],[0,4.25],[3.75,4.25]])
          campusSteelTube(p(xa+dx,za+dz,.31),bottom,.052,'#a6b4b4');
      }
      for(const zz of [-64,64])for(let j=0;j<7;j++){
        const xx=front-j*2*rowDepth,y=1.15+(j*2+1)*rowRise;
        box(xx,y+.4,z+zz,.1,.83,.1,'#8b9998');
      }
    });
  }
  return {draw,stadium,frame,rectFrame,eastSpans,sciencePlan};
})();
function buildDetailedAcademic(b,dim){return academicModels.draw(b,dim)}
function buildStadiumDetails(){academicModels.stadium()}
