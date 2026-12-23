import{D as e,E as t,I as n,L as r,M as i,N as a,O as o,T as s,d as c,f as l,l as u,m as d,n as f,p,u as m,w as h,x as g}from"./shared-webgl-AlnhNkVc.js";import{v as _,w as v}from"./shared-constants-iXOQwvJ7.js";import{L as y}from"./shared-banks-drift-BwEEwgMp.js";import{o as b,t as x}from"./shared-color-83i6D9Cb.js";import{n as S}from"./shared-grades-C2IS6q-b.js";import{$ as C}from"../ensulo.js";import{t as w}from"./shared-generators-B1PgHUHN.js";var T={shaftAlpha:.26,maxShafts:8,rimPx:3,rimMinPx:2,rimMaxPx:4,rimStamps:16,rimBeatIn:[1.8,2.6],rimBeatOut:[5.4,5.9],creasePx:1,creaseMix:.35,rimOn:!1,turn:[-.15,.35],creaseShade:.72,bubbleLanes:9,bubblesPerLane:2,bubbleSpan:1.2,bubbleLaneJitter:.04,bubbleCycle:3.6,bubbleRise:1.5,bubbleBirth:[-.2,-.05],bubbleFadeIn:.12,bubbleFadeOut:.25,bubbleRadius:[.025,.05],bubbleMinRadiusPx:1.5,narrowWidth:480,bubbleMinRadiusPxNarrow:2.6,fishMinHalfLengthPx:12,bubbleLinePx:1.3,bubbleOpacity:[.35,.6],bubbleToward:.3,bubbleBeatIn:[1.8,2.6],bubbleBeatOut:[5.4,6],bandFoot:.054,bubbleClear:[.1,.04],fishHalfLength:.0175,fishHalfHeight:.0056,fishTail:1.6,fishOpacity:.9};function E(e,t){let n=Math.min(e/1600,t/900);return Math.min(T.rimMaxPx,Math.max(T.rimMinPx,T.rimPx*n))}function D(e){return j(T.rimBeatIn[0],T.rimBeatIn[1],e)*(1-j(T.rimBeatOut[0],T.rimBeatOut[1],e))}function O(e=T.rimStamps){let t=new Float32Array(e*2);for(let n=0;n<e;n++){let r=2*Math.PI*n/e;t[n*2]=Math.cos(r),t[n*2+1]=Math.sin(r)}return t}function k(e,t,n){let r=[];for(let i of e){if(!(i.tags??[]).includes(`shaft`)||i.shape.gen!==`shaft`)continue;let e=i.shape.params,a=(t,n)=>typeof e[t]==`number`?e[t]:n,o=a(`length`,600),s=a(`leanDeg`,0)*Math.PI/180,{min:c,max:l}=w(i.shape).bounds,u=Math.max(1e-9,l[0]-c[0]),d=Math.max(1e-9,l[1]-c[1]),[f,p,m,h]=i.place.box,g=Math.max(1e-9,(m-f)*t),_=Math.max(1e-9,(h-p)*n),v=Math.min(g/u,_/d),y=f*t+i.place.align[0]*(g-v*u),b=p*n+i.place.align[1]*(_-v*d),x=(e,t)=>[y+v*(e-c[0]),b+v*(l[1]-t)];if(r.push({top:x(0,0),foot:x(o*Math.sin(s),-o*Math.cos(s)),topWidth:v*a(`top`,30),footWidth:v*a(`foot`,120)}),r.length>=T.maxShafts)break}return r}function A(e){let t=T.bubbleLanes,n=T.bubblesPerLane,r=[];for(let i=0;i<t;i++){let a=y(e,`deep`,`bubble-lane`,i),o=t>1?i/(t-1)-.5:0,s=a.range(-1,1)*T.bubbleLaneJitter*(t>1?1/(t-1):0),c=((i*.618034+a.range(-.08,.08))%1+1)%1;for(let e=0;e<n;e++)r.push({lane:i,across:o+s,phase:(c+e/n)%1,birth:a.range(T.bubbleBirth[0],T.bubbleBirth[1]),radius:a.range(T.bubbleRadius[0],T.bubbleRadius[1]),opacity:a.range(T.bubbleOpacity[0],T.bubbleOpacity[1])})}return r}function j(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function M(e,t){let n=((t/T.bubbleCycle+e.phase)%1+1)%1,r=j(0,T.bubbleFadeIn,n)*(1-j(1-T.bubbleFadeOut,1,n)),i=j(T.bubbleBeatIn[0],T.bubbleBeatIn[1],t)*(1-j(T.bubbleBeatOut[0],T.bubbleBeatOut[1],t));return{height:e.birth+T.bubbleRise*n,alpha:e.opacity*r*i}}function N(e){let t=T.bandFoot;return j(t+T.bubbleClear[1],t+T.bubbleClear[0],e)}function P(e){let t=T.bubbleLanes,n=t>1?T.bubbleSpan/(t-1):0,r=Math.max(T.bubbleRadius[1],T.bubbleMinRadiusPx*e);return Math.max(n,2*r+5*e)}var F=`precision highp float;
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
#define MAX_SHAFTS 8
#define MAX_FISH 4
in vec3 vDirection;
in vec2 vScreen;
uniform sampler2D uDeepRamp;
uniform sampler2D uWindowRamp;
uniform vec4 uColumn;
uniform vec4 uWarm;
uniform vec4 uGlow;
uniform vec4 uBand;
uniform vec4 uBandColor;
uniform vec4 uMode;
uniform vec4 uArt;
uniform vec4 uShaftAxis[MAX_SHAFTS];
uniform vec4 uShaftWidth[MAX_SHAFTS];
uniform vec4 uFish[MAX_FISH];
uniform vec4 uFishShape;
uniform vec3 uFishColor;
uniform vec3 uFishBelly;
layout(location = 0) out vec4 fragColor;
#define BAND_WAVELENGTH 0.23
void main() {
if (uMode.x > 0.5) {
float wobble = uBand.z * sin(6.2831853 * vScreen.x * uMode.y / BAND_WAVELENGTH - uBand.w);
float d = abs(vScreen.y - (uBand.x + wobble));
float aa = max(fwidth(vScreen.y), 1e-5);
float cover = 1.0 - smoothstep(uBand.y - aa, uBand.y + aa, d);
float heart = 1.0 - smoothstep(0.0, uBand.y, d);
fragColor = vec4(sceneOutput(uBandColor.rgb).rgb, cover * uBandColor.w * (0.6 + 0.4 * heart));
return;
}
vec3 dir = normalize(vDirection);
float climb = clamp(dir.y, -1.0, 1.0);
float u = max(saturate((1.0 - climb) / max(uColumn.x, 1e-3)), vScreen.y * uColumn.w);
vec3 color = texture(uDeepRamp, vec2(u, 0.5)).rgb;
float angle = acos(clamp(climb, -1.0, 1.0));
float t = saturate(angle / max(uColumn.y, 1e-3));
float glow = (1.0 - t) * (1.0 - t) * uColumn.z;
color = mix(color, texture(uWindowRamp, vec2(t, 0.5)).rgb, glow);
color = mix(color, uWarm.rgb, uWarm.w * (1.0 - u) * (1.0 - u) * (1.0 - u));
vec2 px = vScreen * uArt.zw;
float aa = max(fwidth(px.x), 1e-4);
if (uArt.x > 0.5 || uArt.y > 0.5) {
vec3 srgb = linearToSrgb(color);
for (int i = 0; i < MAX_SHAFTS; i++) {
if (float(i) >= uArt.x) break;
vec4 axis = uShaftAxis[i];
vec4 widths = uShaftWidth[i];
vec2 run = axis.zw - axis.xy;
float len = max(length(run), 1e-3);
vec2 dir = run / len;
vec2 rel = px - axis.xy;
float s = dot(rel, dir) / len;
float across = abs(dir.x * rel.y - dir.y * rel.x);
float halfWidth = mix(widths.x, widths.y, saturate(s));
float inside = 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, across);
float alpha = widths.z * saturate(1.0 - s) * step(0.0, s);
srgb = mix(srgb, vec3(1.0), inside * alpha);
}
color = srgbToLinear(srgb);
for (int i = 0; i < MAX_FISH; i++) {
if (float(i) >= uArt.y) break;
vec4 fish = uFish[i];
vec2 q = px - fish.xy;
q.x *= fish.z;
float a = uFishShape.x;
float b = uFishShape.y;
float deep = q.y < 0.0 ? b * 1.45 : b * 1.15;
float body = (length(q / vec2(a, deep)) - 1.0) * min(b, deep);
float reach = max((uFishShape.z - 1.0) * a, 1e-3);
float t = -q.x - a * 0.92;
float tail = max(max(-t, t - reach), abs(q.y) - b * 1.1 * t / reach);
float notch = (b * 0.5 * (t - reach * 0.55) / reach) - abs(q.y);
tail = max(tail, notch);
float cover = 1.0 - smoothstep(-aa, aa, min(body, tail));
float flank = (1.0 - smoothstep(-aa, aa, body)) * smoothstep(b * 0.1 - aa, b * 0.1 + aa, q.y);
vec3 fishColor = mix(uFishColor, uFishBelly, flank);
color = mix(color, fishColor, cover * uFishShape.w);
}
}
fragColor = sceneOutputBloom(color, glow * uGlow.x);
}
`,I=`precision highp float;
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
in vec3 vDirection;
in vec2 vScreen;
uniform vec4 uMist;
uniform vec3 uMistHorizon;
uniform vec3 uMistTop;
layout(location = 0) out vec4 fragColor;
void main() {
float rise = normalize(vDirection).y;
float alpha = uMist.x * (1.0 - smoothstep(0.0, uMist.y, -rise));
vec3 color = mix(uMistHorizon, uMistTop, smoothstep(0.0, uMist.z, rise));
fragColor = vec4(sceneOutput(color).rgb, alpha);
}
`,L=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
uniform vec3 cameraPosition;
uniform mat4 uInverseViewProjection;
out vec3 vDirection;
out vec2 vScreen;
void main() {
gl_Position = vec4(position.xy, 1.0, 1.0);
vec4 far = uInverseViewProjection * vec4(position.xy, 1.0, 1.0);
vDirection = far.xyz / far.w - cameraPosition;
vScreen = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
}
`,R=`precision highp float;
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
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
uniform vec3 cameraPosition;
uniform vec3 uSilhouette;
uniform vec3 uSilhouetteLit;
uniform vec4 uSilhouetteTurn;
uniform vec3 uCrease;
uniform vec4 uCreaseShape;
layout(location = 0) out vec4 fragColor;
void main() {
vec3 seen = gl_FrontFacing ? normalize(vNormal) : -normalize(vNormal);
float up = smoothstep(uSilhouetteTurn.x, uSilhouetteTurn.y, seen.y);
vec3 color = mix(uSilhouette, uSilhouetteLit, up);
vec2 p = vec2(vUv.x - 0.5, (vUv.y - 0.5) * uCreaseShape.z);
vec2 dx = dFdx(p);
vec2 dy = dFdy(p);
float acrossX = max(length(vec2(dx.x, dy.x)), 1e-7);
float acrossY = max(length(vec2(dx.y, dy.y)), 1e-7);
float halfHeight = 0.5 * uCreaseShape.z;
float toSide = (0.5 - abs(p.x)) / acrossX;
float toEnd = (halfHeight - abs(p.y)) / acrossY;
float lineHalf = uCreaseShape.x;
float soft = uCreaseShape.y;
float crease = strip(min(toSide, toEnd) - lineHalf, lineHalf, soft);
crease = max(crease, strip(abs(p.y) / acrossY, 0.5 * lineHalf, soft));
vec3 line = uCrease.x < 0.0 ? color * uCrease.y : uCrease;
color = mix(color, line, crease);
fragColor = sceneOutput(color);
}
`,z=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
in vec3 normal;
in vec2 uv;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vUv;
void main() {
vec4 world = modelMatrix * vec4(position, 1.0);
vWorld = world.xyz;
vNormal = normalize(mat3(modelMatrix) * normal);
vUv = uv;
gl_Position = projectionMatrix * viewMatrix * world;
}
`,B=`precision highp float;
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
uniform vec4 uRim;
layout(location = 0) out vec4 fragColor;
void main() {
fragColor = sceneOutput(uRim.rgb);
}
`,V=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
in vec2 aOffset;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec4 uRimShift;
void main() {
vec4 clip = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
clip.xy += aOffset * uRimShift.x * 2.0 / max(uRimShift.yz, vec2(1.0)) * clip.w;
gl_Position = clip;
}
`,H=S[`CS-deep`];function U(e){let t=H.tints[e];if(t===void 0)throw Error(`CS-deep has no tint "${e}"`);return t}function W(e,t){let[n,r,i]=x(e);return[n,r,i,t]}function G(e,t,n){let r=(e,t)=>parseInt(e.slice(1+2*t,3+2*t),16),i=[0,1,2].map(i=>Math.round(r(e,i)+(r(t,i)-r(e,i))*n).toString(16).padStart(2,`0`));return x(`#${i.join(``)}`)}var K=class{constructor(t){v(this,`scene`,void 0),v(this,`column`,void 0),v(this,`band`,void 0),v(this,`bandScene`,new a),v(this,`mistScene`,new a),v(this,`mist`,void 0),v(this,`mistUniforms`,void 0),v(this,`silhouetteMesh`,null),v(this,`inverseViewProjection`,{value:new e}),v(this,`columnUniforms`,void 0),v(this,`bandUniforms`,void 0),v(this,`silhouetteUniforms`,void 0),v(this,`plain`,void 0),v(this,`waterPlane`,{value:new r(0,1,0,-1e6)}),v(this,`ramps`,[]),v(this,`particles`,[]),v(this,`fish`,[]),v(this,`spec`,null),v(this,`share`,1),v(this,`seed`,void 0),v(this,`meniscus`,null),v(this,`under`,0),v(this,`above`,!1),v(this,`scissor`,new r),v(this,`basis`,{right:new n,up:new n,back:new n}),v(this,`wings`,void 0),v(this,`shaftsFor`,``),v(this,`artUniforms`,void 0),v(this,`rimMesh`,null),v(this,`rimShown`,!1),v(this,`rimUniforms`,void 0),v(this,`viewport`,void 0),v(this,`bubbles`,[]),v(this,`apexLocal`,null),v(this,`apex`,new n),this.scene=t.scene,this.seed=t.seed,this.viewport=t.sprites.viewport,this.artUniforms={uArt:{value:new r},uShaftAxis:{value:Array.from({length:T.maxShafts},()=>new r)},uShaftWidth:{value:Array.from({length:T.maxShafts},()=>new r)},uFish:{value:Array.from({length:Y},()=>new r)},uFishShape:{value:new r},uFishColor:{value:new n},uFishBelly:{value:new n}},this.rimUniforms={uRimShift:{value:new r},uRim:{value:new r(...W(U(`boatRim`),1))}};let o=m(H.water.stops,`ensulo-deep-ramp`),s=m(H.sky,`ensulo-deep-window`);this.ramps.push(o,s);let c=(e,t)=>{let n=new i({name:`ensulo-underwater`,glslVersion:h,vertexShader:L,fragmentShader:F,uniforms:e,depthTest:!1,depthWrite:!1});return t&&(n.transparent=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=201),n},g={uInverseViewProjection:this.inverseViewProjection,uDeepRamp:{value:o},uWindowRamp:{value:s},uColumn:{value:new r(f.climbSpan,f.windowDeg*Math.PI/180,f.windowStrength,f.frameDepth)},uWarm:{value:new r(...W(U(`surfaceWarm`),0))},uGlow:{value:new r},uBand:{value:new r},uBandColor:{value:new r(...W(U(`surfaceBand`),f.bandOpacity))},...this.artUniforms};this.columnUniforms={...g,uMode:{value:new r(0,1,0,0)}},this.bandUniforms={...g,uMode:{value:new r(1,1,0,0)}},this.column=u(c(this.columnUniforms,!1)),this.column.name=`ensulo-underwater`,this.column.renderOrder=-100,this.column.visible=!1,this.band=u(c(this.bandUniforms,!0)),this.band.name=`ensulo-meniscus`,this.bandScene.add(this.band);let y=S[`CS-itanda`].water,w=(y.mapping===`distance`?y.stops[y.stops.length-1]:y.stops[0]).color,E=e=>new n(...x(b(w,C.shoebillPlume,e))),{lift:D,fall:O,rise:k}=f.mist;this.mistUniforms={uInverseViewProjection:this.inverseViewProjection,uMist:{value:new r(0,O,k,0)},uMistHorizon:{value:E(D[0])},uMistTop:{value:E(D[1])}};let A=new i({name:`ensulo-ledge-mist`,glslVersion:h,vertexShader:L,fragmentShader:I,uniforms:this.mistUniforms,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});this.mist=u(A),this.mist.name=`ensulo-ledge-mist`,this.mistScene.add(this.mist),this.scene.add(this.column),this.silhouetteUniforms={uSilhouette:{value:new n(...x(U(`boatSilhouette`)))},uSilhouetteLit:{value:new n(...x(U(`boatSilhouetteLit`)))},uSilhouetteTurn:{value:new r(T.turn[0],T.turn[1],0,0)},uCrease:{value:new n(...T.rimOn?G(U(`boatSilhouette`),U(`boatRim`),T.creaseMix):[-1,T.creaseShade,0])},uCreaseShape:{value:new r(.5,.6,_,0)}},this.artUniforms.uFishColor.value.set(...x(U(`fish`))),this.artUniforms.uFishBelly.value.set(...x(U(`fishBelly`)));let j=d(t.sprites,this.waterPlane);this.plain=new l(512,p(j,0)),this.plain.mesh.name=`ensulo-underwater-particles`,this.plain.mesh.renderOrder=10,this.scene.add(this.plain.mesh)}setSection(e){let t=e.effects?.underwater??null;if(this.spec=t,this.wings=e.wings,this.shaftsFor=``,this.bubbles=A(this.seed),t===null)return;let n=y(this.seed,`deep`,`underwater`),[r,i]=f.particleDepth;this.particles=Array.from({length:t.particles.count},()=>({x:n.range(-1.05,1.05),y:n.range(-1.05,1.05),depth:n.range(r,i),radiusPx:n.range(t.particles.radiusPx[0],t.particles.radiusPx[1]),opacity:n.range(t.particles.opacity[0],t.particles.opacity[1]),phase:n.angle()})),this.fish=Array.from({length:t.fish.count},()=>({x:n.range(.05,.95),y:n.range(t.fish.depth[0],t.fish.depth[1]),direction:n.next()<.5?-1:1,phase:n.angle()}))}setParticleShare(e){this.share=Math.min(1,Math.max(0,e))}get fullyUnder(){return this.meniscus===null&&this.under>=.5}get boatAbove(){return this.above}update(e,t,n,r=0){let i=e.channels.deep??null;this.meniscus=i?.meniscus??null,this.under=i===null?0:i.under,this.meniscus!==null&&e.beatTime<f.surfaceSwitchS&&t.position.y<r&&(this.meniscus=null,this.under=1);let a=i!==null&&(this.meniscus!==null||this.under>=.5);if(this.column.visible=a,this.plain.mesh.visible=a,this.above=a&&this.meniscus!==null&&e.beatTime<f.surfaceSwitchS&&n!==null&&n.mesh.visible&&this.meniscus>J(n.geometry,n.worldMatrix,t),!a){this.silhouetteMesh!==null&&(this.silhouetteMesh.visible=!1),this.rimMesh!==null&&(this.rimMesh.visible=!1);return}this.updateArt(e),this.inverseViewProjection.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);let o=Math.min(1,Math.max(0,e.channels.swell??0));this.columnUniforms.uWarm.value.w=f.warmth*o,this.columnUniforms.uGlow.value.x=f.windowBloom*o;let s=e.viewport.aspect;this.columnUniforms.uMode.value.y=s,this.bandUniforms.uMode.value.y=s;let c=t=>t*e.viewport.width/1600/e.viewport.height;this.bandUniforms.uBand.value.set(this.meniscus??-1,c(f.bandHalfPx),c(f.bandWobblePx),e.ambientTime*f.bandSpeed),this.placeSilhouette(n),this.writeEffects(e,t,n)}pass(e){if(!this.column.visible)return null;let t=this.meniscus;return{label:`underwater`,scene:this.scene,before:e=>{let n=e.getRenderTarget(),r=n?.width??1,i=n?.height??1,a=t===null?i:Math.max(0,Math.ceil(i*(1-t)));this.scissor.set(0,0,r,a),e.state.scissor(this.scissor),e.state.setScissorTest(!0),e.clear(!1,!0,!1)},after:n=>{n.state.setScissorTest(!1),t!==null&&e.channels.deep!==null&&n.render(this.bandScene,X)}}}mistPass(e,t){return e>0?(this.inverseViewProjection.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),this.mistUniforms.uMist.value.x=Math.min(1,e),{label:`mist`,scene:this.mistScene}):null}jobs(){let e=[{name:`underwater`,object:this.column,material:this.column.material},{name:`ledge mist`,object:this.mist,material:this.mist.material}];return this.silhouetteMesh!==null&&e.push({name:`silhouette`,object:this.silhouetteMesh,material:this.silhouetteMesh.material}),this.rimMesh!==null&&e.push({name:`silhouette rim`,object:this.rimMesh,material:this.rimMesh.material}),e}prepareSilhouette(e){if(this.silhouetteMesh!==null)return;let t=new i({name:`ensulo-silhouette`,glslVersion:h,vertexShader:z,fragmentShader:R,uniforms:this.silhouetteUniforms,side:2}),n=new o(e,t);n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.name=`ensulo-boat-silhouette`,this.silhouetteMesh=n,this.scene.add(n),this.prepareRim(e)}dispose(){this.column.material.dispose(),this.band.material.dispose(),this.mist.material.dispose(),this.silhouetteMesh?.material.dispose();for(let e of this.ramps)e.dispose();this.plain.dispose(),this.plain.mesh.material.dispose(),this.column.removeFromParent(),this.plain.mesh.removeFromParent(),this.silhouetteMesh?.removeFromParent();let e=this.rimMesh;e!==null&&(e.removeFromParent(),e.material.dispose(),e.geometry.deleteAttribute(`position`),e.geometry.setIndex(null),e.geometry.dispose(),this.rimMesh=null)}prepareRim(e){let r=new t;r.setAttribute(`position`,e.getAttribute(`position`));let a=e.getIndex();a!==null&&r.setIndex(a),r.setAttribute(`aOffset`,new s(O(),2)),r.instanceCount=T.rimStamps;let c=new i({name:`ensulo-silhouette-rim`,glslVersion:h,vertexShader:V,fragmentShader:B,uniforms:this.rimUniforms,side:2,depthTest:!1,depthWrite:!1}),l=new o(r,c);l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.visible=!1,l.name=`ensulo-boat-rim`,l.renderOrder=-50,this.rimMesh=l,this.scene.add(l),e.computeBoundingBox();let u=e.boundingBox;u!==null&&(this.apexLocal=new n((u.min.x+u.max.x)/2,u.max.y,(u.min.z+u.max.z)/2))}updateArt(e){let{width:t,height:n,aspectClass:r}=e.viewport,i=`${String(t)}x${String(n)}`;if(i!==this.shaftsFor){this.shaftsFor=i;let e=k(this.wings?.[r]??[],t,n),a=this.artUniforms.uShaftAxis.value,o=this.artUniforms.uShaftWidth.value;e.forEach((e,t)=>{a[t].set(e.top[0],e.top[1],e.foot[0],e.foot[1]),o[t].set(e.topWidth/2,e.footWidth/2,T.shaftAlpha,0)});let s=this.artUniforms.uArt.value;s.x=e.length,s.z=t,s.w=n;let c=this.artUniforms.uFishShape.value,l=Math.max(1,T.fishMinHalfLengthPx/(T.fishHalfLength*t));c.set(T.fishHalfLength*t*l,T.fishHalfHeight*t*l,T.fishTail,T.fishOpacity)}let a=this.viewport.value,o=a.x/Math.max(t,1),s=e.beat===`deep`?D(e.beatTime):0;this.rimShown=T.rimOn&&s>0,this.rimUniforms.uRimShift.value.set(E(t,n)*o*s,a.x,a.y,0);let c=this.silhouetteUniforms.uCreaseShape.value;c.x=Math.max(.5*T.creasePx*(a.x/1600),.5)}placeSilhouette(e){let t=this.silhouetteMesh;if(t===null)return;let n=this.rimMesh;e===null||!e.mesh.visible||this.above?(t.visible=!1,n!==null&&(n.visible=!1)):(t.matrix.copy(e.worldMatrix),t.matrixWorld.copy(e.worldMatrix),t.visible=!0,n!==null&&(n.matrix.copy(e.worldMatrix),n.matrixWorld.copy(e.worldMatrix),n.visible=this.rimShown))}writeEffects(e,t,n){let r=this.plain;r.begin();let i=this.spec;if(i===null){r.end();return}let{right:a,up:o,back:s}=this.basis;t.matrixWorld.extractBasis(a,o,s);let l=t.position,u=Math.tan(e.camera.fovYDeg*Math.PI/360),d=e.viewport.aspect,f=(e,t,n)=>[l.x+n*(-s.x+e*u*d*a.x+t*u*o.x),l.y+n*(-s.y+e*u*d*a.y+t*u*o.y),l.z+n*(-s.z+e*u*d*a.z+t*u*o.z)],p=e.ambientTime,m=W(U(`particle`),1),h=Math.round(this.particles.length*Math.max(this.share,.5));for(let e=0;e<h;e++){let t=this.particles[e],n=t.x+.012*Math.sin(.31*p+t.phase),i=t.y+.01*Math.sin(.23*p+2.1*t.phase);r.push(f(n,i,t.depth),[t.radiusPx,c.point,.5,0],[m[0],m[1],m[2],t.opacity],[0,0,0,0])}let g=e.beatTime,_=this.artUniforms.uFish.value,v=0;for(let t of this.fish){if(v>=Y)break;let n=((t.x+t.direction*i.fish.drift*g)%1+1)%1,r=t.y+.004*Math.sin(.7*p+t.phase),{width:a,height:o}=e.viewport;_[v++].set(n*a,r*o,t.direction,0)}this.artUniforms.uArt.value.y=v,this.laneBubbles(e,t,n),r.end()}laneBubbles(e,t,n){let r=this.apexLocal;if(n===null||!n.mesh.visible||r===null||e.beat!==`deep`)return;let{right:i,up:a,back:o}=this.basis,s=t.position,l=this.apex.copy(r).applyMatrix4(n.worldMatrix);l.addScaledVector(o,T.bubbleToward);let u=Math.max(-((l.x-s.x)*o.x+(l.y-s.y)*o.y+(l.z-s.z)*o.z),.001),d=Math.tan(e.camera.fovYDeg*Math.PI/360),{height:f}=e.viewport,p=2*u*d/f,m=P(p),h=T.bubbleLanes,g=W(U(`bubble`),1);for(let t of this.bubbles){let n=M(t,e.beatTime);if(n.alpha<=0)continue;let r=t.across*(h-1)*m,o=[l.x+i.x*r+a.x*n.height,l.y+i.y*r+a.y*n.height,l.z+i.z*r+a.z*n.height],f=.5-.5*((o[0]-s.x)*a.x+(o[1]-s.y)*a.y+(o[2]-s.z)*a.z)/(u*d),_=n.alpha*N(f);if(_<=0)continue;let v=e.viewport.width<T.narrowWidth?T.bubbleMinRadiusPxNarrow:T.bubbleMinRadiusPx,y=Math.max(t.radius,v*p);this.plain.push(o,[y,c.disc,1,0],[g[0],g[1],g[2],_],[0,0,0,0])}}},q=new n;function J(e,t,n){e.boundingBox===null&&e.computeBoundingBox();let r=e.boundingBox;if(r===null)return 1;let i=1;for(let e=0;e<8;e++)q.set(e&1?r.max.x:r.min.x,e&2?r.max.y:r.min.y,e&4?r.max.z:r.min.z).applyMatrix4(t).project(n),i=Math.min(i,(1-q.y)/2);return i}var Y=4,X=new g;export{K as UnderwaterPass};