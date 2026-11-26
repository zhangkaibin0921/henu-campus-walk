function withMaterial(id,fn){const prior=surface;surface=id;try{return fn()}finally{surface=prior}}
function leafCard(x,y,z,hw,hh,kind,color){
 const p=[x,y,z],c=rgb(color);
 withMaterial(10,()=>{for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])vertex(p,[u*hw,v*hh,kind],c)});
}
const sceneVertex=`attribute vec3 pos,norm,color;attribute float material;attribute vec2 fitted;varying vec2 surveyOffset;
uniform mat4 vp,model;uniform vec3 cameraRight,cameraUp;varying vec3 vPos,vNorm,vColor;varying vec2 leafUV;varying float mat;
void main(){vec4 p=model*vec4(pos,1.);mat=material;surveyOffset=fitted;vColor=color;vNorm=mat3(model)*norm;leafUV=vec2(0.);
if(material>9.5&&material<10.5){p.xyz+=cameraRight*norm.x+cameraUp*norm.y;
vec2 corner=vec2(norm.x>0.?1.:0.,norm.y<0.?1.:0.);leafUV=(vec2(mod(norm.z,2.),floor(norm.z/2.))+mix(vec2(.002),vec2(.998),corner))*.5;vNorm=vec3(0.,1.,0.);}
vPos=p.xyz;p.xz+=fitted;gl_Position=vp*p;}`;
const skyFunctions=`uniform sampler2D skyMap;
vec3 sky(vec3 d){return texture2D(skyMap,vec2(fract(atan(d.x,d.z)*.15915494+1.),.5-asin(clamp(d.y,-1.,1.))*.31830989)).rgb;}`;
const bookstoreGroundCut=`uniform vec4 shopDoor;uniform vec2 shopWell;
bool overShopStair(vec2 p){
 vec2 delta=p-shopDoor.xy;
 float v=dot(delta,shopDoor.zw),u=dot(delta,vec2(shopDoor.w,-shopDoor.z));
 return v>=-.21&&v<shopWell.y&&abs(u)<shopWell.x+.03;
}`;
const sceneFragment=`precision highp float;
varying vec3 vPos,vNorm,vColor;varying vec2 leafUV,surveyOffset;varying float mat;
uniform sampler2D ground,groundMask,foliage,shadowMap,mirrorMap,wireMesh;
uniform vec4 doorCut,doorSize;uniform mat4 sunVP,mirrorVP;uniform vec3 eye;uniform vec2 actor;uniform float walking,mirrorType,clockTime,ghostAvatar;uniform vec4 clipPlane;
`+skyFunctions+bookstoreGroundCut+`
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),v=fract(p);v=v*v*(3.-2.*v);return mix(mix(hash(i),hash(i+vec2(1,0)),v.x),mix(hash(i+vec2(0,1)),hash(i+1.),v.x),v.y);}
float seam(vec2 grid,float width){vec2 q=min(fract(grid),1.-fract(grid));return 1.-smoothstep(width*.3,width,min(q.x,q.y));}
vec3 environment(vec3 ref){vec3 c=sky(ref);float trees=.022+.06*noise(ref.xz*14.)+.028*noise(ref.xz*86.);
return mix(vec3(.22,.295,.23)+.045*noise(ref.xz*77.),c,smoothstep(trees-.025,trees+.018,ref.y));}
vec3 mirrorColor(vec3 fallback,vec2 perturb){vec4 q=mirrorVP*vec4(vPos+vec3(surveyOffset.x,0.,surveyOffset.y),1.);vec2 uv=q.xy/q.w*.5+.5+perturb;float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));return mix(fallback,texture2D(mirrorMap,clamp(uv,.002,.998)).rgb,smoothstep(0.,.035,edge)*step(0.,q.w));}
float shadowLight(vec3 n){vec4 q=sunVP*vec4(vPos+vec3(surveyOffset.x,0.,surveyOffset.y)+n*.16,1.);vec3 p=q.xyz/q.w*.5+.5;
if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return 1.;float sum=0.;
for(int i=0;i<4;i++){vec2 o=vec2(float(i-2*(i/2))-.5,float(i/2)-.5)*.00067;vec2 d=texture2D(shadowMap,p.xy+o).rg;sum+=step(p.z-.00068,d.x+d.y/255.);}
return .70+.30*sum*.25;}
void main(){if(dot(vec4(vPos,1.),clipPlane)<0.)discard;
if(dot(doorCut.zw,doorCut.zw)>.8){
  vec2 outN=doorCut.zw,right=vec2(outN.y,-outN.x);
  float z=-dot(vPos.xz-doorCut.xy,outN),u=dot(vPos.xz-doorCut.xy,right);
  if(z>-.34){
   if(doorSize.w>.5&&z>.012)discard;
   if(abs(u)<doorSize.x+.012&&vPos.y>doorSize.y-.018&&vPos.y<doorSize.y+doorSize.z+.019)discard;
   float eyeZ=-dot(eye.xz-doorCut.xy,outN);
   if(eyeZ<0.&&z>0.){vec3 at=mix(eye,vPos,-eyeZ/(z-eyeZ));
    if(abs(dot(at.xz-doorCut.xy,right))<doorSize.x&&at.y>=doorSize.y&&at.y<=doorSize.y+doorSize.z)discard;}
  }}
vec3 n=normalize(vNorm),c=vColor,V=normalize(eye-vPos),sun=normalize(vec3(-.48,.87,-.34));float dist=distance(eye,vPos);
vec2 uv=vPos.xz;float detail=1.-smoothstep(28.,190.,dist);vec3 refl=reflect(-V,n);
float sh=shadowLight(n);
if((mat>11.5&&mat<12.5)||mat>14.5){
 vec2 pixel=floor(gl_FragCoord.xy),lo=mod(pixel,2.),hi=mod(floor(pixel*.5),2.);
 float threshold=(4.*(2.*mod(lo.x+lo.y,2.)+lo.y)+2.*mod(hi.x+hi.y,2.)+hi.y+.5)/16.;
 if(mat>14.5){
  float grazing=1.-abs(dot(n,V));
  if(threshold>.18+.41*grazing*grazing)discard;
  c=mix(vColor,sky(refl),.38);
 }else{
  vec2 wireUV=vec2(dot(vPos.xz+surveyOffset,vec2(-n.z,n.x)),vPos.y)/vec2(.115,.153);
  vec4 wire=texture2D(wireMesh,wireUV);
  if(wire.a<threshold)discard;
  c=mix(vColor,wire.rgb,.6)*(.85+.18*abs(dot(n,sun)))*sh;
 }
}else if(mat>9.5&&mat<10.5){vec4 a=texture2D(foliage,leafUV);if(a.a<.36)discard;c=a.rgb*vColor*mix(.87,1.08,sh);}
else if(mat>1.5&&mat<2.5){
 if(overShopStair(uv)||length((uv-vec2(552.,707.))/vec2(42.,44.))<.995)discard;
 vec2 tile=(uv+vec2(300.,100.))/1800.;c=texture2D(ground,tile).rgb;
 float kind=texture2D(groundMask,tile).r*255.;
 if(kind>185.&&kind<210.){if(clipPlane.y>.5)discard;
  float breeze=noise(uv*.12+vec2(clockTime*.028,0.));
  float fine=1.-smoothstep(6.,45.,dist);
  float wx=sin(uv.y*2.2+uv.x*.41+clockTime*1.12+4.*breeze)+fine*.31*sin(uv.y*6.3-uv.x*.93+clockTime*1.55);
  float wz=cos(uv.x*.84+uv.y*1.38+clockTime*.83+3.*breeze)+fine*.24*sin(uv.y*4.8+uv.x*.93+clockTime);
  float ripple=(.31+.62*breeze)*(1.-.80*smoothstep(10.,115.,dist));
  vec3 W=normalize(vec3(wx*.018*ripple,1.,wz*.023*ripple)),r=reflect(-V,W);vec3 reflected=environment(r);
  if(mirrorType>.5&&mirrorType<1.5)reflected=mirrorColor(reflected,vec2(wx,wz)*ripple*.0028);
  float fr=.24+.62*pow(1.-abs(dot(W,V)),2.);c=mix(vec3(.255,.336,.170)*(.92+.09*breeze),reflected,fr);
  c+=vec3(.32,.31,.22)*pow(max(0.,dot(r,sun)),115.);c*=mix(1.,sh,.45);
 }else{
  float grain=(noise(uv*16.)-.5)*.050+(hash(floor(uv*29.))-.5)*.036;
  if(kind>85.&&kind<125.){vec2 slab=uv/vec2(1.05,.62);slab.x+=mod(floor(slab.y),2.)*.5;c+=detail*(grain+.035*(hash(floor(slab))-.5)-.075*seam(slab,.022));}
  else if(kind>22.&&kind<66.){c+=detail*(grain+.07*(noise(uv*4.)-.5))+.035*(noise(uv*.42)-.5);}
  else {
   float aggregate=(noise(uv*6.5)-.5)*.036+(noise(uv*.23)-.5)*.026;
   c+=(grain+aggregate)*detail;
  }
  c*=sh;
  vec2 off=(uv-actor-vec2(.06,.04))*vec2(2.6,3.2);c*=1.-walking*.27*exp(-dot(off,off));}
}else{
 float direct=max(dot(n,sun),0.);
 // Diffuse skylight reaches the shaded east elevation. The shadow map attenuates sunlight.
 float illumination=.77+.29*direct*sh+.035*n.y;c*=illumination;
 vec2 wall=abs(n.y)>.65?vPos.xz:vec2(dot(vPos.xz,vec2(-n.z,n.x)),vPos.y);
 if(mat>.5&&mat<1.5&&abs(n.y)<.2){
  vec2 q=fract(wall/vec2(3.45,3.43));float opening=smoothstep(.16,.185,q.x)*(1.-smoothstep(.81,.83,q.x))*smoothstep(.22,.24,q.y)*(1.-smoothstep(.79,.81,q.y));
  vec3 g=mix(vec3(.135,.20,.22),environment(refl),.48);float pane=step(.018,abs(q.x-.49))*step(.014,abs(q.y-.61));
  float bay=hash(floor(wall/vec2(3.45,3.43)));
  float curtain=step(.67,bay)*smoothstep(.22,.25,q.y)*(1.-smoothstep(.29+.32*bay,.31+.32*bay,q.x));
  g=mix(g,vec3(.57,.58,.53)+.027*cos(q.x*156.),curtain*.78);
  g+=vec3(.045,.041,.028)*(bay-.5);
  c=mix(c,mix(vec3(.27,.30,.29),g,pane)*mix(.80,1.,sh),opening);
  c+=detail*(noise(wall*23.)-.5)*.039;
 }else if(mat>12.5&&mat<13.5){
  vec2 rock=vec2(vPos.x*.7+vPos.z*.48,vPos.y);
  float patches=noise(rock*3.8)+.48*noise(rock*9.);
  c+=(patches-.73)*vec3(.21,.182,.158)+.075*(noise(rock*73.)-.5);
  float vein=abs(sin(rock.x*12.+rock.y*6.+7.*noise(rock*4.5)));
  c-=vec3(.045,.044,.038)*(1.-smoothstep(.04,.24,vein));
 }else if(mat>13.5&&mat<14.5){
  float streak=noise(vec2(wall.x*18.,wall.y*1.7))-.5;
  c=vColor*(.84+.12*abs(dot(n,sun)))+vec3(.11,.089,.040)*streak*detail;
 }else if((mat>2.5&&mat<3.5)||mat>10.5){
  vec3 reflected=environment(refl);if(mirrorType>1.5&&n.x<-.72&&vPos.x>392.&&vPos.x<443.&&abs(vPos.z-705.)<46.)reflected=mirrorColor(reflected,vec2(0.));
  float fr=.40+.33*pow(1.-abs(dot(n,V)),2.);c=mix(vColor*vec3(.58,.66,.68)*sh,reflected,fr);c+=.21*pow(max(dot(refl,sun),0.),72.);
  if(mat>10.5)c=mix(c,vColor*vec3(.97,.98,1.03),.55);
 }else if(mat>3.5&&mat<4.5){vec2 panel=wall/vec2(1.26,.64);c+=detail*((noise(wall*24.)-.5)*.040+(hash(floor(panel))-.5)*.022-.067*seam(panel,.017));}
 else if(mat>4.5&&mat<5.5)c+=.13*pow(max(dot(refl,sun),0.),26.)+.023*sky(refl);
 else if(mat>5.5&&mat<6.5){vec2 brick=wall/vec2(.34,.118);brick.x+=mod(floor(brick.y),2.)*.5;c+=detail*((hash(floor(brick))-.5)*.065+.09*seam(brick,.058));}
 else if(mat>6.5&&mat<7.5){c+=(noise(uv*.9)-.5)*.065+(noise(uv*12.)-.5)*.08*detail;}
 else if(mat>7.5&&mat<8.5){float f=.23+.27*pow(1.-abs(dot(n,V)),2.);c=mix(vColor*.82,environment(refl),f);}
}
float haze=1.-exp(-dist*(walking>.5?.00043:.00013));c=mix(c,vec3(.79,.843,.855),clamp(haze,0.,.55));if(ghostAvatar>.5){float rim=pow(1.-abs(dot(n,V)),2.);c=mix(c,vec3(.55,.86,.83),.43)+.16*rim;gl_FragColor=vec4(c,.72+.22*rim);}
else gl_FragColor=vec4(c,1.);}`;
const depthFragment=`precision highp float;varying vec2 leafUV;varying vec3 vPos;varying float mat;uniform sampler2D foliage;
`+bookstoreGroundCut+`
void main(){if(mat>9.5&&mat<10.5&&texture2D(foliage,leafUV).a<.42)discard;
if((mat>11.5&&mat<12.5)||mat>14.5)discard;
if(mat>1.5&&mat<2.5&&(overShopStair(vPos.xz)||length((vPos.xz-vec2(552.,707.))/vec2(42.,44.))<1.))discard;
float d=gl_FragCoord.z;gl_FragColor=vec4(floor(d*255.)/255.,fract(d*255.),0.,1.);}`;
