import{A as e,C as t,D as n,F as r,I as i,L as a,M as o,O as s,_ as c,a as l,b as u,d,f,g as p,h as m,m as h,o as g,p as _,r as v,s as y,v as b,w as x,y as S}from"./shared-webgl-CjCNR2sS.js";import{B as C,R as w,b as T,x as E}from"./shared-banks-drift-D44XmcjF.js";import{I as ee,M as D,j as te,k as ne,n as re}from"./shared-generators-f6gDbD77.js";import{c as O,l as ie,n as ae}from"./shared-bridge-reach-D_iPdQI0.js";import{_ as oe,n as se,t as k,v as ce,y as le}from"./shared-landing-DzXcl0WI.js";import{tt as A}from"../ensulo.js";import{a as ue,c as j,n as M,o as de,s as fe}from"./shared-keyframes-BMQFJbZd.js";import{b as pe,h as me,w as N}from"./shared-constants-BzPf6AdJ.js";import{n as P,t as F}from"./shared-color-6wguWU-s.js";import{i as he,o as ge,s as I}from"./shared-grades-EI7SNp_G.js";import{t as L}from"./shared-bridge-model-B0O-cVsr.js";import{o as R}from"./shared-landing-BFTafI8u.js";var z={name:`bird-kingfisher-hovering`,scene:`day`,width:13.76,height:14.72,unit:16,layers:[[`#1D2022`,.9,1],[`#1D2022`,1,1],[`#F7F7F5`,1,2],[`#1D2022`,1,4],[`#F7F7F5`,1,3]],rings:`BSBEBJBGBEBEBDBSBMBMBM,PRJLZbPhBTSCKIGMAcoBfa/DdwD0B+B8BgBPtBhC5BmEeuBQdzB1C2CQ3C8DkBZ9BaiCnB7CUoBkBSgBQOcPTRTTPVnCzByEFFHDBCEIGECyBDHHBBAEIICEeDHHBBAEIICE,0IoBUQiBgBOaOLRLNPLRpBzBqBa2CnBxDxBzBdU0BmC0BJ9FjBGuBoBKTnBUoBlCKoBdtBrDwDkFISWMcQQiBRBLHFNAnBhB6BGCBDFDFDECIgBGEDBHDFBCCIkBGEDBHDFBCCI`},B=`kingfisherFlight`,V={blade:{layer:3,polygon:3},spots:4,root:[-.4,9.1],back:[.72,-.69]},H={up:1,mid:.3,down:-.8},_e=te({name:B,defaults:{beat:1,chord:1},layers:[],build:({beat:e,chord:t})=>{let[n,r]=V.root,i=Math.hypot(V.back[0],V.back[1]),a=V.back[0]/i,o=V.back[1]/i,s=-o,c=a,l=([i,l])=>{let u=((i-n)*a+(l-r)*o)*t,d=((i-n)*s+(l-r)*c)*e;return[n+a*u+s*d,r+o*u+c*d]},u=([e,t])=>[-e,t],d={},f=[];if(le(z).forEach((e,t)=>{let n=e.polygons.map((e,n)=>{let r=t===V.spots||t===V.blade.layer&&n===V.blade.polygon,i=e=>e.map(e=>u(r?l(e):e));return D({outer:i(e.outer),...e.holes===void 0?{}:{holes:e.holes.map(i)}})}).filter(e=>e!==null);n.length!==0&&(d[ce(t)]=n,f.push(...n))}),f.length===0)throw new ne(`kingfisherFlight came out empty.`);return d.main=f,{parts:d,bounds:ee(f.map(e=>e.outer))}}});function ve(e){if(e.beat===`deep`)return 0;if(e.beat!==`itanda`)return 1;let t=(e.beatTime-de.start)/U.descentFadeS;return 1-Math.min(1,Math.max(0,t))}var U={kingfisherLength:.6,descentFadeS:.4,reflection:{length:1.8,beam:.7,leastPx:1.5,lift:.01,mostAhead:4,slivers:[{drop:.012,width:.9,shift:0,px:3.5,opacity:.46},{drop:.05,width:.62,shift:.1,px:2.5,opacity:.32},{drop:.088,width:.38,shift:-.08,px:2,opacity:.22},{drop:.126,width:.18,shift:.06,px:2,opacity:.14}],toNearEnd:.6,endOnNarrow:.5},kingfisherMotifHeight:.55,kingfisherLevelDeg:42,kingfisherBeat:{hz:2.3,up:.4,mid:.58},kingfisherChord:2.2,kingfisherPerchedHeight:.54,kingfisherPerchedPortrait:1.3,kingfisherMin:{ofHeight:.028,ofWidth:.042,minPx:14,spreadMax:2.5},wakeHalfAngleDeg:19.5,wakeLength:5.5,wakePoints:14,wakeRadiusPx:1.6,wakeOpacity:.3,wakeLift:.03,itandaFoam:[{ahead:.55,across:-.12,width:.6,px:3,opacity:.5},{ahead:.68,across:.16,width:.45,px:2.5,opacity:.38},{ahead:.8,across:-.04,width:.3,px:2,opacity:.26}],ledgeSpray:{droplets:16,speed:[1.4,4.4],up:[2.4,5.2],radiusPx:[1.6,4.4],carry:6.4},sprayDroplets:14,spraySpeed:[1.2,2.6],sprayUp:[1.6,3.2],sprayGravity:6,sprayLife:1,sprayRadiusPx:[.9,2.2]},ye={perch:T.anchors.landing?.[`perch:kingfisher`]??null,portrait:T.anchors.landing?.[`perch:kingfisher`]??null};function be(e){let{perch:t,portrait:n}=ye;if(e.beat!==`landing`||t===null)return null;let r=e.channels.boat?.position??t;return{position:t,headingDeg:(Math.atan2(t[0]-r[0],-(t[2]-r[2]))*180/Math.PI%360+360)%360,wing:0,perched:!0,...n===null?{}:{portraitPosition:n}}}function W(e,t){return{color:e,role:t}}function xe(e){let t=U.kingfisherLength,n=(n,r,i,a)=>({id:`kingfisher-${n}`,shape:{gen:`kingfisher`,params:{length:t,pose:r,facing:`left`},seed:e,part:i},fill:a,transform:{position:[0,0,0],rotationY:0,scale:[1,1]},material:`silhouette`,castShadow:!1,receiveShadow:!1}),r=W(A.tehom,`kingfisherDark`),i=W(A.nileMist,`kingfisherLight`),a=W(A.mountElgon,`kingfisherWing`);return[...oe(z,{id:`kingfisher-hover`,position:[0,-U.kingfisherMotifHeight/2,0],height:U.kingfisherMotifHeight,flip:!0}).flatMap(e=>[`hover`,`hoverMid`,`hoverDown`].map(t=>({card:{...e,id:t===`hover`?e.id:`${e.id}:${t}`,shape:{gen:B,params:{beat:t===`hover`?H.up:t===`hoverMid`?H.mid:H.down,chord:U.kingfisherChord},seed:0,...e.shape.part===void 0?{}:{part:e.shape.part}}},part:t,placed:!0}))),{card:n(`perched-body`,`perched`,`body`,r),part:`perched`},{card:n(`perched-belly`,`perched`,`belly`,i),part:`perched`},{card:n(`perched-wing`,`perched`,`wing`,a),part:`perched`}]}var Se=class{constructor(e){N(this,`opaque`,void 0),N(this,`translucent`,[]),N(this,`effects`,void 0),N(this,`seed`,void 0),N(this,`paper`,void 0),N(this,`fills`,void 0),N(this,`table`,void 0),N(this,`bird`,void 0),N(this,`points`,void 0),N(this,`slivers`,void 0),N(this,`waterPlane`,{value:new a(0,1,0,-1e6)}),N(this,`matrix`,new n),N(this,`right`,new i),N(this,`up`,new i),N(this,`back`,new i),N(this,`eye`,new i),N(this,`probe`,new i),N(this,`share`,1),re({kingfisher:ie,[B]:_e}),this.seed=e.seed;let t=xe(e.seed),r=t.map(e=>e.card);this.table=new c(r.map(e=>b(e,0,!1))),this.fills=new v(r),this.paper=p({...e.paper,cardTable:this.table.texture,fills:this.fills.ramp(null),fillRows:this.fills.rows});let o={hover:[],hoverMid:[],hoverDown:[],perched:[]};t.forEach((e,t)=>{o[e.part].push(g(e.card,t,e.placed!==!0).placed)});let u=e=>{let t=l(o[e]),n=new s(t,this.paper);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.name=`ensulo-kingfisher-${e}`,n};this.bird={hover:u(`hover`),hoverMid:u(`hoverMid`),hoverDown:u(`hoverDown`),perched:u(`perched`)},this.opaque=Object.values(this.bird),this.points=new f(2*U.wakePoints+4*U.sprayDroplets+2*U.ledgeSpray.droplets,_(h(e.sprites,this.waterPlane),0)),this.points.mesh.name=`ensulo-wake-spray`,this.points.mesh.renderOrder=10,this.slivers=new f(U.reflection.slivers.length+U.itandaFoam.length,_(h(e.sprites,this.waterPlane),0)),this.slivers.mesh.name=`ensulo-boat-reflection`,this.slivers.mesh.renderOrder=9,this.effects=[this.points.mesh,this.slivers.mesh]}writeBoatReflection(e,t,n,r,i){this.slivers.begin();let a=e.channels.boat,o=ve(e);if(r&&a!==null&&(a.submerged??0)<1&&o>0&&e.beat!==`itanda`){t.matrixWorld.extractBasis(this.right,this.up,this.back),this.eye.setFromMatrixPosition(t.matrixWorld);let r=U.reflection,[s,,c]=a.position,l=-((s-this.eye.x)*this.back.x+(n-this.eye.y)*this.back.y+(c-this.eye.z)*this.back.z);if(l>.1){let u=l*2*Math.tan(t.fov*Math.PI/360)/e.viewport.height,f=(a.headingDeg+a.spinDeg)*Math.PI/180,p=Math.sin(f),m=-Math.cos(f),h=Math.abs(p*this.right.x+m*this.right.z),g=Math.abs(-m*this.right.x+p*this.right.z),_=.5*(r.length*h+r.beam*g),v=2*_/u,y=this.eye.x-s,b=this.eye.z-c,x=Math.hypot(y,b)||1;y/=x,b/=x;let S=r=>(this.probe.set(s+y*r,n,c+b*r).project(t),(.5-.5*this.probe.y)*e.viewport.height),C=p*y+m*b,w=.5*Math.max(r.length*Math.abs(C),r.beam*Math.abs(p*b-m*y)),T=S(w),E=Math.min(1,Math.max(-1,C/.35)),ee=r.toNearEnd*E*.5*r.length*(p*this.right.x+m*this.right.z),D=1-r.endOnNarrow*Math.abs(E)*h,te=1-Math.min(1,Math.abs(C)/.3),ne=e=>{let t=w,n=w+r.mostAhead;if(S(n)-T<=e)return n;for(let r=0;r<14;r++){let r=.5*(t+n);S(r)-T<e?t=r:n=r}return .5*(t+n)};for(let e of r.slivers){let t=ne(e.drop*v),l=.5*Math.max(r.leastPx,e.px)*u,f=e.width*_*D,p=ee+e.shift*_*D,m=[s+y*t+this.right.x*p,n+l+r.lift,c+b*t+this.right.z*p];this.slivers.push(m,[f,d.disc,l/f,0],[i[0],i[1],i[2],e.opacity*(1-(a.submerged??0))*o*te],[0,0,0,0])}}}this.slivers.end()}setParticleShare(e){this.share=Math.min(1,Math.max(0,e))}setLooks(e,t,n){this.paper.uniforms.uFillRamp.value=this.fills.ramp(e),this.paper.uniforms.uFillRampTo.value=this.fills.ramp(t),this.paper.uniforms.uLookWeight.value=n}update(e,t,n){t.matrixWorld.extractBasis(this.right,this.up,this.back),this.eye.setFromMatrixPosition(t.matrixWorld),m(t.matrixWorldInverse,n,this.waterPlane.value),this.placeBird(e,t),this.points.begin(),this.writeWake(e,n),this.writeSpray(e),this.points.end()}jobs(){return[{name:`kingfisher`,object:this.bird.hover,material:this.paper},{name:`wake`,object:this.points.mesh,material:this.points.mesh.material},{name:`boat reflection`,object:this.slivers.mesh,material:this.slivers.mesh.material}]}get bytes(){let e=this.table.records.length*4*16;e+=this.fills.all.length*this.fills.rows*256*4;for(let t of this.opaque)for(let n of Object.values(t.geometry.attributes))e+=n.array.byteLength;return e}dispose(){for(let e of this.opaque)e.geometry.dispose(),e.removeFromParent();this.paper.dispose(),this.table.dispose(),this.fills.dispose(),this.points.dispose(),this.points.mesh.material.dispose(),this.points.mesh.removeFromParent(),this.slivers.dispose(),this.slivers.mesh.material.dispose(),this.slivers.mesh.removeFromParent()}placeBird(e,t){let n=e.channels.kingfisher??be(e);for(let e of this.opaque)e.visible=!1;if(n===null)return;let r=e.viewport.aspectClass===`portrait`,i=(r?n.portraitPosition:void 0)??n.position,{width:a,height:o}=e.viewport,s=U.kingfisherMin,c=Math.max(s.minPx,Math.min(s.ofHeight*o,s.ofWidth*a)),l=-((i[0]-this.eye.x)*this.back.x)-(i[1]-this.eye.y)*this.back.y-(i[2]-this.eye.z)*this.back.z,u=.5*o/Math.tan(t.fov*Math.PI/360),d=n.perched?U.kingfisherPerchedHeight*(r?U.kingfisherPerchedPortrait:1):U.kingfisherMotifHeight,f=l>.001?d*u/l:c,p=Math.max(1,c/f),m=[i[0],i[1],i[2]],h=e.channels.boat;if(p>1&&h!==null&&e.beat!==`landing`&&!n.perched){let e=Math.min(p,s.spreadMax)-1,t=[i[0]-h.position[0],i[1]-h.position[1],i[2]-h.position[2]],n=t[0]*this.right.x+t[1]*this.right.y+t[2]*this.right.z,r=t[0]*this.up.x+t[1]*this.up.y+t[2]*this.up.z;m[0]+=e*(n*this.right.x+r*this.up.x),m[1]+=e*(n*this.right.y+r*this.up.y),m[2]+=e*(n*this.right.z+r*this.up.z)}let g=U.kingfisherBeat,_=(e.time*g.hz%1+1)%1,v=e.reducedMotion||(n.dive??0)>.5||_<g.up?`hover`:_<g.mid?`hoverMid`:`hoverDown`,y=n.perched?this.bird.perched:this.bird[v],b=n.headingDeg*Math.PI/180,x=Math.sin(b)*this.right.x-Math.cos(b)*this.right.z>0?-p:p,S=this.right,C=this.up,w=n.perched?0:-U.kingfisherLevelDeg*(1-(n.dive??0))*Math.PI/180,T=Math.cos(w),E=Math.sin(w);this.matrix.set(S.x*x*T+C.x*p*E,-S.x*x*E+C.x*p*T,this.back.x,m[0],S.y*x*T+C.y*p*E,-S.y*x*E+C.y*p*T,this.back.y,m[1],S.z*x*T+C.z*p*E,-S.z*x*E+C.z*p*T,this.back.z,m[2],0,0,0,1),y.matrix.copy(this.matrix),y.matrixWorld.copy(this.matrix),y.visible=!0}writeWake(e,t){let n=e.channels.boat,r=n?.wake??0;if(n===null||r<=0||(n.submerged??0)>=1)return;let i=(n.headingDeg+n.spinDeg)*Math.PI/180,a=Math.sin(i),o=-Math.cos(i),s=U.wakeHalfAngleDeg*Math.PI/180,c=n.position[0]-a*.9,l=n.position[2]-o*.9,u=[1,1,1];for(let e of[-1,1]){let n=e*s,i=-(a*Math.cos(n)-o*Math.sin(n)),f=-(o*Math.cos(n)+a*Math.sin(n));for(let e=1;e<=U.wakePoints;e++){let n=e/U.wakePoints,a=n*U.wakeLength,o=[c+i*a,t+U.wakeLift,l+f*a];this.points.push(o,[U.wakeRadiusPx,d.point,.6,0],[u[0],u[1],u[2],U.wakeOpacity*r*(1-n)*(1-n)],[0,0,0,0])}}}writeSpray(e){let t=e.channels.steer?.hits??[],n=(e.channels.boat?.headingDeg??0)*Math.PI/180,[r,i]=[Math.sin(n),-Math.cos(n)];for(let e of t){let t=e.age;if(t<0||t>=U.sprayLife)continue;let n=e.rock.startsWith(`ledge-`),[a,o,s]=n?[U.ledgeSpray.speed,U.ledgeSpray.up,U.ledgeSpray.radiusPx]:[U.spraySpeed,U.sprayUp,U.sprayRadiusPx],c=n?U.ledgeSpray.carry*t:0,l=Math.max(1,Math.round((n?U.ledgeSpray.droplets:U.sprayDroplets)*this.share)),u=C(this.seed,`spray`,e.rock),f=1-t/U.sprayLife;for(let n=0;n<l;n++){let n=u.angle(),l=u.range(a[0],a[1]),p=u.range(o[0],o[1]),m=u.range(s[0],s[1]),h=e.at[1]+p*t-.5*U.sprayGravity*t*t;h<e.at[1]-.05||this.points.push([e.at[0]+r*c+Math.cos(n)*l*t,h,e.at[2]+i*c+Math.sin(n)*l*t],[m,d.point,.6,0],[1,1,1,.85*f],[0,0,0,0])}}}},Ce={name:`bird-egret-down`,scene:`day`,width:93.6,height:54,unit:16,layers:[[`#D3DCDD`,1,1],[`#2F302A`,1,2],[`#FAFAF8`,1,1],[`#D3DCDD`,.7,1],[`#FAFAF8`,1,1],[`#E3AC3F`,1,1],[`#2F302A`,1,1]],rings:`BUBMBFB7CBPBYBDBU,mHfzBtBEbNDhBOzBxBvBtBrBzClBnChBdkZgFkFuKqFsFApFpFlFlFjKkf6ElEmE5E5jCVXXZ5BbZZbbgBc6BcYaEIEcUgB4Bc6Be2Bea2C2Beae2C6ByDec0D4B4Cc0Dcc6Be4BesDYXZZdZ5Bb5Bd3Bdb3B5Bbb3BzCb5BZ7Bdd5B5Bfb3Cdb5Bbd5BbXzBkFwE6EiFoFuF2F6FzLtFjF/E1ExErEmHSUegBoBsB0B4BgCiCsCuCLmBGOcFuBSMGE7nB9M+MiBAEGGGIGGCCBBFFHFFFD,6lBoDwEYsBiBoBqBgB2BbhBfhBlBvCpB7CxBxBjGRLXHFcIMMQmB1DJcwBboKOKKOFHBNLRvBJHPVThBdhBpBTnBRFRLEEAGBDCGMIGGCaEOCcAGIAMKSCKQMGKKCIKMCGEAEGGMBAEEAEEFACCGCABEAIOWrJZRFGSeqBVHDAEIOmEzDvDvDrDnDlDjD/C/C5C3C1C+CyC4C0CyC0CwCiFgFwC8E4GvBN2BHFFBBCCGGIGGGEAADFF`},we={name:`bird-egret-mid`,scene:`day`,width:93.6,height:36.12,unit:16,layers:[[`#D3DCDD`,1,1],[`#2F302A`,1,2],[`#FAFAF8`,1,1],[`#D3DCDD`,.7,1],[`#FAFAF8`,1,1],[`#E3AC3F`,1,1],[`#2F302A`,1,1]],rings:`BYBMBFB7CBPBZBDBU,mHauB+BUNmBEQcBuBhD9C7C3CzCvCvCpCpCjChC9BkZgFkFuKqFsFApFpFlFlFjKkf6ElEmE5E5jCVXXZ5BbZZbbgBc6BcYaEIEcUgB4Bc6Be2Bea2C2Beae2C6ByDec0D4B4Cc0Dcc6Be4BesDYXZZdZ5Bb5Bd3Bdb3B5Bbb3BzCb5BZ7Bdd5B5Bfb3Cdb5Bbd5BbXzBkFwE6EiFoFuF2F6FzLtFjF/E1ExErEgeoDyBwBiDuBU8BiBsB0BckCjE/D/D5D1D1DxDtDrDnDlDhDhR9M+MiBAEGGGIGGCCBBFFHFFFD,qK0BuDoF8BmC0BiC+B8BkC6BtBzB1B5B7BhClCnCtCvCxC3C9HRLXHFcIKOQmB1DJcwBboKOKKOFHBNLRvBJHPVThBdhBpBTnBRFRLEEAGBDCGKKGGCYGOCaCGIAMKSCKQKIKKCIKMCGEAEGGKBAGEAEEFACCGCABEAIOWrJZRFGSeqBVHDAEIO4EwCqBqB8CyBmCqB8B2ByBmCoBTXflBrBzB5B9BnCrCzC5CiDtBN2BHFFBBCCGGIGGGEAADFF`},Te=`precision highp float;
precision highp int;
precision mediump sampler2D;
#define PI 3.14159265358979
#define TAU 6.28318530717959
float saturate(float x) { return clamp(x, 0.0, 1.0); }
vec2 saturate(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 saturate(vec3 x) { return clamp(x, 0.0, 1.0); }
float linearstep(float a, float b, float x) { return saturate((x - a) / (b - a)); }
float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float strip(float d, float halfWidth, float aa) {
return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(d));
}
#define SRGB_ENCODED_KNEE 0.04045
#define SRGB_LINEAR_KNEE 0.0031308049535603713
#define SRGB_LINEAR_SLOPE 12.92
vec3 linearToSrgb(vec3 c) {
vec3 straight = c * SRGB_LINEAR_SLOPE;
vec3 curved = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
return mix(curved, straight, vec3(lessThanEqual(c, vec3(SRGB_LINEAR_KNEE))));
}
vec3 srgbToLinear(vec3 c) {
vec3 straight = c / SRGB_LINEAR_SLOPE;
vec3 curved = pow(max((c + 0.055) / 1.055, vec3(0.0)), vec3(2.4));
return mix(curved, straight, vec3(lessThanEqual(c, vec3(SRGB_ENCODED_KNEE))));
}
float interleavedGradientNoise(vec2 pixel) {
return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
}
vec3 ditherSrgb(vec3 srgb, vec2 pixel) {
return srgb + (interleavedGradientNoise(pixel) - 0.5) / 255.0;
}
vec4 sceneOutputBloom(vec3 linearColor, float bloom) {
vec3 c = max(linearColor, vec3(0.0));
vec3 dithered = srgbToLinear(saturate(ditherSrgb(linearToSrgb(min(c, vec3(1.0))), gl_FragCoord.xy)));
#ifdef SCENE_TARGET_LDR
return vec4(dithered, saturate(bloom));
#else
return vec4(mix(dithered, c, step(vec3(1.0), c)), saturate(bloom));
#endif
}
vec4 sceneOutput(vec3 linearColor) {
return sceneOutputBloom(linearColor, 0.0);
}
flat in vec4 vColor;
uniform float uOpacity;
layout(location = 0) out vec4 fragColor;
void main() {
fragColor = vec4(sceneOutput(srgbToLinear(vColor.rgb)).rgb, saturate(vColor.a * uOpacity));
}
`,Ee=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
in vec4 color;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
flat out vec4 vColor;
void main() {
vColor = color;
gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`;function G(e,t={}){let n=Math.min(1,Math.max(0,t.haze??0)),r=P(t.horizon??ge.day),i=[],a=[],o=[];for(let t of le(e)){let e=P(t.color),s=[...[0,1,2].map(t=>{let i=e[t]??0;return Math.round((i+((r[t]??0)-i)*n)*255)}),Math.round(t.alpha*255)];for(let e of t.polygons){let t=y(e),n=i.length/3;for(let e=0;e+1<t.points.length;e+=2)i.push(t.points[e]??0,t.points[e+1]??0,0),a.push(...s);for(let e of t.triangles)o.push(n+e)}}let s=new u;return s.setAttribute(`position`,new S(Float32Array.from(i),3)),s.setAttribute(`color`,new S(Uint8Array.from(a),4,!0)),s.setIndex(o),s.computeBoundingBox(),s.computeBoundingSphere(),s.name=`ensulo-motif-${e.scene}-${e.name}`,s}function K(e=1,t={}){let n=new o({name:`ensulo-motif`,glslVersion:x,vertexShader:Ee,fragmentShader:Te,defines:{...t},uniforms:{uOpacity:{value:e}},side:2});return n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=205,n}var q={vehicleScale:1.7,lane:5.4,haze:.2,egretSpan:1.5,egretBeatHz:2.1,egrets:7,egretGapS:.8},J=he,Y=J.tyre,X=J.glass,De={taxi:{length:5,boxes:[[0,.35,5,2.1,J.taxi],[0,.95,5,1.25,J.taxiBand],[3.4,1.35,4.8,1.95,X],[.4,1.35,3.1,1.95,X],[.7,0,1.5,.7,Y],[3.6,0,4.4,.7,Y]]},lorry:{length:8,boxes:[[0,.6,5.6,3.1,J.tarpaulin],[0,.6,5.6,1,J.sideboard],[5.9,.6,8,2.7,J.cab],[6.6,1.6,7.8,2.4,X],[.8,0,1.8,.95,Y],[2,0,3,.95,Y],[6.4,0,7.4,.95,Y]]},car:{length:4.2,boxes:[[0,.3,4.2,1.05,J.car],[.9,1.05,3.2,1.6,J.carRoof],[.5,0,1.2,.62,Y],[3,0,3.7,.62,Y]]},boda:{length:2,boxes:[[.1,.45,1.9,.85,Y],[.7,.85,1.2,1.75,J.shirt],[.8,1.75,1.1,2.05,Y],[0,0,.6,.6,Y],[1.4,0,2,.6,Y]]}};function Oe(e){return 12.85-.005*Math.sqrt(e*e+3600)}var ke=class{constructor(e,n={}){N(this,`meshes`,void 0),N(this,`material`,void 0),N(this,`trafficMaterial`,void 0),N(this,`traffic`,void 0),N(this,`position`,void 0),N(this,`vehicles`,void 0),N(this,`egrets`,void 0),N(this,`birds`,void 0),N(this,`scratch`,new i),N(this,`ahead`,new i);let r=C(e,`release-life`);this.material=K(1,n);let a=[`taxi`,`boda`,`car`,`taxi`,`lorry`,`boda`,`car`],[o,c]=L.ends,l=[];for(let e of[1,-1]){let t=o+r.range(0,40);for(;t<c;){let n=a[Math.floor(r.range(0,a.length))]??`taxi`;l.push({kind:n,way:e,speed:r.range(9,13)*(n===`lorry`?.8:1),from:t}),t+=r.range(45,110)}}this.vehicles=l;let d=P(ge.day),f=[],p=0;for(let e of l)for(let t of De[e.kind]?.boxes??[]){let e=P(t[4]),n=[...[0,1,2].map(t=>Math.round(((e[t]??0)+((d[t]??0)-(e[t]??0))*q.haze)*255)),255];for(let e=0;e<4;e++)f.push(...n);p++}let m=new u;this.position=new S(new Float32Array(p*12),3),this.position.setUsage(t),m.setAttribute(`position`,this.position),m.setAttribute(`color`,new S(Uint8Array.from(f),4,!0));let h=[];for(let e=0;e<p;e++)h.push(e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3);m.setIndex(h),this.trafficMaterial=K(1,n),this.traffic=new s(m,this.trafficMaterial),this.traffic.name=`ensulo-release-traffic`,this.traffic.frustumCulled=!1,this.traffic.visible=!1,this.traffic.renderOrder=2;let g=G(O),_=G(we),v=G(Ce),y=[],b=[];for(let e=0;e<q.egrets;e++)y.push({at:1.6+e*q.egretGapS+r.range(-.12,.12),from:[r.range(15,22),r.range(.3,.9),r.range(62,76)],to:[r.range(-44,-20),r.range(9,13),r.range(-80,-40)],speed:r.range(6.2,7.4),phase:r.range(0,1),size:r.range(.85,1.1)}),b.push([g,_,v].map((t,n)=>{let r=new s(t,this.material);return r.name=`ensulo-release-egret-${String(e)}-${String(n)}`,r.frustumCulled=!1,r.visible=!1,r.renderOrder=3,r}));this.egrets=y,this.birds=b,this.meshes=[this.traffic,...b.flat()]}update(e,t){let n=e.beat===`release`;if(this.traffic.visible=n,!n){for(let e of this.birds)for(let t of e)t.visible=!1;return}let r=e.beatTime,i=e.reducedMotion?1:1-ue(r);this.traffic.visible=i>.01;let a=this.trafficMaterial.uniforms.uOpacity;a!==void 0&&(a.value=i),this.placeTraffic(r),this.placeEgrets(r,t,e.reducedMotion)}placeTraffic(e){let t=this.position.array,[n,r]=L.ends,i=r-n,a=q.vehicleScale,o=0;for(let s of this.vehicles){let c=De[s.kind];if(c===void 0)continue;let l=((s.from-n+s.speed*e)%i+i)%i,u=s.way===1?n+l:r-l,d=-s.way*q.lane;for(let[e,n,r,i]of c.boxes){let l=[[e,n],[r,n],[r,i],[e,i]];for(let[e,n]of l){let r=u+s.way*(e-c.length/2)*a,i=R(M,ae([r,Oe(r)+n*a,d]));t[o++]=i[0],t[o++]=i[1],t[o++]=i[2]}}}this.position.needsUpdate=!0}placeEgrets(e,t,n){this.egrets.forEach((r,i)=>{let a=this.birds[i];if(a===void 0)return;let o=e-r.at,s=Math.hypot(r.to[0]-r.from[0],r.to[1]-r.from[1],r.to[2]-r.from[2]),c=r.speed*(o<1.5?o*o/3:o-.75)/s,l=o>0&&c<1,u=n?1:[0,1,2,1][Math.floor((o*q.egretBeatHz+r.phase)*4)%4];if(a.forEach((e,t)=>e.visible=l&&t===u),!l)return;let d=1-(1-c)*(1-c),f=(e,t)=>[r.from[0]+(r.to[0]-r.from[0])*e,r.from[1]+(r.to[1]-r.from[1])*t,r.from[2]+(r.to[2]-r.from[2])*e],p=R(M,f(c,d)),m=R(M,f(c+.02,d));this.scratch.set(p[0],p[1],p[2]).project(t),this.ahead.set(m[0],m[1],m[2]).project(t);let h=this.ahead.x>=this.scratch.x?1:-1,g=q.egretSpan*r.size/O.width,_=a[u??1];_!==void 0&&(_.position.set(p[0],p[1],p[2]),_.quaternion.copy(t.quaternion),_.scale.set(-g*h,g,1),_.updateMatrix())})}dispose(){this.traffic.geometry.dispose();for(let e of this.birds[0]??[])e.geometry.dispose();this.material.dispose(),this.trafficMaterial.dispose()}},Z={egretSpan:1.05,beatHz:2.3,apartM:2.4,flocks:[{at:2.5,gap:.3,count:3,from:[1091,-.9],to:[1134,-7,9]},{at:7.3,gap:.42,count:2,from:[1104.5,-.6],to:[1146,-9,11]},{at:11.1,gap:.26,count:4,from:[1128,-.6],to:[1180,-8,13]}]};function Ae(e,t,n){let r=w(e);return E.toWorld(r,-(E.sample(r).width/2+t),n)}var je=class{constructor(e,t={}){N(this,`meshes`,void 0),N(this,`material`,void 0),N(this,`egrets`,void 0),N(this,`birds`,void 0),N(this,`scratch`,new i),N(this,`ahead`,new i);let n=C(e,`banks-life`);this.material=K(1,t);let r=[O,we,Ce].map(e=>G(e)),a=[],o=[];for(let e of Z.flocks)for(let t=0;t<e.count;t++){a.push({at:e.at+t*e.gap+n.range(-.08,.08),from:Ae(e.from[0]+(t-(e.count-1)/2)*Z.apartM+n.range(-.4,.4),e.from[1]+n.range(-.2,.2),.5),to:Ae(e.to[0]+n.range(-5,5),e.to[1]+n.range(-3,3),e.to[2]+n.range(-1.5,1.5)),speed:n.range(5.6,6.8),phase:n.range(0,1),size:n.range(.85,1.12)});let i=o.length;o.push(r.map((e,t)=>{let n=new s(e,this.material);return n.name=`ensulo-banks-egret-${String(i)}-${String(t)}`,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.renderOrder=3,n}))}this.egrets=a,this.birds=o,this.meshes=o.flat()}update(e,t){let n=e.beat===`banks`,r=e.beatTime;this.egrets.forEach((i,a)=>{let o=this.birds[a];if(o===void 0)return;let s=r-i.at,c=Math.hypot(i.to[0]-i.from[0],i.to[1]-i.from[1],i.to[2]-i.from[2]),l=i.speed*(s<1.5?s*s/3:s-.75)/c,u=n&&s>0&&l<1,d=e.reducedMotion?1:[0,1,2,1][Math.floor((s*Z.beatHz+i.phase)*4)%4]??1;if(o.forEach((e,t)=>e.visible=u&&t===d),!u)return;let f=1-(1-l)*(1-l),p=(e,t)=>[i.from[0]+(i.to[0]-i.from[0])*e,i.from[1]+(i.to[1]-i.from[1])*t,i.from[2]+(i.to[2]-i.from[2])*e],m=p(l,f),h=p(l+.02,f);this.scratch.set(m[0],m[1],m[2]).project(t),this.ahead.set(h[0],h[1],h[2]).project(t);let g=this.ahead.x>=this.scratch.x?1:-1,_=Z.egretSpan*i.size/O.width,v=o[d];v!==void 0&&(v.position.set(m[0],m[1],m[2]),v.quaternion.copy(t.quaternion),v.scale.set(-_*g,_,1),v.updateMatrix())})}dispose(){for(let e of this.birds[0]??[])e.geometry.dispose();this.material.dispose()}},Me={name:`bird-cormorant-down`,scene:`dusk`,width:73.21,height:48,unit:16,layers:[[`#3A3440`,1,1],[`#2A2630`,1,2]],rings:`BUByCBY,sOlBhBrBVINhBHOvBtBrBxClBjBhCbbZ1fSmCYc6B0BgBgB8BsBiE0DuB6BmEwDoCyB0B2B2B4B2B4B4ByCmCkDsBakC+H+BsBiBWIGCBBRb5BtB7BhHxCxB/B3EnCvBjClCtBtBtBvBjCtBpB9DpB1C1C5B5BzBrBdvBzBfhBrBjBtDNDAgeCIOUagBmBsByB6B+BkCJMwBWHc0BcMQM,6iBuD4CQcoBgBYkBwBVVb3BhBhBrCnBtBtB5CAEBDNHDAIEDJFJhBfPHDBAAEIKQQiBKEGMGIMMGEGGEIIIGCEEGSkBOIGECBDFJJJrBJPHDBACGSQCBHN1BHBDyBnDlDhDhD9C9C5C3CzCxCxCtC8CyCoCuC0CsCkC4EsC2EyE`},Ne={name:`bird-cormorant-glide`,scene:`dusk`,width:73.21,height:33.6,unit:16,layers:[[`#3A3440`,1,1],[`#2A2630`,1,2]],rings:`BYByCBY,sO0B0BwBYBOqBUAcwB3C3CzCxCzCtCrCtCnCnClCjC1fSmCYc6B0BgBgB8BsBiE0DuB6BmEwDoCyB0B2B2B4B2B4B4ByCmCkDsBakC+H+BsBiBWIGCBBRb5BtB7BhHxCxB/B3EnCvBjClCtBtBtBvBjCtBpB9DpB1C1C5B5BzBrBdvBzBfhBrBjBtDNDAgeoBuBwByB4B8BgCgCoCoCuCwCnBLaDfEiBPTVN,gVqBwB2BcwBkBSiBsBeWFLPRZdhBnBrBvB1B3BtDACAFNHBAICDHFJhBfPHDDACEGKQSiBKEGKGKKMGGGEEKGKEECEISiBQGIEAADFLHLpBLNJDBCCESQEBJL1BHDBkCrCnClC/B7B3BzBvBtBlBlBf0ByByBwBsBwByB4C0CyCmB`},Pe={name:`bird-cormorant-mid`,scene:`dusk`,width:73.21,height:29.5,unit:16,layers:[[`#3A3440`,1,1],[`#2A2630`,1,2]],rings:`BYByCBY,sOWmB0BQRGiBMJSqB1C1CtCtCpClCjC/B5B5B3BxB1fSmCYc6B0BgBgB8BsBiE0DuB6BmEwDoCyB0B2B2B4B2B4B4ByCmCkDsBakC+H+BsBiBWIGCBBRb5BtB7BhHxCxB/B3EnCvBjClCtBtBtBvBjCtBpB9DpB1C1C5B5BzBrBdvBzBfhBrBjBtDNDA6xBqByCuCsCIc2BkBIqBgCvDtDpDnDjDhD9C7C3C1CxCvC,wIoB2CoEuB8ByBsB0B6B0BwBfjBnBrBvBzB5B5BhClCnCrCzEBEAFNHBBKCDHFLhBdRFFBACEGKQQiBKEIKGKKMGGEGEIIKEECEIQkBOIIEAADFLHLpBLPHDBAEESQEBJNzBHDB4CcgCkCuCiCuBcsBgCqBcJNXbjBpBvB1B7BjCnCxC`},Fe={name:`bird-cormorant-up`,scene:`dusk`,width:73.21,height:43.9,unit:16,layers:[[`#3A3440`,1,1],[`#2A2630`,1,2]],rings:`BWByCBY,6N3B5C3BhBFdxBVBrBnBjBfZXRNJFBC1fSmCYc6B0BgBgB8BsBiE0DuB6BmEwDoCyB0B2B2B4B2B4B4ByCmCkDsBakC+H+BsBiBWIGCBBRb5BtB7BhHxCxB/B3EnCvBjClCtBtBtBvBjCtBpB9DpB1C1C5B5BzBrBdvBzBfhBrBjBtDNDAmxBADLTxBVMRrBJQpChC9B1BvBpBhBdVPJD,kJwFuHwB4BmC+B0BiCsC/B/BhCjCjClClCpCnCrCrCrCzEBEAFNHBBKCDHFLhBdRFFBACEGKQQiBKEIKGKKMGGEGEIIKEECEIQkBOIIEAADFLHLpBLPHDBAEESQEBJNzBHDBqDwC8EiFkFsCwC6CyCwC2CgDxCzC1C7C7C9ChDjDjDpDrDtD`},Ie={speed:8.5,round:620,lead:70,beatHz:1.2,glide:{seconds:1.3,every:5.2},bob:{metres:1.3,seconds:6.5},span:9.15},Le=[Fe,Pe,Me,Ne],Re=[0,1,2,1],ze=class{constructor(e,t={}){N(this,`meshes`,void 0),N(this,`material`,void 0),N(this,`birds`,void 0),N(this,`phases`,void 0),N(this,`since`,null);let n=C(e,`landing-life`);this.material=K(1,t);let r=Le.map(e=>G(e));this.phases=k.map(()=>n.range(0,1)),this.birds=k.map((e,t)=>r.map((e,n)=>{let r=new s(e,this.material);return r.name=`ensulo-landing-cormorant-${String(t)}-${String(n)}`,r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.visible=!1,r.renderOrder=3,r})),this.meshes=this.birds.flat()}update(e,t){let n=e.beat===`landing`;n?this.since??=e.ambientTime:this.since=null;let r=n?e.ambientTime-(this.since??e.ambientTime):0,i=Ie,a=i.span/Ne.width;k.forEach(([o,s,c,l],u)=>{let d=this.birds[u],f=this.phases[u]??0;if(d===void 0)return;let p=o,m=s,h=c;e.reducedMotion||(m=s+((i.lead-r*i.speed+i.round/2)%i.round+i.round)%i.round-i.round/2,h=c+i.bob.metres*Math.sin(2*Math.PI*(r/i.bob.seconds+f)),p=(r+f*i.glide.every)%i.glide.every<i.glide.seconds?3:Re[Math.floor((r*i.beatHz+f)*4)%4]??1),d.forEach((e,t)=>e.visible=n&&t===p);let g=d[p];if(!n||g===void 0)return;let _=R(se,[m,h,l]);g.position.set(_[0],_[1],_[2]),g.quaternion.copy(t.quaternion),g.scale.set(a,a,1),g.updateMatrix()})}dispose(){for(let e of this.birds[0]??[])e.geometry.dispose();this.material.dispose()}},Be=`const float RELEASE_LINE_HALF_PX = 0.5;
float releaseLines(vec2 river, float dashNoise) {
float spacing = uLines.z;
float perPixel = max(length(vec2(dFdx(river.y), dFdy(river.y))), 1e-6);
float fade = 1.0 - smoothstep(LINE_FADE_START, LINE_FADE_END, perPixel / spacing);
float pixels = abs((fract(river.y / spacing + 0.5) - 0.5) * spacing) / perPixel;
float line = 1.0 - smoothstep(RELEASE_LINE_HALF_PX - 0.5, RELEASE_LINE_HALF_PX + 0.5, pixels);
float dash = smoothstep(LINE_DASH_THRESHOLD - LINE_DASH_SOFTNESS,
LINE_DASH_THRESHOLD + LINE_DASH_SOFTNESS, dashNoise);
return line * dash * fade;
}
`,Ve=`#define MAX_LEDGES 8
uniform vec4 uLedges[MAX_LEDGES];
uniform vec4 uLedgeShape[MAX_LEDGES];
uniform int uLedgeCount;
uniform vec4 uRapids;
uniform vec4 uRapidsLine;
uniform vec3 uRapidsShade;
uniform vec3 uRapidsDeep;
uniform vec3 uRapidsLit;
const float WW_ROCK_REACH = 4.8;
struct WhiteWater {
float deep;
float lit;
float shade;
float white;
};
float wwHash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float wwHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wwNoise(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(mix(wwHash2(i), wwHash2(i + vec2(1.0, 0.0)), f.x),
mix(wwHash2(i + vec2(0.0, 1.0)), wwHash2(i + vec2(1.0, 1.0)), f.x), f.y);
}
float wwCut(float d, float aa) { return smoothstep(-aa, aa, d); }
float wwLobe(float cell, float f, float seed, float lo, float hi) {
float breath = 0.5 + 0.5 * sin(uRapids.y * (0.45 + 0.55 * wwHash(cell + seed)) + 6.283 * wwHash(cell * 1.7 + seed));
float k = 2.0 * f - 1.0;
return mix(lo, hi, breath) * sqrt(max(0.0, 1.0 - k * k));
}
float wwLobes(float u, float w, float seed) {
float a = u / w;
float b = a + 0.5;
return max(wwLobe(floor(a), fract(a), seed, 0.45, 1.0),
wwLobe(floor(b), fract(b), seed + 31.0, 0.3, 0.8));
}
void wwLedge(inout WhiteWater w, vec2 q, vec4 shape, float hw, float seed, float aa) {
float pile = shape.x;
float yn = q.y / hw;
if (abs(yn) > 1.15) return;
float lip = shape.w * yn * yn + 0.45 * sin(q.y * 0.61 + seed * 5.0) + 0.2 * sin(q.y * 1.7 + seed * 11.0);
float x = q.x - lip;
bool plunge = shape.y < 0.0;
float reach = plunge ? 400.0 : pile + (shape.y + 1.0) * shape.z;
if (x < -5.0 || x > reach) return;
float ends = wwCut(hw - abs(q.y) - 0.9 * wwNoise(vec2(q.x * 0.45 + seed * 3.0, seed)), aa);
float taper = plunge
? 1.0
: mix(0.6, 1.0, smoothstep(0.0, 0.45, 1.0 - abs(yn))) * sqrt(max(0.0, 1.0 - pow(abs(yn), 6.0)));
float tongueFrom = -(1.3 + 1.7 * wwLobes(q.y + seed, 2.7, seed + 3.0)) * taper;
float tongue = wwCut(x - tongueFrom, aa) * (1.0 - wwCut(x, aa));
w.deep = max(w.deep, tongue * ends);
float face = plunge
? 0.5 + 2.2 * wwLobes(q.y + seed, 1.25, seed + 40.0)
: (0.24 + 0.5 * wwLobes(q.y + seed, 0.75, seed + 40.0)) * taper;
w.lit = max(w.lit, wwCut(x, aa) * (1.0 - wwCut(x - face, aa)) * ends);
if (plunge) {
float fall = wwCut(x - face, aa);
float past = x - face;
float apron = 9.0 + 4.0 * wwLobes(q.y + seed * 2.0, 13.0, seed + 71.0);
float below = x - 1.6;
float inApron = fall * (1.0 - wwCut(below - apron, aa));
float depth = clamp(below / apron, 0.0, 1.0);
float colW = 1.15;
float col = q.y / colW + seed * 3.0;
float ci = floor(col);
float u = (fract(col) - 0.5 - 0.16 * (wwHash(ci * 5.1 + seed) - 0.5)) * colW;
float period = 4.5 + 5.0 * wwHash(ci + seed * 17.0);
float s = fract((past - 1.6 * uRapids.y) / period + wwHash(ci * 1.7 + seed));
float len = mix(0.3 + 0.35 * wwHash(ci * 2.3 + seed * 5.0), 1.0, depth * depth);
float alongStreak = clamp(2.0 * s / len - 1.0, -1.0, 1.0);
float wide = mix(0.1, 0.24, wwHash(ci * 3.7 + seed * 2.0)) * (0.55 + 1.5 * depth)
* step(0.3 * (1.0 - depth), wwHash(ci * 7.3 + seed));
float halfW = wide * colW * min(1.0, 1.6 * sqrt(max(0.0, 1.0 - alongStreak * alongStreak)));
float streak = wwCut(halfW - abs(u), aa) * step(0.03, halfW);
float footFrom = apron * (0.56 + 0.1 * wwLobes(q.y + seed * 4.0, 13.0, seed + 77.0));
float foot = wwCut(below - footFrom, aa);
w.lit = max(w.lit, inApron * streak * (1.0 - foot));
float plain = smoothstep(0.05, 0.22, aa);
float foam = inApron * max(foot, plain);
w.shade = max(w.shade, foam);
float tierAt = (below + 0.5 * sin(q.y * 0.37 + seed * 3.0) + 0.25 * sin(q.y * 0.83 + seed * 7.0)) / 1.05
- 0.12 * uRapids.y;
float tierI = floor(tierAt);
float billowFoot = 0.3 + 0.55 * wwLobes(q.y + 2.9 * tierI, 0.8, seed + 91.0 + tierI);
float billow = mix(1.0 - wwCut(fract(tierAt) * 1.05 - billowFoot, aa), 1.0, plain);
float froth = 0.6 * wwLobes(q.y + 0.37, 0.9, seed + 97.0);
float whiteFoot = max(foot * wwCut(below - footFrom - froth, aa), plain);
w.white = max(w.white, inApron * whiteFoot * billow * (1.0 - foot * wwCut(below - 0.9 * apron + froth, aa)));
for (int k = 0; k < 3; k++) {
float fk = float(k);
float from = apron - 1.0 + fk * 7.0 + 1.2 * sin(0.4 * uRapids.y + 2.1 * fk);
float crest = 5.5 + 4.5 * wwLobes(q.y + 4.3 * fk + 0.2 * uRapids.y, 8.0 + 3.0 * fk, seed + 83.0 + 7.0 * fk);
float rank = fall * wwCut(below - from - 3.0, aa) * (1.0 - wwCut(below - from - 3.0 - crest, aa));
w.shade = max(w.shade, rank);
if (k == 0) {
w.white = max(w.white, fall * billow * wwCut(below - from - 3.0 - froth, aa)
* (1.0 - wwCut(below - from - 3.0 - crest + froth, aa)));
}
}
return;
}
float foot = face + pile * taper * (0.5 + 0.5 * wwLobes(q.y, 1.5, seed + 1.0));
float body = wwCut(x - face, aa) * (1.0 - wwCut(x - foot, aa)) * wwCut(hw - abs(q.y), aa);
float shadeFrom = face + pile * taper * (0.2 + 0.26 * wwLobes(q.y + 0.7, 1.15, seed + 2.0));
w.shade = max(w.shade, body);
w.white = max(w.white, body * (1.0 - wwCut(x - shadeFrom, aa)));
for (int k = 1; k <= 3; k++) {
float fk = float(k);
if (fk > shape.y) break;
float less = 1.0 - 0.22 * fk;
float hwk = hw * (1.0 - 0.16 * fk);
float span = 1.0 - (q.y / hwk) * (q.y / hwk);
if (span <= 0.0) continue;
float round = sqrt(span);
float d = x - (face + pile * 0.8 + fk * shape.z);
w.lit = max(w.lit, wwCut(d + 0.4 * shape.z * round, aa) * (1.0 - wwCut(d, aa)) * less);
w.deep = max(w.deep, wwCut(d, aa) * (1.0 - wwCut(d - 0.3 * shape.z * round, aa)) * less);
float arc = q.y / 3.1 + fk * 0.37 + seed;
float keep = step(0.4, wwHash(floor(arc) + seed * 7.0 + fk * 13.0));
float arcAt = (2.0 * fract(arc) - 1.0) / mix(0.55, 0.85, wwHash(floor(arc) * 3.1 + seed + fk));
float arcRound = min(1.0, 2.6 * sqrt(max(0.0, 1.0 - arcAt * arcAt)));
float thick = 0.55 * less * min(1.0, 2.2 * round) * arcRound * keep;
float capFoot = thick * (0.45 + 0.75 * wwLobes(q.y, 0.8, seed + fk * 5.0));
w.white = max(w.white, wwCut(d + 0.5 * thick, aa) * (1.0 - wwCut(d - capFoot, aa)) * step(0.02, thick));
}
}
void wwRock(inout WhiteWater w, vec2 q, float r, float seed, float aa) {
float dist = length(q);
if (dist > r * WW_ROCK_REACH) return;
float facing = -q.x / max(dist, 1e-4);
float flank = (1.0 - wwCut(dist - r * 1.42, aa)) * (1.0 - smoothstep(0.2, 0.6, abs(facing)));
w.deep = max(w.deep, flank);
float up = smoothstep(0.4, 0.92, facing);
if (up > 0.0) {
float around = atan(q.y, -q.x) * r;
float lobed = mix(0.6, wwLobes(around, 0.5, seed), smoothstep(0.7, 0.93, facing));
float heap = up * (0.14 + 0.26 * lobed);
float outer = r * (1.0 + heap);
float rim = outer + r * 0.1 * up + 0.03;
w.shade = max(w.shade, 1.0 - wwCut(dist - rim, aa));
w.white = max(w.white, 1.0 - wwCut(dist - outer, aa));
}
if (q.x > 0.0) {
float wide = 1.0 - (q.y / (0.92 * r)) * (q.y / (0.92 * r));
if (wide > 0.0) {
float foot = r * (1.05 + 0.9 * wwLobes(q.y, 0.5 * r, seed + 5.0)) * sqrt(wide);
w.deep = max(w.deep, 1.0 - wwCut(q.x - foot, aa));
}
}
}
vec3 whiteWater(vec3 col, vec2 river, float px, float lateral) {
WhiteWater w;
w.deep = 0.0;
w.lit = 0.0;
w.shade = 0.0;
w.white = 0.0;
float aa = 0.75 * px;
float off = river.y - (uRapidsLine.x + (uRapidsLine.y + uRapidsLine.z * river.x) * river.x);
off += 0.5 * sin(river.x * 0.16) + 0.3 * sin(river.x * 0.07 + off * 0.2);
float litNoise = wwNoise(vec2(river.x * 0.14 - uRapids.y * 0.2, off * 2.6));
float deepNoise = wwNoise(vec2(river.x * 0.11 - uRapids.y * 0.15 + 17.0, off * 1.9 + 3.0));
w.lit = 0.5 * wwCut(litNoise - 0.74, max(fwidth(litNoise), 1e-4));
w.deep = 0.5 * wwCut(0.26 - deepNoise, max(fwidth(deepNoise), 1e-4));
for (int i = 0; i < MAX_LEDGES; i++) {
if (i >= uLedgeCount) break;
vec4 ledge = uLedges[i];
vec2 d = river - ledge.xy;
float c = cos(ledge.w);
float s = sin(ledge.w);
wwLedge(w, mat2(c, -s, s, c) * d, uLedgeShape[i], ledge.z, ledge.x * 0.37 + 1.0, aa);
}
float far = ROCK_RADIUS_MAX * WW_ROCK_REACH;
int lo = 0;
int hi = uRockCount;
for (int k = 0; k < 7; k++) {
if (lo >= hi) break;
int mid = (lo + hi) / 2;
if (uRocks[mid].x < river.x - far) lo = mid + 1; else hi = mid;
}
for (int i = lo; i < MAX_ROCKS; i++) {
if (i >= uRockCount) break;
vec4 rock = uRocks[i];
if (rock.x > river.x + far) break;
vec2 d = river - rock.xy;
float c = cos(rock.w);
float s = sin(rock.w);
wwRock(w, mat2(c, -s, s, c) * d, rock.z, rock.x * 0.731 + rock.y * 1.37, aa);
}
float near = uRapids.x * (1.0 - smoothstep(0.5, 1.4, px));
float foam = max(w.shade, w.white);
col = mix(col, uRapidsDeep, 0.55 * w.deep * near * (1.0 - foam));
col = mix(col, uRapidsLit, 0.6 * w.lit * near * (1.0 - foam));
col = mix(col, uRapidsShade, w.shade * near);
col = mix(col, uFoamColor, w.white * near);
return col;
}
`,Q={extent:16,lift:.009,height:[1.8,3.1],radius:[.3,.5],inside:[-.12,.38],clumpEvery:.85,sheetMargin:.14,sway:[.018,.034],swayPeriod:[4.6,7.2],shadowOpacity:.5,cloudOpacity:[.1,.09],cloudDrift:.03,glintOpacity:.85,ringOpacity:.55,landRings:[[.85,1.1],[.7,1],[.6,1]],splash:[[0,.55,5.4,2],[.22,.5,3.8,1],[.46,.45,2.6,0]],rosettes:5,leaves:[5,6],leafRadius:[.07,.11],bob:[.012,6.4],shelf:.42,bankWobble:.06,bankHalfLength:3.2,shelfOpacity:.34,stoneOpacity:.3};function He(e){let t=e.cu-e.hx,n=e.cv-e.hy,r=e.hx>=e.hy;return Ue([t+(r?2.2:1.6),n],[t,n+(r?1.75:1.6)],[e.cu,e.cv])}function Ue(e,t,n){let r={cu:n[0],cv:n[1]},i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a),s=[-a/o,i/o];return s[0]*(r.cu-e[0])+s[1]*(r.cv-e[1])<0&&(s=[-s[0],-s[1]]),{at:[(e[0]+t[0])/2,(e[1]+t[1])/2],normal:s}}function We(e,t){let n=t.cu+t.hx,r=t.cv-t.hy;return Ge(e,t.hx>=t.hy?[n-.18,r+.34]:[n-.16,r+.5])}function Ge(e,t){let n=C(e,`fold-hyacinth`),r=[];for(let e=0;e<Q.rosettes;e++){let i=n.fork(`rosette`,e),a=e/Q.rosettes*Math.PI*2+i.range(-.4,.4),o=e===0?0:i.range(.2,.3),s=[t[0]+Math.cos(a)*o,t[1]+Math.sin(a)*o],c=i.int(Q.leaves[0],Q.leaves[1]),l=i.angle();for(let e=0;e<c&&r.length<30;e++){let t=i.range(Q.leafRadius[0],Q.leafRadius[1]),n=l+e/c*Math.PI*2+i.range(-.2,.2),a=t*.78;r.push({at:[s[0]+Math.cos(n)*a,s[1]+Math.sin(n)*a],radius:t,notch:n+Math.PI})}}return{at:t,leaves:r}}function Ke(e,t,n){let r=C(e,`fold-shallows`),i=t.cv+t.hy,a=t.cu-t.hx,o=t.cu+t.hx,s=t.cv-t.hy,c=o-a,l=i-s,u=[{edge:`top`,at:.02,culms:6}],d=Math.max(2,Math.round(c/Q.clumpEvery)),f=Math.max(2,Math.round(l/Q.clumpEvery));for(let e=0;e<Math.max(d,f);e++)e<d&&u.push({edge:`top`,at:(e+.6)/d,culms:0}),e<f&&u.push({edge:`left`,at:1-(e+.6)/f,culms:0});let p={hx:j.width/2+Q.sheetMargin,hy:j.height/2+Q.sheetMargin},m=[];for(let e of u){let t=r.fork(e.edge,Math.round(e.at*1e3)),o=e.culms>0?e.culms:t.int(2,4),u=e.at+t.range(-.1,.1)*(e.culms>0?0:1);for(let r=0;r<o&&m.length<48;r++){let o=t.range(...Q.radius),d=t.range(...Q.inside)+r%3*.1,f=t.range(-.4,.4),h=e.edge===`top`?[a+c*u+f,i-d]:[a+d,s+l*u+f],g=t.range(...Q.height),_=t.range(.05,.4),v=e.edge===`top`?[.24,-.97]:[.98,-.2],y=[h[0]-n[0]*g-v[0]*_,h[1]-n[1]*g-v[1]*_];qe(y,h,o,p)||m.push({base:y,head:h,radius:o,bend:t.range(-.07,.07),phase:t.angle(),period:t.range(...Q.swayPeriod),sway:t.range(...Q.sway),stem:t.range(.028,.042),seed:t.int(1,1<<20)})}}return m}function qe(e,t,n,r){let i=Math.max(Math.abs(t[0])-r.hx,0),a=Math.max(Math.abs(t[1])-r.hy,0);if(Math.hypot(i,a)<n)return!0;for(let n=0;n<=16;n++){let i=n/16,a=e[0]+(t[0]-e[0])*i,o=e[1]+(t[1]-e[1])*i;if(Math.abs(a)<r.hx&&Math.abs(o)<r.hy)return!0}return!1}var $=[0,-j.height/j.width/4,-.25,-.5];function Je(e,t){let n=[],r=e=>Math.min(1,Math.max(0,e));for(let i of e){let[e,a]=t(i.kind===`set`?3:i.fold+1);if(i.kind===`set`){for(let[t,o,s,c]of Q.splash){let l=i.age-t;if(l<=0)continue;let u=r(l/(pe-t)),d=1-(1-u)**3,f=Math.min(1,l/.1)*(1-u)**1.4;n.push([e,a,o+s*d,c+Math.min(.999,f)])}continue}let o=r(i.age/me),[s,c]=Q.landRings[i.fold]??[.6,1],l=1-(1-o)*(1-o)*(1-o),u=Math.min(1,i.age/.12)*(1-o)**1.5;n.push([e,a,s+c*l,Math.min(.999,u)])}return n.slice(-6)}function Ye(e){let t=$,n=t[0]??0;for(let r=0;r<3;r++){let i=Math.min(1,Math.max(0,e[r]??0));n+=((t[r+1]??0)-(t[r]??0))*i}return n*j.width}function Xe(e){if(e>=1){let t=2.1;return{cu:0,cv:-.35,hx:Math.round(t*e*20)/20,hy:t}}let t=2.7;return{cu:0,cv:-.45,hx:Math.round(t*e*20)/20,hy:t}}function Ze(e){let t=e.transition;return e.beat===`fold`?t===null?1:t.kind===`rush`?0:Math.min(1,Math.max(0,t.weight)):t===null||t.kind===`rush`||t.from!==`fold`?0:1-Math.min(1,Math.max(0,t.weight))}var Qe=`precision highp float;
precision highp int;
precision mediump sampler2D;
#define PI 3.14159265358979
#define TAU 6.28318530717959
float saturate(float x) { return clamp(x, 0.0, 1.0); }
vec2 saturate(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 saturate(vec3 x) { return clamp(x, 0.0, 1.0); }
float linearstep(float a, float b, float x) { return saturate((x - a) / (b - a)); }
float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float strip(float d, float halfWidth, float aa) {
return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(d));
}
#define SRGB_ENCODED_KNEE 0.04045
#define SRGB_LINEAR_KNEE 0.0031308049535603713
#define SRGB_LINEAR_SLOPE 12.92
vec3 linearToSrgb(vec3 c) {
vec3 straight = c * SRGB_LINEAR_SLOPE;
vec3 curved = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
return mix(curved, straight, vec3(lessThanEqual(c, vec3(SRGB_LINEAR_KNEE))));
}
vec3 srgbToLinear(vec3 c) {
vec3 straight = c / SRGB_LINEAR_SLOPE;
vec3 curved = pow(max((c + 0.055) / 1.055, vec3(0.0)), vec3(2.4));
return mix(curved, straight, vec3(lessThanEqual(c, vec3(SRGB_ENCODED_KNEE))));
}
float interleavedGradientNoise(vec2 pixel) {
return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
}
vec3 ditherSrgb(vec3 srgb, vec2 pixel) {
return srgb + (interleavedGradientNoise(pixel) - 0.5) / 255.0;
}
vec4 sceneOutputBloom(vec3 linearColor, float bloom) {
vec3 c = max(linearColor, vec3(0.0));
vec3 dithered = srgbToLinear(saturate(ditherSrgb(linearToSrgb(min(c, vec3(1.0))), gl_FragCoord.xy)));
#ifdef SCENE_TARGET_LDR
return vec4(dithered, saturate(bloom));
#else
return vec4(mix(dithered, c, step(vec3(1.0), c)), saturate(bloom));
#endif
}
vec4 sceneOutput(vec3 linearColor) {
return sceneOutputBloom(linearColor, 0.0);
}
#define MAX_CULMS 48
#define MAX_LEAVES 30
#define RAYS 40.0
in highp vec2 vLocal;
uniform vec4 uFoldState;
uniform vec4 uFoldCloud;
uniform vec4 uFoldGlitter;
uniform int uFoldCulmCount;
uniform vec4 uFoldCulmA[MAX_CULMS];
uniform vec4 uFoldCulmB[MAX_CULMS];
uniform vec4 uFoldCulmC[MAX_CULMS];
uniform vec2 uFoldSwayDir;
#define FOLD_RINGS 6
uniform vec4 uFoldRings[FOLD_RINGS];
uniform vec4 uFoldSplash;
uniform int uFoldLeafCount;
uniform vec4 uFoldLeaves[MAX_LEAVES];
uniform vec4 uFoldRaftAt;
uniform vec4 uFoldRaft;
uniform vec3 uFoldHyDark;
uniform vec3 uFoldHyLeaf;
uniform vec3 uFoldHyHi;
uniform vec3 uFoldHyFlower;
uniform vec4 uFoldBank;
uniform vec4 uFoldBankShape;
uniform vec3 uFoldGrass;
uniform vec3 uFoldGrassLit;
uniform vec3 uFoldMud;
uniform vec3 uFoldSand;
uniform vec4 uFoldShelf;
uniform vec4 uFoldStone;
uniform vec4 uFoldShadowColor;
uniform vec4 uFoldCloudLit;
uniform vec4 uFoldCloudShade;
uniform vec4 uFoldGlintColor;
uniform vec4 uFoldRingColor;
layout(location = 0) out vec4 fragColor;
float cover(float inside, float mpp) {
return saturate(inside / mpp + 0.5);
}
uint hash3(uint a, uint b, uint c) {
uint h = a * 0x9E3779B9u ^ (b + 0x7F4A7C15u) * 0x85EBCA6Bu ^ (c + 0x165667B1u) * 0xC2B2AE35u;
h ^= h >> 16;
h *= 0x7FEB352Du;
h ^= h >> 15;
h *= 0x846CA68Bu;
h ^= h >> 16;
return h;
}
float unit(uint h) {
return float(h & 0xFFFFFFu) / 16777216.0;
}
float segDist(vec2 p, vec2 a, vec2 b) {
vec2 pa = p - a;
vec2 ba = b - a;
float h = saturate(dot(pa, ba) / max(dot(ba, ba), 1e-8));
return length(pa - ba * h);
}
void over(inout vec3 premul, inout float alpha, vec3 color, float a) {
premul = color * a + premul * (1.0 - a);
alpha = a + alpha * (1.0 - a);
}
float culm(vec2 p, int i, float t, float mpp) {
vec4 A = uFoldCulmA[i];
vec4 B = uFoldCulmB[i];
vec4 C = uFoldCulmC[i];
float sway = C.y * sin(TAU * t / B.w + B.z);
vec2 base = A.xy;
vec2 head = A.zw + uFoldSwayDir * sway;
float radius = B.x;
vec2 lo = min(base, head) - vec2(radius * 1.2);
vec2 hi = max(base, head) + vec2(radius * 1.2);
if (any(lessThan(p, lo)) || any(greaterThan(p, hi))) return 0.0;
vec2 along = head - base;
vec2 across = vec2(-along.y, along.x);
vec2 mid = base + along * 0.5 + across * B.y + uFoldSwayDir * sway * 0.35;
float stemHalf = 0.5 * C.z;
float c = cover(stemHalf - min(segDist(p, base, mid), segDist(p, mid, head)), mpp);
vec2 q = p - head;
float r = length(q);
if (r < radius * 1.12) {
c = max(c, cover(0.07 - r, mpp));
float theta = atan(q.y, q.x);
float f = theta / TAU * RAYS;
float k0 = floor(f);
uint seed = uint(C.x);
for (int j = -1; j <= 1; j++) {
float k = k0 + float(j);
uint kk = uint(mod(k, RAYS));
uint h = hash3(seed, kk, 7u);
float jitter = unit(h) - 0.5;
float len = radius * (0.66 + 0.34 * unit(hash3(seed, kk, 11u)));
float droop = (unit(hash3(seed, kk, 13u)) - 0.5) * 0.7;
float alpha = (k + 0.5 + jitter * 0.7) * TAU / RAYS;
float s = r / len;
float a = alpha + droop * s * s;
float d = theta - a;
d = d - TAU * floor(d / TAU + 0.5);
float dist = r * abs(sin(d));
float half_ = max(mix(0.011, 0.0035, s), mpp * 1.15);
float ray = cover(half_ - dist, mpp) * step(0.0, cos(d)) * cover(len - r, mpp);
vec2 tip = len * vec2(cos(alpha + droop), sin(alpha + droop));
float floret = cover(0.012 - length(q - tip), mpp) * step(0.45, unit(hash3(seed, kk, 17u)));
c = max(c, max(ray, floret));
}
}
return c;
}
vec2 cloud(vec2 p, float t, float mpp) {
vec2 centre = uFoldCloud.xy + vec2(-uFoldState.z * t, 0.0);
float size = uFoldCloud.z;
vec2 c = (p - centre) / size;
c.x /= uFoldCloud.w;
if (abs(c.x) > 1.6 || abs(c.y) > 1.0) return vec2(0.0);
float m = mpp / size;
float inside = -1.0;
inside = max(inside, 0.30 - length(c - vec2(-1.02, -0.12)));
inside = max(inside, 0.40 - length(c - vec2(-0.62, 0.06)));
inside = max(inside, 0.52 - length(c - vec2(-0.12, 0.22)));
inside = max(inside, 0.44 - length(c - vec2(0.38, 0.16)));
inside = max(inside, 0.36 - length(c - vec2(0.80, 0.02)));
inside = max(inside, 0.24 - length(c - vec2(1.12, -0.12)));
inside = max(inside, 0.48 - length(c - vec2(0.05, -0.08)));
float base = c.y + 0.32;
float body = cover(min(inside, base) , m);
float under = cover(0.16 + 0.035 * sin(c.x * 9.0) - base, m);
return vec2(body, body * under);
}
float glitter(vec2 p, float t, float mpp) {
vec2 rel = (p - uFoldGlitter.xy) / uFoldGlitter.zw;
float fall = 1.0 - dot(rel, rel);
if (fall <= 0.0) return 0.0;
vec2 cellSize = vec2(0.17, 0.05);
vec2 drifted = p - vec2(0.012 * t, 0.0);
vec2 cell = floor(drifted / cellSize);
vec2 inCell = drifted - (cell + 0.5) * cellSize;
uint cx = uint(int(cell.x) + 4096);
uint cy = uint(int(cell.y) + 4096);
float present = unit(hash3(cx, cy, 3u));
if (present > 0.5 * fall) return 0.0;
float len = mix(0.05, 0.13, unit(hash3(cx, cy, 5u)));
float thick = mix(0.007, 0.012, unit(hash3(cx, cy, 9u)));
vec2 offset = (vec2(unit(hash3(cx, cy, 19u)), unit(hash3(cx, cy, 23u))) - 0.5) *
(cellSize - vec2(len, thick * 2.0)) * 0.8;
vec2 g = inCell - offset;
float x = 2.0 * g.x / len;
if (abs(x) >= 1.0) return 0.0;
float halfThick = 0.5 * thick * (1.0 - x * x);
float shape = cover(halfThick - abs(g.y), mpp * 0.8) * cover((1.0 - abs(x)) * len * 0.5, mpp);
float period = mix(2.4, 3.8, unit(hash3(cx, cy, 29u)));
float phase = fract(t / period + unit(hash3(cx, cy, 31u)));
float life = smoothstep(0.0, 0.22, phase) * (1.0 - smoothstep(0.42, 0.64, phase));
return shape * life;
}
float rings(vec2 p, float mpp) {
float c = 0.0;
for (int i = 0; i < FOLD_RINGS; i++) {
vec4 ring = uFoldRings[i];
if (ring.w <= 0.0) continue;
float bold = floor(ring.w);
float opacity = fract(ring.w);
vec2 d = p - ring.xy;
float r = length(d);
float angle = atan(d.y, d.x) + PI;
float cells = 9.0 + float(i);
float turned = fract((angle + 0.41 * float(i)) / TAU) * cells;
float key = unit(hash3(uint(floor(turned)), uint(i), 41u));
float span = mix(0.55, 0.82, key);
float s = fract(turned) / span;
float taper = s < 1.0 ? sin(PI * pow(s, 0.7)) : 0.0;
float half_ = max(0.006, mpp * 1.1) * (1.0 + 0.8 * bold) * taper;
c = max(c, opacity * cover(half_ - abs(r - ring.z), mpp));
}
return c;
}
float droplets(vec2 p, float mpp) {
if (uFoldSplash.w <= 0.0) return 0.0;
float c = 0.0;
for (int i = 0; i < 9; i++) {
float k = unit(hash3(uint(i), 7u, 53u));
float far = unit(hash3(uint(i), 11u, 59u));
float angle = TAU * (float(i) + 0.7 * k) / 9.0;
vec2 at = uFoldSplash.xy + mix(0.8, 2.0, far) * vec2(cos(angle), sin(angle));
float age = uFoldSplash.z - mix(0.26, 0.62, far);
if (age <= 0.0 || age >= 0.9) continue;
float t = age / 0.9;
float r = length(p - at);
float drop = cover(0.04 * (1.0 - age / 0.12) - r, mpp) * step(age, 0.12);
float radius = 0.04 + 0.12 * (1.0 - (1.0 - t) * (1.0 - t));
float ring = cover(max(0.005, mpp * 0.9) - abs(r - radius), mpp) * min(1.0, age / 0.05) * (1.0 - t);
c = max(c, max(drop, ring));
}
return c * uFoldSplash.w;
}
vec2 splashSway(vec2 p) {
vec2 s = vec2(0.0);
for (int i = 0; i < FOLD_RINGS; i++) {
vec4 ring = uFoldRings[i];
float bold = floor(ring.w);
if (bold < 1.0) continue;
vec2 d = p - ring.xy;
float r = max(length(d), 1e-3);
float x = (r - ring.z) / 0.3;
s += (d / r) * (0.075 * bold * fract(ring.w)) * x * exp(-x * x);
}
return s;
}
float wobble(float along, float k) {
return sin(along * 2.3 + k * 1.7) * 0.55 + sin(along * 5.9 + k * 4.1) * 0.3 + sin(along * 13.1 + k) * 0.15;
}
vec4 bank(vec2 p, float t, float mpp, out vec3 land) {
land = uFoldGrass;
if (uFoldBankShape.z <= 0.0) return vec4(0.0);
vec2 n = uFoldBank.zw;
vec2 along_ = vec2(n.y, -n.x);
vec2 d = p - uFoldBank.xy;
float along = dot(d, along_);
float amp = uFoldBankShape.y;
float lap = 0.01 * sin(TAU * t / 6.5 + along * 0.8);
float s = dot(d, n) + amp * wobble(along, 0.0);
float end = abs(along) - uFoldBankShape.z;
float landCover = cover(-(s - lap), mpp) * cover(-end, mpp);
float sMud = s + 0.2 + amp * 0.8 * wobble(along, 2.0);
float sSand = s + 0.06 + amp * 0.5 * wobble(along, 3.0);
land = mix(uFoldGrass, uFoldMud, cover(sMud, mpp));
land = mix(land, uFoldSand, cover(sSand, mpp));
float tuftCell = floor(along / 0.22);
uint h = hash3(uint(int(tuftCell) + 4096), 7u, 11u);
vec2 tuft = vec2((tuftCell + 0.2 + 0.6 * unit(h)) * 0.22, -0.32 - 0.25 * unit(h >> 8));
vec2 q = vec2(along, dot(d, n)) - tuft;
float blade = max(abs(q.x + q.y * 0.35) - 0.012 * (1.0 - saturate(-q.y / 0.12)), abs(q.y + 0.06) - 0.06);
land = mix(land, uFoldGrassLit, cover(-blade, mpp) * step(0.35, unit(h >> 16)));
float sw = uFoldBankShape.x;
float shelf = cover(sw + amp * wobble(along, 5.0) - s, mpp) * 0.6 + cover(sw * 0.45 + amp * wobble(along, 6.0) - s, mpp) * 0.4;
shelf *= cover(-end, mpp);
float lapLine = cover(0.016 - abs(s - lap - 0.022), mpp) * cover(-end, mpp);
float stones = 0.0;
float stoneCell = floor(along / 0.5);
for (int k = -1; k <= 1; k++) {
float c = stoneCell + float(k);
uint hs = hash3(uint(int(c) + 8192), 13u, 5u);
if (unit(hs) < 0.35) continue;
vec2 at = vec2((c + 0.5 + 0.6 * (unit(hs >> 4) - 0.5)) * 0.5, sw * (0.3 + 0.5 * unit(hs >> 12)));
vec2 e = vec2(along, dot(d, n)) - at;
float r = 0.035 + 0.05 * unit(hs >> 20);
stones = max(stones, cover(r - length(e * vec2(0.8, 1.15)), mpp));
}
stones *= cover(-end, mpp) * (1.0 - landCover);
return vec4(landCover, shelf * (1.0 - landCover), lapLine * (1.0 - landCover), stones);
}
vec4 hyacinth(vec2 p, float t, float mpp, out float shadow) {
shadow = 0.0;
if (uFoldLeafCount == 0) return vec4(0.0);
vec2 toLightBob = normalize(vec2(-0.49, 0.87));
vec2 bob = toLightBob * uFoldRaft.z * sin(TAU * t / uFoldRaft.x);
vec2 q = p - bob;
vec2 toLight = normalize(vec2(-0.49, 0.87));
vec2 castBy = -toLight * 0.035;
float cover_ = 0.0;
vec3 color = uFoldHyLeaf;
for (int i = 0; i < MAX_LEAVES; i++) {
if (i >= uFoldLeafCount) break;
vec4 leaf = uFoldLeaves[i];
vec2 d = q - leaf.xy;
float r = leaf.z;
shadow = max(shadow, cover(r - length(d - castBy), mpp));
float dist = length(d);
if (dist > r * 1.05) continue;
vec2 notchDir = vec2(cos(leaf.w), sin(leaf.w));
float notch = length(d - notchDir * r * 0.95) - r * 0.32;
float inside = min(r - dist, notch);
float c = cover(inside, mpp);
if (c <= 0.0) continue;
float litSide = cover(length(d + toLight * r * 0.32) - r * 0.92, mpp);
float darkSide = cover(length(d - toLight * r * 0.3) - r * 0.95, mpp);
vec3 tone = mix(mix(uFoldHyLeaf, uFoldHyHi, litSide * 0.35), uFoldHyDark, darkSide * 0.4);
color = mix(color, tone, c);
cover_ = max(cover_, c);
}
for (int k = 0; k < 1; k++) {
vec2 centre = uFoldRaftAt.xy + uFoldRaftAt.z * vec2(k == 0 ? -0.6 : 0.5, k == 0 ? 0.25 : -0.2);
for (int j = 0; j < 6; j++) {
float a = float(j) * 1.047 + float(k) * 0.5;
vec2 c = centre + vec2(cos(a), sin(a)) * 0.03 * (1.0 + 0.3 * float(j % 2));
float f = cover(0.019 - length(q - c), mpp);
color = mix(color, mix(uFoldHyLeaf, uFoldHyFlower, 0.6), f);
cover_ = max(cover_, f);
}
}
return vec4(cover_, color);
}
void main() {
float weight = uFoldState.x;
if (weight <= 0.0) discard;
vec2 p = vLocal;
float t = uFoldState.y;
vec2 w = fwidth(p);
float mpp = max(max(w.x, w.y), 1e-5);
vec3 premul = vec3(0.0);
float alpha = 0.0;
vec3 landColor;
vec4 shore = bank(p, t, mpp, landColor);
float open = 1.0 - shore.x;
over(premul, alpha, uFoldShelf.rgb, shore.y * uFoldShelf.a);
over(premul, alpha, uFoldStone.rgb, shore.w * uFoldStone.a);
vec2 q = p + splashSway(p);
vec2 sky = cloud(q, t, mpp) * open;
over(premul, alpha, uFoldCloudLit.rgb, sky.x * uFoldCloudLit.a);
over(premul, alpha, uFoldCloudShade.rgb, sky.y * uFoldCloudShade.a);
over(premul, alpha, landColor, shore.x);
float shade = 0.0;
for (int i = 0; i < MAX_CULMS; i++) {
if (i >= uFoldCulmCount) break;
shade = max(shade, culm(q, i, t, mpp));
if (shade >= 1.0) break;
}
over(premul, alpha, uFoldShadowColor.rgb, shade * uFoldShadowColor.a);
float glint = glitter(q, t, mpp) * (1.0 - shade) * open * uFoldState.w;
over(premul, alpha, uFoldGlintColor.rgb, glint * uFoldGlintColor.a);
float wet = open * (1.0 - shore.w);
over(premul, alpha, uFoldRingColor.rgb, max(rings(p, mpp), droplets(p, mpp)) * wet * uFoldRingColor.a);
float raftShadow;
vec4 raft = hyacinth(q, t, mpp, raftShadow);
over(premul, alpha, uFoldShadowColor.rgb, raftShadow * uFoldShadowColor.a);
over(premul, alpha, raft.yzw, raft.x);
alpha *= weight;
if (alpha <= 0.0) discard;
vec3 color = premul / max(alpha / weight, 1e-6);
fragColor = vec4(sceneOutput(color).rgb, saturate(alpha));
}
`,$e=`precision highp float;
precision highp int;
precision mediump sampler2D;
#define PI 3.14159265358979
#define TAU 6.28318530717959
float saturate(float x) { return clamp(x, 0.0, 1.0); }
vec2 saturate(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 saturate(vec3 x) { return clamp(x, 0.0, 1.0); }
float linearstep(float a, float b, float x) { return saturate((x - a) / (b - a)); }
float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float strip(float d, float halfWidth, float aa) {
return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(d));
}
uniform vec3 cameraPosition;
uniform vec4 uRiverFrame;
uniform vec4 uLayerWeights;
uniform vec4 uBloom;
uniform sampler2D uNoise;
uniform sampler2D uRamp;
uniform sampler2D uField;
uniform vec4 uFieldRect;
uniform vec4 uFieldScale;
uniform vec4 uRampShape;
uniform vec4 uRampExtra;
uniform vec4 uRampBlend;
uniform float uBandStep;
uniform vec2 uLightFlat;
uniform vec3 uShadowHue;
uniform vec3 uKeyCamera;
uniform vec4 uSurface;
uniform vec4 uBreeze;
uniform vec4 uPhases;
uniform vec4 uPhases2;
uniform vec4 uDrift;
uniform vec4 uStrokeDrift;
uniform vec4 uDrift2;
uniform vec4 uViewFrame;
uniform vec4 uWaves;
uniform vec3 uGlitter;
uniform vec4 uGlint;
uniform vec3 uSliverColor;
uniform vec4 uHorizonLine;
uniform vec3 uLanternPosition;
uniform vec3 uLanternGlitter;
uniform vec4 uLanternPool;
uniform sampler2D uReflectionMap;
uniform vec4 uReflectionMix;
uniform vec4 uRingCenter;
uniform vec4 uBufferScale;
uniform vec4 uRingRadii;
uniform vec4 uRingAlpha;
uniform vec3 uRippleColor;
uniform vec4 uHull;
uniform vec4 uHullShape;
#define TOUCH_MAX 8
uniform vec4 uTouchCenter[TOUCH_MAX];
uniform vec4 uTouchRing[TOUCH_MAX];
uniform int uTouchCount;
uniform vec4 uRocks[MAX_ROCKS];
uniform int uRockCount;
uniform vec4 uFoam;
uniform vec3 uFoamColor;
uniform vec4 uLines;
uniform vec4 uWaveRows;
uniform vec4 uWaveDash;
uniform vec3 uWaveRowColor;
uniform vec3 uLineColor;
uniform vec4 uCaustic;
uniform vec3 uCausticColor;
uniform vec3 uMarkDark;
uniform vec3 uMarkLight;
uniform vec3 uMarkLane;
uniform sampler2D uHeroMask;
uniform vec4 uHeroShape;
uniform vec3 uHeroMul;
uniform vec4 uHeroWet;
#if defined(SHADOW_DROP)
uniform vec3 uShadowFilter;
uniform vec4 uWaterShadow;
#endif
uniform vec4 uShore;
uniform int uDebugView;
struct Field {
vec2 flow;
float shore;
float lateral;
float channel;
};
vec2 fieldUv(vec2 river) {
return (river - uFieldRect.xy) * uFieldRect.zw;
}
Field sampleField(vec2 river) {
vec4 encoded = texture(uField, fieldUv(river));
Field field;
field.flow = (encoded.rg * 255.0 - 127.0) / 127.0 * uFieldScale.x;
field.shore = encoded.b * uFieldScale.y;
field.lateral = encoded.a;
field.channel = 1.0 - encoded.a;
return field;
}
float sampleChannelLod(vec2 river) {
return 1.0 - textureLod(uField, fieldUv(river), 0.0).a;
}
const vec2 SWELL_DIRECTION_A = vec2(SWELL_COS, SWELL_SIN);
const vec2 SWELL_DIRECTION_B = vec2(SWELL_COS, -SWELL_SIN);
float crestWander(vec2 river) {
return CREST_WANDER * sin(river.y * CREST_WANDER_FREQUENCY + river.x * CREST_WANDER_SKEW);
}
vec2 crestWanderGradient(vec2 river) {
float c = CREST_WANDER * cos(river.y * CREST_WANDER_FREQUENCY + river.x * CREST_WANDER_SKEW);
return vec2(c * CREST_WANDER_SKEW, c * CREST_WANDER_FREQUENCY);
}
float crestArcCoordinate(vec2 river) {
return river.y / CREST_ARC_LENGTH + (river.x / uWaves.z) * CREST_ARC_STAGGER;
}
float crestBow(vec2 river) {
return CREST_BOW * (0.5 - 0.5 * cos(TAU * crestArcCoordinate(river)));
}
vec2 crestBowGradient(vec2 river) {
float d = CREST_BOW * 0.5 * TAU * sin(TAU * crestArcCoordinate(river));
return vec2(d * CREST_ARC_STAGGER / uWaves.z, d / CREST_ARC_LENGTH);
}
float standingPhase(vec2 river) {
return TAU * river.x / uWaves.z + crestWander(river) - crestBow(river);
}
float standingAmplitude(float channel) {
return uWaves.y * smoothstep(STANDING_CHANNEL_MIN, 1.0, channel);
}
float standingBreath(vec2 river) {
return 1.0 - STANDING_BREATH_DEPTH * (0.5 + 0.5 * sin(TAU * uPhases.z + river.x * STANDING_BREATH_SPREAD));
}
float waveHeight(vec2 river, float channel) {
float phaseA = TAU * (dot(river, SWELL_DIRECTION_A) / uWaves.w - uPhases.w);
float phaseB = TAU * (dot(river, SWELL_DIRECTION_B) / (uWaves.w * SWELL_LENGTH_RATIO) - uPhases2.x);
float swell = uWaves.x * (SWELL_WEIGHT_A * sin(phaseA) + (1.0 - SWELL_WEIGHT_A) * sin(phaseB));
float standing = 0.0;
#ifdef WATER_RAPIDS
if (uWaves.y > 0.0) {
standing = standingAmplitude(channel) * standingBreath(river) * sin(standingPhase(river));
}
#endif
return swell + standing;
}
vec2 waveSlope(vec2 river, float channel, float px) {
float kA = TAU / uWaves.w;
float kB = TAU / (uWaves.w * SWELL_LENGTH_RATIO);
float phaseA = kA * dot(river, SWELL_DIRECTION_A) - TAU * uPhases.w;
float phaseB = kB * dot(river, SWELL_DIRECTION_B) - TAU * uPhases2.x;
vec2 slope = uWaves.x * (SWELL_WEIGHT_A * kA * cos(phaseA) * SWELL_DIRECTION_A +
(1.0 - SWELL_WEIGHT_A) * kB * cos(phaseB) * SWELL_DIRECTION_B);
#ifdef WATER_RAPIDS
if (uWaves.y > 0.0) {
float amplitude = standingAmplitude(channel) * standingBreath(river) *
(1.0 - smoothstep(CREST_FADE_FROM, CREST_FADE_TO, px / max(uWaves.z, 1e-3)));
vec2 phaseGradient = vec2(TAU / uWaves.z, 0.0) + crestWanderGradient(river) - crestBowGradient(river);
slope += amplitude * cos(standingPhase(river)) * phaseGradient;
}
#endif
return slope;
}
#ifdef WATER_GRID_TABLE
in vec2 aGrid;
in float aRow;
uniform highp sampler2D uGridTable;
#else
in vec3 position;
#endif
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform highp vec4 uPlace;
out highp vec2 vLocal;
highp vec2 riverOf(highp vec2 worldXZ) {
highp vec2 offset = worldXZ - uRiverFrame.xy;
vec2 downstream = uRiverFrame.zw;
vec2 rightBank = vec2(-downstream.y, downstream.x);
return vec2(dot(offset, downstream), dot(offset, rightBank));
}
void main() {
#ifdef WATER_GRID_TABLE
highp vec3 position = vec3(
texelFetch(uGridTable, ivec2(int(aGrid.x), 0), 0).r,
0.0,
texelFetch(uGridTable, ivec2(int(aRow) + int(aGrid.y), 1), 0).r
);
#endif
vec4 world = modelMatrix * vec4(position, 1.0);
world.y += uSurface.w;
highp vec2 river = riverOf(world.xz);
float channel = 0.0;
#ifdef WATER_RAPIDS
if (uWaves.y > 0.0) channel = sampleChannelLod(river);
#endif
world.y += waveHeight(river, channel);
highp vec2 d = world.xz - uPlace.xy;
vec2 forward = uPlace.zw;
vec2 right = vec2(-forward.y, forward.x);
vLocal = vec2(dot(d, right), dot(d, forward));
gl_Position = projectionMatrix * viewMatrix * world;
}
`,et=Math.PI/180,tt=class{constructor(t,n,c){N(this,`mesh`,void 0),N(this,`uniforms`,void 0),N(this,`origin`,void 0),N(this,`right`,void 0),N(this,`forward`,void 0),N(this,`fall`,void 0),N(this,`seed`,void 0),N(this,`footprints`,new Map),N(this,`layoutKey`,``),N(this,`scratch`,new i),N(this,`quat`,new e),N(this,`ripples`,new Map),N(this,`placement`,null),N(this,`ray`,new i),N(this,`overheadStage`,null),N(this,`sideStages`,new Map),N(this,`stageKey`,``),this.seed=t;let l=fe.fold.sheet,u=l.headingDeg*et;this.origin=new i(l.position[0],0,l.position[2]),this.forward=new i(Math.sin(u),0,-Math.cos(u)),this.right=new i(Math.cos(u),0,Math.sin(u));let[d,f,p]=n.key.direction??[-.26,.85,-.46],m=Math.hypot(d,p),h=m/Math.max(f,.001);this.fall=[-d/m*h,p/m*h];let g=new r(-this.fall[1],this.fall[0]).normalize(),_=(e,t)=>new a(...F(e),t),v=Array.from({length:48},()=>new a),y=Array.from({length:48},()=>new a(0,0,0,1)),b=Array.from({length:48},()=>new a);this.uniforms={uFoldState:{value:new a(0,0,Q.cloudDrift,0)},uFoldCloud:{value:new a(0,0,1,1.5)},uFoldGlitter:{value:new a(0,0,1,1)},uFoldCulmCount:{value:0},uFoldCulmA:{value:v},uFoldCulmB:{value:y},uFoldCulmC:{value:b},uFoldSwayDir:{value:g},uFoldRings:{value:Array.from({length:6},()=>new a)},uFoldSplash:{value:new a},uFoldShadowColor:{value:_(I.wmarkDark.day,Q.shadowOpacity)},uFoldCloudLit:{value:_(I.cloudLit.day,Q.cloudOpacity[0])},uFoldCloudShade:{value:_(I.cloudShade.day,Q.cloudOpacity[1])},uFoldGlintColor:{value:_(I.wmarkLight.day,Q.glintOpacity)},uFoldRingColor:{value:_(I.wmarkLight.day,Q.ringOpacity)},uFoldLeafCount:{value:0},uFoldLeaves:{value:Array.from({length:30},()=>new a)},uFoldRaftAt:{value:new a},uFoldRaft:{value:new a(Q.bob[1],0,Q.bob[0],0)},uFoldHyDark:{value:new i(...F(I.hyDark.day))},uFoldHyLeaf:{value:new i(...F(I.hyLeaf.day))},uFoldHyHi:{value:new i(...F(I.hyHi.day))},uFoldHyFlower:{value:new i(...F(I.hyFlower.day))},uFoldBank:{value:new a(0,0,0,1)},uFoldBankShape:{value:new a(Q.shelf,Q.bankWobble,Q.bankHalfLength,0)},uFoldGrass:{value:new i(...F(I.grass.day))},uFoldGrassLit:{value:new i(...F(I.grassLit.day))},uFoldMud:{value:new i(...F(I.mud.day))},uFoldSand:{value:new i(...F(I.footpathEarth.day))},uFoldShelf:{value:_(I.wmarkSky.day,Q.shelfOpacity)},uFoldStone:{value:_(I.wmarkDark.day,Q.stoneOpacity)},uPlace:{value:new a(this.origin.x,this.origin.z,this.forward.x,this.forward.z)},uGridTable:{value:null},uSurface:{value:new a},uRiverFrame:{value:new a(0,0,0,-1)},uWaves:{value:new a(0,0,1,10)},uPhases:{value:new a},uPhases2:{value:new a}};let S=new o({name:`ensulo-fold-shallows`,glslVersion:x,vertexShader:$e,fragmentShader:Qe,defines:{...c.defines},uniforms:this.uniforms});S.transparent=!0,S.depthWrite=!1,S.depthFunc=3,S.polygonOffset=!0,S.polygonOffsetFactor=-1,S.polygonOffsetUnits=-2,S.blending=5,S.blendEquation=100,S.blendSrc=204,S.blendDst=205,S.blendEquationAlpha=100,S.blendSrcAlpha=200,S.blendDstAlpha=205,this.mesh=new s(c.geometry,S),this.mesh.matrixAutoUpdate=!1,this.mesh.name=`ensulo-fold-shallows`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1}jobs(){return[{name:`fold shallows`,object:this.mesh,material:this.mesh.material}]}get bytes(){return 0}update(e,t,n){let r=n===null?0:Ze(e);if(this.mesh.visible=r>0&&n!==null&&n.mesh.visible,!this.mesh.visible||n===null)return;this.followWater(n.mesh,n.material);let i=`${String(e.viewport.width)}x${String(e.viewport.height)}`,a=this.footprints.get(i);if(a===void 0){let n=this.measure(t,e);n!==null&&(a=n,this.footprints.set(i,n))}a??=Xe(e.viewport.aspect);let o=`${i}:${a.cu.toFixed(3)}:${a.cv.toFixed(3)}`;o!==this.layoutKey&&(this.layoutKey=o,this.lay(a)),this.placeStage(t,e,i);let s=this.uniforms.uFoldState?.value;s.x=r,s.y=e.time;let c=e.channels.sheet?.bend??0,l=1-Math.min(1,Math.max(0,(c-.02)/.1));s.w=l*l*(3-2*l);let u=e.channels.sheet;for(let t of u?.ripples??[]){let n=`${t.kind}${String(t.fold)}`;this.ripples.set(n,{kind:t.kind,fold:t.fold,start:e.time-t.age})}let d=[];for(let[t,n]of this.ripples){let r=e.time-n.start,i=n.kind===`set`?pe:me;r<0||r>=i||e.reducedMotion?this.ripples.delete(t):d.push({kind:n.kind,fold:n.fold,age:r})}u!==null&&(this.placement=u.placement);let f=this.uniforms.uFoldSplash?.value;if(f.w=0,d.length===0||this.placement===null){this.setRings([]);return}let[p,,m]=this.placement.position,[h,g,_,v]=this.placement.orientation;this.quat.set(h,g,_,v),d.sort((e,t)=>t.age-e.age);let y=e=>{let t=($[e]??0)*j.width;this.scratch.set(0,t,0).applyQuaternion(this.quat);let n=p+this.scratch.x-this.origin.x,r=m+this.scratch.z-this.origin.z;return[n*this.right.x+r*this.right.z,n*this.forward.x+r*this.forward.z]};this.setRings(Je(d,y));let b=d.find(e=>e.kind===`set`);b!==void 0&&f.set(...y(3),b.age,1)}setRings(e){let t=this.uniforms.uFoldRings?.value;for(let n=0;n<t.length;n++){let r=e[n];t[n]?.set(r?.[0]??0,r?.[1]??0,r?.[2]??0,r?.[3]??0)}}dispose(){this.mesh.material.dispose()}followWater(e,t){this.mesh.matrix.copy(e.matrixWorld),this.mesh.matrixWorld.copy(e.matrixWorld);let n=t.uniforms;for(let e of[`uSurface`,`uRiverFrame`,`uWaves`,`uPhases`,`uPhases2`]){let t=n[e]?.value;t!==void 0&&(this.uniforms[e]?.value).copy(t)}let r=this.uniforms.uGridTable;r!==void 0&&(r.value=n.uGridTable?.value??null)}measure(e,t){if(t.beat!==`fold`||e.getWorldDirection(this.scratch).y>-.97)return null;e.updateMatrixWorld();let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let[t,o]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let s=this.ray.set(t,o,.5).unproject(e),c=e.position,l=s.y-c.y;if(l>=0)return null;let u=(0-c.y)/l,d=c.x+(s.x-c.x)*u-this.origin.x,f=c.z+(s.z-c.z)*u-this.origin.z,p=d*this.right.x+f*this.right.z,m=d*this.forward.x+f*this.forward.z;n=Math.min(n,p),r=Math.max(r,p),i=Math.min(i,m),a=Math.max(a,m)}let o=Ye(t.channels.sheet?.folds??[0,0,0]),s=e=>Math.round(e*20)/20;return{cu:s((n+r)/2),cv:s((i+a)/2-o),hx:s((r-n)/2),hy:s((a-i)/2)}}placeStage(e,t,n){let r=e.getWorldDirection(this.scratch),i=this.overheadStage,a=`over`;if(r.y>-.9){a=`side:${n}`;let r=this.sideStages.get(n)??null;r===null&&t.beat===`fold`&&(r=this.measureSide(e),r!==null&&this.sideStages.set(n,r)),r===null?a=`over`:i=r}if(i===null||a===this.stageKey)return;this.stageKey=a;let{bank:o,raft:s}=i;(this.uniforms.uFoldBank?.value).set(o.at[0],o.at[1],o.normal[0],o.normal[1]);let c=this.uniforms.uFoldLeaves?.value;s.leaves.forEach((e,t)=>c[t]?.set(e.at[0],e.at[1],e.radius,e.notch)),this.uniforms.uFoldLeafCount.value=s.leaves.length,(this.uniforms.uFoldRaftAt?.value).set(s.at[0],s.at[1],.14,0)}onWater(e,t,n){e.updateMatrixWorld();let r=this.ray.set(t*2-1,1-n*2,.5).unproject(e),i=e.position,a=r.y-i.y;if(a>=0)return null;let o=(0-i.y)/a,s=i.x+(r.x-i.x)*o-this.origin.x,c=i.z+(r.z-i.z)*o-this.origin.z,l=e=>Math.round(e*20)/20;return[l(s*this.right.x+c*this.right.z),l(s*this.forward.x+c*this.forward.z)]}measureSide(e){let t=e.aspect>=1,n=this.onWater(e,t?.2:.3,1),r=this.onWater(e,0,t?.8:.86),i=this.onWater(e,.5,.6),a=this.onWater(e,t?.985:.97,t?.66:.72);return n===null||r===null||i===null||a===null?null:{bank:Ue(n,r,i),raft:Ge(this.seed,a)}}lay(e){let t=Ke(this.seed,e,this.fall),n=this.uniforms.uFoldCulmA?.value,r=this.uniforms.uFoldCulmB?.value,i=this.uniforms.uFoldCulmC?.value;t.forEach((e,t)=>{n[t]?.set(e.base[0],e.base[1],e.head[0],e.head[1]),r[t]?.set(e.radius,e.bend,e.phase,e.period),i[t]?.set(e.seed,e.sway,e.stem,0)}),this.uniforms.uFoldCulmCount.value=t.length,this.overheadStage={bank:He(e),raft:We(this.seed,e)},this.stageKey=``;let a=e.hx>=e.hy,o=j.height/2,s=this.uniforms.uFoldCloud?.value,c=this.uniforms.uFoldGlitter?.value;a?(s.set(e.cu+e.hx*.6,e.cv-e.hy*.05,e.hy*.42,1.5),c.set(e.cu-e.hx*.42,Math.max(e.cv+e.hy*.5,o*.7),e.hx*.34,e.hy*.28)):(s.set(e.cu+e.hx*.3,-o-.5,e.hx*.42,1.5),c.set(e.cu-e.hx*.1,Math.max(e.cv+e.hy*.72,o+.3),e.hx*.6,e.hy*.14))}};export{je as BanksLife,tt as FoldShallows,Ve as ITANDA_FOAM_GLSL,Se as JourneyActors,ze as LandingLife,Be as RELEASE_LINES_GLSL,ke as ReleaseLife};