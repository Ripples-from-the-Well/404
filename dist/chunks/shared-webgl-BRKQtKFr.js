import{B as e,C as t,E as n,I as r,L as i,N as a,P as o,R as s,Y as c,_ as l,b as u,et as d,g as f,tt as p,v as m,x as h,y as g,z as _}from"../ensulo.js";import{B as v,n as y,r as b,s as x,x as S,z as C}from"./shared-banks-drift-CmRSgXvS.js";import{L as w,R as T,f as E,r as D,t as O}from"./shared-generators-DXre8zaw.js";import{c as k,d as A,i as j,n as ee,t as M,u as te}from"./shared-color-6wguWU-s.js";import{a as ne,r as N}from"./shared-grades-UeLYcrpN.js";import{C as re,S as ie,a as ae,d as oe,f as se,i as ce,l as P,m as le,n as ue,o as de,p as fe,s as pe,u as me,v as he,w as F,y as ge}from"./shared-constants-BzPf6AdJ.js";import{A as _e,C as ve,D as ye,M as be,N as xe,S as I,T as Se,i as Ce,j as we,k as L,w as Te,x as R}from"./shared-landing-LgmWbipc.js";import{i as z,r as Ee}from"./shared-keyframes-DnhNTi6u.js";import{n as De,r as Oe}from"./webgl-BlwAcxTL.js";var ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re=1e3,ze=1001,Be=1002,Ve=1003,He=1004,Ue=1005,B=1006,We=1007,Ge=1008,Ke=1009,qe=1010,Je=1011,Ye=1012,Xe=1013,Ze=1014,Qe=1015,$e=1016,et=1017,tt=1018,nt=1020,rt=35902,it=35899,at=1021,ot=1022,st=1023,ct=1026,lt=1027,ut=1028,dt=1029,ft=1030,pt=1031,mt=1033,ht=33776,gt=33777,_t=33778,vt=33779,yt=35840,bt=35841,xt=35842,St=35843,Ct=36196,wt=37492,Tt=37496,Et=37488,Dt=37489,Ot=37490,kt=37491,At=37808,jt=37809,Mt=37810,Nt=37811,Pt=37812,Ft=37813,It=37814,Lt=37815,Rt=37816,zt=37817,Bt=37818,Vt=37819,Ht=37820,Ut=37821,Wt=36492,Gt=36494,Kt=36495,qt=36283,Jt=36284,Yt=36285,Xt=36286,Zt=2300,Qt=2301,$t=2302,en=2303,tn=2400,nn=2401,rn=2402,an=3200,on=`srgb`,sn=`srgb-linear`,cn=`linear`,ln=`srgb`,un=7680,dn=35044,fn=35048,pn=`300 es`,mn=2e3;function hn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function gn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _n(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function vn(){let e=_n(`canvas`);return e.style.display=`block`,e}var yn={};function bn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=xn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=xn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Sn(...e){let t=e.join(` `);t in yn||(yn[t]=!0,V(...e))}function Cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var wn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},En=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Dn=Math.PI/180,On=180/Math.PI;function kn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(En[e&255]+En[e>>8&255]+En[e>>16&255]+En[e>>24&255]+`-`+En[t&255]+En[t>>8&255]+`-`+En[t>>16&15|64]+En[t>>24&255]+`-`+En[n&63|128]+En[n>>8&255]+`-`+En[n>>16&255]+En[n>>24&255]+En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function An(e,t){return(e%t+t)%t}function jn(e,t,n){return(1-n)*e+n*t}function Mn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Nn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}Fe=Symbol.iterator;var W=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Fe](){yield this.x,yield this.y}};ke=W,ke.prototype.isVector2=!0;var Pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};Ie=Symbol.iterator;var G=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(In.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(In.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fn.copy(this).projectOnVector(e),this.sub(Fn)}reflect(e){return this.sub(Fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Ie](){yield this.x,yield this.y,yield this.z}};Ae=G,Ae.prototype.isVector3=!0;var Fn=new G,In=new Pn,K=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ln.makeScale(e,t)),this}rotate(e){return Sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ln.makeRotation(-e)),this}translate(e,t){return Sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};je=K,je.prototype.isMatrix3=!0;var Ln=new K,Rn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bn(){let e={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vn(e.r),e.g=Vn(e.g),e.b=Vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Hn(e.r),e.g=Hn(e.g),e.b=Hn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?cn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Sn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Sn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[sn]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:Rn,fromXYZ:zn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:r,transfer:ln,toXYZ:Rn,fromXYZ:zn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),e}var q=Bn();function Vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Hn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Un,Wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Un===void 0&&(Un=_n(`canvas`)),Un.width=e.width,Un.height=e.height;let t=Un.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Un}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_n(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vn(t[e]/255)*255):t[e]=Vn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gn=0,Kn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gn++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qn(r[t].image)):e.push(qn(r[t]))}else e=qn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Jn=0,Yn=new G,Xn=class e extends Tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ze,i=ze,a=B,o=Ge,s=st,c=Ke,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jn++}),this.uuid=kn(),this.name=``,this.source=new Kn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yn).x}get height(){return this.source.getSize(Yn).y}get depth(){return this.source.getSize(Yn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Re:e.x-=Math.floor(e.x);break;case ze:e.x=e.x<0?0:1;break;case Be:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Re:e.y-=Math.floor(e.y);break;case ze:e.y=e.y<0?0:1;break;case Be:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null,Xn.DEFAULT_MAPPING=300,Xn.DEFAULT_ANISOTROPY=1,Le=Symbol.iterator;var J=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Le](){yield this.x,yield this.y,yield this.z,yield this.w}};Me=J,Me.prototype.isVector4=!0;var Zn=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:B,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new J(0,0,e,t),this.scissorTest=!1,this.viewport=new J(0,0,e,t),this.textures=[];let r=new Xn({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:B,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Kn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qn=class extends Zn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$n=class extends Xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},er=class extends Xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tr=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),i=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ir,e,ar)}lookAt(e,t,n){let r=this.elements;return cr.subVectors(e,t),cr.lengthSq()===0&&(cr.z=1),cr.normalize(),or.crossVectors(n,cr),or.lengthSq()===0&&(Math.abs(n.z)===1?cr.x+=1e-4:cr.z+=1e-4,cr.normalize(),or.crossVectors(n,cr)),or.normalize(),sr.crossVectors(cr,or),r[0]=or.x,r[4]=sr.x,r[8]=cr.x,r[1]=or.y,r[5]=sr.y,r[9]=cr.y,r[2]=or.z,r[6]=sr.z,r[10]=cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),s=nr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rr.copy(this);let c=1/a,l=1/o,u=1/s;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,t.setFromRotationMatrix(rr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ne=tr,Ne.prototype.isMatrix4=!0;var nr=new G,rr=new tr,ir=new G(0,0,0),ar=new G(1,1,1),or=new G,sr=new G,cr=new G,lr=new tr,ur=new Pn,dr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ur.setFromEuler(this),this.setFromQuaternion(ur,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER=`XYZ`;var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pr=0,mr=new G,hr=new Pn,gr=new tr,_r=new G,vr=new G,yr=new G,br=new Pn,xr=new G(1,0,0),Sr=new G(0,1,0),Cr=new G(0,0,1),wr={type:`added`},Tr={type:`removed`},Er={type:`childadded`,child:null},Dr={type:`childremoved`,child:null},Or=class e extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=kn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new dr,r=new Pn,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tr},normalMatrix:{value:new K}}),this.matrix=new tr,this.matrixWorld=new tr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(Sr,e)}rotateZ(e){return this.rotateOnAxis(Cr,e)}translateOnAxis(e,t){return mr.copy(e).applyQuaternion(this.quaternion),this.position.add(mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(Sr,e)}translateZ(e){return this.translateOnAxis(Cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(vr,_r,this.up):gr.lookAt(_r,vr,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(gr),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tr),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,yr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,br,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Or.DEFAULT_UP=new G(0,1,0),Or.DEFAULT_MATRIX_AUTO_UPDATE=!0,Or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kr=class extends Or{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ar={type:`move`},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ar)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Fr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ir=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=An(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Fr(i,r,e+1/3),this.g=Fr(i,r,e),this.b=Fr(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Mr[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return q.workingToColorSpace(Lr.copy(this),e),Math.round(U(Lr.r*255,0,255))*65536+Math.round(U(Lr.g*255,0,255))*256+Math.round(U(Lr.b*255,0,255))}getHexString(e=on){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(Lr.copy(this),t);let n=Lr.r,r=Lr.g,i=Lr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(Lr.copy(this),t),e.r=Lr.r,e.g=Lr.g,e.b=Lr.b,e}getStyle(e=on){q.workingToColorSpace(Lr.copy(this),e);let t=Lr.r,n=Lr.g,r=Lr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Pr);let n=jn(Nr.h,Pr.h,t),r=jn(Nr.s,Pr.s,t),i=jn(Nr.l,Pr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lr=new Ir;Ir.NAMES=Mr;var Rr=class extends Or{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=new G,Br=new G,Vr=new G,Hr=new G,Ur=new G,Wr=new G,Gr=new G,Kr=new G,qr=new G,Jr=new G,Yr=new J,Xr=new J,Zr=new J,Qr=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zr.subVectors(e,t),r.cross(zr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){zr.subVectors(r,t),Br.subVectors(n,t),Vr.subVectors(e,t);let a=zr.dot(zr),o=zr.dot(Br),s=zr.dot(Vr),c=Br.dot(Br),l=Br.dot(Vr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hr)!==null&&Hr.x>=0&&Hr.y>=0&&Hr.x+Hr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Hr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Hr.x),s.addScaledVector(a,Hr.y),s.addScaledVector(o,Hr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Yr.setScalar(0),Xr.setScalar(0),Zr.setScalar(0),Yr.fromBufferAttribute(e,t),Xr.fromBufferAttribute(e,n),Zr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yr,i.x),a.addScaledVector(Xr,i.y),a.addScaledVector(Zr,i.z),a}static isFrontFacing(e,t,n,r){return zr.subVectors(n,t),Br.subVectors(e,t),zr.cross(Br).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zr.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),zr.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ur.subVectors(r,n),Wr.subVectors(i,n),Kr.subVectors(e,n);let s=Ur.dot(Kr),c=Wr.dot(Kr);if(s<=0&&c<=0)return t.copy(n);qr.subVectors(e,r);let l=Ur.dot(qr),u=Wr.dot(qr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Ur,a);Jr.subVectors(e,i);let f=Ur.dot(Jr),p=Wr.dot(Jr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Wr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Gr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Gr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ur,a).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$r=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ti):ti.fromBufferAttribute(r,t),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ni.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ni.copy(e.boundingBox)),ni.applyMatrix4(e.matrixWorld),this.union(ni)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(li),ui.subVectors(this.max,li),ri.subVectors(e.a,li),ii.subVectors(e.b,li),ai.subVectors(e.c,li),oi.subVectors(ii,ri),si.subVectors(ai,ii),ci.subVectors(ri,ai);let t=[0,-oi.z,oi.y,0,-si.z,si.y,0,-ci.z,ci.y,oi.z,0,-oi.x,si.z,0,-si.x,ci.z,0,-ci.x,-oi.y,oi.x,0,-si.y,si.x,0,-ci.y,ci.x,0];return!pi(t,ri,ii,ai,ui)||(t=[1,0,0,0,1,0,0,0,1],!pi(t,ri,ii,ai,ui))?!1:(di.crossVectors(oi,si),t=[di.x,di.y,di.z],pi(t,ri,ii,ai,ui))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,ni=new $r,ri=new G,ii=new G,ai=new G,oi=new G,si=new G,ci=new G,li=new G,ui=new G,di=new G,fi=new G;function pi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fi.fromArray(e,a);let o=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),s=t.dot(fi),c=n.dot(fi),l=r.dot(fi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mi=new G,hi=new W,gi=0,Y=class extends Tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dn,this.updateRanges=[],this.gpuType=Qe,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix3(e),this.setXY(t,hi.x,hi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix3(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix4(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyNormalMatrix(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.transformDirection(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),n=Nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),n=Nn(n,this.array),r=Nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),n=Nn(n,this.array),r=Nn(r,this.array),i=Nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},_i=class extends Y{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vi=class extends Y{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yi=class extends Y{constructor(e,t,n){super(new Float32Array(e),t,n)}},bi=new $r,xi=new G,Si=new G,Ci=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xi.subVectors(e,this.center);let t=xi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Si.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xi.copy(e.center).add(Si)),this.expandByPoint(xi.copy(e.center).sub(Si))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=0,Ti=new tr,Ei=new Or,Di=new G,Oi=new $r,ki=new $r,Ai=new G,ji=class e extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wi++}),this.uuid=kn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(hn(e)?vi:_i)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Ei.lookAt(e),Ei.updateMatrix(),this.applyMatrix4(Ei.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Oi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ai.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(Ai),Ai.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Ai)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ki.setFromBufferAttribute(n),this.morphTargetsRelative?(Ai.addVectors(Oi.min,ki.min),Oi.expandByPoint(Ai),Ai.addVectors(Oi.max,ki.max),Oi.expandByPoint(Ai)):(Oi.expandByPoint(ki.min),Oi.expandByPoint(ki.max))}Oi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ai.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ai));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ai.fromBufferAttribute(a,t),o&&(Di.fromBufferAttribute(e,t),Ai.add(Di)),r=Math.max(r,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Y(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let c=new G,l=new G,u=new G,d=new W,f=new W,p=new W,m=new G,h=new G;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new G,y=new G,b=new G,x=new G;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Y(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Y(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mi=new G,Ni=new G,Pi=new K,Fi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Mi.subVectors(n,t).cross(Ni.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Mi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pi.getNormalMatrix(e),r=this.coplanarPoint(Mi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ii=0,Li=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ii++}),this.uuid=kn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ir(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=un,this.stencilZFail=un,this.stencilZPass=un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ir().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Fi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ri=new G,zi=new G,Bi=new G,Vi=new G,Hi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zi.copy(e).add(t).multiplyScalar(.5),Bi.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(zi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Bi),o=Vi.dot(this.direction),s=-Vi.dot(Bi),c=Vi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zi).addScaledVector(Bi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,P=se*oe-ce*ae,le=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let de=P+le+ue;if(de===0)return null;let fe=N*(P*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Ir(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wi=new tr,Gi=new Hi,Ki=new Ci,qi=new G,Ji=new G,Yi=new G,Xi=new G,Zi=new G,Qi=new G,$i=new G,ea=new G,ta=class extends Or{constructor(e=new ji,t=new Ui){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Qi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Zi.fromBufferAttribute(s,e),a?Qi.addScaledVector(Zi,r):Qi.addScaledVector(Zi.sub(t),r))}t.add(Qi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ki.copy(n.boundingSphere),Ki.applyMatrix4(i),Gi.copy(e.ray).recast(e.near),Ki.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Ki,qi)===null||Gi.origin.distanceToSquared(qi)>(e.far-e.near)**2)||(Wi.copy(i).invert(),Gi.copy(e.ray).applyMatrix4(Wi),(n.boundingBox===null||Gi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ra(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ra(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ra(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ra(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function na(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ea.copy(s),ea.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ea);return l<n.near||l>n.far?null:{distance:l,point:ea.clone(),object:e}}function ra(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ji),e.getVertexPosition(c,Yi),e.getVertexPosition(l,Xi);let u=na(e,t,n,r,Ji,Yi,Xi,$i);if(u){let e=new G;Qr.getBarycoord($i,Ji,Yi,Xi,e),i&&(u.uv=Qr.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=Qr.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=Qr.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};Qr.getNormal(Ji,Yi,Xi,t.normal),u.face=t,u.barycoord=e}return u}var ia=class extends Xn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ve,l=Ve,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},aa=class extends Y{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new Ci,sa=new W(.5,.5),ca=new G,la=class{constructor(e=new Fi,t=new Fi,n=new Fi,r=new Fi,i=new Fi,a=new Fi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(e){return oa.center.set(0,0,0),oa.radius=.7071067811865476+sa.distanceTo(e.center),oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ca.x=r.normal.x>0?e.max.x:e.min.x,ca.y=r.normal.y>0?e.max.y:e.min.y,ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ua=class extends Xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends Xn{constructor(e,t,n=Ze,r,i,a,o=Ve,s=Ve,c,l=ct,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends fa{constructor(e,t=Ze,n=301,r,i,a=Ve,o=Ve,s,c=ct){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ha=class e extends ji{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yi(c,3)),this.setAttribute(`normal`,new yi(l,3)),this.setAttribute(`uv`,new yi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ga(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_a(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=wa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ya(a,o,n,s,c,l,0),o}function _a(e,t,n,r,i){let a;if(i===Ja(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ga(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ga(i/r|0,e[i],e[i+1],a);return a&&La(a,a.next)&&(Ka(a),a=a.next),a}function va(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(La(n,n.next)||Ia(n.prev,n,n.next)===0)){if(Ka(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ya(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xa(e,r,i,a):ba(e))t.push(c.i,e.i,l.i),Ka(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Sa(va(e),t),ya(e,t,n,r,i,a,2)):o===2&&Ca(e,t,n,r,i,a):ya(va(e),t,n,r,i,a,1);break}}}function ba(e){let t=e.prev,n=e,r=e.next;if(Ia(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Pa(i,s,a,c,o,l,m.x,m.y)&&Ia(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ia(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ja(p,m,t,n,r),v=ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pa(s,u,c,d,l,f,y.x,y.y)&&Ia(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pa(s,u,c,d,l,f,b.x,b.y)&&Ia(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pa(s,u,c,d,l,f,y.x,y.y)&&Ia(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pa(s,u,c,d,l,f,b.x,b.y)&&Ia(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!La(r,i)&&Ra(r,n,n.next,i)&&Ha(r,i)&&Ha(i,r)&&(t.push(r.i,n.i,i.i),Ka(n),Ka(n.next),n=e=i),n=n.next}while(n!==e);return va(n)}function Ca(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Fa(o,e)){let s=Wa(o,e);o=va(o,o.next),s=va(s,s.next),ya(o,t,n,r,i,a,0),ya(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_a(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ma(o))}i.sort(Ta);for(let e=0;e<i.length;e++)n=Ea(i[e],n);return n}function Ta(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ea(e,t){let n=Da(e,t);if(!n)return t;let r=Wa(n,e);return va(r,r.next),va(n,n.next)}function Da(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(La(e,n))return n;do{if(La(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Na(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ha(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Oa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Oa(e,t){return Ia(e.prev,e,t.prev)<0&&Ia(t.next,e,e.next)<0}function ka(e,t,n,r){let i=e;do i.z===0&&(i.z=ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Aa(i)}function Aa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ma(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Na(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Pa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Na(e,t,n,r,i,a,o,s)}function Fa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Va(e,t)&&(Ha(e,t)&&Ha(t,e)&&Ua(e,t)&&(Ia(e.prev,e,t.prev)||Ia(e,t.prev,t))||La(e,t)&&Ia(e.prev,e,e.next)>0&&Ia(t.prev,t,t.next)>0)}function Ia(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function La(e,t){return e.x===t.x&&e.y===t.y}function Ra(e,t,n,r){let i=Ba(Ia(e,t,n)),a=Ba(Ia(e,t,r)),o=Ba(Ia(n,r,e)),s=Ba(Ia(n,r,t));return!!(i!==a&&o!==s||i===0&&za(e,n,t)||a===0&&za(e,r,t)||o===0&&za(n,e,r)||s===0&&za(n,t,r))}function za(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ba(e){return e>0?1:e<0?-1:0}function Va(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ra(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ha(e,t){return Ia(e.prev,e,e.next)<0?Ia(e,t,e.next)>=0&&Ia(e,e.prev,t)>=0:Ia(e,t,e.prev)<0||Ia(e,e.next,t)<0}function Ua(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Wa(e,t){let n=qa(e.i,e.x,e.y),r=qa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ga(e,t,n,r){let i=qa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ka(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ja(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ya=class{static triangulate(e,t,n=2){return ga(e,t,n)}},Xa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Za(e),Qa(n,e);let a=e.length;t.forEach(Za);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Qa(n,t[e]);let o=Ya.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Za(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Qa(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var $a=class e extends ji{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yi(p,3)),this.setAttribute(`normal`,new yi(m,3)),this.setAttribute(`uv`,new yi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function eo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(no(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(no(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function to(e){let t={};for(let n=0;n<e.length;n++){let r=eo(e[n]);for(let e in r)t[e]=r[e]}return t}function no(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ro(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function io(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var ao={clone:eo,merge:to},oo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,so=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,co=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oo,this.fragmentShader=so,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=ro(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Ir().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lo=class extends co{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},uo=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=an,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function po(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ho=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},go=class extends ho{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tn,endingEnd:tn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nn:i=e,o=2*t-n;break;case rn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case nn:a=e,s=2*n-t;break;case rn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_o=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vo=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yo=class extends ho{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=So(n,t,g,y,r);i[p]=bo(x,o,_,b,m)}return i}};function bo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function So(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Co=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mo(e.settings)&&(n.settings={inTangents:po(e.settings.inTangents,Array),outTangents:po(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zt:t=this.InterpolantFactoryMethodDiscrete;break;case Qt:t=this.InterpolantFactoryMethodLinear;break;case $t:t=this.InterpolantFactoryMethodSmooth;break;case en:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zt;case this.InterpolantFactoryMethodLinear:return Qt;case this.InterpolantFactoryMethodSmooth:return $t;case this.InterpolantFactoryMethodBezier:return en}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mo(this.settings)&&(wo(this.settings.inTangents,e),wo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&gn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$t,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,mo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function wo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Co.prototype.ValueTypeName=``,Co.prototype.TimeBufferType=Float32Array,Co.prototype.ValueBufferType=Float32Array,Co.prototype.DefaultInterpolation=Qt;var To=class extends Co{constructor(e,t,n){super(e,t,n)}};To.prototype.ValueTypeName=`bool`,To.prototype.ValueBufferType=Array,To.prototype.DefaultInterpolation=Zt,To.prototype.InterpolantFactoryMethodLinear=void 0,To.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Eo.prototype.ValueTypeName=`color`;var Do=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Do.prototype.ValueTypeName=`number`;var Oo=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ko=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName=`quaternion`,ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Co{constructor(e,t,n){super(e,t,n)}};Ao.prototype.ValueTypeName=`string`,Ao.prototype.ValueBufferType=Array,Ao.prototype.DefaultInterpolation=Zt,Ao.prototype.InterpolantFactoryMethodLinear=void 0,Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};jo.prototype.ValueTypeName=`vector`;var Mo=new G,No=new Pn,Po=new G,Fo=class extends Or{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tr,this.projectionMatrix=new tr,this.projectionMatrixInverse=new tr,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,No,Po),Po.x===1&&Po.y===1&&Po.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,No,Po.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Mo,No,Po),Po.x===1&&Po.y===1&&Po.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,No,Po.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Io=new G,Lo=new W,Ro=new W,zo=class extends Fo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=On*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return On*2*Math.atan(Math.tan(Dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Io.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Io.x,Io.y).multiplyScalar(-e/Io.z),Io.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Io.x,Io.y).multiplyScalar(-e/Io.z)}getViewSize(e,t){return this.getViewBounds(e,Lo,Ro),t.subVectors(Ro,Lo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bo=class extends Fo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vo=class extends ji{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ho=-90,Uo=1,Wo=class extends Or{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zo(Ho,Uo,e,t);r.layers=this.layers,this.add(r);let i=new zo(Ho,Uo,e,t);i.layers=this.layers,this.add(i);let a=new zo(Ho,Uo,e,t);a.layers=this.layers,this.add(a);let o=new zo(Ho,Uo,e,t);o.layers=this.layers,this.add(o);let s=new zo(Ho,Uo,e,t);s.layers=this.layers,this.add(s);let c=new zo(Ho,Uo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Go=class extends zo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ko=`\\[\\]\\.:\\/`,qo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Jo=`[^\\[\\]\\.:\\/]`,Yo=`[^`+Ko.replace(`\\.`,``)+`]`,Xo=`((?:WC+[\\/:])*)`.replace(`WC`,Jo),Zo=`(WCOD+)?`.replace(`WCOD`,Yo),Qo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Jo),$o=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Jo),es=RegExp(`^`+Xo+Zo+Qo+$o+`$`),ts=[`material`,`materials`,`bones`,`map`],ns=class{constructor(e,t,n){let r=n||rs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(qo,``)}static parseTrackName(e){let t=es.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ts.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;H(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rs.Composite=ns,rs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rs.prototype.GetterByBindingType=[rs.prototype._getValue_direct,rs.prototype._getValue_array,rs.prototype._getValue_arrayElement,rs.prototype._getValue_toArray],rs.prototype.SetterByBindingTypeAndVersioning=[[rs.prototype._setValue_direct,rs.prototype._setValue_direct_setNeedsUpdate,rs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rs.prototype._setValue_array,rs.prototype._setValue_array_setNeedsUpdate,rs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rs.prototype._setValue_arrayElement,rs.prototype._setValue_arrayElement_setNeedsUpdate,rs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rs.prototype._setValue_fromArray,rs.prototype._setValue_fromArray_setNeedsUpdate,rs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],Pe=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},Pe.prototype.isMatrix2=!0;function is(e,t,n,r){let i=as(r);switch(n){case at:return e*t;case ut:return e*t/i.components*i.byteLength;case dt:return e*t/i.components*i.byteLength;case ft:return e*t*2/i.components*i.byteLength;case pt:return e*t*2/i.components*i.byteLength;case ot:return e*t*3/i.components*i.byteLength;case st:return e*t*4/i.components*i.byteLength;case mt:return e*t*4/i.components*i.byteLength;case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _t:case vt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bt:case St:return Math.max(e,16)*Math.max(t,8)/4;case yt:case xt:return Math.max(e,8)*Math.max(t,8)/2;case Ct:case wt:case Et:case Dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tt:case Ot:case kt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case At:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case jt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Mt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Nt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Pt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ft:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case It:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Lt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Rt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case zt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Bt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Vt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ht:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ut:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Wt:case Gt:case Kt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case qt:case Jt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Yt:case Xt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function as(e){switch(e){case Ke:case qe:return{byteLength:1,components:1};case Ye:case Je:case $e:return{byteLength:2,components:1};case et:case tt:return{byteLength:2,components:4};case Ze:case Xe:case Qe:return{byteLength:4,components:1};case rt:case it:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}}));function os(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ss(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new Ir(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ir(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Ir(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new Ir(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},cs={basic:{uniforms:to([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:to([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Ir(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:to([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Ir(0)},specular:{value:new Ir(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:to([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Ir(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:to([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Ir(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:to([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:to([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:to([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:to([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:to([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:to([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:to([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:to([Z.lights,Z.fog,{color:{value:new Ir(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};cs.physical={uniforms:to([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new Ir(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new Ir(0)},specularColor:{value:new Ir(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var ls={r:0,b:0,g:0},us=new tr,ds=new K;ds.set(-1,0,0,0,1,0,0,0,1);function fs(e,t,n,r,i,a){let o=new Ir(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new ta(new ha(1,1,1),new co({name:`BackgroundCubeMaterial`,uniforms:eo(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(us.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ds),l.material.toneMapped=q.getTransfer(i.colorSpace)!==ln,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ta(new $a(2,2),new co({name:`BackgroundMaterial`,uniforms:eo(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==ln,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ls,io(e)),n.buffers.color.setClear(ls.r,ls.g,ls.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ps(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ms(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function hs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function gs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Fi,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _s=4,vs=6,ys=20,bs=256,xs=new Bo,Ss=new Ir,Cs=null,ws=0,Ts=0,Es=!1,Ds=new G,Os=new G,ks=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ds}=i;Cs=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Is(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Cs,ws,Ts),this._renderer.xr.enabled=Es,e.scissorTest=!1,Ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cs=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:B,minFilter:B,generateMipmaps:!1,type:$e,format:st,colorSpace:sn,depthBuffer:!1},r=js(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=js(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=As(r)),this._blurMaterial=Ps(r,e,t),this._ggxMaterial=Ns(r,e,t)}return r}_compileMaterial(e){let t=new ta(new ji,e);this._renderer.compile(t,xs)}_sceneToCubeUV(e,t,n,r,i){let a=new zo(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Ss),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ta(new ha,new Ui({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Ss),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Ms(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Is()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fs());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Ms(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,xs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-_s?n-d+_s:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Ms(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,xs),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Ms(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,xs)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Ms(t,3*l*(r>this._lodMax-_s?r-this._lodMax+_s:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,xs)}};function As(e){let t=[],n=[],r=e,i=e-_s+1+vs;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Os.set(1,r,n):e===1?Os.set(-n,1,-r):e===2?Os.set(-n,r,1):e===3?Os.set(-1,r,-n):e===4?Os.set(-n,-1,r):Os.set(n,r,-1),Os.toArray(l,(e*6+t)*3)}}let u=new ji;u.setAttribute(`position`,new Y(c,3)),u.setAttribute(`outputDirection`,new Y(l,3)),n.push(new ta(u,null)),r>_s&&r--}return{lodMeshes:n,sizeLods:t}}function js(e,t,n){let r=new Qn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Ms(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ns(e,t,n){return new co({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ls(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ps(e,t,n){return new co({name:`SphericalGaussianBlur`,defines:{SAMPLES:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ls(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fs(){return new co({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ls(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Is(){return new co({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ls(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ls(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Rs=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ha(5,5,5),i=new co({name:`CubemapFromEquirect`,uniforms:eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ta(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=B),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function zs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Rs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ks(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ks(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?vi:_i)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Hs(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Us(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ws(e,t,n){let r=new WeakMap,i=new J;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new $n(h,p,m,u);g.type=Qe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ks={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qs(e,t,n,r,i,a){let o=new Qn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ji;l.setAttribute(`position`,new yi([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new yi([0,2,0,0,2,0],2));let u=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ta(l,u),f=new Bo(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new Qn(t,n,{type:$e,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(t,n,{type:$e,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},q.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Ks[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Js=new Xn,Ys=new fa(1,1),Xs=new $n,Zs=new er,Qs=new ua,$s=[],ec=[],tc=new Float32Array(16),nc=new Float32Array(9),rc=new Float32Array(4);function ic(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=$s[i];if(a===void 0&&(a=new Float32Array(i),$s[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ac(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sc(e,t){let n=ec[t];n===void 0&&(n=new Int32Array(t),ec[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ac(n,t))return;e.uniform2fv(this.addr,t),oc(n,t)}}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ac(n,t))return;e.uniform3fv(this.addr,t),oc(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ac(n,t))return;e.uniform4fv(this.addr,t),oc(n,t)}}function fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ac(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oc(n,t)}else{if(ac(n,r))return;rc.set(r),e.uniformMatrix2fv(this.addr,!1,rc),oc(n,r)}}function pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ac(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oc(n,t)}else{if(ac(n,r))return;nc.set(r),e.uniformMatrix3fv(this.addr,!1,nc),oc(n,r)}}function mc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ac(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oc(n,t)}else{if(ac(n,r))return;tc.set(r),e.uniformMatrix4fv(this.addr,!1,tc),oc(n,r)}}function hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ac(n,t))return;e.uniform2iv(this.addr,t),oc(n,t)}}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ac(n,t))return;e.uniform3iv(this.addr,t),oc(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ac(n,t))return;e.uniform4iv(this.addr,t),oc(n,t)}}function yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ac(n,t))return;e.uniform2uiv(this.addr,t),oc(n,t)}}function xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ac(n,t))return;e.uniform3uiv(this.addr,t),oc(n,t)}}function Sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ac(n,t))return;e.uniform4uiv(this.addr,t),oc(n,t)}}function Cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ys.compareFunction=n.isReversedDepthBuffer()?518:515,a=Ys):a=Js,n.setTexture2D(t||a,i)}function wc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Zs,i)}function Tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Qs,i)}function Ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Xs,i)}function Dc(e){switch(e){case 5126:return cc;case 35664:return lc;case 35665:return uc;case 35666:return dc;case 35674:return fc;case 35675:return pc;case 35676:return mc;case 5124:case 35670:return hc;case 35667:case 35671:return gc;case 35668:case 35672:return _c;case 35669:case 35673:return vc;case 5125:return yc;case 36294:return bc;case 36295:return xc;case 36296:return Sc;case 35678:case 36198:case 36298:case 36306:case 35682:return Cc;case 35679:case 36299:case 36307:return wc;case 35680:case 36300:case 36308:case 36293:return Tc;case 36289:case 36303:case 36311:case 36292:return Ec}}function Oc(e,t){e.uniform1fv(this.addr,t)}function kc(e,t){let n=ic(t,this.size,2);e.uniform2fv(this.addr,n)}function Ac(e,t){let n=ic(t,this.size,3);e.uniform3fv(this.addr,n)}function jc(e,t){let n=ic(t,this.size,4);e.uniform4fv(this.addr,n)}function Mc(e,t){let n=ic(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nc(e,t){let n=ic(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pc(e,t){let n=ic(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fc(e,t){e.uniform1iv(this.addr,t)}function Ic(e,t){e.uniform2iv(this.addr,t)}function Lc(e,t){e.uniform3iv(this.addr,t)}function Rc(e,t){e.uniform4iv(this.addr,t)}function zc(e,t){e.uniform1uiv(this.addr,t)}function Bc(e,t){e.uniform2uiv(this.addr,t)}function Vc(e,t){e.uniform3uiv(this.addr,t)}function Hc(e,t){e.uniform4uiv(this.addr,t)}function Uc(e,t,n){let r=this.cache,i=t.length,a=sc(n,i);ac(r,a)||(e.uniform1iv(this.addr,a),oc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ys:Js;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wc(e,t,n){let r=this.cache,i=t.length,a=sc(n,i);ac(r,a)||(e.uniform1iv(this.addr,a),oc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Zs,a[e])}function Gc(e,t,n){let r=this.cache,i=t.length,a=sc(n,i);ac(r,a)||(e.uniform1iv(this.addr,a),oc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Qs,a[e])}function Kc(e,t,n){let r=this.cache,i=t.length,a=sc(n,i);ac(r,a)||(e.uniform1iv(this.addr,a),oc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Xs,a[e])}function qc(e){switch(e){case 5126:return Oc;case 35664:return kc;case 35665:return Ac;case 35666:return jc;case 35674:return Mc;case 35675:return Nc;case 35676:return Pc;case 5124:case 35670:return Fc;case 35667:case 35671:return Ic;case 35668:case 35672:return Lc;case 35669:case 35673:return Rc;case 5125:return zc;case 36294:return Bc;case 36295:return Vc;case 36296:return Hc;case 35678:case 36198:case 36298:case 36306:case 35682:return Uc;case 35679:case 36299:case 36307:return Wc;case 35680:case 36300:case 36308:case 36293:return Gc;case 36289:case 36303:case 36311:case 36292:return Kc}}var Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dc(t.type)}},Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qc(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Qc(e,t){e.seq.push(t),e.map[t.id]=t}function $c(e,t,n){let r=e.name,i=r.length;for(Zc.lastIndex=0;;){let a=Zc.exec(r),o=Zc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Qc(n,l===void 0?new Jc(s,e,t):new Yc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xc(s),Qc(n,e)),n=e}}}var el=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$c(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nl=37297,rl=0;function il(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var al=new K;function ol(e){q._getMatrix(al,q.workingColorSpace,e);let t=`mat3( ${al.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case cn:return[t,`LinearTransferOETF`];case ln:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function sl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+il(e.getShaderSource(t),r)}return i}function cl(e,t){let n=ol(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var ll={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ul(e,t){let n=ll[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var dl=new G;function fl(){return q.getLuminanceCoefficients(dl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dl.x.toFixed(4)}, ${dl.y.toFixed(4)}, ${dl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gl).join(`
`)}function ml(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gl(e){return e!==``}function _l(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yl=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(e){return e.replace(yl,Sl)}var xl=new Map;function Sl(e,t){let n=X[t];if(n===void 0){let e=xl.get(t);if(e!==void 0)n=X[e],V(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return bl(n)}var Cl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(e){return e.replace(Cl,Tl)}function Tl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function El(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Dl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ol(e){return Dl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var kl={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Al(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:kl[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var jl={302:`ENVMAP_MODE_REFRACTION`};function Ml(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Nl[e.combine]||`ENVMAP_BLENDING_NONE`}function Fl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Il(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ol(n),l=Al(n),u=Ml(n),d=Pl(n),f=Fl(n),p=pl(n),m=ml(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(gl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(gl).join(`
`),_.length>0&&(_+=`
`)):(g=[El(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gl).join(`
`),_=[El(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:ul(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,cl(`linearToOutputTexel`,n.outputColorSpace),fl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gl).join(`
`)),o=bl(o),o=_l(o,n),o=vl(o,n),s=bl(s),s=_l(s,n),s=vl(s,n),o=wl(o),s=wl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=tl(i,i.VERTEX_SHADER,y),S=tl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=sl(i,x,`vertex`),n=sl(i,S,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new el(i,h),T=hl(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,nl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Ll=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zl(e),t.set(e,n)),n}},zl=class{constructor(e){this.id=Ll++,this.code=e,this.usedTimes=0}};function Bl(e){return e===1030||e===37490||e===36285}function Vl(e,t,n,r,i,a){let o=new fr,s=new Rl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=cs[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,P=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,F=i.sheen>0,ge=i.transmission>0,_e=de&&!!i.anisotropyMap,ve=fe&&!!i.clearcoatMap,ye=fe&&!!i.clearcoatNormalMap,be=fe&&!!i.clearcoatRoughnessMap,xe=he&&!!i.iridescenceMap,I=he&&!!i.iridescenceThicknessMap,Se=F&&!!i.sheenColorMap,Ce=F&&!!i.sheenRoughnessMap,we=!!i.specularMap,L=!!i.specularColorMap,Te=!!i.specularIntensityMap,R=ge&&!!i.transmissionMap,z=ge&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:P,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Bl(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:_e,clearcoat:fe,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:I,sheen:F,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:L,specularIntensityMap:Te,transmission:ge,transmissionMap:R,thicknessMap:z,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:P&&m(i.emissiveMap.channel),metalnessMapUv:le&&m(i.metalnessMap.channel),roughnessMapUv:ue&&m(i.roughnessMap.channel),anisotropyMapUv:_e&&m(i.anisotropyMap.channel),clearcoatMapUv:ve&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:I&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:L&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:R&&m(i.transmissionMap.channel),thicknessMapUv:z&&m(i.thicknessMap.channel),alphaMapUv:De&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ne||De),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=cs[t];n=ao.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Il(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Hl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ul(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ul),r.length>1&&r.sort(t||Wl),i.length>1&&i.sort(t||Wl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Kl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Gl,e.set(t,[i])):n>=r.length?(i=new Gl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ql(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new Ir};break;case`SpotLight`:n={position:new G,direction:new G,color:new Ir,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new Ir,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new Ir,groundColor:new Ir};break;case`RectAreaLight`:n={color:new Ir,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Jl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Yl=0;function Xl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Zl(e){let t=new ql,n=Jl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new tr,o=new tr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Xl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Yl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ql(e){let t=new Zl(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function $l(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ql(e),t.set(n,[a])):r>=i.length?(a=new Ql(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var eu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nu=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ru=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],iu=new tr,au=new G,ou=new G;function su(e,t,n){let r=new la,i=new W,a=new W,o=new J,s=new uo,c=new fo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new co({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:eu,fragmentShader:tu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ji;m.setAttribute(`position`,new Y(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ta(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Qn(i.x,i.y,{format:ft,type:$e,minFilter:B,magFilter:B,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fa(i.x,i.y,Qe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ct,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve}else l.isPointLight?(d.map=new Rs(i.x),d.map.depthTexture=new pa(i.x,Ze)):(d.map=new Qn(i.x,i.y),d.map.depthTexture=new fa(i.x,i.y,Ze)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ct,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=B,d.map.depthTexture.magFilter=B):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),au.setFromMatrixPosition(l.matrixWorld),e.position.copy(au),ou.copy(e.position),ou.add(nu[t]),e.up.copy(ru[t]),e.lookAt(ou),e.updateMatrixWorld(),n.makeTranslation(-au.x,-au.y,-au.z),iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qn(i.x,i.y,{format:ft,type:$e}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cu(e,t){function n(){let t=!1,n=new J,r=null,i=new J(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Ir(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new J().fromArray(ie),se=new J().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),le(e.CULL_FACE),F(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function xe(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function I(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function Se(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)}function Ce(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Ir(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:F,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:I,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:L,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Te,texSubImage3D:R,compressedTexSubImage2D:z,compressedTexSubImage3D:Ee,scissor:Ne,viewport:Pe,reset:Le}}function lu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):_n(`canvas`)}function g(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?cn:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function j(e){O=e}function ee(){let e=O;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function M(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&Se(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function N(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Re]:e.REPEAT,[ze]:e.CLAMP_TO_EDGE,[Be]:e.MIRRORED_REPEAT},ae={[Ve]:e.NEAREST,[He]:e.NEAREST_MIPMAP_NEAREST,[Ue]:e.NEAREST_MIPMAP_LINEAR,[B]:e.LINEAR,[We]:e.LINEAR_MIPMAP_NEAREST,[Ge]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=M(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function P(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=P(n.start,r.width,4),c=P(t.start,r.width,4);n.start<=i+1&&a===c&&P(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=Ce(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===lt,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&le(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=is(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=is(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=we(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=we(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);se(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),se(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else te(i.depthTexture,0);let u=l.__webglTexture,d=xe(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)}function ge(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&I(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&he(t)}function _e(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let ve=[],ye=[];function be(t){if(t.samples>0){if(I(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ye.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(ve.push(l),ye.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ye)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function xe(e){return Math.min(i.maxSamples,e.samples)}function I(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=j,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=N,this.setTextureCube=re,this.rebindTextures=F,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=I,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function uu(e,t){function n(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var du=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new co({vertexShader:du,fragmentShader:fu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ta(new $a(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends Tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new pu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new zo;T.viewport=new J;let E=new zo;E.viewport=new J;let D=[T,E],O=new Go,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new jr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new jr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new jr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lt:ct,a=_.stencil?nt:Ze);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Qn(d.textureWidth,d.textureHeight,{format:st,type:Ke,depthTexture:new fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qn(f.framebufferWidth,f.framebufferHeight,{format:st,type:Ke,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let te=new G,ne=new G;function N(e,t,n){te.setFromMatrixPosition(t.matrixWorld),ne.setFromMatrixPosition(n.matrixWorld);let r=te.distanceTo(ne),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;re(O,i);for(let e=0;e<a.length;e++)re(a[e],i);a.length===2?N(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,O,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=On*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new zo,o.layers.enable(n),o.viewport=new J,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ma,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let se=new os;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},hu=new tr,gu=new K;gu.set(-1,0,0,0,1,0,0,0,1);function _u(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,io(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function vu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return H(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var yu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bu=null;function xu(){return bu===null&&(bu=new ia(yu,16,16,ft,$e),bu.name=`DFG_LUT`,bu.minFilter=B,bu.magFilter=B,bu.wrapS=ze,bu.wrapT=ze,bu.generateMipmaps=!1,bu.needsUpdate=!0),bu}var Su=class{constructor(e={}){let{canvas:t=vn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ke}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mt,pt,dt]),g=new Set([Ke,Ze,Ye,nt,et,tt]),_=new Uint32Array(4),v=new Int32Array(4),y=new G,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=on;let j=0,ee=0,M=null,te=-1,ne=null,N=new J,re=new J,ie=null,ae=new Ir(0),oe=0,se=t.width,ce=t.height,P=1,le=null,ue=null,de=new J(0,0,se,ce),fe=new J(0,0,se,ce),pe=!1,me=new la,he=!1,F=!1,ge=new tr,_e=new G,ve=new J,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return M===null?P:1}let I=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,L,Te,R,z,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,We,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),I===null){let t=`webgl2`;if(I=Se(t,e),I===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ue()}catch(e){throw t.removeEventListener(`webglcontextlost`,We,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),H(`WebGLRenderer: `+e.message),e}function Ue(){Ce=new Bs(I),Ce.init(),Be=new uu(I,Ce),we=new hs(I,Ce,e,Be),L=new cu(I,Ce),we.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Te=new Us(I),R=new Hl,z=new lu(I,Ce,L,R,we,Be,Te),Ee=new zs(T),De=new ss(I),Ve=new ps(I,De),Oe=new Vs(I,De,Te,Ve),ke=new Gs(I,Oe,De,Ve,Te),Le=new Ws(I,we,z),Pe=new gs(R),Ae=new Vl(T,Ee,Ce,we,Ve,Pe),je=new _u(T,R),Me=new Kl,Ne=new $l(Ce),Ie=new fs(T,Ee,L,ke,p,s),Fe=new su(T,ke,we),He=new vu(I,Te,we,L),Re=new ms(I,Ce,Te),ze=new Hs(I,Ce,Te),Te.programs=Ae.programs,T.capabilities=we,T.extensions=Ce,T.properties=R,T.renderLists=Me,T.shadowMap=Fe,T.state=L,T.info=Te}m!==1009&&(w=new qs(m,t.width,t.height,o,r,i));let B=new mu(T,I);this.xr=B,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&(P=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){B.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*P,ce*P).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.viewport(N.copy(de).multiplyScalar(P).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.scissor(re.copy(fe).multiplyScalar(P).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){L.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,We,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Ie.dispose(),Me.dispose(),Ne.dispose(),R.dispose(),Ee.dispose(),ke.dispose(),Ve.dispose(),He.dispose(),Ae.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,st),B.removeEventListener(`sessionend`,ct),lt.stop()};function We(e){e.preventDefault(),bn(`WebGLRenderer: Context Lost.`),E=!0}function qe(){bn(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ue(),Te.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function Je(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Xe(e){let t=e.target;t.removeEventListener(`dispose`,Xe),Qe(t)}function Qe(e){rt(e),R.remove(e)}function rt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=St(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=De.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*xe()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&Pe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vt(e,t,r),e.side=0,e.needsUpdate=!0,vt(e,t,r),e.side=2):vt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ne.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),F=this.localClippingEnabled,he=Pe.init(this.clippingPlanes,F),he===!0&&Pe.setGlobalState(this.clippingPlanes,t),D!==null&&Fe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];it(o,n,t,e),r.add(o)}else it(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let at=null;function ot(e){at&&at(e)}function st(){lt.stop()}function ct(){lt.start()}let lt=new os;lt.setAnimationLoop(ot),typeof self<`u`&&lt.setContext(self),this.setAnimationLoop=function(e){at=e,B.setAnimationLoop(e),e===null?lt.stop():lt.start()},B.addEventListener(`sessionstart`,st),B.addEventListener(`sessionend`,ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ne.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),me.setFromProjectionMatrix(ge,mn,t.reversedDepth),F=this.localClippingEnabled,he=Pe.init(this.clippingPlanes,F),b=Me.get(e,S.length),b.init(),S.push(b),B.enabled===!0&&B.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ut(e,t,-1/0,T.sortObjects)}ut(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),be=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,be&&Ie.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),he===!0&&Pe.beginShadows();let i=x.state.shadowsArray;if(Fe.render(i,e,t),he===!0&&Pe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ht(n,r,e,a)}be&&Ie.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ft(b,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),be&&Ie.render(e),ft(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ve.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&Pe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ut(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(me)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ke.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(me))){let i=ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ut(i[e],t,n,r)}function ft(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&Pe.setGlobalState(T.clippingPlanes,n),r&&L.viewport(N.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Qn(1,1,{generateMipmaps:!0,type:e?$e:Ke,minFilter:Ge,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),be&&Ie.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&Pe.setGlobalState(T.clippingPlanes,r),gt(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vt(e,t,n){t.isScene!==!0&&(t=ye);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Xe),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bt(e,s),d}else s.uniforms=Ae.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ae.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Pe.uniform),bt(e,s),r.needsLights=wt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function yt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=el.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function xt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function St(e,t,n,r,i){t.isScene!==!0&&(t=ye),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=x.state.lights;if(he===!0&&(F===!0||e!==ne)){let t=e===ne&&r.id===te;Pe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Pe.numPlanes||v.numIntersection!==Pe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=vt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==te&&(te=r.id,w=!0),v.needsLights){let e=xt(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,z),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,z),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Le.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=xu()),w){if(O.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ct(k,E),a&&r.fog===!0&&je.refreshFogUniforms(k,a),je.refreshMaterialUniforms(k,r,P,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}el.upload(I,yt(v),k,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(el.upload(I,yt(v),k,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,S),He.bind(n,S)}}return S}function Ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function wt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(N),L.scissor(re),L.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(de).multiplyScalar(P).floor(),re.copy(fe).multiplyScalar(P).floor(),ie=pe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(N),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1};function Tt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Tt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a)}finally{let e=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Tt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},Cu=[[1,.62,0],[1.618034,.27,.37],[2.718282,.11,.71]],wu=Cu.reduce((e,[,t])=>e+t,0),Tu=Math.PI*2;function Eu(e,t){if(!(e.period>0)||e.amplitude===0||!Number.isFinite(t))return 0;let n=(t/e.period+(e.phase??0))*Tu,r=0;for(let[e,t,i]of Cu)r+=t*Math.sin(n*e+i*Tu);return e.amplitude*r/wu}var Du={fourAt:[.45,.8],swing:{decayPerSecond:5,hertz:1.1,settleFrom:1.1,settleBy:1.6},zero:{from:1.45,spread:1.25,travel:.85},formed:3.6},Ou=Math.PI/2;function ku(e){return Math.min(1,Math.max(0,e))}function Au(e,t,n){let r=ku((n-e)/(t-e));return r*r*(3-2*r)}function ju(e,t){if(t===null||!Number.isFinite(t))return 0;let n=t-Du.fourAt[e];if(n<=0)return Ou;let{decayPerSecond:r,hertz:i,settleFrom:a,settleBy:o}=Du.swing;return n>=o?0:Ou*(Math.exp(-r*n)*Math.cos(2*Math.PI*i*n))*(1-Au(a,o,n))}function Mu(e,t){if(t===null||!Number.isFinite(t))return 1;let{from:n,spread:r,travel:i}=Du.zero;return ku((t-n-ku(e)*r)/i)}function Nu(e){let t=ku(e);return{across:1-(1-t)**3,up:1+2.4*(t-1)**3+1.4*(t-1)**2}}function Pu(e){if(e===null||!Number.isFinite(e))return[];let t=[[0,Du.fourAt[0]+.05,1],[1,Du.fourAt[1]+.05,1],[2,Du.zero.from,.7],[2,Du.zero.from+.6,.55]],n=[];for(let[r,i,a]of t){let t=e-i;t>0&&t<2.6&&n.push({source:r,age:t,strength:a})}return n}var Fu=.995;function Iu(e,n,r,i){let a=h(t(n.target,n.position));if(Math.abs(a[1])>Fu||!(r>0)||!(i>0))return null;let o=h(l(a,[0,1,0])),s=l(o,a),{place:c}=e,u=c.distance,d=u*Math.tan(n.fovYDeg*Math.PI/360),f=d*r/i,[p,m,g,_]=c.box,v=(2*p-1)*f,y=(2*g-1)*f,b=(1-2*m)*d,x=(1-2*_)*d,S=O(e.shape).bounds,C=Math.max(1e-9,S.max[0]-S.min[0]),w=Math.max(1e-9,S.max[1]-S.min[1]),T=Math.max(1e-9,y-v),E=Math.max(1e-9,b-x),D=Math.min(T/C,E/w),k=v+c.align[0]*(T-D*C),A=b-c.align[1]*(E-D*w),j=k-D*S.min[0],ee=A-D*S.max[1],M=[n.position[0]+a[0]*u+o[0]*j+s[0]*ee,n.position[1]+a[1]*u+o[1]*j+s[1]*ee,n.position[2]+a[2]*u+o[2]*j+s[2]*ee],te=-Math.atan2(a[0],-a[2]),ne=Math.asin(Math.min(1,Math.max(-1,-a[1]))),{place:N,...re}=e;return{...re,transform:{position:M,rotationY:te,tilt:ne,scale:[D,D]}}}var Lu=[`bottom-band`,`bottom-centre-left`,`bottom-centre-right`,`bottom-corner-left`,`bottom-corner-right`,`top-band`,`top-centre-left`,`top-centre-right`,`top-corner-left`,`top-corner-right`],Ru=Math.SQRT1_2;function zu(e,t,n,r){return{px:e,py:t,nx:n,ny:r}}var Bu={left:zu(-oe,0,1,0),right:zu(oe,0,1,0),bottom:zu(0,-me,0,1),top:zu(0,me,0,1),middle:zu(0,0,0,1),topBrim:zu(0,oe,0,1),bottomBrim:zu(0,-oe,0,1),rising:zu(0,0,-Ru,Ru),falling:zu(0,0,Ru,Ru),centre:zu(0,0,1,0)},Vu=(e,t)=>({line:e,sign:t}),Hu=[Vu(Bu.left,1),Vu(Bu.right,-1),Vu(Bu.bottom,1),Vu(Bu.top,-1)];function Uu(e,t,n,r,i){return{id:e,index:Lu.indexOf(e),half:t,part:n,side:r,planes:[...Hu,...i]}}var Wu=[Uu(`bottom-band`,`bottom`,`band`,`both`,[Vu(Bu.bottomBrim,-1)]),Uu(`bottom-centre-left`,`bottom`,`centre`,`left`,[Vu(Bu.bottomBrim,1),Vu(Bu.rising,-1),Vu(Bu.centre,-1)]),Uu(`bottom-centre-right`,`bottom`,`centre`,`right`,[Vu(Bu.bottomBrim,1),Vu(Bu.falling,-1),Vu(Bu.centre,1)]),Uu(`bottom-corner-left`,`bottom`,`corner`,`left`,[Vu(Bu.middle,-1),Vu(Bu.rising,1)]),Uu(`bottom-corner-right`,`bottom`,`corner`,`right`,[Vu(Bu.middle,-1),Vu(Bu.falling,1)]),Uu(`top-band`,`top`,`band`,`both`,[Vu(Bu.topBrim,1)]),Uu(`top-centre-left`,`top`,`centre`,`left`,[Vu(Bu.topBrim,-1),Vu(Bu.falling,1),Vu(Bu.centre,-1)]),Uu(`top-centre-right`,`top`,`centre`,`right`,[Vu(Bu.topBrim,-1),Vu(Bu.rising,1),Vu(Bu.centre,1)]),Uu(`top-corner-left`,`top`,`corner`,`left`,[Vu(Bu.middle,1),Vu(Bu.falling,-1)]),Uu(`top-corner-right`,`top`,`corner`,`right`,[Vu(Bu.middle,1),Vu(Bu.rising,-1)])];function Gu(e,t,n){return(t-e.px)*e.nx+(n-e.py)*e.ny}function Ku(e,t){let n=[],r=e.length/2;if(r===0)return n;let i=n=>t.sign*Gu(t.line,e[n*2],e[n*2+1]);for(let t=0;t<r;t++){let a=(t+1)%r,o=i(t),s=i(a),c=o>=-1e-9,l=s>=-1e-9;if(c&&n.push(e[t*2],e[t*2+1]),c!==l){let r=o/(o-s);r>0&&r<1&&n.push(e[t*2]+(e[a*2]-e[t*2])*r,e[t*2+1]+(e[a*2+1]-e[t*2+1])*r)}}return qu(n)}function qu(e){let t=[],n=e.length/2;for(let r=0;r<n;r++){let n=e[r*2],i=e[r*2+1],a=t.length;a>=2&&Math.abs(t[a-2]-n)<1e-12&&Math.abs(t[a-1]-i)<1e-12||t.push(n,i)}for(;t.length>=4&&Math.abs(t[0]-t[t.length-2])<1e-12&&Math.abs(t[1]-t[t.length-1])<1e-12;)t.length-=2;return t}function Ju(e,t){return[e+oe,(t+me)/(2*me)]}function Yu(){let e=[];for(let t of[Bu.rising,Bu.falling])for(let n of[-1,1])e.push({px:t.px+t.nx*ie*n,py:t.py+t.ny*ie*n,nx:t.nx,ny:t.ny});return e}function Xu(e,t){let n=[],r=e=>({line:t,sign:e});for(let t of e)for(let e of[Ku(t,r(1)),Ku(t,r(-1))])e.length>=6&&ed(e)>1e-14&&n.push(e);return n}function Zu(e,t,n){let r=Math.max(1,Math.ceil((t-e)/n-1e-9)),i=[];for(let n=0;n<=r;n++)i.push(n===r?t:e+(t-e)*n/r);return i}function Qu(...e){let t=[];for(let n of e)for(let e of n)(t.length===0||e>t[t.length-1])&&t.push(e);return t}function $u(e={}){let t=Math.max(2,Math.ceil(e.cellsAcross??40)),n=t%2==0?t:t+1,r=2*oe/n,i=Zu(-oe,oe,r),a=ie,o=[-oe-a,-oe+a,-a,a,oe-a,oe+a],s=[...Qu(Zu(-me,-oe,r),Zu(-oe,0,r),Zu(0,oe,r),Zu(oe,me,r)),...o].sort((e,t)=>e-t),c=Yu(),l=[],u=[],d=[],f=[];for(let e of Wu)f.push(u.length),td(e,i,s,c,l,u,d);f.push(u.length);let p=u.length,m=new Float32Array(p*2);for(let e=0;e<p;e++){let[t,n]=Ju(l[e*2],l[e*2+1]);m[e*2]=t,m[e*2+1]=n}return{vertexCount:p,triangleCount:d.length/3,sheet:Float64Array.from(l),uv:m,region:Uint8Array.from(u),indices:p<65536?Uint16Array.from(d):Uint32Array.from(d),regionStart:Uint32Array.from(f)}}function ed(e){let t=0,n=e.length/2;for(let r=0;r<n;r++){let i=(r+1)%n;t+=e[r*2]*e[i*2+1]-e[i*2]*e[r*2+1]}return t/2}function td(e,t,n,r,i,a,o){let s=new Map,c=(t,n)=>{let r=`${t.toFixed(10)},${n.toFixed(10)}`,o=s.get(r);return o===void 0&&(o=a.length,s.set(r,o),i.push(t,n),a.push(e.index)),o};for(let i=0;i+1<n.length;i++)for(let a=0;a+1<t.length;a++){let s=t[a],l=t[a+1],u=n[i],d=n[i+1],f=(s+l)*(u+d)>0?[[s,u,l,u,l,d],[s,u,l,d,s,d]]:[[s,u,l,u,s,d],[l,u,l,d,s,d]];for(let t of f){let n=t;for(let t of e.planes)if(n=Ku(n,t),n.length<6)break;if(n.length<6||ed(n)<1e-14)continue;let i=[n];for(let e of r)i=Xu(i,e);for(let e of i){let t=c(e[0],e[1]);for(let n=1;n+1<e.length/2;n++){let r=c(e[n*2],e[n*2+1]),i=c(e[n*2+2],e[n*2+3]);t!==r&&r!==i&&i!==t&&o.push(t,r,i)}}}}}var nd=-oe;function rd(e,t,n){if(t===e)return n<e?0:1;let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function id(e,t){let n=e[t+1],r=e[t+2];e[t+1]=-r,e[t+2]=n-nd}function ad(e){let t=Math.min(1,Math.abs(e)/oe);return Math.max(0,1-t**4)}function od(e,t){let n=Math.abs(e),r=de;if(n<=r||t>=ue)return e;let i=(ce-r)/(oe-r),a=i+(1-i)*(Math.max(0,t)/ue);return Math.sign(e)*(r+(n-r)*a)}function sd(e,t,n,r){let i=Wu[n],a=e[t],o=e[t+1],s=e[t+2];if(i.part===`band`){let e=i.half===`top`?-1:1,t=i.half===`top`?-r:0,n=-e*pe*ad(a),c=Math.cos(n),l=Math.sin(n),u=o-t;o=t+u*c-s*l,s=u*l+s*c}else{let e=Math.max(0,oe-s-Math.abs(a));o-=ae*e*rd(.6*ue,ue,s)}e[t]=od(a,s),e[t+1]=o,e[t+2]=s}function cd(e){return rd(fe[0],fe[1],e)}function ld(e){return rd(se[0],se[1],e)}function ud(e,t,n,r,i,a){let o=ld(r),s=n*3,c=e[s]+(t[s]-e[s])*o,l=e[s+1]+(t[s+1]-e[s+1])*o,u=e[s+2]+(t[s+2]-e[s+2])*o,d=Math.PI/2*(1-cd(r)),f=Math.cos(d),p=Math.sin(d);i[a]=c,i[a+1]=nd+l*f+u*p,i[a+2]=-l*p+u*f}function dd(e){let[t,n]=re;if(e<=t)return 0;if(e>=n)return 1;let r=(e-t)/(n-t);return r*r*(3-2*r)}function fd(e,t,n,r,i){if(!(r>0))return;let a=e[t],o=e[t+1],s=e[t+2],c=(a-n.ox)*n.ex+(o-n.oy)*n.ey;if(!(c>0))return;let l=Math.max(0,n.up*(n.height-s)),u=l+Math.max(0,i),d=c+l*r*dd(c),f=u*r,p,m;if(d<f){let e=d/u;p=u*Math.sin(e),m=u*(1-Math.cos(e))}else{let e=d-f,t=Math.cos(r),n=Math.sin(r);p=u*n+e*t,m=u*(1-t)+e*n}e[t]=a-c*n.ex+p*n.ex,e[t+1]=o-c*n.ey+p*n.ey,e[t+2]=s+n.up*m}function pd(e=le){let t=Math.max(0,e),n=Math.SQRT1_2;return{fold1:{ox:0,oy:0,ex:0,ey:1,up:1,height:t/2},rightCorners:{ox:0,oy:0,ex:n,ey:n,up:1,height:1.5*t},leftCorners:{ox:0,oy:0,ex:-n,ey:n,up:1,height:1.5*t},topBrim:{ox:0,oy:-oe,ex:0,ey:-1,up:1,height:2.5*t},bottomBrim:{ox:0,oy:-oe,ex:0,ey:-1,up:-1,height:-.5*t}}}var md={fold1:0,fold2:0,brim:0};function hd(e,t,n,r,i,a,o,s){o[s]=e,o[s+1]=t,o[s+2]=0;let c=Wu[n];c.half===`top`&&t>gd&&fd(o,s,i.fold1,r.theta1,a.fold1),c.part===`corner`&&_d(c.half,c.side,e,t)>gd&&fd(o,s,c.side===`right`?i.rightCorners:i.leftCorners,r.theta2,a.fold2),c.part===`band`&&Math.abs(t)-.5>gd&&fd(o,s,c.half===`top`?i.topBrim:i.bottomBrim,r.brim,a.brim)}var gd=1e-12;function _d(e,t,n,r){let i=t===`left`?-n:n;return(e===`top`?i-r:i+r)*Math.SQRT1_2}var vd=e=>e<0?0:e>1?1:e;function yd(e){let t=P;return{theta1:Math.PI*vd(e.q1),theta2:Math.PI*vd(e.q2/t),brim:Math.PI*vd((e.q2-t)/(1-t)),mu:vd(e.q3)}}function bd(e,t,n){let r=vd(n)*ge;return t===1?{...md,fold1:r*Math.sin(e.theta1)}:t===2?{...md,fold2:r*Math.sin(e.theta2)}:t===`brim`?{...md,brim:r*Math.sin(e.brim)}:md}function xd(e,t){let n=yd(e),r=null;return n.mu<=0&&(r=n.theta2<=0&&n.brim<=0?n.theta1>0?1:null:n.brim>0?`brim`:2),{...n,bend:bd(n,r,t)}}function Sd(e,t={}){let n=t.thickness??.002,r=pd(n),i=e.vertexCount,a=new Float64Array(i*3),o=new Float64Array(i*3),s=new Float64Array(i*3),c={theta1:Math.PI,theta2:Math.PI,brim:Math.PI};for(let t=0;t<i;t++){let i=t*3;hd(e.sheet[t*2],e.sheet[t*2+1],e.region[t],c,r,md,a,i),o[i]=a[i],o[i+1]=a[i+1],o[i+2]=a[i+2],id(o,i),s[i]=o[i],s[i+1]=o[i+1],s[i+2]=o[i+2],sd(s,i,e.region[t],n)}let l=new Float64Array(3);return{mesh:e,thickness:n,hat:a,standing:o,boat:s,pose(t,n){if(t.mu>0){for(let e=0;e<i;e++)ud(o,s,e,Math.min(1,t.mu),n,e*3);return}let a=t.bend??md;for(let o=0;o<i;o++)hd(e.sheet[o*2],e.sheet[o*2+1],e.region[o],t,r,a,l,0),n[o*3]=l[0],n[o*3+1]=l[1],n[o*3+2]=l[2]}}}function Cd(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;n[i]+=p,n[i+1]+=m,n[i+2]+=h,n[a]+=p,n[a+1]+=m,n[a+2]+=h,n[o]+=p,n[o+1]+=m,n[o+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2]);t>1e-20?(n[e]/=t,n[e+1]/=t,n[e+2]/=t):(n[e]=0,n[e+1]=0,n[e+2]=1)}}var wd=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
in vec3 normal;
in vec2 uv;
in float aPart;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
#ifdef BOAT_SIDE
uniform vec4 uFrame;
uniform vec4 uSheetLines;
#endif
out vec3 vWorld;
out vec3 vNormal;
out vec2 vUv;
out float vPart;
void main() {
vec4 world = modelMatrix * vec4(position, 1.0);
vWorld = world.xyz;
vNormal = normalize(mat3(modelMatrix) * normal);
vUv = uv;
vPart = aPart;
gl_Position = projectionMatrix * viewMatrix * world;
#ifdef BOAT_SIDE
float pixels = max(SHEET_SIDE_PX * uFrame.x, 1.0) * (1.0 - uSheetLines.y);
float width = max(uFrame.x * FRAME_REFERENCE_WIDTH, 1.0);
float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
gl_Position.xy += vec2(1.0, -aspect) * (2.0 * pixels / width) * gl_Position.w;
#endif
}
`,Td=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in float vPart;
uniform vec3 cameraPosition;
uniform vec4 uLayerRef;
layout(location = 0) out vec4 fragColor;
void main() {
float d = length(vWorld - cameraPosition);
float e = clamp((d - uLayerRef.x) / (2.0 * uLayerRef.y) + 0.5, 0.0, 1.0);
float high = floor(e * 255.0) / 255.0;
float low = fract(e * 255.0);
fragColor = vec4(high, low, 0.0, 1.0);
}
`,Ed={longestSide:1600,halfRangeM:1.5,keyElevationDeg:55,keyBearingDeg:45};function Dd(e,t){let n=e.elements,r=n[0]??1,i=n[2]??0,a=n[4]??0,o=n[6]??-1,s=Math.hypot(r,i)||1;r/=s,i/=s;let c=a*r+o*i;a-=c*r,o-=c*i;let l=Math.hypot(a,o)||1;a/=l,o/=l;let u=Ed.keyBearingDeg*Math.PI/180,d=Ed.keyElevationDeg*Math.PI/180,f=Math.cos(d),p=(a*Math.cos(u)-r*Math.sin(u))*f,m=(o*Math.cos(u)-i*Math.sin(u))*f;return t.set(p,Math.sin(d),m).normalize()}function Od(){let e=new ia(new Uint8Array([255,255,255,255]),1,1);return e.name=`ensulo-layer-map-empty`,e.needsUpdate=!0,e}var kd=class{constructor(){F(this,`uniforms`,void 0),F(this,`target`,void 0),F(this,`material`,void 0),F(this,`scene`,new Rr),F(this,`proxies`,new Map),F(this,`clear`,new Ir),F(this,`empty`,new Ir(1,1,1)),F(this,`centre`,new G),F(this,`eye`,new G),this.target=new Qn(1,1,{format:st,type:Ke,minFilter:Ve,magFilter:Ve,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1}),this.target.texture.name=`ensulo-layer-map`,this.material=new lo({name:`ensulo-layer-map`,glslVersion:pn,vertexShader:wd,fragmentShader:Td,uniforms:{uLayerRef:{value:new J(0,Ed.halfRangeM,0,0)}},side:2,depthTest:!0,depthWrite:!0}),this.uniforms={uLayerMap:{value:this.target.texture},uLayerShape:{value:new J(1,1,0,0)},uLayerKey:{value:new G(0,1,0)}}}resize(e,t){let n=Math.max(1,e),r=Math.max(1,t),i=Math.min(1,Ed.longestSide/Math.max(n,r));this.target.setSize(Math.max(1,Math.round(n*i)),Math.max(1,Math.round(r*i))),this.uniforms.uLayerShape.value.x=1/n,this.uniforms.uLayerShape.value.y=1/r}jobs(e){return[{name:`layer map`,object:this.proxyFor(e),material:this.material}]}render(e,t,n){for(let e of this.proxies.values())e.visible=!1;let r=-1;for(let e of n){if(e===null||!e.visible)continue;let n=this.proxyFor(e);n.matrix.copy(e.matrixWorld),n.matrixWorld.copy(e.matrixWorld),n.visible=!0,r<0&&(this.centre.setFromMatrixPosition(e.matrixWorld),r=this.centre.distanceTo(t.getWorldPosition(this.eye)))}r<0?this.off():(this.material.uniforms.uLayerRef.value.x=r,this.uniforms.uLayerShape.value.z=r,this.uniforms.uLayerShape.value.w=Ed.halfRangeM,Dd(t.matrixWorld,this.uniforms.uLayerKey.value),this.draw(e,t))}off(){this.uniforms.uLayerShape.value.w=0}warm(e,t){for(let e of this.proxies.values())e.visible=!0;this.draw(e,t);for(let e of this.proxies.values())e.visible=!1;this.off()}get bytes(){return this.target.width*this.target.height*6}dispose(){this.target.dispose(),this.material.dispose()}draw(e,t){let n=e.getRenderTarget();e.getClearColor(this.clear);let r=e.getClearAlpha();e.setClearColor(this.empty,1),e.setRenderTarget(this.target),e.clear(!0,!0,!1),e.render(this.scene,t),e.setRenderTarget(n),e.setClearColor(this.clear,r)}proxyFor(e){let t=e.geometry,n=this.proxies.get(t);return n===void 0&&(n=new ta(t,this.material),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.name=`ensulo-layer-caster`,this.proxies.set(t,n),this.scene.add(n)),n}},Ad={fallbackTopElevationDegrees:19,hazeBandDegrees:2.2,hazeOpacity:0,referenceFovYDegrees:38,referenceAspect:16/9};function jd(e){let t=Math.tan(Ad.referenceFovYDegrees*Math.PI/360)*Ad.referenceAspect;return Math.atan(Math.max(0,e)*2*t)}function Md(){return{}}var Nd=.25,Pd=new Set([`paper`,`silhouette`]),Fd=[.2126,.7152,.0722];function Id(e,t){return e.tags?.includes(t)??!1}function Ld(e,t={}){if(!Pd.has(e.material))return!1;if(e.castShadow!==void 0)return e.castShadow;if(Id(e,`ground`)||Id(e,`far`))return!1;let n=t.keyDistance;return n===void 0||!(n>=250)}function Rd(e){return e.receiveShadow===!0}function zd(e,t=Nd){let n=M(e),r=Math.max(1e-4,n[0]*Fd[0]+n[1]*Fd[1]+n[2]*Fd[2]);return[1+(n[0]/r-1)*t,1+(n[1]/r-1)*t,1+(n[2]/r-1)*t]}var Bd={paper:0,silhouette:1,thin:2,emissive:3};function Vd(e,t){return Ld(e,t===void 0?{}:{keyDistance:t})}function Hd(e,t){let[n,,r]=e.transform.position;return Math.hypot(n-t[0],r-t[2])}function Ud(e,t=0,n=Vd(e)){let r=e.sway?.pivot??[0,0],i=e.edge===void 0?null:M(k(e.edge.color));return{id:e.id,pivot:ve(e.transform,r),axis:h(I(e.transform)),material:e.material,edgeColor:i,lineWidth:e.edge?.width??0,sideColor:i,receiveShadow:Rd(e),castShadow:n,group:t,umbel:(e=>e===null?0:Se[e])(ye(e.tags))}}function Wd(e){let t=new Map;return e.map(e=>{if(e.shadowGroup===void 0||e.shadowGroup===``)return 0;let n=t.get(e.shadowGroup);if(n===void 0){if(n=t.size+1,n>255)throw RangeError(`More than 255 shadow groups in one batch.`);t.set(e.shadowGroup,n)}return n})}function Gd(e,t=[]){let n=Math.max(1,e.length),r=new Float32Array(n*5*4),i=(e,t)=>(t*n+e)*4;return e.forEach((e,n)=>{let a=(+!!e.receiveShadow|(e.castShadow?2:0))+e.group*4;r.set([...e.pivot,t[n]??0],i(n,0)),r.set([...e.axis,Bd[e.material]],i(n,1));let o=e.umbel>0?-e.umbel:e.lineWidth;r.set([...e.edgeColor??[-1,-1,-1],o],i(n,2)),r.set([...e.sideColor??[-1,-1,-1],a],i(n,3))}),r}var Kd=class{constructor(e){F(this,`texture`,void 0),F(this,`records`,void 0),F(this,`data`,void 0),this.records=e,this.data=Gd(e);let t=new ia(this.data,Math.max(1,e.length),5,st,Qe);t.magFilter=Ve,t.minFilter=Ve,t.wrapS=ze,t.wrapT=ze,t.generateMipmaps=!1,t.name=`ensulo-card-table`,t.needsUpdate=!0,this.texture=t}setSwayAngles(e){let t=Math.max(1,this.records.length),n=!1;for(let t=0;t<this.records.length;t++){let r=t*4+3,i=e[t]??0;this.data[r]!==i&&(this.data[r]=i,n=!0)}n&&t>0&&(this.texture.needsUpdate=!0)}setLean(e,t){if(e<0||e>=this.records.length)return;let n=(4*Math.max(1,this.records.length)+e)*4;this.data[n]!==t&&(this.data[n]=t,this.texture.needsUpdate=!0)}dispose(){this.texture.dispose()}},qd={width:1024,height:512,cell:256,youngCell:128,mature:4,soft:2,young:4},Jd={mature:{threads:230,from:[2,165],bias:1.15,length:[.3,.42],sideLength:.24,turn:[14,110],turnJitter:14,bendPower:1.8,width:[1.35,.75],alpha:[.6,.4],forks:3,forkLength:.07,forkSpread:24,forkAlpha:.26},young:{threads:120,from:[0,15],length:[1.25,1.6],turn:[2,10],width:[1.3,.8],alpha:[.75,.55]},lightRoot:.25,hub:{rx:.028,ry:.022,bracts:6,bract:.05},softRadius:8};function Yd(e,t){let n=e*t,r=new Float32Array(n);return r.fill(1),{w:e,h:t,clear:r,light:new Float32Array(n),hub:new Float32Array(n),weight:new Float32Array(n),stroke:new Float32Array(n),strokeLight:new Float32Array(n),touched:new Int32Array(n),touchedCount:0}}function Xd(e,t,n,r,i,a,o,s){let c=a+1,l=Math.max(0,Math.floor(Math.min(t,r)-c)),u=Math.min(e.w-1,Math.ceil(Math.max(t,r)+c)),d=Math.max(0,Math.floor(Math.min(n,i)-c)),f=Math.min(e.h-1,Math.ceil(Math.max(n,i)+c)),p=r-t,m=i-n,h=Math.max(p*p+m*m,1e-9);for(let r=d;r<=f;r++){let i=r+.5;for(let c=l;c<=u;c++){let l=c+.5,u=Math.min(1,Math.max(0,((l-t)*p+(i-n)*m)/h)),d=l-(t+p*u),f=i-(n+m*u),g=Math.min(1,Math.max(0,a+.5-Math.sqrt(d*d+f*f)));if(g<=0)continue;let _=g*o,v=r*e.w+c;e.stroke[v]===0&&(e.touched[e.touchedCount++]=v),_>e.stroke[v]&&(e.stroke[v]=_,e.strokeLight[v]=s)}}}function Zd(e,t){for(let n=0;n<e.touchedCount;n++){let r=e.touched[n],i=e.stroke[r];e.clear[r]*=1-i,e.light[r]+=i*e.strokeLight[r],e.hub[r]=e.hub[r]*(1-i)+t*i,e.weight[r]+=i,e.stroke[r]=0}e.touchedCount=0}function Qd(e,t,n,r,i,a,o,s,c,l){let u=r>=0?1:-1,d=Math.max(2,Math.ceil(i/1.5)),f=t,p=n,m=r;for(let t=1;t<=d;t++){let n=t/d;m=u*Math.min(Math.PI*.99,Math.abs(r)+a*n**+o);let h=f+i/d*Math.sin(m),g=p+i/d*Math.cos(m),_=Math.max(0,Math.cos(m)),v=(l+(1-l)*n)*(.6+.4*_),y=(s[0]+(s[1]-s[0])*n)/2,b=c[0]+(c[1]-c[0])*n;Xd(e,f,p,h,g,y,b,v),f=h,p=g}return{x:f,y:p,heading:m}}function $d(e,t){let n=Jd.mature,r=Te.mature,i=e.w/(r.left+r.right),a=r.left*i,o=r.below*i,s=Math.PI/180;for(let r=0;r<n.threads;r++){let c=r%2==0?1:-1,l=t.next()**+n.bias,u=n.from[0]+(n.from[1]-n.from[0])*l,d=u/n.from[1],f=Math.min(1,(u/110)**.9),p=i*(t.range(n.length[0],n.length[1])+n.sideLength*d),m=(n.turn[0]+(n.turn[1]-n.turn[0])*f+t.range(-1,1)*n.turnJitter)*s,h=t.range(.85,1.1),g=Qd(e,a+t.range(-.8,.8),o+t.range(-.8,.8),c*u*s,p,Math.max(0,m),n.bendPower,n.width,n.alpha,Jd.lightRoot*h);Zd(e,0);for(let r=0;r<n.forks;r++){let a=(r-(n.forks-1)/2)*n.forkSpread*s+t.range(-6,6)*s,o=g.heading+a,c=i*n.forkLength*t.range(.6,1.2);Xd(e,g.x,g.y,g.x+Math.sin(o)*c,g.y+Math.cos(o)*c,n.width[1]/2,n.forkAlpha,Math.min(1,h)),Zd(e,0)}}ef(e,a,o,i,t)}function ef(e,t,n,r,i){let{rx:a,ry:o,bracts:s,bract:c}=Jd.hub;for(let i=0;i<=10;i++){let s=i/10-.5,c=a*r*Math.sqrt(Math.max(0,1-4*s*s));Xd(e,t-c,n+s*2*o*r,t+c,n+s*2*o*r,.7,.85,.15)}Zd(e,1);for(let a=0;a<s;a++){let a=i.range(-75,75)*Math.PI/180,o=c*r*i.range(.6,1.1);Xd(e,t,n,t+Math.sin(a)*o,n+Math.cos(a)*o*.8,.9,.75,.2),Zd(e,1)}}function tf(e,t){let n=Jd.young,r=Te.young,i=e.w/(r.left+r.right),a=r.left*i,o=r.below*i,s=Math.PI/180;for(let r=0;r<n.threads;r++){let c=r%2==0?1:-1,l=t.range(n.from[0],n.from[1]),u=i*t.range(n.length[0],n.length[1])*(1-.25*(l/n.from[1])**2);Qd(e,a+t.range(-1,1),o,c*Math.max(.5,l)*s,u,t.range(n.turn[0],n.turn[1])*s,1.5,n.width,n.alpha,Jd.lightRoot),Zd(e,0)}ef(e,a,o,i*.8,t)}function nf(e,t,n,r){let i=new Float32Array(Math.max(t,n)),a=(t,n,a)=>{for(let r=0;r<t;r++)i[r]=e[a+r*n];let o=0;for(let e=-r;e<=r;e++)o+=i[Math.min(t-1,Math.max(0,e))];let s=2*r+1;for(let c=0;c<t;c++)e[a+c*n]=o/s,o+=i[Math.min(t-1,c+r+1)]-i[Math.max(0,c-r)]};for(let e=0;e<n;e++)a(t,1,e*t);for(let e=0;e<t;e++)a(n,t,e)}function rf(e){let t=e.w*e.h,n=new Float32Array(t),r=new Float32Array(t),i=new Float32Array(t);for(let a=0;a<t;a++){let t=1-e.clear[a];n[a]=t;let o=e.weight[a];r[a]=o>0?e.light[a]/o*t:0,i[a]=Math.min(t,e.hub[a])}return[n,r,i]}function af(e,t,n,r,i,a){for(let o=0;o<r;o++)for(let r=0;r<n;r++){let s=o*n+r,c=((a+o)*qd.width+i+r)*4;for(let n=0;n<3;n++)e[c+n]=Math.round(Math.min(1,Math.max(0,t[n][s]))*255);e[c+3]=255}}var of=404,sf=qd.mature+qd.soft+qd.young;function cf(e){let{width:t,height:n}=qd;return{out:new Uint8Array(t*n*4),rng:v(e,`umbel-atlas`),matures:[],next:0}}function lf(e){let{cell:t,youngCell:n}=qd,r=e.next++;if(r<qd.mature){let n=Yd(t,t);$d(n,e.rng.fork(`mature`,r));let i=rf(n);e.matures.push(i),af(e.out,i,t,t,r*t,t)}else if(r<qd.mature+qd.soft){let n=r-qd.mature,i=e.matures[n].map(e=>{let n=e.slice();for(let e=0;e<3;e++)nf(n,t,t,Jd.softRadius);return n});af(e.out,i,t,t,n*t,0)}else{let i=r-qd.mature-qd.soft,a=Yd(n,t);tf(a,e.rng.fork(`young`,i)),af(e.out,rf(a),n,t,qd.soft*t+i*n,0)}return e.next>=sf}var uf=null;function df(){return ff!==null||(uf??=cf(of),uf.next>=sf||lf(uf))}var ff=null;function pf(){if(ff!==null)return ff;for(uf??=cf(of);uf.next<sf;)lf(uf);let e=new ia(uf.out,qd.width,qd.height);return e.colorSpace=``,e.magFilter=B,e.minFilter=Ge,e.generateMipmaps=!0,e.name=`ensulo-umbel-atlas`,e.needsUpdate=!0,ff=e,e}var mf={fibreTile:.36,formationTile:2.4,albedo:.03,fibreWeight:.6,formationWeight:.4,warp:.35,normal:.05,cockle:.12},hf={widthPx:1.5,minDevicePx:1,maxWidthPx:4,softPx:.6,factor:[.82,.76,.65]},gf={offset:[.032,.0107]},_f={power:4,gain:.85,rimWidthPx:2,rimFacingFrom:.55,rimLiftLight:12,rimLiftDark:15,rimLightFrom:60,rimLightTo:90,haloGlowPower:1,haloGlowLean:.5},vf={paper:{body:.35,rim:1,rimWhite:.3,line:1,haloGlow:0,flat:!1,emissive:0},silhouette:{body:0,rim:.4,rimWhite:.2,line:.6,haloGlow:0,flat:!0,emissive:0},thin:{body:.8,rim:0,rimWhite:.25,line:0,haloGlow:15,flat:!1,emissive:0},emissive:{body:0,rim:0,rimWhite:0,line:0,haloGlow:0,flat:!0,emissive:1}},yf={distance:1500,max:.82,heightScale:12,waterDensity:1.5,clearMax:.35},bf={shade:.55,lit:1.2,hubMix:.6,density:1.6,softDensity:5,hub:p.greatRift},xf={body:N[`CS-banks`].tints.papyrusDome,under:N[`CS-banks`].tints.papyrusDomeUnder,top:N[`CS-banks`].tints.papyrusDomeTop,hub:N[`CS-banks`].tints.papyrusDomeHub,hubMix:.6,contrast:.3},Sf=`precision highp float;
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
uniform vec3 uHazeColor;
uniform vec4 uVeil;
float veilCover(float distance) {
return uVeil.x * smoothstep(uVeil.y, uVeil.z, distance);
}
uniform sampler2D uSkyRamp;
uniform sampler2D uSunHaloRamp;
uniform vec4 uSkyShape;
uniform vec3 uSunDirection;
uniform vec3 uSunDisc;
uniform vec3 uSunHalo;
uniform vec4 uSunShape;
vec3 skyColor(vec3 dir, float withDisc) {
float horizontal = max(length(dir.xz), 1e-4);
float tanElevation = max(dir.y, 0.0) / horizontal;
float u = 1.0 - saturate(tanElevation / uSkyShape.x);
vec3 col = texture(uSkyRamp, vec2(u, 0.5)).rgb;
float haze = (1.0 - smoothstep(0.0, uSkyShape.y, tanElevation)) * uSkyShape.z;
col = mix(col, uHazeColor, haze);
if (uSunShape.w > 0.5) {
float cosAngle = dot(dir, uSunDirection);
float angle = acos(clamp(cosAngle, -1.0, 1.0));
vec4 halo = texture(uSunHaloRamp, vec2(saturate(angle / uSunShape.y), 0.5));
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(halo.rgb), halo.a));
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
float disc = smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle) * uSunShape.z;
col = mix(col, uSunDisc, disc * withDisc);
}
return col;
}
float sunDiscCover(vec3 dir) {
if (uSunShape.w < 0.5 || uSunShape.z < 0.5) return 0.0;
float cosAngle = dot(dir, uSunDirection);
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
return smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle);
}
uniform vec3 uKeyDirection;
uniform vec3 uShadowDirection;
uniform vec3 uKeyColor;
uniform vec3 uFillSky;
uniform vec3 uFillGround;
uniform vec3 uShadowFilter;
uniform vec4 uRig;
uniform vec3 uKeyframeEye;
uniform vec3 uFogEye;
uniform vec3 uReferenceNormal;
uniform vec4 uFrame;
vec3 hemisphere(vec3 n) {
return mix(uFillGround, uFillSky, 0.5 + 0.5 * n.y);
}
float keyDiffuse(vec3 n) {
return saturate((dot(n, uKeyDirection) + uRig.x) / (1.0 + uRig.x));
}
vec3 shadowMultiplier(float coverage) {
return mix(vec3(1.0), uShadowFilter, saturate(coverage));
}
#if defined(SHADOW_DROP)
uniform highp sampler2DShadow uShadowMap;
uniform highp sampler2D uShadowGroups;
uniform vec4 uShadowFade;
uniform vec4 uDropFrame;
uniform vec4 uDropShape;
uniform vec2 uDropKernel[DROP_MAX_TAPS];
uniform int uDropTaps;
float sameKey(float casterKey, float receiverKey) {
return 1.0 - step(0.5, abs(casterKey - receiverKey));
}
float shadowDistanceFade(float distanceToEye) {
return saturate((uShadowFade.x - distanceToEye) / max(uShadowFade.y, 1e-3));
}
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
if (uShadowFade.z < 0.5 || uDropTaps <= 0) return 0.0;
vec2 centre = (gl_FragCoord.xy + uDropShape.xy) * uDropFrame.xy;
vec2 radius = uDropShape.z * uDropFrame.xy;
float reference = gl_FragCoord.z - uDropShape.w;
float shade = 0.0;
for (int i = 0; i < DROP_MAX_TAPS; i++) {
if (i >= uDropTaps) break;
vec2 uv = centre + uDropKernel[i] * radius;
float tap = textureLod(uShadowMap, vec3(uv, reference), 0.0);
highp vec4 caster = textureLod(uShadowGroups, uv, 0.0);
float key = floor(caster.r * 255.0 + 0.5) * 256.0 + floor(caster.g * 255.0 + 0.5);
shade += (1.0 - tap) * (1.0 - sameKey(key, receiverKey));
}
return shade / float(uDropTaps) * shadowDistanceFade(distanceToEye);
}
#elif defined(SHADOW_MAP)
uniform highp sampler2DShadow uShadowMap;
uniform highp sampler2D uShadowGroups;
uniform vec4 uShadowFade;
const vec2 SHADOW_KERNEL[SHADOW_TAPS] = vec2[SHADOW_TAPS](SHADOW_KERNEL_VALUES);
float sameKey(float casterKey, float receiverKey) {
return 1.0 - step(0.5, abs(casterKey - receiverKey));
}
float shadowDistanceFade(float distanceToEye) {
return saturate((uShadowFade.x - distanceToEye) / max(uShadowFade.y, 1e-3)) * uShadowFade.z;
}
#ifdef SHADOW_SCREEN
uniform vec4 uDropFrame;
uniform vec4 uDropShape;
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
vec2 centre = (gl_FragCoord.xy + uDropShape.xy) * uDropFrame.xy;
vec2 radius = uDropShape.z * uDropFrame.xy;
float reference = gl_FragCoord.z - uDropShape.w;
float shade = 0.0;
for (int i = 0; i < SHADOW_TAPS; i++) {
vec2 uv = centre + SHADOW_KERNEL[i] * radius;
float tap = textureLod(uShadowMap, vec3(uv, reference), 0.0);
highp vec4 caster = textureLod(uShadowGroups, uv, 0.0);
float key = floor(caster.r * 255.0 + 0.5) * 256.0 + floor(caster.g * 255.0 + 0.5);
shade += (1.0 - tap) * (1.0 - sameKey(key, receiverKey));
}
return shade / float(SHADOW_TAPS) * shadowDistanceFade(distanceToEye);
}
#else
uniform highp mat4 uShadowMatrix;
uniform vec4 uShadowParams;
uniform vec4 uShadowSoft;
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
vec3 p = worldPos + lightNormal * uShadowParams.z;
vec3 s = (uShadowMatrix * vec4(p, 1.0)).xyz;
float inside = step(0.0, s.x) * step(s.x, 1.0) * step(0.0, s.y) * step(s.y, 1.0) * step(s.z, 1.0);
float reference = s.z - uShadowParams.w;
vec2 radius = max(uShadowSoft.x * distanceToEye, uShadowSoft.y) * uShadowParams.xy;
float shade = 0.0;
for (int i = 0; i < SHADOW_TAPS; i++) {
vec2 uv = s.xy + SHADOW_KERNEL[i] * radius;
float tap = textureLod(uShadowMap, vec3(uv, reference), 0.0);
float casterGroup = floor(textureLod(uShadowGroups, uv, 0.0).r * 255.0 + 0.5);
shade += (1.0 - tap) * (1.0 - sameKey(casterGroup, receiverKey));
}
return shade / float(SHADOW_TAPS) * shadowDistanceFade(distanceToEye) * inside;
}
#endif
#else
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
return 0.0;
}
#endif
uniform sampler2D uNoise;
uniform vec4 uGrain;
uniform vec4 uGrainMix;
float paperGrain(vec2 uvM, int card, out vec2 slope) {
vec2 offset = fract(float(card) * vec2(0.6180339, 0.4142136));
vec4 formation = texture(uNoise, uvM / uGrain.y + offset);
vec2 warp = (formation.gb - 0.5) * uGrainMix.z;
vec4 fibre = texture(uNoise, uvM / uGrain.x + warp + offset.yx);
slope = (fibre.gb - 0.5) * uGrain.w + (formation.gb - 0.5) * uGrainMix.w;
float value = (fibre.a - 0.5) * uGrainMix.x + (formation.r - 0.5) * uGrainMix.y;
return value * 2.0 * uGrain.z;
}
float lstarOf(float y) {
return y > 0.008856 ? 116.0 * pow(y, 1.0 / 3.0) - 16.0 : 903.3 * y;
}
float luminanceOfLstar(float l) {
return l > 8.0 ? pow((l + 16.0) / 116.0, 3.0) : l / 903.3;
}
vec3 liftLstar(vec3 color, float deltaL, vec3 toward, float lean, vec3 cap) {
float y = max(luminance(color), 1e-5);
float target = min(lstarOf(y) + deltaL, lstarOf(luminance(cap)));
float yTarget = luminanceOfLstar(max(target, lstarOf(y)));
vec3 brighter = color * (yTarget / y);
vec3 tinted = toward * (yTarget / max(luminance(toward), 1e-5));
return min(mix(brighter, tinted, lean), max(cap, color));
}
uniform vec3 uBacklightColor;
uniform vec4 uBacklight;
uniform vec4 uRim;
uniform vec4 uHaloGlow;
uniform vec3 uSunScreen;
float sunBehind(vec3 toEye) {
return pow(saturate(dot(toEye, -uSunDirection)), uBacklight.x);
}
float sunThrough(vec3 n) {
return saturate(-dot(n, uSunDirection));
}
float sunFacing(vec2 outward) {
if (uSunScreen.z < 0.5) return 0.5;
vec2 toSun = uSunScreen.xy - gl_FragCoord.xy;
return 0.5 + 0.5 * dot(outward, toSun / max(length(toSun), 1e-3));
}
float rimFacing(float facing) {
return smoothstep(uBacklight.w, mix(uBacklight.w, 1.0, 0.6), facing);
}
vec3 applyRim(vec3 color, float amount, float lean) {
float light = smoothstep(uRim.z, uRim.w, lstarOf(luminance(color)));
float deltaL = mix(uRim.y, uRim.x, light);
vec3 toward = mix(uBacklightColor, uSunDisc, light);
return mix(color, liftLstar(color, deltaL, toward, lean, uSunDisc), saturate(amount));
}
float haloAmount(vec3 rayDirection) {
if (uSunShape.w < 0.5) return 0.0;
float angle = acos(clamp(dot(rayDirection, uSunDirection), -1.0, 1.0));
return pow(saturate(1.0 - angle / max(uSunShape.y, 1e-4)), uHaloGlow.x);
}
vec3 paperLight(vec3 n, vec3 toEye, float body, float transmit) {
vec3 light = hemisphere(n) + uKeyColor * keyDiffuse(n);
light += uKeyColor * (body * sunBehind(toEye) * sunThrough(n) * uBacklight.y * transmit);
return light;
}
vec3 relativeLight(vec3 shading, vec3 cardNormal, vec3 toEye, vec3 worldPos, float body, float transmit) {
vec3 toKeyframe = normalize(uKeyframeEye - worldPos);
vec3 here = paperLight(shading, toEye, body, transmit);
vec3 keyframe = paperLight(cardNormal, toKeyframe, body, 1.0);
return here / max(keyframe, vec3(1e-4));
}
vec3 bandedLight(vec3 n, vec3 cardNormal, vec3 worldPos, float body) {
vec3 toKeyframe = normalize(uKeyframeEye - worldPos);
float here = luminance(paperLight(n, toKeyframe, body, 1.0));
float keyframe = luminance(paperLight(cardNormal, toKeyframe, body, 1.0));
float r = here / max(keyframe, 1e-4);
return vec3(r < 0.6 ? 0.42 : r < 0.88 ? 0.63 : r < 1.1 ? 1.0 : 1.17);
}
uniform vec4 uAerial;
uniform vec4 uAerialLimits;
float hazeCover(float distance, float height) {
float density = mix(uAerial.w, 1.0, saturate(height / max(uAerial.z, 1e-3)));
return (1.0 - exp(-distance * density / max(uAerial.x, 1e-3))) * uAerial.y;
}
vec3 aerialPerspective(vec3 col, vec3 worldPos, vec3 rayDirection, float distance) {
float keyframeDistance = length(worldPos - uFogEye);
float amount = hazeCover(distance, worldPos.y) - hazeCover(keyframeDistance, worldPos.y);
amount = max(clamp(amount, -uAerialLimits.x, 1.0), veilCover(distance));
return mix(col, skyColor(rayDirection, 0.0), amount);
}
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in float vAt;
flat in vec4 vTriA;
flat in vec2 vTriC;
flat in int vCutFlags;
flat in int vCard;
flat in int vFace;
flat in int vStock;
flat in vec3 vCardNormal;
flat in vec4 vEdgeColor;
flat in vec4 vSideColor;
#define CUT_NONE 1.0e4
#define CUT_EDGE_AB 1
#define CUT_EDGE_BC 2
#define CUT_EDGE_CA 4
#define CUT_POINT_A 8
#define CUT_POINT_B 16
#define CUT_POINT_C 32
float segmentDistance(vec2 p, vec2 a, vec2 b) {
vec2 ab = b - a;
float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-12), 0.0, 1.0);
return length(p - (a + ab * t));
}
float cutDistance(vec2 p) {
vec2 a = vTriA.xy;
vec2 b = vTriA.zw;
vec2 c = vTriC;
float d = CUT_NONE;
if ((vCutFlags & CUT_EDGE_AB) != 0) d = min(d, segmentDistance(p, a, b));
if ((vCutFlags & CUT_EDGE_BC) != 0) d = min(d, segmentDistance(p, b, c));
if ((vCutFlags & CUT_EDGE_CA) != 0) d = min(d, segmentDistance(p, c, a));
if ((vCutFlags & CUT_POINT_A) != 0) d = min(d, length(p - a));
if ((vCutFlags & CUT_POINT_B) != 0) d = min(d, length(p - b));
if ((vCutFlags & CUT_POINT_C) != 0) d = min(d, length(p - c));
return d;
}
uniform sampler2D uUmbelAtlas;
uniform vec4 uUmbel;
uniform vec3 uUmbelHub;
uniform vec3 uUmbelDomeUnder;
uniform vec4 uUmbelDomeTop;
uniform vec3 uUmbelDomeHub;
uniform float uUmbelSoftDensity;
const vec2 UMBEL_ATLAS_TEXELS = vec2(1024.0, 512.0);
const float UMBEL_YOUNG_ASPECT = 0.75;
#define UMBEL_SOFT 2
#define UMBEL_DOME 3
int umbelKind(float rowTwoAlpha) {
return rowTwoAlpha < -0.5 ? int(-rowTwoAlpha + 0.5) : 0;
}
uint umbelHash(vec2 corner) {
uvec2 q = uvec2(ivec2(floor(corner * 256.0)) + ivec2(1 << 20));
uint h = q.x * 0x9E3779B9u ^ q.y;
h ^= h >> 16;
h *= 0x7feb352du;
h ^= h >> 15;
h *= 0x846ca68bu;
h ^= h >> 16;
return h;
}
vec4 umbelTexel(int kind, vec2 uv, vec4 triA, vec2 triC) {
vec2 lo = min(min(triA.xy, triA.zw), triC);
vec2 hi = max(max(triA.xy, triA.zw), triC);
vec2 size = max(hi - lo, vec2(1e-6));
vec2 q = (uv - lo) / size;
uint h = umbelHash(lo);
float flip = float(h & 1u);
q.x = mix(q.x, 1.0 - q.x, flip);
bool young = size.x < UMBEL_YOUNG_ASPECT * size.y;
float pick = float((h >> 1) & 3u);
vec2 cellSize = young ? vec2(128.0, 256.0) : vec2(256.0);
vec2 origin = young
? vec2(512.0 + 128.0 * pick, 0.0)
: (kind == UMBEL_SOFT ? vec2(256.0 * mod(pick, 2.0), 0.0) : vec2(256.0 * pick, 256.0));
vec2 inside = clamp(q * cellSize, vec2(0.5), cellSize - 0.5);
vec2 st = (origin + inside) / UMBEL_ATLAS_TEXELS;
vec2 raw = (origin + q * cellSize) / UMBEL_ATLAS_TEXELS;
return textureGrad(uUmbelAtlas, st, dFdx(raw), dFdy(raw));
}
vec3 umbelAlbedo(int kind, vec3 fill, vec4 texel) {
float cover = max(texel.r, 1e-3);
float light = saturate(texel.g / cover);
float hub = saturate(texel.b / cover);
bool dome = kind == UMBEL_DOME;
vec3 under = dome ? uUmbelDomeUnder : vec3(uUmbel.x);
vec3 top = dome ? uUmbelDomeTop.xyz : vec3(uUmbel.y);
vec3 tone = fill * mix(under, top, light);
vec3 hubbed = mix(tone, dome ? uUmbelDomeHub : uUmbelHub, hub * (dome ? uUmbelDomeTop.w : uUmbel.z));
return kind == UMBEL_SOFT ? fill : hubbed;
}
float umbelCoverage(int kind, vec4 texel) {
float gain = kind == UMBEL_SOFT ? uUmbelSoftDensity : uUmbel.w;
return 1.0 - pow(1.0 - saturate(texel.r), gain);
}
uniform vec3 cameraPosition;
uniform sampler2D uFillRamp;
uniform sampler2D uFillRampTo;
uniform float uLookWeight;
uniform float uFillRows;
uniform float uKeyBase;
uniform vec4 uBloom;
uniform vec4 uLanternLight;
uniform vec3 uLanternColor;
uniform vec3 uLanternScreen;
uniform vec4 uLanternRim;
uniform vec4 uStock[4];
uniform vec4 uStockTone[4];
uniform vec4 uEdge;
uniform vec3 uLineFactor;
#ifdef PAPER_TRANSLUCENT
uniform float uAlphaScale;
#endif
#ifdef PAPER_HIGHLIGHT
uniform sampler2D uCardScenes;
uniform vec2 uHighlight;
#endif
layout(location = 0) out vec4 fragColor;
#define FACE_SIDE 1
#define CARD_FLAG_RECEIVE 1
#define CARD_FLAG_CAST 2
#define CARD_GROUP_STEP 4.0
#define CARD_KEY_BASE 256.0
vec3 cutColor(vec3 fill) {
return srgbToLinear(linearToSrgb(fill) * uLineFactor);
}
void main() {
vec4 stock = uStock[vStock];
vec4 tone = uStockTone[vStock];
bool side = vFace == FACE_SIDE;
vec3 ray = vWorld - cameraPosition;
float eyeDistance = max(length(ray), 1e-4);
vec3 rayDirection = ray / eyeDistance;
vec3 toEye = -rayDirection;
float flags = vSideColor.w;
float group = floor(flags / CARD_GROUP_STEP);
float cutMetres = side ? 0.0 : cutDistance(vUv);
vec2 cutGradient = vec2(dFdx(cutMetres), dFdy(cutMetres));
float metresPerPixel = max(length(cutGradient), 1e-7);
float cutPixels = cutMetres / metresPerPixel;
float facing = sunFacing(-cutGradient / metresPerPixel);
vec2 fillUv = vec2(vAt, (float(vCard) + 0.5) / uFillRows);
vec4 fillFrom = texture(uFillRamp, fillUv);
vec4 fillTo = texture(uFillRampTo, fillUv);
vec3 albedo = mix(fillFrom.rgb, fillTo.rgb, uLookWeight);
int umbel = umbelKind(vEdgeColor.w);
float notUmbel = umbel > 0 ? 0.0 : 1.0;
#ifdef PAPER_TRANSLUCENT
vec4 umbelCell = umbelTexel(umbel, vUv, vTriA, vTriC);
if (umbel > 0) albedo = umbelAlbedo(umbel, albedo, umbelCell);
#endif
vec2 slope = vec2(0.0);
float grain = 0.0;
#ifdef PAPER_GRAIN
grain = paperGrain(vUv, vCard, slope);
#endif
float transmit = 0.0;
#ifdef PAPER_BACKLIGHT
transmit = 1.0;
#endif
float rimWidth = max(uBacklight.z * uFrame.x, 1.0);
float rimBand = side ? 0.0 : 1.0 - smoothstep(rimWidth - uEdge.w, rimWidth + uEdge.w, cutPixels);
float rim = rimBand * rimFacing(facing) * stock.y * transmit * notUmbel;
vec3 base;
if (side) {
base = (vSideColor.r >= 0.0 ? vSideColor.rgb : cutColor(albedo)) * (1.0 + grain);
} else {
base = albedo * (1.0 + grain);
#ifdef PAPER_EDGE
vec3 lineColor = vEdgeColor.r >= 0.0 ? vEdgeColor.rgb : cutColor(albedo);
float widthPixels = clamp(
max(uEdge.x * uFrame.x, vEdgeColor.w / metresPerPixel),
uEdge.y,
max(uEdge.z * uFrame.x, uEdge.y)
);
float line = 1.0 - smoothstep(widthPixels - uEdge.w, widthPixels + uEdge.w, cutPixels);
line *= tone.y * (1.0 - rimFacing(facing) * transmit) * notUmbel;
base = mix(base, lineColor * (1.0 + grain), line);
#endif
}
float frontSide = gl_FrontFacing ? 1.0 : -1.0;
vec3 cardNormal = normalize(vCardNormal) * frontSide;
vec3 n = stock.z > 0.5 ? cardNormal : normalize(vNormal) * frontSide;
vec3 shading = n;
#ifdef PAPER_GRAIN
if (stock.z < 0.5) {
vec3 tangent = normalize(cross(abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), n));
vec3 bitangent = cross(n, tangent);
shading = normalize(n + tangent * slope.x + bitangent * slope.y);
}
#endif
#ifdef PAPER_BANDS
vec3 color = base * bandedLight(n, cardNormal, vWorld, stock.x);
rim = 0.0;
#else
vec3 color = base * relativeLight(shading, cardNormal, toEye, vWorld, stock.x, transmit);
#endif
float halo = haloAmount(rayDirection) * transmit * step(1e-4, tone.z);
color = liftLstar(color, tone.z * halo, uBacklightColor, uHaloGlow.y * halo, uSunDisc);
vec3 towardShadowLight = dot(n, uShadowDirection) >= 0.0 ? n : -n;
float shadowKey = uKeyBase + (group > 0.5 ? group : CARD_KEY_BASE + float(vCard));
float coverage = shadowCoverage(vWorld, towardShadowLight, eyeDistance, shadowKey);
if ((int(flags + 0.5) & CARD_FLAG_RECEIVE) == 0) coverage = 0.0;
#ifdef PAPER_BANDS
coverage = smoothstep(0.42, 0.58, coverage);
#endif
color *= shadowMultiplier(coverage);
color = applyRim(color, rim * (1.0 - coverage), tone.x);
if (uLanternLight.w > 0.0) {
vec3 toLantern = uLanternLight.xyz - vWorld;
float lanternDistance = max(length(toLantern), 1e-3);
float reach = saturate(1.0 - lanternDistance / uLanternLight.w);
if (uLanternRim.w > 0.5) {
float stepped = reach * uLanternRim.w;
float whole = floor(stepped);
reach = (whole + smoothstep(0.0, max(fwidth(stepped), 1e-4), stepped - whole)) / uLanternRim.w;
} else {
reach *= reach;
}
float facingLight = (dot(n, toLantern / lanternDistance) + uLanternRim.z) / (1.0 + uLanternRim.z);
vec3 takes = uLanternRim.w > 0.5 ? albedo + vec3(0.05) : albedo;
color += takes * uLanternColor * reach * saturate(facingLight) * (1.0 - 0.5 * coverage);
if (!side && uLanternScreen.z > 0.5) {
vec2 toward = uLanternScreen.xy - gl_FragCoord.xy;
float faces = 0.5 + 0.5 * dot(-cutGradient / metresPerPixel, toward / max(length(toward), 1e-3));
float bandWidth = max(uLanternRim.y * uFrame.x, 1.0);
float band = 1.0 - smoothstep(bandWidth - uEdge.w, bandWidth + uEdge.w, cutPixels);
float lanternRim = band * smoothstep(0.55, 0.85, faces) * reach;
vec3 warm = uLanternColor / max(luminance(uLanternColor), 1e-4);
color = mix(color, liftLstar(color, uLanternRim.x, warm, 0.6, max(warm, color)), saturate(lanternRim));
}
}
float bloom = 0.0;
if (stock.w > 0.0) {
color = base * stock.w;
bloom = uBloom.x;
}
#ifdef PAPER_HIGHLIGHT
float scene = floor(texelFetch(uCardScenes, ivec2(vCard, 0), 0).r * 255.0 + 0.5);
float lit = step(0.5, uHighlight.x) * (1.0 - step(0.5, abs(scene - uHighlight.x)));
color *= 1.0 + uHighlight.y * lit;
#endif
#ifdef PAPER_AERIAL
color = aerialPerspective(color, vWorld, rayDirection, eyeDistance);
#else
color = mix(color, skyColor(rayDirection, 0.0), veilCover(eyeDistance));
#endif
#ifdef PAPER_MASK_CASTERS
color = vec3((int(flags + 0.5) & CARD_FLAG_CAST) != 0 ? 1.0 : 0.0);
#endif
#ifdef PAPER_TRANSLUCENT
float fillCoverage = saturate(mix(fillFrom.a, fillTo.a, uLookWeight) * uAlphaScale);
if (umbel > 0) fillCoverage *= umbelCoverage(umbel, umbelCell);
fragColor = vec4(sceneOutputBloom(color, 0.0).rgb, fillCoverage);
#else
fragColor = sceneOutputBloom(color, bloom);
#endif
}
`,Cf=`precision highp float;
precision highp int;
precision mediump sampler2D;
uniform highp sampler2D uCardTable;
vec4 cardTexel(int card, int row) {
return texelFetch(uCardTable, ivec2(card, row), 0);
}
vec3 rotateAbout(vec3 v, vec3 k, float angle) {
float c = cos(angle);
float s = sin(angle);
return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}
vec3 leanAxis(vec3 cardNormal) {
return normalize(cross(vec3(0.0, 1.0, 0.0), cardNormal));
}
void swayCard(int card, inout vec3 position, inout vec3 normal) {
vec4 pivotAngle = cardTexel(card, 0);
if (pivotAngle.w != 0.0) {
vec3 axis = cardTexel(card, 1).xyz;
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, axis, pivotAngle.w);
normal = rotateAbout(normal, axis, pivotAngle.w);
}
float lean = cardTexel(card, 4).x;
if (lean != 0.0) {
vec3 hinge = leanAxis(cardTexel(card, 1).xyz);
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, hinge, -lean);
normal = rotateAbout(normal, hinge, -lean);
if (lean > 1.55) position.y -= 50.0;
}
}
vec3 cardNormalNow(int card) {
vec3 axis = cardTexel(card, 1).xyz;
float lean = cardTexel(card, 4).x;
return lean != 0.0 ? rotateAbout(axis, leanAxis(axis), -lean) : axis;
}
in vec3 position;
in vec3 normal;
in vec2 uv;
in vec4 aTriA;
in vec4 aTriB;
in vec2 aCard;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
#define FACE_SOLID 2
out vec3 vWorld;
out vec3 vNormal;
out vec2 vUv;
out float vAt;
flat out vec4 vTriA;
flat out vec2 vTriC;
flat out int vCutFlags;
flat out int vCard;
flat out int vFace;
flat out int vStock;
flat out vec3 vCardNormal;
flat out vec4 vEdgeColor;
flat out vec4 vSideColor;
void main() {
int card = int(aCard.x + 0.5);
vec3 p = position;
vec3 n = normal;
swayCard(card, p, n);
mat3 turn = mat3(modelMatrix);
p = (modelMatrix * vec4(p, 1.0)).xyz;
n = normalize(turn * n);
vWorld = p;
vNormal = n;
vUv = uv;
vAt = aTriB.w;
vTriA = aTriA;
vTriC = aTriB.xy;
vCutFlags = int(aTriB.z + 0.5);
vCard = card;
vFace = int(aCard.y + 0.5);
vec4 axisStock = cardTexel(card, 1);
vStock = int(axisStock.w + 0.5);
vCardNormal = vFace == FACE_SOLID ? n : normalize(turn * cardNormalNow(card));
vEdgeColor = cardTexel(card, 2);
vSideColor = cardTexel(card, 3);
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
#ifndef PAPER_TRANSLUCENT
if (vEdgeColor.w < -0.5) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
#endif
}
`,wf={grain:!0,edge:!0,backlight:!0,aerial:!0},Tf={grain:!1,edge:!1,backlight:!0,aerial:!0,bands:!0};function Ef(){return{uLanternLight:{value:new J(0,0,0,0)},uLanternColor:{value:new G},uLanternScreen:{value:new G},uLanternRim:{value:new J}}}function Df(e){let t=M(xf.body),n=M(e),r=xf.contrast;return[1+(n[0]/t[0]-1)*r,1+(n[1]/t[1]-1)*r,1+(n[2]/t[2]-1)*r]}function Of(){let e=Object.keys(Bd).sort((e,t)=>Bd[e]-Bd[t]).map(e=>vf[e]),[t,n,r]=hf.factor;return{uGrain:{value:new J(mf.fibreTile,mf.formationTile,mf.albedo,mf.normal)},uGrainMix:{value:new J(mf.fibreWeight,mf.formationWeight,mf.warp,mf.cockle)},uEdge:{value:new J(hf.widthPx,hf.minDevicePx,hf.maxWidthPx,hf.softPx)},uLineFactor:{value:new G(t,n,r)},uStock:{value:e.map(e=>new J(e.body,e.rim,+!!e.flat,e.emissive))},uStockTone:{value:e.map(e=>new J(e.rimWhite,e.line,e.haloGlow,0))},uBacklight:{value:new J(_f.power,_f.gain,_f.rimWidthPx,_f.rimFacingFrom)},uRim:{value:new J(_f.rimLiftLight,_f.rimLiftDark,_f.rimLightFrom,_f.rimLightTo)},uHaloGlow:{value:new J(_f.haloGlowPower,_f.haloGlowLean,0,0)},uAerial:{value:new J(yf.distance,yf.max,yf.heightScale,yf.waterDensity)},uAerialLimits:{value:new J(yf.clearMax,0,0,0)},uUmbel:{value:new J(bf.shade,bf.lit,bf.hubMix,bf.density)},uUmbelHub:{value:new G(...M(bf.hub))},uUmbelDomeUnder:{value:new G(...Df(xf.under))},uUmbelDomeTop:{value:new J(...Df(xf.top),xf.hubMix)},uUmbelDomeHub:{value:new G(...M(xf.hub))},uUmbelSoftDensity:{value:bf.softDensity}}}function kf(e){let t={};return e.grain&&(t.PAPER_GRAIN=``),e.edge&&(t.PAPER_EDGE=``),e.backlight&&(t.PAPER_BACKLIGHT=``),e.aerial&&(t.PAPER_AERIAL=``),e.maskCasters===!0&&(t.PAPER_MASK_CASTERS=``),e.bands===!0&&(t.PAPER_BANDS=``),t}function Af(e){let t=e.features??wf,n=e.translucent,r=e.highlight,i=new lo({name:n===void 0?`ensulo-paper`:`ensulo-paper-translucent`,glslVersion:pn,vertexShader:Cf,fragmentShader:Sf,defines:{...Md(),...kf(t),...e.shadow?.defines??{},...e.sceneDefines,...n===void 0?{}:{PAPER_TRANSLUCENT:``},...r===void 0?{}:{PAPER_HIGHLIGHT:``}},uniforms:{...e.sky,...e.rig,...e.shadow?.uniforms??{},...Of(),...e.lantern??Ef(),uCardTable:{value:e.cardTable},uFillRamp:{value:e.fills},uFillRampTo:{value:e.fills},uLookWeight:{value:0},uFillRows:{value:e.fillRows},uNoise:{value:e.noise},uKeyBase:{value:e.keyBase??0},uBloom:e.bloom??{value:new J},...n===void 0?{}:{uAlphaScale:n.alphaScale,uUmbelAtlas:{value:pf()}},...r===void 0?{}:{uCardScenes:r.cardScenes,uHighlight:r.lit}},side:2});return n!==void 0&&(i.transparent=!0,i.depthWrite=!1,i.forceSinglePass=!0,i.blending=5,i.blendEquation=100,i.blendSrc=204,i.blendDst=205,i.blendEquationAlpha=100,i.blendSrcAlpha=200,i.blendDstAlpha=205),i}function jf(){return{alphaScale:{value:1}}}function Mf(e){return{cardScenes:{value:e},lit:{value:new W(0,0)}}}function Nf(e){if(!Number.isFinite(e))throw RangeError(`Not a finite number: ${String(e)}`);let t=String(e);return/[.e]/.test(t)?t:`${t}.0`}function Pf(e,t){return`vec2(${Nf(e)}, ${Nf(t)})`}function Ff(e,t,n){return`vec3(${Nf(e)}, ${Nf(t)}, ${Nf(n)})`}var If=1600;function Lf(e,t){e.set(t[0],t[1],t[2])}function Rf(e,t,n){let r={uKeyDirection:{value:new G(0,1,0)},uShadowDirection:{value:new G(0,1,0)},uKeyColor:{value:new G},uFillSky:{value:new G},uFillGround:{value:new G},uShadowFilter:{value:new G(1,1,1)},uRig:{value:new J},uBacklightColor:{value:new G},uReferenceNormal:{value:new G(0,0,1)},uKeyframeEye:{value:new G},uFogEye:{value:new G},uSunScreen:{value:new G},uFrame:{value:new J(1,1,0,0)}};return zf(r,e,t,n),r}function zf(e,t,n,r){Lf(e.uKeyDirection.value,t.keyDirection),Lf(e.uShadowDirection.value,t.shadowDirection),Lf(e.uKeyColor.value,t.keyColor),Lf(e.uFillSky.value,t.fillSky),Lf(e.uFillGround.value,t.fillGround),Lf(e.uShadowFilter.value,t.shadowFilter),e.uRig.value.set(n,0,0,0),Lf(e.uBacklightColor.value,t.backlightColor),Lf(e.uReferenceNormal.value,t.referenceNormal),Lf(e.uKeyframeEye.value,r),Lf(e.uFogEye.value,r)}var Bf=new G;function Vf(e,t,n,r,i){Bf.set(t[0],t[1],t[2]).multiplyScalar(1e3),Bf.add(n.position),Bf.applyMatrix4(n.matrixWorldInverse);let a=Bf.z<0;Bf.applyMatrix4(n.projectionMatrix),e.uSunScreen.value.set((Bf.x*.5+.5)*r,(Bf.y*.5+.5)*i,+!!a);let o=Math.tan(n.fov*Math.PI/360);e.uFrame.value.set(Math.max(r,1)/If,2*o*n.aspect,0,0)}var Hf={width:512,maxCharacters:32,hostSize:.13,hostBaseline:.22,pathSize:.34,pathGap:.18,fibreDensity:2.5,fibreOpacity:.03,lines:6,lineSpacing:.045,lineWidth:.008,stampAt:[.62,.66],stampSize:[.42,.11],stampTurnDeg:-11,stampOpacity:.72};function Uf(e=Hf.width){return Math.round(e*2*me)}function Wf(e,t){return e===null||t===null?e===t:e.host===t.host&&e.path===t.path}function Gf(e,t){return`${String(e)} ${String(Math.round(t))}px "${d.typewriter}", "Courier New", monospace`}function Kf(e){try{return e.fonts.check(Gf(700,32))}catch{return!1}}function qf(e){let t=Array.from(e);return t.length>Hf.maxCharacters?`${t.slice(0,Hf.maxCharacters-1).join(``)}…`:e}function Jf(e,t,n){let r=Hf.width,i=Uf(r);e.width=r,e.height=i;let a=e.getContext(`2d`);if(a===null)return;let o=N[`CS-page`].tints,s=N[`CS-fold`].tints,l=o.sheetTop??p.swPaper,u=o.sheetMid??p.swPaper,d=a.createLinearGradient(0,0,0,i);d.addColorStop(0,l),d.addColorStop(.7,u),d.addColorStop(1,u),a.fillStyle=d,a.fillRect(0,0,r,i);let f=v(n,`webgl`,`print-fibre`);a.globalAlpha=Hf.fibreOpacity,a.fillStyle=p.swInkSoft;let m=Math.round(r*i*Hf.fibreDensity/1e3);for(let e=0;e<m;e++)a.fillRect(f.range(0,r),f.range(0,i),f.range(.4,1.4),f.range(.3,.8));a.globalAlpha=1;let h=ue/(2*me)*i,g=de*2*r*.94;a.textAlign=`center`,a.textBaseline=`alphabetic`;let _=h*Hf.hostBaseline;if(t!==null&&t.host!==null&&t.host!==``&&(a.fillStyle=s.ink??p.swInkSoft,a.font=Gf(400,h*Hf.hostSize),a.fillText(t.host,r/2,_,g)),t!==null&&t.path!==``){let e=qf(t.path),n=Math.max(1,Array.from(e).length),i=Math.max(8,Math.min(h*Hf.pathSize,g/(n*.6)));a.fillStyle=o.ink??p.tehom,a.font=Gf(700,i),a.fillText(e,r/2,_+Hf.pathGap*h+i*.72,g)}a.strokeStyle=o.textLine??p.swLine,a.lineCap=`round`,a.lineWidth=i*Hf.lineWidth;let y=v(n,`webgl`,`print-lines`);for(let e=0;e<Hf.lines;e++){let t=h+i*(.06+e*Hf.lineSpacing),n=r*(.84-(e%3==2?.22:0)-y.range(0,.08));a.beginPath(),a.moveTo(r*.16,t),a.lineTo(n,t),a.stroke()}a.save(),a.translate(r*Hf.stampAt[0],i*Hf.stampAt[1]),a.rotate(Hf.stampTurnDeg*Math.PI/180),a.globalAlpha=Hf.stampOpacity;let b=o.stamp??p.pillarDisciples;a.strokeStyle=b,a.fillStyle=b,a.lineWidth=r*.008;let x=r*Hf.stampSize[0],S=r*Hf.stampSize[1];a.strokeRect(-x/2,-S/2,x,S),a.font=Gf(700,S*.58),a.textBaseline=`middle`,a.fillText(c[`PAPER-stamp`],0,S*.04,x*.9),a.restore()}var Yf=`precision highp float;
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
uniform vec3 uHazeColor;
uniform vec4 uVeil;
float veilCover(float distance) {
return uVeil.x * smoothstep(uVeil.y, uVeil.z, distance);
}
uniform sampler2D uSkyRamp;
uniform sampler2D uSunHaloRamp;
uniform vec4 uSkyShape;
uniform vec3 uSunDirection;
uniform vec3 uSunDisc;
uniform vec3 uSunHalo;
uniform vec4 uSunShape;
vec3 skyColor(vec3 dir, float withDisc) {
float horizontal = max(length(dir.xz), 1e-4);
float tanElevation = max(dir.y, 0.0) / horizontal;
float u = 1.0 - saturate(tanElevation / uSkyShape.x);
vec3 col = texture(uSkyRamp, vec2(u, 0.5)).rgb;
float haze = (1.0 - smoothstep(0.0, uSkyShape.y, tanElevation)) * uSkyShape.z;
col = mix(col, uHazeColor, haze);
if (uSunShape.w > 0.5) {
float cosAngle = dot(dir, uSunDirection);
float angle = acos(clamp(cosAngle, -1.0, 1.0));
vec4 halo = texture(uSunHaloRamp, vec2(saturate(angle / uSunShape.y), 0.5));
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(halo.rgb), halo.a));
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
float disc = smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle) * uSunShape.z;
col = mix(col, uSunDisc, disc * withDisc);
}
return col;
}
float sunDiscCover(vec3 dir) {
if (uSunShape.w < 0.5 || uSunShape.z < 0.5) return 0.0;
float cosAngle = dot(dir, uSunDirection);
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
return smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle);
}
uniform vec3 uKeyDirection;
uniform vec3 uShadowDirection;
uniform vec3 uKeyColor;
uniform vec3 uFillSky;
uniform vec3 uFillGround;
uniform vec3 uShadowFilter;
uniform vec4 uRig;
uniform vec3 uKeyframeEye;
uniform vec3 uFogEye;
uniform vec3 uReferenceNormal;
uniform vec4 uFrame;
vec3 hemisphere(vec3 n) {
return mix(uFillGround, uFillSky, 0.5 + 0.5 * n.y);
}
float keyDiffuse(vec3 n) {
return saturate((dot(n, uKeyDirection) + uRig.x) / (1.0 + uRig.x));
}
vec3 shadowMultiplier(float coverage) {
return mix(vec3(1.0), uShadowFilter, saturate(coverage));
}
float lstarOf(float y) {
return y > 0.008856 ? 116.0 * pow(y, 1.0 / 3.0) - 16.0 : 903.3 * y;
}
float luminanceOfLstar(float l) {
return l > 8.0 ? pow((l + 16.0) / 116.0, 3.0) : l / 903.3;
}
vec3 liftLstar(vec3 color, float deltaL, vec3 toward, float lean, vec3 cap) {
float y = max(luminance(color), 1e-5);
float target = min(lstarOf(y) + deltaL, lstarOf(luminance(cap)));
float yTarget = luminanceOfLstar(max(target, lstarOf(y)));
vec3 brighter = color * (yTarget / y);
vec3 tinted = toward * (yTarget / max(luminance(toward), 1e-5));
return min(mix(brighter, tinted, lean), max(cap, color));
}
uniform vec3 uBacklightColor;
uniform vec4 uBacklight;
uniform vec4 uRim;
uniform vec4 uHaloGlow;
uniform vec3 uSunScreen;
float sunBehind(vec3 toEye) {
return pow(saturate(dot(toEye, -uSunDirection)), uBacklight.x);
}
float sunThrough(vec3 n) {
return saturate(-dot(n, uSunDirection));
}
float sunFacing(vec2 outward) {
if (uSunScreen.z < 0.5) return 0.5;
vec2 toSun = uSunScreen.xy - gl_FragCoord.xy;
return 0.5 + 0.5 * dot(outward, toSun / max(length(toSun), 1e-3));
}
float rimFacing(float facing) {
return smoothstep(uBacklight.w, mix(uBacklight.w, 1.0, 0.6), facing);
}
vec3 applyRim(vec3 color, float amount, float lean) {
float light = smoothstep(uRim.z, uRim.w, lstarOf(luminance(color)));
float deltaL = mix(uRim.y, uRim.x, light);
vec3 toward = mix(uBacklightColor, uSunDisc, light);
return mix(color, liftLstar(color, deltaL, toward, lean, uSunDisc), saturate(amount));
}
float haloAmount(vec3 rayDirection) {
if (uSunShape.w < 0.5) return 0.0;
float angle = acos(clamp(dot(rayDirection, uSunDirection), -1.0, 1.0));
return pow(saturate(1.0 - angle / max(uSunShape.y, 1e-4)), uHaloGlow.x);
}
vec3 paperLight(vec3 n, vec3 toEye, float body, float transmit) {
vec3 light = hemisphere(n) + uKeyColor * keyDiffuse(n);
light += uKeyColor * (body * sunBehind(toEye) * sunThrough(n) * uBacklight.y * transmit);
return light;
}
vec3 relativeLight(vec3 shading, vec3 cardNormal, vec3 toEye, vec3 worldPos, float body, float transmit) {
vec3 toKeyframe = normalize(uKeyframeEye - worldPos);
vec3 here = paperLight(shading, toEye, body, transmit);
vec3 keyframe = paperLight(cardNormal, toKeyframe, body, 1.0);
return here / max(keyframe, vec3(1e-4));
}
vec3 bandedLight(vec3 n, vec3 cardNormal, vec3 worldPos, float body) {
vec3 toKeyframe = normalize(uKeyframeEye - worldPos);
float here = luminance(paperLight(n, toKeyframe, body, 1.0));
float keyframe = luminance(paperLight(cardNormal, toKeyframe, body, 1.0));
float r = here / max(keyframe, 1e-4);
return vec3(r < 0.6 ? 0.42 : r < 0.88 ? 0.63 : r < 1.1 ? 1.0 : 1.17);
}
uniform vec4 uAerial;
uniform vec4 uAerialLimits;
float hazeCover(float distance, float height) {
float density = mix(uAerial.w, 1.0, saturate(height / max(uAerial.z, 1e-3)));
return (1.0 - exp(-distance * density / max(uAerial.x, 1e-3))) * uAerial.y;
}
vec3 aerialPerspective(vec3 col, vec3 worldPos, vec3 rayDirection, float distance) {
float keyframeDistance = length(worldPos - uFogEye);
float amount = hazeCover(distance, worldPos.y) - hazeCover(keyframeDistance, worldPos.y);
amount = max(clamp(amount, -uAerialLimits.x, 1.0), veilCover(distance));
return mix(col, skyColor(rayDirection, 0.0), amount);
}
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in float vPart;
uniform vec3 cameraPosition;
uniform sampler2D uPrint;
uniform float uInk;
uniform vec3 uBackColor;
uniform vec4 uBoat;
uniform vec3 uBoatHull;
uniform vec3 uBoatSailLit;
uniform vec3 uBoatSailShade;
uniform vec3 uBoatInside;
uniform vec4 uBoatKeel;
uniform vec4 uBoatLight;
uniform vec4 uBoatForm;
uniform vec3 uBoatBelly;
uniform vec4 uLanternLight;
uniform vec3 uLanternColor;
uniform vec4 uEdge;
uniform vec4 uCreases;
uniform vec4 uSheetLines;
uniform vec4 uRoles;
uniform vec3 uRoleFlap;
uniform vec3 uRoleBand;
uniform vec4 uPageSheet;
#ifndef BOAT_SIDE
uniform sampler2D uLayerMap;
uniform vec4 uLayerShape;
uniform vec3 uLayerKey;
uniform vec4 uLayerShadow;
uniform vec3 uLayerShadowMul;
uniform vec4 uLayerCast;
uniform vec4 uLayerLight;
uniform vec2 uLayerLightClamp;
uniform vec3 uLayerShade;
uniform vec3 uLayerShadeFloor;
uniform vec4 uLayerWaterline;
uniform vec4 uLayerEdges;
uniform vec4 uLayerWet;
uniform vec3 uLayerWetMul;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
float layerDistance(vec2 uv) {
vec4 t = texture(uLayerMap, uv);
float e = t.r + t.g / 255.0;
return e > 1.0 ? 1e6 : uLayerShape.z + (e - 0.5) * 2.0 * uLayerShape.w;
}
float layerShadow(float eye, float eyeDx, float eyeDy) {
if (uLayerShadow.w <= 0.0 || uLayerShape.w <= 0.0) return 0.0;
vec2 toCaster = vec2(-uLayerShadow.x, uLayerShadow.y) * uFrame.x;
float sigma = uLayerShadow.z * uFrame.x;
const vec2 taps[5] = vec2[5](vec2(0.0), vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0));
const float weights[5] = float[5](0.4, 0.15, 0.15, 0.15, 0.15);
float shade = 0.0;
for (int i = 0; i < 5; i++) {
vec2 o = toCaster + taps[i] * sigma;
float own = eye + eyeDx * o.x + eyeDy * o.y;
float there = layerDistance((gl_FragCoord.xy + o) * uLayerShape.xy);
shade += weights[i] * smoothstep(uLayerCast.w, 3.0 * uLayerCast.w, own - there);
}
return shade * uLayerShadow.w;
}
float foldOneShadow(vec2 p, vec2 dx, vec2 dy, vec3 worldDx, vec3 worldDy) {
if (uLayerCast.x <= 0.0 || p.y >= 0.0 || uLayerShape.w <= 0.0) return 0.0;
float det = dx.x * dy.y - dy.x * dx.y;
if (abs(det) < 1e-12) return 0.0;
vec3 tx = (worldDx * dy.y - worldDy * dx.y) / det;
vec3 ty = (worldDy * dx.x - worldDx * dy.x) / det;
vec3 ex = normalize(tx);
vec3 ey = normalize(ty);
vec3 ez = normalize(cross(tx, ty));
ez *= ez.y < 0.0 ? -1.0 : 1.0;
vec3 key = normalize(uLayerKey);
vec3 l = vec3(dot(key, ex), dot(key, ey), max(dot(key, ez), 1e-3));
float theta = uLayerCast.y;
float k = cos(theta) - l.y / l.z * sin(theta);
if (k > -1e-3) return 0.0;
float m = -l.x / l.z * sin(theta);
float h = 0.5 * SHEET_ASPECT;
float s = p.y / k;
float soft = max(uLayerCast.z * uFrame.x * max(length(dx), length(dy)), 1e-5);
float far = smoothstep(-soft, soft, (h - s) * -k);
float side = smoothstep(-soft, soft, 0.5 - abs(p.x - m * s));
return uLayerCast.x * far * side;
}
float layersOn() {
return step(1e-4, uLayerShape.w);
}
vec3 foldTone(vec3 n) {
vec3 key = normalize(uLayerKey);
float level = max(uLayerLight.y + uLayerLight.z * key.y, 1e-3);
float here = clamp((uLayerLight.y + uLayerLight.z * dot(n, key)) / level, uLayerLightClamp.x, uLayerLightClamp.y);
float square = uLayerLight.y / level;
float least = (uLayerLight.y - uLayerLight.z) / level;
vec3 dim = mix(uLayerShadeFloor, uLayerShade, saturate((here - least) / max(square - least, 1e-3)));
vec3 lit = mix(uLayerShade, vec3(1.0), saturate((here - square) / max(1.0 - square, 1e-3)));
return (here < square ? dim : lit) * max(here, 1.0);
}
float waterline() {
float px = uLayerWaterline.x * uFrame.x;
float wet = 0.0;
for (int i = 1; i <= 5; i++) {
float down = px * float(i) / 5.0;
float none = step(1e5, layerDistance((gl_FragCoord.xy - vec2(0.0, down)) * uLayerShape.xy));
wet = max(wet, none * (1.0 - float(i - 1) / 5.0));
}
return wet;
}
#endif
layout(location = 0) out vec4 fragColor;
vec3 cutColor(vec3 fill) {
return srgbToLinear(linearToSrgb(fill) * SHEET_CUT_FACTOR);
}
float linePixels(vec2 p, vec2 dx, vec2 dy, vec2 n, float c) {
float perPixel = length(vec2(dot(dx, n), dot(dy, n)));
return abs(dot(p, n) - c) / max(perPixel, 1e-7);
}
float signedPixels(vec2 p, vec2 dx, vec2 dy, vec2 n, float c) {
float perPixel = length(vec2(dot(dx, n), dot(dy, n)));
return (dot(p, n) - c) / max(perPixel, 1e-7);
}
float creaseLit(vec2 p, vec2 dx, vec2 dy, vec2 n, float c, float halfWidth, float soft) {
float d = signedPixels(p, dx, dy, n, c);
float toKey = dot(vec2(dot(dx, n), dot(dy, n)), vec2(-1.0, 1.0)) < 0.0 ? -1.0 : 1.0;
return strip(d * toKey - 2.0 * halfWidth - 0.25, halfWidth, soft);
}
void main() {
vec2 sheetP = vec2(vUv.x - 0.5, (vUv.y - 0.5) * SHEET_ASPECT);
float sheetPerPixel = length(vec2(dFdx(sheetP.x), dFdy(sheetP.x)));
float earLeg = uPageSheet.x > 0.0 ? max(uPageSheet.x, PAGE_EAR_MIN_PX * sheetPerPixel * uPageSheet.y) : 0.0;
if (earLeg > 0.0 && sheetP.x + sheetP.y > 0.5 + 0.5 * SHEET_ASPECT - earLeg) discard;
vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
vec3 printed = texture(uPrint, vUv).rgb;
float keelLine = 0.0;
float belly = 0.0;
vec3 bare = textureLod(uPrint, vec2(0.05, vUv.y), 3.0).rgb;
#ifdef BOAT_SIDE
vec3 sidePaper = gl_FrontFacing ? bare : uBackColor;
vec3 albedo = mix(cutColor(sidePaper), sidePaper, uSheetLines.y);
#else
vec3 albedo = gl_FrontFacing ? mix(bare, printed, uInk) : uBackColor;
float brimBand = step(0.5, abs((vUv.y - 0.5) * SHEET_ASPECT)) * uRoles.y * (gl_FrontFacing ? 1.0 : 0.0);
float inkiness = saturate((luminance(bare) - luminance(printed))
/ max(luminance(bare) - luminance(FOLD_PRINT_INK), 1e-3));
albedo = mix(albedo, mix(bare, FOLD_BRIM_INK, inkiness), brimBand * uInk);
vec3 ghost = printed / max(bare, vec3(1e-3));
albedo *= gl_FrontFacing ? vec3(1.0) : mix(vec3(1.0), ghost, uRoles.z * uInk);
vec2 p = vec2(vUv.x - 0.5, (vUv.y - 0.5) * SHEET_ASPECT);
vec2 dx = dFdx(p);
vec2 dy = dFdy(p);
vec3 worldDx = dFdx(vWorld);
vec3 worldDy = dFdy(vWorld);
float halfHeight = 0.5 * SHEET_ASPECT;
float toLeft = linePixels(p, dx, dy, vec2(1.0, 0.0), -0.5);
float toRight = linePixels(p, dx, dy, vec2(1.0, 0.0), 0.5);
float toBottom = linePixels(p, dx, dy, vec2(0.0, 1.0), -halfHeight);
float toTop = linePixels(p, dx, dy, vec2(0.0, 1.0), halfHeight);
float toCut = min(min(toLeft, toRight), min(toBottom, toTop));
float cutWidth = max(SHEET_CUT_WIDTH_PX * uFrame.x, uEdge.y);
float stacked = uLayerEdges.x * layersOn() * step(0.0, p.y) * (toTop == toCut ? 1.0 - uRoles.y : 1.0);
stacked *= 1.0 - smoothstep(0.15, 0.35, 1.0 - abs(normalize(cameraPosition - vWorld).y));
float sliver = max(uLayerEdges.y * uFrame.x, 1.0) * stacked;
float cut = (1.0 - smoothstep(cutWidth - uEdge.w, cutWidth + uEdge.w, toCut - sliver)) * uSheetLines.x;
vec2 outward = toLeft == toCut ? vec2(-1.0, 0.0)
: toRight == toCut ? vec2(1.0, 0.0)
: toBottom == toCut ? vec2(0.0, -1.0) : vec2(0.0, 1.0);
vec2 onScreen = vec2(dot(dx, outward), dot(dy, outward));
float facing = dot(onScreen, vec2(-0.70710678, 0.70710678)) / max(length(onScreen), 1e-7);
vec3 thick = mix(FOLD_EDGE_SHADE, FOLD_EDGE_LIT, smoothstep(-0.3, 0.3, facing));
albedo = mix(albedo, mix(cutColor(albedo), thick, uRoles.w), cut);
float under = (1.0 - smoothstep(sliver - uEdge.w, sliver + uEdge.w, toCut)) * step(1e-3, stacked);
albedo = mix(albedo, thick * uLayerEdges.z, under * uSheetLines.x);
float lapping = sin(TAU * uLayerWet.w);
float wicked = 0.64 + 0.2 * sin((p.x + p.y) * 31.0 + 0.9 * lapping)
+ 0.12 * sin((p.x - p.y) * 83.0 + 1.3 - 1.4 * lapping) + 0.07 * lapping;
float wetWidth = uLayerWet.y * uFrame.x * wicked;
float wetBand = 1.0 - smoothstep(wetWidth - 1.0, wetWidth, toCut);
float inWater = (1.0 - smoothstep(0.001, 0.003, vWorld.y - uLayerWet.x)) * uLayerWet.z * layersOn();
albedo *= mix(vec3(1.0), uLayerWetMul, wetBand * inWater);
float tide = strip(toCut - wetWidth, max(0.6 * uFrame.x, 0.5), uEdge.w);
albedo *= mix(vec3(1.0), uLayerWetMul, 0.55 * tide * inWater);
float creaseHalf = max(0.5 * CREASE_WIDTH_PX * uFrame.x, 0.5);
float soft = uEdge.w;
vec2 rising = vec2(-0.70710678, 0.70710678);
vec2 falling = vec2(0.70710678, 0.70710678);
float crease = strip(linePixels(p, dx, dy, vec2(0.0, 1.0), 0.0), creaseHalf, soft) * uCreases.x;
crease = max(crease, max(strip(linePixels(p, dx, dy, rising, 0.0), creaseHalf, soft),
strip(linePixels(p, dx, dy, falling, 0.0), creaseHalf, soft)) * uCreases.y);
crease = max(crease, max(strip(linePixels(p, dx, dy, vec2(0.0, 1.0), 0.5), creaseHalf, soft),
strip(linePixels(p, dx, dy, vec2(0.0, 1.0), -0.5), creaseHalf, soft)) * uCreases.z);
float sailCrease = strip(linePixels(p, dx, dy, vec2(1.0, 0.0), 0.0), creaseHalf, soft)
* (1.0 - smoothstep(0.49, 0.51, abs(p.y)));
crease = max(crease, sailCrease * uCreases.w);
crease = max(crease, strip(toCut - creaseHalf, creaseHalf, soft) * uSheetLines.w);
albedo *= 1.0 - CREASE_DARKEN * crease * uSheetLines.z;
float caught = creaseLit(p, dx, dy, vec2(0.0, 1.0), 0.0, creaseHalf, soft) * uCreases.x;
caught = max(caught, max(creaseLit(p, dx, dy, rising, 0.0, creaseHalf, soft),
creaseLit(p, dx, dy, falling, 0.0, creaseHalf, soft)) * uCreases.y);
caught = max(caught, max(creaseLit(p, dx, dy, vec2(0.0, 1.0), 0.5, creaseHalf, soft),
creaseLit(p, dx, dy, vec2(0.0, 1.0), -0.5, creaseHalf, soft)) * uCreases.z);
caught = max(caught, creaseLit(p, dx, dy, vec2(1.0, 0.0), 0.0, creaseHalf, soft)
* (1.0 - smoothstep(0.49, 0.51, abs(p.y))) * uCreases.w);
albedo *= 1.0 + CREASE_LIGHT * caught * (1.0 - crease) * uSheetLines.z;
float ragged = 0.005 * sin(p.x * 41.0) + 0.0025 * sin(p.x * 97.0 + 1.7);
float aboveFoot = signedPixels(p, dx, dy, vec2(0.0, 1.0), -halfHeight + uPageSheet.z + ragged);
float foot = saturate(0.5 - aboveFoot) * uPageSheet.y;
albedo *= mix(vec3(1.0), PAGE_WET, foot);
if (earLeg > 0.0 && gl_FrontFacing) {
float fromLeft = signedPixels(p, dx, dy, vec2(1.0, 0.0), 0.5 - earLeg);
float fromBottom = signedPixels(p, dx, dy, vec2(0.0, 1.0), halfHeight - earLeg);
float inside = min(fromLeft, fromBottom);
float flapCover = saturate(inside + 0.5);
vec3 flapAlbedo = uBackColor * PAGE_EAR_FLAP;
float edgeBand = 1.0 - smoothstep(PAGE_EAR_EDGE_PX * uFrame.x - soft, PAGE_EAR_EDGE_PX * uFrame.x + soft, inside);
flapAlbedo = mix(flapAlbedo, FOLD_EDGE_SHADE, edgeBand);
float toDiagonal = linePixels(p, dx, dy, vec2(0.70710678), (0.5 + halfHeight - earLeg) * 0.70710678);
flapAlbedo = mix(flapAlbedo, uBackColor * PAGE_EAR_CREASE, strip(toDiagonal, max(0.5 * uFrame.x, 0.5), soft));
float shadowBelow = (1.0 - smoothstep(0.0, PAGE_EAR_SHADOW_PX * uFrame.x, -fromBottom))
* saturate(fromLeft + PAGE_EAR_SHADOW_PX * uFrame.x * 0.6) * (1.0 - flapCover);
albedo *= 1.0 - PAGE_EAR_SHADOW * shadowBelow;
albedo = mix(albedo, flapAlbedo, flapCover);
}
float band = step(0.5, abs(p.y));
float flap = (1.0 - band) * step(abs(p.y), abs(p.x));
vec3 flapTint = uRoleFlap * (p.x > 0.0 ? FOLD_TWIN : 1.0);
albedo *= mix(vec3(1.0), flapTint, flap * uRoles.x);
albedo *= mix(vec3(1.0), uRoleBand, band * uRoles.y);
float toSide = min(linePixels(p, dx, dy, vec2(1.0, 0.0), -0.5), linePixels(p, dx, dy, vec2(1.0, 0.0), 0.5));
float seam = 1.0 - smoothstep(FOLD_SEAM_PX * uFrame.x - soft, FOLD_SEAM_PX * uFrame.x + soft, toSide);
albedo *= 1.0 - FOLD_SEAM_DARKEN * seam * flap * uRoles.x;
float foldEdge = strip(linePixels(p, dx, dy, vec2(0.0, 1.0), 0.0), max(FOLD_SEAM_PX * uFrame.x, 0.5), soft);
albedo *= 1.0 + FOLD_EDGE_LIGHT * foldEdge * uCreases.x * uRoles.w * (1.0 - uCreases.w);
float keelHalf = max(0.75 * uFrame.x, 0.5);
keelLine = max(strip(linePixels(p, dx, dy, vec2(0.0, 1.0), 0.5), keelHalf, soft),
strip(linePixels(p, dx, dy, vec2(0.0, 1.0), -0.5), keelHalf, soft))
* uBoatKeel.w * (1.0 - step(0.5, vPart));
float aboveBelly = signedPixels(vec2(0.0, abs(p.y)), vec2(0.0, sign(p.y) * dx.y), vec2(0.0, sign(p.y) * dy.y),
vec2(0.0, 1.0), 0.5 + uBoatForm.x);
belly = saturate(0.5 - aboveBelly) * step(0.5, abs(p.y)) * step(1e-4, uBoatForm.x)
* (1.0 - step(0.5, vPart)) * (gl_FrontFacing ? 1.0 : 0.0);
#endif
vec3 ray = vWorld - cameraPosition;
float eyeDistance = max(length(ray), 1e-4);
vec3 toEye = -ray / eyeDistance;
#ifndef BOAT_SIDE
float eyeDx = dFdx(eyeDistance);
float eyeDy = dFdy(eyeDistance);
#endif
float lit = smoothstep(-uBoatLight.w, uBoatLight.w, dot(n, uBoatLight.xyz));
vec3 sail = mix(uBoatSailShade, uBoatSailLit, lit);
vec3 part = vPart < 0.5 ? (gl_FrontFacing ? uBoatHull : uBoatInside) : sail;
part = mix(part, uBoatBelly, belly);
part = mix(part, uBoatKeel.rgb, keelLine);
float here = luminance(paperLight(n, toEye, uBoat.y, 1.0));
float keyframe = luminance(paperLight(n, normalize(uKeyframeEye - vWorld), uBoat.y, 1.0));
float relative = clamp(here / max(keyframe, 1e-4), uBoat.x, uBoat.z);
vec3 color = albedo * part * relative;
color *= 1.0 - uBoat.w * (1.0 - saturate(dot(n, uKeyDirection)));
color *= 1.0 + uPageSheet.w;
if (uLanternLight.w > 0.0) {
vec3 toLantern = uLanternLight.xyz - vWorld;
float d = max(length(toLantern), 1e-3);
float reach = saturate(1.0 - d / uLanternLight.w);
color += albedo * uLanternColor * reach * reach * saturate(dot(n, toLantern / d) * 0.5 + 0.5);
}
#ifndef BOAT_SIDE
float toned = uLayerLight.x * layersOn();
color = mix(color, albedo * part * foldTone(n), toned);
float tilted = smoothstep(0.15, 0.35, 1.0 - abs(toEye.y));
color *= mix(vec3(1.0), uLayerShadeFloor, waterline() * uLayerWaterline.y * tilted * toned);
float shaded = max(layerShadow(eyeDistance, eyeDx, eyeDy), foldOneShadow(p, dx, dy, worldDx, worldDy));
color *= mix(vec3(1.0), uLayerShadowMul, shaded);
#endif
color = aerialPerspective(color, vWorld, -toEye, eyeDistance);
fragColor = sceneOutput(color);
}
`,Xf={cells:16,lengthMetres:1.8,draft:.12,body:.55,sailSplit:.04,sideFade:.25,shadeDarken:.26,insideDarken:.24,bellyHeight:.13,bellyShade:.86,lightRange:[.88,1.18],releaseLightMax:.95},Zf={cells:24,flapShade:.22,floatLift:.05},Qf=N[`CS-fold`].tints,$f={face:Qf.paperFace??p.swPaper,flap:Qf.paperFlapShade??p.swPaper,band:Qf.paperBand??p.swPaper};function ep(e){let t=M($f.face),n=M(e);return new G(n[0]/t[0],n[1]/t[1],n[2]/t[2])}function tp(e,t){let n=e[1],r=e=>Math.min(1,Math.max(0,e));return t.set(r(n/P),r((n-P)/(1-P)),op,1)}var np=N[`CS-page`].tints,rp={earLeg:.09,earMinPx:12,earFlap:$f.flap,earCrease:np.dogEarCrease??p.swLine,earEdgePx:1.5,earShadowPx:3,earShadow:.14,footShare:.08,wet:np.sheetWet??p.swPaper,wetShare:.55,glow:.22};function ip(e,t){let n=e.folds[0]+e.folds[1]+e.folds[2]>0,[r,i,a,o]=e.placement.orientation,s=Math.abs(2*(i*a-o*r)),c=Math.min(1,Math.max(0,(s-.7)/.2)),l=n?0:1-c;return t.set(rp.earLeg*l,l,rp.footShare*he,rp.glow*l)}function ap(e,t=1){let[n,r,i]=M(p.swPaper),[a,o,s]=M(e);return[1+(a/n-1)*t,1+(o/r-1)*t,1+(s/i-1)*t]}var op=.14,sp={creaseWidthPx:1,creaseDarken:.24,creaseLight:.09,creaseShowBy:.15,sidePx:2,cutFactor:[.875,.815,.725],cutWidthPx:2,motionBend:.15,motionSettle:[.04,.9945,.997],heroFade:4,sideDepthOffset:[4,4]},cp={twin:.93,seamPx:1.5,seamDarken:.3,edgeLight:.15},lp={shadowOffsetPx:[1.5,2.5],shadowSigmaPx:1.5,shadowDarken:.22,shadowTintLean:.25,biasM:.001,castSoftPx:6,light:{a:.69,b:.38,clamp:[.31,1.03]},waterline:{px:5,toward:.6},sliverPx:.8,sliverShade:.8,wetPx:12,wetMul:[.6,.8,.84],wetLapSeconds:3.6};function up(e){let[t,n,r]=M(e),i=Math.max(.2126*t+.7152*n+.0722*r,1e-6),a=1-lp.shadowDarken,o=e=>a*(1+(e/i-1)*lp.shadowTintLean);return new G(o(t),o(n),o(r))}function dp(e,t){let[n,r,i]=e.folds,a=e=>Math.min(1,Math.max(0,e)),o=a(i/sp.creaseShowBy);return{shadow:t*(1-o),cast:r>0?0:1-o,edges:t*a((n-.9)/.09)*(1-o),wet:1-o,light:1-o}}var fp={above:.15,full:.675,tip:.76,inset:.94,uv:[.11,.9]};function pp(e,t,n,r){let i=fp.above,a=[],o=Math.floor(fp.full/r+1e-6);for(let s=-o;s<=o;s++){let o=s*r,c=a=>{let s=null,c=null;for(let i=0;i<n;i++){if(!t(i)||Math.abs(e[i*3]-o)>r*.25)continue;let n=e[i*3+1]*a,l=e[i*3+2];n<-1e-4||((s===null||l<s[1])&&(s=[n,l]),(c===null||l>c[1])&&(c=[n,l]))}if(s===null||c===null||c[1]-s[1]<1e-6)return 0;let l=Math.min(1,Math.max(0,(i-s[1])/(c[1]-s[1])));return(s[0]+(c[0]-s[0])*l)*fp.inset};a.push([o,-c(-1),c(1)])}let s=a[0],c=a[a.length-1],l=[-fp.tip,(s[1]+s[2])/2,i];for(let[e,t,n]of a)l.push(e,t,i,e,n,i);l.push(fp.tip,(c[1]+c[2])/2,i);let u=[],d=a.length;u.push(0,2,1);for(let e=0;e<d-1;e++){let t=1+e*2;u.push(t,t+1,t+2,t+1,t+3,t+2)}let f=1+d*2;return u.push(f-2,f-1,f),{position:new Float32Array(l),indices:u}}function mp(e){return{SHEET_ASPECT:Nf(he),CREASE_WIDTH_PX:Nf(sp.creaseWidthPx),CREASE_DARKEN:Nf(sp.creaseDarken),CREASE_LIGHT:Nf(sp.creaseLight),SHEET_SIDE_PX:Nf(sp.sidePx),SHEET_CUT_FACTOR:Ff(...sp.cutFactor),SHEET_CUT_WIDTH_PX:Nf(sp.cutWidthPx),FRAME_REFERENCE_WIDTH:Nf(If),FOLD_TWIN:Nf(cp.twin),FOLD_SEAM_PX:Nf(cp.seamPx),FOLD_SEAM_DARKEN:Nf(cp.seamDarken),FOLD_EDGE_LIGHT:Nf(cp.edgeLight),FOLD_EDGE_LIT:Ff(...M(p.nileMist)),FOLD_EDGE_SHADE:Ff(...M(Qf.paperEdge??p.swLine)),FOLD_PRINT_INK:Ff(...M(Qf.ink??p.swInk)),FOLD_BRIM_INK:Ff(...M(p.swInkSoft)),PAGE_WET:Ff(...ap(rp.wet,rp.wetShare)),PAGE_EAR_FLAP:Ff(...ap(rp.earFlap)),PAGE_EAR_CREASE:Ff(...ap(rp.earCrease)),PAGE_EAR_EDGE_PX:Nf(rp.earEdgePx),PAGE_EAR_MIN_PX:Nf(rp.earMinPx),PAGE_EAR_SHADOW_PX:Nf(rp.earShadowPx),PAGE_EAR_SHADOW:Nf(rp.earShadow),...e?{BOAT_SIDE:``}:{}}}function hp(e){let t=new lo({name:`ensulo-boat-side`,glslVersion:pn,vertexShader:wd,fragmentShader:Yf,defines:mp(!0),uniforms:e.material.uniforms,side:2,polygonOffset:!0,polygonOffsetFactor:sp.sideDepthOffset[0],polygonOffsetUnits:sp.sideDepthOffset[1]}),n=new ta(e.geometry,t);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.name=`${e.name}-side`,e.add(n),n}function gp(e,t,n){e.matrix.copy(n),e.matrixWorld.copy(n),t.matrix.identity(),t.matrixWorld.copy(n)}function _p(e,t){let n=e=>Math.min(1,Math.max(0,e/sp.creaseShowBy)),[r,i,a]=e,o=(i-P)/(1-P);return t.set(n(r),n(i/P),n(o),n(a))}function vp(e){let[t,n,r]=sp.motionSettle,i=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};return Math.max(...e.folds.map(e=>i(0,t,e)*(1-i(n,r,e))))}function yp(e){return Math.min(1,Math.max(0,e.bend/sp.motionBend))}function bp(e){return 1}function xp(e,t,n,r){_p(e.folds,n).multiplyScalar(t);let i=e.dragging??null;if(i===0||i===1){n.set(i===0?n.x:0,i===1?n.y:0,0,0);let a=t*(1-yp(e));r.set(a,1-a,t,0);return}let a=Math.min(1,Math.max(0,e.folds[2]/sp.motionSettle[0])),o=t*(1-yp(e)),s=t*(1-vp(e)),c=o*(1-a);r.set(c,1-c,s,a)}function Sp(e){return e.paperBoat??null}function Cp(e){let t=e.tints,n=M(p.swPaper),r=(e,t)=>{if(e===void 0)return[t,t,t];let r=M(e);return[r[0]/n[0],r[1]/n[1],r[2]/n[2]]},i=C(`itanda-art`),a=(e,n)=>(i?t[n]:void 0)??t[e],o=r(a(`boatHullOnScreen`,`artBoatHull`),1),s=1-Xf.insideDarken,c=i&&t.artBoatInside!==void 0?r(t.artBoatInside,1):[o[0]*s,o[1]*s,o[2]*s],l=i&&t.artBoatKeel!==void 0;return{hull:o,belly:i&&t.artBoatBelly!==void 0?r(t.artBoatBelly,1):[o[0]*Xf.bellyShade,o[1]*Xf.bellyShade,o[2]*Xf.bellyShade],lit:r(a(`boatSailLitOnScreen`,`artBoatSailLit`),1),shade:r(a(`boatSailShadeOnScreen`,`artBoatSailShade`),1-Xf.shadeDarken),inside:c,keel:l?r(t.artBoatKeel,1):o,keelOn:+!!l}}var wp=class{constructor(e,t,n,r){F(this,`mesh`,void 0),F(this,`side`,void 0),F(this,`geometry`,void 0),F(this,`canvas`,void 0),F(this,`texture`,void 0),F(this,`words`,void 0),F(this,`seed`,void 0),F(this,`fontLoaded`,void 0),F(this,`stale`,!0),F(this,`matrix`,new tr),F(this,`scale`,void 0),F(this,`colours`,{hull:{value:new G(1,1,1)},lit:{value:new G(1,1,1)},shade:{value:new G(1,1,1)},inside:{value:new G(1,1,1)},belly:{value:new G(1,1,1)},keel:{value:new J(1,1,1,0)}}),F(this,`lines`,{creases:{value:new J(0,0,0,0)},sheet:{value:new J(1,1,0,0)}}),F(this,`heroShare`,0),F(this,`foldPaper`,C(`fold-paper`)),F(this,`layerMap`,null),F(this,`light`,{value:new J(0,0,0,Xf.sailSplit)}),F(this,`sun`,void 0),F(this,`shared`,void 0),F(this,`sheetParts`,null),F(this,`wetPhase`,0),F(this,`sheetMatrix`,new tr),F(this,`sheetQuat`,new Pn),F(this,`sheetAt`,new G),F(this,`sheetScale`,new G),F(this,`sheetProp`,null),F(this,`sheetHome`,null),this.words=t,this.seed=n,this.shared=r;let i=$u({cellsAcross:Xf.cells}),a=Sd(i);this.scale=Xf.lengthMetres/(2*oe);let o=i.vertexCount,s=new Float32Array(o*3),c=1/0,l=-1/0;for(let e=0;e<o*3;e+=3)c=Math.min(c,a.boat[e+2]),l=Math.max(l,a.boat[e+2]);let u=(l-c)*Xf.draft;for(let e=0;e<o*3;e+=3)s[e]=a.boat[e]*this.scale,s[e+1]=a.boat[e+1]*this.scale,s[e+2]=(a.boat[e+2]-c-u)*this.scale;let d=new Float32Array(o*3);Cd(s,i.indices,d);let f=pp(s,e=>Wu[i.region[e]].part===`band`,o,Xf.lengthMetres/Xf.cells),m=o+f.position.length/3,h=new Float32Array(m*3),g=new Float32Array(m*3);for(let e=0;e<f.position.length;e+=3)h[o*3+e]=f.position[e],h[o*3+e+1]=f.position[e+2],h[o*3+e+2]=-f.position[e+1],g[o*3+e+1]=-1;for(let e=0;e<o*3;e+=3)h[e]=s[e],h[e+1]=s[e+2],h[e+2]=-s[e+1],g[e]=d[e],g[e+1]=d[e+2],g[e+2]=-d[e+1];let _=new Float32Array(m);for(let e=0;e<o;e++)_[e]=Wu[i.region[e]].part===`band`?0:1;let v=new Float32Array(m*2);v.set(i.uv);for(let e=o;e<m;e++)v[e*2]=fp.uv[0]+.01*(h[e*3]/Xf.lengthMetres),v[e*2+1]=fp.uv[1]+.01*h[e*3+2];let y=new Uint32Array(i.indices.length+f.indices.length);y.set(i.indices);for(let e=0;e<f.indices.length;e++)y[i.indices.length+e]=o+f.indices[e];let b=new ji;b.setAttribute(`position`,new Y(h,3)),b.setAttribute(`normal`,new Y(g,3)),b.setAttribute(`uv`,new Y(v,2)),b.setAttribute(`aPart`,new Y(_,1)),b.setAttribute(`aCard`,new Y(new Float32Array(m*2),2)),b.setAttribute(`aTriB`,new Y(new Float32Array(m*4),4)),b.setIndex(new Y(y,1)),b.computeBoundingSphere(),this.geometry=b,this.canvas=e.createElement(`canvas`),this.fontLoaded=Kf(e),this.texture=new da(this.canvas),this.texture.colorSpace=on,this.texture.minFilter=Ge,this.texture.name=`ensulo-boat-print`;let[x,S,w]=M(p.swPaper),T=new lo({name:`ensulo-boat`,glslVersion:pn,vertexShader:wd,fragmentShader:Yf,defines:mp(!1),uniforms:{...r.sky,...r.rig,...Of(),uLanternLight:r.lantern.uLanternLight,uLanternColor:r.lantern.uLanternColor,uPrint:{value:this.texture},uInk:{value:1},uBackColor:{value:new G(x,S,w)},uBoat:{value:new J(Xf.lightRange[0],Xf.body,Xf.lightRange[1],0)},uBoatHull:this.colours.hull,uBoatSailLit:this.colours.lit,uBoatSailShade:this.colours.shade,uBoatInside:this.colours.inside,uBoatKeel:this.colours.keel,uBoatLight:this.light,uBoatForm:{value:new J(Xf.bellyHeight,0,0,0)},uBoatBelly:this.colours.belly,uCreases:this.lines.creases,uSheetLines:this.lines.sheet,uPageSheet:{value:new J(0,0,0,0)}},side:2});this.sun=r.sky.uSunDirection,this.setLooks(null,null,1),this.mesh=new ta(b,T),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=`ensulo-boat`,this.mesh.visible=!1,this.side=hp(this.mesh)}get printedInTypewriter(){return this.fontLoaded}setLooks(e,t,n){let r=1-Xf.shadeDarken,i={hull:[1,1,1],lit:[1,1,1],shade:[r,r,r],inside:[1-Xf.insideDarken,1-Xf.insideDarken,1-Xf.insideDarken],belly:[Xf.bellyShade,Xf.bellyShade,Xf.bellyShade],keel:[1,1,1],keelOn:0},a=e===null?i:Cp(e),o=t===null?i:Cp(t),s=Math.min(1,Math.max(0,n)),c=(e,t,n)=>{e.set(t[0]+(n[0]-t[0])*s,t[1]+(n[1]-t[1])*s,t[2]+(n[2]-t[2])*s)};c(this.colours.hull.value,a.hull,o.hull),c(this.colours.lit.value,a.lit,o.lit),c(this.colours.shade.value,a.shade,o.shade),c(this.colours.inside.value,a.inside,o.inside),c(this.colours.belly.value,a.belly,o.belly);let l=new G;c(l,a.keel,o.keel),this.colours.keel.value.set(l.x,l.y,l.z,a.keelOn+(o.keelOn-a.keelOn)*s)}setLightCeiling(e){let t=Math.min(1,Math.max(0,e)),n=Xf.lightRange[1]+(Xf.releaseLightMax-Xf.lightRange[1])*t,r=this.mesh.material.uniforms.uBoat?.value;r!==void 0&&(r.z=n)}setHeroLines(e){let t=Math.min(1,Math.max(0,e));this.heroShare=t,this.lines.creases.value.set(1,1,1,1),this.lines.sheet.value.set(0,1,t,1)}get hullColour(){let e=M(p.swPaper),t=this.colours.hull.value;return new G(t.x*e[0],t.y*e[1],t.z*e[2])}aim(e){let t=this.matrix.elements,n=Math.hypot(t[0],t[2])||1,r=t[0]/n,i=t[2]/n,a=Math.hypot(e.x,e.z)||1,o=e.x/a,s=e.z/a,c=this.sun.value,l=c.x*o+c.z*s,u=c.x-l*o,d=c.z-l*s,f=Math.hypot(u,d);if(f<1e-4){this.light.value.set(0,0,0,Xf.sailSplit);return}let p=Math.max(-1,Math.min(1,(r*u+i*d)/f/Xf.sideFade));this.light.value.set(r*p,0,i*p,Xf.sailSplit)}refreshFont(e){return this.fontLoaded||!Kf(e)?!1:(this.fontLoaded=!0,this.stale=!0,!0)}setWords(e){return!Wf(e,this.words)&&(this.words=e,this.stale=!0,!0)}get printed(){return this.words}place(e){if(e===null){this.mesh.visible=!1;return}this.stale&&(this.stale=!1,Jf(this.canvas,this.words,this.seed),this.texture.needsUpdate=!0);let t=(e.headingDeg+e.spinDeg)*Math.PI/180,n=new G(Math.sin(t),0,-Math.cos(t)),r=new G(0,1,0),i=new G().crossVectors(n,r).normalize();this.matrix.makeBasis(n,r,i);let a=new tr().makeRotationAxis(i,e.pitchDeg*Math.PI/180),o=new tr().makeRotationAxis(n,e.rollDeg*Math.PI/180);this.matrix.premultiply(a).premultiply(o);let s=e.scale??1;s!==1&&this.matrix.scale(new G(s,s,s)),this.matrix.setPosition(e.position[0],e.position[1],e.position[2]),gp(this.mesh,this.side,this.matrix),this.mesh.material.uniforms.uInk.value=e.print??1,this.mesh.visible=!0}get worldMatrix(){return this.matrix}setSheetHome(e){this.sheetHome=e}setLayerMap(e){this.layerMap=e;let t=this.sheetParts?.mesh.material;t!==void 0&&(t.uniforms.uLayerMap=e.uLayerMap,t.uniforms.uLayerShape=e.uLayerShape,t.uniforms.uLayerKey=e.uLayerKey)}get sheet(){return this.sheetParts?.mesh??null}setSheetProp(e){if(this.sheetProp===e)return;this.sheetProp=e;let t=this.sheetParts;t!==null&&t.model===null&&(t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.side.material.dispose(),this.sheetParts=null)}prepareSheet(){this.sheetParts===null&&this.makeSheet()}setAmbient(e){let t=lp.wetLapSeconds;this.wetPhase=(e%t+t)%t/t}placeSheet(e){if(e===null){this.sheetParts!==null&&(this.sheetParts.mesh.visible=!1);return}let t=this.sheetParts??this.makeSheet();this.stale&&(this.stale=!1,Jf(this.canvas,this.words,this.seed),this.texture.needsUpdate=!0);let[n,r,i]=e.folds,a=`${n.toFixed(5)}|${r.toFixed(5)}|${i.toFixed(5)}|${e.bend.toFixed(4)}`,o=t.model===null?null:this.sheetProp;if(a!==t.key){t.key=a,o!==null&&t.model!==null?(o.posePaper(t.model,e.folds,e.bend,t.positions),o.computeNormals(t.positions,t.fold.indices,t.normals)):(t.poser.pose(xd({q1:n,q2:r,q3:i},e.bend),t.positions),Cd(t.positions,t.fold.indices,t.normals));let s=t.mesh.geometry;s.getAttribute(`position`).needsUpdate=!0,s.getAttribute(`normal`).needsUpdate=!0}let{position:s,orientation:c}=e.placement;this.sheetQuat.set(c[0],c[1],c[2],c[3]);let l=this.sheetScale.set(0,0,1).applyQuaternion(this.sheetQuat).y>.9?Zf.floatLift:0;if(o!==null)this.sheetMatrix.fromArray(o.sheetMatrix(e.placement)),this.sheetMatrix.elements[13]+=l;else{this.sheetAt.set(s[0],s[1]+l,s[2]);let e=this.scale;this.sheetScale.set(e,e,e),this.sheetMatrix.compose(this.sheetAt,this.sheetQuat,this.sheetScale)}let u=e.press??0;if(u!==0&&this.sheetMatrix.scale(this.sheetScale.setScalar(1-u)),gp(t.mesh,t.side,this.sheetMatrix),t.mesh.material.uniforms.uInk.value=(e.print??1)*bp(e),xp(e,this.heroShare,t.mesh.material.uniforms.uCreases.value,t.mesh.material.uniforms.uSheetLines.value),ip(e,t.mesh.material.uniforms.uPageSheet.value),this.foldPaper){let n=t.mesh.material.uniforms;tp(e.folds,n.uRoles.value);let r=dp(e,n.uSheetLines.value.x);n.uLayerShadow.value.w=r.shadow,n.uLayerCast.value.x=r.cast,n.uLayerCast.value.y=Math.PI*Math.min(1,Math.max(0,e.folds[0])),n.uLayerLight.value.x=r.light,n.uLayerEdges.value.x=r.edges;let i=n.uLayerWet.value;i.x=this.sheetMatrix.elements[13]??0,i.z=r.wet,i.w=this.wetPhase}t.mesh.visible=!0}makeSheet(){let e=this.sheetProp?.createPaper(Zf.cells)??null,t=e?.mesh??$u({cellsAcross:Zf.cells}),n=e?.poser??Sd(t),r=t.vertexCount,i=new Float32Array(r*3),a=new Float32Array(r*3),o=new ji,s=new Y(i,3);s.setUsage(fn);let c=new Y(a,3);c.setUsage(fn),o.setAttribute(`position`,s),o.setAttribute(`normal`,c),o.setAttribute(`uv`,new Y(t.uv,2)),o.setAttribute(`aPart`,new Y(new Float32Array(r),1)),o.setIndex(new Y(t.indices,1));let[l,u,d]=M(p.swPaper),f=()=>({value:new G(1,1,1)}),m=new ta(o,new lo({name:`ensulo-boat`,glslVersion:pn,vertexShader:wd,fragmentShader:Yf,defines:mp(!1),uniforms:{...this.shared.sky,...this.shared.rig,...Of(),uLanternLight:this.shared.lantern.uLanternLight,uLanternColor:this.shared.lantern.uLanternColor,uPrint:{value:this.texture},uInk:{value:1},uBackColor:{value:new G(l,u,d)},uBoat:{value:new J(Xf.lightRange[0],Xf.body,Xf.lightRange[1],Zf.flapShade)},uBoatHull:f(),uBoatSailLit:f(),uBoatSailShade:f(),uBoatInside:f(),uBoatKeel:{value:new J(1,1,1,0)},uBoatLight:{value:new J(0,0,0,Xf.sailSplit)},uBoatForm:{value:new J(0,0,0,0)},uBoatBelly:f(),uCreases:{value:new J(0,0,0,0)},uSheetLines:{value:new J(1,0,0,0)},uRoles:{value:new J(0,0,0,0)},uPageSheet:{value:new J(0,0,0,0)},uRoleFlap:{value:ep($f.flap)},uRoleBand:{value:ep($f.band)},uLayerMap:this.layerMap?.uLayerMap??{value:Od()},uLayerShape:this.layerMap?.uLayerShape??{value:new J(1,1,0,0)},uLayerKey:this.layerMap?.uLayerKey??{value:new G(0,1,0)},uLayerShadow:{value:new J(...lp.shadowOffsetPx,lp.shadowSigmaPx,0)},uLayerShadowMul:{value:up(N[`CS-fold`].shadowTint)},uLayerCast:{value:new J(0,0,lp.castSoftPx,lp.biasM)},uLayerLight:{value:new J(0,lp.light.a,lp.light.b,0)},uLayerLightClamp:{value:new W(...lp.light.clamp)},uLayerShade:{value:ep($f.flap)},uLayerShadeFloor:{value:ep(Qf.paperShadeFloor??$f.flap)},uLayerWaterline:{value:new J(lp.waterline.px,lp.waterline.toward,0,0)},uLayerEdges:{value:new J(0,lp.sliverPx,lp.sliverShade,0)},uLayerWet:{value:new J(0,lp.wetPx,0,0)},uLayerWetMul:{value:new G(...lp.wetMul)}},side:2}));m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.name=`ensulo-sheet`,m.visible=!1;let h=hp(m);this.sheetHome?.add(m);let g={mesh:m,side:h,fold:t,poser:n,model:e,positions:i,normals:a,key:``};return this.sheetParts=g,g}get bytes(){let e=this.sheetParts,t=e===null?0:e.positions.byteLength*2+e.fold.uv.byteLength+e.fold.indices.byteLength;return Math.round(this.canvas.width*this.canvas.height*4*1.34)+t}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.side.material.dispose(),this.sheetParts?.mesh.geometry.dispose(),this.sheetParts?.mesh.material.dispose(),this.sheetParts?.side.material.dispose(),this.texture.dispose()}};function Tp(e,t){return e.properties.get(t).currentProgram??null}function Ep(e,t){return Tp(e,t)!==null}function Dp(e,t,n){let r=n.object,i=r.material;r.material=n.material;try{e.compile(n.object,t)}finally{r.material=i}}var Op=class{constructor(e,t,n,r,i){F(this,`records`,[]),F(this,`three`,void 0),F(this,`camera`,void 0),F(this,`parallel`,void 0),F(this,`now`,void 0),F(this,`timing`,void 0),this.three=e,this.camera=t,this.parallel=n,this.now=r,this.timing=i}steps(e){let t=new Map,n=new Map,r=0,i=e=>{let i=this.now();t.set(e.name,i),Dp(this.three,this.camera,e),this.three.getContext().flush(),r=this.now(),n.set(e.name,r-i)},a=e=>{let r=this.now();Tp(this.three,e.material)?.getUniforms();let i=this.now();this.records.push({name:e.name,blockingMs:(n.get(e.name)??0)+(i-r),readyMs:i-(t.get(e.name)??i),atMs:i})},o=(e,t,n)=>({name:`${e} ${t.name}`,exclusive:!0,run:()=>(n(t),`done`)}),s=(e,t,n)=>{let r=0;return{name:e,exclusive:!0,run:()=>{let e=this.now();for(;r<t.length&&(n(t[r]),r+=1,!(this.now()-e>=this.timing.batchMs)););return r<t.length?`more`:`done`}}},c=this.parallel?{name:`compile wait`,run:()=>{for(let t of e){let e=Tp(this.three,t.material);if(e!==null&&!e.isReady())return`wait`}return`done`}}:{name:`compile settle`,run:()=>this.now()-r>=this.timing.settleMs?`done`:`wait`},l=[...e].reverse();return this.parallel?[s(`compile`,e,i),c,s(`link`,l,a)]:[...e.map(e=>o(`compile`,e,i)),c,...l.map(e=>o(`link`,e,a))]}},kp={minGlowRadius:.05,rangeMetres:4.5,intensity:.75,rimLiftLstar:16,rimWidthPx:1.6,wrap:.5,bands:4,pool:{strength:.85,radius:5.2,lap:.5},swell:{before:.55,seconds:1.8},breath:{share:.06,period:3.6}},Ap={high:16,medium:8,low:0},jp={fontWaitMs:2500,fontCheckFrames:30,linkSettleMs:1500,compileCallMs:40},Mp={vignette:.08,lateralScale:1.8};function Np(e){return e-Math.floor(e)}function Pp(e,t){return e-Math.floor(e/t)*t}function Fp(e,t){return t>0?Np(e/t):0}function Ip(e,t,n){return Np(-e*t*n)}var Lp=`precision highp float;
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
in float vAlpha;
in vec2 vNoise;
in vec3 vColor;
flat in int vBand;
uniform sampler2D uNoise;
uniform vec4 uDrift;
uniform vec4 uMistLook;
layout(location = 0) out vec4 fragColor;
void main() {
float drift = vBand == 0 ? uDrift.x : vBand == 1 ? uDrift.y : vBand == 2 ? uDrift.z : uDrift.w;
float noise = texture(uNoise, vNoise + vec2(drift, 0.0)).r;
float alpha = saturate(vAlpha * (1.0 - uMistLook.x * (1.0 - noise)) * uMistLook.y);
fragColor = vec4(vColor * alpha, alpha);
}
`,Rp=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
in vec4 aMist;
in vec3 aColor;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out float vAlpha;
out vec2 vNoise;
out vec3 vColor;
flat out int vBand;
void main() {
vAlpha = aMist.x;
vNoise = aMist.yz;
vColor = aColor;
vBand = int(aMist.w + 0.5);
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`,zp={rows:12,span:2.6,lift:.25,maxDistance:1e3,noiseAngle:.35,noiseDepth:.45,keyframeHalfWidth:16/9*Math.tan(19*Math.PI/180)},Bp=Math.PI/180;function Vp(e,t){let n=e.target[0]-e.position[0],r=e.target[1]-e.position[1],i=e.target[2]-e.position[2],a=Math.atan2(r,Math.hypot(n,i)),o=(1-2*t)*Math.tan(e.fovYDeg*Bp/2);return Math.atan2(Math.sin(a)+o*Math.cos(a),Math.cos(a)-o*Math.sin(a))}function Hp(e,t,n,r,i){return e>=t||e<=n?0:e>=r?i*(t-e)/Math.max(t-r,1e-6):i*(e-n)/Math.max(r-n,1e-6)}function Up(e,t,n,r){let i=e.mistBands??[];if(i.length===0)return null;let a=n.position,o=n.target[0]-a[0],s=n.target[2]-a[2],c=Math.hypot(o,s)||1,l=[o/c,s/c],u=[-l[1],l[0]],d=t.shoreElevationDeg===void 0?null:t.shoreElevationDeg*Bp,f=[],p=[],m=[],h=[],g=1/zp.noiseAngle,_=(e,t,n)=>{let r=f.length/3;for(let r of e)for(let e of[-1,1])f.push(r.centre[0]+u[0]*r.half*e,r.centre[1],r.centre[2]+u[1]*r.half*e),p.push(r.alpha,r.half*e/r.distance*g,r.v,t),m.push(...n);for(let t=0;t+1<e.length;t++){let e=r+t*2;h.push(e,e+2,e+1,e+1,e+2,e+3)}};i.forEach((e,r)=>{let i=Vp(n,e.y[0]),o=Vp(n,e.y[1]),s=d!==null&&d<i&&d>o?d:(i+o)/2,c=M(e.color),u=d??0;if(i>u){let n=Math.max(o,u),d=Array.from({length:zp.rows+1},(r,c)=>{let u=i+(n-i)*c/zp.rows,d=t.behind;return{centre:[a[0]+l[0]*d,a[1]+d*Math.tan(u),a[2]+l[1]*d],half:d*zp.keyframeHalfWidth*zp.span,alpha:Hp(u,i,o,s,e.peak),v:(u-i)*g*2,distance:d}});_(d,r,c)}if(o<u){let t=Math.min(i,u),n=Math.max(a[1]-zp.lift,.05),d=Array.from({length:zp.rows+1},(r,c)=>{let u=o+(t-o)*c/zp.rows,d=u<-1e-4?Math.min(zp.maxDistance,n/Math.tan(-u)):zp.maxDistance;return{centre:[a[0]+l[0]*d,a[1]-n,a[2]+l[1]*d],half:d*zp.keyframeHalfWidth*zp.span,alpha:Hp(u,i,o,s,e.peak),v:(u-i)*g*2,distance:d}});_(d,r,c)}});let v=new ji;v.setAttribute(`position`,new Y(new Float32Array(f),3)),v.setAttribute(`aMist`,new Y(new Float32Array(p),4)),v.setAttribute(`aColor`,new Y(new Float32Array(m),3)),v.setIndex(h);let y=new ta(v,new lo({name:`ensulo-mist`,glslVersion:pn,vertexShader:Rp,fragmentShader:Lp,uniforms:{uNoise:{value:r},uDrift:{value:new J},uMistLook:{value:new J(zp.noiseDepth,1,0,0)}},transparent:!0,depthWrite:!1,depthTest:!0,side:2,forceSinglePass:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205}));return y.frustumCulled=!1,y.name=`ensulo-mist-${e.id}`,y.renderOrder=5,{mesh:y,drift:t.drift,travel:t.travel}}function Wp(e,t,n){let r=e.mesh.material.uniforms,i=2*zp.keyframeHalfWidth/zp.noiseAngle,a=n=>{let r=e.drift[Math.min(n,e.drift.length-1)]??0;return r===0?0:Pp(t/r*e.travel*i,1)};r.uDrift.value.set(a(0),a(1),a(2),a(3)),r.uMistLook.value.y=Math.max(0,Math.min(1,n)),e.mesh.visible=n>.001}function Gp(e,t){if(`token`in e)return p[e.token];if(e.role!==void 0&&t!==void 0){let n=t.tints[e.role];if(n!==void 0)return n}return e.color}function Kp(e,t=null){let n=_[e];if(t===null||t.from===null||t.kind===`rush`)return[n];let r=[n,_[t.to],_[t.from]];return r.filter((e,t)=>r.indexOf(e)===t)}var qp={stream:[`theatre`,`zero`],jitter:.2,innerX:.18,innerY:[-.75,-.35],innerScale:.6,opacity:[.55,.95]},Jp=Math.PI*2;function Yp(e){return Number.isFinite(e)?Math.max(0,Math.floor(e)):0}function Xp(e,t){let n=v(t,...qp.stream),r=Yp(e.droplets),i=r+Yp(e.inner),[a,o]=e.radii,[s,c]=e.dropletRadius,l=Math.cos(e.rotationY),u=-Math.sin(e.rotationY),[d,f,p]=e.center,m=[];for(let e=0;e<i;e++){let t=e>=r,i,h,g;if(t)i=n.range(-qp.innerX,qp.innerX)*a,h=n.range(qp.innerY[0],qp.innerY[1])*o,g=n.range(s,c)*qp.innerScale;else{let t=Jp*(e+n.range(-qp.jitter,qp.jitter))/r;i=a*Math.cos(t),h=o*Math.sin(t),g=n.range(s,c)}let _=n.range(qp.opacity[0],qp.opacity[1]),v=n.next(),y=n.next();m.push({inner:t,x:i,y:h,position:[d+l*i,f+h,p+u*i],radius:g,opacity:_,bobPhase:v,twinklePhase:y})}return m}function Zp(e,t,n){let r=Number.isFinite(n)?n:0,i=e.bob.period>0?e.bob.period:1;return e.bob.height*Math.sin(Jp*(r/i+t.bobPhase))}var Qp={count:4,stagger:1.5,life:6,from:.18,to:1.15,fadeIn:.5,opacityNear:.95,scaleNear:.2,opacityFar:.22,scaleFar:.95};function $p(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function em(e,t){let n=Number.isFinite(t)?Math.max(0,t):0,r=Math.max(.001,e.life),i=[];for(let t=0;t<e.count;t++){let a=n-t*e.stagger,o=a-Math.floor(a/r)*r,s=Math.sin(o/r*Math.PI/2),c=e.from+(e.to-e.from)*s,{opacityNear:l,scaleNear:u,opacityFar:d,scaleFar:f,fadeIn:p}=Qp,m=Math.min(1,Math.max(0,(c-u)/(f-u))),h=l+(d-l)*m;i.push({radius:e.maxRadius*c,alpha:$p(0,p,o)*h*(1-$p(f,e.to,c))})}return i}var tm={level:0,speed:.2,flowCycle:3,ripples:.5,breeze:[.07,.03,-.03,.05],swellLength:6,standingLength:2.3,shoreWidth:1.2};function nm(e,t){return{swell:e.swell,standingWaves:e.standingWaves,foam:e.foam,rocks:e.rocks??[],level:e.level??tm.level,speed:e.speed??t??tm.speed,flowCycle:e.flowCycle??tm.flowCycle,ripples:e.ripples??tm.ripples,breeze:e.breeze??tm.breeze,swellLength:e.swellLength??tm.swellLength,standingLength:e.standingLength??tm.standingLength,lines:e.lines??null,...e.waveRows===void 0?{}:{waveRows:e.waveRows},shore:e.shore??{width:tm.shoreWidth},channel:e.channel??null,shorelines:e.shorelines??[]}}var rm={bands:5,bandStrength:1,rampGamma:1,reflection:.6,glints:{sun:1,slivers:.2,spread:.25},lines:{along:0,across:0},shoreStrength:0},im={sunGlitter:p.nileMist,lanternGlitter:p.nileMist,foam:p.nileMist,ripple:p.nileMist,currentLine:p.nileMist,streak:p.nileMist,horizonLine:p.nileMist},am=Object.keys(im);function om(e){let t=e.water,n=e.tints,r=Object.fromEntries(am.map(e=>[e,t.colors?.[e]??n[e]??im[e]]));return{bands:t.bands??rm.bands,bandStrength:t.bandStrength??rm.bandStrength,rampGamma:t.rampGamma??rm.rampGamma,reflection:t.reflection??rm.reflection,glints:{sun:t.glints?.sun??rm.glints.sun,slivers:t.glints?.slivers??rm.glints.slivers,spread:t.glints?.spread??rm.glints.spread},lines:t.lines??rm.lines,shoreStrength:t.shoreStrength??rm.shoreStrength,colors:r}}var sm=`precision highp float;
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
uniform vec3 uHazeColor;
uniform vec4 uVeil;
float veilCover(float distance) {
return uVeil.x * smoothstep(uVeil.y, uVeil.z, distance);
}
uniform sampler2D uSkyRamp;
uniform sampler2D uSunHaloRamp;
uniform vec4 uSkyShape;
uniform vec3 uSunDirection;
uniform vec3 uSunDisc;
uniform vec3 uSunHalo;
uniform vec4 uSunShape;
vec3 skyColor(vec3 dir, float withDisc) {
float horizontal = max(length(dir.xz), 1e-4);
float tanElevation = max(dir.y, 0.0) / horizontal;
float u = 1.0 - saturate(tanElevation / uSkyShape.x);
vec3 col = texture(uSkyRamp, vec2(u, 0.5)).rgb;
float haze = (1.0 - smoothstep(0.0, uSkyShape.y, tanElevation)) * uSkyShape.z;
col = mix(col, uHazeColor, haze);
if (uSunShape.w > 0.5) {
float cosAngle = dot(dir, uSunDirection);
float angle = acos(clamp(cosAngle, -1.0, 1.0));
vec4 halo = texture(uSunHaloRamp, vec2(saturate(angle / uSunShape.y), 0.5));
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(halo.rgb), halo.a));
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
float disc = smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle) * uSunShape.z;
col = mix(col, uSunDisc, disc * withDisc);
}
return col;
}
float sunDiscCover(vec3 dir) {
if (uSunShape.w < 0.5 || uSunShape.z < 0.5) return 0.0;
float cosAngle = dot(dir, uSunDirection);
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
return smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle);
}
in vec2 vUv;
in vec3 vView;
flat in vec4 vShape;
flat in vec4 vColor;
flat in vec4 vColor2;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uSunScreen;
uniform vec4 uSpriteLook;
uniform vec4 uWaterPlane;
uniform vec4 uGlowDepth;
layout(location = 0) out vec4 fragColor;
#define KIND_DISC 0
#define KIND_RING 1
#define KIND_GLOW 2
#define KIND_POINT 3
float waterDepthAlong(vec3 view) {
float toward = dot(uWaterPlane.xyz, view);
float t = toward < -1e-6 ? uWaterPlane.w / toward : 2.0;
if (t <= 0.0 || t >= 1.0) return 1.0;
vec4 clip = projectionMatrix * vec4(view * t, 1.0);
return clip.z / clip.w * 0.5 + 0.5;
}
vec4 overInSrgb(vec3 srgb, float alpha, vec3 behind) {
vec3 base = max(behind, vec3(1e-4));
vec3 target = srgbToLinear(mix(linearToSrgb(base), srgb, alpha));
vec3 need = 1.0 - target / base;
float cover = saturate(max(alpha, max(need.r, max(need.g, need.b))));
return vec4(max(target - base * (1.0 - cover), vec3(0.0)), cover);
}
void main() {
int kind = int(vShape.y + 0.5);
float r = length(vUv);
float aa = max(fwidth(r), 1e-4);
vec3 color = vColor.rgb;
float alpha = vColor.a;
vec3 behind = skyColor(normalize(transpose(mat3(viewMatrix)) * vView), 0.0);
float depth = gl_FragCoord.z;
vec4 outColor;
if (kind == KIND_GLOW) {
float t = saturate(r);
float mid = uSpriteLook.z;
float turn = saturate(t / max(mid, 1e-3));
vec3 srgb = mix(linearToSrgb(vColor.rgb), linearToSrgb(vColor2.rgb), turn);
float outer = saturate((t - mid) / max(1.0 - mid, 1e-3));
float a = alpha * (t < mid ? mix(1.0, vColor2.a, turn) : mix(vColor2.a, 0.0, outer));
outColor = overInSrgb(srgb, a, behind);
} else if (kind == KIND_RING) {
float halfWidth = vColor2.x;
alpha *= 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(r - (1.0 - halfWidth)));
outColor = vec4(color * alpha, alpha);
} else if (kind == KIND_DISC) {
alpha *= 1.0 - smoothstep(1.0 - 0.5 * aa, 1.0 + 0.5 * aa, r);
if (uSunScreen.z > 0.5) {
vec2 toSun = normalize(uSunScreen.xy - gl_FragCoord.xy);
float rim = smoothstep(1.0 - uSpriteLook.y, 1.0 - aa, r) * saturate(dot(normalize(vUv + 1e-5), toSun));
color = mix(color, vec3(max(color.r, max(color.g, color.b))), rim * uSpriteLook.x);
}
outColor = vec4(color * alpha, alpha);
} else {
alpha *= 1.0 - smoothstep(1.0 - aa, 1.0, r);
outColor = vec4(color * alpha, alpha);
}
depth = min(depth, waterDepthAlong(vView) - uGlowDepth.x);
gl_FragDepth = depth;
fragColor = outColor;
}
`,cm=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
in vec3 aCenter;
in vec4 aShape;
in vec4 aColor;
in vec4 aColor2;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec4 uViewport;
out vec2 vUv;
out vec3 vView;
flat out vec4 vShape;
flat out vec4 vColor;
flat out vec4 vColor2;
#define KIND_DISC 0
#define KIND_RING 1
#define KIND_GLOW 2
#define KIND_POINT 3
#define DISC_QUAD 1.5
void main() {
int kind = int(aShape.y + 0.5);
vec4 view = viewMatrix * vec4(aCenter, 1.0);
view.z -= aShape.w;
vec2 corner = position.xy;
if (kind == KIND_POINT) {
vec4 clip = projectionMatrix * view;
vec2 radiusPx = vec2(max(aShape.x * uViewport.z, aShape.z));
clip.xy += corner * radiusPx * 2.0 / uViewport.xy * clip.w;
gl_Position = clip;
} else {
if (kind == KIND_DISC) corner *= DISC_QUAD;
view.xy += corner * vec2(aShape.x, aShape.x * aShape.z);
gl_Position = projectionMatrix * view;
}
vUv = corner;
vView = view.xyz;
vShape = aShape;
vColor = aColor;
vColor2 = aColor2;
}
`,lm={disc:0,ring:1,glow:2,point:3},Q={twinkle:.18,twinklePeriod:2.6,highlightShare:.4,highlightPx:1.3,highlightOpacity:.85,crescentLift:.6,crescentWidth:.35,ringPx:12,ringOpacity:.14,moteOpacity:[.3,.8],duskFadeIn:1.1,starTwinkle:.3,starPeriod:[3.5,6.5],fireflyWander:.55,fireflyPeriod:[9,16],fireflyBlink:[3.4,5.6],fireflyHalo:.28,moteDrift:.35,moteRise:.06,motePeriod:[7,13],glowMid:.18,glowMidOpacity:.7,glowPush:.6,overMistMetres:.01,glowWaterDepthBias:4e-6,amberMidOpacity:.55,coreMinRadiusPx:1},um={center:3,shape:4,color:4,color2:4};function dm(e,t){let n=1/0;for(let r of t)r<e&&r<n&&(n=r);return Number.isFinite(n)?Math.max(n-Q.overMistMetres,0):null}function fm(e){return e===void 0?[]:[e.front,e.behind]}function pm(e,t){let n=new lo({name:`ensulo-sprites`,glslVersion:pn,vertexShader:cm,fragmentShader:sm,defines:Md(),uniforms:e,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:t>0?213:200,blendDstAlpha:201,forceSinglePass:!0});return n.blendAlpha=t,n}function mm(e,t){return{...e.sky??{},uViewport:e.viewport,uSunScreen:e.sunScreen,uSpriteLook:{value:new J(Q.crescentLift,Q.crescentWidth,Q.glowMid,0)},uWaterPlane:t,uGlowDepth:{value:new J(Q.glowWaterDepthBias,0,0,0)}}}function hm(e,t,n){let r=e.elements,i=r[4],a=r[5],o=r[6],s=r[4]*t+r[12],c=r[5]*t+r[13],l=r[6]*t+r[14];n.set(i,a,o,i*s+a*c+o*l)}var gm=class{constructor(e,t){F(this,`mesh`,void 0),F(this,`center`,void 0),F(this,`shape`,void 0),F(this,`color`,void 0),F(this,`color2`,void 0),F(this,`count`,0),F(this,`capacity`,void 0),this.capacity=Math.max(1,e);let n=new Vo;n.setAttribute(`position`,new Y(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=e=>{let t=new aa(new Float32Array(this.capacity*e),e);return t.setUsage(fn),t};this.center=r(um.center),this.shape=r(um.shape),this.color=r(um.color),this.color2=r(um.color2),n.setAttribute(`aCenter`,this.center),n.setAttribute(`aShape`,this.shape),n.setAttribute(`aColor`,this.color),n.setAttribute(`aColor2`,this.color2),n.instanceCount=0,this.mesh=new ta(n,t),this.mesh.frustumCulled=!1}begin(){this.count=0}push(e,t,n,r){if(this.count>=this.capacity)return;let i=this.count++;this.center.array.set(e,i*um.center),this.shape.array.set(t,i*um.shape),this.color.array.set(n,i*um.color),this.color2.array.set(r,i*um.color2)}end(){this.mesh.geometry.instanceCount=this.count;for(let e of[this.center,this.shape,this.color,this.color2])e.needsUpdate=!0,e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize);this.mesh.visible=this.count>0}dispose(){this.mesh.geometry.dispose()}};function _m(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])*Math.tan(jd(1/1600))}function vm(e,t,n){return e.tints[t]??n}function ym(e,t){let[n,r,i]=M(e);return[n,r,i,t]}var bm=class{constructor(e,t){F(this,`glows`,void 0),F(this,`plain`,void 0),F(this,`bright`,void 0),F(this,`glowBatch`,void 0),F(this,`plainBatch`,void 0),F(this,`brightBatch`,void 0),F(this,`sections`,[]),F(this,`particleShare`,1),F(this,`viewport`,void 0),F(this,`waterPlane`,{value:new J(0,1,0,-1e6)});let n={...t.sky??{},uViewport:t.viewport,uSunScreen:t.sunScreen,uSpriteLook:{value:new J(Q.crescentLift,Q.crescentWidth,Q.glowMid,0)},uWaterPlane:this.waterPlane,uGlowDepth:{value:new J(Q.glowWaterDepthBias,0,0,0)}},r=e=>{let t=new lo({name:`ensulo-sprites`,glslVersion:pn,vertexShader:cm,fragmentShader:sm,defines:Md(),uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:e>0?213:200,blendDstAlpha:201,forceSinglePass:!0});return t.blendAlpha=e,t};this.viewport=t.viewport;let i=0,a=0,o=0;for(let{section:n,keyEye:r}of e){let e=this.buildSection(n,r,t.seed);this.sections.push(e),i+=e.glows.length,a+=e.droplets.length+e.motes.length+e.dusk.length+1,o+=e.droplets.length+e.glows.length+e.dusk.length}this.glowBatch=new gm(i,r(t.glowBloom)),this.plainBatch=new gm(a,r(0)),this.brightBatch=new gm(o,r(t.coreBloom)),this.glows=this.glowBatch.mesh,this.plain=this.plainBatch.mesh,this.bright=this.brightBatch.mesh,this.glows.name=`ensulo-glows`,this.plain.name=`ensulo-sprites`,this.bright.name=`ensulo-cores`,this.glows.renderOrder=9,this.plain.renderOrder=10,this.bright.renderOrder=11}setParticleShare(e){this.particleShare=Math.min(1,Math.max(0,e))}setWaterPlane(e,t){let n=e.elements,r=n[4],i=n[5],a=n[6],o=n[4]*t+n[12],s=n[5]*t+n[13],c=n[6]*t+n[14];this.waterPlane.value.set(r,i,a,r*o+i*s+a*c)}update(e,t){this.glowBatch.begin(),this.plainBatch.begin(),this.brightBatch.begin();let n=vm(t,`droplet`,p.nileMist),r=vm(t,`mote`,p.nileMist);for(let i of this.sections)if(e.drawn===void 0||e.drawn===null||e.drawn.has(i.section.id)){e.droplets!==null&&i.zero!==void 0&&this.zero(i,e.droplets,n,e.forming??null),this.motes(i,e.mist,r),e.dusk!==void 0&&e.dusk!==null&&i.dusk.length>0&&this.dusk(i,e.dusk,e.mist,t);for(let n of i.glows){let r=n.section===`source`?e.springLantern??1:1;r<=0||this.glow(n,e.lantern,e.eye,t,n.section===e.section,r)}}this.glowBatch.end(),this.plainBatch.end(),this.brightBatch.end()}dispose(){this.glowBatch.dispose(),this.plainBatch.dispose(),this.brightBatch.dispose(),this.glows.material.dispose(),this.plain.material.dispose(),this.bright.material.dispose()}zero(e,t,n,r){let i=e.zero;if(i===void 0)return;let a=Math.PI*2,[o,s]=i.radii,c=[i.center[0],i.center[1]-s*1.04,i.center[2]];for(let o of e.droplets){let e=o.rest,l=Mu(e.inner?.9+.1*e.bobPhase:.85*(.5+.5*e.y/s),r);if(l<=0)continue;let u=Zp(i,e,t),d=1-Q.twinkle*(.5+.5*Math.sin(a*(t/Q.twinklePeriod+e.twinklePhase))),f=[e.position[0],e.position[1]+u,e.position[2]],p=1,m=1;if(l<1){let{across:e,up:t}=Nu(l);f=[c[0]+(f[0]-c[0])*e,c[1]+(f[1]-c[1])*t,c[2]+(f[2]-c[2])*e],p=Math.min(1,l/.18),m=.55+.45*l}this.plainBatch.push(f,[e.radius*m,lm.disc,1,0],ym(n,e.opacity*d*p),[0,0,0,0]),o.highlight&&this.brightBatch.push(f,[Q.highlightPx,lm.point,0,0],ym(n,Q.highlightOpacity*d*p),[0,0,0,0])}let l=Mu(1,r);l<=0||this.plainBatch.push(i.center,[o,lm.ring,s/o,0],ym(n,Q.ringOpacity*l),[e.ringHalfWidth,0,0,0])}motes(e,t,n){let r=Math.PI*2,i=Math.round(e.motes.length*this.particleShare);for(let a=0;a<i;a++){let i=e.motes[a],o=r*(t/i.period+i.phase),s=[i.position[0]+Q.moteDrift*Math.sin(o),i.position[1]+Q.moteRise*Math.sin(o*.61+1.3),i.position[2]+Q.moteDrift*Math.cos(o*.83)],c=.75+.25*Math.sin(o*2.3+i.phase*5);this.plainBatch.push(s,[i.radiusPx,lm.point,0,0],ym(n,i.opacity*c),[0,0,0,0])}}dusk(e,t,n,r){let i=Math.PI*2,a=vm(r,`star`,p.nileMist),o=vm(r,`firefly`,p.nileMist),{x:s,y:c}=this.viewport.value,l=Math.min(2.6,Math.max(1,1.25*c/Math.max(s,1)));for(let r of e.dusk){let e=Math.min(1,Math.max(0,(t-r.out)/Q.duskFadeIn));if(e<=0)continue;if(r.kind===`star`){let t=1-Q.starTwinkle*(.5+.5*Math.sin(i*(n/r.period+r.phase)));this.plainBatch.push(r.position,[r.radiusPx*l,lm.point,Q.coreMinRadiusPx,0],ym(a,e*t),[0,0,0,0]);continue}let s=i*(n/r.period+r.phase),c=[r.position[0]+Q.fireflyWander*Math.sin(s),r.position[1]+Q.fireflyWander*.45*Math.sin(s*1.7+1.3),r.position[2]+Q.fireflyWander*Math.cos(s*.83)],u=((n/r.blink+r.phase*7)%1+1)%1,d=Math.min(1,u/.22),f=Math.min(1,Math.max(0,(.72-u)/.3)),p=e*d*d*(3-2*d)*f*f*(3-2*f);p<=.01||(this.plainBatch.push(c,[r.radiusPx*l*2.4,lm.point,0,0],ym(o,p*Q.fireflyHalo),[0,0,0,0]),this.brightBatch.push(c,[r.radiusPx*l,lm.point,Q.coreMinRadiusPx,0],ym(o,p),[0,0,0,0]))}}glow(e,t,n,r,i,a=1){let o=e.spec,s=e.position,c=Math.hypot(s[0]-n[0],s[1]-n[1],s[2]-n[2]),l=i?dm(c,e.sheets):null,u=s,d=o.push??Q.glowPush,f=e.tangent*c;if(l!==null){let t=l/Math.max(c,1e-6);u=[n[0]+(s[0]-n[0])*t,n[1]+(s[1]-n[1])*t,n[2]+(s[2]-n[2])*t],d=0,f=e.tangent*l}let m=o.pulse,h=m===void 0?1:.5+.5*Math.sin(Math.PI*2*t/m.period),g=m===void 0?1:m.scale[0]+(m.scale[1]-m.scale[0])*h,_=a*(o.glowOpacity??1)*(m===void 0?1:m.opacity[0]+(m.opacity[1]-m.opacity[0])*h),v=vm(r,`lanternCore`,p.swPaper),y=o.kind===`lantern`?vm(r,`lanternHalo`,v):v,b=o.kind===`lantern`?vm(r,`lanternGlow`,p.sipiFirefall):vm(r,`fishingLamp`,v),x=o.kind===`lantern`?Q.glowMidOpacity:Q.amberMidOpacity;this.glowBatch.push(u,[f*g,lm.glow,1,d],ym(y,_),ym(b,x*a)),o.coreRadiusPx!==void 0&&this.brightBatch.push(u,[o.coreRadiusPx*g,lm.point,Q.coreMinRadiusPx,0],ym(v,a*Math.min(1,.4+.6*_)),[0,0,0,0])}buildSection(e,t,n){let r=e.effects??{},i=[],a=r.zero;if(a!==void 0){let t=v(n,e.id,`zero`,`highlights`);for(let e of Xp(a,n))i.push({rest:e,highlight:t.next()<Q.highlightShare})}let o=[],s=r.motes;if(s!==void 0){let t=v(n,e.id,`motes`),{min:r,max:i}=s.region;for(let e=0;e<s.count;e++)o.push({position:[t.range(r[0],i[0]),t.range(r[1],i[1]),t.range(r[2],i[2])],radiusPx:t.range(s.radiusPx[0],s.radiusPx[1]),opacity:t.range(Q.moteOpacity[0],Q.moteOpacity[1]),phase:t.next(),period:t.range(Q.motePeriod[0],Q.motePeriod[1])})}let c=[];for(let t of r.dusk??[]){let r=v(n,e.id,`dusk`,t.kind);t.at.forEach((e,n)=>{c.push({kind:t.kind,position:e,radiusPx:r.range(t.radiusPx[0],t.radiusPx[1]),out:t.from+(t.until-t.from)*n/Math.max(1,t.at.length-1),phase:r.next(),period:t.kind===`star`?r.range(Q.starPeriod[0],Q.starPeriod[1]):r.range(Q.fireflyPeriod[0],Q.fireflyPeriod[1]),blink:r.range(Q.fireflyBlink[0],Q.fireflyBlink[1])})})}let l=[],u=fm(r.mist);for(let t of r.lights??[]){let n=e.anchors.find(e=>e.id===t.anchor);n!==void 0&&l.push({spec:t,position:n.position,tangent:Math.tan(jd(t.glowRadius)),section:e.id,sheets:u})}return{section:e,droplets:i,zero:a,ringHalfWidth:a===void 0?0:.5*Q.ringPx*_m(a.center,t)/Math.max(a.radii[0],.001),motes:o,glows:l,dusk:c}}},xm={mode:`camera`,cameraElevationDeg:45,cameraSideDeg:10,sunMinElevationDeg:26.57,wrap:.35,groundBounce:.55},Sm={tint:.25,kernelSigmas:2,minKernelTexels:1.25,maxDistance:140,fadeDistance:30,sizeStep:4,margin:1.5,normalOffsetTexels:1.5,depthBias:.03,taps:{high:16,medium:8,low:0},water:1},Cm={technique:`drop`,lowTechnique:`contact`,taps:{high:16,medium:8,low:8},scale:.5,maxTexels:36e4,depthBias:2e-6},wm={texelsPerSigma:2,marginSigmas:3,maxTileTexels:256,atlasWidth:1024,gap:.02},Tm={mode:xm.mode,cameraElevationDeg:xm.cameraElevationDeg,cameraSideDeg:xm.cameraSideDeg,sunMinElevationDeg:xm.sunMinElevationDeg,groundBounce:xm.groundBounce,shadowTint:Sm.tint};function Em(e,t){let n=zd(e.shadowTint,t),r=e.fill.intensity;return[r*n[0],r*n[1],r*n[2]]}function Dm(e){return e.sun===null?h(e.key.direction??[0,1,0]):h(m(e.sun.azimuthDeg,e.sun.elevationDeg))}function Om(e,t){let n=Math.hypot(e[0],e[2]),r=Math.atan2(e[1],n),i=t*Math.PI/180;return r>=i||n<1e-6?h(e):[e[0]/n*Math.cos(i),Math.sin(i),e[2]/n*Math.cos(i)]}function km(e,t,n,r){let i=h(l(e,[0,1,0])),a=u(t,i)>=0?1:-1,o=n*Math.PI/180,s=r*Math.PI/180,c=-e[0]*Math.cos(o)+i[0]*a*Math.sin(o),d=-e[2]*Math.cos(o)+i[2]*a*Math.sin(o);return h([c*Math.cos(s),Math.sin(s),d*Math.cos(s)])}function Am(e,t,n=Tm){let r=Dm(e),i=Math.hypot(t[0],t[2]),a=i>1e-6?[t[0]/i,0,t[2]/i]:[0,0,-1],o=[-a[0],0,-a[2]],s=n.mode===`camera`?km(a,r,n.cameraSideDeg,n.cameraElevationDeg):Om(r,n.sunMinElevationDeg),c=(e,t)=>{let n=M(e);return[n[0]*t,n[1]*t,n[2]*t]},l=c(e.key.color,e.key.intensity);return{sunDirection:r,keyDirection:r,shadowDirection:s,keyColor:l,fillSky:c(e.fill.color,e.fill.intensity),fillGround:c(te(e.water.stops,.5).color,e.fill.intensity*n.groundBounce),shadowFilter:Em(e,n.shadowTint),backlightColor:l,referenceNormal:o}}function jm(e,t=256){let n=new Uint8Array(t*4);for(let r=0;r<t;r++){let i=t===1?0:r/(t-1),{color:a,alpha:o}=te(e,i),[s,c,l]=ee(a);n[r*4]=Math.round(s*255),n[r*4+1]=Math.round(c*255),n[r*4+2]=Math.round(l*255),n[r*4+3]=Math.round(Math.min(1,Math.max(0,o))*255)}return n}function Mm(e,t){let n=new ia(jm(e),256,1);return n.colorSpace=on,n.wrapS=ze,n.wrapT=ze,n.magFilter=B,n.minFilter=B,n.generateMipmaps=!1,n.name=t,n.needsUpdate=!0,n}function Nm(e,t){let n=e.image.data;n instanceof Uint8Array&&n.set(jm(t,e.image.width)),e.needsUpdate=!0}var Pm=Math.PI/180;function Fm(e,t){let[n,r,i]=M(t);return e.set(n,r,i)}function Im(e){if(e.sun!==null){let[t,n,r]=m(e.sun.azimuthDeg,e.sun.elevationDeg);return new G(t,n,r).normalize()}let t=e.key.direction??[0,1,0];return new G(t[0],t[1],t[2]).normalize()}function Lm(e){return e.sun===null?[{at:0,color:e.haze.color,alpha:0}]:e.sun.haloStops??[{at:0,color:e.sun.halo,alpha:1},{at:1,color:e.sun.halo,alpha:0}]}function Rm(e,t=Ad.fallbackTopElevationDegrees){let n={uSkyRamp:{value:Mm(e.sky,`ensulo-sky-ramp`)},uSunHaloRamp:{value:Mm(Lm(e),`ensulo-sun-halo-ramp`)},uSkyShape:{value:new J},uHazeColor:{value:new G},uSunDirection:{value:new G(0,1,0)},uSunDisc:{value:new G},uSunHalo:{value:new G},uSunShape:{value:new J},uFog:{value:new J(1e3,0,0,0)},uVeil:{value:new J(0,1,2,0)}};return zm(n,e,!1,t),n}function zm(e,t,n=!0,r=Ad.fallbackTopElevationDegrees){n&&(Nm(e.uSkyRamp.value,t.sky),Nm(e.uSunHaloRamp.value,Lm(t)));let i=t.skyTopElevationDeg??r;e.uSkyShape.value.set(Math.tan(i*Pm),Math.tan(Ad.hazeBandDegrees*Pm),Ad.hazeOpacity,0),Fm(e.uHazeColor.value,t.haze.color),e.uSunDirection.value.copy(Im(t)),t.sun===null?e.uSunShape.value.set(1,1,0,0):(Fm(e.uSunDisc.value,t.sun.disc),Fm(e.uSunHalo.value,t.sun.halo),e.uSunShape.value.set(Math.cos(jd(t.sun.discSize)),Math.max(jd(t.sun.haloSize),1e-4),+(t.sun.discSize>0),1))}function Bm(e,t,n){return e+(t-e)*n}function Vm(e,t,n){return[Bm(e[0],t[0],n),Bm(e[1],t[1],n),Bm(e[2],t[2],n)]}var Hm=new Map;function Um(e){let t=Hm.get(e);if(t===void 0){let n=e.sun===null?[{at:0,color:e.haze.color,alpha:0}]:e.sun.haloStops??[{at:0,color:e.sun.halo,alpha:1},{at:1,color:e.sun.halo,alpha:0}];t={sky:jm(e.sky,256),halo:jm(n,256)},Hm.set(e,t)}return t}function Wm(e,t,n,r){if(!(e instanceof Uint8Array))return!1;for(let i=0;i<e.length;i++)e[i]=Math.round(Bm(t[i],n[i],r));return!0}function Gm(e,t,n,r){let i=Um(t),a=Um(n);Wm(e.uSkyRamp.value.image.data,i.sky,a.sky,r)&&(e.uSkyRamp.value.needsUpdate=!0),Wm(e.uSunHaloRamp.value.image.data,i.halo,a.halo,r)&&(e.uSunHaloRamp.value.needsUpdate=!0);let o=e=>Math.tan((e.skyTopElevationDeg??Ad.fallbackTopElevationDegrees)*Math.PI/180);e.uSkyShape.value.set(Bm(o(t),o(n),r),Math.tan(Ad.hazeBandDegrees*Math.PI/180),Ad.hazeOpacity,0),e.uHazeColor.value.set(...Vm(M(t.haze.color),M(n.haze.color),r));let s=Im(t),c=Im(n);e.uSunDirection.value.copy(s).lerp(c,r).normalize();let l=t.sun??n.sun,u=n.sun??t.sun;if(l===null||u===null){e.uSunShape.value.set(1,1,0,0);return}e.uSunDisc.value.set(...Vm(M(l.disc),M(u.disc),r)),e.uSunHalo.value.set(...Vm(M(l.halo),M(u.halo),r));let d=Bm(jd(l.discSize),jd(u.discSize),r),f=Bm(jd(l.haloSize),jd(u.haloSize),r),p=(t.sun===null?r:1)*(n.sun===null?1-r:1);e.uSunShape.value.set(Math.cos(d),Math.max(f,1e-4),+(l.discSize>0||u.discSize>0),+(p>.5))}function Km(e,t){return Am(e,[t.target[0]-t.position[0],t.target[1]-t.position[1],t.target[2]-t.position[2]])}function qm(e,t,n,r){let i=Km(t.look,t.poses.landscape),a=Km(n.look,n.poses.landscape),o=(e,t,n)=>{e.set(...Vm(t,n,r))};o(e.uKeyDirection.value,i.keyDirection,a.keyDirection),e.uKeyDirection.value.normalize(),o(e.uShadowDirection.value,i.shadowDirection,a.shadowDirection),e.uShadowDirection.value.normalize(),o(e.uKeyColor.value,i.keyColor,a.keyColor),o(e.uFillSky.value,i.fillSky,a.fillSky),o(e.uFillGround.value,i.fillGround,a.fillGround),o(e.uShadowFilter.value,i.shadowFilter,a.shadowFilter),o(e.uBacklightColor.value,i.backlightColor,a.backlightColor);let s=h(Vm(i.referenceNormal,a.referenceNormal,r));e.uReferenceNormal.value.set(...s),e.uRig.value.set(xm.wrap,0,0,0),o(e.uKeyframeEye.value,t.poses.landscape.position,n.poses.landscape.position),o(e.uFogEye.value,t.poses.reference.position,n.poses.reference.position)}function Jm(e,t,n){return{gradeFrom:e.grade,gradeTo:t.grade,gradeWeight:n,vignette:Bm(e.post.vignette,t.post.vignette,n),vignetteTint:Vm(M(e.shadowTint),M(t.shadowTint),n),bloom:Bm(e.post.bloom,t.post.bloom,n),grain:Bm(e.post.grain,t.post.grain,n),tiltShift:Bm(e.post.tiltShift,t.post.tiltShift,n)}}function Ym(e,t=0){let n=e.target[0]-e.position[0],r=e.target[1]-e.position[1],i=e.target[2]-e.position[2],a=-Math.atan2(r,Math.hypot(n,i))+e.fovYDeg*Math.PI/360,o=Math.max(.05,e.position[1]-t);return a>.005?o/Math.tan(a):1e3}function Xm(e,t,n){let r=e.id===`CS-itanda`?e:t;return Zm(e,t,n)*(Mp.vignette-r.post.vignette)}function Zm(e,t,n){return(e.id===`CS-itanda`?1-n:0)+(t.id===`CS-itanda`?n:0)}function Qm(e,t,n){return(e.id===`CS-banks`?1-n:0)+(t.id===`CS-banks`?n:0)}var $m=null;function eh(){return $m===null&&($m=new ji,$m.setAttribute(`position`,new Y(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),$m}function th(e){let t=new ta(eh(),e);return t.frustumCulled=!1,t}var nh={radius:.75,inner:.6,maxOpacity:.5},rh={framesPerSecond:24};function ih(){return{VIGNETTE_RADIUS:Nf(nh.radius),VIGNETTE_INNER:Nf(nh.inner)}}var ah={pivot:.5,warmthScale:.12,shoulderStart:.995,maxTintDeltaE:.8},oh={"CS-spring":.12,"CS-page":.32,"CS-fold":.5,"CS-release":.13,"CS-itanda":.16,"CS-deep":.16,"CS-banks":.36,"CS-landing":.13,"CS-long-river":.21,"CS-predawn":.12},sh={shutter:1/30,from:1.5,full:1.9,most:.006,keepMetres:1.5,keepFeather:1.8};function ch(e){let t=(e-sh.from)/(sh.full-sh.from),n=Math.min(1,Math.max(0,t));return n*n*(3-2*n)}function lh(e,t,n,r,i){let a=ch(Math.hypot(t[0],t[1],t[2]));if(a<=0)return null;let o=e,s=sh.shutter*a,[c,l,u]=[t[0]*s,t[1]*s,t[2]*s],d=[o[0],o[8],o[12],o[1],o[9],o[13],o[3],o[11],o[15]],f=d[0]*(d[4]*d[8]-d[5]*d[7])-d[1]*(d[3]*d[8]-d[5]*d[6])+d[2]*(d[3]*d[7]-d[4]*d[6]);if(Math.abs(f)<1e-12)return null;let p=[(d[4]*d[8]-d[5]*d[7])/f,(d[2]*d[7]-d[1]*d[8])/f,(d[1]*d[5]-d[2]*d[4])/f,(d[5]*d[6]-d[3]*d[8])/f,(d[0]*d[8]-d[2]*d[6])/f,(d[2]*d[3]-d[0]*d[5])/f,(d[3]*d[7]-d[4]*d[6])/f,(d[1]*d[6]-d[0]*d[7])/f,(d[0]*d[4]-d[1]*d[3])/f],m=[...d];m[2]+=o[0]*c+o[4]*l+o[8]*u,m[5]+=o[1]*c+o[5]*l+o[9]*u,m[8]+=o[3]*c+o[7]*l+o[11]*u;let h=[];for(let e=0;e<3;e++)for(let t=0;t<3;t++)h.push(m[e*3]*p[t]+m[e*3+1]*p[3+t]+m[e*3+2]*p[6+t]);let g=[.5,.5,0];if(i!==null){let e=o[3]*i[0]+o[7]*i[1]+o[11]*i[2]+o[15];if(e>1e-6){let t=(o[0]*i[0]+o[4]*i[1]+o[8]*i[2]+o[12])/e,n=(o[1]*i[0]+o[5]*i[1]+o[9]*i[2]+o[13])/e;g=[t/2+.5,n/2+.5,sh.keepMetres*r/e/2]}}return{ground:h,front:[p[6],p[7],p[8]],most:sh.most*n,keep:g,aspect:n}}var uh=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 vUv;
uniform sampler2D uSource;
uniform sampler2D uBase;
uniform vec4 uTexel;
uniform vec4 uLevel;
layout(location = 0) out vec4 fragColor;
vec3 masked(vec2 uv) {
vec4 c = texture(uSource, uv);
return c.rgb * c.a;
}
void main() {
vec2 h = uTexel.xy;
int mode = int(uTexel.z + 0.5);
vec3 sum;
if (mode == 0) {
sum = masked(vUv) * 4.0 + masked(vUv + vec2(-h.x, -h.y)) + masked(vUv + vec2(h.x, -h.y)) +
masked(vUv + vec2(-h.x, h.y)) + masked(vUv + vec2(h.x, h.y));
sum /= 8.0;
} else if (mode == 1) {
sum = texture(uSource, vUv).rgb * 4.0;
sum += texture(uSource, vUv + vec2(-h.x, -h.y)).rgb;
sum += texture(uSource, vUv + vec2(h.x, -h.y)).rgb;
sum += texture(uSource, vUv + vec2(-h.x, h.y)).rgb;
sum += texture(uSource, vUv + vec2(h.x, h.y)).rgb;
sum /= 8.0;
} else {
sum = texture(uSource, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
sum += texture(uSource, vUv + vec2(h.x * 2.0, 0.0)).rgb;
sum += texture(uSource, vUv + vec2(0.0, -h.y * 2.0)).rgb;
sum += texture(uSource, vUv + vec2(0.0, h.y * 2.0)).rgb;
sum += texture(uSource, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
sum += texture(uSource, vUv + vec2(h.x, -h.y)).rgb * 2.0;
sum += texture(uSource, vUv + vec2(-h.x, h.y)).rgb * 2.0;
sum += texture(uSource, vUv + vec2(h.x, h.y)).rgb * 2.0;
sum = sum / 12.0 + texture(uBase, vUv).rgb * uLevel.x;
}
fragColor = vec4(sum, 1.0);
}
`,dh=`precision highp float;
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
vec3 gradeColor(vec3 linear, vec4 g, float strength) {
vec3 encoded = linearToSrgb(saturate(linear));
vec3 lifted = g.z + (1.0 - g.z) * encoded;
vec3 contrasted = saturate((lifted - GRADE_PIVOT) * g.x + GRADE_PIVOT);
vec3 lin = srgbToLinear(contrasted);
float y = luminance(lin);
vec3 saturated = max(vec3(y) + (lin - vec3(y)) * g.y, vec3(0.0));
vec3 warm = saturated * vec3(1.0 + g.w * GRADE_WARMTH, 1.0, 1.0 - g.w * GRADE_WARMTH);
warm *= luminance(saturated) / max(luminance(warm), 1e-6);
return mix(linear, saturate(warm), saturate(strength));
}
vec3 toneColor(vec3 linear) {
float m = max(linear.r, max(linear.g, linear.b));
if (m <= TONE_SHOULDER) return linear;
float room = 1.0 - TONE_SHOULDER;
float eased = TONE_SHOULDER + room * (1.0 - exp(-(m - TONE_SHOULDER) / room));
return linear * (eased / m);
}
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloomTex;
uniform sampler2D uTiltTex;
uniform vec4 uBloomMix;
uniform vec4 uTilt;
uniform vec4 uTiltEdge;
uniform vec4 uGradeFrom;
uniform vec4 uGradeTo;
uniform vec4 uGradeMix;
uniform vec4 uVignette;
uniform vec3 uVignetteColor;
uniform vec4 uGrain;
uniform mat3 uTravel;
uniform vec4 uTravelFront;
uniform vec4 uTravelKeep;
layout(location = 0) out vec4 fragColor;
vec3 sceneColor(vec2 uv) {
vec3 sharp = textureLod(uScene, uv, 0.0).rgb;
if (uTravelFront.w <= 0.0) return sharp;
vec3 ndc = vec3(uv * 2.0 - 1.0, 1.0);
vec3 before = uTravel * ndc;
if (dot(uTravelFront.xyz, ndc) <= 0.0 || before.z <= 1e-6) return sharp;
vec2 d = (before.xy / before.z - ndc.xy) * 0.5;
float len = length(vec2(d.x * uTravelKeep.w, d.y));
d *= min(1.0, uTravelFront.w / max(len, 1e-6));
vec2 fromKeep = vec2((uv.x - uTravelKeep.x) * uTravelKeep.w, uv.y - uTravelKeep.y);
d *= smoothstep(uTravelKeep.z, uTravelKeep.z * TRAVEL_KEEP_FEATHER, length(fromKeep));
vec2 o = d / 6.0;
vec3 sum = sharp;
sum += textureLod(uScene, uv + o, 0.0).rgb + textureLod(uScene, uv - o, 0.0).rgb;
sum += textureLod(uScene, uv + o * 2.0, 0.0).rgb + textureLod(uScene, uv - o * 2.0, 0.0).rgb;
sum += textureLod(uScene, uv + o * 3.0, 0.0).rgb + textureLod(uScene, uv - o * 3.0, 0.0).rgb;
return sum / 7.0;
}
float grainHash(vec2 pixel, float frame) {
vec3 p = fract(vec3(pixel.xyx) * 0.1031 + frame * 0.0731);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
void main() {
vec3 sharp = sceneColor(vUv);
float outside = max(max(uTilt.x - vUv.y, vUv.y - uTilt.y), 0.0);
float blur = smoothstep(0.0, uTilt.z, outside) * uTilt.w;
vec3 color = sharp;
if (uTiltEdge.x > 0.5) {
color = mix(sharp, textureLod(uTiltTex, vUv, 0.0).rgb, blur);
} else if (uTiltEdge.y > 0.0) {
vec2 r = uTiltEdge.yz;
vec3 soft = textureLod(uScene, vUv + r, 0.0).rgb + textureLod(uScene, vUv - r, 0.0).rgb +
textureLod(uScene, vUv + vec2(r.x, -r.y), 0.0).rgb +
textureLod(uScene, vUv + vec2(-r.x, r.y), 0.0).rgb;
color = mix(sharp, soft * 0.25, blur);
}
color += textureLod(uBloomTex, vUv, 0.0).rgb * uBloomMix.x;
color = toneColor(color);
vec3 from = gradeColor(color, uGradeFrom, uGradeMix.y);
vec3 to = gradeColor(color, uGradeTo, uGradeMix.z);
color = mix(from, to, uGradeMix.x);
if (uGrain.x > 0.0) {
color *= 1.0 + (grainHash(gl_FragCoord.xy, uGrain.y) - 0.5) * 2.0 * uGrain.x;
}
vec3 encoded = linearToSrgb(saturate(color));
float rho = length((vUv - 0.5) / VIGNETTE_RADIUS);
float vignette = saturate((rho - VIGNETTE_INNER) / (1.0 - VIGNETTE_INNER)) * uVignette.x;
encoded = mix(encoded, uVignetteColor, vignette);
fragColor = vec4(ditherSrgb(encoded, gl_FragCoord.xy + vec2(37.0, 17.0)), 1.0);
}
`,fh=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 vUv;
uniform sampler2D uPicture;
uniform vec4 uRush;
layout(location = 0) out vec4 fragColor;
vec4 catmullRomWeights(float f) {
return vec4(f * (-0.5 + f * (1.0 - 0.5 * f)), 1.0 + f * f * (-2.5 + 1.5 * f),
f * (0.5 + f * (2.0 - 1.5 * f)), f * f * (-0.5 + 0.5 * f));
}
vec3 catmullRom(sampler2D tex, vec2 uv, vec2 size) {
vec2 position = uv * size;
vec2 centre1 = floor(position - 0.5) + 0.5;
vec2 f = position - centre1;
vec4 wx = catmullRomWeights(f.x);
vec4 wy = catmullRomWeights(f.y);
vec2 w0 = vec2(wx.x, wy.x);
vec2 w1 = vec2(wx.y, wy.y);
vec2 w2 = vec2(wx.z, wy.z);
vec2 w3 = vec2(wx.w, wy.w);
vec2 w12 = w1 + w2;
vec2 at0 = (centre1 - 1.0) / size;
vec2 at12 = (centre1 + w2 / w12) / size;
vec2 at3 = (centre1 + 2.0) / size;
vec3 sum = textureLod(tex, vec2(at0.x, at0.y), 0.0).rgb * (w0.x * w0.y);
sum += textureLod(tex, vec2(at12.x, at0.y), 0.0).rgb * (w12.x * w0.y);
sum += textureLod(tex, vec2(at3.x, at0.y), 0.0).rgb * (w3.x * w0.y);
sum += textureLod(tex, vec2(at0.x, at12.y), 0.0).rgb * (w0.x * w12.y);
sum += textureLod(tex, vec2(at12.x, at12.y), 0.0).rgb * (w12.x * w12.y);
sum += textureLod(tex, vec2(at3.x, at12.y), 0.0).rgb * (w3.x * w12.y);
sum += textureLod(tex, vec2(at0.x, at3.y), 0.0).rgb * (w0.x * w3.y);
sum += textureLod(tex, vec2(at12.x, at3.y), 0.0).rgb * (w12.x * w3.y);
sum += textureLod(tex, vec2(at3.x, at3.y), 0.0).rgb * (w3.x * w3.y);
return clamp(sum, 0.0, 1.0);
}
const float WASH_SHADE = 0.012;
const float WASH_RIM = 0.005;
float washLine(float x) {
return 0.034 * sin(x * 4.8 + 1.3) + 0.016 * sin(x * 11.8 + 4.1) + 0.007 * sin(x * 26.4 + 0.6);
}
void main() {
vec2 uv = (vUv - 0.5) / uRush.y + 0.5;
float edge = max(fwidth(vUv.y), 1e-5);
float across = vUv.x * edge / max(fwidth(vUv.x), 1e-5);
float line = mix(-0.07, 1.07, 1.0 - uRush.x) + washLine(across);
float d = vUv.y - line;
float above = smoothstep(-edge, edge, d);
float shade = above * (1.0 - smoothstep(-edge, edge, d - WASH_SHADE));
float rim = (1.0 - above) * smoothstep(-edge, edge, d + WASH_RIM);
vec3 picture = catmullRom(uPicture, uv, uRush.zw) * (1.0 - 0.14 * shade);
fragColor = vec4(mix(picture, vec3(1.0), rim), max(above, 0.3 * rim));
}
`,ph=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 vUv;
uniform sampler2D uSource;
uniform vec4 uBlur;
layout(location = 0) out vec4 fragColor;
void main() {
int taps = int(uBlur.z + 0.5);
int half_ = taps / 2;
vec3 sum = vec3(0.0);
float weights = 0.0;
for (int i = 0; i < TILT_MAX_TAPS; i++) {
if (i >= taps) break;
float k = float(i - half_);
float w = exp(-0.5 * (k * k) / max(uBlur.w * uBlur.w, 1e-3));
sum += texture(uSource, vUv + uBlur.xy * k).rgb * w;
weights += w;
}
fragColor = vec4(sum / max(weights, 1e-6), 1.0);
}
`,mh=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
out vec2 vUv;
void main() {
vUv = position.xy * 0.5 + 0.5;
gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,hh={mask:[0,.3,0,.7],glows:0,intensity:.85,levelWeight:.8,levels:{high:5,medium:4,low:3}},gh={maxTaps:9,taps:{high:9,medium:5,low:0},sigmaPx:3.2,bandHalf:.07,falloff:.3,sunMarginPx:4,mix:1,edgePx:2};function _h(e,t,n,r){let i=new Qn(Math.max(1,e),Math.max(1,t),{type:n?$e:Ke,format:st,colorSpace:``,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:B,magFilter:B});return i.texture.name=r,i}function vh(e,t){return _h(e,t,!1,`ensulo-rush-copy`)}function yh(e){return e.width*e.height*4}var bh=class{constructor(e){F(this,`meshes`,void 0),F(this,`halfFloat`,void 0),F(this,`camera`,new Fo),F(this,`scene`,new Rr),F(this,`bloomMaterial`,void 0),F(this,`tiltMaterial`,void 0),F(this,`finalMaterial`,void 0),F(this,`rushMaterial`,void 0),F(this,`down`,[]),F(this,`up`,[]),F(this,`tiltA`,null),F(this,`tiltB`,null),F(this,`width`,1),F(this,`height`,1),F(this,`preset`,`high`),F(this,`u`,{source:{value:null},base:{value:null},texel:{value:new J},level:{value:new J},blur:{value:new J},scene:{value:null},bloomTex:{value:null},tiltTex:{value:null},bloomMix:{value:new J},tilt:{value:new J},tiltEdge:{value:new J},gradeFrom:{value:new J(1,1,0,0)},gradeTo:{value:new J(1,1,0,0)},gradeMix:{value:new J(1,0,0,0)},vignette:{value:new J},vignetteColor:{value:new G},grain:{value:new J},travel:{value:new K},travelFront:{value:new J},travelKeep:{value:new J(.5,.5,0,1)},picture:{value:null},rush:{value:new J(0,1,0,0)}}),this.halfFloat=e;let t={GRADE_PIVOT:Nf(ah.pivot),GRADE_WARMTH:Nf(ah.warmthScale),TONE_SHOULDER:Nf(ah.shoulderStart),TILT_MAX_TAPS:String(gh.maxTaps),TRAVEL_KEEP_FEATHER:Nf(sh.keepFeather),...ih()},n=this.u,r=(e,n,r)=>new lo({name:e,glslVersion:pn,vertexShader:mh,fragmentShader:n,defines:t,uniforms:r,depthTest:!1,depthWrite:!1});this.bloomMaterial=r(`ensulo-bloom`,uh,{uSource:n.source,uBase:n.base,uTexel:n.texel,uLevel:n.level}),this.tiltMaterial=r(`ensulo-tilt`,ph,{uSource:n.source,uBlur:n.blur}),this.finalMaterial=r(`ensulo-composite-final`,dh,{uScene:n.scene,uBloomTex:n.bloomTex,uTiltTex:n.tiltTex,uBloomMix:n.bloomMix,uTilt:n.tilt,uTiltEdge:n.tiltEdge,uGradeFrom:n.gradeFrom,uGradeTo:n.gradeTo,uGradeMix:n.gradeMix,uVignette:n.vignette,uVignetteColor:n.vignetteColor,uGrain:n.grain,uTravel:n.travel,uTravelFront:n.travelFront,uTravelKeep:n.travelKeep}),this.rushMaterial=new lo({name:`ensulo-rush`,glslVersion:pn,vertexShader:mh,fragmentShader:fh,uniforms:{uPicture:n.picture,uRush:n.rush},depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:204,blendDst:205}),this.meshes={bloom:th(this.bloomMaterial),tilt:th(this.tiltMaterial),final:th(this.finalMaterial),rush:th(this.rushMaterial)}}resize(e,t,n){if(e===this.width&&t===this.height&&n===this.preset&&this.down.length>0)return;this.width=Math.max(1,e),this.height=Math.max(1,t),this.preset=n,this.releaseTargets();let r=Math.ceil(this.width/2),i=Math.ceil(this.height/2);for(let e=0;e<hh.levels[n];e++)this.down.push(_h(r,i,this.halfFloat,`ensulo-bloom-down-${String(e)}`)),r=Math.max(1,Math.ceil(r/2)),i=Math.max(1,Math.ceil(i/2));for(let e=0;e+1<this.down.length;e++){let t=this.down[e];this.up.push(_h(t.width,t.height,this.halfFloat,`ensulo-bloom-up-${String(e)}`))}if(gh.taps[n]>0){let e=Math.ceil(this.width/2),t=Math.ceil(this.height/2);this.tiltA=_h(e,t,!1,`ensulo-tilt-a`),this.tiltB=_h(e,t,!1,`ensulo-tilt-b`)}}get bytes(){let e=this.halfFloat?8:4,t=0;for(let n of[...this.down,...this.up])t+=n.width*n.height*e;for(let e of[this.tiltA,this.tiltB])e!==null&&(t+=e.width*e.height*4);return t}render(e,t,n,r,i=null){let a=this.u;this.width/If;let o=(t,n)=>{this.draw(e,t,n)};if(n.bloom>0&&this.down.length>0){r.begin(`bloom`),a.source.value=t,a.base.value=t,a.texel.value.set(.5/this.width,.5/this.height,0,0),o(this.meshes.bloom,this.down[0]);for(let e=1;e<this.down.length;e++){let t=this.down[e-1];a.source.value=t.texture,a.texel.value.set(.5/t.width,.5/t.height,1,0),o(this.meshes.bloom,this.down[e])}let e=this.down[this.down.length-1];for(let t=this.down.length-2;t>=0;t--)a.source.value=e.texture,a.base.value=this.down[t].texture,a.texel.value.set(.5/e.width,.5/e.height,2,0),a.level.value.set(hh.levelWeight,0,0,0),o(this.meshes.bloom,this.up[t]),e=this.up[t];r.end(),a.bloomTex.value=e.texture,a.bloomMix.value.set(n.bloom*hh.intensity,0,0,0)}else a.bloomTex.value=t,a.bloomMix.value.set(0,0,0,0);gh.taps[this.preset],a.tiltEdge.value.set(0,0,0,0),a.tiltTex.value=t;let s=n.focusY===null?.5:1-n.focusY,c=n.sharpTopY??null,l=c===null?s+gh.bandHalf:Math.max(s+gh.bandHalf,1-c);a.tilt.value.set(s-gh.bandHalf,l,gh.falloff,0);let u=(e,t)=>{t.set(e.contrast,e.saturation,e.lift,e.warmth)};u(n.gradeFrom,a.gradeFrom.value),u(n.gradeTo,a.gradeTo.value),a.gradeMix.value.set(n.gradeWeight,n.gradeStrengths[0],n.gradeStrengths[1],0),a.vignette.value.set(Math.max(0,n.vignette)*nh.maxOpacity,0,0,0);let[d,f,p]=n.vignetteTint;a.vignetteColor.value.set(j(d),j(f),j(p)),a.grain.value.set(Math.max(0,n.grain),n.grainFrame%1024,0,0);let m=n.travel??null;if(m===null)a.travelFront.value.set(0,0,0,0);else{let e=m.ground;a.travel.value.set(e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7],e[8]),a.travelFront.value.set(m.front[0],m.front[1],m.front[2],m.most),a.travelKeep.value.set(m.keep[0],m.keep[1],m.keep[2],m.aspect)}a.scene.value=t,r.begin(`composite`),o(this.meshes.final,i),r.end()}renderRush(e,t,n,r,i,a){this.u.picture.value=t,this.u.rush.value.set(Math.min(1,Math.max(0,r)),Math.max(1,i),Math.max(1,n.width),Math.max(1,n.height)),a.begin(`rush`),this.draw(e,this.meshes.rush,null),a.end()}dispose(){this.releaseTargets(),this.bloomMaterial.dispose(),this.tiltMaterial.dispose(),this.finalMaterial.dispose(),this.rushMaterial.dispose()}draw(e,t,n){this.scene.children.length=0,this.scene.add(t),e.setRenderTarget(n),e.render(this.scene,this.camera)}releaseTargets(){for(let e of[...this.down,...this.up])e.dispose();this.tiltA?.dispose(),this.tiltB?.dispose(),this.down=[],this.up=[],this.tiltA=null,this.tiltB=null}},xh={zoom:0,copyMaxPixels:1e6},Sh=1e-6;function Ch(e){let t=e.transition;return e.reducedMotion||t===null||t.kind!==`rush`||!(t.weight<1)?null:Math.max(0,t.weight)}function wh(e){let t=e.looks.to;return{...e,looks:{from:t,to:t,weight:1}}}function Th(e){return Math.min(1,Math.max(0,1-e))}function Eh(e){return 1+xh.zoom*Math.min(1,Math.max(0,e))}function Dh(e,t,n=xh.copyMaxPixels){let r=Math.max(1,Math.round(e)),i=Math.max(1,Math.round(t));if(r*i<=n)return{width:r,height:i};let a=Math.sqrt(n/(r*i));return{width:Math.max(1,Math.floor(r*a)),height:Math.max(1,Math.floor(i*a))}}var Oh=class{constructor(e,t){F(this,`copies`,void 0),F(this,`enabled`,void 0),F(this,`copy`,null),F(this,`under`,!1),F(this,`weight`,0),F(this,`seen`,!1),this.copies=e,this.enabled=t}begin(e){return e===null?(this.end(),null):((!this.under||e<this.weight-Sh)&&(this.release(),this.under=!0,this.copy=this.enabled&&this.seen?this.copies.take():null),this.weight=e,this.copy===null?null:{copy:this.copy,opacity:Th(e),scale:Eh(e)})}drawn(e){this.seen=e}forgetSeen(){this.seen=!1}drop(e=!0){this.seen=!1,e?this.release():this.copy=null}end(){this.release(),this.under=!1,this.weight=0}get holding(){return this.copy}release(){if(this.copy===null)return;let e=this.copy;this.copy=null,this.copies.free(e)}},kh={high:{id:`high`,dprCap:[2,2],dynamicResolution:[.75,1],maxPixels:21e5,shadowMap:{size:2048,filter:`pcf-soft`},sceneReflection:`quarter-res-target`,hdrTarget:`rgba16f-if-renderable`,bloom:{levels:5,halfResolution:!1},tiltShift:`full`,lightShaftTaps:48,particles:1,waterNormalLayers:3,cardSway:`all`},medium:{id:`medium`,dprCap:[1.5,1.5],dynamicResolution:[.65,1],maxPixels:21e5,shadowMap:{size:1024,filter:`pcf`},sceneReflection:`blurred-bank-band`,hdrTarget:`rgba16f-if-renderable`,bloom:{levels:4,halfResolution:!1},tiltShift:`full-fewer-taps`,lightShaftTaps:32,particles:.6,waterNormalLayers:2,cardSway:`hero-and-near`},low:{id:`low`,dprCap:[1,1.25],dynamicResolution:[.6,1],maxPixels:21e5,shadowMap:null,sceneReflection:`blurred-bank-band`,hdrTarget:`rgba8-dither`,bloom:{levels:3,halfResolution:!0},tiltShift:`off-edge-blur`,lightShaftTaps:null,particles:.3,waterNormalLayers:1,cardSway:`hero`}},Ah={samples:4,fourSampleMaxPixels:16e5,reducedSamples:2,maxPixels:21e5};function jh(e,t,n,r=`auto`){return r===`off`||n<2||r===`auto`&&e*t>Ah.maxPixels?0:r===`auto`&&e*t>Ah.fourSampleMaxPixels?Math.min(Ah.reducedSamples,n):Math.min(Ah.samples,n)}var Mh={rgba16f:8,srgb8:4,depth24:4};function Nh(e,t,n,r){let i=e*t;return r>0?i*(r*(Mh.srgb8+Mh.depth24)+Mh.srgb8):i*(Mh[n]+Mh.depth24)}function Ph(e,t){return Math.max(.25,Math.min(Number.isFinite(t)&&t>0?t:1,e.dprCap[1]))}function Fh(e,t,n,r){let i=Ph(e,t),a=e.maxPixels;return a!==void 0&&r>0&&(i=Math.min(i,Math.sqrt(a/r))),Math.max(.25,i*n)}var Ih={heroTag:`hero`,maxBaseHeight:.25,strength:{paper:.045,solid:.3,boat:.16},fadeMetres:1.6,wobblePxPerSlope:30,targetScale:.5,maxPixels:6e5},Lh=`precision highp float;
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
in float vAt;
in float vBelow;
flat in int vCard;
flat in int vFace;
uniform sampler2D uFillRamp;
uniform sampler2D uFillRampTo;
uniform float uLookWeight;
uniform float uFillRows;
uniform vec4 uReflection;
uniform vec4 uColorOverride;
uniform vec4 uStrength;
layout(location = 0) out vec4 fragColor;
#define FACE_SOLID 2
void main() {
vec2 fillUv = vec2(vAt, (float(vCard) + 0.5) / uFillRows);
vec3 fill = mix(texture(uFillRamp, fillUv).rgb, texture(uFillRampTo, fillUv).rgb, uLookWeight);
vec3 color = mix(fill, uColorOverride.rgb, uColorOverride.w);
float fade = 1.0 - smoothstep(0.0, uReflection.y, vBelow);
float strength = vFace == FACE_SOLID ? uStrength.y : uStrength.x;
fragColor = vec4(color, 1.0) * (fade * strength);
}
`,Rh=`precision highp float;
precision highp int;
precision mediump sampler2D;
uniform highp sampler2D uCardTable;
vec4 cardTexel(int card, int row) {
return texelFetch(uCardTable, ivec2(card, row), 0);
}
vec3 rotateAbout(vec3 v, vec3 k, float angle) {
float c = cos(angle);
float s = sin(angle);
return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}
vec3 leanAxis(vec3 cardNormal) {
return normalize(cross(vec3(0.0, 1.0, 0.0), cardNormal));
}
void swayCard(int card, inout vec3 position, inout vec3 normal) {
vec4 pivotAngle = cardTexel(card, 0);
if (pivotAngle.w != 0.0) {
vec3 axis = cardTexel(card, 1).xyz;
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, axis, pivotAngle.w);
normal = rotateAbout(normal, axis, pivotAngle.w);
}
float lean = cardTexel(card, 4).x;
if (lean != 0.0) {
vec3 hinge = leanAxis(cardTexel(card, 1).xyz);
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, hinge, -lean);
normal = rotateAbout(normal, hinge, -lean);
if (lean > 1.55) position.y -= 50.0;
}
}
vec3 cardNormalNow(int card) {
vec3 axis = cardTexel(card, 1).xyz;
float lean = cardTexel(card, 4).x;
return lean != 0.0 ? rotateAbout(axis, leanAxis(axis), -lean) : axis;
}
in vec3 position;
in vec3 normal;
in vec4 aTriB;
in vec2 aCard;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec4 uReflection;
out float vAt;
out float vBelow;
flat out int vCard;
flat out int vFace;
void main() {
int card = int(aCard.x + 0.5);
vec3 p = position;
vec3 n = normal;
swayCard(card, p, n);
p = (modelMatrix * vec4(p, 1.0)).xyz;
float level = uReflection.x;
gl_Position = projectionMatrix * viewMatrix * vec4(p.x, 2.0 * level - p.y, p.z, 1.0);
vAt = aTriB.w;
vBelow = max(p.y - level, 0.0);
vCard = card;
vFace = int(aCard.y + 0.5);
}
`;function zh(){return{uReflection:{value:new J(0,Ih.fadeMetres,0,0)}}}function Bh(e,t){e.uReflection.value.x=t}function Vh(e,t,n,r,i){return new lo({name:`ensulo-reflection`,glslVersion:pn,vertexShader:Rh,fragmentShader:Lh,uniforms:{...e,uCardTable:{value:t},uFillRamp:{value:n},uFillRampTo:{value:n},uLookWeight:{value:0},uFillRows:{value:r},uColorOverride:{value:new J(0,0,0,0)},uStrength:{value:new J(i.cards,i.solids,0,0)}},side:2,depthWrite:!0,depthTest:!0})}function Hh(e,t){let n=new ta(e,t);return n.frustumCulled=!1,n.name=`ensulo-reflection`,n}var Uh=class{constructor(){F(this,`target`,null),F(this,`bufferWidth`,1)}get texture(){return this.target?.texture??null}get width(){return this.bufferWidth}resize(e,t){this.bufferWidth=Math.max(1,e);let n=e*t*Ih.targetScale*Ih.targetScale,r=Ih.targetScale*Math.min(1,Math.sqrt(Ih.maxPixels/Math.max(1,n))),i=Math.max(1,Math.round(e*r)),a=Math.max(1,Math.round(t*r));if(this.target!==null&&this.target.width===i&&this.target.height===a)return;this.target?.dispose();let o=new Qn(i,a,{type:Ke,format:st,colorSpace:on,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:B,magFilter:B});o.texture.name=`ensulo-reflection`,this.target=o}render(e,t,n){this.target!==null&&(e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear(!0,!0,!1),e.render(t,n),e.setRenderTarget(null))}get bytes(){let e=this.target;return e===null?0:e.width*e.height*8}dispose(){this.target?.dispose(),this.target=null}},Wh=37445,Gh=37446,Kh=34047;function qh(e,t){try{return e.getExtension(t)!==null}catch{return!1}}function Jh(e,t){try{let n=e.getParameter(t);return typeof n==`string`?n:``}catch{return``}}function Yh(e){let t=e.createTexture(),n=e.createFramebuffer();if(t===null||n===null)return!1;try{return e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE}catch{return!1}finally{e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),e.deleteFramebuffer(n),e.deleteTexture(t)}}function Xh(e,t){try{let n=e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES);if(n instanceof Int32Array&&n.length>0)return Math.max(...n)}catch{}return 0}function Zh(e){let t=qh(e,`EXT_color_buffer_float`)?`EXT_color_buffer_float`:qh(e,`EXT_color_buffer_half_float`)?`EXT_color_buffer_half_float`:null,n=t!==null&&Yh(e),r=qh(e,`WEBGL_debug_renderer_info`),i=qh(e,`EXT_texture_filter_anisotropic`),a=1;if(i){let t=e.getParameter(Kh);typeof t==`number`&&t>=1&&(a=t)}let o=e.getParameter(e.MAX_TEXTURE_SIZE);return{halfFloatTarget:n,floatExtension:n?t:null,timerQuery:qh(e,`EXT_disjoint_timer_query_webgl2`),parallelCompile:qh(e,`KHR_parallel_shader_compile`),msaaSamples:Xh(e,e.SRGB8_ALPHA8),maxTextureSize:typeof o==`number`?o:0,maxAnisotropy:a,vendor:Jh(e,r?Wh:e.VENDOR),renderer:Jh(e,r?Gh:e.RENDERER)}}function Qh(e){return typeof e==`object`&&!!e&&`TIME_ELAPSED_EXT`in e&&`GPU_DISJOINT_EXT`in e}var $h=600,eg=class{constructor(e){F(this,`supported`,void 0),F(this,`gl`,void 0),F(this,`extension`,void 0),F(this,`pending`,[]),F(this,`active`,null),F(this,`samples`,new Map),F(this,`disjointCount`,0),F(this,`frameIndex`,0),F(this,`frames`,new Map),F(this,`latest`,null),F(this,`frameSamples`,[]),this.gl=e;let t;try{t=e.getExtension(`EXT_disjoint_timer_query_webgl2`)}catch{t=null}this.extension=Qh(t)?t:null,this.supported=this.extension!==null}begin(e){if(this.extension===null||this.active!==null)return;let t=this.gl.createQuery();t!==null&&(this.gl.beginQuery(this.extension.TIME_ELAPSED_EXT,t),this.active={label:e,query:t,frame:this.frameIndex})}end(){if(this.extension===null||this.active===null)return;this.gl.endQuery(this.extension.TIME_ELAPSED_EXT),this.pending.push(this.active);let e=this.frames.get(this.active.frame)??{pending:0,ms:0,passes:{},closed:!1};e.pending+=1,this.frames.set(this.active.frame,e),this.active=null}endFrame(){if(this.extension===null)return;let e=this.frames.get(this.frameIndex);e!==void 0&&(e.closed=!0,this.settle(this.frameIndex,e)),this.frameIndex+=1}get lastFrame(){return this.latest}get frameHistory(){return this.frameSamples}settle(e,t){!t.closed||t.pending>0||(this.frames.delete(e),this.latest={ms:t.ms,passes:t.passes},this.frameSamples.push(t.ms),this.frameSamples.length>$h&&this.frameSamples.shift())}poll(){if(this.extension===null)return 0;let e=this.gl;if(e.getParameter(this.extension.GPU_DISJOINT_EXT)===!0){this.disjointCount+=1;for(let t of this.pending)e.deleteQuery(t.query);return this.pending=[],this.frames.clear(),0}let t=[];for(let n of this.pending){if(e.getQueryParameter(n.query,e.QUERY_RESULT_AVAILABLE)!==!0){t.push(n);continue}let r=e.getQueryParameter(n.query,e.QUERY_RESULT);e.deleteQuery(n.query);let i=this.frames.get(n.frame);if(i!==void 0&&--i.pending,typeof r==`number`){let e=r/1e6,t=this.samples.get(n.label)??[];t.push(e),t.length>$h&&t.shift(),this.samples.set(n.label,t),i!==void 0&&(i.ms+=e,i.passes[n.label]=(i.passes[n.label]??0)+e)}i!==void 0&&this.settle(n.frame,i)}return this.pending=t,t.length}results(){return this.samples}disjoints(){return this.disjointCount}clear(){this.samples.clear(),this.disjointCount=0}dispose(){for(let e of this.pending)this.gl.deleteQuery(e.query);this.active!==null&&this.gl.deleteQuery(this.active.query),this.pending=[],this.active=null}},tg=`precision highp float;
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
in vec2 vUv;
uniform sampler2D uScene;
uniform vec4 uVignette;
uniform vec3 uVignetteColor;
uniform vec4 uGrain;
layout(location = 0) out vec4 fragColor;
float grainHash(vec2 pixel, float frame) {
vec3 p = fract(vec3(pixel.xyx) * 0.1031 + frame * 0.0731);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
void main() {
vec3 color = texture(uScene, vUv).rgb;
if (uGrain.x > 0.0) {
color *= 1.0 + (grainHash(gl_FragCoord.xy, uGrain.y) - 0.5) * 2.0 * uGrain.x;
}
vec3 encoded = linearToSrgb(saturate(color));
float rho = length((vUv - 0.5) / VIGNETTE_RADIUS);
float vignette = saturate((rho - VIGNETTE_INNER) / (1.0 - VIGNETTE_INNER)) * uVignette.x;
encoded = mix(encoded, uVignetteColor, vignette);
fragColor = vec4(ditherSrgb(encoded, gl_FragCoord.xy + vec2(37.0, 17.0)), 1.0);
}
`;function ng(){let e={value:null},t={value:new J},n={value:new G},r={value:new J},i=null,a=new lo({name:`ensulo-composite`,glslVersion:pn,vertexShader:mh,fragmentShader:tg,defines:ih(),uniforms:{uScene:e,uVignette:t,uVignetteColor:n,uGrain:r},depthTest:!1,depthWrite:!1}),o=new Rr,s=th(a);return s.name=`ensulo-composite`,o.add(s),{scene:o,camera:new Fo,material:a,update(a,o,s){e.value=a,t.value.set(Math.max(0,s.vignette)*nh.maxOpacity,o,0,0);let c=s.vignetteTint??p.tehom;c!==i&&(i=c,n.value.set(...ee(c))),r.value.set(Math.max(0,s.grain),s.grainFrame%1024,0,0)}}}var rg={alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:`default`},ig=[[`createTexture`,`deleteTexture`],[`createFramebuffer`,`deleteFramebuffer`],[`createRenderbuffer`,`deleteRenderbuffer`],[`createBuffer`,`deleteBuffer`],[`createProgram`,`deleteProgram`],[`createShader`,`deleteShader`],[`createVertexArray`,`deleteVertexArray`],[`createQuery`,`deleteQuery`],[`createSampler`,`deleteSampler`],[`createTransformFeedback`,`deleteTransformFeedback`]];function ag(e){let t=new WeakMap,n=0,r=0,i=e;for(let[a,o]of ig){let s=i[a],c=i[o];typeof s==`function`&&typeof c==`function`&&(i[a]=(...r)=>{let i=s.apply(e,r);return typeof i==`object`&&i&&t.set(i,n),i},i[o]=i=>{if(typeof i==`object`&&i&&(t.get(i)??0)<n)r+=1;else return c.call(e,i)})}return{lost(){n+=1},get skipped(){return r}}}function og(e){let t=new Qn(1,1,{type:e?$e:Ke,format:st,colorSpace:e?``:on,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:B,magFilter:B});return t.texture.name=`ensulo-scene-target`,t}var sg=class{constructor(e){F(this,`three`,void 0),F(this,`gl`,void 0),F(this,`quality`,void 0),F(this,`targetFormat`,void 0),F(this,`sceneDefines`,void 0),F(this,`caps`,void 0),F(this,`timer`,void 0),F(this,`contextLosses`,0),F(this,`lost`,!1),F(this,`staleDeletes`,void 0),F(this,`target`,void 0),F(this,`resolveTarget`,void 0),F(this,`msaaProxy`,void 0),F(this,`msaa`,null),F(this,`composite`,null),F(this,`options`,void 0),F(this,`drawingBuffer`,new W),F(this,`cssWidth`,1),F(this,`cssHeight`,1),F(this,`devicePixelRatio`,void 0),F(this,`resolutionScale`,1),F(this,`scene`,{width:1,height:1}),F(this,`canvasQuality`,void 0),F(this,`handleLost`,e=>{e.preventDefault(),this.lost=!0,this.contextLosses+=1,this.staleDeletes.lost(),this.options.onContextLost?.(this.contextLosses)}),F(this,`handleRestored`,()=>{this.caps=Zh(this.gl),this.three.resetState(),this.timer=new eg(this.gl),this.msaa=null,this.lost=!1,this.allocateTargets(),this.options.onContextRestored?.()}),this.options=e,this.quality=e.quality,this.canvasQuality=e.quality,this.three=new Su({canvas:e.canvas,...rg,preserveDrawingBuffer:e.preserveDrawingBuffer??!1});let t=this.three.getContext();if(!(t instanceof WebGL2RenderingContext))throw Error(`WebGL2 is required.`);this.gl=t,this.staleDeletes=ag(t),this.three.autoClear=!1,this.three.debug.onShaderError=(t,n,r,i)=>{let a=[t.getProgramInfoLog(n)??``,t.getShaderInfoLog(r)??``,t.getShaderInfoLog(i)??``].map(e=>e.trim()).filter(e=>e.length>0).join(` | `);e.onError(Error(`Shader compile/link failed: ${a||`no log`}`))},this.caps=Zh(this.gl),this.three.resetState(),this.timer=new eg(this.gl),this.devicePixelRatio=e.devicePixelRatio;let n=this.halfFloatFor(this.quality);this.targetFormat=n?`rgba16f`:`srgb8`,this.sceneDefines=n?{}:{SCENE_TARGET_LDR:``},this.target=og(n),this.resolveTarget=new Qn(1,1,{type:Ke,format:st,colorSpace:on,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:B,magFilter:B}),this.resolveTarget.texture.name=`ensulo-scene-target-resolved`,this.msaaProxy=new Qn(1,1,{depthBuffer:!1,stencilBuffer:!1}),e.canvas.addEventListener(`webglcontextlost`,this.handleLost,!1),e.canvas.addEventListener(`webglcontextrestored`,this.handleRestored,!1)}get pixelRatio(){return Fh(this.quality,this.devicePixelRatio,this.resolutionScale,this.cssWidth*this.cssHeight)}get canvasRatio(){return Fh(this.canvasQuality,this.devicePixelRatio,1,this.cssWidth*this.cssHeight)}setQuality(e,t,n=1){this.quality=e,this.devicePixelRatio=t,this.resolutionScale=Math.min(1,Math.max(.25,n));let r=this.halfFloatFor(e),i=r?`rgba16f`:`srgb8`;i!==this.targetFormat&&(this.targetFormat=i,this.target.dispose(),this.target=og(r)),this.resize(this.cssWidth,this.cssHeight)}halfFloatFor(e){return e.hdrTarget===`rgba16f-if-renderable`&&this.caps.halfFloatTarget}get bufferSize(){return{width:this.scene.width,height:this.scene.height}}get canvasSize(){return this.three.getDrawingBufferSize(this.drawingBuffer),{width:this.drawingBuffer.x,height:this.drawingBuffer.y}}get sceneTarget(){let{width:e,height:t}=this.bufferSize,n=this.msaa?.samples??0,r=n>0?`srgb8`:this.targetFormat;return{format:r,samples:n,width:e,height:t,bytes:Nh(e,t,r,n)}}resize(e,t){this.cssWidth=Math.max(1,Math.round(e)),this.cssHeight=Math.max(1,Math.round(t));let n=this.canvasRatio,r=this.canvasSize;(this.three.getPixelRatio()!==n||r.width!==Math.floor(this.cssWidth*n)||r.height!==Math.floor(this.cssHeight*n))&&(this.three.setPixelRatio(n),this.three.setSize(this.cssWidth,this.cssHeight,!1));let i=Math.min(this.pixelRatio,n);this.scene={width:Math.max(1,Math.floor(this.cssWidth*i)),height:Math.max(1,Math.floor(this.cssHeight*i))},this.allocateTargets()}render(e,t,n){if(this.lost)return;let r=this.renderScene(e,t);this.composite??=ng(),this.composite.update(r,this.cssWidth/this.cssHeight,n),this.timer.begin(`composite`),this.three.render(this.composite.scene,this.composite.camera),this.timer.end()}renderScene(e,t){let n=this.three,r=this.msaa;n.setRenderTarget(r===null?this.target:this.msaaProxy),n.setClearColor(0,0),n.clear(!0,!0,!1);for(let r of e)this.timer.begin(r.label),r.before?.(n),n.render(r.scene,t),r.after?.(n),this.timer.end();return r!==null&&(this.timer.begin(`resolve`),this.resolve(r),this.timer.end()),n.setRenderTarget(null),r===null?this.target.texture:this.resolveTarget.texture}get sceneRenderTarget(){return this.msaa===null?this.target:this.msaaProxy}get sceneTexture(){return this.msaa===null?this.target.texture:this.resolveTarget.texture}get cssSize(){return{width:this.cssWidth,height:this.cssHeight}}async compile(e,t){let n=this.options.now,r=n(),i=0,a=[],o=(e,t)=>{let r=n();this.caps.parallelCompile?a.push(this.three.compileAsync(e,t)):this.three.compile(e,t),i+=n()-r};this.three.setRenderTarget(this.msaa===null?this.target:this.msaaProxy);for(let n of e)o(n,t);return this.three.setRenderTarget(null),this.composite??=ng(),o(this.composite.scene,this.composite.camera),await Promise.all(a),{programs:this.three.info.programs?.length??0,blockingMs:i,readyMs:n()-r,parallel:this.caps.parallelCompile}}dispose(e=!1){if(this.options.canvas.removeEventListener(`webglcontextlost`,this.handleLost,!1),this.options.canvas.removeEventListener(`webglcontextrestored`,this.handleRestored,!1),this.timer.dispose(),this.releaseMsaa(),this.target.dispose(),this.resolveTarget.dispose(),this.msaaProxy.dispose(),this.composite?.material.dispose(),this.three.dispose(),e)try{this.three.forceContextLoss()}catch{}}allocateTargets(){let{width:e,height:t}=this.bufferSize,n=jh(e,t,this.caps.msaaSamples,this.options.msaa),r=this.msaa;n>0?(r?.width!==e||r.height!==t||r.samples!==n)&&(this.releaseMsaa(),this.msaa=this.createMsaa(e,t,n)):this.releaseMsaa(),this.msaa===null?(this.resolveTarget.dispose(),this.target.setSize(e,t)):(this.target.dispose(),this.resolveTarget.setSize(e,t),this.msaaProxy.setSize(e,t))}createMsaa(e,t,n){let r=this.gl,i=r.createFramebuffer(),a=r.createRenderbuffer(),o=r.createRenderbuffer();r.bindRenderbuffer(r.RENDERBUFFER,a),r.renderbufferStorageMultisample(r.RENDERBUFFER,n,r.SRGB8_ALPHA8,e,t),r.bindRenderbuffer(r.RENDERBUFFER,o),r.renderbufferStorageMultisample(r.RENDERBUFFER,n,r.DEPTH_COMPONENT24,e,t),r.bindRenderbuffer(r.RENDERBUFFER,null);let s=this.three.state;s.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,a),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,o);let c=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return s.bindFramebuffer(r.FRAMEBUFFER,null),c?(this.three.setRenderTargetFramebuffer(this.msaaProxy,i),{framebuffer:i,color:a,depth:o,width:e,height:t,samples:n}):(r.deleteFramebuffer(i),r.deleteRenderbuffer(a),r.deleteRenderbuffer(o),null)}resolve(e){let t=this.gl,n=this.three.state;this.three.initRenderTarget(this.resolveTarget);let r=this.three.properties.get(this.resolveTarget);if(r.__webglFramebuffer===void 0)return;n.bindFramebuffer(t.READ_FRAMEBUFFER,e.framebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,r.__webglFramebuffer);let{width:i,height:a}=e;t.blitFramebuffer(0,0,i,a,0,0,i,a,t.COLOR_BUFFER_BIT,t.NEAREST),n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)}releaseMsaa(){let e=this.msaa;e!==null&&(this.msaa=null,this.lost||(this.gl.deleteFramebuffer(e.framebuffer),this.gl.deleteRenderbuffer(e.color),this.gl.deleteRenderbuffer(e.depth)))}},cg=`precision highp float;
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
in vec2 vUv;
uniform sampler2D uMask;
uniform vec3 uShadowFilter;
layout(location = 0) out vec4 fragColor;
void main() {
float coverage = texture(uMask, vUv).r;
fragColor = vec4(mix(vec3(1.0), uShadowFilter, saturate(coverage)), 1.0);
}
`,lg=`precision highp float;
precision highp int;
precision mediump sampler2D;
uniform highp sampler2D uCardTable;
vec4 cardTexel(int card, int row) {
return texelFetch(uCardTable, ivec2(card, row), 0);
}
vec3 rotateAbout(vec3 v, vec3 k, float angle) {
float c = cos(angle);
float s = sin(angle);
return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}
vec3 leanAxis(vec3 cardNormal) {
return normalize(cross(vec3(0.0, 1.0, 0.0), cardNormal));
}
void swayCard(int card, inout vec3 position, inout vec3 normal) {
vec4 pivotAngle = cardTexel(card, 0);
if (pivotAngle.w != 0.0) {
vec3 axis = cardTexel(card, 1).xyz;
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, axis, pivotAngle.w);
normal = rotateAbout(normal, axis, pivotAngle.w);
}
float lean = cardTexel(card, 4).x;
if (lean != 0.0) {
vec3 hinge = leanAxis(cardTexel(card, 1).xyz);
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, hinge, -lean);
normal = rotateAbout(normal, hinge, -lean);
if (lean > 1.55) position.y -= 50.0;
}
}
vec3 cardNormalNow(int card) {
vec3 axis = cardTexel(card, 1).xyz;
float lean = cardTexel(card, 4).x;
return lean != 0.0 ? rotateAbout(axis, leanAxis(axis), -lean) : axis;
}
in vec3 position;
in vec2 uv;
in vec2 aCard;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;
void main() {
vec3 p = position;
vec3 unusedNormal = vec3(0.0, 0.0, 1.0);
swayCard(int(aCard.x + 0.5), p, unusedNormal);
vUv = uv;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;function ug(e,t){let[n,r]=t;return e.triangulated.map(e=>{let t=new Float64Array(e.points.length);for(let i=0;i<t.length;i+=2)t[i]=e.points[i]*n,t[i+1]=e.points[i+1]*r;return{points:t,next:e.next}})}function dg(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)for(let e=0;e<t.points.length;e+=2)i=Math.min(i,t.points[e]),o=Math.max(o,t.points[e]),a=Math.min(a,t.points[e+1]),s=Math.max(s,t.points[e+1]);if(!(o>=i))return{width:1,height:1,data:new Float32Array(1),originX:0,originY:0,cell:1};let c=o-i+2*n,l=s-a+2*n,u=Math.max(t,c/r,l/r),d=Math.max(1,Math.ceil(c/u)),f=Math.max(1,Math.ceil(l/u)),p=i-n,m=a-n,h=new Float32Array(d*f),g=[];for(let t of e){let e=t.points,n=t.next.length;for(let r=0;r<f;r++){let i=m+(r+.5)*u;g.length=0;for(let r=0;r<n;r++){let n=t.next[r],a=e[r*2+1],o=e[n*2+1];if(a>i==o>i)continue;let s=e[r*2],c=e[n*2];g.push(s+(i-a)/(o-a)*(c-s))}g.sort((e,t)=>e-t);for(let e=0;e+1<g.length;e+=2){let t=Math.max(0,Math.ceil((g[e]-p)/u-.5)),n=Math.min(d-1,Math.floor((g[e+1]-p)/u-.5));for(let e=t;e<=n;e++)h[r*d+e]=1}}}return{width:d,height:f,data:h,originX:p,originY:m,cell:u}}function fg(e,t){if(!(t>0))return e;let n=Math.ceil(t*3),r=[],i=0;for(let e=-n;e<=n;e++){let n=Math.exp(-(e*e)/(2*t*t));r.push(n),i+=n}let a=r.map(e=>e/i),{width:o,height:s}=e,c=(e,t)=>{let r=new Float32Array(o*s);for(let i=0;i<s;i++)for(let c=0;c<o;c++){let l=0;for(let r=-n;r<=n;r++){let u=t?c+r:c,d=t?i:i+r;u<0||d<0||u>=o||d>=s||(l+=e[d*o+u]*a[r+n])}r[i*o+c]=l}return r};return{...e,data:c(c(e.data,!0),!1)}}function pg(e,t){let n=e.map((e,t)=>t).sort((t,n)=>e[n].height-e[t].height),r=e.map(()=>({x:0,y:0})),i=1,a=1,o=0;for(let s of n){let{width:n,height:c}=e[s];i+n+1>t&&i>1&&(a+=o+1,i=1,o=0),r[s]={x:i,y:a},i+=n+1,o=Math.max(o,c)}return{positions:r,height:a+o+1}}function mg(e,t){let n=new Map;return e.cards.forEach((t,r)=>{if(!e.records[r].castShadow)return;let i=t.shadowGroup!==void 0&&t.shadowGroup!==``?`g:${t.shadowGroup}`:`c:${String(r)}`,a=n.get(i)??[];a.push(r),n.set(i,a)}),[...n.values()].map(n=>[...n].sort((n,r)=>g(e.cards[r].transform.position,t)-g(e.cards[n].transform.position,t)))}function hg(e,t){let n=e.cards[t[0]].transform,r=R({...n,scale:[1,1]}),i=[];for(let n of t){let t=e.cards[n],a=R({...t.transform,scale:[1,1]});for(let o of ug(e.outlines[n],t.transform.scale)){let e=new Float64Array(o.points.length);for(let t=0;t<e.length;t+=2){let n=o.points[t],i=o.points[t+1],s=a[0]*n+a[4]*i+a[12]-r[12],c=a[1]*n+a[5]*i+a[13]-r[13],l=a[2]*n+a[6]*i+a[14]-r[14];e[t]=s*r[0]+c*r[1]+l*r[2],e[t+1]=s*r[4]+c*r[5]+l*r[6]}i.push({points:e,next:o.next})}}return i}function gg(e,t,n){let r=[];for(let i of mg(e,n.eye)){let a=i[0],o=e.cards[a],s=g(o.transform.position,n.eye)*n.viewWidthPerMetre/1600,c=Math.max(t.sigmaPx*s,1e-4),l=[t.offsetPx[0]*s,-t.offsetPx[1]*s],u=c/wm.texelsPerSigma,d=wm.marginSigmas*c,f=dg(hg(e,i),u,d,wm.maxTileTexels);r.push({index:a,mask:fg(f,c/f.cell),offset:l})}if(r.length===0)return null;let i=wm.atlasWidth,{positions:a,height:o}=pg(r.map(e=>e.mask),i),s=new Uint8Array(i*o);r.forEach(({mask:e},t)=>{let{x:n,y:r}=a[t];for(let t=0;t<e.height;t++)for(let a=0;a<e.width;a++)s[(r+t)*i+n+a]=Math.round(Math.min(1,Math.max(0,e.data[t*e.width+a]))*255)});let c=new ia(s,i,o,ut,Ke);c.magFilter=B,c.minFilter=B,c.wrapS=ze,c.wrapT=ze,c.generateMipmaps=!1,c.unpackAlignment=1,c.name=`ensulo-contact-masks`,c.needsUpdate=!0;let l=[],u=[],d=[];r.forEach(({index:t,mask:n,offset:r},s)=>{let c=e.cards[t],f=R({...c.transform,scale:[1,1]}),p=h(I(c.transform)),m=wm.gap,g=(e,c)=>{let h=n.originX+e*n.width*n.cell+r[0],g=n.originY+c*n.height*n.cell+r[1];l.push(f[0]*h+f[4]*g+f[12]-p[0]*m,f[1]*h+f[5]*g+f[13]-p[1]*m,f[2]*h+f[6]*g+f[14]-p[2]*m),u.push((a[s].x+e*n.width)/i,(a[s].y+c*n.height)/o),d.push(t,0)};for(let[e,t]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])g(e,t)});let f=new ji;return f.setAttribute(`position`,new Y(new Float32Array(l),3)),f.setAttribute(`uv`,new Y(new Float32Array(u),2)),f.setAttribute(`aCard`,new Y(new Float32Array(d),2)),f.computeBoundingSphere(),{geometry:f,atlas:c,casters:r.length,atlasSize:[i,o]}}function _g(e,t,n,r={}){let i=new lo({name:`ensulo-contact-shadow`,glslVersion:pn,vertexShader:lg,fragmentShader:cg,defines:{...r},uniforms:{uCardTable:{value:t},uMask:{value:e.atlas},uShadowFilter:n.uShadowFilter},side:2,depthWrite:!1,depthTest:!0,transparent:!0,blending:5,blendEquation:100,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201}),a=new ta(e.geometry,i);return a.frustumCulled=!1,a.name=`ensulo-contact-shadows`,a}function vg(e,t){let n=new ia(new Uint8Array(1),1,1,ut,Ke);n.name=`ensulo-contact-masks-none`;let r=_g({geometry:new ji,atlas:n,casters:0,atlasSize:[1,1]},e,t);return r.visible=!1,r}function yg(e){let t=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<e;r++){let i=Math.sqrt((r+.5)/e),a=r*t;n.push([i*Math.cos(a),i*Math.sin(a)])}return n}function bg(e){let t=yg(e).map(([e,t])=>`vec2(${Nf(Number(e.toFixed(6)))}, ${Nf(Number(t.toFixed(6)))})`).join(`, `);return{SHADOW_MAP:``,SHADOW_TAPS:String(e),SHADOW_KERNEL_VALUES:t}}function xg(e,t){let n=yg(Math.min(16,Math.max(1,Math.round(t))));for(let t=0;t<e.length;t++){let r=n[t];r===void 0?e[t].set(0,0):e[t].set(r[0],r[1])}}function Sg(){return Array.from({length:16},()=>new W)}var Cg=`precision highp float;
precision highp int;
precision mediump sampler2D;
flat in float vKey;
layout(location = 0) out vec4 fragColor;
void main() {
highp float highByte = floor(vKey / 256.0);
highp float lowByte = vKey - highByte * 256.0;
fragColor = vec4(highByte / 255.0, lowByte / 255.0, 0.0, 1.0);
}
`,wg=`precision highp float;
precision highp int;
precision mediump sampler2D;
uniform highp sampler2D uCardTable;
vec4 cardTexel(int card, int row) {
return texelFetch(uCardTable, ivec2(card, row), 0);
}
vec3 rotateAbout(vec3 v, vec3 k, float angle) {
float c = cos(angle);
float s = sin(angle);
return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}
vec3 leanAxis(vec3 cardNormal) {
return normalize(cross(vec3(0.0, 1.0, 0.0), cardNormal));
}
void swayCard(int card, inout vec3 position, inout vec3 normal) {
vec4 pivotAngle = cardTexel(card, 0);
if (pivotAngle.w != 0.0) {
vec3 axis = cardTexel(card, 1).xyz;
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, axis, pivotAngle.w);
normal = rotateAbout(normal, axis, pivotAngle.w);
}
float lean = cardTexel(card, 4).x;
if (lean != 0.0) {
vec3 hinge = leanAxis(cardTexel(card, 1).xyz);
position = pivotAngle.xyz + rotateAbout(position - pivotAngle.xyz, hinge, -lean);
normal = rotateAbout(normal, hinge, -lean);
if (lean > 1.55) position.y -= 50.0;
}
}
vec3 cardNormalNow(int card) {
vec3 axis = cardTexel(card, 1).xyz;
float lean = cardTexel(card, 4).x;
return lean != 0.0 ? rotateAbout(axis, leanAxis(axis), -lean) : axis;
}
in vec3 position;
in vec3 normal;
in vec2 aCard;
uniform highp mat4 uLightViewProjection;
uniform float uKeyBase;
flat out float vGroup;
flat out float vKey;
#define CARD_GROUP_STEP 4.0
#define CARD_KEY_BASE 256.0
void main() {
int card = int(aCard.x + 0.5);
vec3 p = position;
vec3 n = normal;
swayCard(card, p, n);
vGroup = floor(cardTexel(card, 3).w / CARD_GROUP_STEP);
vKey = uKeyBase + (vGroup > 0.5 ? vGroup : CARD_KEY_BASE + float(card));
gl_Position = uLightViewProjection * vec4(p, 1.0);
}
`;function Tg(e,t,n,r){let i=Math.max(r,1)/If;return[-e[0]*i,e[1]*i,n*t*i]}function Eg(e,t,n,r){let i=Math.max(e,1)*Math.max(t,1),a=Math.min(n,Math.sqrt(r/i));return[Math.max(1,Math.round(e*a)),Math.max(1,Math.round(t*a))]}var Dg=class{constructor(e){F(this,`taps`,void 0),F(this,`target`,void 0),F(this,`uniforms`,void 0),F(this,`material`,void 0),F(this,`scene`,void 0),F(this,`options`,void 0),F(this,`viewProjection`,{value:new tr}),F(this,`passCamera`,new Fo),F(this,`extraMaterials`,[]),F(this,`offsetPx`,void 0),F(this,`sigmaPx`,void 0),F(this,`targetWidth`,1),this.options=e,this.taps=Math.max(0,Math.round(e.taps)),this.offsetPx=e.offsetPx,this.sigmaPx=e.sigmaPx;let t=new fa(1,1,Ze);t.format=ct,t.compareFunction=515,t.minFilter=B,t.magFilter=B,t.name=`ensulo-drop-depth`,this.target=new Qn(1,1,{format:st,type:Ke,minFilter:Ve,magFilter:Ve,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,depthTexture:t}),this.target.texture.name=`ensulo-drop-casters`,this.scene=new Rr,this.material=this.casterMaterial(e.cardTable??null,0),e.casters!==void 0&&this.addMesh(e.casters,this.material);let n=Sg();xg(n,Math.max(1,this.taps)),this.uniforms={uShadowMap:{value:t},uShadowGroups:{value:this.target.texture},uShadowFade:{value:new J(e.maxDistance,e.fadeDistance,+(this.taps>0),0)},uDropFrame:{value:new J(1,1,0,0)},uDropShape:{value:new J(0,0,0,e.depthBias)},uDropKernel:{value:n},uDropTaps:{value:this.taps}}}defines(){return this.options.dynamic===!0?{SHADOW_DROP:``,DROP_MAX_TAPS:`16`}:{...bg(Math.max(1,this.taps)),SHADOW_SCREEN:``}}addCasters(e,t,n){let r=this.scene.children.length===0?this.material:this.casterMaterial(t,n);return r.uniforms.uCardTable.value=t,r.uniforms.uKeyBase.value=n,this.addMesh(e,r)}removeCasters(e){this.scene.remove(e);let t=e.material;if(t instanceof lo&&t!==this.material){let e=this.extraMaterials.indexOf(t);e>=0&&this.extraMaterials.splice(e,1),t.dispose()}}setTaps(e){this.taps=Math.min(16,Math.max(0,Math.round(e))),this.uniforms.uDropTaps.value=this.taps,this.uniforms.uShadowFade.value.z=+(this.taps>0),this.taps>0&&xg(this.uniforms.uDropKernel.value,this.taps)}setDrop(e,t){(e[0]!==this.offsetPx[0]||e[1]!==this.offsetPx[1]||t!==this.sigmaPx)&&(this.offsetPx=e,this.sigmaPx=t,this.updateShape())}resize(e,t){let[n,r]=Eg(e,t,this.options.scale,this.options.maxTexels);this.target.setSize(n,r),this.uniforms.uDropFrame.value.set(1/Math.max(e,1),1/Math.max(t,1),0,0),this.targetWidth=e,this.updateShape()}render(e,t){this.viewProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let n=e.getRenderTarget();e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear(!0,!0,!1),e.render(this.scene,this.passCamera),e.setRenderTarget(n)}allocate(e){e.initRenderTarget(this.target)}get bytes(){return this.target.width*this.target.height*8}dispose(){this.target.depthTexture?.dispose(),this.target.dispose(),this.material.dispose();for(let e of this.extraMaterials)e.dispose()}updateShape(){let[e,t,n]=Tg(this.offsetPx,this.sigmaPx,this.options.kernelSigmas,this.targetWidth);this.uniforms.uDropShape.value.set(e,t,n,this.options.depthBias)}casterMaterial(e,t){return new lo({name:`ensulo-drop-casters`,glslVersion:pn,vertexShader:wg,fragmentShader:Cg,uniforms:{uCardTable:{value:e},uLightViewProjection:this.viewProjection,uKeyBase:{value:t}},side:2})}addMesh(e,t){t!==this.material&&this.extraMaterials.push(t);let n=new ta(e,t);return n.frustumCulled=!1,n.name=`ensulo-drop-casters`,this.scene.add(n),n}},Og=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 vUv;
uniform sampler2D uSource;
uniform vec4 uBlur;
uniform vec2 uTaps[HERO_MAX_TAPS];
layout(location = 0) out vec4 fragColor;
void main() {
float sum = texture(uSource, vUv).r * uBlur.w;
for (int i = 0; i < HERO_MAX_TAPS; i++) {
if (float(i) >= uBlur.z) break;
vec2 offset = uBlur.xy * uTaps[i].x;
sum += (texture(uSource, vUv + offset).r + texture(uSource, vUv - offset).r) * uTaps[i].y;
}
fragColor = vec4(sum, sum, sum, 1.0);
}
`,kg=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in float vPart;
layout(location = 0) out vec4 fragColor;
void main() {
fragColor = vec4(1.0);
}
`,Ag={looks:[`CS-fold`],sigmaTexels:2.5,scale:[.12,.5],kernelSigmas:3,maxTaps:8,tintLean:.25,referenceHeight:900,threeQuarter:{offsetPx:[8,10],sigmaPx:20,strength:.35},moving:.5,afloat:{offsetPx:[1,3],sigmaPx:7,strength:.4},wet:{lapSeconds:3.6,rim:.34,lap:.4}};function jg(e,t,n){let r=Math.max(e,.001),i=Math.min(Math.max(1,Math.ceil(t*r)),2*n),a=e=>Math.exp(-(e*e)/(2*r*r)),o=a(0);for(let e=1;e<=i;e++)o+=2*a(e);let s=[];for(let e=1;e<=i;e+=2){let t=a(e)/o,n=e+1<=i?a(e+1)/o:0;s.push([(e*t+(e+1)*n)/(t+n),t+n])}return{centre:a(0)/o,taps:s}}function Mg(e,t,n){let r=Math.min(1,Math.max(0,n)),i=e=>+!!Ag.looks.includes(e);return i(e)*(1-r)+i(t)*r}function Ng(e,t){let[n,r,i]=M(t),a=Math.max(.2126*n+.7152*r+.0722*i,1e-6),o=e=>1+(e/a-1)*Ag.tintLean,s=1-Math.min(1,Math.max(0,e));return[s*o(n),s*o(r),s*o(i)]}var Pg=class{constructor(e=0){F(this,`uniforms`,void 0),F(this,`mask`,void 0),F(this,`blurred`,void 0),F(this,`maskMaterial`,void 0),F(this,`blurMaterial`,void 0),F(this,`blurMesh`,void 0),F(this,`blurScene`,new Rr),F(this,`casterScene`,new Rr),F(this,`proxies`,new Map),F(this,`passCamera`,new Fo),F(this,`clear`,new Ir),F(this,`spec`,{offsetPx:[0,9],sigmaPx:7,strength:.38}),F(this,`width`,1),F(this,`height`,1),F(this,`taps`,{centre:1,taps:[]}),F(this,`sidePx`,void 0),this.sidePx=e;let t=e=>{let t=new Qn(1,1,{format:st,type:Ke,minFilter:B,magFilter:B,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1});return t.texture.name=e,t};this.mask=t(`ensulo-hero-drop`),this.blurred=t(`ensulo-hero-drop-across`),this.maskMaterial=new lo({name:`ensulo-hero-mask`,glslVersion:pn,vertexShader:wd,fragmentShader:kg,side:2,depthTest:!1,depthWrite:!1}),this.blurMaterial=new lo({name:`ensulo-hero-blur`,glslVersion:pn,vertexShader:mh,fragmentShader:Og,defines:{HERO_MAX_TAPS:String(Ag.maxTaps)},uniforms:{uSource:{value:this.mask.texture},uBlur:{value:new J},uTaps:{value:Array.from({length:Ag.maxTaps},()=>new W)}},depthTest:!1,depthWrite:!1}),this.blurMesh=th(this.blurMaterial),this.blurScene.add(this.blurMesh),this.uniforms={uHeroMask:{value:this.mask.texture},uHeroShape:{value:new J},uHeroMul:{value:new G(1,1,1)},uHeroWet:{value:new J}}}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.fit()}setLook(e,t,n){let r=e.sigmaPx!==this.spec.sigmaPx||e.offsetPx[0]!==this.spec.offsetPx[0]||e.offsetPx[1]!==this.spec.offsetPx[1];this.spec=e,r&&this.fit();let i=Ng(e.strength,t),a=Math.min(1,Math.max(0,n));this.uniforms.uHeroMul.value.set(1+(i[0]-1)*a,1+(i[1]-1)*a,1+(i[2]-1)*a)}jobs(e){return[{name:`hero drop`,object:this.proxyFor(e),material:this.maskMaterial},{name:`hero blur`,object:this.blurMesh,material:this.blurMaterial}]}render(e,t,n){for(let e of this.proxies.values())e.visible=!1;let r=!1;for(let e of n){if(e===null||!e.visible)continue;let t=this.proxyFor(e);t.matrix.copy(e.matrixWorld),t.matrixWorld.copy(e.matrixWorld),t.visible=!0,r=!0}this.uniforms.uHeroShape.value.w=+!!r,r&&this.draw(e,t)}off(){this.uniforms.uHeroShape.value.w=0}setWet(e,t){let n=Ag.wet.lapSeconds,r=(t%n+n)%n/n;this.uniforms.uHeroWet.value.set(Math.min(1,Math.max(0,e)),r,1/this.mask.width,1/this.mask.height)}warm(e,t){for(let e of this.proxies.values())e.visible=!0;this.draw(e,t);for(let e of this.proxies.values())e.visible=!1;this.uniforms.uHeroShape.value.w=0}get bytes(){return this.mask.width*this.mask.height*4*2}dispose(){this.mask.dispose(),this.blurred.dispose(),this.maskMaterial.dispose(),this.blurMaterial.dispose()}draw(e,t){let n=e.getRenderTarget();e.getClearColor(this.clear);let r=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(this.mask),e.clear(!0,!1,!1),e.render(this.casterScene,t);let i=this.blurMaterial.uniforms,a=i.uBlur.value,o=this.taps.taps.length;i.uSource.value=this.mask.texture,a.set(1/this.mask.width,0,o,this.taps.centre),e.setRenderTarget(this.blurred),e.render(this.blurScene,this.passCamera),i.uSource.value=this.blurred.texture,a.set(0,1/this.mask.height,o,this.taps.centre),e.setRenderTarget(this.mask),e.render(this.blurScene,this.passCamera),e.setRenderTarget(n),e.setClearColor(this.clear,r)}fit(){let e=this.height/Ag.referenceHeight,t=this.width/If,n=Math.max(this.spec.sigmaPx*e,.001),[r,i]=Ag.scale,a=Math.min(i,Math.max(r,Ag.sigmaTexels/n));this.mask.setSize(Math.max(1,Math.round(this.width*a)),Math.max(1,Math.round(this.height*a))),this.blurred.setSize(this.mask.width,this.mask.height),this.taps=jg(n*a,Ag.kernelSigmas,Ag.maxTaps),this.blurMaterial.uniforms.uTaps.value.forEach((e,t)=>{let n=this.taps.taps[t];e.set(n?.[0]??0,n?.[1]??0)});let[o,s]=this.spec.offsetPx,c=this.sidePx>0?Math.max(this.sidePx*t,1):0;this.uniforms.uHeroShape.value.x=-(o*e+c)/this.width,this.uniforms.uHeroShape.value.y=(s*e+c)/this.height}proxyFor(e){let t=e.geometry,n=this.proxies.get(t);return n===void 0&&(n=new ta(t,this.maskMaterial),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.name=`ensulo-hero-caster`,this.proxies.set(t,n),this.casterScene.add(n)),n}},Fg=`precision highp float;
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
uniform vec3 uHazeColor;
uniform vec4 uVeil;
float veilCover(float distance) {
return uVeil.x * smoothstep(uVeil.y, uVeil.z, distance);
}
uniform sampler2D uSkyRamp;
uniform sampler2D uSunHaloRamp;
uniform vec4 uSkyShape;
uniform vec3 uSunDirection;
uniform vec3 uSunDisc;
uniform vec3 uSunHalo;
uniform vec4 uSunShape;
vec3 skyColor(vec3 dir, float withDisc) {
float horizontal = max(length(dir.xz), 1e-4);
float tanElevation = max(dir.y, 0.0) / horizontal;
float u = 1.0 - saturate(tanElevation / uSkyShape.x);
vec3 col = texture(uSkyRamp, vec2(u, 0.5)).rgb;
float haze = (1.0 - smoothstep(0.0, uSkyShape.y, tanElevation)) * uSkyShape.z;
col = mix(col, uHazeColor, haze);
if (uSunShape.w > 0.5) {
float cosAngle = dot(dir, uSunDirection);
float angle = acos(clamp(cosAngle, -1.0, 1.0));
vec4 halo = texture(uSunHaloRamp, vec2(saturate(angle / uSunShape.y), 0.5));
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(halo.rgb), halo.a));
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
float disc = smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle) * uSunShape.z;
col = mix(col, uSunDisc, disc * withDisc);
}
return col;
}
float sunDiscCover(vec3 dir) {
if (uSunShape.w < 0.5 || uSunShape.z < 0.5) return 0.0;
float cosAngle = dot(dir, uSunDirection);
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
return smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle);
}
in vec3 vDirection;
uniform vec4 uBloom;
layout(location = 0) out vec4 fragColor;
void main() {
vec3 dir = normalize(vDirection);
fragColor = sceneOutputBloom(skyColor(dir, 1.0), sunDiscCover(dir) * uBloom.z);
}
`,Ig=`precision highp float;
precision highp int;
precision mediump sampler2D;
in vec3 position;
uniform vec3 cameraPosition;
uniform mat4 uInverseViewProjection;
out vec3 vDirection;
void main() {
gl_Position = vec4(position.xy, 1.0, 1.0);
vec4 far = uInverseViewProjection * vec4(position.xy, 1.0, 1.0);
vDirection = far.xyz / far.w - cameraPosition;
}
`;function Lg(e,t,n={value:new J}){let r={value:new tr},i=new lo({name:`ensulo-sky`,glslVersion:pn,vertexShader:Ig,fragmentShader:Fg,defines:{...Md(),...t},uniforms:{...e,uInverseViewProjection:r,uBloom:n},depthWrite:!1,depthTest:!0}),a=th(i);return a.name=`ensulo-sky`,{mesh:a,material:i,update(e){r.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse)}}}var Rg=class{constructor(e){F(this,`steps`,[]),F(this,`index`,0),F(this,`calls`,0),F(this,`totalMs`,0),F(this,`longestMs`,0),F(this,`longestStep`,``),F(this,`longCalls`,0),F(this,`perStep`,{}),F(this,`now`,void 0),this.now=e}add(...e){this.steps.push(...e)}get done(){return this.index>=this.steps.length}get progress(){return this.steps.length===0?1:this.index/this.steps.length}get report(){return{calls:this.calls,totalMs:this.totalMs,longestMs:this.longestMs,longestStep:this.longestStep,longCalls:this.longCalls,steps:{...this.perStep},queued:this.steps.map(e=>e.name)}}pump(e){let t=this.now(),n=0,r=``,i=()=>(this.record(r,this.now()-t),this.status(r));for(;this.index<this.steps.length;){let i=this.steps[this.index];if(n>0&&(i.exclusive===!0||e.timeLeft()<=0))break;r=i.name;let a=i.run();if(n+=1,a instanceof Promise)return this.record(r,this.now()-t),a.then(e=>(e===`done`&&this.finishStep(),this.status(i.name)));if(a===`done`&&this.finishStep(),a===`wait`||i.exclusive===!0)break}return i()}finishStep(){let e=this.steps[this.index];e!==void 0&&(this.steps[this.index]={name:e.name,run:()=>`done`}),this.index+=1}status(e){return{done:this.done,progress:this.progress,step:e}}record(e,t){this.calls+=1,this.totalMs+=t,t>this.longestMs&&(this.longestMs=t,this.longestStep=e),t>50&&(this.longCalls+=1),e!==``&&(this.perStep[e]=Math.max(this.perStep[e]??0,t))}},zg={size:256,low:{cells:4,octaves:4},ripple:{cells:8,octaves:4},fine:{cells:16,octaves:3}},Bg=.99,Vg=4096;function Hg(e,t){if(t<1||t&t-1)throw RangeError(`Noise lattice period must be a power of two, got ${String(t)}`);let n=new Float32Array(t*t*2);for(let r=0;r<t*t;r++){let t=e.angle();n[r*2]=Math.cos(t),n[r*2+1]=Math.sin(t)}return{period:t,gradients:n}}function Ug(e,t,n){let r=e.period,i=r-1,a=Math.floor(t),o=Math.floor(n),s=t-a,c=n-o,l=a&i,u=o&i,d=l+1&i,f=u+1&i,p=e.gradients,m=(u*r+l)*2,h=(u*r+d)*2,g=(f*r+l)*2,_=(f*r+d)*2,v=p[m]*s+p[m+1]*c,y=p[h]*(s-1)+p[h+1]*c,b=p[g]*s+p[g+1]*(c-1),x=p[_]*(s-1)+p[_+1]*(c-1),S=s*s*s*(s*(s*6-15)+10),C=c*c*c*(c*(c*6-15)+10),w=v+(y-v)*S;return w+(b+(x-b)*S-w)*C}var Wg=class{constructor(e,t,n,r){F(this,`rng`,void 0),F(this,`size`,void 0),F(this,`cells`,void 0),F(this,`octaves`,void 0),F(this,`sums`,void 0),F(this,`amplitude`,1),F(this,`k`,0),this.rng=e,this.size=t,this.cells=n,this.octaves=r,this.sums=new Float64Array(t*t)}octave(){let e=Hg(this.rng.fork(`octave`,this.k),this.cells*2**this.k),t=this.size,n=e.period/t,r=this.sums;for(let i=0;i<t;i++){let a=i*t;for(let o=0;o<t;o++)r[a+o]+=this.amplitude*Ug(e,o*n,i*n)}this.amplitude*=.5,this.k+=1}result(){return Float32Array.from(this.sums)}};function Gg(e){let t=1/0,n=-1/0;for(let r of e)r<t&&(t=r),r>n&&(n=r);let r=n-t||1,i=new Float64Array(4097),a=e=>(e-t)/r*Vg;for(let t of e)i[Math.min(4095,Math.floor(a(t)))]+=1;let o=new Float64Array(4097);for(let t=0;t<Vg;t++)o[t+1]=o[t]+i[t]/e.length;let s=new Float32Array(e.length);for(let t=0;t<e.length;t++){let n=Math.min(4095.999999,a(e[t])),r=Math.floor(n),i=n-r;s[t]=o[r]+(o[r+1]-o[r])*i}return s}function Kg(e){return Math.round(Math.min(1,Math.max(0,e))*255)}var qg=class{constructor(e,t=zg.size){F(this,`stages`,void 0),F(this,`index`,0),F(this,`bytes`,null);let n=v(e,`webgl`,`noise-texture`),r=(e,r)=>new Wg(n.fork(e),t,r.cells,r.octaves),i=r(`low`,zg.low),a=r(`ripple`,zg.ripple),o=r(`fine`,zg.fine),s=e=>Array.from({length:e.octaves},()=>()=>{e.octave()}),c=null,l=null;this.stages=[...s(i),()=>{c=Gg(i.result())},...s(a),...s(o),()=>{l=Gg(o.result())},()=>{if(c===null||l===null)throw Error(`Noise built out of order.`);this.bytes=Jg(c,a.result(),l,t)}]}get done(){return this.bytes!==null}step(){let e=this.stages[this.index];return e!==void 0&&(e(),this.index+=1),this.bytes!==null&&(this.stages=[]),this.done}get texels(){if(this.bytes===null)throw Error(`The noise is not built yet.`);return this.bytes}texture(e){return Yg(this.texels,Math.round(Math.sqrt(this.texels.length/4)),e)}};function Jg(e,t,n,r){let i=new Float32Array(r*r),a=new Float32Array(r*r),o=new Float32Array(r*r);for(let e=0;e<r;e++){let n=(e+r-1)%r*r,s=(e+1)%r*r;for(let c=0;c<r;c++){let l=(c+r-1)%r,u=(c+1)%r,d=e*r+c;i[d]=(t[e*r+u]-t[e*r+l])*.5,a[d]=(t[s+c]-t[n+c])*.5,o[d]=Math.hypot(i[d],a[d])}}let s=Float32Array.from(o).sort(),c=s[Math.min(s.length-1,Math.floor(s.length*Bg))]||1,l=new Uint8Array(r*r*4);for(let t=0;t<r*r;t++)l[t*4]=Kg(e[t]),l[t*4+1]=Kg(.5+.5*(i[t]/c)),l[t*4+2]=Kg(.5+.5*(a[t]/c)),l[t*4+3]=Kg(n[t]);return l}function Yg(e,t,n){let r=new ia(e,t,t);return r.wrapS=Re,r.wrapT=Re,r.magFilter=B,r.minFilter=Ge,r.generateMipmaps=!0,r.anisotropy=Math.max(1,Math.min(8,n)),r.name=`ensulo-noise`,r.needsUpdate=!0,r}function Xg(e){return`gradient`in e?e.gradient:[{at:0,color:k(e)}]}function Zg(e){let t=Math.max(1,e.length),n=new Uint8Array(256*t*4);return e.forEach((e,t)=>{n.set(jm(Xg(e),256),t*256*4)}),n}function Qg(e){let t=new ia(Zg(e),256,Math.max(1,e.length));return t.colorSpace=on,t.wrapS=ze,t.wrapT=ze,t.magFilter=B,t.minFilter=B,t.generateMipmaps=!1,t.name=`ensulo-card-fills`,t.needsUpdate=!0,t}function $g(e,t,n){return t>=e.min[0]&&t<=e.max[0]&&n>=e.min[1]&&n<=e.max[1]}function e_(e,t){let n=e.map(e=>T([e])),r=(t,r,i)=>{let a=[r,i];for(let o=0;o<e.length;o++)if(o!==t&&$g(n[o],r,i)&&w(a,e[o]))return!0;return!1};return t.map((t,n)=>{let i=t.next.length,a=new Uint8Array(i),o=new Uint8Array(i),s=t.points;for(let c=0;c<i;c++){let i=t.next[c],l=(s[c*2]+s[i*2])/2,u=(s[c*2+1]+s[i*2+1])/2;a[c]=e.length>1&&r(n,l,u)?0:1,o[c]=e.length>1&&r(n,s[c*2],s[c*2+1])?0:1}return{edge:a,point:o}})}var t_=1e-10;function n_(e){let t=e.length;return t>1&&e[0][0]===e[t-1][0]&&e[0][1]===e[t-1][1]?e.slice(0,t-1):e}function r_(e,t,n,r){let i=e[t*2],a=e[t*2+1];return(e[n*2]-i)*(e[r*2+1]-a)-(e[r*2]-i)*(e[n*2+1]-a)}function i_(e){let t=[n_(e.outer),...(e.holes??[]).map(n_)],n=0;for(let e of t)n+=e.length;let r=new Float64Array(n*2),i=new Uint32Array(n),a=new Uint32Array(t.length),o=0,s=1/0,c=1/0,l=-1/0,u=-1/0;if(t.forEach((e,t)=>{a[t]=o;for(let t=0;t<e.length;t++){let[n,a]=e[t];r[(o+t)*2]=n,r[(o+t)*2+1]=a,i[o+t]=o+(t+1)%e.length,n<s&&(s=n),a<c&&(c=a),n>l&&(l=n),a>u&&(u=a)}o+=e.length}),t[0].length<3)return{points:r,ringStart:a,next:i,triangles:new Uint32Array};let d=e=>e.map(([e,t])=>new W(e,t)),f=Xa.triangulateShape(d(t[0]),t.slice(1).map(d)),p=Math.max((l-s)*(u-c)*t_*2,Number.MIN_VALUE),m=[];for(let[e,t,n]of f){let i=r_(r,e,t,n);Math.abs(i)<=p||(i>0?m.push(e,t,n):m.push(e,n,t))}let h={points:r,ringStart:a,next:i,triangles:Uint32Array.from(m)};return s_(h,p),h}function a_(e,t,n,r){let i=(t,n,r)=>{let i=e[n*2]-e[t*2],a=e[n*2+1]-e[t*2+1],o=e[r*2]-e[t*2],s=e[r*2+1]-e[t*2+1];return Math.atan2(Math.abs(i*s-a*o),i*o+a*s)};return Math.min(i(t,n,r),i(n,r,t),i(r,t,n))}var o_=1e-9;function s_(e,t){let{points:n,triangles:r}=e,i=n.length/2,a=(e,t)=>e<t?e*i+t:t*i+e,o=new Map,s=e=>{for(let t=0;t<3;t++){let n=a(r[e*3+t],r[e*3+(t+1)%3]),i=o.get(n);i===void 0?o.set(n,[e]):i.push(e)}},c=e=>{for(let t=0;t<3;t++){let n=a(r[e*3+t],r[e*3+(t+1)%3]),i=o.get(n);if(i===void 0)continue;let s=i.indexOf(e);s>=0&&i.splice(s,1)}},l=r.length/3;for(let e=0;e<l;e++)s(e);let u=(e,t,n)=>{for(let i=0;i<3;i++){let a=r[e*3+i];if(a!==t&&a!==n)return a}return-1},d=[];for(let[e,t]of o)t.length===2&&d.push([Math.floor(e/i),e%i]);let f=64*l+64;for(;d.length>0&&f>0;){let i=d.pop();if(i===void 0)break;let[l,p]=i;if(c_(e,l,p))continue;let m=o.get(a(l,p));if(m===void 0||m.length!==2)continue;let[h,g]=m,_=u(h,l,p),v=u(g,l,p);if(_<0||v<0)continue;let[y,b]=r_(n,l,p,_)>0?[l,p]:[p,l];if(r_(n,y,v,_)<=t||r_(n,b,_,v)<=t)continue;let x=Math.min(a_(n,y,b,_),a_(n,b,y,v));Math.min(a_(n,y,v,_),a_(n,b,_,v))<=x+o_||(c(h),c(g),r.set([y,v,_],h*3),r.set([b,_,v],g*3),s(h),s(g),d.push([y,v],[v,b],[b,_],[_,y]),f--)}}function c_(e,t,n){return e.next[t]===n||e.next[n]===t}var l_={position:3,normal:3,uv:2,triA:4,triB:4};function u_(e,t){let n=e*Math.PI/180,r=Math.cos(n),i=Math.sin(n),a=[[t.min[0],t.min[1]],[t.max[0],t.min[1]],[t.min[0],t.max[1]],[t.max[0],t.max[1]]].map(([e,t])=>e*r+t*i),o=Math.min(...a),s=Math.max(...a);return{dirX:r,dirY:i,min:o,span:Math.max(s-o,1e-9)}}function d_(e){let t=e.map(i_);return{polygons:e,triangulated:t,cut:e_(e,t)}}function f_(e,t){let[n,r]=t.scale,i=Math.max(0,t.thickness),a=0,o=0;for(let t=0;t<e.triangulated.length;t++)if(a+=e.triangulated[t].triangles.length/3,i>0)for(let n of e.cut[t].edge)o+=n*2;let s=(a+o)*3,c=new Float32Array(s*l_.position),l=new Float32Array(s*l_.normal),u=new Float32Array(s*l_.uv),d=new Float32Array(s*l_.triA),f=new Float32Array(s*l_.triB),p=new Uint8Array(s),m=t.gradient,h=(e,t)=>m===null?0:Math.min(1,Math.max(0,(e*m.dirX+t*m.dirY-m.min)/m.span)),g=0,_=(e,t,n,r,i,a,o,s,d)=>(c[g*3]=e,c[g*3+1]=t,c[g*3+2]=n,l[g*3]=r,l[g*3+1]=i,l[g*3+2]=a,u[g*2]=o,u[g*2+1]=s,p[g]=d,g++);for(let t=0;t<e.triangulated.length;t++){let i=e.triangulated[t],a=e.cut[t],o=i.points,s=i.triangles;for(let e=0;e<s.length;e+=3){let t=s[e],c=s[e+1],l=s[e+2],u=(e,t)=>i.next[e]===t&&a.edge[e]===1||i.next[t]===e&&a.edge[t]===1,p=0;u(t,c)&&(p|=1),u(c,l)&&(p|=2),u(l,t)&&(p|=4),a.point[t]===1&&(p|=8),a.point[c]===1&&(p|=16),a.point[l]===1&&(p|=32);let m=o[t*2]*n,g=o[t*2+1]*r,v=o[c*2]*n,y=o[c*2+1]*r,b=o[l*2]*n,x=o[l*2+1]*r;for(let e of[t,c,l]){let t=o[e*2],i=o[e*2+1],a=_(t*n,i*r,0,0,0,1,t*n,i*r,0);d.set([m,g,v,y],a*4),f.set([b,x,p,h(t,i)],a*4)}}}let[v,y]=t.shear??[0,0],b=t.shear!==void 0;if(i>0)for(let t=0;t<e.triangulated.length;t++){let a=e.triangulated[t],o=e.cut[t],s=a.points;for(let e=0;e<a.ringStart.length;e++){let t=a.ringStart[e],c=e+1<a.ringStart.length?a.ringStart[e+1]:a.next.length,l=0;for(let e=t;e<c;e++){let t=a.next[e],c=s[e*2]*n,u=s[e*2+1]*r,d=s[t*2]*n,p=s[t*2+1]*r,m=Math.hypot(d-c,p-u);if(o.edge[e]===1&&m>0){let n=(p-u)/m,r=-(d-c)/m,a=h(s[e*2],s[e*2+1]),o=h(s[t*2],s[t*2+1]),g=[[c,u,0,l,a],[c+v,u+y,-i,l,a],[d+v,p+y,-i,l+m,o],[c,u,0,l,a],[d+v,p+y,-i,l+m,o],[d,p,0,l+m,o]];for(let[e,t,i,a,o]of g){let s=b?_(e,t,i,0,0,1,a,i,1):_(e,t,i,n,r,0,a,i,1);f[s*4+3]=o}}l+=m}}}return{vertexCount:s,position:c,normal:l,uv:u,triA:d,triB:f,face:p,frontTriangles:a,sideTriangles:o}}var p_={position:3,normal:3,uv:2,aTriA:4,aTriB:4,aCard:2},m_=class{constructor(){F(this,`min`,[1/0,1/0,1/0]),F(this,`max`,[-1/0,-1/0,-1/0])}add(e,t,n){e<this.min[0]&&(this.min[0]=e),t<this.min[1]&&(this.min[1]=t),n<this.min[2]&&(this.min[2]=n),e>this.max[0]&&(this.max[0]=e),t>this.max[1]&&(this.max[1]=t),n>this.max[2]&&(this.max[2]=n)}addBox(e){e!==null&&(this.add(...e.min),this.add(...e.max))}build(){return this.min[0]>this.max[0]?null:{min:[...this.min],max:[...this.max]}}},h_=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function g_(e,t){let n=new m_,r=e.position;for(let i=0;i<e.vertexCount;i++){let e=r[i*3],a=r[i*3+1],o=r[i*3+2];n.add(t[0]*e+t[4]*a+t[8]*o+t[12],t[1]*e+t[5]*a+t[9]*o+t[13],t[2]*e+t[6]*a+t[10]*o+t[14])}return n.build()}function __(e,t,n=!1){let r=d_(D(e.shape)),i=O(e.shape).bounds,a=`gradient`in e.fill?u_(e.fill.angleDeg,i):null,o=n?[1,1]:e.transform.scale,s=e.thickness??0,c=(i.max[1]-i.min[1])*o[1],l=s>0&&e.tags?.includes(Ih.heroTag)===!0,u=e.tags?.includes(`side:left`)===!0?-1:1,d=f_(r,{scale:o,thickness:s,gradient:a,...l?{shear:[u*gf.offset[0]*c,-gf.offset[1]*c]}:{}}),f=n?h_:R({...e.transform,scale:[1,1]});return{placed:{index:t,card:e,mesh:d,matrix:f,bounds:g_(d,f)},outline:r}}function v_(e){let t=e.reduce((e,t)=>e+t.mesh.vertexCount,0);if(t===0)return null;let n=new Float32Array(t*p_.position),r=new Float32Array(t*p_.normal),i=new Float32Array(t*p_.uv),a=new Float32Array(t*p_.aTriA),o=new Float32Array(t*p_.aTriB),s=new Float32Array(t*p_.aCard),c=0;for(let{index:t,mesh:l,matrix:u}of e){let e=l.position,d=l.normal;for(let i=0;i<l.vertexCount;i++){let a=e[i*3],o=e[i*3+1],f=e[i*3+2],p=(c+i)*3;n[p]=u[0]*a+u[4]*o+u[8]*f+u[12],n[p+1]=u[1]*a+u[5]*o+u[9]*f+u[13],n[p+2]=u[2]*a+u[6]*o+u[10]*f+u[14];let m=d[i*3],h=d[i*3+1],g=d[i*3+2];r[p]=u[0]*m+u[4]*h+u[8]*g,r[p+1]=u[1]*m+u[5]*h+u[9]*g,r[p+2]=u[2]*m+u[6]*h+u[10]*g,s[(c+i)*2]=t,s[(c+i)*2+1]=l.face[i]}i.set(l.uv,c*p_.uv),a.set(l.triA,c*p_.aTriA),o.set(l.triB,c*p_.aTriB),c+=l.vertexCount}let l=new ji;return l.setAttribute(`position`,new Y(n,p_.position)),l.setAttribute(`normal`,new Y(r,p_.normal)),l.setAttribute(`uv`,new Y(i,p_.uv)),l.setAttribute(`aTriA`,new Y(a,p_.aTriA)),l.setAttribute(`aTriB`,new Y(o,p_.aTriB)),l.setAttribute(`aCard`,new Y(s,p_.aCard)),l.computeBoundingSphere(),l}function y_(e,t){return t===void 0?[...e]:[...e].sort((e,n)=>g(e.transform.position,t)-g(n.transform.position,t))}function b_(e,t){return e.map(e=>{let n=e.fill;return`gradient`in n||`token`in n||t===null?n:{color:Gp(n,t)}})}var x_=class{constructor(e){F(this,`cards`,void 0),F(this,`ramps`,new Map),this.cards=e}get rows(){return Math.max(1,this.cards.length)}ramp(e){let t=e?.id??`authored`,n=this.ramps.get(t);return n===void 0&&(n=Qg(b_(this.cards,e)),n.name=`ensulo-card-fills-${t}`,this.ramps.set(t,n)),n}get all(){return[...this.ramps.values()]}dispose(){for(let e of this.ramps.values())e.dispose();this.ramps.clear()}},S_=[`post-`,`mooring-`],C_={polygons:[],triangulated:[],cut:[]};function w_(e){return`token`in e?`token:${e.token}`:`${e.color}|${e.role??``}`}function T_(e,t){return[e[0]*t[0]+e[4]*t[1]+e[8]*t[2]+e[12],e[1]*t[0]+e[5]*t[1]+e[9]*t[2]+e[13],e[2]*t[0]+e[6]*t[1]+e[10]*t[2]+e[14]]}function E_(e,t){return h([e[0]*t[0]+e[4]*t[1]+e[8]*t[2],e[1]*t[0]+e[5]*t[1]+e[9]*t[2],e[2]*t[0]+e[6]*t[1]+e[10]*t[2]])}function D_(e){let t=Math.abs(e[1])<.9?[0,1,0]:[1,0,0],n=h([t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]);return[n,[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]]}function O_(e,t){let n=0;for(let t of e)n+=Math.max(0,t.points.length-2);let r=n*3,i=new Float32Array(r*l_.position),a=new Float32Array(r*l_.normal),o=new Float32Array(r*l_.uv),s=new Float32Array(r*l_.triA),c=new Float32Array(r*l_.triB),l=new Uint8Array(r).fill(2),u=0;for(let n of e){let e=E_(t,n.normal),[r,s]=D_(e),c=n.points.map(e=>T_(t,e)),l=t=>{i.set(t,u*3),a.set(e,u*3),o[u*2]=t[0]*r[0]+t[1]*r[1]+t[2]*r[2],o[u*2+1]=t[0]*s[0]+t[1]*s[1]+t[2]*s[2],u+=1};for(let e=1;e+1<c.length;e++)l(c[0]),l(c[e]),l(c[e+1])}return{vertexCount:r,position:i,normal:a,uv:o,triA:s,triB:c,face:l,frontTriangles:n,sideTriangles:0}}function k_(e){let t=L(e),n=xe(e.transform),r=new Map;for(let e of be(t)){let t=S_.some(t=>e.part.startsWith(t)),n=`${w_(e.fill)}|${e.material}|${String(t)}`,i=r.get(n)??{fill:e.fill,material:e.material,reflected:t,faces:[]};i.faces.push(e),r.set(n,i)}let i=[],a=0;for(let t of r.values()){let r={id:`${e.id}:solid-${String(a++)}`,shape:{gen:`prop-solid`,params:{},seed:e.seed},fill:t.fill,transform:{position:e.transform.position,rotationY:0,scale:[1,1]},material:t.material,receiveShadow:t.material!==`emissive`,tags:[`prop`,...e.tags??[]],...e.sway===void 0?{}:{sway:e.sway}};i.push({card:r,mesh:O_(t.faces,n),reflected:t.reflected})}return{solids:i,cards:we(t).map(t=>_e(t,e.transform))}}var A_=4096;function j_(e){let{place:t,...n}=e;return{...n,transform:{position:[0,0,0],rotationY:0,scale:[1,1]}}}function M_(e){return(e.tags?.includes(Ih.heroTag)??!1)&&e.transform.position[1]<=Ih.maxBaseHeight}var N_=class{constructor(e,t,n){F(this,`section`,void 0),F(this,`index`,void 0),F(this,`keyEye`,void 0),F(this,`items`,[]),F(this,`next`,0),F(this,`placed`,[]),F(this,`outlines`,[]),F(this,`cards`,[]),F(this,`reflectedFlags`,[]),F(this,`wingPlaced`,[]),F(this,`cutting`,null),this.section=e,this.index=t,this.keyEye=n;for(let t of y_(e.cards,n))this.items.push({kind:`card`,card:t});for(let t of e.props)t.params.form!==`shelf`&&this.items.push({kind:`prop`,prop:t});for(let[t,n]of Object.entries(e.wings??{}))for(let e of n)this.items.push({kind:`wing`,aspect:t,wing:e})}get remaining(){return this.items.length-this.next}step(){let e=this.items[this.next];if(e===void 0)return!0;if(e.kind===`card`&&e.card.shape.gen===`person`){if(this.cutting??=E(e.card.shape.params,e.card.shape.seed),!this.cutting.step())return!1;this.cutting=null}if(this.next+=1,e.kind===`card`)this.addCard(e.card);else if(e.kind===`prop`){let{solids:t,cards:n}=k_(e.prop);for(let e of n)this.addCard(e);for(let e of t){let t=this.cards.length;this.cards.push(e.card),this.outlines.push(C_),this.reflectedFlags.push(e.reflected),this.placed.push({index:t,card:e.card,mesh:e.mesh,matrix:h_,bounds:g_(e.mesh,h_)})}}else{let t=__(j_(e.wing),-1,!0);this.wingPlaced.push({aspect:e.aspect,wing:e.wing,placed:t.placed})}return this.next>=this.items.length}finish(){for(;!this.step(););let e=this.wingPlaced.map(e=>j_(e.wing)),t=[...this.cards,...e],n=Wd(t),r=this.cards.map(e=>Vd(e,Hd(e,this.keyEye))),i=[...this.cards.map((e,t)=>Ud(e,n[t],r[t])),...e.map((e,t)=>Ud(e,n[this.cards.length+t],!1))],a=new m_,o=new m_,s=new m_,c=0,l=0;for(let e of this.placed)s.addBox(e.bounds),r[e.index]&&a.addBox(e.bounds),i[e.index].receiveShadow&&o.addBox(e.bounds),c+=e.mesh.frontTriangles,l+=e.mesh.sideTriangles;let u={cards:this.cards,records:i.slice(0,this.cards.length),outlines:this.outlines,casters:v_(this.placed.filter(e=>r[e.index])),others:v_(this.placed.filter(e=>!r[e.index])),bounds:{casters:a.build(),receivers:o.build(),all:s.build()},stats:{cards:this.cards.length,vertices:this.placed.reduce((e,t)=>e+t.mesh.vertexCount,0),frontTriangles:c,sideTriangles:l}},d=v_(this.placed.filter(e=>this.reflectedFlags[e.index]||M_(e.card))),f={};return this.wingPlaced.forEach((e,t)=>{let n=this.cards.length+t,r=v_([{...e.placed,index:n}]);r!==null&&(f[e.aspect]??=[]).push({wing:e.wing,index:n,geometry:r})}),{section:this.section,index:this.index,keyBase:this.index*A_,keyEye:this.keyEye,batch:u,reflected:d,wings:f,table:new Kd(i),fills:new x_(t),allCards:t}}addCard(e){let t=this.cards.length,n=__(e,t);this.cards.push(e),this.outlines.push(n.outline),this.reflectedFlags.push(!1),this.placed.push(n.placed)}};function P_(e,t,n){if(e.sway===void 0)return!1;let r=(e.tags?.includes(`hero`)??!1)||(e.tags?.includes(`alive`)??!1);switch(t.cardSway){case`all`:return!0;case`hero-and-near`:return r||n<30;case`hero`:return r}}var F_={life:2.4,startRadius:.12,speed:1.45,secondDelay:.38,secondShare:.7,fadeIn:.08,scaleDistance:14,scaleRange:[.3,6],trail:{everyMs:130,everyPx:28,strength:.42},reach:600};function I_(e){let t=(t,n)=>{if(t<=0||t>=F_.life)return[0,0];let r=Math.min(1,t/F_.fadeIn)*(1-t/F_.life)**1.6;return[e.scale*(F_.startRadius+F_.speed*t),Math.min(1,Math.max(0,e.strength*n*r))]},[n,r]=t(e.age,1),[i,a]=t(e.age-F_.secondDelay,F_.secondShare);return[n,i,r,a]}function L_(e){let[t,n]=F_.scaleRange;return Math.min(n,Math.max(t,e/F_.scaleDistance))}var R_=`a,button,input,select,textarea,summary,[role="button"],[role="link"]`,z_=class{constructor(e){F(this,`canvas`,void 0),F(this,`pending`,[]),F(this,`live`,[]),F(this,`target`,null),F(this,`lastTrail`,{at:-1e9,x:0,y:0}),F(this,`ray`,new G),F(this,`onDown`,e=>{if(!e.isPrimary)return;let t=this.place(e);t!==null&&(this.pending.push({...t,strength:1}),this.lastTrail={at:e.timeStamp,x:e.clientX,y:e.clientY})}),F(this,`onMove`,e=>{if(!e.isPrimary)return;let{everyMs:t,everyPx:n,strength:r}=F_.trail,i=this.lastTrail;if(e.timeStamp-i.at<t||Math.hypot(e.clientX-i.x,e.clientY-i.y)<n)return;let a=this.place(e);a!==null&&(this.pending.length<8&&this.pending.push({...a,strength:r}),this.lastTrail={at:e.timeStamp,x:e.clientX,y:e.clientY})}),this.canvas=e}attach(){if(this.target!==null)return;let e=this.canvas.getRootNode();this.target=e,e.addEventListener(`pointerdown`,this.onDown,{passive:!0}),e.addEventListener(`pointermove`,this.onMove,{passive:!0})}dispose(){this.target?.removeEventListener(`pointerdown`,this.onDown),this.target?.removeEventListener(`pointermove`,this.onMove),this.target=null,this.pending.length=0,this.live=[]}frame(e,t,n,r){this.live=this.live.filter(e=>n>=e.born&&n-e.born<F_.life);for(let i of this.pending){if(!r)break;if(this.ray.set(i.x,i.y,.5).unproject(e).sub(e.position),this.ray.y>=-1e-4)continue;let a=(t-e.position.y)/this.ray.y,o=e.position.x+this.ray.x*a,s=e.position.z+this.ray.z*a,c=Math.hypot(o-e.position.x,s-e.position.z);c<F_.reach&&(this.live.length>=8&&this.live.shift(),this.live.push({x:o,z:s,born:n,strength:i.strength,scale:L_(c)}))}return this.pending.length=0,this.live.map(e=>({x:e.x,z:e.z,age:n-e.born,strength:e.strength,scale:e.scale}))}place(e){for(let t of e.composedPath())if(t instanceof Element&&t.matches(R_))return null;let t=this.canvas.getBoundingClientRect();if(!(t.width>0)||!(t.height>0))return null;let n=(e.clientX-t.left)/t.width*2-1,r=1-(e.clientY-t.top)/t.height*2;return Math.abs(n)<=1&&Math.abs(r)<=1?{x:n,y:r}:null}},B_={speedHeadroom:2.2,minSpeedRange:.5,shoreRange:8,bankSlowWidth:2.5,channelCore:.6,channelEdge:2.2,channelSides:.2,sideSpeed:.45,rockFlowRadius:1.15,wakeLength:4,wakeWidth:1.2,wakeSlow:.5,wakeCurl:.3,wakeCurlFrequency:1.7};function V_(e){return Math.round(127+127*Math.min(1,Math.max(-1,e)))}function H_(e){return Math.round(Math.min(1,Math.max(0,e))*255)}function U_(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function W_(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i,o=a===0?0:Math.min(1,Math.max(0,((e[0]-t[0])*r+(e[1]-t[1])*i)/a));return Math.hypot(e[0]-(t[0]+r*o),e[1]-(t[1]+i*o))}function G_(e,t){if(t.length===0)return 1/0;if(t.length===1)return Math.hypot(e[0]-t[0][0],e[1]-t[0][1]);let n=1/0;for(let r=1;r<t.length;r++)n=Math.min(n,W_(e,t[r-1],t[r]));return n}function K_(e,t){let n=1/0;if(e.banks!==void 0){let[r,i]=e.banks;n=Math.min(n,Math.max(0,Math.min(t[1]-r,i-t[1])))}for(let r of e.shorelines??[])n=Math.min(n,G_(t,r));return n}function q_(e,t){let[n,r]=e.banks??e.lateral,i=Math.max((r-n)/2,1e-6),a=e.channel===void 0?Math.abs(t[1]-(n+r)/2):G_(t,e.channel.path);return Math.min(1,Math.max(0,a/i))}function J_(e,t,n){let r=1;if(e.channel!==void 0){let n=G_(t,e.channel.path),i=e.channel.halfWidth;r=1-U_(i*B_.channelCore,i*B_.channelEdge,n)*(1-B_.channelSides)}return r*U_(0,B_.bankSlowWidth,n)}function Y_(e,t,n){let r=t,i=0;for(let a of n){if(a.ledge!==void 0)continue;let n=e[0]-a.along,o=e[1]-a.lateral,s=n*n+o*o,c=a.radius*B_.rockFlowRadius;if(s<a.radius*a.radius)return[0,0];let l=c*c,u=s*s;if(r+=-t*(l*(n*n-o*o))/u,i+=-t*(2*l*n*o)/u,n>0){let e=Math.exp(-n/(B_.wakeLength*c))*Math.exp(-((o/(B_.wakeWidth*c))**2));r-=t*B_.wakeSlow*e,i+=t*B_.wakeCurl*e*Math.sin(n/c*B_.wakeCurlFrequency)}}return[r,i]}function X_(e){let[t,n]=e.texels,[r,i]=e.along,[a,o]=e.lateral,s=e.rocks??[],c=Math.max(e.speed*B_.speedHeadroom,B_.minSpeedRange),l=B_.shoreRange,u=new Uint8Array(t*n*4);for(let d=0;d<n;d++){let f=a+(d+.5)*(o-a)/n;for(let n=0;n<t;n++){let a=[r+(n+.5)*(i-r)/t,f],o=K_(e,a),p=J_(e,a,o),[m,h]=Y_(a,e.speed*(B_.sideSpeed+(1-B_.sideSpeed)*p),s),g=(d*t+n)*4;u[g]=V_(m/c),u[g+1]=V_(h/c),u[g+2]=H_(o/l),u[g+3]=H_(q_(e,a))}}return{data:u,width:t,height:n,rect:[r,a,1/(i-r),1/(o-a)],maxSpeed:c,shoreRange:l}}function Z_(e){let t=new ia(e.data,e.width,e.height);return t.wrapS=ze,t.wrapT=ze,t.magFilter=B,t.minFilter=B,t.generateMipmaps=!1,t.name=`ensulo-water-field`,t.needsUpdate=!0,{texture:t,rect:e.rect,maxSpeed:e.maxSpeed,shoreRange:e.shoreRange}}var Q_={step:.5,growth:1.09,maxStep:120,reach:4200,fieldMargin:40,fieldMaxSpan:420,fieldTexelMetres:1.5,fieldMaxTexels:256,lanternGlitter:1,farShore:{source:1300}},$_=1600,ev={count:5,edgePixels:3,edgeAaPixels:1.5,maxStepLstar:6,maxDriftLstar:3,wobble:.022,wobbleFar:.4,wobbleLodBias:1.5,wobbleFeatureRadians:.16,wobbleFeatureAlongMetres:18,wobbleFeatureBands:1.6,normalInfluence:.25,bendMax:.04,shadowWidth:.22,shadowDarken:.08,shadowTint:.4,fxFadeStart:.1,fxFadeEnd:.3},tv={lowNoiseFeatureMetres:3,grain:.02,grainFeatureMetres:.12,fresnelF0:.02,reflectMinElevation:.01,reflectSkySteps:5,reflectWeightSteps:4,reflectStepSoftness:.12,reflectMaxDarkenLstar:3},nv={phaseJitter:.75,layerA:{featureMetres:1.4,strength:.11},layerB:{featureMetres:.45,strength:.06,flowFactor:1.3},detail:{featureMetres:.15,strength:.03},footprintFade:[.04,.2]},rv={angleDegrees:35,lengthRatio:.61,weightA:.6,periodA:7.3,periodB:5.1},iv={channelMin:.25,breathDepth:.35,breathPeriod:5.6,breathSpread:.21,crestWander:.5,crestWanderFrequency:.35,crestWanderSkew:.13,arcLength:1.7,arcStagger:.43,bow:.6,arcGapMin:.05,arcGapMax:.3,arcKeep:.3,crestHalfWidthMin:.023,crestHalfWidthMax:.07,opacityMin:.18,opacityMax:.5,fadeFrom:.12,fadeTo:.3},$={coneBaseFraction:.005,coneSoftness:.5,elevationWidthDegrees:20.6,lanternElevationWidthDegrees:32,lanternSpread:.12,opacityMin:.35,opacityMax:.9,referenceDepression:.3,lengthFalloff:.45,thicknessFalloff:.5,rowFalloff:.85,strokeFit:.7,strokeEdge:.85,stroke:{widthPx:68,heightPx:4.6,rowSpacingPx:20,lengthMin:.5,coverage:.9},lanternStroke:{widthPx:36,heightPx:4,rowSpacingPx:14,lengthMin:.5,coverage:.45},twinkle:.05,twinklePeriod:3.7,driftPerSpeed:.12,resolveStartPx:.9,resolveEndPx:1.5,period:256,sliver:{widthPx:130,heightPx:1.8,rowSpacingPx:17,lengthMin:.35,coverage:.04,drift:.6,opacityFloor:.28,clearance:3}},av=ov();function ov(){let e=v(`water`,`glitter-rows`),t=Array.from({length:16},()=>e.range(.5,1.5)),n=t.reduce((e,t)=>e+t,0)/16,r=t.map(e=>Math.min(1.5,Math.max(.5,e+1-n))),i=Array.from({length:16},()=>1),a=3;for(let t=0;a>0&&t<200;t++){let t=e.int(0,15),n=(t+16-1)%16,r=(t+1)%16;i[t]!==0&&i[n]!==0&&i[r]!==0&&(i[t]=0,a--)}return{stretch:r,keep:i,keepMean:i.reduce((e,t)=>e+t,0)/16}}var sv={pixels:2.5,opacity:.6},cv={widthMetres:.012,minPixels:2,aaPixels:.5,raggednessMetres:.03,shadowOffsetMetres:.07,shadowSoftnessPixels:.5,shadowOpacity:.25,opacity:1,waveReachMetres:.3,waveSlope:.12,waveLengthMetres:.28},lv={pillowGap:.45,pillowWidthMetres:.08,pillowOpacity:.8,pillowArc:.35,wakeGap:.25,wakeSpacing:.32,wakeStretch:1.35,wakeWidthsMetres:[.14,.1,.06],wakeOpacities:[.78,.58,.38],wakeArc:.2,reach:3.2,radiusMax:2.2},uv={opacity:1,shadowOffsetMetres:.07,shadowSoftnessMetres:.05,shadowOpacity:.35,tearThreshold:.12,tearSoftness:.06,tearFeatureMetres:.9},dv={widthMetres:.045,minPixels:2.2,fadeStart:.12,fadeEnd:.3,dashThreshold:.35,dashSoftness:.08,taperRise:.3,taperPower:.6,sliverThreshold:.45,sliverWander:.5,sliverGain:2.2,dashFeatureMetres:[2.5,.5],wanderMetres:.45,wanderFeatureMetres:[9,3],acrossSpacing:2.6,acrossThreshold:.25,acrossFadeStart:.03,acrossFadeEnd:.08,opacityVariation:.45},fv={raggednessMetres:.25,softStart:.35,bandOpacity:.55,threadOpacity:.8,threadWidthMetres:.12},pv={centre:[.5,.45],radius:[.75,.75]},mv={spacingMetres:[.48,.42],lineDegrees:[72,-12],bendA:[.17,.95,.06,2.4],bendB:[.14,1.33,.06,3.1],bendAcross:3,warpRatio:1,varyMetres:.9,widthPixels:[2,4],softPixels:1,opacity:[.05,.12],fadePixels:[40,16],driftMetresPerSecond:[.025,-.018],warpPeriodSeconds:16},hv={spacingMetres:[.3,.19],lineDegrees:[64,8],bendA:[.28,2.6,.11,.96],bendB:[.22,2.1,.11,.78],bendAcross:3,warpRatio:1,varyMetres:.9,widthPixels:[2,5],softPixels:1,opacity:[.05,.09],fadePixels:[20,8],driftMetresPerSecond:[0,0],warpPeriodSeconds:150},gv={rowMetres:.085,cellMetres:.8,periodCells:16,coverage:.3,lengthMetres:[.28,.7],thicknessMetres:[.014,.021],troughOpacity:[.3,.5],crestShare:.75,crestLength:[.35,.65],crestThickness:.6,crestLift:1.25,crestOpacity:[.26,.48],crestBright:.15,laneMetres:1.5,laneThicknessMetres:[.045,.09],laneOpacity:.2,laneSurvivors:.3,driftMetresPerSecond:.03};function _v(){return C(`fold-paper`)?hv:mv}var vv={wobbleDriftRadiansPerSecond:.004,wobbleDriftBandsPerSecond:.012};function yv(e,t){return 1/(e*t)}var bv=Math.PI/180;function xv(){return $_/2/Math.tan(jd(.5))}function Sv(e){let t=xv(),n=$.referenceDepression,r=$.lengthFalloff,i=$.rowFalloff,a=e.widthPx/((e.lengthMin+1)/2);return{tiles:[t*n**+r/a,t*n**+i/(1-i)/e.rowSpacingPx],thickness:e.heightPx/e.rowSpacingPx}}function Cv(){let e=zg.low.cells,t=zg.ripple.cells,n=zg.fine.cells;return{bandAzimuth:1/(ev.wobbleFeatureRadians*e),bandAlong:yv(ev.wobbleFeatureAlongMetres,e),bandBand:1/(ev.wobbleFeatureBands*e),low:yv(tv.lowNoiseFeatureMetres,e),detail:yv(nv.detail.featureMetres,t),foamTear:yv(uv.tearFeatureMetres,e),glintStroke:Sv($.stroke),glintLantern:Sv($.lanternStroke),glintSliver:Sv($.sliver),lineWander:[yv(dv.wanderFeatureMetres[0],e),yv(dv.wanderFeatureMetres[1],e)],lineDash:[yv(dv.dashFeatureMetres[0],n),yv(dv.dashFeatureMetres[1],n)]}}function wv(e){let t=zg.ripple.cells,n=zg.fine.cells,r=Cv(),i=Nf,a=rv.angleDegrees*bv,o=_v();return{MAX_ROCKS:`64`,NORMAL_LAYERS:String(e),NOISE_FINE_CELLS:i(n),KEYFRAME_PIXEL_RADIANS:i(jd(1/$_)),BAND_EDGE_PIXELS:i(ev.edgePixels),BAND_EDGE_AA:i(ev.edgeAaPixels),BAND_WOBBLE:i(ev.wobble),BAND_WOBBLE_FAR:i(ev.wobbleFar),BAND_WOBBLE_LOD_BIAS:i(ev.wobbleLodBias),BAND_WOBBLE_AZIMUTH_TILES:i(r.bandAzimuth),BAND_WOBBLE_ALONG_TILES:i(r.bandAlong),BAND_WOBBLE_BAND_TILES:i(r.bandBand),BAND_NORMAL_INFLUENCE:i(ev.normalInfluence),BAND_BEND_MAX:i(ev.bendMax),BAND_SHADOW_WIDTH:i(ev.shadowWidth),BAND_SHADOW_DARKEN:i(ev.shadowDarken),BAND_SHADOW_TINT:i(ev.shadowTint),BAND_FX_FADE_START:i(ev.fxFadeStart),BAND_FX_FADE_END:i(ev.fxFadeEnd),WATER_LOW_NOISE_TILES:i(r.low),WATER_GRAIN:i(tv.grain),WATER_GRAIN_TILES:i(yv(tv.grainFeatureMetres,n)),FRESNEL_F0:i(tv.fresnelF0),REFLECT_MIN_ELEVATION:i(tv.reflectMinElevation),REFLECT_SKY_STEPS:i(tv.reflectSkySteps),REFLECT_WEIGHT_STEPS:i(tv.reflectWeightSteps),REFLECT_STEP_SOFTNESS:i(tv.reflectStepSoftness),REFLECT_MAX_DARKEN:i(tv.reflectMaxDarkenLstar),FLOW_PHASE_JITTER:i(nv.phaseJitter),NORMAL_A_TILES:i(yv(nv.layerA.featureMetres,t)),NORMAL_A_STRENGTH:i(nv.layerA.strength),NORMAL_B_TILES:i(yv(nv.layerB.featureMetres,t)),NORMAL_B_STRENGTH:i(nv.layerB.strength),NORMAL_B_FLOW:i(nv.layerB.flowFactor),NORMAL_DETAIL_TILES:i(r.detail),NORMAL_DETAIL_STRENGTH:i(nv.detail.strength),NORMAL_A_FEATURE:i(nv.layerA.featureMetres),NORMAL_B_FEATURE:i(nv.layerB.featureMetres),NORMAL_DETAIL_FEATURE:i(nv.detail.featureMetres),RIPPLE_FOOTPRINT_FROM:i(nv.footprintFade[0]),RIPPLE_FOOTPRINT_TO:i(nv.footprintFade[1]),SWELL_COS:i(Math.cos(a)),SWELL_SIN:i(Math.sin(a)),SWELL_LENGTH_RATIO:i(rv.lengthRatio),SWELL_WEIGHT_A:i(rv.weightA),STANDING_CHANNEL_MIN:i(iv.channelMin),STANDING_BREATH_DEPTH:i(iv.breathDepth),STANDING_BREATH_SPREAD:i(iv.breathSpread),CREST_WANDER:i(iv.crestWander),CREST_WANDER_FREQUENCY:i(iv.crestWanderFrequency),CREST_WANDER_SKEW:i(iv.crestWanderSkew),CREST_ARC_LENGTH:i(iv.arcLength),CREST_ARC_STAGGER:i(iv.arcStagger),CREST_BOW:i(iv.bow),CREST_ARC_GAP_MIN:i(iv.arcGapMin),CREST_ARC_GAP_MAX:i(iv.arcGapMax),CREST_ARC_KEEP:i(iv.arcKeep),CREST_HALF_WIDTH_MIN:i(iv.crestHalfWidthMin),CREST_HALF_WIDTH_MAX:i(iv.crestHalfWidthMax),CREST_OPACITY_MIN:i(iv.opacityMin),CREST_OPACITY_MAX:i(iv.opacityMax),CREST_FADE_FROM:i(iv.fadeFrom),CREST_FADE_TO:i(iv.fadeTo),GLINT_CONE_BASE:i(jd($.coneBaseFraction)),GLINT_CONE_SOFTNESS:i($.coneSoftness),GLINT_ELEVATION_WIDTH:i($.elevationWidthDegrees*bv),GLINT_LANTERN_ELEVATION_WIDTH:i($.lanternElevationWidthDegrees*bv),GLINT_LANTERN_SPREAD:i($.lanternSpread),LANTERN_POOL_WASH:i(.12),GLINT_OPACITY_MIN:i($.opacityMin),GLINT_OPACITY_MAX:i($.opacityMax),GLINT_LENGTH_FALLOFF:i($.lengthFalloff),GLINT_THICKNESS_FALLOFF:i($.thicknessFalloff),GLINT_ROW_FALLOFF:i($.rowFalloff),GLINT_STROKE_FIT:i($.strokeFit),GLINT_STROKE_EDGE:i($.strokeEdge),GLINT_REFERENCE_DEPRESSION:i($.referenceDepression),GLINT_STROKE_TILES:Pf(r.glintStroke.tiles[0],r.glintStroke.tiles[1]),GLINT_STROKE_THICKNESS:i(r.glintStroke.thickness),GLINT_STROKE_LENGTH_MIN:i($.stroke.lengthMin),GLINT_STROKE_COVERAGE:i($.stroke.coverage),GLINT_STROKE_PERIOD:String($.period),GLINT_ROW_STRETCH:`float[16](${av.stretch.map(e=>i(e)).join(`, `)})`,GLINT_ROW_KEEP:`float[16](${av.keep.map(e=>i(e)).join(`, `)})`,GLINT_ROW_KEEP_MEAN:i(av.keepMean),GLINT_LANTERN_TILES:Pf(r.glintLantern.tiles[0],r.glintLantern.tiles[1]),GLINT_LANTERN_THICKNESS:i(r.glintLantern.thickness),GLINT_LANTERN_LENGTH_MIN:i($.lanternStroke.lengthMin),GLINT_LANTERN_COVERAGE:i($.lanternStroke.coverage),GLINT_TWINKLE:i($.twinkle),GLINT_RESOLVE_START_PX:i($.resolveStartPx),GLINT_RESOLVE_END_PX:i($.resolveEndPx),GLINT_SLIVER_TILES:Pf(r.glintSliver.tiles[0],r.glintSliver.tiles[1]),GLINT_SLIVER_THICKNESS:i(r.glintSliver.thickness),GLINT_SLIVER_LENGTH_MIN:i($.sliver.lengthMin),GLINT_SLIVER_COVERAGE:i($.sliver.coverage),GLINT_SLIVER_OPACITY_FLOOR:i($.sliver.opacityFloor),GLINT_SLIVER_CLEARANCE:i($.sliver.clearance),HORIZON_LINE_PIXELS:i(sv.pixels),RING_WIDTH:i(cv.widthMetres),RING_MIN_PIXELS:i(cv.minPixels),RING_AA_PIXELS:i(cv.aaPixels),RING_RAGGEDNESS:i(cv.raggednessMetres),RING_SHADOW_SOFTNESS:i(cv.shadowSoftnessPixels),RING_SHADOW_OPACITY:i(cv.shadowOpacity),RING_OPACITY:i(cv.opacity),RING_WAVE_REACH:i(cv.waveReachMetres),RING_WAVE_SLOPE:i(cv.waveSlope),RING_WAVE_LENGTH:i(cv.waveLengthMetres),ROCK_PILLOW_GAP:i(lv.pillowGap),ROCK_PILLOW_WIDTH:i(lv.pillowWidthMetres),ROCK_PILLOW_OPACITY:i(lv.pillowOpacity),ROCK_PILLOW_ARC:i(lv.pillowArc),ROCK_WAKE_GAP:i(lv.wakeGap),ROCK_WAKE_SPACING:i(lv.wakeSpacing),ROCK_WAKE_STRETCH:i(lv.wakeStretch),ROCK_WAKE_WIDTHS:Ff(...lv.wakeWidthsMetres),ROCK_WAKE_OPACITIES:Ff(...lv.wakeOpacities),ROCK_WAKE_ARC:i(lv.wakeArc),ROCK_FOAM_REACH:i(lv.reach),ROCK_RADIUS_MAX:i(lv.radiusMax),FOAM_OPACITY:i(uv.opacity),FOAM_SHADOW_SOFTNESS:i(uv.shadowSoftnessMetres),FOAM_SHADOW_OPACITY:i(uv.shadowOpacity),FOAM_TEAR_THRESHOLD:i(uv.tearThreshold),FOAM_TEAR_SOFTNESS:i(uv.tearSoftness),FOAM_TEAR_TILES:i(r.foamTear),LINE_WIDTH:i(dv.widthMetres),LINE_MIN_PIXELS:i(dv.minPixels),LINE_FADE_START:i(dv.fadeStart),LINE_FADE_END:i(dv.fadeEnd),LINE_DASH_THRESHOLD:i(dv.dashThreshold),LINE_DASH_SOFTNESS:i(dv.dashSoftness),LINE_TAPER_RISE:i(dv.taperRise),LINE_TAPER_POWER:i(dv.taperPower),LINE_SLIVER_THRESHOLD:i(dv.sliverThreshold),LINE_SLIVER_WANDER:i(dv.sliverWander),LINE_SLIVER_GAIN:i(dv.sliverGain),LINE_DASH_TILES:Pf(r.lineDash[0],r.lineDash[1]),LINE_WANDER:i(dv.wanderMetres),LINE_WANDER_TILES:Pf(r.lineWander[0],r.lineWander[1]),LINE_ACROSS_SPACING:i(dv.acrossSpacing),LINE_ACROSS_THRESHOLD:i(dv.acrossThreshold),LINE_ACROSS_FADE_START:i(dv.acrossFadeStart),LINE_ACROSS_FADE_END:i(dv.acrossFadeEnd),LINE_OPACITY_VARIATION:i(dv.opacityVariation),SHORE_RAGGEDNESS:i(fv.raggednessMetres),SHORE_SOFT_START:i(fv.softStart),SHORE_BAND_OPACITY:i(fv.bandOpacity),SHORE_THREAD_OPACITY:i(fv.threadOpacity),SHORE_THREAD_WIDTH:i(fv.threadWidthMetres),RADIAL_CENTRE:Pf(...pv.centre),RADIAL_RADIUS:Pf(...pv.radius),CAUSTIC_SPACING_A:i(o.spacingMetres[0]),CAUSTIC_SPACING_B:i(o.spacingMetres[1]),CAUSTIC_ACROSS_A:Ev(o.lineDegrees[0]),CAUSTIC_ACROSS_B:Ev(o.lineDegrees[1]),CAUSTIC_BEND_A:Tv(o.bendA),CAUSTIC_BEND_B:Tv(o.bendB),CAUSTIC_BEND_ACROSS:i(o.bendAcross),CAUSTIC_WARP_RATIO:i(o.warpRatio),CAUSTIC_VARY_METRES:i(o.varyMetres),CAUSTIC_WIDTH_MIN:i(o.widthPixels[0]),CAUSTIC_WIDTH_MAX:i(o.widthPixels[1]),CAUSTIC_SOFT_PX:i(o.softPixels),CAUSTIC_OPACITY_MIN:i(o.opacity[0]),CAUSTIC_OPACITY_MAX:i(o.opacity[1]),CAUSTIC_FADE_START_PX:i(o.fadePixels[0]),CAUSTIC_FADE_END_PX:i(o.fadePixels[1]),MARK_ROW:i(gv.rowMetres),MARK_CELL:i(gv.cellMetres),MARK_PERIOD_CELLS:String(gv.periodCells),MARK_COVERAGE:i(gv.coverage),MARK_LENGTH:Pf(...gv.lengthMetres),MARK_THICKNESS:Pf(...gv.thicknessMetres),MARK_TROUGH_OPACITY:Pf(...gv.troughOpacity),MARK_CREST_SHARE:i(gv.crestShare),MARK_CREST_LENGTH:Pf(...gv.crestLength),MARK_CREST_THICKNESS:i(gv.crestThickness),MARK_CREST_LIFT:i(gv.crestLift),MARK_CREST_OPACITY:Pf(...gv.crestOpacity),MARK_CREST_BRIGHT:i(gv.crestBright),MARK_LANE:i(gv.laneMetres),MARK_LANE_THICKNESS:Pf(...gv.laneThicknessMetres),MARK_LANE_OPACITY:i(gv.laneOpacity),MARK_LANE_SURVIVORS:i(gv.laneSurvivors)}}function Tv(e){return`vec4(${e.map(e=>Nf(e)).join(`, `)})`}function Ev(e){let t=e*bv;return Pf(-Math.sin(t),Math.cos(t))}function Dv(e){let t=.2126*e[0]+.7152*e[1]+.0722*e[2];return t>216/24389?116*Math.cbrt(t)-16:24389/27*t}function Ov(e){let t=1-ev.shadowDarken,n=e=>(1+(e-1)*ev.shadowTint)*t;return[n(e[0]),n(e[1]),n(e[2])]}function kv(e,t){let n=[...e].sort((e,t)=>e.at-t.at),r=n[0],i=n[n.length-1];for(let e=1;e<n.length;e++)if(t<=n[e].at){r=n[e-1],i=n[e];break}let a=i.at-r.at,o=a<=0?0:Math.min(1,Math.max(0,(t-r.at)/a)),s=ee(r.color),c=ee(i.color);return[A(s[0]+(c[0]-s[0])*o),A(s[1]+(c[1]-s[1])*o),A(s[2]+(c[2]-s[2])*o)]}var Av=128;function jv(e,t,n){let r=e=>1+(t[e]-1)*n;return[e[0]*r(0),e[1]*r(1),e[2]*r(2)]}function Mv(e,t,n,r){let i=0;for(let a=0;a+1<t;a++){let o=(a+.5)/(t-1),s=kv(e,(1-n)*o+n*a/(t-1)),c=kv(e,(1-n)*o+n*(a+1)/(t-1)),l=Dv(s);i=Math.max(i,Math.abs(l-Dv(c)),Math.abs(l-Dv(jv(c,r,n))))}return i}function Nv(e,t,n,r){let i=e=>Math.min(1,Math.round(e*(t-1))/(t-1)),a=(t,i,a)=>Math.abs(Dv(jv(kv(e,t+(i-t)*n),r,a))-Dv(kv(e,t))),o=0;for(let e=0;e<=Av;e++){let t=e/Av;o=Math.max(o,a(t,i(t),0))}for(let e=0;e+1<t;e++){let r=(e+.5)/(t-1);o=Math.max(o,a(r,e/(t-1),0),a(r,(e+1)/(t-1),n))}return o}function Pv(e,t,n,r={step:ev.maxStepLstar,drift:ev.maxDriftLstar}){if(t<2)return 0;let i=Ov(n),a=n=>Mv(e,t,n,i)<=r.step&&Nv(e,t,n,i)<=r.drift;if(a(1))return 1;let o=0,s=1;for(let e=0;e<20;e++){let e=(o+s)/2;a(e)?o=e:s=e}return o}var Fv=`precision highp float;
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
uniform vec3 uHazeColor;
uniform vec4 uVeil;
float veilCover(float distance) {
return uVeil.x * smoothstep(uVeil.y, uVeil.z, distance);
}
uniform sampler2D uSkyRamp;
uniform sampler2D uSunHaloRamp;
uniform vec4 uSkyShape;
uniform vec3 uSunDirection;
uniform vec3 uSunDisc;
uniform vec3 uSunHalo;
uniform vec4 uSunShape;
vec3 skyColor(vec3 dir, float withDisc) {
float horizontal = max(length(dir.xz), 1e-4);
float tanElevation = max(dir.y, 0.0) / horizontal;
float u = 1.0 - saturate(tanElevation / uSkyShape.x);
vec3 col = texture(uSkyRamp, vec2(u, 0.5)).rgb;
float haze = (1.0 - smoothstep(0.0, uSkyShape.y, tanElevation)) * uSkyShape.z;
col = mix(col, uHazeColor, haze);
if (uSunShape.w > 0.5) {
float cosAngle = dot(dir, uSunDirection);
float angle = acos(clamp(cosAngle, -1.0, 1.0));
vec4 halo = texture(uSunHaloRamp, vec2(saturate(angle / uSunShape.y), 0.5));
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(halo.rgb), halo.a));
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
float disc = smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle) * uSunShape.z;
col = mix(col, uSunDisc, disc * withDisc);
}
return col;
}
float sunDiscCover(vec3 dir) {
if (uSunShape.w < 0.5 || uSunShape.z < 0.5) return 0.0;
float cosAngle = dot(dir, uSunDirection);
float edge = max(0.5 * length(vec2(dFdx(cosAngle), dFdy(cosAngle))), 1e-6);
return smoothstep(uSunShape.x - edge, uSunShape.x + edge, cosAngle);
}
uniform vec4 uFog;
vec3 applyFog(vec3 col, float distance) {
float amount = (1.0 - exp(-distance / max(uFog.x, 1e-3))) * uFog.y;
return mix(col, uHazeColor, amount);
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
const vec2 FLOW_COPY_OFFSET = vec2(0.37, 0.21);
vec2 noiseSlope(vec2 uv) {
return texture(uNoise, uv).gb * 2.0 - 1.0;
}
vec2 flowLayer(vec2 river, vec2 velocity, float tilesPerMetre, float phase, vec2 seed) {
float phaseA = phase;
float phaseB = fract(phase + 0.5);
float weightA = 1.0 - abs(2.0 * phaseA - 1.0);
vec2 uv = river * tilesPerMetre + seed;
vec2 travel = velocity * tilesPerMetre * uSurface.z;
vec2 a = noiseSlope(uv - travel * (phaseA - 0.5));
vec2 b = noiseSlope(uv - travel * (phaseB - 0.5) + FLOW_COPY_OFFSET);
return a * weightA + b * (1.0 - weightA);
}
float rippleVisibility(float footprint, float feature) {
return 1.0 - smoothstep(RIPPLE_FOOTPRINT_FROM, RIPPLE_FOOTPRINT_TO, footprint / feature);
}
vec2 rippleSlope(vec2 river, vec2 flow, float jitter, float footprint) {
float phase = fract(uPhases.x + jitter * FLOW_PHASE_JITTER);
vec2 slope = flowLayer(river, flow + uBreeze.xy, NORMAL_A_TILES, phase, vec2(0.0)) *
(NORMAL_A_STRENGTH * rippleVisibility(footprint, NORMAL_A_FEATURE));
#if NORMAL_LAYERS >= 2
slope += flowLayer(river, flow * NORMAL_B_FLOW + uBreeze.zw, NORMAL_B_TILES, phase, vec2(0.31, 0.67)) *
(NORMAL_B_STRENGTH * uLayerWeights.x * rippleVisibility(footprint, NORMAL_B_FEATURE));
#endif
#if NORMAL_LAYERS >= 3
slope += noiseSlope(river * NORMAL_DETAIL_TILES + uDrift2.xy) *
(NORMAL_DETAIL_STRENGTH * uLayerWeights.y * rippleVisibility(footprint, NORMAL_DETAIL_FEATURE));
#endif
return slope * uSurface.x;
}
float mappedCoordinate(float mapping, float flatDistance, vec2 river, float lateral) {
float t;
if (mapping < 0.5) {
float invNear = 1.0 / max(uRampShape.z, 1e-3);
t = (1.0 / max(flatDistance, 1e-3) - uRampExtra.z) / max(invNear - uRampExtra.z, 1e-6);
} else if (mapping < 1.5) {
t = lateral * (uRampExtra.w > 0.0 ? uRampExtra.w : 1.0);
} else if (uBufferScale.x > 0.0) {
vec2 frame = vec2(gl_FragCoord.x, uBufferScale.y - gl_FragCoord.y) / uBufferScale.xy;
t = length((frame - RADIAL_CENTRE) / RADIAL_RADIUS);
} else {
t = length(river - uRampExtra.xy) / max(uRampShape.z, 1e-3);
}
return saturate(t);
}
float rampCoordinate(float flatDistance, vec2 river, float lateral) {
float t = mappedCoordinate(uRampBlend.y, flatDistance, river, lateral);
if (uRampBlend.x != uRampBlend.y) {
t = mix(mappedCoordinate(uRampBlend.x, flatDistance, river, lateral), t, uRampBlend.z);
}
return pow(t, uRampShape.y);
}
float bandCoordinate(float c, float count) {
return c * (count - 1.0) + 0.5;
}
float bandValue(float x, float count, float softness) {
float y = x - 0.5;
float below = floor(y);
float across = y - below;
return saturate((below + smoothstep(0.5 - softness, 0.5 + softness, across)) / (count - 1.0));
}
float bandShadow(float x, float count, float softness, float perPixel) {
float edge = floor(x + 0.5);
float past = x - edge;
float interior = step(0.5, edge) * step(edge, count - 0.5);
float onDarkSheet = smoothstep(-softness, softness, past);
float falloff = 1.0 - smoothstep(0.0, BAND_SHADOW_WIDTH, past);
float fade = 1.0 - smoothstep(BAND_FX_FADE_START, BAND_FX_FADE_END, perPixel);
return interior * onDarkSheet * falloff * fade;
}
vec3 bandShadowColor(vec3 col) {
return col * mix(vec3(1.0), uShadowHue, BAND_SHADOW_TINT) * (1.0 - BAND_SHADOW_DARKEN);
}
float fresnelSchlick(float cosTheta) {
return FRESNEL_F0 + (1.0 - FRESNEL_F0) * pow(1.0 - saturate(cosTheta), 5.0);
}
float softSteps(float value, float steps, float softness) {
float x = value * steps;
float edge = max(softness, fwidth(x));
return (floor(x) + smoothstep(0.5 - edge, 0.5 + edge, fract(x))) / steps;
}
vec3 skyReflection(vec3 N, vec3 V) {
vec3 mirror = reflect(-V, N);
mirror.y = max(mirror.y, REFLECT_MIN_ELEVATION);
float horizontal = max(length(mirror.xz), 1e-4);
float elevation = saturate((mirror.y / horizontal) / uSkyShape.x);
float stepped = softSteps(elevation, REFLECT_SKY_STEPS, REFLECT_STEP_SOFTNESS) * uSkyShape.x;
return skyColor(normalize(vec3(mirror.xz / horizontal, stepped)), 0.0);
}
float reflectionWeight(vec3 N, vec3 V, float strength) {
return saturate(fresnelSchlick(dot(N, V)) * strength);
}
float steppedWeightChange(float change) {
return sign(change) * softSteps(abs(change), REFLECT_WEIGHT_STEPS, REFLECT_STEP_SOFTNESS);
}
float lightnessFromY(float y) {
return y > 216.0 / 24389.0 ? 116.0 * pow(y, 1.0 / 3.0) - 16.0 : y * (24389.0 / 27.0);
}
float yFromLightness(float l) {
return l > 8.0 ? pow((l + 16.0) / 116.0, 3.0) : l * (27.0 / 24389.0);
}
vec3 limitReflection(vec3 col, vec3 change) {
vec3 room = max(mix(col, 1.0 - col, step(0.0, change)), vec3(0.0));
vec3 reach = room / max(abs(change), vec3(1e-6));
float t = min(1.0, min(reach.r, min(reach.g, reach.b)));
float y = luminance(col);
float dy = luminance(change) * t;
float floorY = yFromLightness(max(lightnessFromY(y) - REFLECT_MAX_DARKEN, 0.0));
if (dy < 0.0 && y + dy < floorY) t *= (floorY - y) / dy;
return col + change * t;
}
vec3 relativeReflection(vec3 col, vec3 N, vec3 V, vec3 keyView, float strength) {
vec3 flatNormal = vec3(0.0, 1.0, 0.0);
vec3 sky = skyReflection(N, V);
vec3 sky0 = skyReflection(flatNormal, keyView);
float w0 = reflectionWeight(flatNormal, keyView, strength);
float change = steppedWeightChange(reflectionWeight(N, V, strength) - w0);
return limitReflection(col, change * (sky - col) + w0 * (sky - sky0));
}
float glitterLobe(vec3 mirror, vec3 light, float reach, float spread, float azimuthShift,
float edgeStart) {
float lightFlat = length(light.xz);
if (lightFlat < 1e-3) return 0.0;
vec2 m = mirror.xz / max(length(mirror.xz), 1e-6);
vec2 l = light.xz / lightFlat;
float signedAzimuth = atan(l.x * m.y - l.y * m.x, dot(l, m));
float azimuth = abs(signedAzimuth + azimuthShift);
float mirrorElevation = asin(clamp(mirror.y, -1.0, 1.0));
float lightElevation = asin(clamp(light.y, -1.0, 1.0));
float width = GLINT_CONE_BASE + spread * max(mirrorElevation, 0.0);
float across = 1.0 - smoothstep(edgeStart, 1.0, azimuth / width);
float along = (mirrorElevation - lightElevation) / reach;
return across * exp(-along * along);
}
vec2 dashPlane(vec3 worldPosition) {
vec3 fromCamera = worldPosition - cameraPosition;
float ahead = max(dot(fromCamera.xz, uViewFrame.zw), 1e-3);
float across = dot(fromCamera.xz, uViewFrame.xy) / ahead;
float down = max(cameraPosition.y - worldPosition.y, 1e-3) / ahead;
return vec2(across * pow(down, -GLINT_LENGTH_FALLOFF), pow(down, 1.0 - GLINT_ROW_FALLOFF));
}
float planeDepression(vec2 plane) {
return pow(max(plane.y, 1e-6), 1.0 / (1.0 - GLINT_ROW_FALLOFF));
}
float strokeThickness(float atReference, float down) {
return min(0.9, atReference * pow(down / GLINT_REFERENCE_DEPRESSION,
GLINT_THICKNESS_FALLOFF - GLINT_ROW_FALLOFF));
}
float nearPath(vec3 mirror, vec3 light, float spread, float scale) {
float lightFlat = length(light.xz);
if (lightFlat < 1e-3) return 0.0;
vec2 m = mirror.xz / max(length(mirror.xz), 1e-6);
vec2 l = light.xz / lightFlat;
float azimuth = abs(atan(l.x * m.y - l.y * m.x, dot(l, m)));
float width = (GLINT_CONE_BASE + spread * max(asin(clamp(mirror.y, -1.0, 1.0)), 0.0)) * scale;
return 1.0 - smoothstep(0.6, 1.0, azimuth / width);
}
float planeAzimuthShift(vec2 plane, float shift) {
float scale = pow(planeDepression(plane), GLINT_LENGTH_FALLOFF);
return atan((plane.x + shift) * scale) - atan(plane.x * scale);
}
float strokeLobe(vec3 mirror, vec3 light, float reach, float spread, vec2 plane, vec2 ends) {
float centre = 0.5 * (ends.x + ends.y);
float reachOut = 0.5 * (ends.y - ends.x) * GLINT_STROKE_FIT;
return min(glitterLobe(mirror, light, reach, spread, planeAzimuthShift(plane, centre - reachOut),
GLINT_STROKE_EDGE),
glitterLobe(mirror, light, reach, spread, planeAzimuthShift(plane, centre + reachOut),
GLINT_STROKE_EDGE));
}
const float glintRowStretch[16] = GLINT_ROW_STRETCH;
const float glintRowKeep[16] = GLINT_ROW_KEEP;
uint pcgHash(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
float unitHash(uint h) {
return float(h >> 8u) * (1.0 / 16777216.0);
}
float strokes(vec2 plane, vec2 tiles, vec2 offset, float thickness, float lengthMin, float coverage,
float opacityMin, float opacityMax, uint seed, float vary, out vec2 ends) {
vec2 uv = plane * tiles + offset;
vec2 perPixel = max(fwidth(uv), vec2(1e-5));
int row = int(floor(uv.y));
int slot = row & 15;
float stretch = mix(1.0, glintRowStretch[slot], vary);
float keep = mix(1.0, glintRowKeep[slot], vary);
uv.x /= stretch;
perPixel.x /= stretch;
uint rowKey = pcgHash(uint(row & (GLINT_STROKE_PERIOD - 1)) ^ seed);
float x = uv.x + unitHash(rowKey);
int column = int(floor(x));
uint key = pcgHash(uint(column & (GLINT_STROKE_PERIOD - 1)) * 0x9E3779B9u ^ rowKey);
float presence = unitHash(key);
float lengthShare = mix(lengthMin, 1.0, unitHash(pcgHash(key + 1u)));
float start = unitHash(pcgHash(key + 2u)) * (1.0 - lengthShare);
float centre = 0.5 + (unitHash(pcgHash(key + 3u)) - 0.5) * 0.6 * (1.0 - thickness);
float opacity = mix(opacityMin, opacityMax, unitHash(pcgHash(key + 4u)));
float phase = unitHash(pcgHash(key + 5u));
float threshold = coverage + GLINT_TWINKLE * sin(TAU * (uPhases.y + phase));
float present = smoothstep(presence - 0.02, presence + 0.02, threshold) * keep;
float u = fract(x);
float v = fract(uv.y);
float halfHeightPx = 0.5 * thickness / perPixel.y;
float beyondEnds = max(start - u, u - (start + lengthShare)) / perPixel.x;
float distancePx = length(vec2(max(beyondEnds, 0.0), abs(v - centre) / perPixel.y));
float cover = 1.0 - smoothstep(halfHeightPx - 0.5, halfHeightPx + 0.5, distancePx);
float stroke = cover * present * opacity;
ends = vec2(start - u, start + lengthShare - u) * stretch / tiles.x;
float mean = coverage * thickness * 0.5 * (lengthMin + 1.0) * 0.5 * (opacityMin + opacityMax) *
mix(1.0, GLINT_ROW_KEEP_MEAN, vary);
float resolved = smoothstep(GLINT_RESOLVE_START_PX, GLINT_RESOLVE_END_PX, thickness / perPixel.y);
return mix(mean, stroke, resolved);
}
struct Rings {
float strip;
float shadow;
vec2 slope;
};
void ringSet(inout Rings rings, vec2 fromCenter, vec2 shadowOffset, vec4 radii, vec4 alphas, int count,
float stripPixels, float cut, int seed) {
float dist = length(fromCenter);
vec2 outward = fromCenter / max(dist, 1e-4);
float shadowDist = length(fromCenter - shadowOffset);
float perPixel = max(length(vec2(dFdx(dist), dFdy(dist))), 1e-6);
float halfWidth = 0.5 * max(RING_WIDTH / perPixel, stripPixels);
float angle = atan(fromCenter.y, fromCenter.x) + PI;
for (int i = 0; i < count; i++) {
float alpha = alphas[i];
float cells = 7.0 + float(i);
float turned = fract((angle + 0.37 * float(i + seed)) / TAU) * cells;
float cellIndex = floor(turned);
float key = unitHash(pcgHash(uint(cellIndex) * 0x9E3779B9u ^ uint((i + seed * 4) * 977 + 13)));
float span = mix(0.55, 0.8, key);
float s = fract(turned) / span;
float taper = s < 1.0 ? sin(PI * pow(s, 0.7)) : 0.0;
alpha *= step(0.0, s) * step(s, 1.0);
float past = dist - radii[i] + cut;
rings.strip = max(rings.strip, alpha * strip(past / perPixel, halfWidth * taper, RING_AA_PIXELS));
float shadowPast = shadowDist - radii[i] + cut;
rings.shadow = max(
rings.shadow,
alpha * strip(shadowPast / perPixel, halfWidth * taper, RING_AA_PIXELS + RING_SHADOW_SOFTNESS)
);
float envelope = exp(-(past * past) / (RING_WAVE_REACH * RING_WAVE_REACH));
rings.slope += outward * (alphas[i] * RING_WAVE_SLOPE * envelope * cos(past * TAU / RING_WAVE_LENGTH));
}
}
Rings ripples(vec2 river, float stripPixels, float ragged) {
Rings rings;
rings.strip = 0.0;
rings.shadow = 0.0;
rings.slope = vec2(0.0);
float cut = (ragged - 0.5) * RING_RAGGEDNESS;
ringSet(rings, river - uRingCenter.xy, uRingCenter.zw, uRingRadii, uRingAlpha, 4, stripPixels, cut, 0);
for (int t = 0; t < uTouchCount; t++) {
vec4 ring = uTouchRing[t];
ringSet(rings, river - uTouchCenter[t].xy, uRingCenter.zw, vec4(ring.xy, 0.0, 0.0),
vec4(ring.zw, 0.0, 0.0), 2, stripPixels, cut, t + 1);
}
return rings;
}
float markLens(float along, float across, float halfLength, float halfThick, float aa) {
float s = along / halfLength;
if (abs(s) >= 1.0) return 0.0;
float h = halfThick * pow(1.0 - s * s, 0.75);
return saturate((h - abs(across)) / (2.0 * aa) + 0.5) * min(1.0, h / aa);
}
float markHash(uint key, uint salt) {
return unitHash(pcgHash(key ^ salt));
}
vec3 foldMarks(vec3 col, vec2 p) {
float aa = max(0.5 * length(vec2(dFdx(p.x), dFdy(p.x))), 1e-5);
float crowd = 1.0 - smoothstep(1.0 / 7.0, 1.0 / 3.5, 2.0 * aa / MARK_ROW);
float period = MARK_CELL * float(MARK_PERIOD_CELLS);
float a = p.y + uCaustic.y * period;
float b = p.x;
float laneIndex = floor(b / MARK_LANE);
uint laneKey = pcgHash(uint(int(laneIndex) & 65535) ^ 0x3Bu);
float laneCentre = (laneIndex + 0.25 + 0.5 * markHash(laneKey, 0x01u)) * MARK_LANE
+ 0.02 * sin(TAU * fract(p.y / 2.9 + markHash(laneKey, 0x02u)));
float laneThick = mix(MARK_LANE_THICKNESS.x, MARK_LANE_THICKNESS.y, markHash(laneKey, 0x03u));
float segment = floor(p.y / 4.6);
uint segmentKey = pcgHash(uint(int(segment) & 65535) ^ laneKey);
float segmentLength = 4.6 * mix(0.55, 0.95, markHash(segmentKey, 0x04u));
float segmentCentre = (segment + 0.5) * 4.6;
float lane = markHash(segmentKey, 0x05u) < 0.8
? markLens(p.y - segmentCentre, b - laneCentre, 0.5 * segmentLength, 0.5 * laneThick, aa)
: 0.0;
float dark = 0.0;
float pale = 0.0;
float bright = 0.0;
float row0 = floor(b / MARK_ROW);
for (int k = -1; k <= 1; k++) {
float row = row0 + float(k);
uint rowKey = pcgHash(uint(int(row) & 65535) ^ 0x6Du);
float shifted = a + markHash(rowKey, 0x07u) * MARK_CELL;
float cell = floor(shifted / MARK_CELL);
uint key = pcgHash(uint(int(cell) & (MARK_PERIOD_CELLS - 1)) * 0x9E3779B9u ^ rowKey);
if (markHash(key, 0x10u) > MARK_COVERAGE) continue;
float len = mix(MARK_LENGTH.x, MARK_LENGTH.y, markHash(key, 0x11u));
float thick = mix(MARK_THICKNESS.x, MARK_THICKNESS.y, markHash(key, 0x12u));
float slack = max(MARK_CELL - len, 0.0);
float centreA = cell * MARK_CELL + 0.5 * len + slack * markHash(key, 0x13u);
float centreB = (row + 0.3 + 0.4 * markHash(key, 0x14u)) * MARK_ROW;
float along = shifted - centreA;
float across = b - centreB;
bool inLane = abs(centreB - laneCentre) < laneThick && lane > 0.0;
if (inLane) {
if (markHash(key, 0x15u) > MARK_LANE_SURVIVORS) continue;
pale = max(pale, markLens(along, across, 0.2 * len, 0.3 * thick, aa)
* mix(MARK_CREST_OPACITY.x, MARK_CREST_OPACITY.y, markHash(key, 0x16u)));
continue;
}
float trough = markLens(along, across, 0.5 * len, 0.5 * thick, aa);
dark = max(dark, trough * mix(MARK_TROUGH_OPACITY.x, MARK_TROUGH_OPACITY.y, markHash(key, 0x17u)));
if (markHash(key, 0x18u) < MARK_CREST_SHARE) {
float crestLen = len * mix(MARK_CREST_LENGTH.x, MARK_CREST_LENGTH.y, markHash(key, 0x19u));
float shift = (len - crestLen) * (markHash(key, 0x1Au) - 0.5) * 0.6;
float crest = markLens(along - shift, across - thick * MARK_CREST_LIFT, 0.5 * crestLen,
0.5 * thick * MARK_CREST_THICKNESS, aa)
* mix(MARK_CREST_OPACITY.x, MARK_CREST_OPACITY.y, markHash(key, 0x1Bu));
if (markHash(key, 0x1Cu) < MARK_CREST_BRIGHT) {
bright = max(bright, crest);
} else {
pale = max(pale, crest);
}
}
}
vec3 srgb = linearToSrgb(col);
srgb = mix(srgb, linearToSrgb(uMarkLane), lane * MARK_LANE_OPACITY * uCaustic.x);
srgb = mix(srgb, linearToSrgb(uMarkDark), dark * crowd * uCaustic.x);
srgb = mix(srgb, linearToSrgb(uCausticColor), pale * crowd * uCaustic.x);
srgb = mix(srgb, linearToSrgb(uMarkLight), bright * crowd * uCaustic.x);
return srgbToLinear(srgb);
}
#ifdef WATER_RAPIDS
struct Foam {
float cover;
float shadow;
};
const vec3 WAKE_WIDTHS = ROCK_WAKE_WIDTHS;
const vec3 WAKE_OPACITIES = ROCK_WAKE_OPACITIES;
float rockStrips(vec2 q, float radius, float aa) {
float dist = length(q);
float facing = -q.x / max(dist, 1e-4);
float pillow = strip(dist - radius * (1.0 + ROCK_PILLOW_GAP), ROCK_PILLOW_WIDTH * 0.5, aa);
pillow *= smoothstep(ROCK_PILLOW_ARC, ROCK_PILLOW_ARC + 0.25, facing) * ROCK_PILLOW_OPACITY;
float stretched = length(vec2(q.x / ROCK_WAKE_STRETCH, q.y));
float wakes = 0.0;
for (int k = 0; k < 3; k++) {
float r = radius * (1.0 + ROCK_WAKE_GAP + ROCK_WAKE_SPACING * float(k));
wakes = max(wakes, strip(stretched - r, WAKE_WIDTHS[k] * 0.5, aa) * WAKE_OPACITIES[k]);
}
wakes *= smoothstep(ROCK_WAKE_ARC, ROCK_WAKE_ARC + 0.3, -facing);
return max(pillow, wakes);
}
#ifdef WATER_ITANDA_FOAM
#pragma ensulo_itanda_foam
#endif
Foam rockFoam(vec2 river, float px) {
Foam foam;
foam.cover = 0.0;
foam.shadow = 0.0;
float far = ROCK_RADIUS_MAX * ROCK_FOAM_REACH;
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
float reach = rock.z * ROCK_FOAM_REACH;
if (dot(d, d) > reach * reach) continue;
float c = cos(rock.w);
float s = sin(rock.w);
mat2 toLocal = mat2(c, -s, s, c);
vec2 shadowOffset = d - uFoam.yz;
foam.cover = max(foam.cover, rockStrips(toLocal * d, rock.z, px));
foam.shadow = max(foam.shadow, rockStrips(toLocal * shadowOffset, rock.z, px + FOAM_SHADOW_SOFTNESS));
}
return foam;
}
Foam crestFoam(vec2 river, float channel, float px) {
Foam foam;
float fromCrest = (mod(standingPhase(river) - 0.5 * PI + PI, TAU) - PI) * uWaves.z / TAU;
float arc = crestArcCoordinate(river);
float along = fract(arc);
float row = floor(river.x / uWaves.z + 0.25);
vec2 cell = vec2(floor(arc) * 0.311 + row * 0.173, row * 0.071);
vec4 pick = textureLod(uNoise, cell, 0.0);
vec4 pick2 = textureLod(uNoise, cell + vec2(0.5, 0.25), 0.0);
float keep = step(CREST_ARC_KEEP, pick.r);
float gap = mix(CREST_ARC_GAP_MIN, CREST_ARC_GAP_MAX, pick.a);
float ends = smoothstep(gap, gap + 0.08, along) * smoothstep(1.0 - gap, 1.0 - gap - 0.08, along);
float halfWidth = mix(CREST_HALF_WIDTH_MIN, CREST_HALF_WIDTH_MAX, pick2.a);
float opacity = mix(CREST_OPACITY_MIN, CREST_OPACITY_MAX, pick2.r);
float fast = smoothstep(STANDING_CHANNEL_MIN, 1.0, channel) * standingBreath(river);
float resolved = 1.0 - smoothstep(CREST_FADE_FROM, CREST_FADE_TO, px / max(uWaves.z, 1e-3));
float present = keep * ends * fast * resolved;
foam.cover = strip(fromCrest, halfWidth, px) * present * opacity;
foam.shadow = strip(fromCrest - uFoam.y, halfWidth, px + FOAM_SHADOW_SOFTNESS) * present;
return foam;
}
#endif
#ifdef WATER_LINES
float currentLines(vec2 river, float px, float wander, float dashNoise, float variation) {
float spacing = uLines.z;
float fade = 1.0 - smoothstep(LINE_FADE_START, LINE_FADE_END, px / spacing);
float halfWidth = max(LINE_WIDTH, px * LINE_MIN_PIXELS) * 0.5;
float lateral = river.y + wander * LINE_WANDER * LINE_SLIVER_WANDER;
float body = clamp((dashNoise - LINE_SLIVER_THRESHOLD) / LINE_TAPER_RISE, 0.0, 1.0);
float sliverHalf = halfWidth * pow(body, LINE_TAPER_POWER);
float alongLine = strip((fract(lateral / spacing + 0.5) - 0.5) * spacing, sliverHalf, 0.5 * px) *
min(1.0, 2.0 * sliverHalf / px);
float acrossSpacing = spacing * LINE_ACROSS_SPACING;
float along = river.x + wander * LINE_WANDER;
float acrossLine = strip((fract(along / acrossSpacing + 0.5) - 0.5) * acrossSpacing, halfWidth,
0.5 * px);
acrossLine *= 1.0 - smoothstep(1.0 - LINE_ACROSS_THRESHOLD - LINE_DASH_SOFTNESS,
1.0 - LINE_ACROSS_THRESHOLD + LINE_DASH_SOFTNESS, dashNoise);
acrossLine *= 1.0 - smoothstep(LINE_ACROSS_FADE_START, LINE_ACROSS_FADE_END, px / acrossSpacing);
float opacity = min(1.0, uLines.x * LINE_SLIVER_GAIN) * alongLine + uLines.y * acrossLine;
return opacity * (1.0 - LINE_OPACITY_VARIATION * variation) * fade;
}
float waveHash(vec2 p) {
return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
const float WAVE_ROWS_NONE_M = 4.4;
const float WAVE_ROWS_FULL_M = 5.5;
float waveRowsHigh(float height) {
return smoothstep(WAVE_ROWS_NONE_M, WAVE_ROWS_FULL_M, height);
}
float waveRows(vec2 river, float px) {
float spacing = uWaveRows.y;
float row = floor(river.x / spacing + 0.5);
float cell = uWaveDash.y + uWaveDash.w;
float y = river.y + waveHash(vec2(row, 7.0)) * cell;
float c = floor(y / cell);
float h1 = waveHash(vec2(row, c));
float h2 = waveHash(vec2(c + 13.0, row));
float h3 = waveHash(vec2(row + 5.0, c + 29.0));
float len = mix(uWaveDash.x, uWaveDash.y, h1);
float start = (cell - len - uWaveDash.z) * h2;
float u = (y - c * cell - start) / len;
float inside = smoothstep(0.0, px / len, u) * (1.0 - smoothstep(1.0 - px / len, 1.0, u));
float k = clamp(2.0 * u - 1.0, -1.0, 1.0);
float centre = row * spacing + (h3 - 0.5) * 0.12 * spacing - uWaveRows.w * len * (1.0 - k * k);
float taper = max(0.3, pow(max(0.0, 1.0 - k * k), 0.5));
float halfWidth = max(uWaveRows.z * mix(0.8, 1.2, h3) * taper * 0.5, px * 0.5);
float fade = 1.0 - smoothstep(0.6, 1.4, px / uWaveRows.z);
return strip(river.x - centre, halfWidth, px) * inside * fade;
}
#endif
#ifdef WATER_RELEASE_LINES
#pragma ensulo_release_lines
#endif
float shoreBand(float shoreDistance, float ragged) {
float d = shoreDistance + ragged * SHORE_RAGGEDNESS;
float band = 1.0 - smoothstep(uShore.y * SHORE_SOFT_START, uShore.y, d);
float thread = 1.0 - smoothstep(SHORE_THREAD_WIDTH * 0.5, SHORE_THREAD_WIDTH, d);
return saturate(band * SHORE_BAND_OPACITY + thread * SHORE_THREAD_OPACITY) * uShore.x;
}
#if defined(SHADOW_DROP)
#if defined(SHADOW_DROP)
uniform highp sampler2DShadow uShadowMap;
uniform highp sampler2D uShadowGroups;
uniform vec4 uShadowFade;
uniform vec4 uDropFrame;
uniform vec4 uDropShape;
uniform vec2 uDropKernel[DROP_MAX_TAPS];
uniform int uDropTaps;
float sameKey(float casterKey, float receiverKey) {
return 1.0 - step(0.5, abs(casterKey - receiverKey));
}
float shadowDistanceFade(float distanceToEye) {
return saturate((uShadowFade.x - distanceToEye) / max(uShadowFade.y, 1e-3));
}
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
if (uShadowFade.z < 0.5 || uDropTaps <= 0) return 0.0;
vec2 centre = (gl_FragCoord.xy + uDropShape.xy) * uDropFrame.xy;
vec2 radius = uDropShape.z * uDropFrame.xy;
float reference = gl_FragCoord.z - uDropShape.w;
float shade = 0.0;
for (int i = 0; i < DROP_MAX_TAPS; i++) {
if (i >= uDropTaps) break;
vec2 uv = centre + uDropKernel[i] * radius;
float tap = textureLod(uShadowMap, vec3(uv, reference), 0.0);
highp vec4 caster = textureLod(uShadowGroups, uv, 0.0);
float key = floor(caster.r * 255.0 + 0.5) * 256.0 + floor(caster.g * 255.0 + 0.5);
shade += (1.0 - tap) * (1.0 - sameKey(key, receiverKey));
}
return shade / float(uDropTaps) * shadowDistanceFade(distanceToEye);
}
#elif defined(SHADOW_MAP)
uniform highp sampler2DShadow uShadowMap;
uniform highp sampler2D uShadowGroups;
uniform vec4 uShadowFade;
const vec2 SHADOW_KERNEL[SHADOW_TAPS] = vec2[SHADOW_TAPS](SHADOW_KERNEL_VALUES);
float sameKey(float casterKey, float receiverKey) {
return 1.0 - step(0.5, abs(casterKey - receiverKey));
}
float shadowDistanceFade(float distanceToEye) {
return saturate((uShadowFade.x - distanceToEye) / max(uShadowFade.y, 1e-3)) * uShadowFade.z;
}
#ifdef SHADOW_SCREEN
uniform vec4 uDropFrame;
uniform vec4 uDropShape;
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
vec2 centre = (gl_FragCoord.xy + uDropShape.xy) * uDropFrame.xy;
vec2 radius = uDropShape.z * uDropFrame.xy;
float reference = gl_FragCoord.z - uDropShape.w;
float shade = 0.0;
for (int i = 0; i < SHADOW_TAPS; i++) {
vec2 uv = centre + SHADOW_KERNEL[i] * radius;
float tap = textureLod(uShadowMap, vec3(uv, reference), 0.0);
highp vec4 caster = textureLod(uShadowGroups, uv, 0.0);
float key = floor(caster.r * 255.0 + 0.5) * 256.0 + floor(caster.g * 255.0 + 0.5);
shade += (1.0 - tap) * (1.0 - sameKey(key, receiverKey));
}
return shade / float(SHADOW_TAPS) * shadowDistanceFade(distanceToEye);
}
#else
uniform highp mat4 uShadowMatrix;
uniform vec4 uShadowParams;
uniform vec4 uShadowSoft;
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
vec3 p = worldPos + lightNormal * uShadowParams.z;
vec3 s = (uShadowMatrix * vec4(p, 1.0)).xyz;
float inside = step(0.0, s.x) * step(s.x, 1.0) * step(0.0, s.y) * step(s.y, 1.0) * step(s.z, 1.0);
float reference = s.z - uShadowParams.w;
vec2 radius = max(uShadowSoft.x * distanceToEye, uShadowSoft.y) * uShadowParams.xy;
float shade = 0.0;
for (int i = 0; i < SHADOW_TAPS; i++) {
vec2 uv = s.xy + SHADOW_KERNEL[i] * radius;
float tap = textureLod(uShadowMap, vec3(uv, reference), 0.0);
float casterGroup = floor(textureLod(uShadowGroups, uv, 0.0).r * 255.0 + 0.5);
shade += (1.0 - tap) * (1.0 - sameKey(casterGroup, receiverKey));
}
return shade / float(SHADOW_TAPS) * shadowDistanceFade(distanceToEye) * inside;
}
#endif
#else
float shadowCoverage(vec3 worldPos, vec3 lightNormal, float distanceToEye, float receiverKey) {
return 0.0;
}
#endif
#endif
uniform highp mat4 viewMatrix;
in highp vec3 vWorldPosition;
in highp vec2 vRiver;
layout(location = 0) out vec4 fragColor;
vec2 bandWobbleUv(vec3 toCamera, float bandCoordinate) {
float across;
if (uRampShape.x < 0.5) {
vec2 fromCamera = -toCamera.xz;
across = atan(dot(fromCamera, uViewFrame.xy), dot(fromCamera, uViewFrame.zw)) * BAND_WOBBLE_AZIMUTH_TILES;
} else if (uRampShape.x < 1.5) {
across = vRiver.x * BAND_WOBBLE_ALONG_TILES;
} else {
across = dot(vRiver - uRampExtra.xy, vec2(0.7071)) * BAND_WOBBLE_ALONG_TILES;
}
return vec2(across, bandCoordinate * BAND_WOBBLE_BAND_TILES) + uDrift.xy;
}
void main() {
vec3 toCamera = cameraPosition - vWorldPosition;
float flatDistance = max(length(toCamera.xz), 1e-3);
vec3 V = normalize(toCamera);
vec2 downstream = uRiverFrame.zw;
vec2 rightBank = vec2(-downstream.y, downstream.x);
vec2 riverPerPixel = fwidth(vRiver);
float px = max(max(riverPerPixel.x, riverPerPixel.y), 1e-5);
float keyframePixels = max(max(length(dFdx(V)), length(dFdy(V))), 1e-7) / KEYFRAME_PIXEL_RADIANS;
Field field = sampleField(vRiver);
float low = texture(uNoise, vRiver * WATER_LOW_NOISE_TILES + uDrift2.zw).r;
vec2 slope = waveSlope(vRiver, field.channel, px) + rippleSlope(vRiver, field.flow, low, px);
float ringPixels = uBufferScale.z > 0.0
? max(RING_MIN_PIXELS * uBufferScale.z, 1.0)
: RING_MIN_PIXELS / keyframePixels;
Rings rings = ripples(vRiver, ringPixels, low);
slope += rings.slope;
vec2 gradient = slope.x * downstream + slope.y * rightBank;
vec3 N = normalize(vec3(-gradient.x, 1.0, -gradient.y));
float count = uRampShape.w;
float ramp = rampCoordinate(flatDistance, vRiver, field.lateral);
float wobbleNoise = texture(uNoise, bandWobbleUv(toCamera, bandCoordinate(ramp, count)), BAND_WOBBLE_LOD_BIAS).r;
float flatten = uRampShape.x < 0.5 ? mix(BAND_WOBBLE_FAR, 1.0, ramp) : 1.0;
float paperBands = 1.0 - uCaustic.x;
float wobble = (wobbleNoise - 0.5) * 2.0 * BAND_WOBBLE * flatten * paperBands;
float bend = clamp(dot(gradient, uLightFlat) * BAND_NORMAL_INFLUENCE, -BAND_BEND_MAX, BAND_BEND_MAX)
* paperBands;
float continuous = saturate(ramp + wobble + bend);
float x = bandCoordinate(continuous, count);
float perPixel = fwidth(x);
float softness = 0.5 * max(BAND_EDGE_PIXELS / keyframePixels, BAND_EDGE_AA) * perPixel;
float band = bandValue(x, count, softness);
vec3 rampColor = texture(uRamp, vec2(continuous, 0.5)).rgb;
vec3 terraced = texture(uRamp, vec2(mix(continuous, band, uBandStep), 0.5)).rgb;
vec3 col = rampColor * (luminance(terraced) / max(luminance(rampColor), 1e-5));
col = mix(col, bandShadowColor(col), bandShadow(x, count, softness, perPixel) * uBandStep);
float grain = texture(uNoise, vRiver * WATER_GRAIN_TILES + vec2(0.41, 0.83)).a;
col *= 1.0 + (grain - 0.5) * 2.0 * WATER_GRAIN;
if (uCaustic.x > 0.0) {
col = foldMarks(col, vRiver);
}
col = relativeReflection(col, N, V, normalize(uKeyCamera - vWorldPosition), uSurface.y);
vec3 lightest = texture(uRamp, vec2(0.0, 0.5)).rgb;
col = mix(col, lightest, shoreBand(field.shore, low * 2.0 - 1.0));
#ifdef WATER_LINES
if (uLines.x + uLines.y > 0.0) {
float wander = texture(uNoise, vRiver * LINE_WANDER_TILES + uPhases2.zw).r * 2.0 - 1.0;
float dashNoise = texture(uNoise, vRiver * LINE_DASH_TILES + uPhases2.zw * 1.7).a;
#ifdef WATER_RELEASE_LINES
if (uLines.w > 0.5) {
float release = releaseLines(vRiver, dashNoise) * uLines.x;
col = mix(col, lightest, release * (1.0 - LINE_OPACITY_VARIATION * low));
} else {
col = mix(col, uLineColor, currentLines(vRiver, px, wander, dashNoise, low));
}
#else
col = mix(col, uLineColor, currentLines(vRiver, px, wander, dashNoise, low));
#endif
}
if (uWaveRows.x > 0.0) {
float high = waveRowsHigh(cameraPosition.y - uSurface.w);
col = mix(col, uWaveRowColor, waveRows(vRiver, px) * uWaveRows.x * high);
}
#endif
if (uReflectionMix.x > 0.0) {
vec2 mirroredUv = gl_FragCoord.xy * uReflectionMix.zw;
mirroredUv.x += dot(gradient, uViewFrame.xy) * uReflectionMix.y;
vec4 mirrored = texture(uReflectionMap, mirroredUv);
col = col * (1.0 - mirrored.a * uReflectionMix.x) + mirrored.rgb * uReflectionMix.x;
}
float lanternPool = 0.0;
if (uLanternPool.x > 0.0) {
vec2 away = vWorldPosition.xz - uLanternPosition.xz;
float angle = atan(away.y, away.x);
float lap = 1.0 + 0.08 * sin(angle * 5.0 + uLanternPool.z) + 0.05 * sin(angle * 9.0 - uLanternPool.z * 1.7);
float stepped = saturate(1.0 - length(away) * lap / uLanternPool.y) * 3.0;
float whole = floor(stepped);
float level = (whole + smoothstep(0.0, max(fwidth(stepped), 1e-4), stepped - whole)) / 3.0;
col += uLanternGlitter * level * level * uLanternPool.x * LANTERN_POOL_WASH;
lanternPool = saturate(1.0 - length(away) / uLanternPool.y) * uLanternPool.x;
}
vec3 mirrorFlat = reflect(-V, vec3(0.0, 1.0, 0.0));
vec2 plane = dashPlane(vWorldPosition);
float down = planeDepression(plane);
float sunGlint = 0.0;
float sunPath = 0.0;
float besidePath = 0.0;
float lanternGlint = 0.0;
float lanternPath = 0.0;
vec2 ends;
if (uGlint.x > 0.0 && uSunShape.w > 0.5) {
float stroke = strokes(plane, GLINT_STROKE_TILES, uStrokeDrift.xy,
strokeThickness(GLINT_STROKE_THICKNESS, down), GLINT_STROKE_LENGTH_MIN,
GLINT_STROKE_COVERAGE, GLINT_OPACITY_MIN, GLINT_OPACITY_MAX, 0x51u, 1.0, ends);
float lobe = strokeLobe(mirrorFlat, uSunDirection, GLINT_ELEVATION_WIDTH, uGlint.w, plane, ends);
sunPath = glitterLobe(mirrorFlat, uSunDirection, GLINT_ELEVATION_WIDTH, uGlint.w, 0.0,
GLINT_CONE_SOFTNESS);
besidePath = nearPath(mirrorFlat, uSunDirection, uGlint.w, GLINT_SLIVER_CLEARANCE);
sunGlint = saturate(lobe * stroke * uGlint.x);
col = mix(col, uGlitter, sunGlint);
}
if (uGlint.y > 0.0) {
float sliver = strokes(plane, GLINT_SLIVER_TILES, uStrokeDrift.zw,
strokeThickness(GLINT_SLIVER_THICKNESS, down), GLINT_SLIVER_LENGTH_MIN,
GLINT_SLIVER_COVERAGE, GLINT_SLIVER_OPACITY_FLOOR, 1.0, 0x5Cu, 0.0, ends);
col = mix(col, uSliverColor, sliver * uGlint.y * (1.0 - besidePath));
}
if (uGlint.z > 0.0) {
vec3 toLantern = normalize(uLanternPosition - cameraPosition);
float stroke = strokes(plane, GLINT_LANTERN_TILES, uStrokeDrift.xy,
strokeThickness(GLINT_LANTERN_THICKNESS, down), GLINT_LANTERN_LENGTH_MIN,
GLINT_LANTERN_COVERAGE, GLINT_OPACITY_MIN, GLINT_OPACITY_MAX, 0x1Au, 0.0, ends);
float lobe = strokeLobe(mirrorFlat, toLantern, GLINT_LANTERN_ELEVATION_WIDTH, GLINT_LANTERN_SPREAD,
plane, ends);
lanternPath = glitterLobe(mirrorFlat, toLantern, GLINT_LANTERN_ELEVATION_WIDTH,
GLINT_LANTERN_SPREAD, 0.0, GLINT_CONE_SOFTNESS);
float before = step(0.0, dot(vWorldPosition.xz - uLanternPosition.xz,
cameraPosition.xz - uLanternPosition.xz));
lobe *= before;
lanternPath *= before;
lanternGlint = saturate(max(lobe, lanternPool) * stroke * uGlint.z);
col = mix(col, uLanternGlitter, lanternGlint);
}
if (uHullShape.z > 0.0) {
vec2 fromKeel = vWorldPosition.xz - uHull.xy;
float along = dot(fromKeel, uHull.zw) / uHullShape.x;
float inside = uHullShape.y * (1.0 - along * along) - abs(dot(fromKeel, vec2(-uHull.w, uHull.z)));
float hullShadow = clamp(inside / max(fwidth(inside), 1e-4) + 0.5, 0.0, 1.0);
col = mix(col, bandShadowColor(col) * uHullShape.w, hullShadow * uHullShape.z);
}
col = mix(col, bandShadowColor(col), rings.shadow * RING_SHADOW_OPACITY);
if (rings.strip > 0.0) {
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(uRippleColor), rings.strip * RING_OPACITY));
}
float foamCover = 0.0;
float foamShadow = 0.0;
#ifdef WATER_ITANDA_FOAM
if (uRapids.x > 0.0) {
col = whiteWater(col, vRiver, px, field.lateral);
}
#elif defined(WATER_RAPIDS)
if (uFoam.x > 0.0) {
float tear = smoothstep(FOAM_TEAR_THRESHOLD - FOAM_TEAR_SOFTNESS, FOAM_TEAR_THRESHOLD + FOAM_TEAR_SOFTNESS,
texture(uNoise, vRiver * FOAM_TEAR_TILES + uDrift2.zw).r);
Foam rocks = rockFoam(vRiver, px);
foamCover = rocks.cover;
foamShadow = rocks.shadow;
if (uWaves.y > 0.0) {
Foam crests = crestFoam(vRiver, field.channel, px);
foamCover = max(foamCover, crests.cover);
foamShadow = max(foamShadow, crests.shadow * CREST_OPACITY_MAX);
}
foamCover *= tear * uFoam.x;
foamShadow *= tear * uFoam.x;
col = mix(col, bandShadowColor(col), foamShadow * FOAM_SHADOW_OPACITY);
col = mix(col, uFoamColor, foamCover * FOAM_OPACITY);
}
#endif
#if defined(SHADOW_DROP)
float coverage = shadowCoverage(vWorldPosition, vec3(0.0, 1.0, 0.0), length(toCamera), -1.0);
col *= mix(vec3(1.0), uShadowFilter, saturate(coverage * uWaterShadow.x));
#endif
if (uHeroShape.w > 0.0) {
vec2 heroUv = gl_FragCoord.xy / uBufferScale.xy;
float hero = texture(uHeroMask, heroUv + uHeroShape.xy).r;
col = srgbToLinear(linearToSrgb(col) * mix(vec3(1.0), uHeroMul, saturate(hero)));
if (uHeroWet.x > 0.0) {
float m = texture(uHeroMask, heroUv).r;
vec2 texel = uHeroWet.zw;
vec2 slope = vec2(
texture(uHeroMask, heroUv + vec2(texel.x, 0.0)).r - texture(uHeroMask, heroUv - vec2(texel.x, 0.0)).r,
texture(uHeroMask, heroUv + vec2(0.0, texel.y)).r - texture(uHeroMask, heroUv - vec2(0.0, texel.y)).r);
float perPixel = max(length(slope * 0.5 / (texel * uBufferScale.xy)), 1e-4);
float px = uBufferScale.y / 900.0;
float rim = saturate(0.5 * px + 0.5 - abs(m - 0.4) / perPixel);
float phase = uHeroWet.y;
float lapLevel = mix(0.3, 0.07, phase);
float lap = saturate(0.55 * px + 0.5 - abs(m - lapLevel) / perPixel)
* smoothstep(0.0, 0.25, phase) * (1.0 - smoothstep(0.55, 1.0, phase));
float wetLine = uHeroWet.x * max(rim * 0.34, lap * 0.4) * step(m, 0.47);
col = srgbToLinear(mix(linearToSrgb(col), linearToSrgb(uRippleColor), wetLine));
}
}
col = applyFog(col, flatDistance);
float veilDepth = -(viewMatrix * vec4(vWorldPosition, 1.0)).z;
float veilFrom = 0.7 * uVeil.y;
float veilStep = clamp((veilDepth - veilFrom) / (1.6 * uVeil.z - veilFrom), 0.0, 1.0) * 7.0 - 0.5;
float veilBand = floor(veilStep) + clamp(fract(veilStep) / max(fwidth(veilStep), 1e-5), 0.0, 1.0);
col = mix(col, uHazeColor, uVeil.x * clamp(veilBand, 0.0, 7.0) / 7.0);
if (uHorizonLine.a > 0.0) {
float ahead = max(dot(-toCamera.xz, uViewFrame.zw), 1e-3);
float down = max(cameraPosition.y - vWorldPosition.y, 0.0) / ahead;
float pixelsBelow = down / max(fwidth(down), 1e-7);
float linePixels = HORIZON_LINE_PIXELS / keyframePixels;
float line = 1.0 - smoothstep(linePixels - 0.5, linePixels + 0.5, pixelsBelow);
vec2 fromCam = -toCamera.xz;
float along = atan(fromCam.x, -fromCam.y) / KEYFRAME_PIXEL_RADIANS / 10.0;
float dashCell = floor(along);
uint dashKey = pcgHash(uint(int(dashCell) & 65535) ^ 0x77u);
float dashLength = mix(0.3, 0.9, unitHash(dashKey));
float dashStart = unitHash(pcgHash(dashKey)) * (1.0 - dashLength);
float inCell = fract(along) - dashStart;
float dashAa = 0.5 * fwidth(along);
float dash = smoothstep(-dashAa, dashAa, inCell) * (1.0 - smoothstep(dashLength - dashAa, dashLength + dashAa, inCell));
float dashAlpha = mix(0.5, 0.92, unitHash(pcgHash(dashKey ^ 0x5Au)));
col = mix(col, uHorizonLine.rgb, line * dash * dashAlpha * uHorizonLine.a);
}
if (uDebugView == 1) {
col = N * 0.5 + 0.5;
} else if (uDebugView == 2) {
col = vec3(band);
} else if (uDebugView == 3) {
col = vec3(foamCover, foamShadow, rings.strip);
} else if (uDebugView == 4) {
col = vec3(field.flow / max(uFieldScale.x, 1e-3) * 0.5 + 0.5, field.channel);
} else if (uDebugView == 5) {
col = vec3(saturate(field.shore / max(uFieldScale.y, 1e-3)));
} else if (uDebugView == 6) {
col = vec3(sunGlint, lanternGlint, max(sunPath, lanternPath) * 0.25);
}
fragColor = sceneOutputBloom(col, saturate(sunGlint + lanternGlint) * uBloom.y);
}
`,Iv=`precision highp float;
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
out highp vec3 vWorldPosition;
out highp vec2 vRiver;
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
vWorldPosition = world.xyz;
vRiver = river;
gl_Position = projectionMatrix * viewMatrix * world;
}
`,Lv=[`final`,`normals`,`bands`,`foam`,`flow`,`shore`,`glints`],Rv=`#pragma ensulo_release_lines`,zv=8;function Bv(e){if(e.length<3)return[e[0]?.[1]??0,0,0];let t=e.reduce((e,t)=>e+t[0],0)/e.length,n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let[l,u]of e){let e=l-t;n+=e,r+=e*e,i+=e*e*e,a+=e*e*e*e,o+=u,s+=e*u,c+=e*e*u}let l=e.length,u=l*(r*a-i*i)-n*(n*a-i*r)+r*(n*i-r*r);if(Math.abs(u)<1e-9)return[o/l,0,0];let d=(o*(r*a-i*i)-n*(s*a-i*c)+r*(s*i-r*c))/u,f=(l*(s*a-c*i)-o*(n*a-i*r)+r*(n*c-r*s))/u,p=(l*(r*c-i*s)-n*(n*c-r*s)+o*(n*i-r*r))/u;return[d-f*t+p*t*t,f-2*p*t,p]}var Vv=`#pragma ensulo_itanda_foam`;function Hv(e,t){let n=e;for(let[e,r]of t)r!==void 0&&(n=n.replace(e,r));return n}function Uv(){let e=new ia(new Uint8Array(4),1,1,st);return e.name=`ensulo-no-reflection`,e.needsUpdate=!0,e}var Wv={distance:0,lateral:1,radial:2,depth:0},Gv=6;function Kv(e){return Pp(e,$.period)}function qv(e,t=0){let n=new G(0,-1,.5).unproject(e).sub(e.position).normalize();if(n.y>-1e-4||e.position.y<=t)return Gv;let r=(t-e.position.y)/n.y;return Math.max(.1,Math.hypot(n.x*r,n.z*r))}function Jv(e,t,n){return e+(t-e)*n}function Yv(e,t,n,r){e.set(Jv(t[0],n[0],r),Jv(t[1],n[1],r),Jv(t[2],n[2],r))}var Xv={halfLength:1.05,halfBeam:.6,strength:.9,tone:.78},Zv=class{constructor(e){F(this,`material`,void 0),F(this,`uniforms`,void 0),F(this,`lookCache`,new Map),F(this,`caustics`,_v()),F(this,`looks`,null),F(this,`legacy`,null),F(this,`linesOpacity`,1),F(this,`section`,null),F(this,`rampNear`,null),F(this,`keyCamera`,null),F(this,`glints`,{sun:0,slivers:0,held:!1}),F(this,`light`,new G(0,1,0)),F(this,`forward`,new G);let t=e.features??{rapids:!0,lines:!0},n={...e.sky,uNoise:{value:e.noise},uGridTable:{value:e.gridTable??null},uRamp:{value:Mm(e.look.water.stops,`ensulo-water-ramp`)},uField:{value:null},uFieldRect:{value:new J(0,0,1,1)},uFieldScale:{value:new J(1,1,0,0)},uRampShape:{value:new J(0,1,Gv,ev.count)},uRampBlend:{value:new J(0,0,1,0)},uRampExtra:{value:new J},uBandStep:{value:1},uKeyCamera:{value:new G},uLightFlat:{value:new W(0,-1)},uShadowHue:{value:new G(1,1,1)},uSurface:{value:new J(1,1,2,0)},uBreeze:{value:new J},uPhases:{value:new J},uPhases2:{value:new J},uDrift:{value:new J},uDrift2:{value:new J},uStrokeDrift:{value:new J},uViewFrame:{value:new J(1,0,0,-1)},uWaves:{value:new J(0,0,1,10)},uGlitter:{value:new G},uGlint:{value:new J},uSliverColor:{value:new G},uHorizonLine:{value:new J},uLanternPosition:{value:new G},uLanternGlitter:{value:new G},uLanternPool:{value:new J},uRingCenter:{value:new J},uRingRadii:{value:new J},uRingAlpha:{value:new J},uTouchCenter:{value:Array.from({length:8},()=>new J)},uTouchRing:{value:Array.from({length:8},()=>new J)},uTouchCount:{value:0},uBufferScale:{value:new J},uRippleColor:{value:new G},uRocks:{value:new Float32Array(256)},uRockCount:{value:0},uFoam:{value:new J},uFoamColor:{value:new G},uLedges:{value:new Float32Array(32)},uLedgeShape:{value:new Float32Array(32)},uLedgeCount:{value:0},uRapids:{value:new J},uHull:{value:new J(0,0,1,0)},uHullShape:{value:new J(1,1,0,0)},uRapidsLine:{value:new J},uRapidsShade:{value:new G(1,1,1)},uRapidsDeep:{value:new G},uRapidsLit:{value:new G},uLines:{value:new J(0,0,1,0)},uLineColor:{value:new G},uWaveRows:{value:new J},uWaveDash:{value:new J(1,1,1,1)},uWaveRowColor:{value:new G},uCaustic:{value:new J},uCausticColor:{value:new G},uMarkDark:{value:new G},uMarkLight:{value:new G},uMarkLane:{value:new G},uShore:{value:new J(0,1,0,0)},uDebugView:{value:0},uRiverFrame:{value:new J(0,0,0,-1)},uLayerWeights:{value:new J(1,1,0,0)},uBloom:e.bloom??{value:new J},uWaterShadow:{value:new J(1,0,0,0)},uReflectionMap:{value:Uv()},uReflectionMix:{value:new J(0,0,1,1)},uHeroMask:e.heroDrop?.uHeroMask??{value:Uv()},uHeroShape:e.heroDrop?.uHeroShape??{value:new J},uHeroMul:e.heroDrop?.uHeroMul??{value:new G(1,1,1)},uHeroWet:e.heroDrop?.uHeroWet??{value:new J}},r=e.shadow===null||e.shadow===void 0?{}:{...e.shadow.uniforms,uShadowFilter:e.shadowFilter??{value:new G(1,1,1)}};this.uniforms=n,this.material=new lo({name:`ensulo-water`,glslVersion:pn,vertexShader:Iv,fragmentShader:Hv(Fv,[[Rv,e.releaseLines],[Vv,e.itandaFoam]]),defines:{...wv(e.normalLayers),...Md(),...e.gridTable===void 0||e.gridTable===null?{}:{WATER_GRID_TABLE:``},...t.rapids?{WATER_RAPIDS:``}:{},...t.lines?{WATER_LINES:``}:{},...t.lines&&e.releaseLines!==void 0?{WATER_RELEASE_LINES:``}:{},...t.rapids&&e.itandaFoam!==void 0?{WATER_ITANDA_FOAM:``}:{},...e.shadow?.defines??{},...e.sceneDefines},uniforms:{...n,...r}}),this.setLooks(e.look,e.look,1)}setLooks(e,t,n){let r=Math.min(1,Math.max(0,n)),i=this.lookWater(e),a=this.lookWater(t),o=this.looks;(o?.from!==i||o.to!==a||o.weight!==r)&&(this.looks={from:i,to:a,weight:r},this.applyLooks())}prepareLook(e){return this.lookCache.get(e.id)?.look!==e&&(this.lookWater(e),!0)}setLook(e,t=!0){this.setLooks(e,e,1)}setSection(e){this.section=e;let t=this.uniforms,n=e.behaviour;t.uRiverFrame.value.set(e.origin[0],e.origin[1],e.downstream[0],e.downstream[1]),t.uField.value=e.field.texture,t.uFieldRect.value.set(...e.field.rect),t.uFieldScale.value.set(e.field.maxSpeed,e.field.shoreRange,0,0),t.uWaves.value.set(n.swell,n.standingWaves,Math.max(n.standingLength,.01),Math.max(n.swellLength,.01)),t.uFoam.value.x=n.foam;let r=e.rocks.filter(e=>e.ledge===void 0).sort((e,t)=>e.along-t.along).slice(0,64),i=e.rocks.filter(e=>e.ledge!==void 0).slice(0,zv);t.uLedges.value.fill(0),t.uLedgeShape.value.fill(0),i.forEach((e,n)=>{let r=e.ledge;r!==void 0&&(t.uLedges.value.set([e.along,e.lateral,r.halfWidth,e.turn??0],n*4),t.uLedgeShape.value.set([r.pile,r.crests,r.spacing,r.bow],n*4))}),t.uLedgeCount.value=i.length,t.uRapids.value.x=+(i.length>0);let a=Bv(i.map(e=>[e.along,e.centre??0]));t.uRapidsLine.value.set(a[0],a[1],a[2],0),t.uRocks.value.fill(0),r.forEach((e,n)=>{t.uRocks.value.set([e.along,e.lateral,Math.min(e.radius,lv.radiusMax),e.turn??0],n*4)}),t.uRockCount.value=r.length,t.uSurface.value.x=n.ripples,t.uSurface.value.z=Math.max(.05,n.flowCycle),t.uSurface.value.w=n.level,t.uBreeze.value.set(...n.breeze),t.uShore.value.y=Math.max(.01,n.shore.width),t.uLines.value.z=Math.max(.1,n.lines?.spacing??1),this.linesOpacity=Math.max(0,n.lines?.opacity??1);let o=n.waveRows;if(o===void 0?t.uWaveRows.value.set(0,1,0,0):(t.uWaveRows.value.set(o.opacity,Math.max(.5,o.spacing),o.thickness,o.bow),t.uWaveDash.value.set(o.dash[0],o.dash[1],o.gap[0],o.gap[1]),t.uWaveRowColor.value.set(...M(o.color))),t.uRampExtra.value.z=e.farShore===null?0:1/Math.max(e.farShore,1),e.lantern===null)t.uGlint.value.z=0;else{let[n,r,i]=e.lantern.position;t.uLanternPosition.value.set(n,r,i),t.uGlint.value.z=Math.max(0,e.lantern.strength)}e.rings===null&&t.uRingAlpha.value.set(0,0,0,0),this.applyLooks()}setWater(e){let t=e.behaviour;this.legacy={reflection:t.reflection,glints:{sun:t.glints.sun,slivers:t.glints.slivers,spread:t.glints.spread??.25},shoreStrength:t.shore.strength,rampGamma:t.rampGamma,bands:t.bands??ev.count,bandStrength:t.bandStrength??1,lines:{along:t.lines?.along??0,across:t.lines?.across??0}};let n=this.section?.lantern??null;this.setSection({behaviour:{swell:e.spec.swell,standingWaves:e.spec.standingWaves,foam:e.spec.foam,rocks:[],level:0,speed:t.speed,flowCycle:t.flowCycle,ripples:t.ripples,breeze:t.breeze,swellLength:t.swellLength,standingLength:t.standingLength,lines:t.lines===void 0?null:{spacing:t.lines.spacing},shore:{width:t.shore.width},channel:null,shorelines:[]},field:e.field,origin:e.origin??[0,0],downstream:e.downstream,rocks:e.rocks,rings:t.rings===void 0?null:{center:t.rings.center,spec:{center:[0,0,0],maxRadius:t.rings.maxRadius,count:Qp.count,stagger:Qp.stagger,life:Qp.life,from:Qp.from,to:Qp.to}},lantern:n,farShore:this.uniforms.uRampExtra.value.z>0?1/this.uniforms.uRampExtra.value.z:null})}setLanternPool(e,t,n){this.uniforms.uLanternPool.value.set(Math.max(0,e),Math.max(t,.001),n,0)}setLantern(e,t){e===null?this.uniforms.uGlint.value.z=0:(this.uniforms.uLanternPosition.value.set(e[0],e[1],e[2]),this.uniforms.uGlint.value.z=Math.max(0,t))}setRampDistances(e,t){this.rampNear=e===null?null:Math.max(.1,e),this.uniforms.uRampExtra.value.z=t===null?0:1/Math.max(t,1)}setKeyframeCamera(e){this.keyCamera=e,e!==null&&this.uniforms.uKeyCamera.value.set(...e),this.glints.held=e===null,this.applyGlints()}applyGlints(){let e=this.uniforms.uGlint.value;e.x=this.glints.held?0:this.glints.sun,e.y=this.glints.held?0:this.glints.slivers}setNormalLayers(e){this.uniforms.uLayerWeights.value.set(+(e>=2),+(e>=3),0,0)}setReleaseLines(e){this.uniforms.uLines.value.w=+!!e}setLateralScale(e){this.uniforms.uRampExtra.value.w=e===1?0:e}setShadowStrength(e){this.uniforms.uWaterShadow.value.x=Math.max(0,e)}setReflection(e,t,n,r,i){let a=this.uniforms;e!==null&&(a.uReflectionMap.value=e),a.uReflectionMix.value.set(e===null?0:Math.max(0,t),n,1/Math.max(1,r),1/Math.max(1,i));let o=Math.max(1,r);a.uBufferScale.value.set(o,Math.max(1,i),o/$_,0)}get bandStep(){return this.uniforms.uBandStep.value}setDebugView(e){this.uniforms.uDebugView.value=Math.max(0,Lv.indexOf(e))}update(e,t){this.updateFrame({water:e,ripples:e},t)}updateFrame(e,t){let n=this.uniforms,r=this.section;if(r===null)return;let i=r.behaviour,a=e.water,o=Cv();t.getWorldDirection(this.forward);let s=this.forward.x,c=this.forward.z;if(Math.hypot(s,c)<.001){let e=new G(0,1,0).applyQuaternion(t.quaternion);s=e.x,c=e.z}let l=Math.hypot(s,c)||1;s/=l,c/=l;let u=-c,d=s;n.uViewFrame.value.set(u,d,s,c);let f=Math.hypot(this.light.x,this.light.z),p=f>.05?this.light.x/f:s,m=f>.05?this.light.z/f:c;n.uLightFlat.value.set(p,m);let[h,g]=r.downstream,_=(e,t)=>[e*h+t*g,e*-g+t*h],v=_(-p*cv.shadowOffsetMetres,-m*cv.shadowOffsetMetres),y=_(-p*uv.shadowOffsetMetres,-m*uv.shadowOffsetMetres);n.uFoam.value.y=y[0],n.uFoam.value.z=y[1],(n.uRampBlend.value.x<.5||n.uRampBlend.value.y<.5)&&(n.uRampShape.value.z=this.rampNear??qv(t,i.level)),this.keyCamera===null&&n.uKeyCamera.value.copy(t.position),n.uRapids.value.y=a%3600,n.uPhases.value.set(Fp(a,i.flowCycle),Fp(a,$.twinklePeriod),Fp(a,iv.breathPeriod),Fp(a,rv.periodA));let b=i.speed,[x,S]=i.breeze;n.uPhases2.value.set(Fp(a,rv.periodB),0,Ip(a,b,o.lineWander[0]),0);let C=this.caustics,[,w]=C.driftMetresPerSecond,[,T]=C.spacingMetres,E=gv.cellMetres*gv.periodCells;n.uCaustic.value.y=Np(a*gv.driftMetresPerSecond/E),n.uCaustic.value.z=Np(a*w/T),n.uCaustic.value.w=Fp(a,C.warpPeriodSeconds);let D=n.uRampShape.value.x>.5&&n.uRampShape.value.x<1.5;n.uDrift.value.x=D?Ip(a,b,o.bandAlong):Np(a*vv.wobbleDriftRadiansPerSecond*o.bandAzimuth),n.uDrift.value.y=Np(a*vv.wobbleDriftBandsPerSecond*o.bandBand);let O=(b+x)*h+S*-g,k=(b+x)*g+S*h,A=-a*(O*u+k*d)*$.driftPerSpeed,j=a*(O*s+k*c)*$.driftPerSpeed,ee=$.sliver.drift;if(n.uDrift.value.z=0,n.uDrift.value.w=0,n.uStrokeDrift.value.set(Kv(A),Kv(j),Kv(A*ee),Kv(j*ee)),n.uDrift2.value.set(Ip(a,b+x,o.detail),Ip(a,S,o.detail),Ip(a,b,o.foamTear),0),r.rings!==null&&e.ripples!==null){let t=em(r.rings.spec,e.ripples);n.uRingRadii.value.set(t[0]?.radius??0,t[1]?.radius??0,t[2]?.radius??0,t[3]?.radius??0),n.uRingAlpha.value.set(t[0]?.alpha??0,t[1]?.alpha??0,t[2]?.alpha??0,t[3]?.alpha??0),n.uRingCenter.value.x=r.rings.center[0],n.uRingCenter.value.y=r.rings.center[1]}else n.uRingAlpha.value.set(0,0,0,0);n.uRingCenter.value.z=v[0],n.uRingCenter.value.w=v[1]}setHull(e){let t=this.uniforms;if(e===null||e.strength<=0){t.uHullShape.value.z=0;return}let n=e.headingDeg*Math.PI/180;t.uHull.value.set(e.x,e.z,Math.sin(n),-Math.cos(n)),t.uHullShape.value.set(e.halfLength,e.halfBeam,e.strength,Xv.tone)}setTouches(e){let t=this.uniforms,n=t.uRiverFrame.value,r=Math.min(8,e.length);for(let i=0;i<r;i++){let r=e[i],a=r.x-n.x,o=r.z-n.y;t.uTouchCenter.value[i].set(a*n.z+o*n.w,a*-n.w+o*n.z,0,0);let[s,c,l,u]=I_(r);t.uTouchRing.value[i].set(s,c,l,u)}t.uTouchCount.value=r}get bytes(){return 1024}dispose(){this.uniforms.uRamp.value.dispose(),this.material.dispose()}lookWater(e){let t=this.lookCache.get(e.id);if(t?.look===e)return t;let n=om(e),r=e=>M(e),[i,a,o]=M(e.shadowTint),s=Math.max(i,a,o,1e-6),c=[i/s,a/s,o/s],l=e.water.colors?.sunGlitter??e.tints.sunGlitter??e.sun?.disc,u=e.water.colors?.lanternGlitter??e.tints.lanternGlitter,d=Pv(e.water.stops,n.bands,c),f=Im(e),p=e.tints.caustic,m=p===void 0?0:1,h={look:e,resolved:n,texels:jm(e.water.stops,256),mapping:Wv[e.water.mapping],bandStep:Math.min(d,Math.max(0,n.bandStrength))*(1-m),shadowHue:c,glitter:r(l??n.colors.sunGlitter),lanternGlitter:r(u??e.tints.lanternCore??n.colors.lanternGlitter),ripple:r(n.colors.ripple),foam:r(n.colors.foam),line:r(e.water.colors?.currentLine??e.tints.currentLine??e.haze.color),streak:r(n.colors.streak),horizon:r(n.colors.horizonLine),hasHorizonLine:(e.water.colors?.horizonLine??e.tints.horizonLine)!==void 0,light:f,caustic:m,causticColor:p===void 0?null:r(p),marks:p===void 0?null:{dark:r(e.tints.markDark??p),light:r(e.tints.markLight??p),lane:r(e.tints.markLane??p)}};return this.lookCache.set(e.id,h),h}applyLooks(){let e=this.looks;if(e===null)return;let{from:t,to:n,weight:r}=e,i=this.uniforms,a=this.legacy,o=i.uRamp.value.image.data;if(o instanceof Uint8Array){for(let e=0;e<o.length;e++)o[e]=Math.round(Jv(t.texels[e],n.texels[e],r));i.uRamp.value.needsUpdate=!0}let s=r<.5?t:n;i.uRampShape.value.x=s.mapping,i.uRampBlend.value.set(t.mapping,n.mapping,r,0),i.uRampShape.value.y=a?.rampGamma??Jv(t.resolved.rampGamma,n.resolved.rampGamma,r),i.uRampShape.value.w=a?.bands??s.resolved.bands;let c=Jv(t.bandStep,n.bandStep,r);i.uBandStep.value=a===null?c:Math.min(Pv(n.look.water.stops,a.bands,n.shadowHue),Math.max(0,a.bandStrength)),Yv(i.uShadowHue.value,t.shadowHue,n.shadowHue,r),Yv(i.uGlitter.value,t.glitter,n.glitter,r),Yv(i.uLanternGlitter.value,t.lanternGlitter,n.lanternGlitter,r),Yv(i.uRippleColor.value,t.ripple,n.ripple,r),Yv(i.uFoamColor.value,t.foam,n.foam,r);let l=[t,n].find(e=>e.look.tints.foamShade!==void 0)?.look.tints;l?.foamShade!==void 0&&i.uRapidsShade.value.set(...M(l.foamShade)),l?.rapidsDeep!==void 0&&i.uRapidsDeep.value.set(...M(l.rapidsDeep)),l?.rapidsLit!==void 0&&i.uRapidsLit.value.set(...M(l.rapidsLit)),Yv(i.uLineColor.value,t.line,n.line,r),Yv(i.uSliverColor.value,t.streak,n.streak,r);let u=t.hasHorizonLine?sv.opacity:0,d=n.hasHorizonLine?sv.opacity:0;i.uHorizonLine.value.set(Jv(t.horizon[0],n.horizon[0],r),Jv(t.horizon[1],n.horizon[1],r),Jv(t.horizon[2],n.horizon[2],r),Jv(u,d,r)),this.light.copy(t.light).lerp(n.light,r).normalize(),i.uCaustic.value.x=Jv(t.caustic,n.caustic,r);let f=t.causticColor??n.causticColor,p=n.causticColor??t.causticColor;f!==null&&p!==null&&Yv(i.uCausticColor.value,f,p,r);let m=t.marks??n.marks,h=n.marks??t.marks;m!==null&&h!==null&&(Yv(i.uMarkDark.value,m.dark,h.dark,r),Yv(i.uMarkLight.value,m.light,h.light,r),Yv(i.uMarkLane.value,m.lane,h.lane,r));let g=1-t.caustic,_=1-n.caustic,v=a?.reflection??Jv(t.resolved.reflection*g,n.resolved.reflection*_,r);i.uSurface.value.y=v;let y=t.look.sun===null?0:t.resolved.glints.sun,b=n.look.sun===null?0:n.resolved.glints.sun;this.glints.sun=a===null?Jv(y,b,r):n.look.sun===null?0:a.glints.sun,this.glints.slivers=a?.glints.slivers??Jv(t.resolved.glints.slivers*g,n.resolved.glints.slivers*_,r),this.applyGlints(),i.uGlint.value.w=a?.glints.spread??Jv(t.resolved.glints.spread,n.resolved.glints.spread,r),i.uShore.value.x=a?.shoreStrength??Jv(t.resolved.shoreStrength,n.resolved.shoreStrength,r),i.uLines.value.x=(a?.lines.along??Jv(t.resolved.lines.along,n.resolved.lines.along,r))*this.linesOpacity,i.uLines.value.y=(a?.lines.across??Jv(t.resolved.lines.across,n.resolved.lines.across,r))*this.linesOpacity}};function Qv(e,t,n,r,i,a){let o=Math.min(t,Math.max(e,n)),s=[],c=r,l=o;for(;l<t;)s.push(l),l+=c,c=Math.min(a,c*i);s.push(t);let u=[];for(c=r,l=o-c;l>e;)u.push(l),c=Math.min(a,c*i),l-=c;u.push(e);let d=[...u.reverse(),...s];return d.filter((e,t)=>t===0||e-d[t-1]>r*.01)}function $v(e,t){let{s:n}=e.project(t),r=e.sample(n),i=Math.hypot(r.tangent[0],r.tangent[2])||1;return{origin:[r.position[0],r.position[2]],downstream:[r.tangent[0]/i,r.tangent[2]/i],s:n}}function ey(e,t,n){let r=t-e.origin[0],i=n-e.origin[1],[a,o]=e.downstream;return[r*a+i*o,r*-o+i*a]}function ty(e,t,n){let r=[];for(let i of e)r.push(...Qv(t,n,i,Q_.step,Q_.growth,Q_.maxStep));r.sort((e,t)=>e-t);let i=[];for(let e of r){let t=i[i.length-1];(t===void 0||e-t>Q_.step*.75)&&i.push(e)}return i[i.length-1]!==n&&i.push(n),i}function ny(e){let t=Q_.reach,n=e.map(e=>e[0]),r=e.map(e=>e[1]),i=Float32Array.from(ty(n,Math.min(...n)-t,Math.max(...n)+t)),a=Float32Array.from(ty(r,Math.min(...r)-t,Math.max(...r)+t));if(i.length*2>65536)throw Error(`The water grid has too many columns for a strip.`);let o=Math.max(i.length,a.length),s=new Float32Array(o*2);s.set(i,0),s.set(a,o);let c=new ia(s,o,2,ut,Qe);c.minFilter=Ve,c.magFilter=Ve,c.generateMipmaps=!1,c.name=`ensulo-water-grid`,c.needsUpdate=!0;let l=new Float32Array(i.length*4);for(let e=0;e<i.length;e++)l[e*4]=e,l[e*4+1]=0,l[e*4+2]=e,l[e*4+3]=1;let u=new Uint16Array((i.length-1)*6),d=0;for(let e=0;e<i.length-1;e++){let t=2*e,n=t+2,r=t+1,i=t+3;u[d++]=t,u[d++]=r,u[d++]=n,u[d++]=n,u[d++]=r,u[d++]=i}let f=new Float32Array(a.length-1);for(let e=0;e<f.length;e++)f[e]=e;let p=new Vo;return p.setAttribute(`aGrid`,new Y(l,2)),p.setAttribute(`aRow`,new aa(f,1)),p.setIndex(new Y(u,1)),p.instanceCount=f.length,{geometry:p,table:c,columns:i,rows:a,bytes:l.byteLength+u.byteLength+f.byteLength+s.byteLength}}function ry(e,t,n){let[r,i]=n.downstream;return e.map(e=>{let a=t.sample(e.s),o=Math.hypot(a.tangent[0],a.tangent[2])||1,s=a.tangent[0]/o,c=a.tangent[2]/o,[l,u]=ey(n,a.position[0]-c*e.lateral,a.position[2]+s*e.lateral),d=Math.atan2(s*-i+c*r,s*r+c*i);return{along:l,lateral:u,radius:e.radius,turn:d,...e.ledge===void 0?{}:{ledge:e.ledge,centre:ey(n,a.position[0],a.position[2])[1]}}}).sort((e,t)=>e.along-t.along)}function iy(e,t,n){let r=e.water.frame===void 0?$v(t,n):{...e.water.frame,s:t.project([e.water.frame.origin[0],0,e.water.frame.origin[1]]).s},i=nm(e.water,t.sample(r.s).speed),a=(e,t)=>ey(r,e,t),o=i.shorelines.map(e=>e.map(([e,t])=>a(e,t))),s=ry(i.rocks,t,r),c=e.effects?.rings,l=c===void 0?null:a(c.center[0],c.center[2]),u=[a(n[0],n[2]),...o.flat()];l!==null&&u.push(l);let d=Q_.fieldMargin,f=u.map(e=>e[0]),p=u.map(e=>e[1]),m=(e,t)=>{let n=(e+t)/2,r=Math.min((t-e)/2+d,Q_.fieldMaxSpan/2);return[n-r,n+r]},h=m(Math.min(...f),Math.max(...f)),g=m(Math.min(...p),Math.max(...p)),_=e=>Math.max(16,Math.min(Q_.fieldMaxTexels,Math.round(e/Q_.fieldTexelMetres))),v=e.effects?.lights?.find(e=>e.glitter!==void 0),y=v===void 0?void 0:e.anchors.find(e=>e.id===v.anchor);return{frame:r,field:{along:h,lateral:g,texels:[_(h[1]-h[0]),_(g[1]-g[0])],speed:i.speed,shorelines:o,rocks:s,...i.channel===null?{}:{channel:{path:i.channel.path.map(([e,t])=>a(e,t)),halfWidth:i.channel.halfWidth}}},section:{behaviour:i,origin:r.origin,downstream:r.downstream,rocks:s,rings:c===void 0||l===null?null:{center:l,spec:c},lantern:y===void 0?null:{position:y.position,strength:Q_.lanternGlitter},farShore:Q_.farShore[e.id]??null}}}var ay=[`bridge`,`itanda`,`deep`,`banks`];[...ay];function oy(e){return ay.includes(e)}function sy(e){if(e===`page`)return[`page`];let t=_[e];return oy(t)?[t]:[]}function cy(e){return sy(e).length>0}function ly(e,t){let n=t?.next[0];return t===null||n===void 0?[]:[...s.slice(s.indexOf(e)+1,s.indexOf(n)),...t.next]}function uy(e,t){if(t===null)return null;let n=ly(e,t)[0];if(n!==void 0)return n;let r=s[s.indexOf(e)+1];return r!==void 0&&t.keep.includes(r)?r:null}function dy(e,t,n){let r=[e];t!==null&&t.kind!==`rush`&&(t.from!==null&&r.push(t.from),r.push(t.to)),n!==null&&r.push(...ly(e,n),...n.keep);let i=new Set;for(let e of r)for(let t of sy(e))i.add(t);return i}function fy(e,t,n){if(e!==`advance`||n===null)return null;let r=s.indexOf(t);return{next:n.next.filter(e=>s.indexOf(e)>=r),keep:[]}}function py(e,t){let n=new Set;for(let r of Kp(e,t))oy(r)&&n.add(r);return(t===null||t.kind===`rush`?[e]:[e,t.from]).includes(`page`)&&n.add(`page`),n}function my(e,t){return new Set(Kp(e,t).filter(e=>!oy(e)))}function hy(e,t){return[...e].filter(e=>!t.has(e))}function gy(e,t,n,r){let i=[e];t!==null&&t.kind!==`rush`&&(i.push(t.to),t.from!==null&&i.push(t.from)),i.push(...ly(e,n));let a=[];for(let e of i)for(let t of sy(e))!r(t)&&!a.includes(t)&&a.push(t);return a}var _y={climbSpan:1.6,frameDepth:.9,windowDeg:22,windowStrength:.55,warmth:.3,windowBloom:.6,swellBloom:.5,bandHalfPx:13,bandWobblePx:9,bandOpacity:.85,bandSpeed:2.4,surfaceSwitchS:4,mist:{lift:[.06,.12],fall:.12,rise:.35,inShare:.3},particleDepth:[3.5,14]},vy=class{constructor(e,t=()=>n(()=>import(`./world-YVVKjcJm.js`),[],import.meta.url)){F(this,`module`,null),F(this,`pending`,null),F(this,`failure`,null),F(this,`importer`,void 0),F(this,`onError`,void 0),this.onError=e,this.importer=t}get state(){return this.module===null?this.failure===null?this.pending===null?`idle`:`loading`:`failed`:`ready`}get world(){return this.module}load(){return this.module===null?this.failure===null?(this.pending??=this.importer().then(e=>(this.module=e,e),e=>(this.failure=e??Error(`The world of the river failed to load.`),this.onError(e),null)),this.pending):Promise.resolve(null):Promise.resolve(this.module)}},yy=1e3,by=e=>new Promise(t=>{setTimeout(t,e)}),xy=class{constructor(e){F(this,`module`,null),F(this,`pending`,null),F(this,`failed`,!1),F(this,`options`,void 0),this.options=e}get state(){return this.module===null?this.failed?`failed`:this.pending===null?`idle`:`loading`:`ready`}get loaded(){return this.module}load(){return this.module===null?this.failed?Promise.resolve(null):(this.pending??=this.attempt().catch(async()=>(await(this.options.wait??by)(yy),this.attempt().catch(e=>(this.failed=!0,this.options.onFailed(e??Error(`A part of the WebGL tier failed to load.`)),null)))),this.pending):Promise.resolve(this.module)}attempt(){return this.options.importer().then(e=>(this.module=e,e))}},Sy={page:[`page`],bridge:[`page`,`river`,`bridge`],itanda:[`page`,`river`],deep:[`page`,`river`,`deep`],banks:[`page`,`river`,`banks`]},Cy=Sy.bridge.filter(e=>e!==`bridge`);function wy(e){return e===`bridge`&&!C(`bridge`)?Cy:Sy[e]}var Ty={page:()=>n(()=>import(`./webgl-page-aFoveNIH.js`),[],import.meta.url),river:()=>n(()=>import(`./lazy-river-D6tplYjL.js`),[],import.meta.url),deep:()=>n(()=>import(`./webgl-deep-BTE9faQu.js`),[],import.meta.url),banks:()=>n(()=>import(`./webgl-banks-Dn8DnyH7.js`),[],import.meta.url),bridge:()=>n(()=>import(`./lazy-bridge-D-gmlkOR.js`),[],import.meta.url)},Ey=class{constructor(e,t=Ty,n){F(this,`loaders`,void 0);let r=r=>new xy({importer:t[r],onFailed:t=>{e(r,t)},...n===void 0?{}:{wait:n}});this.loaders={page:r(`page`),river:r(`river`),deep:r(`deep`),banks:r(`banks`),bridge:r(`bridge`)}}get translucent(){return this.loaders.page.loaded}get river(){return this.loaders.river.loaded}get underwater(){return this.loaders.deep.loaded}get highlight(){return this.loaders.banks.loaded}get states(){return{page:this.loaders.page.state,river:this.loaders.river.state,deep:this.loaders.deep.state,banks:this.loaders.banks.state,bridge:this.loaders.bridge.state}}request(e){for(let t of e)for(let e of wy(t)){let t=this.loaders[e];t.state===`idle`&&t.load()}}requestPart(e){let t=this.loaders[e];t.state===`idle`&&t.load();let n=t.state;return n===`ready`||n===`failed`?n:`loading`}stateFor(e){let t=`ready`;for(let n of wy(e)){let e=this.loaders[n],r=e.state;if(r===`failed`)return`failed`;r!==`ready`&&(r===`idle`&&e.load(),t=`loading`)}return t}};function Dy(e){return 0}var Oy={source:Oe,landing:Ce};function ky(e){return _[e]===`source`?[`source`,`landing`]:[`landing`,`source`]}var Ay={page:2,bridge:3,itanda:4,deep:5,banks:6},jy=new Set([`release`,`itanda`]),My=new Set,Ny={begin:()=>void 0,end:()=>void 0},Py=32;function Fy(e){return{landscape:e.landscapeReference,reference:e.reference}}function Iy(e){return N[e]}function Ly(e){let t=e.transition,n=sp.heroFade;return e.beat===`fold`?t===null?1:t.kind===`rush`?0:Math.min(1,Math.max(0,(t.weight-(1-1/n))*n)):t===null||t.kind===`rush`||t.from!==`fold`?0:1-Math.min(1,Math.max(0,t.weight)*n)}var Ry=new Set([`spring`,`page`,`release`,`banks`,`landing`]),zy={high:.55,faint:.5,closed:.3};function By(e,t){if(e===null)return null;let[n,r]=fe,i=Math.min(1,Math.max(0,(e.folds[2]-n)/(r-n))),a=i*i*(3-2*i);if(a<=0)return null;let[o,s,c,l]=e.placement.orientation,u=1-2*(s*s+c*c),d=2*(o*c-s*l),f=2*(o*s-c*l),p=1-2*(o*o+c*c),m=2*(s*c+o*l),h=Xf.lengthMetres/2,g=zy,_=e.placement.position[1]-p*h-t,v=Math.min(1,Math.max(0,_/g.high));return{x:e.placement.position[0]-f*h,z:e.placement.position[2]-m*h,headingDeg:Math.atan2(u,-d)*180/Math.PI,halfLength:Xv.halfLength,halfBeam:Xv.halfBeam*(g.closed+(1-g.closed)*a),strength:Xv.strength*a*(1-(1-g.faint)*v)}}var Vy=class{constructor(e){F(this,`id`,`webgl`),F(this,`context`,void 0),F(this,`canvas`,void 0),F(this,`order`,void 0),F(this,`queue`,void 0),F(this,`viewport`,void 0),F(this,`quality`,void 0),F(this,`frozen`,!1),F(this,`disposed`,!1),F(this,`restoring`,!1),F(this,`shown`,!1),F(this,`frames`,0),F(this,`sizeStale`,!1),F(this,`renderer`,null),F(this,`camera`,new zo),F(this,`sections`,[]),F(this,`gpu`,[]),F(this,`builders`,[]),F(this,`parts`,[]),F(this,`waterGrid`,null),F(this,`sky`,null),F(this,`rig`,null),F(this,`lantern`,Ef()),F(this,`bloom`,{value:new J(...hh.mask)}),F(this,`spriteViewport`,{value:new J(1,1,1,0)}),F(this,`noise`,null),F(this,`water`,null),F(this,`waterMesh`,null),F(this,`skyPass`,null),F(this,`drop`,null),F(this,`heroDrop`,null),F(this,`layerMap`,null),F(this,`heroForward`,new G),F(this,`sprites`,null),F(this,`boat`,null),F(this,`boatReflection`,null),F(this,`post`,null),F(this,`reflectionShared`,null),F(this,`reflectionTarget`,new Uh),F(this,`compiler`,null),F(this,`compileJobs`,[]),F(this,`contactHolder`,null),F(this,`late`,[]),F(this,`mists`,new Map),F(this,`mistTemplate`,null),F(this,`scenes`,{cards:new Rr,water:new Rr,reflection:new Rr,contact:new Rr,sky:new Rr,translucent:new Rr,effects:new Rr,underwater:new Rr,boat:new Rr}),F(this,`boatOver`,!1),F(this,`world`,void 0),F(this,`tierParts`,void 0),F(this,`pieces`,new Map),F(this,`ahead`,void 0),F(this,`aheadPiece`,null),F(this,`lastRequest`,null),F(this,`lastBeat`,void 0),F(this,`lastTransition`,null),F(this,`waterJourney`,null),F(this,`touches`,void 0),F(this,`activeWater`,null),F(this,`sourceFade`,null),F(this,`actors`,null),F(this,`shallows`,null),F(this,`releaseLife`,null),F(this,`banksLife`,null),F(this,`landingLife`,null),F(this,`underwater`,null),F(this,`journeyPrograms`,new Set),F(this,`journeyCompilers`,[]),F(this,`translucentParts`,new Map),F(this,`activeEntry`,null),F(this,`lookKey`,``),F(this,`forward`,new G),F(this,`lastGpuMs`,void 0),F(this,`rush`,void 0),F(this,`lastPost`,null),F(this,`debugFlag`,null),F(this,`sunTop`,new G),F(this,`travelMatrix`,new tr),F(this,`fourIndices`,new WeakMap),this.context=e,this.viewport=e.viewport,this.quality=e.quality,this.order=ky(e.beat);let t=e.canvas??null;t===null?(this.canvas=e.stage.ownerDocument.createElement(`canvas`),this.canvas.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;visibility:hidden`,e.stage.append(this.canvas)):(this.canvas=t,this.canvas.style.visibility=`hidden`,this.canvas.parentNode!==e.stage&&e.stage.append(this.canvas)),this.canvas.setAttribute(`aria-hidden`,`true`),this.touches=new z_(this.canvas),e.shot||this.touches.attach(),this.rush=new Oh({take:()=>this.takeRushCopy(),free:e=>{e.dispose()}},!e.shot),this.world=new vy(t=>{e.services.report(t)}),this.tierParts=new Ey((t,n)=>{e.services.report(n,{fatal:!0})}),this.lastBeat=e.beat,this.ahead=new Rg(()=>e.services.now()),this.queue=new Rg(()=>e.services.now()),this.queue.add(...this.startupSteps())}prepare(e){return this.queue.pump(e)}beatReady(e){return this.queue.done?sy(e).every(e=>this.pieces.get(e)?.ready===!0):!1}prepareAhead(e,t){if(!this.queue.done||this.disposed||this.renderer===null||this.renderer.lost)return{done:!1,progress:0};this.lastRequest=t;let n=dy(this.lastBeat,this.lastTransition,t);if(this.releaseUnwanted(n),this.tierParts.request(n),this.ahead.done){this.aheadPiece=null;let e=gy(this.lastBeat,this.lastTransition,t,e=>this.pieces.has(e))[0];if(e===void 0)return this.prepareLooks(t)?{done:!1,progress:1,step:`looks`}:{done:!0,progress:1};if(this.world.state===`failed`)return{done:!0,progress:1,step:`world failed`};this.aheadPiece=e,this.ahead=new Rg(()=>this.context.services.now()),this.ahead.add(...this.pieceSteps(e,`ahead`))}let r=this.ahead.pump(e);return r instanceof Promise?{done:!1,progress:0}:{done:!1,progress:r.progress??0,step:r.step}}render(e){let t=this.renderer;if(t===null||this.frozen||this.disposed||t.lost||this.restoring||!this.queue.done)return;this.sizeStale&&this.applySize(),this.frames+=1;let n=Ch(e);if(n!==null){let t=fy(e.entry,e.beat,this.lastRequest);this.releaseUnwanted(dy(e.beat,e.transition,t))}this.lastBeat=e.beat,this.lastTransition=e.transition,this.ensurePieces(e);let r=this.context.shot?null:t.three.info.programs,i=r?.length??0,a=r!==null&&this.debugMode?this.context.services.now():0,o=n===null?e:wh(e);this.applyFrame(o,t);let s=[{label:`cards`,scene:this.scenes.cards},{label:`water`,scene:this.scenes.water}];this.scenes.contact.children.length>0&&s.push({label:`contact`,scene:this.scenes.contact}),s.push({label:`sky`,scene:this.scenes.sky}),this.scenes.translucent.children.some(e=>e.visible)&&s.push({label:`translucent`,scene:this.scenes.translucent}),s.push({label:`effects`,scene:this.scenes.effects});let c=this.ledgeMist(o);c>0&&this.ensureUnderwater();let l=this.underwater?.mistPass(c,this.camera)??null;l!==null&&s.push(l);let u=this.underwater?.pass(o)??null;u!==null&&s.push(u),this.boatOver&&s.push({label:`boat`,scene:this.scenes.boat,before:e=>{e.clear(!1,!0,!1)}}),t.timer.poll();let d=this.rush.begin(n);this.drop!==null&&(this.drop.taps>0?(t.timer.begin(`drop`),this.drop.render(t.three,this.camera),t.timer.end()):this.drop.allocate(t.three)),t.timer.begin(`reflection`),this.reflectionTarget.render(t.three,this.scenes.reflection,this.camera),t.timer.end(),this.renderHeroDrop(o,t);let f=t.renderScene(s,this.camera),p=this.postSettings(o);this.post?.render(t.three,f,p,t.timer),d!==null&&this.post?.renderRush(t.three,d.copy.texture,d.copy,d.opacity,d.scale,t.timer),this.lastPost=p,this.rush.drawn(n===null),t.timer.endFrame(),r!==null&&r.length>i&&this.noteLate(r.slice(i),e.beat,a),this.shown||(this.shown=!0,this.canvas.style.visibility=`visible`);let m=t.timer.lastFrame;return this.lastGpuMs=m?.ms,(this.context.shot||this.debugMode)&&this.publishPerf(e),m===null?{}:{gpuMs:m.ms}}resize(e){(e.width!==this.viewport.width||e.height!==this.viewport.height)&&this.rush.drop(),this.viewport=e,this.applySize()}setQuality(e){this.quality=e,this.sizeStale=!0}freeze(){this.frozen=!0}dispose(){if(!this.disposed){this.disposed=!0,this.rush.end(),this.touches.dispose();for(let e of this.gpu)this.disposeSection(e,!1);this.pieces.clear(),this.water?.dispose(),this.waterJourney?.dispose(),this.sourceFade?.paper.dispose(),this.actors?.dispose(),this.shallows?.dispose(),this.releaseLife?.dispose(),this.banksLife?.dispose(),this.landingLife?.dispose(),this.underwater?.dispose(),this.waterGrid?.geometry.dispose(),this.waterGrid?.table.dispose(),this.skyPass?.material.dispose(),this.drop?.dispose(),this.heroDrop?.dispose(),this.layerMap?.dispose(),this.reflectionTarget.dispose(),this.sprites?.dispose(),this.boat?.dispose(),this.post?.dispose(),this.noise?.dispose(),this.contactHolder!==null&&(this.contactHolder.material.uniforms.uMask.value.dispose(),this.contactHolder.material.dispose(),this.contactHolder.geometry.dispose());for(let e of this.mists.values())e?.mesh.geometry.dispose(),e?.mesh.material.dispose();this.renderer?.dispose(!0),this.canvas.remove()}}get startup(){return this.queue.report}get compiles(){return[...this.compiler?.records??[],...this.journeyCompilers.flatMap(e=>e.records)]}get latePrograms(){return this.late}get journeyParts(){return this.tierParts.states}get journeyPieces(){return Object.fromEntries([...this.pieces].map(([e,t])=>[e,t.ready]))}get gpuMemoryBytes(){let e=this.renderer;if(e===null)return 0;let t=e.sceneTarget.bytes,n=e.canvasSize;t+=n.width*n.height*4*2,t+=this.drop?.bytes??0,t+=this.heroDrop?.bytes??0,t+=this.layerMap?.bytes??0,t+=this.reflectionTarget.bytes,t+=this.post?.bytes??0,t+=351272.96,t+=this.boat?.bytes??0;let r=this.rush.holding;r!==null&&(t+=yh(r));for(let e of this.gpu){if(t+=e.geometry.table.records.length*4*16,t+=e.geometry.fills.all.length*e.geometry.fills.rows*256*4,e.piece!==`page`){let n=e.water.field.texture.image;t+=n.width*n.height*4}for(let n of e.meshes)t+=Hy(n);for(let n of e.translucent?.meshes??[])t+=Hy(n);if(e.piece!==null)for(let n of Object.values(e.wings))for(let e of n)t+=Hy(e.mesh)}return t+=this.waterGrid?.bytes??0,t+=this.actors?.bytes??0,t+=this.shallows?.bytes??0,Math.round(t)}get gl(){return this.renderer}noteLate(e,t,n){let r=this.context.services.now();for(let i of e){if(this.late.length>=Py)return;this.late.push({name:i.name,beat:t,atMs:r,frameMs:n>0?r-n:0})}}get debugMode(){if(this.debugFlag===null)try{this.debugFlag=new URLSearchParams(this.context.stage.ownerDocument.location.search).get(`ensulo`)?.split(`,`).includes(`debug`)===!0}catch{this.debugFlag=!1}return this.debugFlag}startupSteps(){let e=this.context,t=[],n=(e,t,n=!1)=>({name:e,exclusive:n,run:()=>(t(),`done`)}),r=e=>({name:e,exclusive:!0,run:()=>`done`});(e.canvas===void 0||e.canvas===null)&&t.push(r(`rest`),n(`context`,()=>{if(this.canvas.getContext(`webgl2`,{...rg,preserveDrawingBuffer:e.shot})===null)throw Error(`WebGL2 is unavailable on this canvas.`)},!0),r(`rest`)),t.push(n(`renderer`,()=>{let t=this.preset();this.renderer=new sg({canvas:this.canvas,quality:t,devicePixelRatio:e.viewport.dpr,now:()=>e.services.now(),onError:t=>{e.services.report(t)},onContextLost:()=>{e.services.contextLost()},onContextRestored:()=>{this.restore()},preserveDrawingBuffer:e.shot}),this.camera.matrixAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!1},!0));let i=null;t.push({name:`noise`,run:()=>(i??=new qg(e.seed),i.step()?(this.noise=i.texture(this.renderer?.caps.maxAnisotropy??1),`done`):`more`)},n(`shared`,()=>this.createShared())),this.order.forEach((r,i)=>{t.push(n(`theatre ${r}`,()=>{this.sections.push(Oy[r](e.seed))}),{name:`cards ${r}`,run:()=>{let e=this.builders[i];if(e==null){let t=this.sections[i];e=new N_(t,i,this.keyEye(t)),this.builders[i]=e}return e.step()?`done`:`more`}},n(`merge ${r}`,()=>{this.mergeSection(i)}),n(`materials ${r}`,()=>{this.sectionMaterials(i)}),n(`flow ${r}`,()=>{this.sectionWater(i)}))}),t.push({name:`umbel atlas`,run:()=>!this.gpu.some(e=>e.piece===null&&e.geometry.allCards.some(e=>ye(e.tags)!==null||(e.opacity??1)<1))||df()?`done`:`more`}),t.push({name:`translucent`,run:()=>this.translucentM1()}),t.push(n(`water grid`,()=>this.createWaterGrid()),n(`water material`,()=>this.createWater()),n(`effects`,()=>this.createEffects()),n(`boat`,()=>this.createBoat()),n(`post`,()=>this.createPost()),n(`targets`,()=>{this.applySize()}));for(let n of sy(e.beat))t.push(...this.pieceSteps(n,`startup`));return e.shot&&e.beat===`landing`&&t.push({name:`kingfisher`,run:()=>this.tierParts.requestPart(`river`)===`loading`?`wait`:(this.ensureActors(),`done`)}),e.shot&&t.push({name:`font`,run:()=>this.waitForFont()}),t.push(n(`programs`,()=>{this.compileJobs=this.jobs();let t=this.renderer;t!==null&&(this.compiler=new Op(t.three,this.camera,t.caps.parallelCompile,()=>e.services.now(),{settleMs:jp.linkSettleMs,batchMs:jp.compileCallMs}),this.queue.add(...this.compiler.steps(this.compileJobs),this.uploadStep(),...this.warmSteps()))})),t}preset(){return kh[this.quality.preset]}keyEye(e){return De[e.id]?.landscape.position??[0,2,0]}createShared(){let e=Iy(`CS-spring`);this.sky=Rm(e);let t=De.source.landscape,n=[t.target[0]-t.position[0],t.target[1]-t.position[1],t.target[2]-t.position[2]];this.rig=Rf(Am(e,n),xm.wrap,t.position);let r=e.dropShadow?.layer??{offsetPx:[0,4],sigmaPx:3,strength:.32};this.drop=new Dg({taps:Ap[this.quality.preset],scale:Cm.scale,maxTexels:Cm.maxTexels,offsetPx:r.offsetPx,sigmaPx:r.sigmaPx,kernelSigmas:Sm.kernelSigmas,depthBias:Cm.depthBias,maxDistance:Sm.maxDistance,fadeDistance:Sm.fadeDistance,dynamic:!0}),this.heroDrop=new Pg(sp.sidePx),this.layerMap=C(`fold-paper`)?new kd:null,this.reflectionShared=zh()}shadowBinding(){return this.drop===null?null:{uniforms:this.drop.uniforms,defines:this.drop.defines()}}mergeSection(e){let t=this.builders[e];if(t==null)throw Error(`The section was merged before it was built.`);this.parts[e]={geometry:t.finish()},this.builders[e]=null}sectionMaterials(e){let t=this.parts[e],n=this.reflectionShared,r=t?.geometry.fills.ramp(Iy(t.geometry.section.defaultGrade)),i=t===void 0||r===void 0?null:this.paperOptions(t.geometry,r);if(t===void 0||r===void 0||i===null||n===null)throw Error(`The section was finished before the shared state existed.`);let a=t.geometry,o=Af(i),s=[];for(let e of[a.batch.casters,a.batch.others]){if(e===null)continue;let t=new ta(e,o);t.frustumCulled=!1,t.name=`ensulo-cards-${a.section.id}`,s.push(t),this.scenes.cards.add(t)}let c=a.batch.casters===null?null:this.drop?.addCasters(a.batch.casters,a.table.texture,a.keyBase)??null,l={};for(let[e,t]of Object.entries(a.wings))for(let n of t??[]){let t=new ta(n.geometry,o);t.frustumCulled=!1,t.matrixAutoUpdate=!1,t.visible=!1,t.name=`ensulo-wing-${n.wing.id}`,this.scenes.cards.add(t),(l[e]??=[]).push({mesh:t,wing:n.wing})}let u=Vh(n,a.table.texture,r,a.fills.rows,{cards:Ih.strength.paper,solids:Ih.strength.solid}),d=a.reflected===null?null:Hh(a.reflected,u);d!==null&&this.scenes.reflection.add(d),this.parts[e]={geometry:a,materials:{paper:o,meshes:s,wings:l,reflection:u,reflectionMesh:d,casterMesh:c}}}translucentM1(){if(!this.gpu.filter(e=>e.piece===null).some(e=>e.geometry.allCards.some(e=>(e.opacity??1)<1))||(this.tierParts.request([`page`]),this.tierParts.stateFor(`page`)===`failed`))return`done`;let e=this.tierParts.translucent;return e===null?`wait`:(e.translucentSections(this.gpu,(e,t)=>this.clearPaper(e,t.ramp(Iy(e.geometry.section.defaultGrade))),this.scenes.translucent),`done`)}sectionWater(e){let t=this.parts[e];if(t?.materials===void 0)throw Error(`The section has no materials yet.`);let{geometry:n,materials:r}=t,i=iy(n.section,S,n.keyEye),a=Z_(X_(i.field));this.gpu[e]={geometry:n,...r,water:{...i.section,field:a},angles:new Float32Array(n.allCards.length),looks:``,contact:null,piece:null,translucent:null,highlight:null,sprites:null}}createWaterGrid(){let e=this.gpu.map(e=>[e.geometry.keyEye[0],e.geometry.keyEye[2]]);this.waterGrid=ny(e)}createWater(){let e=this.sky,t=this.noise,n=this.rig,r=this.waterGrid;if(e===null||t===null||n===null||r===null)throw Error(`No shared state.`);this.water=new Zv({sky:e,noise:t,normalLayers:3,sceneDefines:{},look:Iy(`CS-spring`),features:{rapids:!1,lines:!1},shadow:this.shadowBinding(),shadowFilter:n.uShadowFilter,bloom:this.bloom,gridTable:r.table,...this.heroDrop===null?{}:{heroDrop:this.heroDrop.uniforms}}),this.water.setShadowStrength(1),this.water.setNormalLayers(this.preset().waterNormalLayers);let i=this.gpu[0];i!==void 0&&this.water.setSection(i.water),this.waterMesh=new ta(r.geometry,this.water.material),this.waterMesh.frustumCulled=!1,this.waterMesh.name=`ensulo-water`,this.scenes.water.add(this.waterMesh)}createEffects(){let e=this.sky,t=this.rig,n=this.noise;if(e===null||t===null||n===null)throw Error(`No shared state.`);this.skyPass=Lg(e,{},this.bloom),this.scenes.sky.add(this.skyPass.mesh),this.sprites=new bm(this.gpu.map(e=>({section:e.geometry.section,keyEye:e.geometry.keyEye})),{sunScreen:t.uSunScreen,viewport:this.spriteViewport,coreBloom:hh.mask[3],glowBloom:hh.glows,sky:e,seed:this.context.seed}),this.sprites.setParticleShare(this.preset().particles),this.scenes.effects.add(this.sprites.glows,this.sprites.plain,this.sprites.bright);let r=this.sections.find(e=>e.id===`source`)?.effects?.mist;r!==void 0&&(this.mistTemplate=Up(Iy(`CS-spring`),r,De.source.landscape,n))}createBoat(){let e=this.sky,t=this.rig,n=this.reflectionShared;if(e===null||t===null||n===null)throw Error(`No shared state.`);let r=this.context.stage.ownerDocument;this.boat=new wp(r,null,this.context.seed,{sky:e,rig:t,lantern:this.lantern}),this.scenes.cards.add(this.boat.mesh),this.boatOver=!1,this.boat.setSheetHome(this.scenes.cards),this.layerMap!==null&&this.boat.setLayerMap(this.layerMap.uniforms);let i={id:`boat`,shape:{gen:`boat`,params:{},seed:0},fill:{token:`swPaper`},transform:{position:[0,0,0],rotationY:0,scale:[1,1]},material:`paper`},a=new Kd([Ud(i,0,!1)]),o=Qg([i.fill]),s=Vh(n,a.texture,o,1,{cards:Ih.strength.boat,solids:Ih.strength.boat});s.uniforms.uColorOverride.value.w=1,this.boatReflection=Hh(this.boat.geometry,s),this.boatReflection.matrixAutoUpdate=!1,this.boatReflection.visible=!1,this.scenes.reflection.add(this.boatReflection)}createPost(){let e=this.renderer;if(e===null)throw Error(`No renderer.`);this.post=new bh(e.caps.halfFloatTarget)}waitForFont(){let e=this.context.stage.ownerDocument,t=this.boat;if(t===null||t.printedInTypewriter)return`done`;let n;try{n=e.fonts}catch{return`done`}return new Promise(r=>{let i=setTimeout(()=>{r(`done`)},jp.fontWaitMs);n.load(`700 32px "Courier Prime"`).then(()=>{clearTimeout(i),t.refreshFont(e),r(`done`)}).catch(()=>{clearTimeout(i),r(`done`)})})}jobs(){let e=[],t=this.gpu[0];t!==void 0&&t.meshes[0]!==void 0&&e.push({name:`paper`,object:t.meshes[0],material:t.paper}),this.waterMesh!==null&&this.water!==null&&e.push({name:`water`,object:this.waterMesh,material:this.water.material}),this.skyPass!==null&&e.push({name:`sky`,object:this.skyPass.mesh,material:this.skyPass.material});let n=this.gpu.find(e=>e.piece===null&&e.translucent!==null)?.translucent;n?.meshes[0]!==void 0&&e.push({name:`translucent`,object:n.meshes[0],material:n.paper});let r=this.drop?.scene.children[0];r instanceof ta&&this.drop!==null&&e.push({name:`drop casters`,object:r,material:this.drop.material});let i=t?.reflectionMesh;i!=null&&t!==void 0&&e.push({name:`reflection`,object:i,material:t.reflection}),this.sprites!==null&&e.push({name:`sprites`,object:this.sprites.plain,material:this.sprites.plain.material}),t!==void 0&&this.rig!==null&&(this.contactHolder??=vg(t.geometry.table.texture,this.rig),e.push({name:`contact`,object:this.contactHolder,material:this.contactHolder.material}));let a=this.mistTemplate===null?[]:[{name:`mist`,object:this.mistTemplate.mesh,material:this.mistTemplate.mesh.material}],o=this.boat===null?[]:[{name:`boat`,object:this.boat.mesh,material:this.boat.mesh.material},{name:`boat side`,object:this.boat.side,material:this.boat.side.material},...this.heroDrop?.jobs(this.boat.mesh)??[],...this.layerMap?.jobs(this.boat.mesh)??[]],s=this.order[0]===`source`;if(e.push(...s?a:o),this.post!==null){let t=this.post.meshes;e.push({name:`bloom`,object:t.bloom,material:t.bloom.material},{name:`tilt`,object:t.tilt,material:t.tilt.material},{name:`composite`,object:t.final,material:t.final.material},{name:`rush`,object:t.rush,material:t.rush.material})}return e.push(...s?o:a),e}warmSteps(){let e=this.renderer?.caps.parallelCompile!==!0,t=(t,n)=>({name:`warm ${t}`,exclusive:e,run:()=>{let e=this.renderer;return e!==null&&!e.lost&&n(e),`done`}}),n=e=>t(e,t=>{let n=t.three;n.setRenderTarget(t.sceneRenderTarget),n.render(this.scenes[e],this.camera),n.setRenderTarget(null)}),a=this.order[0];return[t(`camera`,()=>{let e=r(this.viewport.width,this.viewport.height),t=De[a][e.aspectClass];this.setCamera(t,e.aspect),this.sprites?.update({droplets:0,lantern:0,mist:0,eye:t.position},Iy(i.spring))}),t(`drop`,e=>{this.drop!==null&&(this.drop.taps>0?this.drop.render(e.three,this.camera):this.drop.allocate(e.three))}),t(`reflection`,e=>{this.reflectionTarget.render(e.three,this.scenes.reflection,this.camera)}),t(`hero drop`,e=>{this.heroDrop?.warm(e.three,this.camera),this.layerMap?.warm(e.three,this.camera)}),n(`cards`),n(`water`),n(`sky`),n(`effects`),t(`post`,e=>{let t=Iy(a===`source`?i.spring:i.landing),n=Jm(t,t,1);this.post?.render(e.three,e.sceneTexture,{bloom:Math.max(n.bloom,1),focusY:.5,sharpTopY:null,tiltShift:1,gradeFrom:t.grade,gradeTo:t.grade,gradeWeight:1,gradeStrengths:[1,1],vignette:n.vignette,vignetteTint:n.vignetteTint,grain:0,grainFrame:0},Ny),this.post?.renderRush(e.three,e.sceneTexture,e.bufferSize,0,1,Ny)})]}uploadStep(){return{name:`upload`,exclusive:this.renderer?.caps.parallelCompile!==!0,run:()=>{let e=this.renderer?.three;if(e===void 0)return`done`;let t=[this.noise,...this.gpu.flatMap(e=>[e.geometry.table.texture,e.water.field.texture]),...this.gpu.map(e=>e.geometry.fills.ramp(Iy(e.geometry.section.defaultGrade)))];for(let n of t)n!==null&&e.initTexture(n);return`done`}}}pieceSteps(e,t){let n={piece:e,units:null,section:null,builder:null,geometry:null,gpu:null,ready:!1};this.pieces.set(e,n);let r=()=>this.pieces.get(e)===n&&!this.disposed,i=(t,n)=>({name:`${t} ${e}`,run:()=>r()?n():`done`});return[i(`world`,()=>{let e=this.world.state;return e===`ready`||e===`failed`?`done`:(this.world.load(),`wait`)}),i(`parts`,()=>this.tierParts.stateFor(e)===`ready`?`done`:`wait`),i(`theatre`,()=>this.pieceTheatre(n)),i(`cards`,()=>n.section===null?`done`:(n.builder??=new N_(n.section,Ay[e],this.pieceEye(e,n.section)),n.builder.step()?`done`:`more`)),i(`merge`,()=>(this.pieceMerge(n),`done`)),i(`materials`,()=>(this.pieceMaterials(n),`done`)),i(`water`,()=>(this.pieceWater(n),`done`)),i(`programs`,()=>{let i=n.gpu;if(i===null)return`done`;let a=this.pieceJobs(i),o=this.renderer,s={name:`ready ${e}`,run:()=>{if(!r())return`done`;for(let e of a)o!==null&&Ep(o.three,e.material)&&this.journeyPrograms.add(e.name);return n.ready=!0,this.lookKey=``,this.activeEntry=null,`done`}};if(t===`now`||o===null){if(o!==null)for(let e of a)Dp(o.three,this.camera,e);return s.run(),`done`}let c=new Op(o.three,this.camera,o.caps.parallelCompile,()=>this.context.services.now(),{settleMs:jp.linkSettleMs,batchMs:jp.compileCallMs});return this.journeyCompilers.push(c),(t===`startup`?this.queue:this.ahead).add(...c.steps(a),s),`done`})]}pieceEye(e,t){return e===`page`?this.keyEye(t):(this.world.world?.JOURNEY_VIEWS[e])?.landscape.position??[0,2,0]}pieceTheatre(e){let t=this.world.world;if(t===null)return`done`;let n=this.context.seed;if(e.piece===`page`){let r=this.gpu.find(e=>e.piece===null&&e.geometry.section.id===`source`);return r===void 0||(e.section={id:`source`,s:r.geometry.section.s,cards:[],props:[],anchors:[],water:r.geometry.section.water,defaultGrade:`CS-page`,wings:t.pageWings(n)}),`done`}if(e.units===null){let r=t.journeySection(e.piece);if(r===null)return`done`;e.units=r.steps(n)}let r=e.units.next();return r.done===!0?(e.section=r.value,e.units=null,`done`):`more`}pieceMerge(e){let t=e.builder,n=this.tierParts.translucent;if(t===null||n===null)return;let{cardFarness:r,OpacityFills:i,splitByCard:a,translucentCard:o}=n,s=t.finish();e.builder=null;let c=s.allCards,l=c.map(e=>o(e)),u=e=>r(c[e],s.keyEye),d=e=>e===null?{opaque:null,translucent:null}:a(e,e=>l[e],u),f=d(s.batch.casters),p=d(s.batch.others);e.geometry={...s,batch:{...s.batch,casters:f.opaque,others:p.opaque},fills:new i(c)},this.translucentParts.set(e.piece,[f.translucent,p.translucent])}pieceMaterials(e){let t=e.geometry,n=this.reflectionShared,r=this.tierParts.translucent,i=t?.fills.ramp(Iy(t.section.defaultGrade)),a=t===null||i===void 0?null:this.paperOptions(t,i);if(t===null||i===void 0||a===null||n===null||r===null)return;let{translucentCard:o}=r,s=this.tierParts.highlight,c=s===null?null:s.cardScenes(t.allCards),l=s!==null&&c!==null&&s.hasScenes(c)?{scenes:c,uniforms:Mf(s.cardScenesTexture(c))}:null,u={...a,...l===null?{}:{highlight:l.uniforms}},d=Af(u),f=(this.translucentParts.get(e.piece)??[]).filter(e=>e!==null);this.translucentParts.delete(e.piece);let p=Object.values(t.wings).flat(),m=f.length>0||p.some(e=>o(e.wing)),h=null,g=null,_=[],v=null;if(m){let e=jf();v=e.alphaScale,g=Af({...u,translucent:e})}let y=(e,t)=>(e.frustumCulled=!1,e.visible=!1,e.name=t,e),b=[];for(let n of[t.batch.casters,t.batch.others]){if(n===null)continue;let t=y(new ta(n,d),`ensulo-cards-${e.piece}`);b.push(t),this.scenes.cards.add(t)}for(let t of f){if(g===null)break;let n=y(new ta(t,g),`ensulo-translucent-${e.piece}`);_.push(n),this.scenes.translucent.add(n)}let x=t.batch.casters===null?null:this.drop?.addCasters(t.batch.casters,t.table.texture,t.keyBase)??null;x!==null&&(x.visible=!1);let S={};for(let[n,r]of Object.entries(t.wings))for(let t of r??[]){let r=o(t.wing)&&g!==null,i=y(new ta(t.geometry,r&&g!==null?g:d),`ensulo-wing-${t.wing.id}`);i.matrixAutoUpdate=!1,(e.piece===`deep`?this.scenes.underwater:r?this.scenes.translucent:this.scenes.cards).add(i),r&&_.push(i),(S[n]??=[]).push({mesh:i,wing:t.wing})}if(g!==null&&v!==null&&(h={paper:g,alpha:v,meshes:_}),e.piece===`page`||e.piece===`bridge`){let e=this.world.world===null?null:Sp(this.world.world);e!==null&&this.boat?.setSheetProp(e),this.boat?.prepareSheet()}let C=Vh(n,t.table.texture,i,t.fills.rows,{cards:Ih.strength.paper,solids:Ih.strength.solid}),w=t.section.effects,T=null;if(e.piece!==`page`&&((w?.lights?.length??0)>0||w?.motes!==void 0)&&this.sprites!==null){T=new bm([{section:t.section,keyEye:t.keyEye}],this.spriteOptions()),T.setParticleShare(this.preset().particles);for(let e of[T.glows,T.plain,T.bright])e.visible=!1;this.scenes.effects.add(T.glows,T.plain,T.bright)}e.gpu={geometry:t,paper:d,meshes:b,wings:S,reflection:C,reflectionMesh:null,water:this.gpu[0]?.water??null,angles:new Float32Array(t.allCards.length),looks:``,contact:null,piece:e.piece,casterMesh:x,translucent:h,highlight:l,sprites:T}}pieceWater(e){let t=e.gpu;if(t===null)return;let n=t;if(e.piece!==`page`){let e=t.geometry,r=iy(e.section,S,e.keyEye),i=Z_(X_(r.field));n={...t,water:{...r.section,field:i}}}else{let e=this.gpu.find(e=>e.piece===null&&e.geometry.section.id===`source`);e!==void 0&&(n={...t,water:e.water})}e.gpu=n,this.gpu.push(n);let r=this.world.world;if(r!==null&&e.piece!==`page`){let t=r.JOURNEY_VIEWS[e.piece];for(let r of[`fold`,`release`,`itanda`,`deep`,`banks`])_[r]===e.piece&&t!==void 0&&this.mistFor(Iy(i[r]),n,t.landscape)}(e.piece===`bridge`||e.piece===`itanda`)&&this.ensureJourneyWater(),this.ensureActors(),e.piece===`deep`&&(this.ensureUnderwater(),this.underwater?.setSection(n.geometry.section))}pieceJobs(e){let t=[],n=(n,r,i)=>{r!==void 0&&i!==null&&t.push({name:`${n} ${e.piece??``}`.trim(),object:r,material:i})};n(`paper`,e.meshes[0]??Object.values(e.wings).flat()[0]?.mesh,e.paper),n(`translucent`,e.translucent?.meshes[0],e.translucent?.paper??null);let r=[...this.waterJourney!==null&&this.waterMesh!==null?[{name:`journey water`,object:this.waterMesh,material:this.waterJourney.material}]:[],...this.actors?.jobs()??[],...this.shallows?.jobs()??[],...this.underwater?.jobs()??[]];for(let e of r)this.journeyPrograms.has(e.name)||t.push(e);return t}releaseUnwanted(e){for(let t of hy(this.pieces.keys(),e))this.releasePiece(t)}releasePiece(e){let t=this.pieces.get(e);this.pieces.delete(e),this.aheadPiece===e&&(this.aheadPiece=null,this.ahead=new Rg(()=>this.context.services.now())),this.translucentParts.delete(e);let n=t?.gpu??null;if(n===null)return;let r=this.gpu.indexOf(n);r>=0&&this.gpu.splice(r,1),this.activeEntry===n&&(this.activeEntry=null),this.disposeSection(n,!0)}ensurePieces(e){(e.channels.kingfisher!==null||e.beat===`landing`)&&this.actors===null&&this.tierParts.requestPart(`river`)===`ready`&&this.ensureActors();let t=new Set(sy(e.beat)),n=e.transition;if(n!==null&&n.kind!==`rush`&&n.from!==null)for(let e of sy(n.from))t.add(e);if(this.ledgeMist(e)>0&&t.add(`deep`),t.size!==0&&(cy(e.beat)&&this.world.state===`idle`&&this.world.load(),this.tierParts.request(t),this.context.shot&&this.world.world!==null&&![...t].some(e=>this.tierParts.stateFor(e)!==`ready`)))for(let e of t){if(this.pieces.get(e)?.ready===!0)continue;this.pieces.has(e)&&this.releasePiece(e);let t=new Rg(()=>this.context.services.now());t.add(...this.pieceSteps(e,`now`));for(let e=0;e<1e5&&!t.done&&!(t.pump({budgetMs:1e9,timeLeft:()=>1e9})instanceof Promise);e++);}}ensureJourneyWater(){if(this.waterJourney!==null)return;let e=this.sky,t=this.noise,n=this.rig,r=this.waterGrid;if(e===null||t===null||n===null||r===null)return;let i=this.tierParts.river?.RELEASE_LINES_GLSL,a=this.tierParts.river?.ITANDA_FOAM_GLSL,o=new Zv({sky:e,noise:t,normalLayers:3,...i===void 0?{}:{releaseLines:i},...a===void 0?{}:{itandaFoam:a},sceneDefines:{},look:Iy(`CS-release`),features:{rapids:!0,lines:!0},shadow:this.shadowBinding(),shadowFilter:n.uShadowFilter,bloom:this.bloom,gridTable:r.table,...this.heroDrop===null?{}:{heroDrop:this.heroDrop.uniforms}});o.setShadowStrength(1),o.setNormalLayers(this.preset().waterNormalLayers);let s=this.renderer;if(s!==null){let e=s.bufferSize;o.setReflection(this.reflectionTarget.texture,1,Ih.wobblePxPerSlope/If,e.width,e.height)}let c=this.gpu[0];c!==void 0&&o.setSection(c.water),this.waterJourney=o}ensureActors(){if(this.actors!==null)return;let e=this.sky,t=this.rig,n=this.noise,r=this.tierParts.river;if(e===null||t===null||n===null||r===null)return;this.actors=new r.JourneyActors({seed:this.context.seed,paper:{sky:e,rig:t,shadow:this.shadowBinding(),noise:n,sceneDefines:{},lantern:this.lantern,bloom:this.bloom},sprites:this.spriteOptions()}),this.actors.setParticleShare(this.preset().particles);for(let e of this.actors.opaque)this.scenes.cards.add(e);for(let e of this.actors.translucent)this.scenes.translucent.add(e);for(let e of this.actors.effects)this.scenes.effects.add(e);this.releaseLife=new r.ReleaseLife(this.context.seed);for(let e of this.releaseLife.meshes)this.scenes.effects.add(e);this.banksLife=new r.BanksLife(this.context.seed);for(let e of this.banksLife.meshes)this.scenes.effects.add(e);this.landingLife=new r.LandingLife(this.context.seed);for(let e of this.landingLife.meshes)this.scenes.effects.add(e);let i=this.water;this.waterMesh!==null&&i!==null&&(this.shallows=new r.FoldShallows(this.context.seed,Iy(`CS-fold`),{geometry:this.waterMesh.geometry,defines:i.material.defines}),this.scenes.water.add(this.shallows.mesh))}ensureUnderwater(){if(this.underwater!==null)return;let e=this.sky,t=this.tierParts.underwater;e!==null&&t!==null&&(this.underwater=new t.UnderwaterPass({sky:e,bloom:this.bloom,sprites:this.spriteOptions(),seed:this.context.seed,scene:this.scenes.underwater}),this.underwater.setParticleShare(this.preset().particles),this.boat!==null&&this.underwater.prepareSilhouette(this.boat.geometry))}spriteOptions(){return{sunScreen:this.rig?.uSunScreen??{value:new G},viewport:this.spriteViewport,coreBloom:hh.mask[3],glowBloom:hh.glows,...this.sky===null?{}:{sky:this.sky},seed:this.context.seed}}disposeSection(e,t){let n=[...e.meshes,...e.translucent?.meshes??[],...Object.values(e.wings).flatMap(e=>e.map(e=>e.mesh))];if(t){for(let e of n)e.removeFromParent();e.reflectionMesh!==null&&e.reflectionMesh.removeFromParent(),e.contact!==null&&e.contact.mesh.removeFromParent(),e.casterMesh!==null&&this.drop?.removeCasters(e.casterMesh);for(let t of[e.sprites?.glows,e.sprites?.plain,e.sprites?.bright])t?.removeFromParent()}e.paper.dispose(),e.reflection.dispose(),e.translucent?.paper.dispose(),e.geometry.table.dispose(),e.geometry.fills.dispose(),e.piece!==`page`&&e.water.field.texture.dispose();for(let e of n)e.geometry.dispose();if(e.geometry.reflected?.dispose(),e.contact?.mesh.geometry.dispose(),e.highlight?.uniforms.cardScenes.value.dispose(),e.sprites?.dispose(),t&&e.piece!==null&&e.piece!==`page`)for(let[t,n]of this.mists)t.endsWith(`|${e.geometry.section.id}`)&&n!==null&&(n.mesh.removeFromParent(),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.mists.delete(t))}applySize(){let e=this.renderer;if(e===null)return;this.sizeStale=!1,this.rush.forgetSeen();let t=this.preset();e.setQuality(t,this.viewport.dpr,this.quality.resolutionScale),e.resize(this.viewport.width,this.viewport.height);let n=e.bufferSize;this.drop?.resize(n.width,n.height),this.drop?.setTaps(Ap[t.id]),this.heroDrop?.resize(n.width,n.height),this.layerMap?.resize(n.width,n.height),this.reflectionTarget.resize(n.width,n.height);for(let e of[this.water,this.waterJourney])e?.setReflection(this.reflectionTarget.texture,1,Ih.wobblePxPerSlope/If,n.width,n.height),e?.setNormalLayers(t.waterNormalLayers);this.post?.resize(n.width,n.height,t.id),this.sprites?.setParticleShare(t.particles);for(let e of this.gpu)e.sprites?.setParticleShare(t.particles);this.actors?.setParticleShare(t.particles),this.underwater?.setParticleShare(t.particles),this.spriteViewport.value.set(n.width,n.height,n.width/If,0)}ledgeMist(e){if(e.beat===`itanda`){let t=Math.min(1,(e.channels.steer?.ledge??0)/_y.mist.inShare);return t*t*(3-2*t)}let t=this.underwater?.fullyUnder??!0;return+(e.beat===`deep`&&e.beatTime<_y.surfaceSwitchS&&!t)}setBoatOver(e){let t=this.boat;t!==null&&e!==this.boatOver&&(this.boatOver=e,(e?this.scenes.boat:this.scenes.cards).add(t.mesh))}sectionFor(e,t=e.beat){let n=_[t],r=this.gpu.find(e=>e.geometry.section.id===n&&e.piece!==`page`&&(e.piece===null||this.pieces.get(e.piece)?.ready===!0));if(r!==void 0||cy(t))return r;let i,a=1/0;for(let t of this.gpu){if(t.piece!==null)continue;let n=g(t.geometry.keyEye,e.camera.position);n<a&&(a=n,i=t)}return i}waterFor(e){let t=jy.has(e)&&this.journeyPrograms.has(`journey water`)?this.waterJourney:null,n=t??this.water;return t?.setReleaseLines(e===`release`||e===`banks`&&C(`banks-view`)),n!==this.activeWater&&(this.activeWater=n,n!==null&&this.waterMesh!==null&&(this.waterMesh.material=n.material),this.lookKey=``,this.activeEntry=null),n}drawnIn(e,t){return e.piece===null?e.geometry.section.id===_[t]:sy(t).includes(e.piece)&&this.pieces.get(e.piece)?.ready===!0}prepareLooks(e){let t=this.lastBeat,n=uy(t,e);if(n===null)return!1;let r=[Iy(i[t]),Iy(i[n])];for(let e of this.gpu){if(!this.drawnIn(e,t)&&!this.drawnIn(e,n))continue;let i=e.geometry.fills;for(let e of r){let t=i.all.length;if(i.ramp(e),i.all.length>t)return!0}}let a=i[n];if(a===`CS-deep`)return!1;for(let e of[this.water,this.waterJourney])if(e?.prepareLook(Iy(a))===!0)return!0;return!1}sectionLooks(e,t,n,r){let i=e.geometry.fills.ramp(t),a=e.geometry.fills.ramp(n);for(let t of[e.paper,e.reflection,e.translucent?.paper])t!==void 0&&(t.uniforms.uFillRamp.value=i,t.uniforms.uFillRampTo.value=a,t.uniforms.uLookWeight.value=r)}applyFrame(e,t){let n=this.sky,r=this.rig,i=e.beat===`deep`&&e.beatTime<_y.surfaceSwitchS?`itanda`:e.beat,a=this.waterFor(i);if(n===null||r===null||a===null)return;n.uVeil.value.set(e.beat===`release`&&!e.reducedMotion?z(e.beatTime):0,Ee.from,Ee.to,0);let o=e.viewport,s=this.preset(),c=this.setCamera(e.camera,o.aspect),l=my(e.beat,e.transition),u=py(e.beat,e.transition),d=e=>e.piece===null?l.has(e.geometry.section.id):u.has(e.piece)&&this.pieces.get(e.piece)?.ready===!0,f=Iy(e.looks.from.grade),p=Iy(e.looks.to.grade),m=e.looks.weight,h=e.beat===`deep`&&e.beatTime<_y.surfaceSwitchS?`CS-itanda`:`CS-banks`,_=e.looks.from.grade===`CS-deep`,v=e.looks.to.grade===`CS-deep`,y=h===`CS-banks`?ne():Iy(h),b=_?y:f,x=v?y:p,S=`${f.id}|${p.id}|${m.toFixed(4)}|${b.id}|${x.id}|${String(b.sun?.azimuthDeg)}|${String(x.sun?.azimuthDeg)}`;if(S!==this.lookKey){if(this.lookKey=S,Gm(n,b,x,m),a.setLateralScale(1+Zm(b,x,m)*(Mp.lateralScale-1)),a.setLooks(b,x,m),this.sourceFade!==null){let e=this.gpu.find(e=>e.piece===null&&e.geometry.section.id===`source`);e!==void 0&&(this.sourceFade.paper.uniforms.uFillRamp.value=e.geometry.fills.ramp(f),this.sourceFade.paper.uniforms.uFillRampTo.value=e.geometry.fills.ramp(p),this.sourceFade.paper.uniforms.uLookWeight.value=m)}let t=p.dropShadow?.layer;t!==void 0&&this.drop?.setDrop(t.offsetPx,t.sigmaPx);let r=e.beat===`banks`&&p.id===`CS-landing`;this.boat?.setLooks(f,r?f:p,r?0:m);let i=(f.id===`CS-release`?1-m:0)+(p.id===`CS-release`?m:0);this.boat?.setLightCeiling(i),this.actors?.setLooks(f,p,m)}qm(r,{look:f,poses:Fy(e.looks.from)},{look:p,poses:Fy(e.looks.to)},m);let w=this.sectionFor(e),T=i===e.beat?w:this.sectionFor(e,i)??w;T!==this.activeEntry&&T!==void 0&&(this.activeEntry=T,a.setSection(T.water));let E=T?.water.behaviour.level??0,D=e=>Ym(e,E),O=_&&!v?e.looks.to.reference:e.looks.from.reference,k=v&&!_?e.looks.from.reference:e.looks.to.reference;if(_&&v)a.setRampDistances(D(e.camera),T?.water.farShore??null),a.setKeyframeCamera(null);else{a.setRampDistances(D(O)+(D(k)-D(O))*m,T?.water.farShore??null);let e=k.position,t=O.position;a.setKeyframeCamera([t[0]+(e[0]-t[0])*m,t[1]+(e[1]-t[1])*m,t[2]+(e[2]-t[2])*m])}a.updateFrame({water:e.channels.water,ripples:e.channels.ripples},c);let A=e.beat===`spring`?e.beatTime:null;a.setTouches([...this.openingRings(A,e.camera.position),...this.knockRings(e),...this.touches.frame(c,E,e.ambientTime,Ry.has(e.beat))]);let j=this.wingFade(e);for(let t of this.gpu){let n=d(t);for(let e of t.meshes)e.visible=n;for(let e of t.translucent?.meshes??[])e.visible=n;t.casterMesh!==null&&(t.casterMesh.visible=n),t.reflectionMesh!==null&&(t.reflectionMesh.visible=n);let r=this.tierParts.highlight;if(t.highlight!==null&&r!==null&&t.highlight.uniforms.lit.value.set(...r.highlightUniform(e.channels.highlight,t.highlight.scenes)),!n){for(let e of Object.values(t.wings))for(let{mesh:t}of e)t.visible=!1;continue}t.looks!==S&&(t.looks=S,this.sectionLooks(t,f,p,m));let i=t.geometry.allCards;for(let n=0;n<i.length;n++){let r=i[n],a=r.sway!==void 0&&P_(r,s,g(r.transform.position,e.camera.position));t.angles[n]=a&&r.sway!==void 0?Eu(r.sway,e.channels.breeze):0}if(t.geometry.table.setSwayAngles(t.angles),t.geometry.section.id===`source`){let e=this.foursOf(t);e[0]>=0&&t.geometry.table.setLean(e[0],ju(0,A)),e[1]>=0&&t.geometry.table.setLean(e[1],ju(1,A))}let a=t.piece!==null||t===w&&(t.geometry.section.id!==`source`||j.spring>0);t.translucent!==null&&(t.translucent.alpha.value=t.piece===`page`?j.page:1);let c=t.piece===`deep`;for(let[n,r]of Object.entries(t.wings))for(let{mesh:i,wing:s}of r){let r=a&&n===o.aspectClass&&this.wingInBeat(s,e)&&!c?Iu(s,e.camera,o.width,o.height):null;i.visible=r!==null,r!==null&&(i.matrix.fromArray(R(r.transform)),i.matrixWorld.copy(i.matrix),t.piece===null&&t.geometry.section.id===`source`&&this.fadeSpringWing(i,t,j.spring))}}let ee=t.bufferSize;Vf(r,[n.uSunDirection.value.x,n.uSunDirection.value.y,n.uSunDirection.value.z],c,ee.width,ee.height),this.updateLantern(w,p,e,ee.width,ee.height),this.skyPass?.update(c);let M={droplets:e.channels.droplets,forming:A,lantern:e.channels.lantern,dusk:e.beat===`landing`?e.beatTime:null,springLantern:Dy(e),mist:e.channels.mist,eye:e.camera.position,section:w?.geometry.section.id??null};this.sprites?.setWaterPlane(c.matrixWorldInverse,E),this.sprites?.update({...M,drawn:l},p);for(let e of this.gpu)e.sprites!==null&&(e.sprites.setWaterPlane(c.matrixWorldInverse,E),e.sprites.update({...M,drawn:d(e)?null:My},p));this.updateMists(e,w,f,p,m),this.boat?.setWords(e.print),this.boat?.place(e.channels.boat);let te=e.channels.boat??null,N=te?.scale??1,re=te===null?By(e.channels.sheet??null,E):{x:te.position[0],z:te.position[2],headingDeg:te.headingDeg+te.spinDeg,halfLength:Xv.halfLength*N,halfBeam:Xv.halfBeam*N,strength:Xv.strength*(1-(te.submerged??0))};for(let e of[this.water,this.waterJourney])e?.setHull(re);this.boat?.setHeroLines(Ly(e)),this.boat?.setAmbient(e.ambientTime),this.boat?.placeSheet(e.channels.sheet??null),this.actors?.update(e,c,E),this.releaseLife?.update(e,c),this.banksLife?.update(e,c),this.landingLife?.update(e,c),this.shallows?.update(e,c,this.waterMesh===null||this.activeWater===null?null:{mesh:this.waterMesh,material:this.activeWater.material}),this.underwater?.update(e,c,this.boat,E);let ie=this.underwater?.fullyUnder??!1;if(this.waterMesh!==null&&(this.waterMesh.visible=!ie),this.skyPass!==null&&(this.skyPass.mesh.visible=!ie),ie&&this.boat!==null&&(this.boat.mesh.visible=!1),this.setBoatOver(!ie&&(e.beat===`itanda`&&(e.channels.steer?.ledge??0)>0||(this.underwater?.boatAbove??!1))),this.boat!==null&&this.boatReflection!==null){this.boat.aim(c.getWorldDirection(this.forward));let t=this.boat.mesh.visible&&!(this.boatOver&&(e.channels.boat?.submerged??0)>0),n=t&&!(e.beat===`itanda`&&C(`itanda-art`));this.boatReflection.visible=n&&this.actors===null;let r=this.boat.hullColour;this.actors?.writeBoatReflection(e,c,E,t,[r.x,r.y,r.z]),this.boatReflection.matrix.copy(this.boat.worldMatrix),this.boatReflection.matrixWorld.copy(this.boat.worldMatrix),this.boatReflection.material.uniforms.uColorOverride.value.set(...this.boat.hullColour.toArray(),1),!this.context.shot&&this.frames%jp.fontCheckFrames===0&&this.boat.refreshFont(this.context.stage.ownerDocument)}this.reflectionShared!==null&&Bh(this.reflectionShared,E),this.updateContact(w,e)}renderHeroDrop(e,t){let n=this.heroDrop;if(n===null)return;let r=e.looks.from.grade,i=e.looks.to.grade,a=e.channels.sheet??null,o=a===null?0:vp(a),s=Mg(r,i,e.looks.weight)>0?Ly(e):0,c=this.layerMap!==null,l=s*(1-o*(c?1-Ag.moving:1)),u=this.layerMap;u!==null&&(s>0&&this.boat!==null?(t.timer.begin(`layer map`),u.render(t.three,this.camera,[this.boat.sheet]),t.timer.end()):u.off());let d=Iy(Ag.looks.includes(i)?i:r),f=c&&this.camera.getWorldDirection(this.heroForward).y>-.8,p=f?Ag.threeQuarter:c?Ag.afloat:d.dropShadow?.hero;l<=0||p===void 0||this.boat===null?n.off():(n.setLook(p,d.shadowTint,l),n.setWet(f||e.reducedMotion?0:s,e.ambientTime),t.timer.begin(`hero drop`),n.render(t.three,this.camera,[this.boat.sheet,this.boat.mesh]),t.timer.end())}wingFade(e){if(e.beat===`spring`)return{spring:1,page:0};if(e.beat!==`page`)return{spring:1,page:1};let t=e.transition;if(t===null||t.kind===`rush`||t.from!==`spring`)return{spring:0,page:1};let n=Math.min(1,Math.max(0,t.weight));return this.pieces.get(`page`)?.ready===!0?{spring:1-n,page:n}:{spring:1,page:0}}wingInBeat(e,t){let n=e.beats;if(n===void 0||n.includes(t.beat))return!0;let r=t.transition;return r!==null&&r.kind!==`rush`&&r.from!==null&&n.includes(r.from)}fadeSpringWing(e,t,n){if(n>=1||this.pieces.get(`page`)?.ready!==!0){let n=e.userData.paper??t.paper;e.material!==n&&(e.material=n,(n===t.paper?this.scenes.cards:this.scenes.translucent).add(e));return}let r=this.sourceFadeFor(t);r!==null&&(r.alpha.value=n,e.material!==r.paper&&(e.material=r.paper,this.scenes.translucent.add(e)))}sourceFadeFor(e){if(this.sourceFade!==null)return this.sourceFade;let t=this.clearPaper(e,e.paper.uniforms.uFillRamp.value);return t===null?null:(t.paper.uniforms.uFillRampTo.value=e.paper.uniforms.uFillRampTo.value,t.paper.uniforms.uLookWeight.value=e.paper.uniforms.uLookWeight.value,this.sourceFade=t,t)}clearPaper(e,t){let n=this.paperOptions(e.geometry,t);if(n===null)return null;let r=jf();return{paper:Af({...n,translucent:r}),alpha:r.alphaScale}}paperOptions(e,t){let{sky:n,rig:r,noise:i}=this;return n===null||r===null||i===null?null:{sky:n,rig:r,shadow:this.shadowBinding(),cardTable:e.table.texture,fills:t,fillRows:e.fills.rows,noise:i,sceneDefines:{},lantern:this.lantern,bloom:this.bloom,keyBase:e.keyBase,features:Tf}}foursOf(e){let t=this.fourIndices.get(e);if(t===void 0){let n=e.geometry.allCards;t=[n.findIndex(e=>e.id.endsWith(`four-left`)),n.findIndex(e=>e.id.endsWith(`four-right`))],this.fourIndices.set(e,t)}return t}openingRings(e,t){let n=Pu(e);if(n.length===0)return[];let r=this.gpu.find(e=>e.geometry.section.id===`source`);if(r===void 0)return[];let[i,a]=this.foursOf(r),o=r.geometry.allCards,s=i>=0?o[i].transform.position:null,c=a>=0?o[a].transform.position:null;if(s===null||c===null)return[];let l=[s,c,[(s[0]+c[0])/2,0,(s[2]+c[2])/2]];return n.map(({source:e,age:n,strength:r})=>{let i=l[e];return{x:i[0],z:i[2],age:n,strength:r,scale:L_(Math.hypot(i[0]-t[0],i[2]-t[2]))*(e===2?.8:1.15)}})}knockRings(e){if(e.beat!==`landing`)return[];let t=e.beatTime-o.at,n=e.channels.boat;if(n===null||t<=0||t>4)return[];let r=n.headingDeg*Math.PI/180,i=[Math.sin(r),0,-Math.cos(r)],a=e.camera.position,s=(e,t,r,o)=>{let s=n.position[0]+i[0]*e,c=n.position[2]+i[2]*e;return{x:s,z:c,age:t,strength:r,scale:L_(Math.hypot(s-a[0],c-a[2]))*o}};return[s(.55,t,1,1.5),s(-.5,t-.55,.6,1.1)].filter(e=>e.age>0)}setCamera(e,t){let{view:n,projection:r}=f(e,t),i=this.camera;return i.matrixWorldInverse.fromArray(n),i.matrixWorld.copy(i.matrixWorldInverse).invert(),i.matrixWorld.decompose(i.position,i.quaternion,i.scale),i.projectionMatrix.fromArray(r),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.fov=e.fovYDeg,i.aspect=t,i.near=e.near,i.far=e.far,i}updateLantern(e,t,n,r,i){let a=this.lantern,s=e?.geometry.section.effects?.lights?.find(e=>e.kind===`lantern`&&(e.light!==void 0||e.glowRadius>=kp.minGlowRadius)),c=s===void 0?void 0:e?.geometry.section.anchors.find(e=>e.id===s.anchor);if(s===void 0||c===void 0){a.uLanternLight.value.w=0;for(let e of[this.water,this.waterJourney])e?.setLanternPool(0,1,0);return}let l=s.light!==void 0,u=n.beat===`landing`?Math.min(1,Math.max(0,(n.beatTime-o.at)/kp.swell.seconds)):1,d=kp.swell.before+(1-kp.swell.before)*u*u*(3-2*u),f=1+kp.breath.share*Math.sin(Math.PI*2*n.channels.lantern/kp.breath.period),m=l?d*f:1;for(let e of[this.water,this.waterJourney])e?.setLanternPool(l?kp.pool.strength*m:0,kp.pool.radius,n.channels.lantern*kp.pool.lap);let h=s.pulse,g=h===void 0?1:.5+.5*Math.sin(Math.PI*2*n.channels.lantern/h.period),_=m*(s.light?.intensity??kp.intensity)*(h===void 0?1:h.opacity[0]+(h.opacity[1]-h.opacity[0])*g),v=t.tints,y=(l?t.water.colors?.lanternGlitter:void 0)??v.lanternGlow??p.sipiFirefall,[b,x,S]=M(y);a.uLanternLight.value.set(c.position[0],c.position[1],c.position[2],s.light?.range??kp.rangeMetres),a.uLanternColor.value.set(b*_,x*_,S*_),a.uLanternRim.value.set(kp.rimLiftLstar,kp.rimWidthPx,kp.wrap,l?kp.bands:0);let C=new G(...c.position).project(this.camera);a.uLanternScreen.value.set((C.x*.5+.5)*r,(C.y*.5+.5)*i,+(C.z<1))}mistFor(e,t,n){let r=`${e.id}|${t.geometry.section.id}`;if(!this.mists.has(r)){let i=t.geometry.section.effects?.mist,a=this.noise,o=i===void 0||a===null?null:Up(e,i,n,a);this.mists.set(r,o),o!==null&&this.scenes.effects.add(o.mesh)}return this.mists.get(r)??null}updateMists(e,t,n,r,i){for(let e of this.mists.values())e!==null&&(e.mesh.visible=!1);if(t===void 0)return;let a=this.mistFor(n,t,e.looks.from.landscapeReference),o=this.mistFor(r,t,e.looks.to.landscapeReference);a!==null&&a!==o&&Wp(a,e.channels.mist,1-i),o!==null&&Wp(o,e.channels.mist,a===o?1:i)}updateContact(e,t){let n=this.preset().id===`low`;for(let e of this.gpu)e.contact!==null&&(e.contact.mesh.visible=!1);if(!n||e===void 0||this.rig===null)return;let r=t.looks.to.reference,i=`${t.viewport.aspectClass}|${t.looks.to.beat}`;if(e.contact?.key!==i){e.contact!==null&&(this.scenes.contact.remove(e.contact.mesh),e.contact.mesh.geometry.dispose());let n=Iy(t.looks.to.grade).dropShadow?.layer??{offsetPx:[0,4],sigmaPx:3,strength:.32},a=t.viewport.aspectClass===`portrait`?t.viewport.aspect:16/9,o=gg(e.geometry.batch,n,{eye:r.position,viewWidthPerMetre:2*Math.tan(r.fovYDeg*Math.PI/360)*a});if(o===null){e.contact=null;return}let s=_g(o,e.geometry.table.texture,this.rig);this.scenes.contact.add(s),e.contact={key:i,mesh:s}}e.contact!==null&&(e.contact.mesh.visible=!0)}takeRushCopy(){let e=this.renderer,t=this.post,n=this.lastPost;if(e===null||t===null||n===null||e.lost)return null;let r=e.bufferSize,i=Dh(r.width,r.height,xh.copyMaxPixels),a=vh(i.width,i.height),o=e.timer;return t.render(e.three,e.sceneTexture,n,{begin:e=>{o.begin(`rush copy ${e}`)},end:()=>{o.end()}},a),a}travelOf(t){if(t.beat!==`banks`||t.reducedMotion||!C(`banks-view`))return null;let n=t.beatRate??1;if(n<=0||t.beatTime<=1.2)return null;let r=t.viewport.aspectClass===`portrait`?`portrait`:`landscape`,i=x(b.from,r),a=x(b.to,r),o=n/(e.banks.length-y);return this.travelMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),lh(this.travelMatrix.elements,[(a[0]-i[0])*o,(a[1]-i[1])*o,(a[2]-i[2])*o],t.viewport.aspect,this.camera.projectionMatrix.elements[5],t.channels.boat?.position??null)}postSettings(e){let t=Iy(e.looks.from.grade),n=Iy(e.looks.to.grade),r=Jm(t,n,e.looks.weight),i=e.camera.focus,a=null;if(i!==void 0&&i.tiltShift>0){let t=e.camera.position,n=e.camera.target,r=n[0]-t[0],o=n[2]-t[2],s=Math.hypot(r,o)||1,c=new G(t[0]+r/s*i.distance,0,t[2]+o/s*i.distance);c.project(this.camera),a=Math.min(1.2,Math.max(-.2,.5-c.y/2))}let o=null,s=this.sky,c=this.renderer;if(a!==null&&s!==null&&c!==null&&s.uSunShape.value.z>.5){let e=s.uSunDirection.value,t=Math.tan(Math.acos(Math.min(1,s.uSunShape.value.x))),n=this.sunTop.set(e.x,e.y+t,e.z).multiplyScalar(1e3).add(this.camera.position).project(this.camera);if(n.z<1){let e=c.bufferSize;o=.5-n.y/2-gh.sunMarginPx*e.width/If/e.height}}let l=Qm(t,n,e.looks.weight);return l>0&&a!==null&&(o=(o??a-gh.bandHalf)*(1-l)),{bloom:r.bloom+(e.channels.swell??0)*_y.swellBloom,focusY:a,sharpTopY:o,tiltShift:i?.tiltShift??r.tiltShift,gradeFrom:t.grade,gradeTo:n.grade,gradeWeight:r.gradeWeight,gradeStrengths:[oh[t.id]??1,oh[n.id]??1],vignette:r.vignette+Xm(t,n,e.looks.weight),vignetteTint:r.vignetteTint,travel:this.travelOf(e),grain:this.context.shot?0:r.grain,grainFrame:Math.floor(e.ambientTime*rh.framesPerSecond)}}publishPerf(e){let t=this.renderer;if(t===null)return;let n=this.queue.report,r={gpuFrameMs:[...t.timer.frameHistory],shaderCompiles:[...this.compiles.map(e=>({name:e.name,ms:e.blockingMs,atMs:e.atMs})),...this.late.map(e=>({name:`late ${e.name} (${e.beat})`,ms:e.frameMs,atMs:e.atMs}))],gpuMemoryBytes:this.gpuMemoryBytes,quality:this.quality.preset,resolutionScale:this.quality.resolutionScale,beat:e.beat,prepare:{calls:n.calls,totalMs:n.totalMs,longestMs:n.longestMs,longCalls:n.longCalls,steps:Object.keys(n.steps)}};a({perf:r})}restore(){let e=this.renderer;if(e===null||this.disposed)return;this.context.services.contextReturned?.(),this.restoring=!0,this.lookKey=``,this.activeEntry=null,this.activeWater=null,this.rush.drop(!1),this.applySize();let t=this.gpu.filter(e=>e.piece!==null).flatMap(e=>this.pieceJobs(e)),n=new Set,r=[...this.compileJobs,...t].filter(e=>!n.has(e.name)&&(n.add(e.name),!0)),i=this.context.stage.ownerDocument.defaultView,a=()=>{if(this.disposed)return;let t=r.shift();if(t===void 0)this.restoring=!1,this.context.services.contextRestored();else{try{Dp(e.three,this.camera,t)}catch(e){this.context.services.report(e,{fatal:!0});return}i===null?a():i.requestAnimationFrame(a)}};a()}};function Hy(e){let t=0;for(let n of Object.values(e.geometry.attributes))t+=n.array.byteLength;return t+=e.geometry.index?.array.byteLength??0,t}export{Pn as A,fn as C,tr as D,Vo as E,W as F,G as I,J as L,lo as M,Rr as N,ta as O,Ke as P,ia as S,aa as T,Kd as _,v_ as a,ji as b,Qg as c,lm as d,gm as f,Af as g,hm as h,b_ as i,st as j,Ve as k,th as l,mm as m,_y as n,__ as o,pm as p,x_ as r,i_ as s,Vy as t,Mm as u,Ud as v,pn as w,Fo as x,Y as y};