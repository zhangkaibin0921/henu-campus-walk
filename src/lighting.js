// Upload the static scene in bounded chunks so a dense mesh also works on mobile.
class SceneVertices{
 constructor(){this.pages=[];this.length=0;this.used=0;this.page=null}
 push(x,y,z,nx,ny,nz,r,g,b,m){
  if(!this.page||this.used===this.page.length){this.page=new Float32Array(7680*10);this.pages.push(this.page);this.used=0}
  const p=this.page,i=this.used;p[i]=x;p[i+1]=y;p[i+2]=z;p[i+3]=nx;p[i+4]=ny;p[i+5]=nz;p[i+6]=r;p[i+7]=g;p[i+8]=b;p[i+9]=m;this.length+=10;this.used+=10;
 }
}
let gl,program,count,buffer,surveyBuffer,loc={},terrainTex,depthProgram,skyProgram,depthLoc,skyLoc,skyBuffer;
let leafTexture,wireTexture,shadowTarget,reflectionTarget,skyTexture,sunVP,reflectionVP;
const attributes=[{i:0,num:3,offset:0},{i:1,num:3,offset:3},{i:2,num:3,offset:6},{i:3,num:1,offset:9}],batches=[];
function bindGeometry(mesh){gl.bindBuffer(gl.ARRAY_BUFFER,mesh);for(const {i,num,offset} of attributes){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,num,gl.FLOAT,false,40,offset*4)}
 if(mesh===buffer){gl.bindBuffer(gl.ARRAY_BUFFER,surveyBuffer);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,2,gl.FLOAT,false,8,0)}
 else{const [x,z]=geoXZ(player.x,player.z);gl.disableVertexAttribArray(4);gl.vertexAttrib2f(4,x-player.x,z-player.z)}
}
function gpuProgram(vert,frag,bindings){
 const p=gl.createProgram();for(const [type,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 bindings.forEach((key,i)=>gl.bindAttribLocation(p,i,key));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p;
}
function uniforms(p,names){return Object.fromEntries(names.split(' ').map(k=>[k,gl.getUniformLocation(p,k)]))}
function uploadTexture(unit,source,mipmap=true){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mipmap?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mipmap)gl.generateMipmap(gl.TEXTURE_2D);return t}
function targetTexture(w,h,unit,nearest){
 gl.activeTexture(gl.TEXTURE0+unit);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,nearest?gl.NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,nearest?gl.NEAREST:gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
 const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Render target incomplete');gl.bindFramebuffer(gl.FRAMEBUFFER,null);return {t,f,w,h};
}
function maskTexture(){const c=document.createElement('canvas');c.width=c.height=2048;const ctx=c.getContext('2d');ctx.setTransform(2048/1800,0,0,2048/1800,2048/6,2048/18);
 function path(p){ctx.beginPath();p.forEach(([x,z],i)=>i?ctx.lineTo(x,z):ctx.moveTo(x,z))}
 function region(p,val){path(p);ctx.closePath();ctx.fillStyle='rgb('+val+',0,0)';ctx.fill()}
 region(CAMPUS.boundary,42);for(const w of water){region(w.p,196);for(const island of w.holes||[])region(island,42)}for(const v of CAMPUS.plazas)region(v.p,105);region(gateForecourt,105);for(const p of westGateLawns)region(p,42);for(const p of [...otherGateForecourts,...minorGateForecourts])region(p,105);
 for(const s of CAMPUS.sports){if(s.p){region(s.p,0);continue}ctx.fillStyle='#000';ctx.fillRect(s.x-s.w*.5,s.z-s.d*.5,s.w,s.d)}
 for(const r of [...roads,...CAMPUS.bridges]){path(r.p);ctx.lineWidth=r.w+1.9;ctx.strokeStyle=r.w<6?'rgb(105,0,0)':'rgb(8,0,0)';ctx.lineJoin='round';ctx.stroke()}
 ctx.save();ctx.lineWidth=4.95;ctx.lineCap='round';ctx.strokeStyle='rgb(105,0,0)';
 for(const walk of [statueWalk,statueAxis]){path(walk);ctx.stroke()}ctx.restore();
 for(const [i,e] of buildingEntries.entries()){if(!e.synth)continue;const w=entryWalkways[i];path([entryOffset(e,.28),...w.p]);ctx.strokeStyle='rgb(105,0,0)';ctx.lineWidth=w.pad*1.7;ctx.stroke()}
 return c;
}
function uploadWorld(store){count=store.length/10;buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,count*40,gl.STATIC_DRAW);
 surveyBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,surveyBuffer);gl.bufferData(gl.ARRAY_BUFFER,count*8,gl.STATIC_DRAW);
 let first=0;for(const [pi,page] of store.pages.entries()){const data=pi===store.pages.length-1?page.subarray(0,store.used):page;gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferSubData(gl.ARRAY_BUFFER,first*40,data);
  const offsets=new Float32Array(data.length/5);
  for(let j=0,k=0;j<data.length;j+=10,k+=2){const [x,z]=geoXZ(data[j],data[j+2]);offsets[k]=x-data[j];offsets[k+1]=z-data[j+2]}
  gl.bindBuffer(gl.ARRAY_BUFFER,surveyBuffer);gl.bufferSubData(gl.ARRAY_BUFFER,first*8,offsets);
  for(let p=0;p<data.length;p+=9600){const end=Math.min(data.length,p+9600);let x=Infinity,y=Infinity,z=Infinity,X=-Infinity,Y=-Infinity,Z=-Infinity;
   for(let j=p;j<end;j+=10){const xx=data[j]+offsets[j/5],zz=data[j+2]+offsets[j/5+1];x=Math.min(x,xx);y=Math.min(y,data[j+1]);z=Math.min(z,zz);X=Math.max(X,xx);Y=Math.max(Y,data[j+1]);Z=Math.max(Z,zz)}
   const cx=(x+X)/2,cy=(y+Y)/2,cz=(z+Z)/2;batches.push({first:first+p/10,n:(end-p)/10,x:cx,y:cy,z:cz,r:Math.hypot(X-cx,Y-cy,Z-cz)+9})
  }first+=data.length/10;
 }vertices=[];
}
function drawBatches(m){const planes=[];for(let i=0;i<3;i++)for(const k of [-1,1]){const x=m[3]+k*m[i],y=m[7]+k*m[i+4],z=m[11]+k*m[i+8],l=Math.hypot(x,y,z);planes.push([x/l,y/l,z/l,(m[15]+k*m[i+12])/l])}
 let first=0,n=0;for(const b of batches){if(planes.some(p=>p[0]*b.x+p[1]*b.y+p[2]*b.z+p[3]<-b.r)){if(n){gl.drawArrays(gl.TRIANGLES,first,n);n=0}}else{if(!n)first=b.first;n+=b.n}}if(n)gl.drawArrays(gl.TRIANGLES,first,n);
}
function makeView(eye,target,up=[0,1,0]){const trueEye=surveyPoint(eye),back=unit(sub(trueEye,surveyPoint(target))),right=unit(cross(up,back)),vertical=cross(back,right);
 return {eye,right,vertical,f:back.map(v=>-v),matrix:[right[0],vertical[0],back[0],0,right[1],vertical[1],back[1],0,right[2],vertical[2],back[2],0,-dot(right,trueEye),-dot(vertical,trueEye),-dot(back,trueEye),1]};
}
function setBasis(l,v){gl.uniform3fv(l.cameraRight,v.right);gl.uniform3fv(l.cameraUp,v.vertical)}
function setupSun(){const target=[526,0,835],v=makeView([46,870,495],target),radius=755,ortho=[1/radius,0,0,0,0,1/radius,0,0,0,0,-2/2500,0,0,0,-1,1];sunVP=matMul(ortho,v.matrix);
 gl.bindFramebuffer(gl.FRAMEBUFFER,shadowTarget.f);gl.viewport(0,0,shadowTarget.w,shadowTarget.h);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(depthProgram);bindGeometry(buffer);
 gl.uniformMatrix4fv(depthLoc.vp,false,sunVP);gl.uniformMatrix4fv(depthLoc.model,false,identity4);gl.uniform1i(depthLoc.foliage,1);setBasis(depthLoc,v);gl.drawArrays(gl.TRIANGLES,0,count);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}
function initGL(){
 gl=scene.getContext('webgl',{antialias:true,alpha:true,powerPreference:'high-performance'});if(!gl)return false;
 const names=['pos','norm','color','material','fitted'];program=gpuProgram(sceneVertex,sceneFragment,names);depthProgram=gpuProgram(sceneVertex,depthFragment,names);
 skyProgram=gpuProgram('attribute vec2 pos;varying vec2 uv;void main(){uv=pos;gl_Position=vec4(pos,.999,1.);}',
  'precision highp float;varying vec2 uv;uniform vec3 forward,cameraRight,cameraUp;uniform vec2 lens;'+skyFunctions+'void main(){gl_FragColor=vec4(sky(normalize(forward+cameraRight*uv.x*lens.x+cameraUp*uv.y*lens.y)),1.);}', ['pos']);
 loc=uniforms(program,'vp model cameraRight cameraUp eye actor walking ghostAvatar mirrorType mirrorVP clockTime sunVP clipPlane doorCut doorSize ground groundMask foliage skyMap shadowMap mirrorMap wireMesh shopDoor shopWell');
 depthLoc=uniforms(depthProgram,'vp model cameraRight cameraUp foliage shopDoor shopWell');skyLoc=uniforms(skyProgram,'forward cameraRight cameraUp lens skyMap');
 for(const [shader,uniform] of [[program,loc],[depthProgram,depthLoc]]){
  const stair=shopThreshold;
  gl.useProgram(shader);gl.uniform4f(uniform.shopDoor,stair.x,stair.z,stair.nx,stair.nz);
  gl.uniform2f(uniform.shopWell,bookstoreHalfWidth,bookstoreRun);
 }
 uploadWorld(vertices);initAvatar();setupRoomGPU();
 skyBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,skyBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 terrainTex=uploadTexture(0,terrain);leafTexture=uploadTexture(1,makeLeafAtlas());uploadTexture(2,maskTexture());
 wireTexture=uploadTexture(6,fenceTexture());
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
 const placeholder=document.createElement('canvas');placeholder.width=placeholder.height=1;const c=placeholder.getContext('2d');c.fillStyle='#b2cfdf';c.fillRect(0,0,1,1);skyTexture=uploadTexture(3,placeholder,false);
 const skyImg=new Image();skyImg.onload=()=>{gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,skyTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,skyImg);lastReflection=null;frameDirty=true};skyImg.src=skyImageURL;
 shadowTarget=targetTexture(2048,2048,4,true);reflectionTarget=targetTexture(640,384,5,false);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);setupSun();gl.useProgram(program);
 for(const [k,i] of Object.entries({ground:0,foliage:1,groundMask:2,skyMap:3,shadowMap:4,mirrorMap:5,wireMesh:6}))gl.uniform1i(loc[k],i);
 return true;
}
function skyPass(v,angle,aspect){gl.useProgram(skyProgram);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.bindBuffer(gl.ARRAY_BUFFER,skyBuffer);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);gl.uniform3fv(skyLoc.forward,v.f);setBasis(skyLoc,v);const h=Math.tan(angle/2);gl.uniform2f(skyLoc.lens,h*aspect,h);gl.uniform1i(skyLoc.skyMap,3);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);
}
function scenePass(v,m,angle,aspect,isWalk,type,clip){
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,wireTexture);
 gl.clearColor(.81,.86,.86,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);skyPass(v,angle,aspect);
 gl.useProgram(program);bindGeometry(buffer);gl.uniformMatrix4fv(loc.model,false,identity4);gl.uniformMatrix4fv(loc.vp,false,m);gl.uniformMatrix4fv(loc.sunVP,false,sunVP);gl.uniformMatrix4fv(loc.mirrorVP,false,reflectionVP||identity4);
 gl.uniform1f(loc.mirrorType,type);gl.uniform1f(loc.walking,isWalk?1:0);gl.uniform1f(loc.clockTime,(performance.now()/1000)%800);gl.uniform3fv(loc.eye,v.eye);gl.uniform2f(loc.actor,ghostFlight?-9999:player.x,player.z);gl.uniform4fv(loc.clipPlane,clip);setBasis(loc,v);if(isWalk)applyOuterCut(v.eye);else gl.uniform4f(loc.doorCut,0,0,0,0);drawBatches(m);
}
const lakeBounds=CAMPUS.lakes.map(l=>bounds(l.p));
function activeMirror(isWalk,eye){if(doorSession)return 0;
 const [x,y,z]=eye||[player.x,0,player.z];
 if(!isWalk&&(!eye||y>70))return 0;
 if(isWalk&&x<423&&x>158&&Math.abs(z-705)<48)return 2;
 return lakeBounds.some(b=>x>b.l-28&&x<b.r+28&&z>b.a-28&&z<b.b+28)?1:0}
let lastReflection=null,visibleMirror=0;
function drawGL(m,eye,isWalk,target,angle){const width=view.clientWidth,height=view.clientHeight,ratio=Math.min(devicePixelRatio||1,1.6);
 if(scene.width!==Math.round(width*ratio)||scene.height!==Math.round(height*ratio)){scene.width=Math.round(width*ratio);scene.height=Math.round(height*ratio)}
 const v=makeView(eye,target),aspect=width/height,type=activeMirror(isWalk,eye);
 visibleMirror=type;
 const signature=[type,...eye,...target,angle,aspect];const update=type&&(!lastReflection||signature.some((v,i)=>Math.abs(v-lastReflection[i])>.0007));
 if(update){lastReflection=signature;const axis=type===1?1:0,plane=type===1?-.08:425.46,mirror=p=>p.map((a,i)=>i===axis?2*plane-a:a);const rv=makeView(mirror(eye),mirror(target),type===1?[0,-1,0]:[0,1,0]);reflectionVP=matMul(perspective(angle,aspect,.15,5500),rv.matrix);
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,terrainTex);gl.bindFramebuffer(gl.FRAMEBUFFER,reflectionTarget.f);gl.viewport(0,0,reflectionTarget.w,reflectionTarget.h);
  scenePass(rv,reflectionVP,angle,aspect,isWalk,0,type===1?[0,1,0,.075]:[-1,0,0,plane-.16]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,reflectionTarget.t);
 }
 gl.viewport(0,0,scene.width,scene.height);scenePass(v,m,angle,aspect,isWalk,type,[0,0,0,1]);if(isWalk&&doorSession)drawRoom(m,eye);
}
