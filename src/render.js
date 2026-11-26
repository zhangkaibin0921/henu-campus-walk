applySurveyData(CAMPUS);
function surveyPoint(p){const [x,z]=geoXZ(p[0],p[2]);return [x,p[1],z]}
// A static triangle mesh, a painted terrain texture and a small perspective camera.
let vertices=[], surface=0, randomState=865041;
function rand(){randomState=(Math.imul(randomState,1664525)+1013904223)>>>0;return randomState/4294967296}
const shadeCache=new Map();
function rgb(c){if(typeof c!=='string')return c;if(!shadeCache.has(c)){const k=parseInt(c.slice(1),16);shadeCache.set(c,[(k>>16)/255,((k>>8)&255)/255,(k&255)/255])}return shadeCache.get(c)}
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const k=Math.hypot(...a)||1;return a.map(v=>v/k)};
function vertex(p,n,c){vertices.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],surface)}
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a))),t=rgb(col);vertex(a,n,t);vertex(b,n,t);vertex(c,n,t)}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function box(x,y,z,w,h,d,c){const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z-d/2,k=z+d/2;
 quad([l,t,f],[l,t,k],[r,t,k],[r,t,f],c);quad([l,b,f],[l,t,f],[r,t,f],[r,b,f],c);
 quad([r,b,k],[r,t,k],[l,t,k],[l,b,k],c);quad([l,b,k],[l,t,k],[l,t,f],[l,b,f],c);
 quad([r,b,f],[r,t,f],[r,t,k],[r,b,k],c);quad([l,b,k],[l,b,f],[r,b,f],[r,b,k],c)}
function cyl(x,y,z,r,h,c,n=12){for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,p=[x+r*Math.cos(a),y+h/2,z+r*Math.sin(a)],q=[x+r*Math.cos(b),y+h/2,z+r*Math.sin(b)];
 tri([x,y+h/2,z],q,p,c);quad(p,q,[q[0],y-h/2,q[2]],[p[0],y-h/2,p[2]],c)}}
function matMul(a,b){const o=new Float32Array(16);for(let j=0;j<4;j++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o}
function look(eye,target){eye=surveyPoint(eye);target=surveyPoint(target);const f=unit(sub(eye,target)),s=unit(cross([0,1,0],f)),u=cross(f,s);return [s[0],u[0],f[0],0,s[1],u[1],f[1],0,s[2],u[2],f[2],0,-dot(s,eye),-dot(u,eye),-dot(f,eye),1]}
function perspective(angle,aspect,near,far){const v=1/Math.tan(angle/2);return [v/aspect,0,0,0,0,v,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]}
function project(p,m){const q=[...surveyPoint(p),1],at=i=>q.reduce((v,k,j)=>v+k*m[j*4+i],0),w=at(3);return [(at(0)/w*.5+.5)*view.clientWidth,(.5-at(1)/w*.5)*view.clientHeight,w]}
