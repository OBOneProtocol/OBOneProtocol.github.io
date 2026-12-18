/* Workshop: a holographic machine drawn with plain WebGL, no libraries.
   Drag to turn it, take it apart, pick a part, or type a command. Nothing leaves the page. */
(function(){
"use strict";
function $(i){return document.getElementById(i)}
var box=$("holo"),cv=$("holo-gl"),ov=$("holo-2d");if(!box)return;
var gl=cv.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:true}),o2=ov.getContext("2d");
var PRS=[["career-ops",3591,"Keep the data rules when a prompt is cut to fit"],["career-ops",3711,"Detect project-scoped Playwright installs"],["career-ops",7098,"Stop saying “up to date” when the check failed"],["career-ops",7800,"Give slow Windows machines enough time"],["career-ops",8378,"Report a timed-out test batch as killed, not failed"],["career-ops",8791,"Harden the web API against bad requests"],["career-ops",8793,"Make first-time setup start when it should"],["conductor",1831,"Keep workflows alive after a dropped database connection"],["sure",5038,"Show the right logos after a key change"],["ttt",1601,"Make new files follow your tab settings"],["passenger",3188,"Make Define Step bind the step it writes"]];
var ORG={"career-ops":"career-ops-hq",conductor:"conductor-oss",sure:"we-promise",ttt:"eugenioenko",passenger:"Zaneris"};
var PARTS=[
 {n:"Proof",t:"The front ring is what people see. I show a failing test before a fix, and a passing one after.",a:["#work","See the work"],k:["proof","test","bezel","front"]},
 {n:"Open source",t:"Eleven coils, eleven fixes merged into other people’s projects. Pick a coil.",a:["#work","See all of them"],k:["open source","coil","fix","merged","pull request","github","contribution"]},
 {n:"Approval gate",t:"The AI can prepare anything. Nothing gets out until a person opens this.",a:["https://github.com/OBOneProtocol/yourcall","See yourcall, the approval tool I built"],k:["gate","approv","human","safety","yourcall","iris"]},
 {n:"AI core",t:"Where the legwork happens: reading, sorting, drafting, checking.",a:["#how","See how I work"],k:["core","ai","model","agent","engine"]},
 {n:"Automation",t:"The rotor turns repeat work into something that runs the same way every time.",a:["https://github.com/OBOneProtocol/llmops-infra-guide","See a build loop"],k:["automat","rotor","script","workflow","python"]},
 {n:"Cloud and systems",t:"The board is my systems background: Azure, AWS, Docker, Windows Server, Active Directory and networking.",a:["#skills","See my skills"],k:["cloud","system","board","skill","azure","aws","docker","network","windows"]},
 {n:"Service desk",t:"The housing holds everything up: more than four years on an enterprise service desk.",a:["#experience","See my experience"],k:["service","desk","housing","support","experience","job","work history"]}];
var N=PARTS.length,TAU=Math.PI*2,still=matchMedia("(prefers-reduced-motion: reduce)");

/* geometry: every stroke is a camera-facing ribbon, every face a faint fill */
var L=[],F=[],range=[],coils=[],blade;
function seg(a,b,w){w=w||1;[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]].forEach(function(c){L.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],w)})}
function face(p){for(var i=1;i<p.length-1;i++)[p[0],p[i],p[i+1]].forEach(function(v){F.push(v[0],v[1],v[2])})}
function path(p,w,close){for(var i=1;i<p.length;i++)seg(p[i-1],p[i],w);if(close)seg(p[p.length-1],p[0],w)}
function pol(r,a,z){return[r*Math.cos(a),r*Math.sin(a),z||0]}
function arc(r,z,w,a,b,n){n=n||Math.max(6,Math.ceil((b-a)*14));var p=[];for(var i=0;i<=n;i++)p.push(pol(r,a+(b-a)*i/n,z));path(p,w)}
function circ(r,z,w){arc(r,z,w,0,TAU,84)}
function part(fn){var l=L.length/9,f=F.length/3;fn();return[l,L.length/9-l,f,F.length/3-f]}
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var i,j,a;
range[0]=part(function(){[-.06,.06].forEach(function(z){circ(1.1,z,1.6);circ(1,z,1)});for(i=0;i<96;i++){a=i/96*TAU;seg(pol(i%8?1.04:1.01,a,.06),pol(1.09,a,.06),i%8?.7:2)}for(i=0;i<24;i++){a=i/24*TAU;seg(pol(1.1,a,-.06),pol(1.1,a,.06),.8)}for(i=0;i<3;i++)arc(1.19,0,4,i*TAU/3,i*TAU/3+1.35);for(i=0;i<6;i++){var c=pol(1.05,i/6*TAU+.26,.08),q=[];for(j=0;j<7;j++)q.push([c[0]+.035*Math.cos(j/6*TAU),c[1]+.035*Math.sin(j/6*TAU),.08]);path(q,1.4)}});
range[1]=part(function(){for(i=0;i<PRS.length;i++)coils.push(part(function(){var m=i/PRS.length*TAU,h=.21,q=function(r,d,z){return pol(r,m+d,z)};var fr=[q(.64,-h,.12),q(.94,-h,.12),q(.94,0,.12),q(.94,h,.12),q(.64,h,.12),q(.64,0,.12)],bk=fr.map(function(v){return[v[0],v[1],-.12]});path(fr,1.8,true);path(bk,1,true);fr.forEach(function(v,k){if(k!==2&&k!==5)seg(v,bk[k],1.2)});face(fr);for(j=0;j<7;j++){var r=.68+j*.037,d=h+.025;path([q(r,-d,.14),q(r,0,.15),q(r,d,.14),q(r,d,-.14),q(r,0,-.15),q(r,-d,-.14)],1,true)}}))});
range[1]=[coils[0][0],coils.reduce(function(s,c){return s+c[1]},0),coils[0][2],coils.reduce(function(s,c){return s+c[3]},0)];
range[2]=part(function(){circ(.64,.04,2.4);circ(.64,-.04,1);circ(.99,0,1.2);for(i=0;i<8;i++){a=i/8*TAU;seg(pol(.64,a,0),pol(.99,a,0),1);circ2(pol(.6,a,.05),.03)}for(i=0;i<48;i++)seg(pol(.93,i/48*TAU,0),pol(.97,i/48*TAU,0),.8)});
function circ2(c,r){var q=[];for(var k=0;k<9;k++)q.push([c[0]+r*Math.cos(k/8*TAU),c[1]+r*Math.sin(k/8*TAU),c[2]]);path(q,1.2)}
blade=part(function(){var e=[[0,0,0]],k;for(k=1;k<=8;k++){var s=k/8;e.push([-.6*s,.07*Math.sin(s*Math.PI),.02*s])}for(k=1;k<=8;k++){s=k/8;var x=.6*Math.cos(TAU/8)*s,y=.6*Math.sin(TAU/8)*s;e.push([-.6+x-.05*Math.sin(s*Math.PI),y+.09*Math.sin(s*Math.PI),.02])}path(e,1.5,true);face(e);seg([-.06,.06,.01],[-.44,.1,.01],.7)});
/* icosphere */
function ico(div,r){var t=(1+Math.sqrt(5))/2,v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]].map(function(q){return q.map(function(k){return nrm(v[k])})});
 while(div--){var g=[];f.forEach(function(q){var x=mid(q[0],q[1]),y=mid(q[1],q[2]),z=mid(q[2],q[0]);g.push([q[0],x,z],[q[1],y,x],[q[2],z,y],[x,y,z])});f=g}
 var done={};f.forEach(function(q){for(var k=0;k<3;k++){var A=q[k],B=q[(k+1)%3],ka=A.map(function(n){return n.toFixed(3)}).join(),kb=B.map(function(n){return n.toFixed(3)}).join(),id=ka<kb?ka+kb:kb+ka;if(!done[id]){done[id]=1;seg(A.map(function(n){return n*r}),B.map(function(n){return n*r}),r>.36?.6:1.3)}}})}
function nrm(p){var l=Math.hypot(p[0],p[1],p[2]);return[p[0]/l,p[1]/l,p[2]/l]}function mid(p,q){return nrm([p[0]+q[0],p[1]+q[1],p[2]+q[2]])}
range[3]=part(function(){ico(0,.2);ico(1,.4);for(i=0;i<3;i++){var p=[],T=i*TAU/6;for(j=0;j<=60;j++){a=j/60*TAU;p.push([.5*Math.cos(a)*Math.cos(T),.5*Math.sin(a),.5*Math.cos(a)*Math.sin(T)])}path(p,1.6)}});
range[4]=part(function(){circ(.2,.1,1.6);circ(.2,-.1,1);circ(.93,0,2);circ(.9,0,.8);for(i=0;i<18;i++){var lead=[],tr=[];a=i/18*TAU;for(j=0;j<=8;j++){var s=j/8,r=.2+.7*s;lead.push(pol(r,a+.55*s,.12*(1-s*.5)));tr.push(pol(r,a+.55*s+.2,-.12*(1-s*.5)))}path(lead,1.5);path(tr,.8);for(j=0;j<8;j++)face([lead[j],lead[j+1],tr[j+1],tr[j]])}});
range[5]=part(function(){var oct=[];for(i=0;i<8;i++)oct.push(pol(1.02,(i+.5)/8*TAU,0));path(oct,2,true);face(oct);path(oct.map(function(v){return[v[0],v[1],-.05]}),1,true);var ch=[[0,0,.2],[.5,.34,.11],[-.52,.3,.13],[-.36,-.5,.11],[.46,-.46,.13],[.02,.66,.09]];ch.forEach(function(c){var x=c[0],y=c[1],h=c[2],q=[[x-h,y-h,.05],[x+h,y-h,.05],[x+h,y+h,.05],[x-h,y+h,.05]];path(q,2,true);face(q);path(q.map(function(v){return[x+(v[0]-x)*.6,y+(v[1]-y)*.6,.05]}),.8,true);for(j=0;j<6;j++){var d=-h+h*2*(j+.5)/6;[[x+d,y+h,0,1],[x+d,y-h,0,-1],[x+h,y+d,1,0],[x-h,y+d,-1,0]].forEach(function(p){seg([p[0],p[1],.03],[p[0]+p[2]*.035,p[1]+p[3]*.035,0],1)})}});
 for(i=0;i<70;i++){var x=(rnd()*2-1)*.9,y=(rnd()*2-1)*.9,p=[[x,y,.01]];for(j=0;j<3;j++){var l=.06+rnd()*.2,dir=Math.floor(rnd()*8)/8*TAU;x+=Math.cos(dir)*l;y+=Math.sin(dir)*l;if(Math.hypot(x,y)>.92)break;p.push([x,y,.01])}if(p.length>1&&Math.hypot(p[0][0],p[0][1])<.92){path(p,.8);circ2(p[p.length-1],.014)}}});
range[6]=part(function(){[[1.08,.12,2.2],[1.08,0,1],[1.04,-.14,1.4],[.96,-.28,1],[.82,-.42,2],[.3,-.46,1.4]].forEach(function(c){circ(c[0],c[1],c[2])});for(i=0;i<16;i++){a=i/16*TAU;path([pol(1.08,a,.12),pol(1.08,a,0),pol(1.04,a,-.14),pol(.96,a,-.28),pol(.82,a,-.42),pol(.3,a,-.46)],i%4?.7:2);if(i%2===0){var b=a+TAU/16;face([pol(1.08,a,.12),pol(1.08,b,.12),pol(1.04,b,-.14),pol(1.04,a,-.14)]);face([pol(1.04,a,-.14),pol(1.04,b,-.14),pol(.82,b,-.42),pol(.82,a,-.42)])}}});
var floor=part(function(){[1.2,2,2.9,3.9,5].forEach(function(r,k){var p=[];for(j=0;j<=96;j++){a=j/96*TAU;p.push([r*Math.cos(a),-1.75,r*Math.sin(a)])}path(p,k?.7:1.6)});for(i=0;i<36;i++){a=i/36*TAU;seg([1.2*Math.cos(a),-1.75,1.2*Math.sin(a)],[5*Math.cos(a),-1.75,5*Math.sin(a)],.5)}});
var dust=part(function(){for(i=0;i<170;i++){var p=[(rnd()*2-1)*4.5,(rnd()*2-1)*1.9,(rnd()*2-1)*3];seg(p,[p[0]+.012,p[1]+.012,p[2]],.4+rnd()*1.4)}});

/* state */
var ex=still.matches?0:1.9,exT=0,yaw=-.45,pitch=.22,yawT=null,vy=0,vp=0,cam=7,sel=-1,hov=-1,coil=-1,gate=0,gateT=0,glow=0,scan=-9,time=0,lit=PARTS.map(function(){return still.matches?1:0}),pop=PARTS.map(function(){return 0}),paused=still.matches,W=1,H=1,D=1,raf=0,last=0,seen=false,booted=still.matches,drag=null,mobile=false,ptr=null;
var tags=$("tags"),read=$("readout"),btn=[];
/* where things go: names under the menu bar, the machine, names, then the text box. The text box gets the room its longest text needs. */
var top1=90,top2=500,mid=300,half=180;
function zones(){
 var q=read.cloneNode(false),most=72;q.removeAttribute("id");q.removeAttribute("role");q.style.visibility="hidden";box.appendChild(q);
 PARTS.forEach(function(p,i){q.textContent="";q.appendChild(el("h3","",p.n));q.appendChild(el("p","",i===1?"Fix "+PRS.length+" of "+PRS.length+": "+PRS[PRS.length-1][2]+". Merged into "+PRS[PRS.length-1][0]+" (#"+PRS[PRS.length-1][1]+").":p.t));if(i===1){var d=el("div","prs");PRS.forEach(function(r,k){d.appendChild(el("button","",String(k+1)))});q.appendChild(d)}q.appendChild(el("a","",p.a[1]));most=Math.max(most,q.offsetHeight)});
 q.remove();var nav=document.querySelector("header"),bar=nav?nav.offsetHeight:0;
 top1=bar+34;top2=H-parseFloat(getComputedStyle(read).bottom)-most-34;mid=(top1+top2)/2;half=Math.max(90,(top2-top1)/2-44);
}

/* matrices, column-major */
function mul(a,b){var o=[],c,r;for(c=0;c<4;c++)for(r=0;r<4;r++)o.push(a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3]);return o}
function tr(x,y,z){return[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]}
function rx(t){var c=Math.cos(t),s=Math.sin(t);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]}
function ry(t){var c=Math.cos(t),s=Math.sin(t);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]}
function rz(t){var c=Math.cos(t),s=Math.sin(t);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]}
var FOV=Math.tan(.3),P,V;
function persp(){var n=.1,f=40,q=1/FOV;P=[q/(W/H),0,0,0,0,q,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]}
var REST=[.3,.16,.05,0,-.1,-.24,-.34],OUT=[2.5,1.7,.9,.05,-.85,-1.75,-2.6],SPIN=[.1,0,0,.35,-1.1,0,0];
function place(i){var z=REST[i]+(OUT[i]-REST[i])*ex;return mul(mul(V,tr(0,pop[i]*.16,z)),rz(time*SPIN[i]*(1+glow)))}
function proj(m,p){var x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],z=m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14];return[(x/(-z*FOV*(W/H))+1)*W/2,(1-y/(-z*FOV))*H/2,-z]}

/* programs */
var pL,pF,pG,pB,bufL,bufF,bufQ,fb=[];
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,"precision mediump float;"+f]].forEach(function(q){var s=gl.createShader(q[0]);gl.shaderSource(s,q[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p:p,u:u,a:function(k){return gl.getAttribLocation(p,k)}}}
function buffer(d){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return b}
function init(){
 pL=prog("attribute vec3 a,b,c;uniform mat4 M,P;uniform vec2 R;uniform float K;varying float s,w,y,d;void main(){vec4 A=M*vec4(a,1.),B=M*vec4(b,1.);vec4 pa=P*A,pb=P*B;vec2 q=(pb.xy/pb.w-pa.xy/pa.w)*R;float l=length(q);q=l>.001?q/l:vec2(1.,0.);vec4 p=mix(pa,pb,c.y);w=c.z*K*.5*clamp(6.5/p.w,.5,1.7)+1.;p.xy+=vec2(-q.y,q.x)*c.x*w/R*p.w;s=c.x*w;vec4 v=mix(A,B,c.y);y=v.y;d=p.w;gl_Position=p;}",
  "uniform vec3 C;uniform float O,S,Z;varying float s,w,y,d;void main(){float e=1.-smoothstep(w-1.2,w,abs(s));float f=clamp(1.25-(d-Z)*.22,.25,1.5);float b=exp(-abs(y-S)*9.)*1.6;gl_FragColor=vec4((C*min(O*f,.95)+vec3(.6,.9,1.)*b*min(O,.6))*e,0.);}");
 pF=prog("attribute vec3 a;uniform mat4 M,P;void main(){gl_Position=P*M*vec4(a,1.);}","uniform vec3 C;uniform float O;void main(){gl_FragColor=vec4(C*O,0.);}");
 pG=prog("attribute vec2 a;uniform mat4 P;uniform vec3 X;uniform float Z;varying vec2 v;void main(){v=a;gl_Position=P*vec4(X+vec3(a*Z,0.),1.);}","uniform vec3 C;uniform float O;varying vec2 v;void main(){float r=length(v);float g=pow(max(0.,1.-r),2.6)+.5*exp(-abs(v.y)*26.)*pow(max(0.,1.-abs(v.x)),3.);gl_FragColor=vec4(C*g*O,0.);}");
 pB=prog("attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}","uniform sampler2D T;uniform vec2 D;uniform float O;varying vec2 v;void main(){vec4 c=texture2D(T,v)*.227;c+=(texture2D(T,v+D*1.38)+texture2D(T,v-D*1.38))*.316;c+=(texture2D(T,v+D*3.23)+texture2D(T,v-D*3.23))*.0703;gl_FragColor=vec4(c.rgb*O,0.);}");
 bufL=buffer(L);bufF=buffer(F);bufQ=buffer([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]);
 fb=[0,1].map(function(){return{f:gl.createFramebuffer(),t:gl.createTexture()}});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
}
function size(){
 var r=cv.getBoundingClientRect();mobile=innerWidth<=760;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);
 [cv,ov].forEach(function(c){c.width=Math.round(W*D);c.height=Math.round(H*D)});o2.setTransform(D,0,0,D,0,0);persp();if(!mobile)zones();
 if(gl){fb.forEach(function(b){b.w=Math.max(2,cv.width>>2);b.h=Math.max(2,cv.height>>2);gl.bindTexture(gl.TEXTURE_2D,b.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,b.w,b.h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1])});gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.t,0)});gl.bindFramebuffer(gl.FRAMEBUFFER,null)}kick()}
var CY=[.24,.74,1],AM=[1,.5,.06],GR=[.08,1,.4];
function color(i){return i===2?(gateT?GR:AM):i===3?[.2,.68,1]:CY}
function attr(p,k,n,s,o){var l=p.a(k);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,s,o)}
function scene(w,h,thick){
 function lines(){gl.useProgram(pL.p);gl.bindBuffer(gl.ARRAY_BUFFER,bufL);attr(pL,"a",3,36,0);attr(pL,"b",3,36,12);attr(pL,"c",3,36,24);gl.uniformMatrix4fv(pL.u.P,false,P);gl.uniform2f(pL.u.R,w/2,h/2);gl.uniform1f(pL.u.K,thick);gl.uniform1f(pL.u.S,scan);gl.uniform1f(pL.u.Z,cam)}
 function ln(r,m,c,o){if(o<.01)return;gl.uniformMatrix4fv(pL.u.M,false,m);gl.uniform3fv(pL.u.C,c);gl.uniform1f(pL.u.O,o);gl.drawArrays(gl.TRIANGLES,r[0],r[1])}
 function fl(r,m,c,o){if(o<.002||!r[3])return;gl.uniformMatrix4fv(pF.u.M,false,m);gl.uniform3fv(pF.u.C,c);gl.uniform1f(pF.u.O,o);gl.drawArrays(gl.TRIANGLES,r[2],r[3])}
 var ms=PARTS.map(function(_,i){return place(i)}),near1=Math.min(1,Math.max(0,ex)),base=[.62,.2,.42,.3,.13,.1,.16],full=[.72,.42,.8,.5,.66,.66,.6],op=lit.map(function(v,i){return v*(base[i]+(full[i]-base[i])*near1)*(sel<0?(hov===i?1.6:1):sel===i?1.45:.28)});
 var phi=gate*1.12,bl=[];for(var i=0;i<8;i++)bl.push(mul(mul(mul(ms[2],rz(i/8*TAU)),tr(.6,0,.02)),rz(-phi)));
 gl.useProgram(pF.p);gl.bindBuffer(gl.ARRAY_BUFFER,bufF);attr(pF,"a",3,12,0);gl.uniformMatrix4fv(pF.u.P,false,P);
 PARTS.forEach(function(_,i){if(i===1)coils.forEach(function(c,k){fl(c,ms[1],CY,op[1]*(coil===k?.6:.07))});else fl(range[i],ms[i],color(i),op[i]*(i===4?.028:.05))});bl.forEach(function(m){fl(blade,m,color(2),op[2]*.07)});
 lines();ln(floor,V,CY,.2);ln(dust,mul(V,ry(time*.03)),CY,.5);
 PARTS.forEach(function(_,i){if(i===1)coils.forEach(function(c,k){ln(c,ms[1],coil===k?[.9,1,1]:CY,op[1]*(sel===1&&coil>=0&&coil!==k?.45:1)*.75)});else ln(range[i],ms[i],color(i),op[i])});bl.forEach(function(m){ln(blade,m,color(2),op[2])});
 var m=ms[3];gl.useProgram(pG.p);gl.bindBuffer(gl.ARRAY_BUFFER,bufQ);attr(pG,"a",2,8,0);gl.uniformMatrix4fv(pG.u.P,false,P);gl.uniform3f(pG.u.X,m[12],m[13],m[14]);gl.uniform1f(pG.u.Z,1.15+glow*1.6+.05*Math.sin(time*2.2));gl.uniform3fv(pG.u.C,[.35,.8,1]);gl.uniform1f(pG.u.O,op[3]*(.3+glow*.9));gl.drawArrays(gl.TRIANGLES,0,6);
}
/* the picture is drawn on solid black and blended into the page in CSS (screen in dark, inverted multiply in light);
   a transparent canvas with added-up light shows as a dark shadow in Safari */
function light(){return document.documentElement.getAttribute("data-theme")==="light"}
function quad(t,dx,dy,o){gl.useProgram(pB.p);gl.bindBuffer(gl.ARRAY_BUFFER,bufQ);attr(pB,"a",2,8,0);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform2f(pB.u.D,dx,dy);gl.uniform1f(pB.u.O,o);gl.drawArrays(gl.TRIANGLES,0,6)}
function render(){
 function to(b){gl.bindFramebuffer(gl.FRAMEBUFFER,b?b.f:null);gl.viewport(0,0,b?b.w:cv.width,b?b.h:cv.height);gl.clearColor(0,0,0,b?0:1);gl.clear(gl.COLOR_BUFFER_BIT)}
 var A=fb[0],B=fb[1];to(A);scene(A.w,A.h,1.1);
 for(var i=0;i<3;i++){var s=1+i*1.4;to(B);quad(A.t,s/A.w,0,1);to(A);quad(B.t,0,s/A.h,1)}
 to(null);scene(cv.width,cv.height,D);quad(A.t,0,0,(.7+.25*Math.min(1,Math.max(0,ex)))*(light()?.4:1));
}
function overlay(){
 o2.clearRect(0,0,W,H);if(mobile)return;
 var show=ex>.75&&booted;tags.classList.toggle("on",show);if(!show)return;
 /* names alternate above and below the parts, kept apart from each other */
 [0,1].forEach(function(row){var list=[];PARTS.forEach(function(_,i){if(i%2===row){var c=proj(place(i),[0,0,0]);list.push({i:i,x:c[0],cx:c[0],cy:c[1],w:btn[i].offsetWidth})}});list.sort(function(a,b){return a.x-b.x});
  for(var k=1;k<list.length;k++){var g=(list[k].w+list[k-1].w)/2+14;if(list[k].x-list[k-1].x<g)list[k].x=list[k-1].x+g}
  var over=list[list.length-1].x+list[list.length-1].w/2-(W-16);if(over>0)for(k=list.length-1;k>=0;k--){list[k].x-=over;if(k&&list[k].x-list[k-1].x>=(list[k].w+list[k-1].w)/2+14)break}
  var under=16-(list[0].x-list[0].w/2);if(under>0)for(k=0;k<list.length;k++){list[k].x+=under;if(k+1<list.length&&list[k+1].x-list[k].x>=(list[k].w+list[k+1].w)/2+14)break}
  list.forEach(function(q){var y=row?top2:top1,hot=sel===q.i||hov===q.i,edge=proj(place(q.i),[0,0,0]),dy=row?1:-1,rr=H/2/(edge[2]*FOV)*1.12;
   btn[q.i].style.transform="translate("+(q.x-q.w/2).toFixed(1)+"px,"+(y-20).toFixed(1)+"px)";
   o2.strokeStyle=light()?(hot?"#0e2430":q.i===2?"#925f00aa":"#036c9699"):hot?"#ffffff":q.i===2?"#ffc061aa":"#6fe0ff88";o2.lineWidth=hot?2:1.2;o2.beginPath();o2.moveTo(q.x,y-dy*20);o2.lineTo(q.x,y-dy*34);o2.lineTo(q.cx,q.cy+dy*rr);o2.stroke();o2.fillStyle=o2.strokeStyle;o2.beginPath();o2.arc(q.cx,q.cy+dy*rr,3,0,TAU);o2.fill()})});
}
function ease(v,t,k,dt){return still.matches||paused&&!booted?t:v+(t-v)*(1-Math.exp(-k*dt))}
function frame(now){
 raf=0;var dt=Math.min(.05,(now-last)/1000||.016);last=now;
 if(seen&&!booted&&lit[0]>.98){booted=true}
 if(!paused)time+=dt;
 lit.forEach(function(v,i){if(seen)lit[i]=still.matches?1:Math.min(1,v+dt*(i===3?1.6:.9)*(time>i*.16?1:0))});
 ex=ease(ex,exT,still.matches?99:2.6,dt);gate=ease(gate,gateT,5,dt);glow=ease(glow,0,1.6,dt);
 pop.forEach(function(v,i){pop[i]=ease(v,sel===i&&exT?1:0,6,dt)});
 if(scan>-3)scan-=dt*2.2;
 if(!drag){if(yawT!==null){yaw=ease(yaw,yawT,3,dt);pitch=ease(pitch,.2,3,dt);if(Math.abs(yaw-yawT)<.005)yawT=null}else{yaw+=vy*dt;pitch+=vp*dt;vy*=Math.pow(.12,dt);vp*=Math.pow(.12,dt);if(!paused&&!exT&&sel<0&&Math.abs(vy)<.3)yaw+=dt*.16}}
 pitch=Math.max(-1.2,Math.min(1.2,pitch));
 var wide=1.65+(3.85-1.65)*Math.min(1,ex),tall=1.85+.5*Math.min(1,ex),open=Math.min(1,Math.max(0,ex)),want=Math.max(mobile?tall/FOV:(1-open)*1.85/FOV+open*(1.25*H/(2*half*FOV)+1.3),wide/(FOV*W/H));cam=ease(cam,want,4,dt);if(!booted)cam=want;
 var side=mobile?0:.2*(1-Math.min(1,Math.max(0,ex)))*Math.min(1,Math.max(0,W/H-1.1)*2);V=mul(mul(tr(side*cam*FOV*W/H,mobile?0:((1-open)*.17+open*(1-2*mid/H))*cam*FOV,-cam),rx(pitch)),ry(yaw));
 render();overlay();
 var busy=drag||!booted||yawT!==null||Math.abs(vy)+Math.abs(vp)>.01||Math.abs(ex-exT)>.002||Math.abs(gate-gateT)>.002||glow>.01||scan>-3||Math.abs(cam-want)>.003;
 if(seen&&!document.hidden&&(!paused||busy))raf=requestAnimationFrame(frame);
}
function kick(){if(!raf&&P&&gl)raf=requestAnimationFrame(frame)}

/* what it says */
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function tell(h,t,link){read.textContent="";read.classList.toggle("gate",sel===2);read.classList.toggle("go",sel===2&&gateT===1);read.appendChild(el("h3","",h));var p=el("p","",t);read.appendChild(p);if(link){var a=el("a","",link[1]);a.href=link[0];read.appendChild(a)}return p}
function showCoil(k){coil=k;var r=PRS[k];[].forEach.call(read.querySelectorAll(".prs button"),function(b,i){b.setAttribute("aria-pressed",String(i===k))});read.querySelector("p").textContent="Fix "+(k+1)+" of "+PRS.length+": "+r[2]+". Merged into "+r[0]+" (#"+r[1]+").";var a=read.querySelector("a");a.href="https://github.com/"+ORG[r[0]]+"/"+r[0]+"/pull/"+r[1];a.textContent="Read this fix";kick()}
function pick(i){
 sel=i;coil=-1;btn.forEach(function(b,k){b.setAttribute("aria-pressed",String(k===i))});
 if(i<0){tell("Open","Each part is something I do. Pick a name to see the work behind it.");kick();return}
 if(!exT)apart(true);var p=PARTS[i],t=tell(p.n,p.t,p.a);
 if(i===1){var d=el("div","prs");PRS.forEach(function(r,k){var b=el("button","",String(k+1));b.type="button";b.setAttribute("aria-label",r[0]+" "+r[1]+": "+r[2]);b.setAttribute("aria-pressed","false");b.onclick=function(){showCoil(k)};d.appendChild(b)});t.after(d)}
 kick();
}
var bA,bG;
/* on a phone the buttons sit below the machine: bring it back into view when one is used */
function face(){if(!mobile)return;var t=cv.getBoundingClientRect().top,nav=document.querySelector("header"),n=nav?Math.max(0,nav.getBoundingClientRect().bottom):0;if(t<n-60)scrollBy({top:t-n,behavior:still.matches?"auto":"smooth"})}
function apart(on){exT=on?1:0;$("workshop").classList.toggle("open",on);vy=vp=0;var base=on?-1.02:-.4;yawT=base+Math.round((yaw-base)/TAU)*TAU;if(!on){sel=-1;coil=-1;btn.forEach(function(b){b.setAttribute("aria-pressed","false")});read.textContent=""}bA.textContent=on?"Put it back":"Take it apart";kick()}
function openGate(on){gateT=on?1:0;bG.textContent=on?"Close the gate":"Open the gate";if(on){glow=still.matches?0:1.5}kick()}
function holdGate(on){if(!exT)apart(true);sel=2;coil=-1;btn.forEach(function(b,k){b.setAttribute("aria-pressed",String(k===2))});openGate(on);gateSay()}
function ready(){tell("Ready","Click the machine to open it, or type a command.")}
function gateSay(){if(gateT)tell("Gate open","You said yes, so the work goes through. Once.",PARTS[2].a);else tell("Gate closed","Back to waiting for a person.",PARTS[2].a)}
function run(s){
 s=s.toLowerCase().trim();var i,k;function has(){return[].some.call(arguments,function(w){return s.indexOf(w)>=0})}
 if(!s)return;
 if(has("apart","explode","expand","disassemble","open up")){apart(true);tell("Open","Each part is something I do. Pick a name to see the work behind it.")}
 else if(has("assemble","put it","back together","rebuild","together")){apart(false);ready()}
 else if(has("scan")){scan=2.2;tell("Scan complete","Four-plus years on a service desk. Eleven fixes merged into five open-source projects. A person approves what ships.",["#contact","Get in touch"])}
 else if(has("close")&&has("gate","it"))holdGate(false)
 else if(has("open","unlock","approve")&&has("gate","approve"))holdGate(true)
 else if(has("spin","rotate","turn")){yawT=null;vy=still.matches?0:9;tell("Spinning","Grab it to stop.")}
 else if(has("resume","résumé","cv")){tell("Resume","One page, PDF.",["resume.pdf","Open the resume"])}
 else if(has("hire","email","contact","talk","call jesse")){glow=still.matches?0:2;tell("Good choice","Send Jesse a message.",["#contact","Get in touch"])}
 else if(has("who","about","jesse")){tell("Jesse Obymako","IT support and systems, AI workflow automation, and cloud. Four-plus years on a service desk, and fixes merged into open-source projects.",["#experience","See the experience"])}
 else if(has("pause","stop","freeze")){if(!paused)bP.click();tell("Paused","Holding still.")}
 else if(has("project","work")&&!has("workflow","work history","network")){tell("Projects","yourcall, tierline, payoffpath and llmops-infra-guide, all public.",["#work","See the projects"])}
 else if(has("help","what can","command"))tell("Try these","take it apart, scan, open the gate, spin, show the fixes, cloud, resume, hire jesse");
 else{for(i=0;i<N;i++)for(k=0;k<PARTS[i].k.length;k++)if(new RegExp("\\b"+PARTS[i].k[k]).test(s)){pick(i);return}tell("Not on the list","This box knows a short list of commands. Try: take it apart, scan, open the gate, hire jesse.")}
}
PARTS.forEach(function(p,i){var b=el("button","",p.n);b.type="button";b.setAttribute("aria-pressed","false");b.onclick=function(){pick(sel===i?-1:i);face()};b.onmouseenter=function(){hov=i;kick()};b.onmouseleave=function(){hov=-1;kick()};btn.push(b);tags.appendChild(b)});
function key(t,fn,c){var b=el("button",c||"",t);b.type="button";b.onclick=function(){fn();face()};$("keys").appendChild(b);return b}
bA=key("Take it apart",function(){run(exT?"assemble":"take it apart")},"main");
bG=key("Open the gate",function(){holdGate(!gateT)});
key("Scan",function(){run("scan")});
var bP=key(paused?"Play":"Pause",function(){paused=!paused;bP.textContent=paused?"Play":"Pause";vy=vp=0;kick()});
$("cmd").onsubmit=function(e){e.preventDefault();run($("cmd-in").value);$("cmd-in").value="";if(mobile)$("cmd-in").blur();face()};

/* pointer */
function near(x,y){
 var best=-1,bd=26,i,k,R=[1.05,.8,.64,.36,.75,.85,1.02];
 if(sel===1&&exT){var m=place(1),bc=-1,cd=34;for(k=0;k<PRS.length;k++){var q=proj(m,pol(.79,k/PRS.length*TAU,0)),d=Math.hypot(q[0]-x,q[1]-y);if(d<cd){cd=d;bc=k}}if(bc>=0)return{part:1,coil:bc}}
 for(i=0;i<N;i++){var M=place(i);for(k=0;k<80;k++){q=proj(M,pol(R[i]*(k<40?1:.5),k/40*TAU,0));d=Math.hypot(q[0]-x,q[1]-y)+(k<40?0:8);if(d<bd){bd=d;best=i}}}
 var c=proj(place(3),[0,0,0]);if(Math.hypot(c[0]-x,c[1]-y)<H/2/(c[2]*FOV)*.4)best=3;
 if(!exT)best=Math.hypot(c[0]-x,c[1]-y)<H/2/(c[2]*FOV)*1.2?ALL:-1;
 return{part:best,coil:-1}}
var ALL=99;
cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,t:e.timeStamp,m:0};vy=vp=0;yawT=null;cv.classList.add("grab");try{cv.setPointerCapture(e.pointerId)}catch(x){}kick()});
cv.addEventListener("pointermove",function(e){
 if(!drag){if(e.pointerType==="touch"||!V)return;var r=cv.getBoundingClientRect(),n=near(e.clientX-r.left,e.clientY-r.top);if(n.part!==hov){hov=n.part;cv.classList.toggle("hit",hov>=0);kick()}return}
 var dx=e.clientX-drag.x,dy=e.clientY-drag.y,dt=Math.max(8,e.timeStamp-drag.t)/1000;drag.m+=Math.abs(dx)+Math.abs(dy);yaw+=dx*.0075;pitch+=dy*.0055;vy=Math.max(-9,Math.min(9,.5*vy+.5*dx*.0075/dt));vp=Math.max(-5,Math.min(5,.5*vp+.5*dy*.0055/dt));drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp;kick()});
function drop(e){if(!drag)return;var tap=drag.m<6;drag=null;cv.classList.remove("grab");if(still.matches||paused)vy=vp=0;
 if(tap&&e.type==="pointerup"){var r=cv.getBoundingClientRect(),n=near(e.clientX-r.left,e.clientY-r.top);vy=vp=0;if(n.coil>=0)showCoil(n.coil);else if(n.part===ALL)run("take it apart");else if(n.part>=0)pick(n.part);else if(sel>=0)pick(-1)}kick()}
cv.addEventListener("pointerup",drop);cv.addEventListener("pointercancel",drop);cv.addEventListener("pointerleave",function(){hov=-1;cv.classList.remove("hit")});
addEventListener("resize",size);new MutationObserver(kick).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});document.addEventListener("visibilitychange",kick);
try{if(!gl)throw new Error("no webgl");init()}catch(err){gl=null;box.classList.add("flat");tags.classList.add("on")}
cv.addEventListener("webglcontextlost",function(e){e.preventDefault();cancelAnimationFrame(raf);raf=1});cv.addEventListener("webglcontextrestored",function(){raf=0;init();size()});
ready();size();
if("IntersectionObserver" in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)kick()},{threshold:.15}).observe(box);else{seen=true;kick()}
})();
