import{D as e,E as t,I as n,L as r,M as i,N as a,O as o,T as s,d as c,f as l,l as u,m as d,n as f,p,u as m,w as h,x as g}from"./shared-webgl-BRKQtKFr.js";import{v as _,w as v}from"./shared-constants-BzPf6AdJ.js";import{B as y}from"./shared-banks-drift-CmRSgXvS.js";import{o as b,t as x}from"./shared-color-6wguWU-s.js";import{r as S}from"./shared-grades-UeLYcrpN.js";import{tt as C}from"../ensulo.js";import{n as w,r as T,t as E}from"./shared-deep-sink-Bz3tyfyR.js";import"./shared-generators-DXre8zaw.js";var D={shaftAlpha:.26,maxShafts:8,rimPx:3,rimMinPx:2,rimMaxPx:4,rimStamps:16,rimBeatIn:[1.8,2.6],rimBeatOut:[5.4,5.9],creasePx:1,creaseMix:.35,rimOn:!1,turn:[-.15,.35],creaseShade:.72,bubbleLanes:9,bubblesPerLane:2,bubbleSpan:1.2,bubbleLaneJitter:.04,bubbleCycle:3.6,bubbleRise:1.5,bubbleBirth:[-.2,-.05],bubbleFadeIn:.12,bubbleFadeOut:.25,bubbleRadius:[.025,.05],bubbleMinRadiusPx:1.5,narrowWidth:480,bubbleMinRadiusPxNarrow:2.6,fishMinHalfLengthPx:12,bubbleLinePx:1.3,bubbleOpacity:[.35,.6],bubbleToward:.3,bubbleBeatIn:[1.8,2.6],bubbleBeatOut:[5.4,6],bandFoot:.054,bubbleClear:[.1,.04],fishHalfLength:.0175,fishHalfHeight:.0056,fishTail:1.6,fishOpacity:.9,shoal:{count:7,size:.6,from:1.16,speed:-.1,y:.47,spread:[.2,.055]}},O={sunY:[.17,.085],sunR:[.078,.04],sunFull:.56,sunSway:.012,sunSwayRate:.17,surfaceY:[.085,.03],shownS:[.25,.9],sunBloom:.45,shafts:7,fanDeg:{landscape:36,square:28,portrait:20},topSpread:1.5,reach:[.62,.86],widthTop:[14,30],widthFoot:[80,170],reference:{landscape:1600,square:1e3,portrait:900},swayDeg:3.2,breathe:.22,dim:.28,deepDim:.3,deepShort:.18,parallax:1.7,fishRise:.2,plunge:{count:46,bright:12,brightRadius:[.02,.05],ghostOpacity:[.07,.11],bornS:[0,1.3],across:.62,start:[-.3,.5],speed:[.45,1.3],life:[1.5,3.2],radius:[.02,.075],opacity:[.45,.85]}};function k(e,t){let n=Math.min(e/1600,t/900);return Math.min(D.rimMaxPx,Math.max(D.rimMinPx,D.rimPx*n))}function A(e){return N(D.rimBeatIn[0],D.rimBeatIn[1],e)*(1-N(D.rimBeatOut[0],D.rimBeatOut[1],e))}function j(e=D.rimStamps){let t=new Float32Array(e*2);for(let n=0;n<e;n++){let r=2*Math.PI*n/e;t[n*2]=Math.cos(r),t[n*2+1]=Math.sin(r)}return t}function M(e){let t=D.bubbleLanes,n=D.bubblesPerLane,r=[];for(let i=0;i<t;i++){let a=y(e,`deep`,`bubble-lane`,i),o=t>1?i/(t-1)-.5:0,s=a.range(-1,1)*D.bubbleLaneJitter*(t>1?1/(t-1):0),c=((i*.618034+a.range(-.08,.08))%1+1)%1;for(let e=0;e<n;e++)r.push({lane:i,across:o+s,phase:(c+e/n)%1,birth:a.range(D.bubbleBirth[0],D.bubbleBirth[1]),radius:a.range(D.bubbleRadius[0],D.bubbleRadius[1]),opacity:a.range(D.bubbleOpacity[0],D.bubbleOpacity[1])})}return r}function N(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function P(e,t){let n=((t/D.bubbleCycle+e.phase)%1+1)%1,r=N(0,D.bubbleFadeIn,n)*(1-N(1-D.bubbleFadeOut,1,n)),i=N(D.bubbleBeatIn[0],D.bubbleBeatIn[1],t)*(1-N(D.bubbleBeatOut[0],D.bubbleBeatOut[1],t));return{height:e.birth+D.bubbleRise*n,alpha:e.opacity*r*i}}function F(e){let t=D.bandFoot;return N(t+D.bubbleClear[1],t+D.bubbleClear[0],e)}function I(e){let t=D.bubbleLanes,n=t>1?D.bubbleSpan/(t-1):0,r=Math.max(D.bubbleRadius[1],D.bubbleMinRadiusPx*e);return Math.max(n,2*r+5*e)}var L=`precision highp float;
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
#define MAX_FISH 12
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
uniform vec4 uScene;
uniform vec4 uSun;
uniform vec3 uLight;
uniform vec3 uSurface;
layout(location = 0) out vec4 fragColor;
#define BAND_WAVELENGTH 0.23
#define STRATA 9.0
void main() {
if (uMode.x > 0.5) {
float along = 6.2831853 * vScreen.x * uMode.y / BAND_WAVELENGTH;
float wobble = uBand.z * (0.65 * sin(along - uBand.w) + 0.35 * sin(along * 2.7 + uBand.w * 1.6));
float d = abs(vScreen.y - (uBand.x + wobble));
float aa = max(fwidth(vScreen.y), 1e-5);
float cover = 1.0 - smoothstep(uBand.y - aa, uBand.y + aa, d);
float heart = 1.0 - smoothstep(0.0, uBand.y, d);
fragColor = vec4(sceneOutput(uBandColor.rgb).rgb, cover * uBandColor.w * (0.6 + 0.4 * heart));
return;
}
vec3 dir = normalize(vDirection);
float climb = clamp(dir.y, -1.0, 1.0);
vec2 px = vScreen * uArt.zw;
float aa = max(fwidth(px.x), 1e-4);
float high = max(uArt.w, 1.0);
float clock = uScene.y;
float along = px.x / high;
float u = max(max(1.0 - climb, 0.0) / max(uColumn.x, 1e-3), vScreen.y * uColumn.w);
u = max(u * (0.8 + 0.2 * uScene.x) + 0.1 * uScene.x - 0.06, 0.0);
float wave =
0.017 * sin(along * 5.2 + clock * 0.19 + u * 7.0) +
0.01 * sin(along * 11.7 - clock * 0.13 + 2.0);
float f = clamp(u + wave, 0.0, 0.999) * STRATA;
float cell = floor(f);
float edge = smoothstep(1.0 - 1.5 * max(fwidth(f), 1e-5), 1.0, f - cell);
vec3 color = texture(uDeepRamp, vec2((cell + edge) / STRATA, 0.5)).rgb;
color = mix(color, uWarm.rgb, uWarm.w * (1.0 - u) * (1.0 - u) * (1.0 - u));
vec3 srgb = linearToSrgb(color);
for (int i = 0; i < MAX_SHAFTS; i++) {
if (float(i) >= uArt.x) break;
vec4 axis = uShaftAxis[i];
vec4 widths = uShaftWidth[i];
vec2 run = axis.zw - axis.xy;
float len = max(length(run), 1e-3);
vec2 down = run / len;
vec2 rel = px - axis.xy;
float s = dot(rel, down) / len;
float across = abs(down.x * rel.y - down.y * rel.x);
float halfWidth = mix(widths.x, widths.y, saturate(s));
float inside = 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, across);
float alpha = widths.z * saturate(1.0 - s) * step(0.0, s);
srgb = mix(srgb, vec3(1.0), inside * alpha * uScene.z);
}
color = srgbToLinear(srgb);
for (int i = 0; i < MAX_FISH; i++) {
if (float(i) >= uArt.y) break;
vec4 fish = uFish[i];
vec2 q = px - fish.xy;
q.x *= fish.z;
float size = fish.w > 0.0 ? fish.w : 1.0;
float a = uFishShape.x * size;
float b = uFishShape.y * size;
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
float top = uScene.w * high;
float lower =
top * 2.2 + high * (0.013 * sin(along * 6.6 + clock * 0.42) + 0.008 * sin(along * 15.0 - clock * 0.31 + 1.3));
float upper =
top + high * (0.009 * sin(along * 9.0 - clock * 0.5 + 0.7) + 0.006 * sin(along * 21.0 + clock * 0.37));
color = mix(color, uSurface, 0.2 * uScene.z * (1.0 - smoothstep(lower - aa, lower + aa, px.y)));
color = mix(color, uSurface, 0.5 * uScene.z * (1.0 - smoothstep(upper - aa, upper + aa, px.y)));
vec2 fromSun = (px - uSun.xy * uArt.zw) / high;
float far = length(fromSun);
float turn = atan(fromSun.x, fromSun.y);
float soft = aa / high;
float r = uSun.z;
float lit = uSun.w;
float calm = 1.0 - 0.7 * lit;
float rim3 = r * mix(2.5, 1.42, lit) * (1.0 + calm * (0.06 * sin(turn * 2.0 + clock * 0.41) + 0.04 * sin(turn * 5.0 - clock * 0.29 + 2.0) + 0.02 * sin(turn * 11.0 + clock * 0.33)));
float rim2 = r * mix(1.7, 1.2, lit) * (1.0 + calm * (0.05 * sin(turn * 3.0 - clock * 0.5 + 1.0) + 0.035 * sin(turn * 7.0 + clock * 0.37) + 0.02 * sin(turn * 13.0 - clock * 0.4)));
float rim1 = r * (1.0 + calm * (0.045 * sin(turn * 3.0 + clock * 0.6) + 0.035 * sin(turn * 7.0 - clock * 0.43) + 0.02 * sin(turn * 12.0 + clock * 0.51 + 1.0)));
float core = (1.0 - smoothstep(rim1 - soft, rim1 + soft, far)) * uScene.z;
float rim4 = rim3 * mix(1.45, 1.2, lit);
color = mix(color, uLight, 0.07 * uScene.z * (1.0 - smoothstep(rim4 - soft, rim4 + soft, far)));
color = mix(color, uLight, 0.1 * uScene.z * (1.0 - smoothstep(rim3 - soft, rim3 + soft, far)));
color = mix(color, uLight, 0.2 * uScene.z * (1.0 - smoothstep(rim2 - soft, rim2 + soft, far)));
color = mix(color, uLight, core);
fragColor = sceneOutputBloom(color, core * uGlow.x);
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
`,z=`precision highp float;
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
`,V=`precision highp float;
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
`,H=`precision highp float;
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
`,U=`precision highp float;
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
`,W=S[`CS-deep`];function G(e){let t=W.tints[e];if(t===void 0)throw Error(`CS-deep has no tint "${e}"`);return t}function K(e,t){let[n,r,i]=x(e);return[n,r,i,t]}function q(e,t,n){let r=(e,t)=>parseInt(e.slice(1+2*t,3+2*t),16),i=[0,1,2].map(i=>Math.round(r(e,i)+(r(t,i)-r(e,i))*n).toString(16).padStart(2,`0`));return x(`#${i.join(``)}`)}var J=class{constructor(t){v(this,`scene`,void 0),v(this,`column`,void 0),v(this,`band`,void 0),v(this,`bandScene`,new a),v(this,`mistScene`,new a),v(this,`mist`,void 0),v(this,`mistUniforms`,void 0),v(this,`silhouetteMesh`,null),v(this,`inverseViewProjection`,{value:new e}),v(this,`columnUniforms`,void 0),v(this,`bandUniforms`,void 0),v(this,`silhouetteUniforms`,void 0),v(this,`plain`,void 0),v(this,`waterPlane`,{value:new r(0,1,0,-1e6)}),v(this,`ramps`,[]),v(this,`particles`,[]),v(this,`fish`,[]),v(this,`shoal`,[]),v(this,`plunge`,[]),v(this,`shaftSeeds`,[]),v(this,`setUniforms`,{uScene:{value:new r(0,0,1,.05)},uSun:{value:new r(.5,.12,.06,0)},uLight:{value:new n(...x(G(`sunLight`)))},uSurface:{value:new n(...x(G(`surfaceBand`)))}}),v(this,`boatTones`,{dark:new n(...x(G(`boatSilhouette`))),lit:new n(...x(G(`boatSilhouetteLit`)))}),v(this,`now`,{t:0,under:0,light:0}),v(this,`spec`,null),v(this,`share`,1),v(this,`seed`,void 0),v(this,`meniscus`,null),v(this,`under`,0),v(this,`above`,!1),v(this,`scissor`,new r),v(this,`basis`,{right:new n,up:new n,back:new n}),v(this,`wings`,void 0),v(this,`shaftsFor`,``),v(this,`artUniforms`,void 0),v(this,`rimMesh`,null),v(this,`rimShown`,!1),v(this,`rimUniforms`,void 0),v(this,`viewport`,void 0),v(this,`bubbles`,[]),v(this,`apexLocal`,null),v(this,`apex`,new n),this.scene=t.scene,this.seed=t.seed,this.viewport=t.sprites.viewport,this.artUniforms={uArt:{value:new r},uShaftAxis:{value:Array.from({length:D.maxShafts},()=>new r)},uShaftWidth:{value:Array.from({length:D.maxShafts},()=>new r)},uFish:{value:Array.from({length:Q},()=>new r)},uFishShape:{value:new r},uFishColor:{value:new n},uFishBelly:{value:new n}},this.rimUniforms={uRimShift:{value:new r},uRim:{value:new r(...K(G(`boatRim`),1))}};let o=m(W.water.stops,`ensulo-deep-ramp`),s=m(W.sky,`ensulo-deep-window`);this.ramps.push(o,s);let c=(e,t)=>{let n=new i({name:`ensulo-underwater`,glslVersion:h,vertexShader:z,fragmentShader:L,uniforms:e,depthTest:!1,depthWrite:!1});return t&&(n.transparent=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=201),n},g={uInverseViewProjection:this.inverseViewProjection,uDeepRamp:{value:o},uWindowRamp:{value:s},uColumn:{value:new r(f.climbSpan,f.windowDeg*Math.PI/180,f.windowStrength,f.frameDepth)},uWarm:{value:new r(...K(G(`surfaceWarm`),0))},uGlow:{value:new r},uBand:{value:new r},uBandColor:{value:new r(...K(G(`surfaceBand`),f.bandOpacity))},...this.artUniforms,...this.setUniforms};this.columnUniforms={...g,uMode:{value:new r(0,1,0,0)}},this.bandUniforms={...g,uMode:{value:new r(1,1,0,0)}},this.column=u(c(this.columnUniforms,!1)),this.column.name=`ensulo-underwater`,this.column.renderOrder=-100,this.column.visible=!1,this.band=u(c(this.bandUniforms,!0)),this.band.name=`ensulo-meniscus`,this.bandScene.add(this.band);let y=S[`CS-itanda`].water,w=(y.mapping===`distance`?y.stops[y.stops.length-1]:y.stops[0]).color,T=e=>new n(...x(b(w,C.shoebillPlume,e))),{lift:E,fall:O,rise:k}=f.mist;this.mistUniforms={uInverseViewProjection:this.inverseViewProjection,uMist:{value:new r(0,O,k,0)},uMistHorizon:{value:T(E[0])},uMistTop:{value:T(E[1])}};let A=new i({name:`ensulo-ledge-mist`,glslVersion:h,vertexShader:z,fragmentShader:R,uniforms:this.mistUniforms,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});this.mist=u(A),this.mist.name=`ensulo-ledge-mist`,this.mistScene.add(this.mist),this.scene.add(this.column),this.silhouetteUniforms={uSilhouette:{value:new n(...x(G(`boatSilhouette`)))},uSilhouetteLit:{value:new n(...x(G(`boatSilhouetteLit`)))},uSilhouetteTurn:{value:new r(D.turn[0],D.turn[1],0,0)},uCrease:{value:new n(...D.rimOn?q(G(`boatSilhouette`),G(`boatRim`),D.creaseMix):[-1,D.creaseShade,0])},uCreaseShape:{value:new r(.5,.6,_,0)}},this.artUniforms.uFishColor.value.set(...x(G(`fish`))),this.artUniforms.uFishBelly.value.set(...x(G(`fishBelly`)));let j=d(t.sprites,this.waterPlane);this.plain=new l(512,p(j,0)),this.plain.mesh.name=`ensulo-underwater-particles`,this.plain.mesh.renderOrder=10,this.scene.add(this.plain.mesh)}setSection(e){let t=e.effects?.underwater??null;if(this.spec=t,this.wings=e.wings,this.shaftsFor=``,this.bubbles=M(this.seed),t===null)return;let n=y(this.seed,`deep`,`underwater`),[r,i]=f.particleDepth;this.particles=Array.from({length:t.particles.count},()=>({x:n.range(-1.05,1.05),y:n.range(-1.05,1.05),depth:n.range(r,i),radiusPx:n.range(t.particles.radiusPx[0],t.particles.radiusPx[1]),opacity:n.range(t.particles.opacity[0],t.particles.opacity[1]),phase:n.angle()})),this.fish=Array.from({length:t.fish.count},()=>({x:n.range(.05,.95),y:(e=>e>.58&&e<.87?.87+(e-.58)*.28:e)(n.range(t.fish.depth[0],t.fish.depth[1])),direction:n.next()<.5?-1:1,phase:n.angle()}));let a=y(this.seed,`deep`,`shoal`),o=D.shoal;this.shoal=Array.from({length:o.count},(e,t)=>{let n=Math.ceil((Math.sqrt(8*t+1)-1)/2),r=t-n*(n-1)/2-1,i=Math.ceil((Math.sqrt(8*(o.count-1)+1)-1)/2);return{behind:t===0?0:n/i*o.spread[0]+a.range(-.012,.012),y:t===0?0:((r+.5)/n-.5)*2*o.spread[1]*(n/i)+a.range(-.008,.008),phase:a.angle()}});let s=O.plunge,c=y(this.seed,`deep`,`plunge`),l=2*s.across/s.bright;this.plunge=Array.from({length:s.count},(e,t)=>{let n=t<s.bright,r=n?s.brightRadius:s.radius,i=n?s.opacity:s.ghostOpacity;return{born:c.range(s.bornS[0],s.bornS[1]),across:n?-s.across+l*(t+.5)+c.range(-.1,.1)*l:c.range(-s.across,s.across),toward:c.range(-.3,.3),start:c.range(s.start[0],s.start[1]),speed:c.range(s.speed[0],s.speed[1]),life:c.range(s.life[0],s.life[1]),radius:c.range(r[0],r[1]),opacity:c.range(i[0],i[1]),sway:n?.02:.07,phase:c.angle()}});let u=y(this.seed,`deep`,`shaft-sway`);this.shaftSeeds=Array.from({length:O.shafts},()=>({phase:u.angle(),reach:u.range(O.reach[0],O.reach[1]),top:u.range(O.widthTop[0],O.widthTop[1]),foot:u.range(O.widthFoot[0],O.widthFoot[1])}))}setParticleShare(e){this.share=Math.min(1,Math.max(0,e))}get fullyUnder(){return this.meniscus===null&&this.under>=.5}get boatAbove(){return this.above}update(e,t,n,r=0){let i=e.channels.deep??null;this.meniscus=i?.meniscus??null,this.under=i===null?0:i.under,this.meniscus!==null&&e.beatTime<f.surfaceSwitchS&&t.position.y<r&&(this.meniscus=null,this.under=1);let a=i!==null&&(this.meniscus!==null||this.under>=.5);if(this.column.visible=a,this.plain.mesh.visible=a,this.above=a&&this.meniscus!==null&&e.beatTime<f.surfaceSwitchS&&n!==null&&n.mesh.visible&&this.meniscus>Z(n.geometry,n.worldMatrix,t),!a){this.silhouetteMesh!==null&&(this.silhouetteMesh.visible=!1),this.rimMesh!==null&&(this.rimMesh.visible=!1);return}this.updateArt(e),this.updateSet(e),this.inverseViewProjection.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);let o=Math.min(1,Math.max(0,e.channels.swell??0));this.columnUniforms.uWarm.value.w=f.warmth*o,this.columnUniforms.uGlow.value.x=(O.sunBloom+f.windowBloom*o)*(1-Y(.15,.6,this.now.light));let s=e.viewport.aspect;this.columnUniforms.uMode.value.y=s,this.bandUniforms.uMode.value.y=s;let c=t=>t*e.viewport.width/1600/e.viewport.height;this.bandUniforms.uBand.value.set(this.meniscus??-1,c(f.bandHalfPx),c(f.bandWobblePx),e.ambientTime*f.bandSpeed),this.placeSilhouette(n),this.writeEffects(e,t,n)}pass(e){if(!this.column.visible)return null;let t=this.meniscus;return{label:`underwater`,scene:this.scene,before:e=>{let n=e.getRenderTarget(),r=n?.width??1,i=n?.height??1,a=t===null?i:Math.max(0,Math.ceil(i*(1-t)));this.scissor.set(0,0,r,a),e.state.scissor(this.scissor),e.state.setScissorTest(!0),e.clear(!1,!0,!1)},after:n=>{n.state.setScissorTest(!1),t!==null&&e.channels.deep!==null&&n.render(this.bandScene,$)}}}mistPass(e,t){return e>0?(this.inverseViewProjection.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),this.mistUniforms.uMist.value.x=Math.min(1,e),{label:`mist`,scene:this.mistScene}):null}jobs(){let e=[{name:`underwater`,object:this.column,material:this.column.material},{name:`ledge mist`,object:this.mist,material:this.mist.material}];return this.silhouetteMesh!==null&&e.push({name:`silhouette`,object:this.silhouetteMesh,material:this.silhouetteMesh.material}),this.rimMesh!==null&&e.push({name:`silhouette rim`,object:this.rimMesh,material:this.rimMesh.material}),e}prepareSilhouette(e){if(this.silhouetteMesh!==null)return;let t=new i({name:`ensulo-silhouette`,glslVersion:h,vertexShader:V,fragmentShader:B,uniforms:this.silhouetteUniforms,side:2}),n=new o(e,t);n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.name=`ensulo-boat-silhouette`,this.silhouetteMesh=n,this.scene.add(n),this.prepareRim(e)}dispose(){this.column.material.dispose(),this.band.material.dispose(),this.mist.material.dispose(),this.silhouetteMesh?.material.dispose();for(let e of this.ramps)e.dispose();this.plain.dispose(),this.plain.mesh.material.dispose(),this.column.removeFromParent(),this.plain.mesh.removeFromParent(),this.silhouetteMesh?.removeFromParent();let e=this.rimMesh;e!==null&&(e.removeFromParent(),e.material.dispose(),e.geometry.deleteAttribute(`position`),e.geometry.setIndex(null),e.geometry.dispose(),this.rimMesh=null)}prepareRim(e){let r=new t;r.setAttribute(`position`,e.getAttribute(`position`));let a=e.getIndex();a!==null&&r.setIndex(a),r.setAttribute(`aOffset`,new s(j(),2)),r.instanceCount=D.rimStamps;let c=new i({name:`ensulo-silhouette-rim`,glslVersion:h,vertexShader:U,fragmentShader:H,uniforms:this.rimUniforms,side:2,depthTest:!1,depthWrite:!1}),l=new o(r,c);l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.visible=!1,l.name=`ensulo-boat-rim`,l.renderOrder=-50,this.rimMesh=l,this.scene.add(l),e.computeBoundingBox();let u=e.boundingBox;u!==null&&(this.apexLocal=new n((u.min.x+u.max.x)/2,u.max.y,(u.min.z+u.max.z)/2))}updateArt(e){let{width:t,height:n}=e.viewport,r=`${String(t)}x${String(n)}`;if(r!==this.shaftsFor){this.shaftsFor=r;let e=this.artUniforms.uArt.value;e.z=t,e.w=n;let i=this.artUniforms.uFishShape.value,a=Math.max(1,D.fishMinHalfLengthPx/(D.fishHalfLength*t));i.set(D.fishHalfLength*t*a,D.fishHalfHeight*t*a,D.fishTail,D.fishOpacity)}let i=this.viewport.value,a=i.x/Math.max(t,1),o=e.beat===`deep`?A(e.beatTime):0;this.rimShown=D.rimOn&&o>0,this.rimUniforms.uRimShift.value.set(k(t,n)*a*o,i.x,i.y,0);let s=this.silhouetteUniforms.uCreaseShape.value;s.x=Math.max(.5*D.creasePx*(i.x/1600),.5)}updateSet(e){let{width:t,height:n,aspectClass:r}=e.viewport,i=e.beat===`deep`?e.beatTime:0,a=T(i),o=Math.min(1,a/E.hangM),s=e.beat===`deep`?w(i):0;this.now={t:i,under:a,light:s};let c=e.ambientTime%3600,l=O,u=e=>e[0]+(e[1]-e[0])*o,d=Y(l.shownS[0],l.shownS[1],i),f=u(l.surfaceY);this.setUniforms.uScene.value.set(o,c,d,f);let p=.5+l.sunSway*Math.sin(l.sunSwayRate*c),m=u(l.sunY),h=t/Math.max(n,1),g=l.sunFull*(Math.hypot(.5*h+l.sunSway*h,1-m)/.9+.05),_=u(l.sunR)*Math.min(1,Math.max(.62,h/1.2));this.setUniforms.uSun.value.set(p,m,_+(g-_)*s**2.3,s);let v=t/l.reference[r],y=l.fanDeg[r]*Math.PI/180,b=l.swayDeg*Math.PI/180,x=this.artUniforms.uShaftAxis.value,S=this.artUniforms.uShaftWidth.value,C=this.shaftSeeds.length;this.shaftSeeds.forEach((e,r)=>{let i=C>1?2*r/(C-1)-1:0,a=e.phase,s=i*y+b*Math.sin(.21*c+a)+.5*b*Math.sin(.37*c+2.3*a),u=p*t+i*l.topSpread*_*n,d=f*n,m=e.reach*n*(1+.1*Math.sin(.26*c+1.7*a))*(1-l.deepShort*o),h=1+l.breathe*Math.sin(.33*c+3.1*a),g=D.shaftAlpha*(1-l.dim*(.5+.5*Math.sin(.27*c+4.7*a)))*(1-l.deepDim*o);x[r].set(u,d,u+Math.sin(s)*m,d+Math.cos(s)*m),S[r].set(e.top*v*h/2,e.foot*v*h/2,g,0)}),this.artUniforms.uArt.value.x=Math.min(C,D.maxShafts);let k=Y(.8,1,s),A=this.silhouetteUniforms.uCrease.value;A.x<0&&(A.y=D.creaseShade+(1-D.creaseShade)*k);let j=this.setUniforms.uLight.value;this.silhouetteUniforms.uSilhouette.value.lerpVectors(this.boatTones.dark,j,k),this.silhouetteUniforms.uSilhouetteLit.value.lerpVectors(this.boatTones.lit,j,k)}placeSilhouette(e){let t=this.silhouetteMesh;if(t===null)return;let n=this.rimMesh;e===null||!e.mesh.visible||this.above?(t.visible=!1,n!==null&&(n.visible=!1)):(t.matrix.copy(e.worldMatrix),t.matrixWorld.copy(e.worldMatrix),t.visible=!0,n!==null&&(n.matrix.copy(e.worldMatrix),n.matrixWorld.copy(e.worldMatrix),n.visible=this.rimShown))}writeEffects(e,t,n){let r=this.plain;r.begin();let i=this.spec;if(i===null){r.end();return}let{right:a,up:o,back:s}=this.basis;t.matrixWorld.extractBasis(a,o,s);let l=t.position,u=Math.tan(e.camera.fovYDeg*Math.PI/360),d=e.viewport.aspect,f=(e,t,n)=>[l.x+n*(-s.x+e*u*d*a.x+t*u*o.x),l.y+n*(-s.y+e*u*d*a.y+t*u*o.y),l.z+n*(-s.z+e*u*d*a.z+t*u*o.z)],p=e.ambientTime,m=K(G(`particle`),1),h=Math.round(this.particles.length*Math.max(this.share,.5)),g=O.parallax*this.now.under,_=1-this.now.light;for(let e=0;e<h;e++){let t=this.particles[e],n=t.x+.012*Math.sin(.31*p+t.phase),i=((t.y+.01*Math.sin(.23*p+2.1*t.phase)+g/(t.depth*u)+1.1)%2.2+2.2)%2.2-1.1;r.push(f(n,i,t.depth),[t.radiusPx,c.point,.5,0],[m[0],m[1],m[2],t.opacity*_],[0,0,0,0])}let v=e.beatTime,y=this.artUniforms.uFish.value,b=0;for(let t of this.fish){if(b>=Q)break;let n=((t.x+t.direction*i.fish.drift*v)%1+1)%1,r=t.y+.004*Math.sin(.7*p+t.phase)+O.fishRise*(1-Math.min(1,this.now.under/E.hangM)),{width:a,height:o}=e.viewport;y[b++].set(n*a,r*o,t.direction,0)}let x=D.shoal,S=x.speed<0?-1:1;for(let t of this.shoal){if(b>=Q)break;let{width:n,height:r}=e.viewport,i=x.from+x.speed*v-S*t.behind,a=x.y+t.y+.005*Math.sin(.9*p+t.phase)+O.fishRise*(1-Math.min(1,this.now.under/E.hangM));y[b++].set(i*n,a*r,S,x.size)}this.artUniforms.uArt.value.y=b,this.laneBubbles(e,t,n),this.plungeBubbles(e,t,n),r.end()}plungeBubbles(e,t,n){if(n===null||!n.mesh.visible||e.beat!==`deep`)return;let{t:r,under:i}=this.now,{right:a,back:o}=this.basis,s=t.position,l=n.worldMatrix.elements,u=Math.max(-((l[12]-s.x)*o.x+(l[13]-s.y)*o.y+(l[14]-s.z)*o.z),.001),d=Math.tan(e.camera.fovYDeg*Math.PI/360),f=2*u*d/e.viewport.height,p=e.viewport.width<D.narrowWidth?D.bubbleMinRadiusPxNarrow:D.bubbleMinRadiusPx,m=K(G(`bubble`),1);for(let e of this.plunge){let t=r-e.born;if(t<0||t>=e.life)continue;let n=i-T(e.born)+e.start+e.speed*t,s=e.across+e.sway*Math.sin(2.6*t+e.phase),u=e.opacity*Y(0,.12,t)*(1-Y(.65*e.life,e.life,t));u<=0||this.plain.push([l[12]+a.x*s+o.x*e.toward,l[13]+n,l[14]+a.z*s+o.z*e.toward],[Math.max(e.radius,p*f),c.disc,1,0],[m[0],m[1],m[2],u],[0,0,0,0])}}laneBubbles(e,t,n){let r=this.apexLocal;if(n===null||!n.mesh.visible||r===null||e.beat!==`deep`)return;let{right:i,up:a,back:o}=this.basis,s=t.position,l=this.apex.copy(r).applyMatrix4(n.worldMatrix);l.addScaledVector(o,D.bubbleToward);let u=Math.max(-((l.x-s.x)*o.x+(l.y-s.y)*o.y+(l.z-s.z)*o.z),.001),d=Math.tan(e.camera.fovYDeg*Math.PI/360),{height:f}=e.viewport,p=2*u*d/f,m=I(p),h=D.bubbleLanes,g=K(G(`bubble`),1);for(let t of this.bubbles){let n=P(t,e.beatTime);if(n.alpha<=0)continue;let r=t.across*(h-1)*m,o=[l.x+i.x*r+a.x*n.height,l.y+i.y*r+a.y*n.height,l.z+i.z*r+a.z*n.height],f=.5-.5*((o[0]-s.x)*a.x+(o[1]-s.y)*a.y+(o[2]-s.z)*a.z)/(u*d),_=n.alpha*F(f);if(_<=0)continue;let v=e.viewport.width<D.narrowWidth?D.bubbleMinRadiusPxNarrow:D.bubbleMinRadiusPx,y=Math.max(t.radius,v*p);this.plain.push(o,[y,c.disc,1,0],[g[0],g[1],g[2],_],[0,0,0,0])}}};function Y(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var X=new n;function Z(e,t,n){e.boundingBox===null&&e.computeBoundingBox();let r=e.boundingBox;if(r===null)return 1;let i=1;for(let e=0;e<8;e++)X.set(e&1?r.max.x:r.min.x,e&2?r.max.y:r.min.y,e&4?r.max.z:r.min.z).applyMatrix4(t).project(n),i=Math.min(i,(1-X.y)/2);return i}var Q=12,$=new g;export{J as UnderwaterPass};