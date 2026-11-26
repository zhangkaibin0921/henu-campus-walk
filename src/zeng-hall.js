// The mapped road crosses the long building nearly at right angles. Both the
// render and collision use this road as their datum so future survey shifts
// do not leave the visible opening and the walkable opening out of alignment.
const zengHall=(()=>{
 const b=CAMPUS.buildings.find(b=>b.name==='曾宪梓楼');
 const road=CAMPUS.roads.find(r=>r.osm==='w1381330379'),[a,q]=road.p;
 const length=Math.hypot(q[0]-a[0],q[1]-a[1]),dx=(q[0]-a[0])/length,dz=(q[1]-a[1])/length;
 const center=bounds(b.p),dist=(center.x-a[0])*dx+(center.z-a[1])*dz;
 const ox=a[0]+dist*dx,oz=a[1]+dist*dz;
 const f=academicModels.frame(ox,oz,Math.atan2(dx,-dz)),clear=4.58,deck=4.97;
 const point=(u,v)=>{const p=f.pos(u,0,v);return [p[0],p[2]]};
 const local=(x,z)=>[-dz*(x-ox)+dx*(z-oz),-dx*(x-ox)-dz*(z-oz)];
 const insidePlan=(x,z)=>x>=center.l&&x<=center.r&&z>=center.a&&z<=center.b&&inside(x,z,b.p);
 function solid(u,v,w,d,h,color){
  f.block(u,h/2,v,w,h,d,color);
  obstacle([[u-w/2,v-d/2],[u+w/2,v-d/2],[u+w/2,v+d/2],[u-w/2,v+d/2]].map(([x,z])=>point(x,z)));
 }
 function build(){
  paint.save();polyPath(b.p);paint.clip();fill(b.p,'#cbc7ba');
  for(let u=-56;u<=56;u+=2.2)line([point(u,-12),point(u,12)],.05,'#aaa998');
  for(let v=-12;v<=12;v+=1.2)line([point(-55,v),point(55,v)],.05,'#aaa998');
  line(road.p,road.w+2.4,'#dedccd');line(road.p,road.w,'#979c98');paint.restore();
  extrude(b.p,b.h,'#c3b6a4','#aaa89f',deck,false);
  extrude(b.p,deck,'#e0dcd1','#c5bfb0',clear);
  extrude(b.p,b.h+.28,'#dfdacc','#b0ada2',b.h);
  // Triangulate the actual plan at soffit level; the central transverse beams
  // and the lower faces of the galleries can be seen when looking up.
  const underside=b.p.slice();
  if(underside.reduce((s,v,i)=>s+v[0]*underside[(i+1)%underside.length][1]-v[1]*underside[(i+1)%underside.length][0],0)<0)underside.reverse();
  withMaterial(4,()=>roof(underside,clear,'#bcbbae',true));
  const windows=['#82999d','#91a3a4','#798e95'];
  for(let i=0;i<b.p.length;i++){
   const p=b.p[i],q=b.p[(i+1)%b.p.length],len=Math.hypot(q[0]-p[0],q[1]-p[1]);
   if(len<3.4)continue;
   const wall=academicModels.frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));
   const sign=inside(...pointOnEdge(.50,.18),b.p)?-1:1;
   function pointOnEdge(t,v){const s=wall.pos(len*t,0,v);return [s[0],s[2]]}
   const bays=Math.max(1,Math.round(len/3.65)),pitch=len/bays;
   for(let floor=0;floor<4;floor++){
    const y=deck+.68+floor*(b.h-deck)/4;
    for(let j=0;j<bays;j++){
     const u=(j+.5)*pitch,w=pitch*.66,v=sign*.083;
     withMaterial(3,()=>wall.face(u-w/2,u+w/2,y,y+1.84,v,windows[(j+floor)%3],sign));
     withMaterial(5,()=>{
      wall.block(u,y+.92,v+sign*.04,.068,1.84,.063,'#bdc4bf');
      wall.block(u,y+1.34,v+sign*.04,w,.067,.064,'#b8bfba');
     });
    }
    wall.block(len/2,y-.12,sign*.07,len,.16,.20,'#d7d2c5');
   }
  }
  withMaterial(4,()=>{
   // End rooms are set back behind the columns. The west-side service hall
   // has a documented address on this floor; its precise door bay is inferred.
   solid(-34.2,-.40,29.0,8.25,clear,'#d1cbbc');
   solid(34.2,-.40,28.8,8.25,clear,'#d1cbbc');
   for(const u of [-48,-40,-32,-24,-16,-8,8,16,24,32,40,48]){
    for(const v of [-5.75,4.80]){
     solid(u,v,.68,.70,clear,'#d7d2c6');
     f.block(u,.22,v,.77,.44,.79,'#a9a89d');
    }
    f.block(u,clear-.16,-.47,.77,.32,11.6,'#bbb9ad');
   }
   for(const v of [-5.75,4.80])f.block(0,clear-.14,v,98,.28,.72,'#c7c4b7');
  });
  for(const u of [-44,-39,-34,-29,-24,24,29,34,39,44]){
   for(const side of [-1,1]){
    const v=-.4+side*4.15;
    withMaterial(3,()=>f.face(u-1.4,u+1.4,1.02,2.85,v,'#82979b',side));
    f.block(u,1.94,v+side*.06,.07,1.83,.08,'#aeb7b3');
   }
  }
  for(const u of [-12,0,12])for(const v of [-3.5,2.5]){
   f.block(u,clear-.07,v,1.03,.11,.34,'#a4a59b');
   f.block(u,clear-.14,v,.86,.045,.22,'#f2edd7');
  }
  const middleFace=local(...b.p[16])[1];
  f.block(0,deck+.34,middleFace+.15,7.2,.82,.24,'#dad4c5');
  northModels.letters(f,'曾宪梓楼',0,deck+.34,middleFace+.29,5.4,.55,'#846e44');
  const signFrame={pos:(u,y,v)=>f.pos(-19.70+v,y,-.4-u)};
  f.block(-19.64,3.31,-.4,.12,.54,3.82,'#d6d3c6');
  northModels.letters(signFrame,'招标采购服务大厅',0,3.31,.14,3.42,.31,'#435b56');
 }
 function entry(){
  const [x,z]=point(-19.65,-.4);
  return entryRecord(x,z,-dz,dx,3.18,'一楼西侧招标采购服务大厅',
   '公开采购文件确认大厅在一楼西侧。门朝架空层及室内布置为估建。',
   {source:'https://gongyi.zfcg.henan.gov.cn/cmsweb81e27e/nas/webfile2024/henan/rootfiles/2024/06/13/7ad5a6b9a4444c8fabb114150c315ac1.pdf',stripe:'#718c8a'});
 }
 return {building:b,road,point,insidePlan,build,entry,clear,focus:[ox,4.6,oz],heading:Math.atan2(dx,-dz)};
})();
