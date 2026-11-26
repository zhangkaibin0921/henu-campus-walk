// Draw small, fixed world-space details after the main terrain has been prepared.
function wordWall(text,x,midY,z,width,height,color){const tile=document.createElement('canvas');tile.width=256;tile.height=52;const ctx=tile.getContext('2d');
 ctx.font='bold 42px KaiTi,STKaiti,SimSun,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,128,28,245);const bytes=ctx.getImageData(0,0,256,52).data;
 for(let row=0;row<52;row++){let first=-1;for(let j=0;j<=256;j++){const ink=j<256&&bytes[(row*256+j)*4+3]>95;if(ink&&first<0)first=j;if(!ink&&first>=0){const a=z+(first/256-.5)*width,b=z+(j/256-.5)*width,y=midY+(.5-row/52)*height,y2=y-height/52;quad([x,y,a],[x,y,b],[x,y2,b],[x,y2,a],color);first=-1}}}}
function railSegment(a,b,w,y,h,c){const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.05)return;const nx=-dz*w/(2*l),nz=dx*w/(2*l);
 extrude([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],y+h,c,c,y)}
function buildDetails(){
 for(const bridge of CAMPUS.bridges){const p=bridge.p;line(p,bridge.w+.55,'#a5ac98');line(p,bridge.w,'#c2bfae');for(let j=1;j<p.length;j++){const a=p[j-1],b=p[j],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);
 for(const sign of [-1,1]){const nx=-dz/l*bridge.w*.49*sign,nz=dx/l*bridge.w*.49*sign,u=[a[0]+nx,a[1]+nz],v=[b[0]+nx,b[1]+nz];railSegment(u,v,.23,.74,.19,'#b9b6a5');railSegment(u,v,.32,.08,.16,'#a0a799');const count=Math.ceil(l/3);for(let k=0;k<=count;k++)box(u[0]+dx*k/count,.48,u[1]+dz*k/count,.23,.96,.23,'#c1beab')}}}

 // The flag platform is marked on the university map, on the axis of Mingde Square.
 const fx=313,fz=705;
 box(fx,.13,fz,4.7,.26,5.6,'#b6b4a8');box(fx,.36,fz,4.2,.25,5.1,'#d0cabb');cyl(fx,7.65,fz,.13,14.6,'#aeb9ae',8);
 const flag=(u,v)=>[fx+.19*Math.sin(u*6)+.035,14.7-v*.99-.14*u,fz+u];for(let i=0;i<10;i++){const a=i*.35,b=a+.35;quad(flag(a,0),flag(b,0),flag(b,2.3),flag(a,2.3),'#c44738')}
 function star(u,v,r,angle){const center=flag(u,v);center[0]-=.02;for(let k=0;k<10;k++){const s=(j)=>{const t=angle+j*Math.PI/5,rr=j%2?r*.38:r,p=flag(u+rr*Math.cos(t),v+rr*Math.sin(t));p[0]-=.022;return p};tri(center,s(k),s(k+1),'#f6d474')}}
 star(.58,.58,.35,-Math.PI/2);for(const [u,v] of [[1.18,.22],[1.42,.45],[1.42,.78],[1.18,1.01]])star(u,v,.12,Math.atan2(.58-v,.58-u));
 for(const x of [251,277,346,370])for(const z of [677.5,732]){box(x,.56,z,3.3,.22,.74,'#947f66');box(x,.88,z+.31,3.3,.55,.13,'#a59172');for(const dx of [-1.1,1.1])box(x+dx,.25,z,.17,.52,.51,'#586457')}
 for(const r of CAMPUS.sports){if(r.p)continue;if(r.kind==='stadium'){const fw=r.w*.87*.6,fd=r.d*.95*.54;for(const s of [-1,1]){const gz=r.z+s*fd*.5,gw=Math.min(6.4,fw*.16);for(const end of [-1,1])box(r.x+end*gw/2,1.04,gz,.15,2.08,.15,'#eaeada');box(r.x,2.05,gz,gw+.15,.14,.14,'#f0efe5');for(let k=0;k<=10;k++)box(r.x-gw/2+k*gw/10,1.01,gz+s*.75,.045,2,.045,'#d4d7c7')}}
 }
 // Recessed rings and radial paving visually differentiate the circular square.
 paint.save();paint.translate(552,707);for(let i=0;i<3;i++){paint.beginPath();paint.ellipse(0,0,30+i*3.8,31.5+i*3.85,0,0,Math.PI*2);paint.strokeStyle='#c5bca4';paint.lineWidth=.5;paint.stroke()}for(let j=0;j<12;j++){const a=j*Math.PI/6;line([[Math.cos(a)*10,Math.sin(a)*10],[Math.cos(a)*40,Math.sin(a)*41]],.48,'#c4baa3')}paint.restore();
}
