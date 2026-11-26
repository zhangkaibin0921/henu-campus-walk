// Rigid character parts are uploaded once. Each joint then gets a pose matrix.
const avatarParts=[];
let avatarBuffer,avatarHeading=0,stridePhase=0,gaitAmount=0,runBlend=0;
const identity4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function joint(x,y,z,rx=0,yaw=0){
 const c=Math.cos(rx),s=Math.sin(rx),a=Math.cos(yaw),b=Math.sin(yaw);
 return [a,0,b,0,-b*s,c,a*s,0,-b*c,-s,a*c,0,x,y,z,1];
}
function initAvatar(){
 const cream='#ffe6b8',green='#589b8b',ink='#59665e',pants='#526d82',skin='#ffd6b5';
 function oval(x,y,z,w,h,d,color){
  const at=(i,j)=>{const a=i*Math.PI/10,b=j*Math.PI/10;return [x+w*Math.sin(a)*Math.cos(b),y+h*Math.cos(a),z+d*Math.sin(a)*Math.sin(b)]};
  for(let i=0;i<10;i++)for(let j=0;j<20;j++){
   const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),e=at(i,j+1);
   const emit=p=>vertex(p,unit([(p[0]-x)/(w*w),(p[1]-y)/(h*h),(p[2]-z)/(d*d)]),rgb(color));
   if(i>0){emit(a);emit(e);emit(c)}if(i<9){emit(a);emit(c);emit(b)}
  }
 }
 // Sections are [height, half-width, half-depth, centre Z], in local joint space.
 function loft(sections,color,sides=10){
  const rings=sections.map(([y,w,d,z=0])=>Array.from({length:sides},(_,i)=>{
   const a=(i+.5)*2*Math.PI/sides;return [w*Math.cos(a),y,z+d*Math.sin(a)];
  }));
  for(let j=1;j<rings.length;j++)for(let i=0;i<sides;i++){
   const k=(i+1)%sides;quad(rings[j-1][i],rings[j][i],rings[j][k],rings[j-1][k],color);
  }
  const first=rings[0],last=rings[rings.length-1];
  for(let i=1;i<sides-1;i++){tri(first[0],first[i],first[i+1],color);tri(last[0],last[i+1],last[i],color)}
 }
 function part(name,build){const first=vertices.length/10;build();avatarParts.push({name,first,length:vertices.length/10-first})}
 part('body',()=>{
  oval(0,.19,0,.248,.249,.187,cream);
  oval(0,.38,.014,.165,.083,.147,green);
  oval(0,.105,-.158,.114,.064,.031,'#f0bd86');
  for(const s of [-1,1]){
   oval(s*.128,.262,-.128,.023,.11,.026,'#ca936b');
   oval(s*.113,.298,-.156,.014,.043,.014,'#fff5d9');
  }
  oval(0,.20,.163,.162,.168,.094,'#bd8559');
  for(const s of [-1,1])oval(s*.094,.331,.211,.044,.047,.025,'#dba36e');
  oval(0,.233,.25,.103,.077,.031,'#eac18c');
  for(const s of [-1,1])oval(s*.043,.244,.278,.009,.011,.006,'#493c38');
  oval(0,.222,.282,.015,.01,.006,'#70513c');
  loft([[.37,.105,.074,.077],[.438,.153,.098,.056],[.491,.126,.091,.038]],green);
 });
 part('head',()=>{
  cyl(0,-.039,0,.057,.13,skin,10);
  oval(0,.17,0,.222,.202,.179,skin);
  const hair='#694836';
  oval(0,.21,.047,.224,.198,.163,hair);
  for(const s of [-1,1]){
   oval(s*.212,.145,-.008,.032,.046,.036,skin);
   oval(s*.194,.195,-.064,.034,.073,.053,hair);
   oval(s*.083,.161,-.166,.025,.034,.017,'#433539');
   oval(s*.083-.006,.174,-.18,.008,.01,.004,'#fff8e9');
   oval(s*.137,.111,-.131,.031,.014,.009,'#edaa98');
  }
  oval(0,.117,-.177,.018,.013,.013,'#f1b294');
  for(let i=-3;i<=3;i++)oval(i*.007,.083+i*i*.00085,-.161,.006,.004,.005,'#a16a60');
  for(let i=-2;i<=2;i++)oval(i*.066,.259+.011*Math.abs(i),-.133+.014*i*i,.055,.043+(i===0?.018:0),.033,hair);
  oval(0,.326,.012,.236,.143,.194,green);
  loft([[.267,.230,.193,.01],[.274,.241,.201,.01],[.307,.239,.198,.01],[.317,.23,.19,.01]],'#86bfab',28);
  for(const s of [-1,1]){
   oval(s*.16,.433,.012,.064,.065,.041,green);
   oval(s*.16,.438,-.022,.032,.033,.009,'#a8d7bd');
  }
 });
 for(const side of [-1,1]){
  part('thigh'+side,()=>oval(0,-.105,0,.105,.157,.108,pants));
  part('shin'+side,()=>oval(0,-.089,0,.081,.132,.089,pants));
  part('foot'+side,()=>{
   oval(0,-.03,-.047,.103,.045,.154,'#fff0d2');
   oval(0,0,-.05,.102,.066,.15,green);
   oval(0,.054,-.069,.054,.012,.034,'#efddb9');
  });
  part('upperArm'+side,()=>oval(side*.015,-.064,0,.087,.129,.089,cream));
  part('forearm'+side,()=>{
   oval(0,-.045,0,.069,.103,.072,cream);
   oval(0,-.125,-.008,.063,.039,.061,green);
   oval(0,-.169,-.016,.057,.061,.054,skin);
  });
 }
 avatarBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,avatarBuffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);vertices=[];
}
function drawAvatar(){
 const swing=Math.sin(stridePhase),amount=gaitAmount,run=runBlend;
 // Anchor the lower shoe to the terrain through the contact phase of each stride.
 const legs=new Map();let lowest=Infinity;
 for(const side of [-1,1]){
  const step=swing*side,hip=ghostFlight?.10+side*.045:amount*step*(.52+.29*run);
  const knee=ghostFlight?-.24-side*.06:-amount*(.10+.73*Math.max(0,-step))*(1+.50*run);
  const ankle=-.72*(hip+knee),footTilt=hip+knee+ankle;
  const heel=-.213*Math.cos(hip)-.185*Math.cos(hip+knee)-.075*Math.cos(footTilt);
  lowest=Math.min(lowest,heel+Math.min(-.10*Math.sin(footTilt),.175*Math.sin(footTilt)));
  legs.set(side,{hip,knee,ankle});
 }
 const flight=amount*run*.054*Math.max(0,Math.abs(swing)*2-1);
 const root=joint(player.x,actorFloor()+.003-lowest+flight,player.z,0,avatarHeading);
 const sway=amount*Math.cos(stridePhase);
 const torso=matMul(root,joint(.023*sway,0,0,-amount*(.035+.13*run),sway*.105));
 const poses={body:torso,head:matMul(torso,joint(0,.417,-.014,amount*(.055*run+.035*Math.cos(2*stridePhase)),-sway*.07))};
 for(let i=0;i<12;i++)poses.head[i]*=1.33;
 for(const side of [-1,1]){
  const step=swing*side,{hip,knee,ankle}=legs.get(side);
  const thigh=matMul(root,joint(side*.104,0,0,hip));
  const shin=matMul(thigh,joint(0,-.213,0,knee));
  poses['thigh'+side]=thigh;poses['shin'+side]=shin;
  poses['foot'+side]=matMul(shin,joint(0,-.185,0,ankle));
  const arm=matMul(torso,joint(side*.223,.329,0,-amount*step*(.42+.40*run)));
  poses['upperArm'+side]=arm;poses['forearm'+side]=matMul(arm,joint(side*.015,-.145,0,-.16-amount*(.18+.55*run)+amount*.14*Math.cos(stridePhase)*side));
 }
 bindGeometry(avatarBuffer);
 if(ghostFlight){gl.uniform1f(loc.ghostAvatar,1);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}
 for(const part of avatarParts){gl.uniformMatrix4fv(loc.model,false,poses[part.name]);gl.drawArrays(gl.TRIANGLES,part.first,part.length)}
 if(ghostFlight){gl.disable(gl.BLEND);gl.uniform1f(loc.ghostAvatar,0)}
}
function chaseCamera(){
 const forward=[Math.sin(player.yaw),-Math.cos(player.yaw)],tilt=clamp(.23-player.pitch,-.12,1.03);
 const distance=4.1,reach=Math.cos(tilt)*distance;
 let arm=reach;
 // Keep the camera on the player's side of walls, even in narrow passages.
 for(let d=.18;!ghostFlight&&d<reach+.18;d+=.18){
  const x=player.x-forward[0]*d,z=player.z-forward[1]*d;
  const roomFree=roomCollision(x,z,.20);if(roomFree===false||roomFree===null&&nearBuilding(x,z,.22)){
   arm=Math.max(0,d-.26);break;
  }
 }
 const eye=[player.x-forward[0]*arm,actorFloor()+Math.max(.38,1.42+Math.tan(tilt)*arm),player.z-forward[1]*arm];
 eye[1]=Math.max(eye[1],groundLevel(eye[0],eye[2])+.28);
 if(!ghostFlight&&(zengHall.insidePlan(eye[0],eye[2])||zengHall.insidePlan(player.x,player.z)))eye[1]=Math.min(eye[1],zengHall.clear-.55);
 if(!ghostFlight&&(southThird.under(eye[0],eye[2])||southThird.under(player.x,player.z)))eye[1]=Math.min(eye[1],southThird.floor-.35);
 if(!ghostFlight&&bookstoreOutsideFloor(eye[0],eye[2])!==null)eye[1]=Math.min(eye[1],bookstoreClearHeight-.18);
 if(!ghostFlight&&(computingComplex.covered(eye[0],eye[2])||computingComplex.covered(player.x,player.z)))eye[1]=Math.min(eye[1],computingComplex.passage.clear-.38);
 if(doorSession?.inside&&!ghostFlight)eye[1]=Math.min(eye[1],doorSession.r.base+doorSession.r.h-.25);
 const target=[player.x+forward[0]*1.8,actorFloor()+1.46+Math.sin(player.pitch)*1.7,player.z+forward[1]*1.8];
 return {eye,target,showBody:arm>.48};
}
