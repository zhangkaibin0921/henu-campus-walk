// The west-gate name wall and its four raised gold characters follow the
// university's photographs. The foreground planting is an autumn treatment.
// https://ganbu.henu.edu.cn/info/1036/4225.htm
// Plan coordinates are shared with map.js. Positive z reads left-to-right from the west.
// On the registered ortho, the inscription lies at E161/S583 and the two
// pavilions at E158/S553 and E158/S608. Feature centres below were mapped
// back through survey-data.js's calibrated warp. The school's oblique photograph resolves the blind arches,
// parapets, recessed roofs and the shapes of the three foreground lawns.
const westPlan = (() => {
  const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
  const lawns=[
    {at:[182.47,669.65],w:11.8,d:27.1,r:5.9},
    {at:[183.09,704.93],w:10.8,d:23.1,r:1.65},
    {at:[182.37,739.60],w:11.8,d:27.0,r:5.9}
  ];
  function lawnRing(item,inset=0) {
    const [x,z]=item.at,w=item.w/2-inset,d=item.d/2-inset;
    const r=Math.min(w,d,item.r-inset),pts=[];
    for(let i=0;i<4;i++) {
      const cx=i===0||i===3?w-r:r-w,cz=i<2?d-r:r-d;
      for(let j=0;j<=8;j++){
        const a=(i+j/8)*Math.PI/2;
        pts.push([x+cx+r*Math.cos(a),z+cz+r*Math.sin(a)]);
      }
    }
    return pts;
  }
  const pavilions=[[204.21,679.59],[204.24,726.38]];
  const wallWidth=21.2,half=wallWidth/2;
  const bed=[[203.0,705-half+.63],[204.05,705-half-.20],[206.32,705-half-.20],
             [206.32,705+half+.20],[204.05,705+half+.20],[203.0,705+half-.63]];
  const fins=[];
  for(let i=0;i<2;i++) {
    const [x,z]=pavilions[i],side=i?1:-1;
    for(let j=0;j<8;j++){
      const t=(j+.5)/8;
      fins.push([x-16*t*t,z+side*(4.1+t*29.1)]);
    }
  }
  const obstacles=[rect(207,705,1.55,wallWidth+.36),bed,
    ...pavilions.map(([x,z])=>rect(x,z,7.15,6.85)),
    ...pavilions.map(([x,z],i)=>rect(x+.75,z+(i?-1:1)*4.06,.58,1.31)),
    ...fins.map(([x,z])=>rect(x,z,1.5,.15))];
  return {lawns,lawnRing,pavilions,wallWidth,fins,obstacles};
})();
const gateForecourt=[[159.8,644],[168,645],[184.1,653],[196.8,665.1],[205,675.9],[210.2,676.6],
                     [210.2,729.4],[204.6,730.3],[197.7,740.8],[184.1,753.6],[168,761],[159.8,762]];
const westGateLawns=westPlan.lawns.map(item=>westPlan.lawnRing(item));
const gateObstacles=westPlan.obstacles;
// Each group of three characters encodes a scanline and its first and last
// covered pixels. These small, fixed silhouettes preserve the inscription's
// brushwork without relying on a Chinese typeface on the visitor's device.
const westGateInscription = [["GIIHHLIIMJIMJxxKIMKPPKpqKv1LHRLp3MIRMk3NISNi3OHSOe3PISPcpPt5QKTQboQt5RKTRYoRr3SJUSX2TJ0UJuVIpWIoXHKXQhXloYHJYRhYmoZGIZShZmoaFIaViamobFIbViblocFIcViclodFIdVidloeFJeVielofFJfVgflogGJgVgglohGLhSShVdhloiHLiSSiVcilojHMjRSjVcjlokIMkRRkWbklplIMlQRlXbllpmJRmZbmlpnKQnlqoKQolqpKQplqqJQqlprJQrlpsHQslptHQtlpuHPulpvHPvlqwHPwXcwjqxHOxXcxgqyHOyXqzHNzYq0IM0Yq1JJ1Zq2JJ2Zr3cq4eq5gq6iq7jp8lo","GIIHHLIIMJIIJKMJxxKIIKLMKPPKpqKv1LHILMRLp3MMRMkwMy3NIINOSNimNppNwwNyyN03OHIONSOelOwxO13PIJPQSPclP25QQTQbgQtvQ35RKKRRTRYeRrvSJKSRUSXcSlmSptTJMTRTTZaTjmUJMURRUWYUgkVILVSVVejVnpWIKWTTWdjWnnXHJXQQXbfYHHYJJYYYYaeYnoZGHZXdaFHaXcammbFGbVYbaablmcFIcVXclldFIdVWdlleFFeIJeVWellfFFfJJfVVfddfllgVVgddgllhGGhKLhSShVVhlliLLiSSiVVilljHHjRSjVVjllkRRklllIIlQRlllmPQmllnllnnqoPPolqpllpnqqJJqllqpprJJrllrppsHJsQQslltHItPQtlluHIuNPullvHIvMPvllwHHwLPwXcwjlxHHxKOxXcxgkyHHyKOyXXyalzHHzKMzfi0II0YY0jj1ZZ2JJ2Za3gg4gh5jj6qq7jj7np8ll"],["FffGfgHfgIeiJdiKdjLdjMdjNdjOdjPdjQdgQjkRdgRkkRnoSdgSkoTcpUcpVapWZoXWoYUiYloZSiZlpaStbQucQwdSYdcyeUXeczfVXfczgVYgbzhVziVoirzjVkjtykUkktylTclfklnnltymNNmRbmfnmtwnMbnennuwoMnouypLWpampuyqLVqamquyrLVrYmrtysMmstytMnttyuMoutyvMSvWnvtywMRwXmwtzxMRxXkxtzyMRyWkyszzLRzWlzo00LR0V01LR1Vi1l02LR2Wi2mz3LR3Zi3nz4MR4di4py5MR5di5py6NQ6di6sy7OO7di8eh9gg","FffGfgHfgIeiJdeJiiKdeKjjLdfLjjMdjNddNfiOddOghPddQddQkkRddRnoSdeSkkSmoTcdTikTmpUcfUipVacVeeVhnWZlXWhXjkYUdYffYmoZSaZhhZlpaSYaitbQVbccbgqbtucQQcadcgwdYYdcudxyeXXecteyzfXXfclfrrfyzgVVgXYgbeghigxzhVVhYdhwwiVViYcjVVjYcjkkjttkUWkabkkkkttlTXlfflkklnnlttmNNmRYmfgmmnmttnMXneioMPoSVochpLOpRTpchqLSqaaqcfrLLrNRrYdrmmrttsOQsVasimstttOPtVZtdhtjntttuMMufjuoouttuxyvMMvdevhkvttvxywMMwcewttwwxxMMxXYxcgxjkxttxwxyMMyWZybgyjkystyvyzLMzWYzcfzjlzox0LL0VW0jx1LL1VV1ee1rv1yz2LL2bc2qu2xz3LL3RR3px4RR4dd4qx5QR5dd5py6dd6ty7dd7ii8ee8hh"],["JZZKYcLYdMXeNXfOXfPXfQYeRZeSZfTYfUZfVZfWahXaiYanZZnaYobWncTndPmePifPggOfhPeiPejQekSflVgmVinVloVlpVlpooqUorTargosSYsgrswwtQYthrtwyuPXuhzvOWvi1wNVwj1xLTxj3yLTyk3zJTzl40HS0m41KM1RR1o4","JZZKYcLYdMXeNXfOXXObfPXXPbfQceReeSffTYYVZZWghXfgYjnZZZZfjZlnaYZaejaoobWabghcTadPadlmePZehhfPYfccfgggOOgRRgTTgcdgffhceiZejXajeekYZkeflVWlYZlfgmVZmginVYnhloVXoilpVWpbdpjlpooqUVqaeqkorTUraarlosSTsggsmrswwtQStortwyuPRuhhupzvORvr1wNQwSUwu1xLTxjjxmmxy3yLTykkynoy13zJNzSTzllzosz240HH0JK0PP0RS0mm0qq0st0441RR"],["HccHllIbcIffIklJbcJfnKXYKcqLWYLcqMUqNRpOPpPNpQNiQloRNiRloSNpTNoUNSUWoVOSVWoWOSWWaWdoXPSXWaXdoYQSYVoZQSZVoaQSaVobQSbVXbaocQScVXcapdQSdVndrseQnersewwfQxgQyhMMhPyiLzjLzkKzlKzmKznKyoKypJtqIPqVdqgmrJPrVcrgjrmmsJPsVcsgjsmmtIPtUnuIPuVnvJOvVqwJOwWqxKNxXsyLMyXqzWp0Vl1Wl2Wk3bb3ek4ek5ek6bk7ak8Wk9Vk-Uj_Uj","HccHllIbcIffIklJbcJfnKXYKcqLWYLcqMUqNRjNnpOPaOdiOnpPNbPdkPnpQNeQhiQloRNQRUeRhiRloSNRSWfShoTOTTXnUNNUPSUYnVQSVbbVemWOOWRSWfmXSSXaaXddXhlXooYVVYadYjkYnoZSSZVVZadZffZkkZnoaVVaXYabgajkaoobVVbXXbcgbilcVVcXXcaacckcopdVndrseSnersewwfSbffxgTbghyhMMhPPhTdhwyiLPiTUiYeiggimnixzjLOjUVjaejnnjrvjyzkKOkTVkYYkbckeiklwkzzlKKlMRlUUlZzmKRmapmtumzznKMnQQnVXnZnoKLoPRoTVoYhokloooovypJJpLLpOOpQQpUfpmmqIJqOPqVYqddqlmrJKrVXrggrmmsJKsVWsghsmmtIItUUtehtjnuIIufgujnvYbvjqwOOwYcwgnwqqxNNxXlxrsyMMyXkyqqzWezkm0VV0XX0eg0ll1dg1ll2af3bb3eg4eg5eg6bg6kk7ah7kk8Wg8kk9Ve9kk-Uc-ij_VZ_gj"]];
function buildWestGate() {
  const x = 207, z = 705, width = westPlan.wallWidth, bottom = .12, top = 2.02;
  const west = x - .61, east = x + .61;
  let seed = 27105;
  function rng() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  // The existing avenue and footpaths meet this entry apron to the west.
  fill(gateForecourt, '#c1bdb2');
  paint.save();
  polyPath(gateForecourt);
  paint.clip();
  for (let u = 160; u < 213; u += 2.4) {
    line([[u,643],[u,763]],.08,'#b5b1a6');
  }
  for (let v = 643; v < 763; v += 2.4) {
    line([[159,v],[213,v]],.08,'#b5b1a6');
  }
  paint.restore();
  for (const laneZ of [689.4,718.8]) {
    line([[160,laneZ],[183,laneZ],[204,laneZ],[213,laneZ]],6.6,'#b2afa4');
    line([[160,laneZ],[183,laneZ],[204,laneZ],[213,laneZ]],6.38,'#c4c1b6');
    // Smooth paving through the gates, with a narrow transverse drainage grate.
    line([[201.5,laneZ-3.76],[201.5,laneZ+3.76]],.20,'#878a80');
    for(let j=0;j<25;j++)line([[201.42,laneZ-3.6+j*.3],[201.59,laneZ-3.6+j*.3]],.075,'#b5b5a6');
  }
  buildWestEntranceCourt(rng);

  // Real granite faces form a roughly 11:1 horizontal slab. The dark bed
  // behind individual facing panels leaves narrow continuous recessed joints.
  withMaterial(4, () => {
    box(x,.105,z,1.46,.21,width+.32,'#ab9b83');
    box(x,(bottom+top)/2,z,1.18,top-bottom,width,'#ab947b');
    const stone = ['#e4c7a3','#e1c29f','#e7cbac','#dec1a1','#e9cdae'];
    const rows=3, cols=40, cw=width/cols, ch=(top-bottom)/rows;
    for (let r=0;r<rows;r++) {
      for(let i=0;i<cols;i++) {
        const left=z-width/2+i*cw+.01, right=left+cw-.019;
        const low=bottom+r*ch+.011, high=low+ch-.021;
        const color=stone[Math.floor(rng()*stone.length)];
        quad([west,low,left],[west,low,right],[west,high,right],[west,high,left],color);
        quad([east,low,right],[east,low,left],[east,high,left],[east,high,right],color);
      }
    }
    box(x,top+.024,z,1.25,.048,width+.025,'#ddc2a0');
  });

  const digit = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  // Shallow metal faces, patinated returns and a warm bevel render legibly at
  // eye height. Letter outlines and highlight masks were sampled separately.
  function face(encoded, centerZ, plane, shiftY, shiftZ, color) {
    const step=.0386*width/31.8, left=centerZ-32*step+shiftZ;
    for(let i=0;i<encoded.length;i+=3) {
      const row=digit.indexOf(encoded[i]), col=digit.indexOf(encoded[i+1]);
      const stop=digit.indexOf(encoded[i+2])+1;
      const high=top-.17-row*step+shiftY, low=high-step;
      const a=left+col*step, b=left+stop*step;
      quad([plane,low,a],[plane,low,b],[plane,high,b],[plane,high,a],color);
    }
  }
  withMaterial(5, () => {
    const centers=[-9.86,-3.25,3.43,10.02];
    westGateInscription.forEach(([outline,highlight],i) => {
      const center=z+centers[i]*width/31.8;
      face(outline,center,west-.018,-.042,.044,'#77542b');
      face(outline,center,west-.07,0,0,'#c89836');
      face(highlight,center,west-.076,.001,0,'#f0ca65');
    });
  });

  // Tapered central planting bed. The cut-stone edging tracks the aperture
  // at each end, leaving the two flanking passageways clear for walkers.
  const edge = gateObstacles[1];
  extrude(edge,.19,'#ad9c87','#d2c4b0');
  const bed = edge.map(([u,v])=>[204.65+(u-204.65)*.87,z+(v-z)*.984]);
  extrude(bed,.206,'#8c795e','#716b51',.188);
  function clippedShrubs(cx, widthX, start, end, y, palette) {
    const prev=[];
    const count=43;
    for(let i=0;i<=count;i++) {
      const pos=(end-start)*i/count+start;
      const fade=Math.min(1,.35+i*.42,.35+(count-i)*.42);
      const height=y*(.91+rng()*.16)*fade;
      const level=[
        [cx-widthX*.52*fade,.22,pos],
        [cx-widthX*.48*fade,height*.88,pos],
        [cx-widthX*.28*fade,height+.07+rng()*.07,pos],
        [cx+widthX*.27*fade,height+.1+rng()*.05,pos],
        [cx+widthX*.50*fade,height*.78,pos],
        [cx+widthX*.52*fade,.22,pos]
      ];
      if(i) for(let j=1;j<level.length;j++) {
        const c=palette[Math.floor(rng()*palette.length)];
        tri(prev[j-1],prev[j],level[j],c);
        tri(prev[j-1],level[j],level[j-1],palette[Math.floor(rng()*palette.length)]);
      }
      prev.splice(0,prev.length,...level);
    }
  }
  clippedShrubs(205.35,1.12,z-width*.49,z+width*.49,.55,
                ['#7a5145','#865345','#976049','#765444','#825444']);
  clippedShrubs(204.15,1.22,z-width*.485,z+width*.485,.41,
                ['#758358','#7f8b56','#788e55','#8b9258','#79905c']);
  // Scattered blossom heads above the low outer ribbon of groundcover.
  for(let i=0;i<170;i++) {
    const a=203.68+rng()*.82,b=z-width*.47+rng()*width*.94;
    const h=.44+rng()*.096,r=.047+rng()*.075;
    const color=['#d4a351','#debc68','#bd824a','#e5bf7a'][i%4];
    const cap=[a,h+r*.5,b];
    const edges=[[a-r,h,b],[a,h,b+r],[a+r,h,b],[a,h,b-r]];
    for(let j=0;j<4;j++) tri(edges[j],cap,edges[(j+1)%4],color);
  }
}

function buildWestEntranceCourt(rng) {
  function beam(a,b,r,col) {
    const v=unit(sub(b,a));
    const side=unit(cross(v,Math.abs(v[1])>.9?[1,0,0]:[0,1,0])),up=cross(v,side);
    const pt=(p,i)=>p.map((q,k)=>q+r*(side[k]*Math.cos(i*Math.PI/2)+up[k]*Math.sin(i*Math.PI/2)));
    for(let i=0;i<4;i++)quad(pt(a,i),pt(a,i+1),pt(b,i+1),pt(b,i),col);
  }
  for (const [index,lawn] of westPlan.lawns.entries()) {
    const [cx,cz]=lawn.at,out=westGateLawns[index],inn=westPlan.lawnRing(lawn,.18);
    fill(out,'#969580');fill(inn,'#788d55');
    paint.save();polyPath(inn);paint.clip();
    // The school aerial resolves a differently planted central band on each island.
    paint.fillStyle='#677a48';
    paint.fillRect(cx-lawn.w*.52,cz-lawn.d*.185,lawn.w*1.04,lawn.d*.37);
    for(let i=0;i<lawn.w*lawn.d*1.55;i++){
      const tx=cx+(rng()-.5)*lawn.w,tz=cz+(rng()-.5)*lawn.d;
      const inBand=Math.abs(tz-cz)<lawn.d*.18;
      ellipse(tx,tz,.055+rng()*.26,.045+rng()*.19,inBand?
        (i%5?'rgba(84,101,58,.28)':'rgba(155,129,71,.55)'):
        (i%2?'rgba(113,139,73,.40)':'rgba(154,166,94,.45)'));
    }
    paint.restore();
    for(let i=0;i<out.length;i++) {
      const j=(i+1)%out.length,a=out[i],b=out[j],c=inn[i],d=inn[j];
      if(Math.hypot(a[0]-b[0],a[1]-b[1])<.001)continue;
      quad([a[0],.108,a[1]],[c[0],.108,c[1]],[d[0],.108,d[1]],[b[0],.108,b[1]],'#c4b89e');
      quad([a[0],0,a[1]],[a[0],.108,a[1]],[b[0],.108,b[1]],[b[0],0,b[1]],'#a09c86');
    }
    for(const s of [-1,1]){
      const tx=cx,tz=cz+s*(lawn.d/2-.72);
      cyl(tx,.19,tz,.071,.38,'#5f6a58',8);
      cyl(tx,.40,tz,.075,.16,'#e4e4c9',8);
    }
  }

  for (const [index,[cx,cz]] of westPlan.pavilions.entries()) {
    const side=index?1:-1, toLane=-side,w=7.0,d=6.72,h=3.97;
    const front=cx-w/2,back=cx+w/2;
    // The outward-facing wall is blind, with a shallow round arch inset.
    // Openings are confined to the lane-facing sides of the lodges.
    withMaterial(4,()=>{
      box(cx,.16,cz,w+.15,.32,d+.14,'#c89e83');
      box(cx,h/2+.10,cz,w,h-.20,d,'#d6b293');
      box(cx,.46,cz,w+.10,.23,d+.08,'#dfa78b');
      box(cx,3.56,cz,w+.16,.26,d+.16,'#d6b091');
      box(cx,3.76,cz,w+.30,.15,d+.29,'#e1b99a');
      // An inset dark deck reads through the low square parapet.
      box(cx,3.98,cz,w-.28,.055,d-.26,'#66695d');
      for(const s of [-1,1]) {
        box(cx+s*(w/2-.08),4.14,cz,.16,.35,d,'#bd9c80');
        box(cx,4.14,cz+s*(d/2-.08),w-.18,.35,.16,'#d4af90');
      }
      for(const s of [-1,1]) {
        const zz=cz+s*(d/2-.46);
        box(front-.055,1.90,zz,.15,2.95,.76,'#dcba9c');
        box(front-.10,.52,zz,.21,.28,.89,'#c69e80');
      }
      const rx=1.22,cy=1.58,plane=front-.020;
      const cut=[plane,cy,cz];
      quad([plane,.45,cz-rx],[plane,.45,cz+rx],[plane,cy,cz+rx],[plane,cy,cz-rx],'#c9a88c');
      for(let i=0;i<20;i++){
        const a=i*Math.PI/20,b=(i+1)*Math.PI/20;
        const at=(theta,r,x)=>[x,cy+Math.sin(theta)*r,cz+Math.cos(theta)*r];
        tri(cut,at(a,rx,plane),at(b,rx,plane),'#c9a88c');
        const tone=i%4===0?'#c9a385':'#d4ad8d';
        quad(at(a,rx+.15,plane-.045),at(b,rx+.15,plane-.045),at(b,rx,plane-.045),at(a,rx,plane-.045),tone);
      }
      for(const s of [-1,1])box(plane-.025,1.015,cz+s*(rx+.074),.082,1.13,.148,'#d3ad90');
      // Plain back and plinth carry through to the square without blocking its axis.
      box(back+.052,.37,cz,.11,.18,d,'#cda489');
    });
    const sideZ=cz+toLane*(d/2+.018);
    withMaterial(3,()=>box(cx-.05,2.03,sideZ,2.88,1.32,.035,'#7c8981'));
    withMaterial(5,()=>{
      for(const yy of [1.36,1.94,2.70])box(cx-.05,yy,sideZ+toLane*.025,2.96,.047,.05,'#68716b');
      for(const a of [-1.44,0,1.44])box(cx-.05+a,2.03,sideZ+toLane*.027,.042,1.37,.051,'#66716c');
      const rx=cx+.75,rz=cz+toLane*4.06,len=1.21;
      // Parked concertina gates, visible in the reference between the lodges and sign.
      for(const s of [-1,1]) {
        const xx=rx+s*.22;
        for(let i=0;i<7;i++) {
          const a=rz-len*.5+i*len/7,b=a+len/7;
          beam([xx,.27,a],[xx,1.11,b],.026,'#626b63');
          beam([xx,1.11,a],[xx,.27,b],.026,'#687169');
        }
        box(xx,.23,rz,.045,.063,len+.04,'#69746c');
      }
      box(rx,.66,rz+toLane*len/2,.45,1.17,.18,'#666b60');
    });
    // A curving strip of planting and individually spaced stone fins flanks
    // the edge of the forecourt. The paved gateways stay open on the inside.
    const curve=[];
    for(let j=0;j<=28;j++){
      const t=j/28;
      curve.push([cx-16*t*t,cz+side*(3.46+t*30.1)]);
    }
    line(curve,2.32,'#bdaf96');line(curve,1.98,'#6d8056');
    let previous;
    for(const [i,p] of curve.entries()){
      const crest=.42+rng()*.14,a=p[0]-.76,b=p[0]+.87;
      const slice=[[a,.09,p[1]],[a+.13,crest,p[1]],[b-.16,crest+.035,p[1]],[b,.09,p[1]]];
      if(i)for(let j=1;j<4;j++)quad(previous[j-1],previous[j],slice[j],slice[j-1],
          ['#65744e','#798859','#708251'][j-1]);
      previous=slice;
    }
    withMaterial(4,()=>{
      for(const [fx,fz] of westPlan.fins.slice(index*8,(index+1)*8)){
        box(fx,.77,fz,1.48,1.54,.15,'#cbb395');
        box(fx,1.56,fz,1.52,.055,.19,'#dfcbab');
      }
    });
  }
}
