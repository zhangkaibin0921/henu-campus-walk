// Four hand-built botanical sprites share one texture. Canvas origin is top-left.
// Bark and boughs are world-space meshes; only the masses of small leaves face
// the viewer. This keeps the fork structure legible when walking under a crown.
function makeLeafAtlas() {
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=1024;
  const ctx=atlas.getContext('2d');
  const palettes=[
    [[30,52,34],[65,96,49],[132,152,73]],
    [[44,63,37],[87,122,51],[160,177,78]],
    [[45,67,43],[91,119,64],[146,164,98]],
    [[28,48,37],[58,84,57],[113,136,77]]
  ];
  for(let variant=0;variant<4;variant++) {
    let seed=18774+variant*3945;
    const roll=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    ctx.save();
    ctx.translate((variant%2)*512,Math.floor(variant/2)*512);
    ctx.beginPath();ctx.rect(4,4,504,504);ctx.clip();
    ctx.lineCap='round';ctx.lineJoin='round';
    const palette=palettes[variant];
    function pigment(bright) {
      const t=Math.max(0,Math.min(1.999,bright)),k=Math.floor(t),f=t-k;
      return 'rgb('+palette[k].map((v,j)=>Math.round(v+(palette[k+1][j]-v)*f)).join(',')+')';
    }
    function twig(a,b,c,w,color) {
      ctx.beginPath();ctx.moveTo(a[0],a[1]);
      ctx.quadraticCurveTo(b[0],b[1],c[0],c[1]);
      ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
    }
    function blade(x,y,angle,length,width,light) {
      const dx=Math.cos(angle),dy=Math.sin(angle);
      function point(forward,lateral) {return [x+dx*forward-dy*lateral,y+dy*forward+dx*lateral];}
      const tip=point(length,(roll()-.5)*width*.6);
      ctx.beginPath();ctx.moveTo(x,y);
      if(variant===1) {
        // A ginkgo fan opens from a narrow petiole into two shallow lobes.
        const left=point(length*.84,width*.97),notch=point(length*.79,0);
        ctx.quadraticCurveTo(...point(length*.44,width*.18),...left);
        ctx.quadraticCurveTo(...point(length*1.22,width*.64),...notch);
        ctx.quadraticCurveTo(...point(length*1.16,-width*.59),...point(length*.81,-width));
        ctx.quadraticCurveTo(...point(length*.39,-width*.15),x,y);
      } else {
        // Two unequal curved edges give a blade a slight turn in silhouette.
        ctx.bezierCurveTo(...point(length*.24,width*.83),...point(length*.64,width),...tip);
        ctx.bezierCurveTo(...point(length*.71,-width*.64),...point(length*.21,-width*.84),x,y);
      }
      ctx.closePath();ctx.fillStyle=pigment(light);ctx.fill();
      if(light>1.16 && length>7 && roll()<.40) {
        ctx.beginPath();ctx.moveTo(...point(length*.1,0));
        ctx.lineTo(...point(length*.78,width*.03));
        ctx.strokeStyle=pigment(light+.26);ctx.lineWidth=Math.min(.85,width*.18);ctx.stroke();
      }
    }
    function spray(ax,ay,bx,by,depth) {
      const angle=Math.atan2(by-ay,bx-ax),length=Math.hypot(bx-ax,by-ay);
      const bend=(roll()-.5)*10;
      twig([ax,ay],[(ax+bx)/2+bend,(ay+by)/2],[bx,by],.95,
           variant===1?'#706d43':'#656747');
      const n=variant===1?8:11;
      for(let j=0;j<n;j++) {
        const t=(j+.45)/n,sw=(j%2?1:-1);
        const x=ax+(bx-ax)*t+bend*2*(1-t)*t,y=ay+(by-ay)*t;
        const l=(6.5+roll()*8)*( .70+Math.sin(Math.PI*t)*.34 )*(variant===3?1.18:1);
        const a=angle+sw*(.49+roll()*.72);
        const light=depth+(1-y/512)*.20+roll()*.55;
        if(variant===1) {
          blade(x,y,a-.52,l*.91,l*.43,light-.18);
          blade(x,y,a+.43,l*1.06,l*.42,light+.08);
        } else {
          blade(x,y,a,l+length*.026,l*(.24+roll()*.16),light);
        }
      }
    }
    if(variant===2) {
      // Willow sprays rise outwards, bend over, then split into long hanging
      // whips. Narrow leaves descend alternately along each curved strand.
      const leaders=[];
      for(let k=0;k<17;k++) {
        const t=k/16,side=t<.5?-1:1,spread=Math.abs(t-.5)*2;
        const hx=256+(t-.5)*374+(roll()-.5)*23,hy=47+70*spread+roll()*67;
        const lift=29+roll()*22;
        leaders.push({hx,hy,side,spread,lift,light:.26+roll()*.87});
      }
      leaders.sort((a,b)=>a.light-b.light);
      for(const leader of leaders) {
        const {hx,hy,side,spread,lift,light}=leader;
        twig([249,179],[hx-side*24,hy-lift],[hx,hy],2.1,'#746a4c');
        for(let n=0;n<9;n++) {
          const ax=hx+(roll()-.5)*43,ay=hy+(roll()-.5)*45;
          const dx=side*(7+roll()*30)+(roll()-.5)*13;
          const drop=142+roll()*131+Math.sin((1-spread)*1.5)*38;
          const wave=3+roll()*8,phase=roll()*5;
          const point=t=>[ax+dx*Math.sin(t*1.6)+wave*Math.sin(phase+t*6.1)*t,
                          ay+drop*t];
          const first=point(0);
          twig([hx,hy],[(hx+ax)/2,Math.min(hy,ay)-7],first,.85,'#79805b');
          ctx.beginPath();ctx.moveTo(...first);
          for(let j=1;j<=9;j++)ctx.lineTo(...point(j/9));
          ctx.strokeStyle=pigment(light-.12);ctx.lineWidth=.92;ctx.stroke();
          const steps=19+Math.floor(drop/20);
          for(let j=0;j<=steps;j++) {
            const t=Math.min(1,(j+roll()*.55)/steps),[x,y]=point(t);
            const s=j%2?1:-1,angle=Math.PI/2+s*(.27+roll()*.67);
            const l=(10+roll()*9)*(1.04-t*.20);
            blade(x,y,angle,l,l*(.085+roll()*.044),light+(.3+roll()*.52)*(1.19-t*.5));
          }
        }
      }
    } else {
      // Each fork supports several sprays in front of or behind its neighbours.
      // The uneven ends leave openings between lobes without painting any
      // opaque base silhouette underneath the leaves.
      const lobes=[
        [.22,.42,.85], [.34,.25,.88], [.55,.20,.89], [.74,.32,.90],
        [.81,.52,.88], [.67,.68,.81], [.47,.75,.73], [.26,.66,.88],
        [.35,.48,1.02], [.52,.37,1.05], [.63,.51,1.04], [.48,.58,.95]
      ];
      const sprays=[];
      for(const [u,v,rad] of lobes) {
        const hx=(u+(roll()-.5)*.055)*512,hy=(v+(roll()-.5)*.055)*512;
        const spread=rad*(variant===3?1.09:1);
        const pivot=[247+(hx-247)*.40,386+(hy-386)*.5];
        twig([245,442],[pivot[0]+(roll()-.5)*21,pivot[1]+17],[hx,hy],2.05,'#77795a');
        const golden=2.39996;
        for(let k=0;k<36;k++) {
          const angle=golden*k+roll()*.71,r=Math.sqrt((k+roll())/36);
          const dx=Math.cos(angle),dy=Math.sin(angle);
          const ax=hx+dx*r*39*spread,ay=hy+dy*r*39*spread;
          const len=14+roll()*24;
          const bx=ax+dx*len,by=ay+dy*len;
          const depth=Math.max(.04,.18+(1-v)*.39+(1-r)*.21-dx*.14-dy*.16+roll()*.58);
          sprays.push({ax,ay,bx,by,depth});
        }
      }
      sprays.sort((a,b)=>a.depth-b.depth);
      for(const s of sprays)spray(s.ax,s.ay,s.bx,s.by,s.depth);
    }
    ctx.restore();
  }
  return atlas;
}

function detailedTree(x,z,size,species) {
  const ginkgo=species==='ginkgo',willow=species==='willow',cherry=species==='cherry';
  let seed=(Math.imul(Math.floor(x*1024),73856093)^Math.imul(Math.floor(z*1024),19349663))>>>0;
  const roll=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const h=size*(.99+roll()*.18),r=h*((ginkgo?.39:willow?.53:cherry?.61:.47)+roll()*.075);
  const trunkRadius=Math.max(.17,h*(willow?.031:ginkgo?.023:.026));
  const phase=roll()*Math.PI*2,leanX=(roll()-.5)*h*.064,leanZ=(roll()-.5)*h*.064;
  const fork=h*(willow?.32:ginkgo?.46:cherry?.30:.40);
  const bottom=[x,-.04,z],foot=[x+leanX*.06,.5,z+leanZ*.06];
  const joint=[x+leanX*.47,fork,z+leanZ*.47];
  const highJoint=[x+leanX*.83,h*.70,z+leanZ*.83];
  const bark=ginkgo?['#706951','#82765c','#786c53','#8c8165']:
             willow?['#5c5a4b','#73664e','#69604c','#827559']:
                    ['#665f50','#776d59','#686354','#827663'];
  function branch(a,b,ra,rb,sides) {
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],dist=Math.hypot(dx,dy,dz);
    if(dist<.01)return;
    const ax=dx/dist,ay=dy/dist,az=dz/dist,flat=Math.hypot(ax,az);
    const ux=flat<.001?1:az/flat,uz=flat<.001?0:-ax/flat;
    const vx=ay*uz,vy=az*ux-ax*uz,vz=-ay*ux;
    const ring=(p,rad,i)=>{
      const angle=phase+i*2*Math.PI/sides,c=rad*Math.cos(angle),s=rad*Math.sin(angle);
      return [p[0]+ux*c+vx*s,p[1]+vy*s,p[2]+uz*c+vz*s];
    };
    for(let j=0;j<sides;j++) {
      const shade=bark[(j+Math.floor(phase*11))%bark.length];
      quad(ring(a,ra,j),ring(a,ra,j+1),ring(b,rb,j+1),ring(b,rb,j),shade);
    }
  }
  branch(bottom,foot,trunkRadius*1.43,trunkRadius,6);
  branch(foot,joint,trunkRadius,trunkRadius*.66,6);
  branch(joint,highJoint,trunkRadius*.66,trunkRadius*.32,5);
  branch(highJoint,[x+leanX,h*.91,z+leanZ],trunkRadius*.32,trunkRadius*.06,4);
  // Directional contact and crown shadow, consistent with the campus terrain.
  ellipse(x+h*.18,z+h*.14,r*1.09,r*.80,'rgba(51,65,41,.16)');
  ellipse(x+.2,z+.18,trunkRadius*2.4,trunkRadius*1.65,'rgba(45,51,34,.18)');
  const lowerCount=5, middleCount=4+(roll()>.48?1:0), upperCount=2;
  for(let layer=0;layer<3;layer++) {
    const count=[lowerCount,middleCount,upperCount][layer];
    for(let j=0;j<count;j++) {
      const angle=phase+j*2*Math.PI/count+layer*1.13+(roll()-.5)*.38;
      const radius=r*([.66,ginkgo?.39:.55,.20][layer])*(.87+roll()*.22);
      const cx=x+leanX+Math.cos(angle)*radius,cz=z+leanZ+Math.sin(angle)*radius;
      const cy=h*(([willow?.52:.57,.75,.89][layer])+(roll()-.5)*.075);
      if(layer<2) {
        const from=layer?highJoint:joint;
        const bend=[from[0]+(cx-from[0])*.49,from[1]+(cy-from[1])*(willow?1.18:.46),from[2]+(cz-from[2])*.44];
        const tip=[cx,cy+(willow?h*.075:-h*.005),cz];
        const startRadius=trunkRadius*(layer?.27:.45),midRadius=startRadius*.56;
        branch(from,bend,startRadius,midRadius,4);
        branch(bend,tip,midRadius,midRadius*.20,3);
      }
      const hw=r*([.74,.74,ginkgo?.51:.67][layer])*(.95+roll()*.13);
      const hh=h*([willow?.31:.226,willow?.247:.23,.203][layer])*(.90+roll()*.17);
      const variant=ginkgo?1:willow?2:roll()<(layer===0?.53:.23)?3:0;
      const tints=layer===0?['#e1e6d4','#e7eadb','#f0f0e2']:['#f4f4e7','#fcf9e9','#edf1e2'];
      leafCard(cx,cy,cz,hw,hh,variant,tints[Math.floor(roll()*tints.length)]);
    }
  }
  trees.push([x,z,trunkRadius]);
}
