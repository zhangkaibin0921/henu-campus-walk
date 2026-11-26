// Foot altitude is absolute in flight, so releasing all controls holds height.
let ghostFlight=null;
const WALK_SPEED=1.6,RUN_SPEED=7.8;
function actorFloor(){return ghostFlight?ghostFlight.y:groundLevel(player.x,player.z)}
function landingPoint(){
 if(canWalk(player.x,player.z))return [player.x,player.z];
 for(const radius of [1,2,4,7,11,16])for(let i=0;i<20;i++){
  const a=i*Math.PI/10,x=player.x+radius*Math.cos(a),z=player.z+radius*Math.sin(a);
  if(canWalk(x,z))return [x,z];
 }
 const last=ghostFlight.safe;if(canWalk(...last))return last;
 if(doorSession){const outside=doorSession.r.e.landing;closeRoomSession();if(canWalk(...outside))return outside}
 return destinations.find(d=>canWalk(...d.spawn)).spawn;
}
function landGhost(){
 if(!ghostFlight)return;
 const [x,z]=landingPoint();player.x=x;player.z=z;ghostFlight=null;
 gaitAmount=0;runBlend=0;stridePhase=0;keys.clear();frameDirty=true;
}
function toggleGhost(){
 if(!ready||$('modal').open)return;
 if(ghostFlight)landGhost();
 else{
  if(!walking)startWalk();
  ghostFlight={y:groundLevel(player.x,player.z)+.85,safe:[player.x,player.z]};
  gaitAmount=0;runBlend=0;stridePhase=0;keys.clear();
 }
 sceneMode();scene.focus({preventScroll:true});
}
function syncGhostUI(){
 const fly=!!ghostFlight;
 view.classList.toggle('ghost',fly);$('ghostToggle').setAttribute('aria-pressed',String(fly));
 $('runToggle').textContent=fly?'加速':'奔跑';
 if(fly){$('mapTitle').textContent='幽灵漫游';$('state').textContent='幽灵模式';$('hint').textContent='WASD 平移 · 空格上升 · C 下降 · Shift 加速 · G 着陆'}
}
function ghostStep(dt){
 const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
 const side=Number(keys.has('KeyD'))-Number(keys.has('KeyA'));
 const lift=Number(keys.has('Space'))-Number(keys.has('KeyC'));
 const fast=runToggle||keys.has('ShiftLeft')||keys.has('ShiftRight');
 const length=Math.max(1,Math.hypot(f,side,lift)),s=Math.sin(player.yaw),c=Math.cos(player.yaw);
 const ux=f*s+side*c,uz=-f*c+side*s,flat=Math.hypot(ux,uz);
 if(flat){
  const a=geoXZ(player.x,player.z),b=geoXZ(player.x+ux/flat,player.z+uz/flat);
  const step=dt*(fast?20:9)/(length*1.14*Math.hypot(b[0]-a[0],b[1]-a[1]));
  player.x=clamp(player.x+ux*step,-270,1470);player.z=clamp(player.z+uz*step,-70,1670);
  const heading=Math.atan2(ux,-uz);
  avatarHeading+=Math.atan2(Math.sin(heading-avatarHeading),Math.cos(heading-avatarHeading))*(1-Math.exp(-12*dt));
 }
 const flight=ghostFlight;
 flight.y=clamp(flight.y+dt*lift*(fast?13:5.5)/length/1.14,groundLevel(player.x,player.z)+.12,190);
 if(doorSession){
  const room=doorSession.r,[x,z]=room.local(player.x,player.z);
  if(doorSession.inside&&(Math.abs(x)>room.w/2||z>room.d||z<-.18||flight.y>room.base+room.h-.12)){
   flight.safe=room.e.landing;closeRoomSession();
  }else if(!doorSession.inside&&Math.abs(x)<room.half&&z>=0&&z<.8&&flight.y<room.base+room.doorH)doorSession.inside=true;
 }
 if(canWalk(player.x,player.z))flight.safe=[player.x,player.z];
}
