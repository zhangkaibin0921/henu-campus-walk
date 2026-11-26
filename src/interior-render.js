const roomVS=`attribute vec3 pos,norm,color;attribute float material;attribute vec2 fitted;
uniform mat4 vp;uniform vec2 axis;uniform float floorY,progress,halfDoor,doorHeight;
varying vec3 localPos,N,C;varying vec2 tex;varying float m;
void main(){m=material;localPos=pos;N=norm;C=color;tex=norm.xy;vec2 calibrated=fitted;
 if(m>79.5){float t=progress*progress*(3.-2.*progress);
  if(m>83.5)localPos.y+=doorHeight*t;
  else{float dx=(mod(m,2.)<.5?-1.:1.)*halfDoor*t;localPos.x+=dx;calibrated+=axis*dx;}}
 gl_Position=vp*vec4(calibrated.x,localPos.y+floorY,calibrated.y,1.);}`;
const roomFS=`precision highp float;uniform sampler2D lettering,roomShade,windowViews;uniform float useViews;
uniform vec3 eyeRoom;uniform vec4 portalShape;uniform vec3 extent;uniform float progress;
varying vec3 localPos,N,C;varying vec2 tex;varying float m;
float hash(vec2 p){return fract(sin(dot(p,vec2(91.13,41.71)))*4375.545);}
void main(){
 bool leaf=m>79.5;
 if(leaf&&m>83.5&&localPos.y>portalShape.y)discard;
 if(!leaf&&portalShape.z<.5){
  if(eyeRoom.z>=-.001)discard;
  float t=-eyeRoom.z/max(.00001,localPos.z-eyeRoom.z);
  vec2 at=mix(eyeRoom.xy,localPos.xy,t);
  if(t>1.015||abs(at.x)>portalShape.x+.017||at.y<-.04||at.y>portalShape.y+.025)discard;
 }
 vec3 n=normalize(N+vec3(.000001)),c=C;
 if(m>76.5&&m<77.5){gl_FragColor=texture2D(lettering,tex);return;}
 vec2 uv=localPos.xz;float wallDistance=min(min(extent.x*.5-abs(uv.x),uv.y),extent.y-uv.y);
 float edge=mix(.90,1.,smoothstep(0.,1.3,wallDistance));
 vec2 litUV=(localPos.xz+localPos.y*vec2(.78,.39)+vec2(extent.x*.5+4.,4.))/(extent.xy+8.);
 float blocked=0.;float level=1.-(localPos.y+.048)/(extent.z+1.);
 for(int i=0;i<9;i++){vec2 of=vec2(mod(float(i),3.)-1.,floor(float(i)/3.)-1.)*.00165;
  vec2 stored=texture2D(roomShade,clamp(litUV+of,0.,1.)).rg;blocked+=step(stored.x+stored.y/255.+.002,level);}
 float shade=1.-blocked*.037;
 vec3 L=normalize(vec3(-.78,1.,-.39));float light=(.765+.255*max(dot(n,L),0.))*shade;
 float glow=exp(-max(0.,uv.y)*.12)*exp(-abs(uv.x)*.12);
 if(m>19.5&&m<20.5){
  vec2 tile=uv/vec2(1.08,1.08),f=min(fract(tile),1.-fract(tile));
  float seam=1.-smoothstep(.006,.023,min(f.x,f.y));c+=.025*(hash(floor(tile))-.5)-.060*seam;
  c+=.009*sin(uv.x*10.+uv.y*2.+sin(uv.y*6.));c*=edge;
  float border=extent.x*.5-abs(uv.x);if(border<.34||extent.y-uv.y<.34)c*=.84;
 }else if(m>20.5&&m<21.5){
  vec2 f=min(fract(uv/vec2(1.2,.6)),1.-fract(uv/vec2(1.2,.6)));c-=.055*(1.-smoothstep(.008,.024,min(f.x,f.y)));
 }else if(m>81.5&&m<83.5){
  float shine=.08+.14*pow(1.-abs(dot(normalize(eyeRoom-localPos),n)),2.);
  c+=shine+.07*smoothstep(1.1,2.2,localPos.y);
 }else if(m>2.5&&m<3.5&&useViews>.5&&abs(localPos.x)>extent.x*.5-.55&&abs(n.x)>.65){
  float s=sign(localPos.x);vec3 dir=normalize(localPos-eyeRoom);
  vec2 q=vec2(-s*dir.z/1.33333,dir.y)/(2.*max(abs(dir.x),.14)*tan(.85))+.5;
  vec2 sampleUV=clamp(q,.003,.997);sampleUV.x=sampleUV.x*.5+(s>0.?.5:0.);
  vec3 window=texture2D(windowViews,sampleUV).rgb;
  float fr=.12+.28*pow(1.-abs(dir.x),2.);
  c=mix(window*vec3(.94,.99,1.)+vec3(.05,.048,.037),vec3(.65,.72,.72),fr);light=1.;
 }else if(m>4.5&&m<5.5)c+=.055*pow(max(0.,dot(reflect(-L,n),normalize(eyeRoom-localPos))),15.);
 else if(C.r-C.b>.13&&C.r>C.g&&C.g>C.b){float grain=sin(localPos.z*55.+4.*sin(localPos.x*2.7)+localPos.y*.8);c+=.013*grain;}
 if(min(min(c.r,c.g),c.b)>.89)light=max(light,.99);
 c=c*light+vec3(.030,.024,.012)*glow;
 gl_FragColor=vec4(c,1.);
}`;
let roomDepthProgram,roomDepthExtent,roomLightTarget,windowTarget;
function setupRoomGPU(){
 roomProgram=gpuProgram(roomVS,roomFS,['pos','norm','color','material','fitted']);
 roomLoc=uniforms(roomProgram,'vp axis floorY progress halfDoor doorHeight lettering eyeRoom portalShape extent roomShade windowViews useViews');
 roomDepthProgram=gpuProgram('attribute vec3 pos;uniform vec3 extent;varying float altitude;void main(){altitude=pos.y;vec2 uv=(pos.xz+pos.y*vec2(.78,.39)+vec2(extent.x*.5+4.,4.))/(extent.xy+8.);gl_Position=vec4(uv*2.-1.,1.-2.*pos.y/(extent.z+1.),1.);}',
  'precision highp float;varying float altitude;uniform vec3 extent;void main(){if(altitude>extent.z-.82||altitude<.07)discard;float v=gl_FragCoord.z*255.;gl_FragColor=vec4(floor(v)/255.,fract(v),0.,1.);}', ['pos']);
 roomDepthExtent=gl.getUniformLocation(roomDepthProgram,'extent');
 roomLightTarget=targetTexture(1024,1024,7,true);windowTarget=targetTexture(1024,384,3,false);
}
function bakeRoomLight(r){
 gl.bindFramebuffer(gl.FRAMEBUFFER,roomLightTarget.f);gl.viewport(0,0,1024,1024);gl.useProgram(roomDepthProgram);
 gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);
 gl.bindBuffer(gl.ARRAY_BUFFER,r.buffer);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,48,0);
 gl.uniform3f(roomDepthExtent,r.w,r.d,r.h);gl.drawArrays(gl.TRIANGLES,r.furnitureFirst,r.furnitureCount);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}
function bakeWindowViews(r){
 const e=r.e,axis=[e.nz,-e.nx],p=e.building.p;if(!p)return;
 const c=bounds(p);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,skyTexture);
 gl.bindFramebuffer(gl.FRAMEBUFFER,windowTarget.f);gl.enable(gl.SCISSOR_TEST);
 for(const sign of [-1,1]){
  const dir=axis.map(k=>k*sign),edge=Math.max(...p.map(a=>(a[0]-c.x)*dir[0]+(a[1]-c.z)*dir[1]))+1.3;
  const eye=[c.x+dir[0]*edge,r.base+2.95,c.z+dir[1]*edge],v=makeView(eye,[eye[0]+dir[0]*100,eye[1],eye[2]+dir[1]*100]);
  const m=matMul(perspective(1.7,512/384,.18,5500),v.matrix),offset=sign<0?0:512;
  gl.viewport(offset,0,512,384);gl.scissor(offset,0,512,384);scenePass(v,m,1.7,512/384,true,0,[0,0,0,1]);
 }
 gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}
function eyeInRoom(r,eye){
 const [u,z]=r.local(eye[0],eye[2]);
 return z>-.008&&Math.abs(u)<=r.w/2+.1&&(doorSession.inside||z<1&&Math.abs(u)<r.half+.25);
}
function applyOuterCut(eye){
 const s=doorSession;if(!s){gl.uniform4f(loc.doorCut,0,0,0,0);return}
 const r=s.r,e=r.e;
 gl.uniform4f(loc.doorCut,e.x,e.z,e.nx,e.nz);
 gl.uniform4f(loc.doorSize,r.half,r.base,r.doorH,eyeInRoom(r,eye)?1:0);
}
function drawRoom(vp,eye){
 const s=doorSession,r=s.r;
 gl.useProgram(roomProgram);gl.bindBuffer(gl.ARRAY_BUFFER,r.buffer);
 for(const {i,num,offset} of [...attributes,{i:4,num:2,offset:10}]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,num,gl.FLOAT,false,48,offset*4)}
 gl.uniformMatrix4fv(roomLoc.vp,false,vp);gl.uniform2fv(roomLoc.axis,r.axis);gl.uniform1f(roomLoc.floorY,r.base);
 gl.uniform1f(roomLoc.progress,s.p);gl.uniform1f(roomLoc.halfDoor,r.half);gl.uniform1f(roomLoc.doorHeight,r.doorH);
 gl.uniform3f(roomLoc.extent,r.w,r.d,r.h);
 const [x,z]=r.local(eye[0],eye[2]);gl.uniform3f(roomLoc.eyeRoom,x,eye[1]-r.base,z);
 gl.uniform4f(roomLoc.portalShape,r.half,r.doorH,eyeInRoom(r,eye)?1:0,0);
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,r.atlas);gl.uniform1i(roomLoc.lettering,6);
 gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,roomLightTarget.t);gl.uniform1i(roomLoc.roomShade,7);
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,windowTarget.t);gl.uniform1i(roomLoc.windowViews,3);gl.uniform1f(roomLoc.useViews,r.kind==='library'||r.kind==='teaching'?1:0);
 gl.drawArrays(gl.TRIANGLES,0,r.count);gl.bindTexture(gl.TEXTURE_2D,skyTexture);gl.useProgram(program);gl.uniform4f(loc.doorCut,0,0,0,0);
}
function drawInteriorMap(){
 const s=doorSession,r=s.r,m=mini.width,px=(m-19)/Math.max(r.w,r.d);
 mc.setTransform(1,0,0,1,0,0);mc.fillStyle='#eeecdf';mc.fillRect(0,0,m,m);
 mc.setTransform(px,0,0,-px,m/2,(m+r.d*px)/2);
 mc.fillStyle='#fdfaf1';mc.strokeStyle='#657665';mc.lineWidth=1.3/px;
 mc.fillRect(-r.w/2,0,r.w,r.d);mc.strokeRect(-r.w/2,0,r.w,r.d);
 mc.fillStyle='#b8b9a7';for(const b of r.solids)mc.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d);
 mc.strokeStyle='#b05c3a';mc.lineWidth=3/px;mc.beginPath();mc.moveTo(-r.half,0);mc.lineTo(r.half,0);mc.stroke();
 const [x,z]=r.local(player.x,player.z),e=r.e,dx=Math.sin(player.yaw),dz=-Math.cos(player.yaw);
 mc.translate(x,z);mc.rotate(-Math.atan2(dx*e.nz-dz*e.nx,-dx*e.nx-dz*e.nz));
 mc.fillStyle='#a94f33';mc.beginPath();mc.moveTo(0,7/px);mc.lineTo(5/px,-4/px);mc.lineTo(0,-2/px);mc.lineTo(-5/px,-4/px);mc.closePath();mc.fill();
}
