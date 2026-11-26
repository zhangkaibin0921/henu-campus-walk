// West entrance as seen from Mingde Square. Each section runs from the
// plaza-facing retaining wall to the back edge of the carriageway.
const libraryApproach = {
  top: 44.6 / 1.14 * .044,
  foot: -.46, crest: -.374, door: -.198, stairs: 10,
  sections: [
    {v:.092, front:-.46,  back:-.198, rise:1},
    {v:.143, front:-.532, back:-.393, rise:1},
    {v:.316, front:-.702, back:-.595, rise:0},
    {v:.340, front:-.705, back:-.596, rise:0}
  ]
};

function libraryRampSection(v) {
  const sections=libraryApproach.sections;
  for(let i=1;i<sections.length;i++){
    const a=sections[i-1], b=sections[i];
    if(v<a.v||v>b.v)continue;
    const t=(v-a.v)/(b.v-a.v);
    return {front:a.front+t*(b.front-a.front),back:a.back+t*(b.back-a.back),
      y:libraryApproach.top*(a.rise+t*(b.rise-a.rise))};
  }
  return null;
}

function libraryApproachHeight(u,v) {
  const a=libraryApproach, side=Math.abs(v);
  if(side<=a.sections[0].v && u>=a.foot && u<=a.door){
    const step=Math.min(a.stairs,1+Math.floor((u-a.foot)/(a.crest-a.foot)*a.stairs));
    return step*a.top/a.stairs;
  }
  const band=libraryRampSection(side);
  return band && u>=band.front && u<=band.back ? band.y : null;
}

function libraryApproachReserved(x,z){
  const b=libraryPlan, u=(x-b.x)/b.w, v=Math.abs(z-b.z)/b.d;
  return u>-.77 && u<-.19 && v<.37;
}

function buildLibraryApproach(x,z,w,d) {
  const a=libraryApproach, sections=a.sections, half=sections[0].v;
  const world=(u,y,v)=>[x+u*w,y,z+v*d];
  const course=['#b7ada5','#c5b9b0','#baafa6','#c7bcb5','#bcb1ab'];
  const paving=['#c9c4ba','#d1cbc1','#cec8bf','#c8c3bb','#d2cdc4'];
  const stepWidth=(a.crest-a.foot)/a.stairs;
  for(let j=0;j<a.stairs;j++){
    const u=a.foot+j*stepWidth, y=a.top*(j+1)/a.stairs;
    withMaterial(4,()=>box(x+(u+stepWidth/2)*w,y/2,z,stepWidth*w,y,2*half*d,'#c6bfb4'));
    box(x+(u+.0008)*w,y+.003,z,.0016*w,.008,2*half*d,'#ddd8cd');
    for(let k=-6;k<=6;k++){
      const v=(k+(j%2)*.5)*.014;
      if(Math.abs(v)<half)box(x+(u+stepWidth/2)*w,y+.004,z+v*d,stepWidth*w,.006,.022,'#a49e96');
    }
  }
  withMaterial(4,()=>box(x+(a.door+a.crest)*w/2,a.top/2,z,(a.door-a.crest)*w,a.top,half*2*d,'#cec8bd'));

  for(const sign of [-1,1]){
    const pt=(v,t,offset=0)=>{
      const s=libraryRampSection(v);
      return world(s.front+(s.back-s.front)*t,s.y+offset,sign*v);
    };
    const face=(p,q,r,s,color)=>sign>0?quad(p,q,r,s,color):quad(s,r,q,p,color);
    const tile=(lo,hi,left,right,lift,color)=>face(pt(lo,left,lift),pt(hi,left,lift),pt(hi,right,lift),pt(lo,right,lift),color);
    for(let i=1;i<sections.length;i++){
      const lo=sections[i-1].v,hi=sections[i].v;
      const rows=Math.max(1,Math.round((hi-lo)*d/1.35)), cols=i===1?8:5;
      // A continuous backing fills the fine recessed joints between slabs.
      tile(lo,hi,0,1,0,'#a39e94');
      for(let row=0;row<rows;row++){
        const v0=lo+(hi-lo)*row/rows,v1=lo+(hi-lo)*(row+1)/rows;
        for(let c=-1;c<cols;c++){
          const offset=row%2*.5;
          const left=Math.max(0,(c+offset)/cols),right=Math.min(1,(c+1+offset)/cols);
          if(right<=left)continue;
          tile(v0+.00009,v1-.00009,left+.0007,right-.0007,.009,paving[(row*7+c+cols+i)%paving.length]);
        }
      }
      if(i===sections.length-1)continue;
      for(const t of [0,1]){
        const e=pt(lo,t),f=pt(hi,t);
        const low=p=>[p[0],-.075,p[2]];
        if(t===0)face(e,low(e),low(f),f,'#aa9e94');
        else face(f,low(f),low(e),e,'#a49d91');
        // Horizontal masonry courses are clipped against the sloping coping.
        if(t===0){
          const blocks=Math.ceil((hi-lo)*d/1.4);
          for(let row=0;row<Math.ceil(a.top/.33);row++){
            const lower=row*.33+.012, upper=lower+.304;
            for(let j=-1;j<blocks;j++){
              let l=Math.max(lo,lo+(j+row%2*.5)*(hi-lo)/blocks+.00011);
              let r=Math.min(hi,lo+(j+1+row%2*.5)*(hi-lo)/blocks-.00011);
              if(r<=l)continue;
              const cut=(y)=>hi-(hi-lo)*(y-f[1])/(e[1]-f[1]);
              if(e[1]>f[1])r=Math.min(r,cut(lower));
              if(r<=l)continue;
              const corners=[l,r];
              if(e[1]>f[1]&&cut(upper)>l&&cut(upper)<r)corners.splice(1,0,cut(upper));
              for(let k=1;k<corners.length;k++){
                const left=pt(corners[k-1],0),right=pt(corners[k],0);
                const at=(p,y)=>[p[0]-.014,y,p[2]];
                face(at(left,Math.min(upper,left[1])),at(left,lower),at(right,lower),at(right,Math.min(upper,right[1])),course[(j+row*3+blocks)%course.length]);
              }
            }
          }
        }
        const inner=t===0?.026:.974;
        tile(lo,hi,Math.min(inner,t),Math.max(inner,t),.085,'#e0d9ca');
        face(pt(lo,t,.085),pt(lo,t),pt(hi,t),pt(hi,t,.085),'#bcb7a9');
        const endV=i===sections.length-2?hi-.004:hi;
        const ends=[pt(lo,t),pt(endV,t),pt(endV,inner),pt(lo,inner)];
        obstacle(ends.map(p=>[p[0],p[2]]));
      }
    }
    // Red clipped shrubs run along the cheeks of the central stair in the
    // frontal photograph. A gap at the top allows a turn toward all three doors.
    const vz=sign*(half+.004), planterWidth=.008*d;
    const length=(a.crest-a.foot)*w;
    withMaterial(4,()=>box(x+(a.crest+a.foot)*w/2,a.top+.09,z+vz*d,length,.18,planterWidth,'#b9aea0'));
    obstacle(rectPoints(x+(a.crest+a.foot)*w/2,z+vz*d,length,planterWidth));
    const crowns=Math.max(6,Math.round(length/1.10));
    for(let j=0;j<crowns;j++){
      const u=a.foot+(j+.5)*(a.crest-a.foot)/crowns, cx=x+u*w,cz=z+vz*d;
      const ring=(level,k)=>{
        const angle=k*Math.PI/4, radius=[.78,1,.77,.30][level];
        return [cx+Math.cos(angle)*radius*length/crowns*.69,
          a.top+[.16,.45,.81,.91][level]+Math.sin(j*3+k*2)*.035,
          cz+Math.sin(angle)*radius*planterWidth*.53];
      };
      for(let level=0;level<3;level++)for(let k=0;k<8;k++)
        quad(ring(level,k),ring(level+1,k),ring(level+1,k+1),ring(level,k+1),['#6b4737','#83523d','#916446'][(j+k+level)%3]);
      for(let k=0;k<8;k++)tri([cx,a.top+.94,cz],ring(3,k+1),ring(3,k),'#955f43');
    }
    const inner=sections[0];
    face(world(inner.front,a.top,sign*half),world(inner.front,0,sign*half),
      world(a.crest,0,sign*half),world(a.crest,a.top,sign*half),'#b4a89d');
    // Planting is on the uphill edge, leaving the paving and both ends open.
    for(let j=0;j<34;j++){
      const v=.141+j*.005, b=libraryRampSection(v);
      const [cx,y,cz]=pt(v,.99), height=.63+.19*Math.sin(j*2.4)**2;
      const ring=(row,k)=>{
        const radius=[.75,1,.82,.20][row], angle=k*Math.PI/3;
        return [cx+.53*radius*Math.cos(angle),y+[.06,.32,height,height+.14][row],
          cz+.57*radius*Math.sin(angle)];
      };
      for(let row=0;row<3;row++)for(let k=0;k<6;k++)
        quad(ring(row,k),ring(row+1,k),ring(row+1,k+1),ring(row,k+1),
          ['#435538','#4b6040','#566944'][(row+k+j)%3]);
      for(let k=0;k<6;k++)tri([cx,b.y+height+.16,cz],ring(3,k+1),ring(3,k),'#536743');
    }
    // A matching stone apron lets walkers approach either toe from the square.
    const apronPoint=(v,outer)=>{
      const band=libraryRampSection(v),u=outer?-.765:band.front;
      return world(u,-.035,sign*v);
    };
    for(let i=0;i<sections.length-1;i++){
      const lo=sections[i].v,hi=sections[i+1].v;
      withMaterial(4,()=>face(apronPoint(lo,true),apronPoint(hi,true),apronPoint(hi,false),apronPoint(lo,false),'#c2bfb6'));
      const n=Math.ceil((hi-lo)*d/2.1);
      for(let j=0;j<n;j++){
        const v=lo+(hi-lo)*j/n;
        face(apronPoint(v,true),apronPoint(v+.00033,true),apronPoint(v+.00033,false),apronPoint(v,false),'#aca99e');
      }
    }
  }
  const forecourtStart=x-.765*w,stairFoot=x+a.foot*w;
  withMaterial(4,()=>box((forecourtStart+stairFoot)/2,-.057,z,stairFoot-forecourtStart,.045,2*half*d,'#c2bfb6'));
}
