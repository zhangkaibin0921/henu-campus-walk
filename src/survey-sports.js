 // Small square-section steel tube between arbitrary 3D endpoints. All fixtures align with court axes.
 function campusSteelTube(a,b,r,c){
  const t=unit(sub(b,a)),n=unit(cross(t,Math.abs(t[1])>.91?[1,0,0]:[0,1,0])),v=cross(t,n);
  const corners=(p)=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>p.map((x,k)=>x+r*(i*n[k]+j*v[k])));
  const u=corners(a),w=corners(b);for(let i=0;i<4;i++)quad(u[i],w[i],w[(i+1)%4],u[(i+1)%4],c);
 }

// Paint oriented courts in the existing survey coordinates. Map polygons are OSM-derived.
// The south basketball banks each contain two ranks of six north/south courts in public aerial imagery.
const surveySportPainter=(()=>{
 const fieldLine='#eaf0d8',courtLine='#e7e5d3';
 function onCanvas(points){paint.beginPath();points.forEach((p,i)=>i?paint.lineTo(...p):paint.moveTo(...p));paint.closePath()}
 function tile(points,color){onCanvas(points);paint.fillStyle=color;paint.fill()}
 function stroke(points,width,color,close=false){paint.beginPath();points.forEach((p,i)=>i?paint.lineTo(...p):paint.moveTo(...p));if(close)paint.closePath();paint.strokeStyle=color;paint.lineWidth=width;paint.lineCap='round';paint.lineJoin='round';paint.stroke()}
 function bilinear(a,b,c,d,u,v){return [(1-v)*(a[0]*(1-u)+b[0]*u)+v*(d[0]*(1-u)+c[0]*u),(1-v)*(a[1]*(1-u)+b[1]*u)+v*(d[1]*(1-u)+c[1]*u)]}
 function rectangle(p){
  // All mapped playing enclosures have four corners. Find top edge independently of winding.
  const pair=[...p].sort((a,b)=>a[1]-b[1]).slice(0,2).sort((a,b)=>a[0]-b[0]);
  const lower=[...p].sort((a,b)=>b[1]-a[1]).slice(0,2).sort((a,b)=>a[0]-b[0]);
  return (u,v)=>bilinear(pair[0],pair[1],lower[1],lower[0],u,v);
 }
 function subcourt(f,u,v,w,h){return (s,t)=>f(u+s*w,v+t*h)}
 function frame(f,u0,v0,u1,v1){return [f(u0,v0),f(u1,v0),f(u1,v1),f(u0,v1)]}
 function circle(f,u,v,rx,ry,first=0,last=Math.PI*2){
  const steps=Math.max(8,Math.ceil((last-first)*7));
  return Array.from({length:steps+1},(_,i)=>{const a=first+(last-first)*i/steps;return f(u+rx*Math.cos(a),v+ry*Math.sin(a))});
 }
 function metres(a,b){const m=geoXZ(...a),n=geoXZ(...b);return 1.14*Math.hypot(m[0]-n[0],m[1]-n[1])}
 function lift(p,y){return [p[0],y,p[1]]}
 function soccer(s){
  const outer=s.trackP,inner=s.trackInnerP,pitch=s.pitchP,field=rectangle(pitch),x=s.x,z=s.z;
  tile(outer,'#a85f4e');
  // Re-sample both rings by radial intersection; OSM has different vertex counts and start nodes.
  const hit=(p,dx,dz)=>{
    let reach=0;
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length],vx=b[0]-a[0],vz=b[1]-a[1],den=dx*vz-dz*vx;
      if(Math.abs(den)<.00001)continue;
      const ax=a[0]-x,az=a[1]-z,t=(ax*vz-az*vx)/den,u=(ax*dz-az*dx)/den;
      if(t>0&&u>=0&&u<=1)reach=Math.max(reach,t);
    }
    return reach;
  };
  const slices=144;
  const rays=Array.from({length:slices},(_,i)=>{const a=i*2*Math.PI/slices,dx=Math.cos(a),dz=Math.sin(a);return [dx,dz,hit(inner,dx,dz),hit(outer,dx,dz)]});
  const lane=(r,k)=>[x+r[0]*(r[2]+(r[3]-r[2])*k),z+r[1]*(r[2]+(r[3]-r[2])*k)];
  for(let k=1;k<=8;k++)stroke(rays.map(r=>lane(r,k/8)),.19,'#eee0cd',true);
  // The red infield apron is visible at the two goal ends; the soccer grass is its own surveyed rectangle.
  tile(inner,'#b97662');stroke(inner,.22,'#efe2ce',true);
  for(let k=0;k<10;k++)tile(frame(field,0,k/10,1,(k+1)/10),k%2?'#567f56':'#61895d');
  const ww=metres(field(0,.5),field(1,.5)),hh=metres(field(.5,0),field(.5,1)), lw=.24;
  const hx=m=>m/ww,hz=m=>m/hh;
  stroke(frame(field,.003,.003,.997,.997),lw,fieldLine,true);
  stroke([field(0,.5),field(1,.5)],lw,fieldLine);
  stroke(circle(field,.5,.5,hx(9.15),hz(9.15)),lw,fieldLine);tile(circle(field,.5,.5,hx(.31),hz(.31)),fieldLine);
  for(const side of [0,1]){
   const dir=side===0?1:-1,end=side===0?.004:.996;
   for(const [w,d] of [[40.32,16.5],[18.32,5.5]])
     stroke([field(.5-hx(w/2),end),field(.5-hx(w/2),end+dir*hz(d)),field(.5+hx(w/2),end+dir*hz(d)),field(.5+hx(w/2),end)],lw,fieldLine);
   const v=end+dir*hz(11),theta=Math.asin(5.5/9.15);
   stroke(circle(field,.5,v,hx(9.15),hz(9.15),side===0?theta:Math.PI+theta,side===0?Math.PI-theta:Math.PI*2-theta),lw,fieldLine);
   tile(circle(field,.5,v,hx(.30),hz(.30)),fieldLine);
   const a=field(.5-hx(3.66),end),b=field(.5+hx(3.66),end);
   const c=field(.5+hx(3.66),end-dir*hz(1.8)),d=field(.5-hx(3.66),end-dir*hz(1.8));
   const y=2.44/1.14;
   for(const m of [a,b])campusSteelTube(lift(m,.03),lift(m,y),.055,'#e9e9de');
   campusSteelTube(lift(a,y),lift(b,y),.06,'#faf8e8');
   for(const [lo,back] of [[a,d],[b,c]]){campusSteelTube(lift(lo,y),lift(back,y*.62),.045,'#dedfd3');campusSteelTube(lift(back,y*.62),lift(back,.03),.045,'#dedfd3')}
   campusSteelTube(lift(d,y*.62),lift(c,y*.62),.035,'#dbe2d4');
   for(let k=0;k<=24;k++){let t=k/24;const blend=(p,q)=>p.map((v,i)=>v*(1-t)+q[i]*t);const fx=blend(a,b),bx=blend(d,c);
    campusSteelTube(lift(fx,y-.04),lift(bx,y*.60),.012,'#d3dbc9');campusSteelTube(lift(bx,y*.6),lift(bx,.045),.014,'#d3dbc9')}
   for(let k=1;k<5;k++)campusSteelTube(lift(c,y*.60*k/5),lift(d,y*.60*k/5),.014,'#d3dbc9');
  }
  // Transverse start/finish line across the straight on the western side, clear of the pitch.
  const lineZ=z-10;
  for(let i=0;i<rays.length-1;i++)if(rays[i][0]<-.88 && (lane(rays[i],1)[1]-lineZ)*(lane(rays[i+1],1)[1]-lineZ)<=0){stroke([lane(rays[i],0),lane(rays[i],1)],.31,'#f1e4d1');break}
 }
 function net(f,w,type){
  const height=type==='tennis'?.914:type==='volleyball'?2.43:1.55,hy=height/1.14;
  const endA=f(0,.5),endB=f(1,.5);
  for(const p of [endA,endB])campusSteelTube(lift(p,.03),lift(p,hy+.12),.053,'#63786e');
  const mid=f(.5,.5);
  campusSteelTube(lift(endA,hy+.045),lift(mid,hy-.06),.029,'#f3eee0');campusSteelTube(lift(mid,hy-.06),lift(endB,hy+.045),.029,'#f3eee0');
  const bottom=type==='tennis'?.10:hy-.74;
  for(let i=0;i<=Math.round(w/.52);i++){
    const t=i/Math.round(w/.52),p=f(t,.5),y=hy-.065*(1-Math.abs(t*2-1));
    campusSteelTube(lift(p,bottom),lift(p,y),.010,'#5b6c68');
  }
  for(let j=0;j<3;j++){const h=bottom+j*(hy-bottom)/3;campusSteelTube(lift(endA,h),lift(endB,h),.012,'#687975')}
 }
 function netcourt(f,type,playingColor){
  const w=metres(f(0,.5),f(1,.5)),h=metres(f(.5,0),f(.5,1));
  const standard=type==='tennis'?[10.97,23.77]:type==='badminton'?[6.10,13.40]:[9,18];
  const sx=Math.min(.90,standard[0]/w),sz=Math.min(.91,standard[1]/h);const play=subcourt(f,(1-sx)/2,(1-sz)/2,sx,sz);
  tile(frame(play,0,0,1,1),playingColor);
  courtStripe(frame(play,0,0,1,1),true);
  if(type==='tennis'){
    for(const x of [.125,.875])courtStripe([play(x,0),play(x,1)]);
    for(const y of [.231,.769])courtStripe([play(.125,y),play(.875,y)]);
    courtStripe([play(.5,.231),play(.5,.769)]);
  }else if(type==='volleyball'){
    for(const y of [1/3,.5,2/3])courtStripe([play(0,y),play(1,y)]);
  }else{
    for(const y of [.06,.35,.65,.94])courtStripe([play(0,y),play(1,y)]);
    for(const x of [.075,.925])courtStripe([play(x,0),play(x,1)]);
    courtStripe([play(.5,0),play(.5,.35)]);courtStripe([play(.5,.65),play(.5,1)]);
  }
  net(play,standard[0],type);
 }
 function courtStripe(points,closed=false){
  const p=points.slice();
  if(metres(p[0],p[p.length-1])<.02){p.pop();closed=true}
  stroke(p,.095,courtLine,closed);
  // Painted lines on the terrain atlas are less than one texel wide at court scale.
  // A narrow mesh keeps the markings sharp at player height.
  const normal=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return [-dz/l,dx/l]};
  const sides=p.map((q,i)=>{
    const last=p.length-1,before=i>0||closed?normal(p[(i+last)%p.length],q):normal(q,p[1]);
    const after=i<last||closed?normal(q,p[(i+1)%p.length]):before;
    const w=.041/Math.max(.45,1+before[0]*after[0]+before[1]*after[1]);
    const x=(before[0]+after[0])*w,z=(before[1]+after[1])*w;
    return [[q[0]-x,-.048,q[1]-z],[q[0]+x,-.048,q[1]+z]];
  });
  for(let j=0;j<(closed?p.length:p.length-1);j++){
    const a=sides[j],b=sides[(j+1)%p.length];quad(a[0],a[1],b[1],b[0],'#e4e2d4');
  }
 }
 function baskets(f,northBank,plain){
  const w=metres(f(0,.5),f(1,.5)),h=metres(f(.5,0),f(.5,1));
  const sw=Math.min(.91,15/w),sh=Math.min(.92,28/h),play=subcourt(f,(1-sw)/2,(1-sh)/2,sw,sh);
  tile(frame(play,0,0,1,1),plain?'#92938e':northBank?'#50b1cc':'#528773');courtStripe(frame(play,0,0,1,1),true);
  courtStripe([play(0,.5),play(1,.5)]);const sx=1/(w*sw),sz=1/(h*sh);
  if(!plain)tile(circle(play,.5,.5,1.8*sx,1.8*sz),'#bc7975');
  courtStripe(circle(play,.5,.5,1.8*sx,1.8*sz));
  for(const side of [0,1]){
    const dir=1-2*side,v=y=>side+dir*y*sz,end=play(.5,v(.96)),base=play(.5,v(-.80));
    if(!plain)tile(frame(play,.5-2.45*sx,side,.5+2.45*sx,v(5.8)),northBank?'#537f6b':'#bf7971');
    courtStripe(frame(play,.5-2.45*sx,side,.5+2.45*sx,v(5.8)),true);
    const freeThrowArc=circle(play,.5,v(5.8),1.8*sx,1.8*sz,side?Math.PI:0,side?2*Math.PI:Math.PI);
    if(northBank&&!plain)tile(freeThrowArc,'#bc7975');
    courtStripe(freeThrowArc);
    const theta=Math.acos(Math.min(1,(w*sw/2-.9)/6.75)),begin=side?Math.PI+theta:theta,finish=side?2*Math.PI-theta:Math.PI-theta;
    const arc=circle(play,.5,v(1.575),6.75*sx,6.75*sz,begin,finish);
    courtStripe([play(.5+Math.cos(begin)*6.75*sx,side),...arc,play(.5+Math.cos(finish)*6.75*sx,side)]);
    campusSteelTube(lift(base,.03),lift(base,3.83),.095,'#c3c4b5');
    obstacle(rectPoints(base[0],base[1],.20,.20));
    campusSteelTube(lift(base,2.72),lift(end,2.61),.073,'#a7aa9c');
    const crown=s=>play(.5+s*.42*sx,v(-.80));
    campusSteelTube(lift(crown(-1),3.82),lift(crown(1),3.82),.074,'#a4a79b');
    const ba=play(.5-.9*sx,v(.96)),bb=play(.5+.9*sx,v(.96));
    withMaterial(14,()=>quad(lift(ba,2.5),lift(bb,2.5),lift(bb,3.47),lift(ba,3.47),'#e0d7b6'));
    for(const [p,y,q,z] of [[ba,2.5,bb,2.5],[ba,3.47,bb,3.47],[ba,2.5,ba,3.47],[bb,2.5,bb,3.47]])
      campusSteelTube(lift(p,y),lift(q,z),.025,'#8b9b92');
    for(const s of [-1,1]){
      campusSteelTube(lift(crown(s),3.82),lift(play(.5+s*.84*sx,v(.96)),3.40),.026,'#959889');
      campusSteelTube(lift(base,2.80),lift(play(.5+s*.84*sx,v(.96)),2.53),.024,'#a1a395');
      const u=.5+s*.28*sx;
      campusSteelTube(lift(play(u,v(.99)),2.72),lift(play(u,v(.99)),3.09),.018,'#eff0df');
    }
    for(const y of [2.72,3.09])campusSteelTube(lift(play(.5-.28*sx,v(.99)),y),lift(play(.5+.28*sx,v(.99)),y),.018,'#eff0df');
    // The target rectangle is faintly visible through the light board from behind.
    const rear=(x,y)=>lift(play(.5+x*sx,v(.939)),y);
    for(const x of [-.28,.28])campusSteelTube(rear(x,2.72),rear(x,3.09),.016,'#b2ab8f');
    for(const y of [2.72,3.09])campusSteelTube(rear(-.28,y),rear(.28,y),.016,'#b2ab8f');
    const rimY=3.05/1.14;
    campusSteelTube(lift(play(.5,v(.97)),rimY),lift(play(.5,v(1.38)),rimY),.042,'#a56845');
    const ring=circle(play,.5,v(1.575),.225*sx,.225*sz);
    for(let j=1;j<ring.length;j++)campusSteelTube(lift(ring[j-1],3.05/1.14),lift(ring[j],3.05/1.14),.022,'#b36e48');
    const cord=(k,r,h)=>lift(play(.5+Math.cos(k*Math.PI/5)*r*sx,v(1.575+Math.sin(k*Math.PI/5)*r)),rimY-h);
    for(let j=0;j<10;j++){
      const knot=cord(j+.5,.18,.14);
      campusSteelTube(cord(j,.225,0),knot,.009,'#d9dccc');
      campusSteelTube(cord(j+1,.225,0),knot,.009,'#d9dccc');
      campusSteelTube(knot,cord(j,.14,.32),.009,'#d9dccc');
      campusSteelTube(knot,cord(j+1,.14,.32),.009,'#d9dccc');
    }
  }
 }
 return function(s){
   const plain=s.kind==='basketball'&&!s.p;
   const outline=s.p||(plain?rectPoints(s.x,s.z,s.w,s.d):null);
   if(!outline||outline.length<3)return false;
   paint.save();
   if(s.kind==='stadium'&&s.pitchP&&s.trackInnerP){soccer(s);paint.restore();return true}
   if(!['tennis','volleyball','badminton','basketball'].includes(s.kind)){paint.restore();return false}
   const f=rectangle(outline),w=metres(f(0,.5),f(1,.5)),h=metres(f(.5,0),f(.5,1));
   const redApron=s.kind==='basketball'&&s.p&&s.z>1040||s.kind==='volleyball'&&s.z>1052;
   const apron=plain?'#92938e':redApron?'#bf7971':s.kind==='tennis'?'#92a385':'#789184';
   tile(outline,apron);
   if(s.kind==='basketball'){
     const columns=Math.max(1,Math.round(w/21.2)),rows=Math.max(1,Math.round(h/36.4));
     for(let col=0;col<columns;col++)for(let row=0;row<rows;row++)baskets(subcourt(f,col/columns,row/rows,1/columns,1/rows),s.z<1040,plain);
   }else{
     const columns=s.kind==='volleyball'?Math.max(1,Math.round(w/16.3)):s.kind==='badminton'?Math.max(1,Math.round(w/10.8)):1;
     const playingColor=s.kind==='tennis'?'#518799':redApron?'#548977':s.kind==='volleyball'?'#59b1c8':'#6aafbb';
     for(let col=0;col<columns;col++)netcourt(subcourt(f,col/columns,0,1/columns,1),s.kind,playingColor);
   }
   paint.restore();return true;
 }
})();
function paintSurveySport(s){return surveySportPainter(s)}
// The 00:23 overhead shot shows the pale cross aisle continuing west through
// the tennis banks. The gaps between the surveyed polygons set its alignment.
function paintSouthCourtAisles(){
 const alleys=[
  {p:[[628,1048.3],[649,1048.6],[666.8,1048.9],[672,1050.7],[747,1050.8],[775.2,1050.7]],w:3.4},
  {p:[[668.7,986],[667.1,1048.9],[666.6,1080],[666.7,1114]],w:2.5},
  {p:[[778.5,985],[776.2,1028],[775.2,1050.7],[773.6,1094]],w:2.6}
 ];
 for(const {p,w} of alleys){
  line(p,w+.34,'#98978b');line(p,w,'#c8bfb5');
 }
}
function campusRoundTube(a,b,r,color,sides=4){
 const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.93?[1,0,0]:[0,1,0])),v=cross(axis,u);
 const ring=(p,i)=>p.map((q,k)=>q+r*(Math.cos(i*2*Math.PI/sides)*u[k]+Math.sin(i*2*Math.PI/sides)*v[k]));
 for(let j=0;j<sides;j++)quad(ring(a,j),ring(a,j+1),ring(b,j+1),ring(b,j),color);
}

// Local dimensions are in metres. The plaza outline is from the campus plan;
// Fixture counts and placement within the yard are approximate.
const southFitness=(()=>{
 const x=607,z=1048.4,ground=-.08,origin=geoXZ(x,z);
 const metresAt=(a,b)=>1.14*Math.hypot(a[0]-b[0],a[1]-b[1]);
 const sx=metresAt(geoXZ(x+1,z),origin),sz=metresAt(geoXZ(x,z+1),origin);
 const point=(u,v)=>[x+u/sx,z+v/sz];
 const pos=(u,y,v)=>[x+u/sx,ground+y/1.14,z+v/sz];
 const footprint=(u,v,w,d)=>rectPoints(x+u/sx,z+v/sz,w/sx,d/sz);
 const blue='#287989',yellow='#e1aa50',grip='#364e50',metal='#adb8b0';
 const beam=(u,y,v,w,h,d,c)=>box(...pos(u,y,v),w/sx,h/1.14,d/sz,c);
 const disc=(u,y,v,r,h,c)=>cyl(...pos(u,y,v),r/1.14,h/1.14,c,24);
 const tube=(a,b,r,c)=>campusRoundTube(pos(...a),pos(...b),r/1.14,c,8);
 function post(u,v,h){
  disc(u,.036,v,.14,.072,metal);disc(u,h/2,v,.063,h,blue);disc(u,h,v,.075,.055,yellow);
 }
 function walker(u,v){
  for(const side of [-1,1]){
   const leg=u+side*.61;post(leg,v,1.32);
   tube([leg,1.14,v],[leg,.98,v+.36],.042,blue);
   const pedal=u+side*.29,offset=side*.17;
   tube([leg,.98,v+.36],[pedal,.98,v+.36],.042,metal);
   tube([pedal,.98,v+.36],[pedal,.23,v+offset],.038,yellow);
   beam(pedal,.21,v+offset,.22,.065,.47,yellow);
   for(let j=-2;j<=2;j++)beam(pedal,.248,v+offset+j*.077,.17,.013,.022,grip);
  }
  tube([u-.61,1.32,v],[u+.61,1.32,v],.043,yellow);
  tube([u-.34,1.32,v],[u+.34,1.32,v],.050,grip);
  obstacle(footprint(u,v+.10,1.38,.89));
 }
 function shoulderWheels(u,v){
  post(u,v,1.54);
  for(const side of [-1,1]){
   const cx=u+side*.45;
   tube([u,1.20,v],[cx,1.45,v],.048,blue);tube([cx,1.45,v],[cx,1.45,v+.24],.052,metal);
   const rim=i=>[cx+.34*Math.cos(i*Math.PI/12),1.45+.34*Math.sin(i*Math.PI/12),v+.24];
   for(let i=0;i<24;i++)tube(rim(i),rim(i+1),.023,yellow);
   for(const i of [0,8,16])tube([cx,1.45,v+.24],rim(i),.018,yellow);
   tube(rim(8),[rim(8)[0],rim(8)[1],v+.36],.026,grip);
  }
  obstacle(footprint(u,v+.14,1.65,.49));
 }
 function waistTwister(u,v){
  post(u,v,1.16);
  for(const side of [-1,1]){
   const pad=u+side*.64;
   tube([u,.13,v],[pad,.13,v],.074,blue);disc(pad,.16,v,.105,.21,blue);
   disc(pad,.29,v,.255,.075,yellow);disc(pad,.335,v,.214,.022,grip);
   tube([u,1.12,v],[u+side*.28,1.12,v],.043,yellow);
  }
  obstacle(footprint(u,v,1.86,.56));
 }
 function parallelBars(u,v){
  for(const side of [-1,1]){
   const rail=u+side*.30;
   for(const end of [-1,1])post(rail,v+end*.80,1.12);
   tube([rail,1.14,v-1.04],[rail,1.14,v+1.04],.035,yellow);
  }
  obstacle(footprint(u,v,.75,2.08));
 }
 function legPress(u,v){
  post(u,v-.56,1.30);
  tube([u,.28,v-.54],[u,.26,v+.48],.078,blue);
  tube([u,.26,v+.48],[u,.54,v+.55],.061,blue);
  beam(u,.55,v+.50,.46,.085,.42,yellow);
  tube([u,.55,v+.66],[u,.94,v+.82],.055,blue);
  beam(u,.87,v+.79,.43,.28,.08,yellow);
  for(const side of [-1,1]){
   const leg=u+side*.21;
   tube([u,1.08,v-.56],[leg,.45,v-.27],.045,metal);
   beam(leg,.44,v-.25,.18,.055,.24,grip);
  }
  obstacle(footprint(u,v+.08,.60,1.53));
 }
 function ladder(u,v){
  for(const side of [-1,1]){
   const rail=u+side*.43;
   for(const end of [-1,1])post(rail,v+end*1.2,2.18);
   tube([rail,2.18,v-1.20],[rail,2.18,v+1.20],.042,blue);
  }
  for(let j=-3;j<=3;j++)tube([u-.43,2.18,v+j*.36],[u+.43,2.18,v+j*.36],.026,yellow);
  for(const end of [-1,1]){
   for(const h of [.48,.86,1.24])tube([u-.43,h,v+end*1.2],[u+.43,h,v+end*1.2],.026,yellow);
   obstacle(footprint(u,v+end*1.2,1,.17));
  }
 }
 function table(u,v){
  // The net projects beyond the sidelines and leaves the painted centre line visible.
  const top=.76,net=.1525;
  for(const end of [-1,1]){
   const cross=v+end*.86;
   for(const side of [-1,1]){
    const leg=u+side*.52;beam(leg,.035,cross,.19,.07,.24,'#9daba4');
    tube([leg,.06,cross],[leg,.68,cross],.048,blue);
    tube([leg,.16,cross],[leg,.64,v+end*.34],.028,blue);
   }
   tube([u-.52,.49,cross],[u+.52,.49,cross],.032,blue);
  }
  beam(u,.707,v,1.525,.10,2.74,'#406260');beam(u,top-.009,v,1.525,.018,2.74,'#427f83');
  for(const s of [-1,1]){
   beam(u+s*.7525,top+.002,v,.02,.004,2.74,'#edeedc');
   beam(u,top+.002,v+s*1.36,1.525,.004,.02,'#edeedc');
   tube([u+s*.912,top-.08,v],[u+s*.912,top+net+.018,v],.019,grip);
   beam(u+s*.823,top-.048,v,.18,.036,.038,metal);
  }
  beam(u,top+.002,v,.008,.004,2.70,'#e6ebd9');
  for(let i=-21;i<=21;i++)beam(u+i*.042,top+net/2,v,.007,net,.007,grip);
  for(let j=0;j<=4;j++)beam(u,top+net*j/4,v,1.824,.007,.008,grip);
  beam(u,top+net,v,1.824,.016,.017,'#f1eddc');
  obstacle(footprint(u,v,1.525,2.74));
 }
 function build(){
  fill(footprint(-4.2,-5.1,23,9.4),'#9daea3');
  fill(footprint(-4.55,7.3,22.5,14.4),'#b7b9ac');
  const stations=[parallelBars,legPress,walker,shoulderWheels,waistTwister,ladder];
  const columns=[-12.85,-9.4,-5.65,-2.35,1.05,4.7];
  withMaterial(5,()=>columns.forEach((u,i)=>{
   stations[i](u,-2.65);
   stations[(i+3)%stations.length](u,-7.25);
  }));
  for(const u of [-12.8,-7.3,-1.8,3.7])for(const v of [3.4,11.2])table(u,v);
 }
 return {point,build};
})();
// Tree rows along the outside of the two banks can be read in the court aerial.
// Where a path crosses a strip, keep the path clear.
function plantCourtMargins(){
 const gates=courtFenceLayout().gates;
 for(const s of CAMPUS.sports.filter(s=>s.kind==='basketball'&&s.p&&s.z>980)){
  for(let i=0;i<s.p.length;i++){
   const a=s.p[i],b=s.p[(i+1)%s.p.length],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
   const n=Math.max(1,Math.round(length/10.5));
   const side=Math.sign((a[0]-s.x)*dz-(a[1]-s.z)*dx);
   const ox=side*dz*2.1/length,oz=-side*dx*2.1/length;
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,x=a[0]+dx*t+ox,z=a[1]+dz*t+oz;
    if(gates.some(g=>strokeNear(x,z,g,4)))continue;
    if(roads.some(r=>strokeNear(x,z,r.p,r.w*.5+.9))||nearBuilding(x,z,1.3)||trees.some(q=>Math.hypot(x-q[0],z-q[1])<5.3))continue;
    detailedTree(x,z,4.9+.8*Math.sin(12*t+i),'broadleaf');
   }
  }
 }
}
