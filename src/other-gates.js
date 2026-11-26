// Both entrance photographs are explicitly captioned as the Jinming campus in
// Henan University's illustrated gate history, https://ganbu.henu.edu.cn/info/1036/4225.htm
const otherGateReferences={
  north:'https://ganbu.henu.edu.cn/__local/A/49/34/E896FE148EA30B6C52DBCBD519D_11CEA3C2_41E3F.png',
  east:'https://ganbu.henu.edu.cn/__local/5/B6/0B/2C989E997590A3F795C0494D874_85ACE08B_108FB.jpg'
};
// Each [lateral, outward] position is read from a viewer facing the entrance.
const gateFrame=(name,u,v)=>name==='north'?[553-u,261-v]:[931+v,701-u];
function gateRect(name,u,v,w,d) {
  return [[u-w/2,v-d/2],[u+w/2,v-d/2],[u+w/2,v+d/2],[u-w/2,v+d/2]]
    .map(([a,b])=>gateFrame(name,a,b));
}
const otherGateForecourts=[gateRect('north',0,10,35,23),gateRect('east',0,5.4,28,12)];
const otherGateObstacles=[
  // Central slab, end piers, utility pavilion and longitudinal pedestrian rails.
  ...[[0,0,17.3,1.57],[-5.2,-4.9,2.92,2.16],[8.78,2.1,.19,4.0],
      [-8.78,2.1,.19,4.0],[15,-1.1,.19,7.9],[-15,-1.1,.19,7.9],
      [0,-13.4,.34,.34]].map(r=>gateRect('north',...r)),
  // The tower, adjacent masonry and glass pavilion, and small center shelter.
  ...[[-9.9,0,2.60,1.16],[-6.31,-1.52,4.78,3.36],[-2.84,-2.35,2.36,1.65],
      [2.5,.27,2.27,2.42],[12,-4.1,.18,.18],[-12,-9.3,.18,.18],
      [-2.23,1.12,.44,.42],[8.94,1.2,.44,.42]].map(r=>gateRect('east',...r))
];
const otherGateGlyphs={"north":["GMNHMNIMQJLQKKQLKRLlnLpuMKRMhvNKSNevOKROewPKTPbwQLUQZwRLwSKvTKtUJmUorVJmWImXHMXPYXalYGMYQlZGNZQQZSTZWkaFNaVkbGNbSkcGNcRldGNdRleGOeRkfGOfQkgGkhHbhdkiHZiekjHYjekkHVkeklHRlekmHQmeknGPndkoFPodkpFPpdkqEPqckrEPrZksEPsWbsdktFPtWkuFOuXkvINvZlwJLwYlxYlyZlzZl0cl1eh2fg","FefGehHciIciJbiKbiLblMblNblOblPblQblRalSYkTXlUPoVOnWQnXPqYOwZPwaQwbSwcSxdRxeRxfQxgIkgnxhHkhnwiIjinwjIjjnwkGjknwlGjlnwmGjmownGinnwoGjoowpGjpnwqGjqnwrGkrnwsGRsTwtFQtTwuFQuTwvGQvTevhxwHPwTewixxIOxXexjwyJNyYeykwzaeznv0cd0ou","EYYFXaGXcHWcIVdJVdKVdLVdMVeNWeOWePWeQWeRWeSWeTWfUWhVWkWWlXWlYWkZXkaTVaXlbRlcPldPlePffPegQehRfiSfjSgkThlTimTinTjoSkpRnqQZqbprPYrcqsOXsdttMWteuuJVufyvIVvgzwHUwg0xJKxMTxg0yNOyQRyh0zNNziz0jz1jz2ll2nn2qq2uu2wy","FdeGcfHcgHmoIahIlpJWpKRpLQpMQpNQpOQpPQpQRpRRpSRoTQoUQoVQpWQpXRpYRpZQpaNsbMucMwdMxeMyfLygLyhKRhTziKRiUUiWyjJRjWwkIRkXnlIQlYomIQmYpnIQnYqoJPoVqpKOpUpqKMqOOqVprWosXntYluelvflwelxelyUlzUl0Vl1Wk2Wj3Yh"],"east":["ABCBBCCACCJJDACDILEINFIPGIQHIQIIQJJRKJRLKTMKTMtvNKUNabNeeNsyOJUOZ1PBEPJUPX2QBEQK3RBERJ3SHTSV3TGSTV2UERUV1VEPVW0WCMWYgWksXCLXcfXlsYCOYbfYkrZBOZbhZkraCQaZiakrbDQbXrcERcXrdGRdYreHReZrfIQfZrgJQgUVgYrhJQhUriJPiUkimsjJPjSkjmskJQkSkkmslJXlZklmsmJXmmrnJXnmroJWomrpJVplrqJVqlrrKVrlrsLVslrtKVtlruKUujqvMUvjqwMUwkqxMUxkqyMUyipzMUzio0MU0io0vx1NU1jo1vx2AB2NU2kn2wx3AC3NT4AC5AA","CZcDYeEXfFXgGXhHXiH12IYjI03JYjJz3KXjLCELWnMCHMWnNDHNXpOMTOWrO34PMrP35QLrQ35RKrR25SKqTKpULeVNcWRaXOZYPYYghYoqYuvZOVZeiZmwaMUadjalxbGXbcxcFydF0eFpes0fFmfu0gFlgt0hEjhu0iENiSiiw0jEMjTjjw0kFMkVmkw0lFMlWmlwzmFMmUmmwznFMnRmntzoFMoRjotzpFNpRkptzqFNqTkqszrFNrWXrZkrrzsFNsSkspytGNtTjtoxuGQuTjuoxvGjvmxwFewgjwlwxFwyFXyafykxzIQzafzkx0JQ0ae0ku1JP1be1nt2ce","DggEfkFfkGfkHdkIdnJcnKcoLckLmpMckMmpNekOfkPfjQejQqqRfjRqvSfjSrvTdjTmyUciUlyVcfVlyWdfWjyXPQXdeXiyYPTYaeYgyZOwaOubPYbbpcQXccndQZdckeNZecjfNhgNghOfiOfjPUjWfkWelVimWdmfjnVdnflnnqoVdofqpTcpisqRbqjsrOarkusMasmutMZtovuMYurwvMWvrxwNVws1xNVxt1yLTyu1zLTzv10KS0w11KQ1xz2HO3IN","DnoEmpFgsGhsHglHnsIfrJerKdqLOSLdpMOSMcoNOSNYZNbmOOSOYmPPSPWlQOlROjSOmTOpUSsUuzVRvWRyXSgXquXwyYTcYuuYwyZTaZuzaQYauzbGHbOabmmbpycGIcNbcefcmxdGJdMhdnueGJeLhensfHJfLhgJQgSghLQhSgiKOiTYiafjINjaekIMkaekggkimlIMlanmTTmXmnUloTjpRdqQdrPYsPXsdgtRUtbgubgvYfwZfxSSxZfyRUyYfzQe0Re1Sd2Tc3UZ"]};
function buildOtherGates() {
  for(const name of ['north','east']) {
    const north=name==='north';
    const frame=(u,v)=>gateFrame(name,u,v);
    const p=(u,y,v)=>{const [x,z]=frame(u,v);return [x,y,z];};
    const b=(u,y,v,w,h,d,color)=>{const [x,z]=frame(u,v);box(x,y,z,north?w:d,h,north?d:w,color);};
    const column=(u,y,v,r,h,color,n=12)=>{const [x,z]=frame(u,v);cyl(x,y,z,r,h,color,n);};
    function front(u1,y1,u2,y2,v,col) {
      quad(p(u1,y1,v),p(u2,y1,v),p(u2,y2,v),p(u1,y2,v),col);
    }
    function rod(a,b,r,color){
      const ca=p(...a),cb=p(...b),v=unit(sub(cb,ca));
      const ex=unit(cross(v,Math.abs(v[1])<.93?[0,1,0]:[1,0,0])),ey=cross(v,ex);
      const point=(o,t)=>o.map((n,i)=>n+r*(ex[i]*Math.cos(t)+ey[i]*Math.sin(t)));
      for(let i=0;i<6;i++){const t=i*Math.PI/3,s=(i+1)*Math.PI/3;quad(point(ca,t),point(ca,s),point(cb,s),point(cb,t),color);}
    }
    function lettering(glyph,u,y,v,w,h,col) {
      const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
      for(let i=0;i<glyph.length;i+=3){
        const row=alphabet.indexOf(glyph[i]),start=alphabet.indexOf(glyph[i+1]),stop=alphabet.indexOf(glyph[i+2])+1;
        const left=u-w/2,top=y+h/2-row*h/58;
        front(left+start*w/58,top-h/58,left+stop*w/58,top,v,col);
      }
    }
    function inscription(i,u,y,v,w,h,darker,light) {
      // Perspective-corrected silhouettes of each entrance's own inscription.
      lettering(otherGateGlyphs[name][i],u+.018,y-.018,v+.011,w,h,darker);
      lettering(otherGateGlyphs[name][i],u,y,v+.037,w,h,light);
    }
    function rail(u,v,length) {
      b(u,.72,v,.076,.07,length,'#dedfd8');b(u,.18,v,.076,.06,length,'#e4e5dc');
      const n=Math.ceil(length/.22);
      for(let i=0;i<=n;i++){const end=i===0||i===n,along=v+length*(i/n-.5);
        b(u,end?.48:.45,along,end?.095:.037,end?.96:.57,end?.095:.037,end?'#cccfc9':'#e2e4da');
        if(end)b(u,.055,along,.37,.11,.23,'#7a7e77');}
    }
    if(north) {
      // The outward approach has an amber road box. Narrow white rails divide
      // the pedestrian and vehicle openings at either end of the pink granite.
      const apron=gateRect(name,0,4.4,34.2,23.3);
      fill(apron,'#898c87');
      const hatch=gateRect(name,0,10.1,32.7,7.7);
      paint.save();polyPath(hatch);paint.clip();
      for(let j=-30;j<32;j+=5.7)for(const sign of [-1,1])line([frame(j,5.9),frame(j+sign*8.6,14.5)],.16,'#c3ad7c');
      paint.restore();line([...hatch,hatch[0]],.19,'#c3ad7c');
      withMaterial(4,()=>{
        b(0,.095,0,15.53,.19,1.34,'#706c64');
        b(0,1.18,0,15.42,2.16,1.10,'#b6a59a');
        b(0,2.282,0,15.44,.045,1.12,'#c1b1a3');
        for(const s of [-1,1]) {
          const u=s*8.10;
          b(u,1.16,0,.82,2.32,1.42,'#686f6d');
          for(let j=0;j<3;j++)b(u,.24+j*.75,0,.842,.035,1.435,'#858986');
          b(u,2.35,0,.92,.075,1.50,'#8a8f8a');
        }
      });
      withMaterial(5,()=>{
        for(let i=0;i<4;i++)inscription(i,-4.61+i*3.08,1.18,.551,1.62,1.58,'#72542f','#d9b367');
        for(const s of [-1,1]) {rail(s*8.78,2.1,4.0);rail(s*15,-1.1,7.9);}
        // Blue parking plate with its visible white P symbol.
        b(7.29,1.07,.76,.80,1.82,.086,'#3184a0');
        b(7.10,1.69,.819,.035,.32,.022,'#dde3d8');
        for(let j=0;j<7;j++) {
          const a=j/7*Math.PI,b=(j+1)/7*Math.PI;
          rod([7.10+.163*Math.sin(a),1.768+.094*Math.cos(a),.821],
              [7.10+.163*Math.sin(b),1.768+.094*Math.cos(b),.821],.015,'#dbe4d7');
        }
      });
      // Low louvred rooftop silhouetted immediately behind the left end.
      for(const side of [-1,1]){
        const u=side*14.52;
        b(u,.60,.75,.44,1.2,.41,'#a39782');
        for(let j=0;j<8;j++){
          const tip=k=>[u-side*k*.21,1.12+k*.44,.75];
          rod(tip(j),tip(j+1),.074,j%2?'#c05a50':'#e6e3d6');
        }
        obstacle(gateRect('north',u,.75,.54,.52));
        const stem=frame(side*6.4,-8.0),[tx,tz]=stem;
        column(side*6.4,1.9,-8,.20,3.8,'#807057',10);
        for(let k=0;k<13;k++){
          const a=k*2.4,at=(radius,height,ang)=>[tx+radius*Math.cos(ang),height,tz+radius*Math.sin(ang)];
          const joint=at(.95,4.21,a);tri(at(0,3.77,a),at(1.03,4.21,a+.045),joint,'#687e4c');
          for(let j=-3;j<=3;j++)tri(joint,at(2.10,3.95,a+j*.097),at(2,3.73,a+j*.097+.070),k%2?'#60804d':'#789254');
        }
        trees.push([tx,tz,.20]);
      }
      b(-5.2,1.12,-4.9,2.74,2.24,1.98,'#a7a094');
      for(let i=0;i<5;i++)b(-5.2,2.26+i*.116,-4.9,2.92,.071,2.16,i%2?'#5b5d54':'#454943');
      b(-5.2,2.99,-4.9,.81,.65,.69,'#aeb2a9');
      front(-5.49,2.75,-4.91,3.19,-4.546,'#405149');
      withMaterial(5,()=>{
        column(0,3.28,-13.4,.10,6.56,'#a5ada1');
        for(let i=0;i<4;i++){const a=i*Math.PI/2,du=Math.cos(a)*.68,dv=Math.sin(a)*.68;
          rod([0,6.23,-13.4],[du,6.55,-13.4+dv],.044,'#9ca295');
          b(du,6.58,-13.4+dv,.30,.16,.22,'#d6d2bc');}
      });
      // Conifers frame the reference approach. Lateral whorls carry irregular
      // hanging sprays, with enough air between them to see the boughs within.
      for(const side of [-1,1])for(let n=0;n<3;n++) {
        const [tx,tz]=frame(side*(17.1+n*.9),-6-n*8.4),height=8.2+n*.87+(side===1?.56:0);
        if(nearBuilding(tx,tz,.6))continue;
        const brown='#706a56';cyl(tx,height*.41,tz,.13,height*.82,brown,6);
        const evergreen=['#bbcbb4','#aabca6','#b6c6b5','#b9c9ac'];
        for(let layer=0;layer<8;layer++) {
          const t=layer/7,base=height*(.29+t*.65),rad=height*.275*(1-t*.88);
          const branches=layer<5?6:4;
          for(let j=0;j<branches;j++) {
            const a=j*2*Math.PI/branches+layer*.69+n*.38;
            const rr=rad*(.91+.13*Math.sin(j*1.91+layer+n*1.4));
            const dx=Math.cos(a),dz=Math.sin(a),yy=base+Math.sin(3.4*a)*height*.024;
            const bx=tx+dx*rr*.65,bz=tz+dz*rr*.65;
            const shade=evergreen[(j+layer)%4];
            if(layer<4){
              const shoulder=[tx+dx*rr*.25,yy+.09,tz+dz*rr*.25],tip=[bx,yy-.10,bz];
              const left=[tx-dz*.06,yy+.08,tz+dx*.06],right=[tx+dz*.06,yy+.08,tz-dx*.06];
              tri(left,shoulder,tip,brown);tri(right,tip,shoulder,brown);
            }
            leafCard(bx,yy,bz,rr*.74,height*(.113-t*.058),3,shade);
            if(layer<6)leafCard(tx+dx*rr*.88,yy-height*.027,tz+dz*rr*.88,
              rr*.37,height*(.071-t*.022),2,'#bdcbb9');
          }
        }
        ellipse(tx+1.2,tz+.8,height*.23,height*.17,'rgba(52,72,48,.17)');
        trees.push([tx,tz,.17]);
      }
    } else {
      // From Wuyi Street, the red-brown monolith is to the left (south) of
      // the opening. Its four upright characters descend the single tall face.
      fill(gateRect(name,0,.2,24.8,15.6),'#989b94');
      for(const u of [-4.0,7.6])line([frame(u,7.6),frame(u,-7.5)],.13,'#ccb37b');
      withMaterial(4,()=>{
        b(-9.9,4.75,0,2.49,9.5,1.04,'#9f7862');
        for(let j=0;j<12;j++)b(-9.9,.394+j*.79,.001,2.50,.012,1.048,'#8e705c');
        b(-6.31,.20,-1.52,4.78,.4,3.36,'#c7b99e');
        b(-6.31,1.64,-1.52,4.68,2.53,3.24,'#936e60');
        b(-6.31,2.98,-1.52,4.90,.32,3.53,'#b7aa87');
        b(-6.31,2.79,-1.52,5.01,.08,3.61,'#c6c0ab');
        b(-2.84,.89,-2.35,2.36,1.78,1.65,'#ad8371');
      });
      withMaterial(5,()=>{
        for(let i=0;i<4;i++)inscription(i,-9.9,7.64-i*1.90,.524,1.18,1.49,'#62523a','#b59a64');
      });
      // Blue window frames wrap the outer corner of the one-storey lodge.
      withMaterial(3,()=>{
        b(-6.65,1.59,.137,3.49,2.07,.035,'#75908f');
        b(-8.675,1.59,-1.42,.033,2.07,2.65,'#729499');
      });
      withMaterial(5,()=>{
        for(let j=0;j<5;j++)b(-8.40+j*.875,1.59,.169,.051,2.11,.06,'#556f79');
        for(const y of [.57,1.13,2.23,2.62])b(-6.65,y,.17,3.55,.054,.06,'#566f78');
        for(let j=0;j<4;j++)b(-8.70,1.59,-2.78+j*.90,.054,2.13,.048,'#5d7983');
        for(const y of [.57,1.13,2.23,2.62])b(-8.70,y,-1.42,.054,.053,2.74,'#546b76');
        b(-4.31,1.23,.13,.58,1.92,.04,'#564f45');
      });
      // The small four-legged brown shelter has a vented two-tier fabric roof.
      const cu=2.5,cv=.27,points=[];
      for(let j=0;j<8;j++) {
        const a=Math.PI/8+j*Math.PI/4;
        points.push([cu+Math.cos(a)*2.06,cv+Math.sin(a)*1.72]);
      }
      for(const su of [-1,1])for(const sv of [-1,1])b(cu+su*1.41,1.32,cv+sv*1.16,.07,2.64,.07,'#635b4c');
      b(cu,.14,cv,2.27,.28,2.42,'#aaa28e');
      b(cu,.74,cv,1.74,1.04,1.64,'#a28068');
      withMaterial(3,()=>b(cu,1.65,cv,1.62,.85,1.58,'#718c87'));
      for(let j=0;j<8;j++) {
        const a=points[j],g=points[(j+1)%8],mid=[(a[0]+g[0])/2,(a[1]+g[1])/2];
        const rim=([u,v],y)=>p(u,y,v),inner=([u,v],y,k)=>p(cu+(u-cu)*k,y,cv+(v-cv)*k);
        quad(rim(g,2.59),rim(a,2.59),inner(a,3.25,.30),inner(g,3.25,.30),j%2?'#955f59':'#9c655e');
        quad(rim(a,2.60),rim(g,2.60),rim(g,2.48),rim(mid,2.36),'#85544d');
        tri(rim(a,2.60),rim(mid,2.36),rim(a,2.48),'#88564e');
        quad(inner(a,3.26,.29),inner(g,3.26,.29),inner(g,3.38,.27),inner(a,3.38,.27),'#695345');
        tri(inner(g,3.38,.36),inner(a,3.38,.36),p(cu,3.65,cv),j%2?'#805649':'#916150');
      }
      // Retracted gate arms and free space between the lane islands allow play.
      const limitU=10.65,limitV=-2.2;
      column(limitU,1.06,limitV,.045,2.20,'#9ca7a3',8);
      for(const [radius,offset,color] of [[.337,.046,'#a94b42'],[.278,.060,'#f1ebdb']]){
        for(let k=0;k<32;k++){
          const rim=i=>p(limitU+radius*Math.cos(i*Math.PI/16),2.14+radius*Math.sin(i*Math.PI/16),limitV+offset);
          tri(p(limitU,2.14,limitV+offset),rim(k),rim(k+1),color);
        }
      }
      northModels.letters({pos:p},'30',limitU,2.14,limitV+.073,.39,.268,'#3a403e');
      obstacle(gateRect(name,limitU,limitV,.13,.13));
      for(const u of [-1.86,8.52]){
        line([frame(u,1.9),frame(u,6.9)],.10,'#bda15e');
        b(u,.006,2.06,.34,.012,.88,'#777c71');
        for(let k=0;k<7;k++)b(u,.017,1.72+k*.108,.25,.013,.038,'#424a45');
      }
      for(const u of [-2.23,8.94]) {
        const v=u<0?1.12:1.2;
        b(u,.41,v,.44,.82,.42,'#686f69');
        b(u,.87,v,.39,.12,.42,'#b7b9aa');
        rod([u,.91,v],[u,2.85,v-.74],.046,'#dfd8c6');
        for(let j=0;j<4;j++)rod([u,1.07+j*.40,v-.06-j*.154],[u,1.21+j*.40,v-.11-j*.154],.05,'#ad5346');
      }
      for(let i=0;i<3;i++) {
        const u=cu-.72+i*.72,v=cv+1.03;
        b(u,.045,v,.32,.09,.32,'#716d57');
        for(let j=0;j<6;j++)column(u,.10+j*.098,v,.115-(j*.006),.10,j%2?'#d6b44d':'#4a5146',8);
      }
      for(const [u,v] of [[12,-4.1],[-12,-9.3]])withMaterial(5,()=>{
        column(u,3.46,v,.075,6.92,'#c7d1c1',8);
        for(const side of [-1,1]) {
          rod([u,6.6,v],[u+side*.63,7.08,v],.052,'#cdd8c9');
          rod([u+side*.63,7.08,v],[u+side*1.31,7.32,v],.047,'#cdd8c9');
          b(u+side*1.29,7.33,v,.41,.10,.19,'#ecead1');
        }
      });
      const garden=gateRect(name,-11.76,-.14,1.10,3.05);
      fill(garden,'#839363');
    }
  }
}
