// Exterior portals are typological reconstructions. Labels come from the mapped
// building record. Every mesh element sits outside its supporting facade.
const exteriorModels=(()=>{
  const glyphs=new Map();
  let glyphContext;
  const datum=.07, deck=.39, rampEnd=.76;
  function frame(e) {
    const len=Math.hypot(e.nx,e.nz)||1,nx=e.nx/len,nz=e.nz/len;
    const p=(u,y,out)=>[e.x+nz*u+nx*out,y,e.z-nx*u+nz*out];
    function face(l,b,r,t,d,c){quad(p(l,b,d),p(r,b,d),p(r,t,d),p(l,t,d),c);}
    function block(u,y,d,w,h,depth,c){
      const l=u-w/2,r=u+w/2,b=y-h/2,t=y+h/2,back=d-depth/2,f=d+depth/2;
      face(l,b,r,t,f,c);
      quad(p(r,b,back),p(l,b,back),p(l,t,back),p(r,t,back),c);
      quad(p(l,b,back),p(l,b,f),p(l,t,f),p(l,t,back),c);
      quad(p(r,b,f),p(r,b,back),p(r,t,back),p(r,t,f),c);
      quad(p(l,t,f),p(r,t,f),p(r,t,back),p(l,t,back),c);
      quad(p(l,b,back),p(r,b,back),p(r,b,f),p(l,b,f),c);
    }
    return {p,face,block};
  }
  function rod(a,b,r,color) {
    const n=unit(sub(b,a)),u=unit(cross(n,Math.abs(n[1])>.90?[1,0,0]:[0,1,0])),v=cross(n,u);
    const ring=(p,i)=>p.map((q,j)=>q+r*(u[j]*Math.cos(i*Math.PI/2)+v[j]*Math.sin(i*Math.PI/2)));
    for(let i=0;i<4;i++)quad(ring(a,i),ring(a,i+1),ring(b,i+1),ring(b,i),color);
  }
  function glyph(ch) {
    if(glyphs.has(ch))return glyphs.get(ch);
    const side=16;
    if(!glyphContext){
      const canvas=document.createElement('canvas');canvas.width=canvas.height=side;
      glyphContext=canvas.getContext('2d',{willReadFrequently:true});
      glyphContext.font='bold 15px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
      glyphContext.textAlign='center';glyphContext.textBaseline='middle';
    }
    const ctx=glyphContext;
    ctx.clearRect(0,0,side,side);ctx.fillStyle='#fff';ctx.fillText(ch,8,8.6,15.5);
    const pixels=ctx.getImageData(0,0,side,side).data,rects=[];
    let last=new Map();
    for(let y=0;y<side;y++){
      const next=new Map();
      for(let x=0;x<side;){
        if(pixels[(y*side+x)*4+3]<86){x++;continue;}
        const l=x;while(x<side&&pixels[(y*side+x)*4+3]>=86)x++;
        const key=l*17+x,old=last.get(key),run=old||[l,y,x,y+1];
        if(old)run[3]=y+1;else rects.push(run);
        next.set(key,run);
      }
      last=next;
    }
    glyphs.set(ch,rects);return rects;
  }
  function nameplate(f,text,u,y,d,width,height,bg,fg) {
    const letters=Array.from(String(text||''));
    if(!letters.length)return;
    f.block(u,y,d,width,height,.047,bg);
    const size=Math.min(height*.79,(width-.14)/(letters.length*1.035));
    const left=u-size*1.035*letters.length/2;
    for(let i=0;i<letters.length;i++) {
      const base=left+i*size*1.035,top=y+size/2,step=size/16;
      for(const [x0,y0,x1,y1] of glyph(letters[i]))
        f.face(base+x0*step,top-y1*step,base+x1*step,top-y0*step,d+.029,fg);
    }
  }
  function family(b) {
    const n=b.name||'',k=b.kind||'';
    if(/锅炉|泵房|动力站/.test(n))return 'plant';
    if(/器材|库房|仓库/.test(n))return 'store';
    if(/医院|卫生所/.test(n))return 'clinic';
    if(k==='residential'||/宿舍|公寓/.test(n))return 'dorm';
    if(k==='dining'||/餐厅|食堂/.test(n))return 'dining';
    if(/报告厅|会堂|礼堂/.test(n))return 'hall';
    return 'academic';
  }
  function height(e,x,z) {
    const len=Math.hypot(e.nx,e.nz)||1,dx=x-e.x,dz=z-e.z;
    const out=(e.nx*dx+e.nz*dz)/len,u=(e.nz*dx-e.nx*dz)/len;
    if(Math.abs(u)>e.width/2+.22||out<0||out>rampEnd)return 0;
    return datum*Math.min(1,(rampEnd-out)/(rampEnd-deck));
  }
  function exterior(b,e) {
    if(!b||!e||b.name==='京友亭')return false;
    const f=frame(e),w=e.width,hf=w/2,kind=family(b);
    const utility=kind==='plant'||kind==='store',hall=kind==='hall',dorm=kind==='dorm';
    const clinic=kind==='clinic',dining=kind==='dining';
    const leafH=utility?2.68:hall?2.55:dining?2.38:2.22;
    const top=leafH+datum,transom=utility?.0:hall?.36:dorm?.29:.44,head=top+transom;
    const jamb=dorm?'#59675c':hall?'#665849':utility?'#666c64':'#738180';
    const sill='#a4a69b';
    // A continuously beveled threshold lets a walker approach squarely.
    const sl=hf+.22;
    quad(f.p(-sl,0,rampEnd),f.p(sl,0,rampEnd),f.p(sl,datum,deck),f.p(-sl,datum,deck),sill);
    quad(f.p(-sl,datum,deck),f.p(sl,datum,deck),f.p(sl,datum,0),f.p(-sl,datum,0),'#b0b2a6');
    for(const s of [-1,1])tri(f.p(s*sl,0,rampEnd),f.p(s*sl,datum,deck),f.p(s*sl,0,deck),'#94978e');
    for(let i=0;i<3;i++)f.block(0,datum+.005,.20+i*.041,w+.12,.012,.016,'#909891');
    f.face(-hf-.105,datum,hf+.105,head+.13,.064,'#343e3b');
    for(const s of [-1,1])f.block(s*(hf+.064),datum+(head-datum)/2,.128,.125,head-datum,.135,jamb);
    f.block(0,head+.055,.132,w+.255,.12,.15,jamb);
    if(transom){
      withMaterial(3,()=>f.face(-hf,top+.052,hf,head-.024,.112,'#91a6a0'));
      f.block(0,top+.032,.149,w+.01,.075,.080,jamb);
    }
    if(kind==='store'){
      withMaterial(5,()=>{
        f.face(-hf+.018,datum+.022,hf-.018,top,.125,'#879385');
        for(let y=datum+.18;y<top;y+=.155)f.block(0,y,.146,w-.07,.026,.038,'#738075');
        f.block(0,datum+.072,.170,w-.06,.11,.070,'#59675d');
        f.block(0,.91,.195,.30,.039,.076,'#5c695e');
      });
    } else {
      const leaves=w<1.57?1:w>3.54&&!utility?4:2,leafW=w/leaves;
      for(let i=0;i<leaves;i++){
        const a=-hf+i*leafW+.018,bx=-hf+(i+1)*leafW-.018,c=(a+bx)/2;
        const metalColor=kind==='plant'?'#899286':jamb;
        f.block(c,(top+datum)/2,.119,bx-a,top-datum-.034,.089,utility?metalColor:hall?'#796451':jamb);
        if(kind==='plant') {
          f.face(a+.06,.26,bx-.06,top-.14,.168,'#859183');
          for(let j=0;j<6;j++)f.block(c,top-.28-j*.071,.186,Math.max(.15,leafW-.28),.029,.034,'#59685c');
          f.block(c,.47,.177,Math.max(.12,leafW-.28),.025,.023,'#718371');
        } else if(hall) {
          f.face(a+.08,.30,bx-.08,top-.15,.171,'#826d56');
          const sw=Math.min(.24,leafW*.25),gx=c+(i%2?1:-1)*leafW*.16;
          f.block(gx,1.64,.183,sw+.065,.80,.032,'#a89b80');
          withMaterial(3,()=>f.face(gx-sw/2,1.28,gx+sw/2,1.99,.203,'#78928f'));
          for(let j=1;j<=3;j++)f.face(a+.12,.43+j*.10,bx-.12,.438+j*.10,.177,'#735f4b');
        } else {
          const bottom=dorm?.75:clinic?.17:dining?.28:.22;
          withMaterial(3,()=>f.face(a+.052,bottom,bx-.052,top-.075,.168,clinic?'#9cbbb6':'#859d9a'));
          if(dorm)f.face(a+.08,.23,bx-.08,.65,.168,'#708373');
          f.face(a+.05,1.03,bx-.05,1.061,.177,clinic?'#91c8b7':dining?'#dab681':'#bbcec3');
          if(clinic)f.face(a+.05,1.094,bx-.05,1.11,.178,'#d1e5de');
        }
        if(!clinic){
          const side=leaves===1?1:i%2?-1:1,at=side>0?bx-.13:a+.13;
          for(const y of [.85,1.25])f.block(at,y,.209,.043,.044,.091,'#909b91');
          f.block(at,1.05,.251,.044,.455,.044,hall?'#c0a77a':'#bdc6bb');
        }
      }
      if(clinic)f.block(0,top+.10,.207,w+.09,.17,.12,'#92a69b');
    }
    // Cantilevering the canopies leaves the complete approach width clear.
    const projection=utility?.54:dorm?.88:hall?1.17:dining?1.22:1.02;
    const capW=w+(utility?.48:dorm?.62:1.00),capY=head+(utility?.29:.48);
    const glassRoof=kind==='academic'||clinic;
    if(glassRoof) {
      withMaterial(8,()=>f.block(0,capY,projection/2+.045,capW,.055,projection,'#9fb8ad'));
      for(const s of [-1,1]){
        const u=s*(capW*.38);
        f.block(u,capY-.064,projection/2+.045,.063,.081,projection,'#687b72');
        rod(f.p(u,capY+.41,.086),f.p(u,capY+.030,projection*.86),.028,'#87958a');
      }
    } else {
      f.block(0,capY,projection/2+.045,capW,dorm?.15:.18,projection,
        dining?'#c8a981':utility?'#a0a397':hall?'#aba493':'#bcbcac');
      for(const s of [-1,1])rod(f.p(s*capW*.35,capY-.32,.055),
        f.p(s*capW*.35,capY-.07,projection*.63),.039,'#8e9789');
    }
    f.block(0,capY-.013,projection+.044,capW+.025,.085,.067,glassRoof?'#879a90':'#a99f88');
    const text=b.name||'',signW=Math.min(capW-.10,Math.max(1.17,Array.from(text).length*.235+.22));
    const signColor=clinic?'#377b6c':dining?'#765842':dorm?'#496655':utility?'#565e56':'#435b55';
    nameplate(f,text,0,head+.249,.135,signW,utility?.24:.29,signColor,'#efe9d3');
    if(clinic){
      const u=hf+.24;
      f.block(u,1.66,.134,.26,.26,.071,'#4b8270');
      f.face(u-.071,1.64,u+.071,1.685,.173,'#dce8db');f.face(u-.022,1.59,u+.022,1.734,.174,'#dce8db');
    }
    if(dorm){
      f.block(hf+.19,1.25,.103,.16,.25,.077,'#5c6861');
      f.face(hf+.131,1.264,hf+.248,1.319,.147,'#9db6a1');
    }
    return true;
  }
  function pavilionPlan(b) {
    const shell=b.p,center=shell.reduce((s,p)=>[s[0]+p[0]/shell.length,s[1]+p[1]/shell.length],[0,0]);
    const posts=shell.map(p=>[center[0]+(p[0]-center[0])*.78,center[1]+(p[1]-center[1])*.78]);
    const edges=posts.map((a,i)=>{
      const t=posts[(i+1)%posts.length],dx=t[0]-a[0],dz=t[1]-a[1],len=Math.hypot(dx,dz);
      const mx=(a[0]+t[0])/2,mz=(a[1]+t[1])/2;
      let nx=dz/len,nz=-dx/len;
      if((mx-center[0])*nx+(mz-center[1])*nz<0){nx*=-1;nz*=-1;}
      const ax=mx+nx*2,az=mz+nz*2;
      const water=typeof CAMPUS!=='undefined'&&CAMPUS.lakes.some(l=>inside(ax,az,l.p)&&!(l.holes||[]).some(h=>inside(ax,az,h)));
      return {x:mx,z:mz,nx,nz,width:Math.min(3.4,len-.51),score:len-(water?100:0)};
    });
    edges.sort((a,b)=>b.score-a.score);
    const {score,...entry}=edges[0];
    return {shell,center,posts,entry};
  }
  function pavilionObstacles(b) {
    return pavilionPlan(b).posts.map(([x,z])=>[[x-.18,z-.18],[x+.18,z-.18],[x+.18,z+.18],[x-.18,z+.18]]);
  }
  function pavilion(b) {
    if(b.name!=='京友亭')return false;
    const {shell,center,posts,entry}=pavilionPlan(b),[cx,cz]=center;
    const floor=0.05,eave=2.55,height=3.88;
    const at=(p,t,y)=>[cx+(p[0]-cx)*t,y,cz+(p[1]-cz)*t];
    extrude(shell,floor,'#a9a294','#c5c1ae');
    for(let i=0;i<posts.length;i++){
      const [x,z]=posts[i],next=posts[(i+1)%posts.length];
      cyl(x,.14,z,.205,.23,'#aba797',10);
      cyl(x,1.34,z,.112,2.40,'#785b47',10);
      cyl(x,2.46,z,.150,.155,'#8a6950',10);
      rod([x,2.39,z],[next[0],2.39,next[1]],.104,'#775b46');
      const a=shell[i],t=shell[(i+1)%shell.length],mid=[(a[0]+t[0])/2,(a[1]+t[1])/2];
      for(const [l,r] of [[a,mid],[mid,t]]){
        const edgeY=q=>q===mid?eave-.10:eave+.085;
        const l0=at(l,1.08,edgeY(l)),r0=at(r,1.08,edgeY(r));
        const l1=at(l,.64,eave+.25),r1=at(r,.64,eave+.25);
        quad(l0,r0,r1,l1,'#68716a');tri(l1,r1,[cx,height,cz],'#656e67');
        quad([l0[0],l0[1]-.11,l0[2]],[r0[0],r0[1]-.11,r0[2]],r0,l0,'#8c7762');
        rod(l0,l1,.043,'#80867c');rod(l1,[cx,height,cz],.039,'#7c8379');
      }
    }
    cyl(cx,height+.06,cz,.11,.17,'#657067',10);
    const ff=frame(entry);nameplate(ff,b.name,0,2.25,.039,1.05,.26,'#6d5845','#e4d4ab');
    return true;
  }
  return {exterior,height,pavilion,pavilionObstacles,pavilionEntry:b=>pavilionPlan(b).entry};
})();
function drawExteriorEntry(b,e){return exteriorModels.exterior(b,e);}
function entryModelHeight(e,x,z){return exteriorModels.height(e,x,z);}
function buildOpenPavilion(b){return exteriorModels.pavilion(b);}
function pavilionEntry(b){return exteriorModels.pavilionEntry(b);}
function pavilionObstacles(b){return exteriorModels.pavilionObstacles(b);}
