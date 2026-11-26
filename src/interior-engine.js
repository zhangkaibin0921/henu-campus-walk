// Each public interior is streamed at its exterior threshold. Its local floor
// coordinates run rightwards and inwards from the door the visitor opened.
let doorSession=null,roomProgram=null,roomLoc=null;
function roomKind(e){
 if(e.bookshop)return 'bookstore';
 if(e.building.kind==='library')return 'library';
 return /综合教学楼|号教学楼|医学教学楼/.test(e.building.name)?'teaching':'common';
}
function makeRoom(e){
 const kind=roomKind(e),large=kind==='library',teaching=kind==='teaching',publicHall=/餐厅|报告厅|看台/.test(e.building.name);
 const shop=kind==='bookstore',bottom=0;
 const w=large?32:teaching?26:publicHall?16:12,d=large?37:teaching?33:shop?15:publicHall?18:14,h=large?6.6:teaching?4.2:shop?3.15:3.65;
 const base=e.base??(e.synth?.07:.035),half=Math.min(e.width*.48,1.33),doorH=e.existing&&large?2.35:e.synth&&/锅炉|器材/.test(e.displayName)?2.62:2.23;
 const solids=[],zones=[],labels=[];
 const r={e,kind,w,d,h,base,half,doorH,solids,zones};
 r.local=(x,z)=>[(x-e.x)*e.nz-(z-e.z)*e.nx,-(x-e.x)*e.nx-(z-e.z)*e.nz];
 r.world=(u,v)=>[e.x+e.nz*u-e.nx*v,e.z-e.nx*u-e.nz*v];
 r.approachDepth=Math.max(1.18,-r.local(...e.landing)[1]+.2);
 r.box=(x,y,z,w,h,d,c,m=0)=>withMaterial(m,()=>box(x,y,z,w,h,d,c));
 r.cyl=(x,y,z,radius,h,c,n=12)=>cyl(x,y,z,radius,h,c,n);
 r.quad=(a,b,c,d,color,m=0)=>withMaterial(m,()=>quad(a,b,c,d,color));
 r.solid=(x,z,w,d)=>solids.push({x,z,w,d});
 r.zone=(name,x,z,w,d)=>zones.push({name,x,z,w,d});
 r.label=(str,x,y,z,width,height,face='front',color='#344439',back='#e8e3d3')=>labels.push({str:String(str),x,y,z,width,height,face,color,back});
 function makeSignAtlas(){
  const c=document.createElement('canvas');c.width=1024;
  const rowH=54,cols=2;c.height=2**Math.ceil(Math.log2(Math.max(64,Math.ceil(labels.length/cols)*rowH)));
  const ctx=c.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';
  const dirs={front:[1,0],back:[-1,0],left:[0,-1],right:[0,1]};
  for(let i=0;i<labels.length;i++){
   const {str,x,y,z,width,height,face,color,back}=labels[i],left=(i%cols)*512,top=Math.floor(i/cols)*rowH;
   ctx.fillStyle=back||'#dcdacb';ctx.fillRect(left,top,512,rowH);ctx.fillStyle=color||'#344439';
   const usable=510,font=Math.min(39,Math.max(15,Math.floor(usable/(str.length||1))));ctx.font='600 '+font+'px "Microsoft YaHei",sans-serif';
   // Keep the typography's physical aspect when the sign is unusually wide.
   const scale=Math.min(1,(510/52)/(width/height));ctx.save();ctx.translate(left+256,top+27);ctx.scale(scale,1);ctx.fillText(str,0,0,488/scale);ctx.restore();
   const [ax,az]=dirs[face]||dirs.front;
   const P=(s,t)=>[x+s*width*ax,y+t*height,z+s*width*az];
   const corners=[[-.5,-.5],[-.5,.5],[.5,.5],[-.5,-.5],[.5,.5],[.5,-.5]];
   withMaterial(77,()=>{for(const [s,t] of corners)vertex(P(s,t),[(left+2+(s+.5)*508)/1024,(top+2+(.5-t)*50)/c.height,0],[1,1,1])});
  }
  return c;
 }
 const prior=vertices,priorMat=surface;vertices=[];surface=0;
 try{
  const wall=large?'#e9e3d6':teaching?'#e9e7de':'#e5e2d7',floor=large?'#c7bcaa':teaching?'#cbc9be':'#c9c5b8';
  r.box(0,bottom-.065,d/2,w+.3,.13,d+.28,floor,20);r.box(0,h+.075,d/2,w+.3,.15,d+.28,'#edece2',21);
  for(const side of [-1,1])r.box(side*(w/2+.09),(h+bottom)/2,d/2,.18,h-bottom,d,wall);
  r.box(0,(h+bottom)/2,d+.09,w+.36,h-bottom,.18,wall);
  for(const sign of [-1,1]){
   const width=w/2-half;r.box(sign*(half+width/2),h/2,-.08,width,h,.16,wall);
   r.box(sign*(w/2-.025),bottom+.10,d/2,.05,.2,d,'#86847a');r.box(sign*(half+.035),doorH/2,.02,.07,doorH,.12,'#717b76',5);
  }
  r.box(0,(h+doorH)/2,-.08,half*2,h-doorH,.16,wall);r.box(0,doorH+.037,.026,half*2+.12,.074,.13,'#717b76',5);
  r.box(0,bottom+.094,d-.026,w,.188,.052,'#86847a');r.label('出口',0,doorH+.36,.024,1.04,.28,'back','#f1fff1','#39745c');
  r.furnitureFirst=vertices.length/10;
  if(large)furnishLibrary(r);else if(teaching)furnishTeaching(r);else if(shop)furnishBookstore(r);else furnishCommon(r);
  r.furnitureCount=vertices.length/10-r.furnitureFirst;
  for(const s of solids){
   if(s.w<.26||s.d<.26||s.w*s.d>80)continue;
   // A narrow contact shade grounds furnishings without a per-room shadow map.
   r.box(s.x,bottom+.003,s.z,s.w+.115,.004,s.d+.115,'#a79f92',22);
  }
  const wood=/报告厅/.test(e.displayName),roller=/器材室/.test(e.displayName),utility=/锅炉房/.test(e.displayName);
  for(const sign of [-1,1]){
   const m=roller?84:sign<0?80:81,glass=roller||wood||utility?m:m+2,x=sign*half/2;
   r.box(x,doorH/2,-.10,half-.027,doorH-.035,.068,roller?'#889588':wood?'#88694c':utility?'#849084':'#6b9399',glass);
   for(const off of [-1,1])r.box(x+off*(half/2-.023),doorH/2,-.101,.043,doorH,.10,'#697b79',m);
   for(const y of [.08,doorH-.035])r.box(x,y,-.101,half,.077,.10,'#82918b',m);
   if(roller){for(let y=.15;y<doorH;y+=.15)r.box(x,y,-.144,half,.023,.037,'#66766b',m)}
   else{
    r.box(x,1.02,-.103,half-.06,.058,.082,e.stripe||'#a7bdb1',m);
    if(!e.automatic)r.box(sign*.145,1.03,-.163,.039,.43,.065,wood?'#b79665':'#ced1c7',m);
   }
  }
  const atlas=makeSignAtlas(),data=new Float32Array(vertices.length/10*12);
  for(let j=0,k=0;j<vertices.length;j+=10,k+=12){
   for(let n=0;n<10;n++)data[k+n]=vertices[j+n];
   const [x,z]=r.world(data[k],data[k+2]),fitted=geoXZ(x,z);data[k+10]=fitted[0];data[k+11]=fitted[1];
  }
  r.count=data.length/12;r.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,r.buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  r.atlas=uploadTexture(6,atlas,true);
  const g=geoXZ(e.x,e.z),a=geoXZ(e.x+e.nz,e.z-e.nx);r.axis=[a[0]-g[0],a[1]-g[1]];
  bakeRoomLight(r);if(large||teaching)bakeWindowViews(r);
  return r;
 }finally{vertices=prior;surface=priorMat}
}
function closeRoomSession(){
 if(doorSession){gl.deleteBuffer(doorSession.r.buffer);gl.deleteTexture(doorSession.r.atlas);doorSession=null;lastReflection=null;frameDirty=true}
}
function doorCandidate(){
 if(!walking)return null;
 if(doorSession){const e=doorSession.r.e;if(doorSession.inside||Math.hypot(player.x-e.x,player.z-e.z)<4.6)return e}
 let found=null,score=Infinity;
 for(const e of buildingEntries){if(e.building.name==='京友亭')continue;const dx=player.x-e.x,dz=player.z-e.z,front=dx*e.nx+dz*e.nz;
  const d=Math.hypot(dx,dz);if(d>4.3||front<-.16||Math.abs(dx*e.nz-dz*e.nx)>e.width/2+1.15)continue;
  const cost=d-(focusedEntry===e?.4:0);if(cost<score){score=cost;found=e}
 }
 return found;
}
function toggleRoomDoor(){
 const e=doorCandidate();if(!e)return;
 if(doorSession&&doorSession.r.e!==e)closeRoomSession();
 if(!doorSession){const r=makeRoom(e);doorSession={r,p:0,target:1,inside:false};focusedEntry=e}
 else{const s=doorSession,[u,v]=s.r.local(player.x,player.z);if(Math.hypot(u,v)>4.6)return;
  if(s.target&&Math.abs(v)<.84&&Math.abs(u)<s.r.half+.3){notify('往前或往后走一步，再关门');return}
  s.target=1-s.target;
 }
 frameDirty=true;
}
function tickRoom(dt){
 const s=doorSession;if(!s)return false;const prev=s.p;
 s.p+=Math.sign(s.target-s.p)*Math.min(dt*1.55,Math.abs(s.target-s.p));
 if(!s.inside&&(!s.target&&s.p===0||Math.hypot(player.x-s.r.e.x,player.z-s.r.e.z)>14)){closeRoomSession();return true}
 return prev!==s.p;
}
function roomCollision(x,z,pad=.27){
 const s=doorSession;if(!s)return null;const r=s.r,[u,v]=r.local(x,z);
 if(!s.inside&&(Math.abs(u)>r.half+.65||v>1.15||v< -r.approachDepth))return null;
 const gap=r.half*(s.p*s.p*(3-2*s.p));
 if(v<-.42){if(s.inside)return false;return Math.abs(u)+pad<r.half&&v>=-r.approachDepth?true:null}
 if(v<.34&&Math.abs(u)<r.half+.31){
  if(Math.abs(u)+pad<gap&&s.p>.25)return true;
  return v<-.30&&!s.inside;
 }
 if(!s.inside)return null;
 if(Math.abs(u)>r.w/2-pad||v<pad||v>r.d-pad)return false;
 return !r.solids.some(b=>Math.abs(b.x-u)<b.w/2+pad&&Math.abs(b.z-v)<b.d/2+pad);
}
function updateThreshold(){
 const s=doorSession;if(!s)return;const [x,z]=s.r.local(player.x,player.z);
 if(s.p>.25&&Math.abs(x)<s.r.half&&z>0&&z<.7)s.inside=true;
 if(s.inside&&z<-.14)s.inside=false;
}
function roomGround(x,z){
 const s=doorSession;if(!s)return null;const [u,v]=s.r.local(x,z);
 return s.inside||Math.abs(u)<s.r.half+.15&&v>-.38&&v<.65?s.r.base:null;
}
function indoorZone(){
 const s=doorSession;if(!s?.inside)return '';const [x,z]=s.r.local(player.x,player.z);
 const zone=s.r.zones.findLast(q=>Math.abs(q.x-x)<=q.w/2&&Math.abs(q.z-z)<=q.d/2);
 return s.r.e.displayName+' · '+(zone?.name||'入口大厅');
}
