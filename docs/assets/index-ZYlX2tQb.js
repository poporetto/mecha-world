(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,ee=1018,te=1020,D=35902,O=35899,ne=1021,re=1022,k=1023,ie=1026,ae=1027,oe=1028,se=1029,ce=1030,le=1031,ue=1033,de=33776,fe=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,De=37809,Oe=37810,ke=37811,Ae=37812,je=37813,Me=37814,Ne=37815,Pe=37816,Fe=37817,Ie=37818,Le=37819,Re=37820,A=37821,ze=36492,Be=36494,Ve=36495,j=36283,He=36284,Ue=36285,We=36286,Ge=2300,Ke=2301,qe=2302,Je=2303,Ye=2400,Xe=2401,Ze=2402,Qe=3200,$e=`srgb`,et=`srgb-linear`,tt=`linear`,nt=`srgb`,rt=7680,it=35044,at=35048,ot=2e3;function st(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ut(){let e=lt(`canvas`);return e.style.display=`block`,e}var dt={};function ft(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function M(...e){e=pt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function mt(...e){e=pt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ht(...e){let t=e.join(` `);t in dt||(dt[t]=!0,M(...e))}function gt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _t={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bt=1234567,xt=Math.PI/180,St=180/Math.PI;function Ct(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(yt[e&255]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+`-`+yt[t&255]+yt[t>>8&255]+`-`+yt[t>>16&15|64]+yt[t>>24&255]+`-`+yt[n&63|128]+yt[n>>8&255]+`-`+yt[n>>16&255]+yt[n>>24&255]+yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]).toLowerCase()}function wt(e,t,n){return Math.max(t,Math.min(n,e))}function Tt(e,t){return(e%t+t)%t}function Et(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Dt(e,t,n){return e===t?0:(n-e)/(t-e)}function Ot(e,t,n){return(1-n)*e+n*t}function kt(e,t,n,r){return Ot(e,t,1-Math.exp(-n*r))}function At(e,t=1){return t-Math.abs(Tt(e,t*2)-t)}function jt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Nt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Pt(e,t){return e+Math.random()*(t-e)}function Ft(e){return e*(.5-Math.random())}function It(e){e!==void 0&&(bt=e);let t=bt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lt(e){return e*xt}function Rt(e){return e*St}function zt(e){return(e&e-1)==0&&e!==0}function Bt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Vt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ht(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:M(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ut(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Wt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var N={DEG2RAD:xt,RAD2DEG:St,generateUUID:Ct,clamp:wt,euclideanModulo:Tt,mapLinear:Et,inverseLerp:Dt,lerp:Ot,damp:kt,pingpong:At,smoothstep:jt,smootherstep:Mt,randInt:Nt,randFloat:Pt,randFloatSpread:Ft,seededRandom:It,degToRad:Lt,radToDeg:Rt,isPowerOfTwo:zt,ceilPowerOfTwo:Bt,floorPowerOfTwo:Vt,setQuaternionFromProperEuler:Ht,normalize:Wt,denormalize:Ut};o=Symbol.iterator;var P=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=P,e.prototype.isVector2=!0;var Gt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:M(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var F=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kt.copy(this).projectOnVector(e),this.sub(Kt)}reflect(e){return this.sub(Kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=F,t.prototype.isVector3=!0;var Kt=new F,qt=new Gt,Jt=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ht(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Yt.makeScale(e,t)),this}rotate(e){return ht(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Yt.makeRotation(-e)),this}translate(e,t){return ht(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Yt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=Jt,n.prototype.isMatrix3=!0;var Yt=new Jt,Xt=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zt=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qt(){let e={enabled:!0,workingColorSpace:et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=en(e.r),e.g=en(e.g),e.b=en(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tn(e.r),e.g=tn(e.g),e.b=tn(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ht(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ht(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[et]:{primaries:t,whitePoint:r,transfer:tt,toXYZ:Xt,fromXYZ:Zt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:Xt,fromXYZ:Zt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),e}var $t=Qt();function en(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nn,rn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nn===void 0&&(nn=lt(`canvas`)),nn.width=e.width,nn.height=e.height;let t=nn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=en(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(en(t[e]/255)*255):t[e]=en(t[e]);return{data:t,width:e.width,height:e.height}}else return M(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},an=0,on=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=Ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sn(r[t].image)):e.push(sn(r[t]))}else e=sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(M(`Texture: Unable to serialize Texture.`),{})}var cn=0,ln=new F,un=class e extends vt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=k,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cn++}),this.uuid=Ct(),this.name=``,this.source=new on(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ln).x}get height(){return this.source.getSize(ln).y}get depth(){return this.source.getSize(ln).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){M(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){M(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null,un.DEFAULT_MAPPING=300,un.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var dn=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=dn,r.prototype.isVector4=!0;var fn=class extends vt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let r=new un({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new on(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pn=class extends fn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gn=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_n.setFromMatrixColumn(e,0).length(),i=1/_n.setFromMatrixColumn(e,1).length(),a=1/_n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yn,e,bn)}lookAt(e,t,n){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),xn.crossVectors(n,Cn),xn.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),xn.crossVectors(n,Cn)),xn.normalize(),Sn.crossVectors(Cn,xn),r[0]=xn.x,r[4]=Sn.x,r[8]=Cn.x,r[1]=xn.y,r[5]=Sn.y,r[9]=Cn.y,r[2]=xn.z,r[6]=Sn.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],ee=r[9],te=r[13],D=r[2],O=r[6],ne=r[10],re=r[14],k=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*D+c*k,i[4]=a*S+o*E+s*O+c*ie,i[8]=a*C+o*ee+s*ne+c*ae,i[12]=a*w+o*te+s*re+c*oe,i[1]=l*x+u*T+d*D+f*k,i[5]=l*S+u*E+d*O+f*ie,i[9]=l*C+u*ee+d*ne+f*ae,i[13]=l*w+u*te+d*re+f*oe,i[2]=p*x+m*T+h*D+g*k,i[6]=p*S+m*E+h*O+g*ie,i[10]=p*C+m*ee+h*ne+g*ae,i[14]=p*w+m*te+h*re+g*oe,i[3]=_*x+v*T+y*D+b*k,i[7]=_*S+v*E+y*O+b*ie,i[11]=_*C+v*ee+y*ne+b*ae,i[15]=_*w+v*te+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,ee=u*g-f*m,te=d*g-f*h,D=_*te-v*ee+y*E+b*T-x*w+S*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=(o*te-s*ee+c*E)*O,e[1]=(r*ee-n*te-i*E)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*te-c*w)*O,e[5]=(t*te-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*ee-o*T+c*C)*O,e[9]=(n*T-t*ee-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*E-s*C)*O,e[13]=(t*E-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_n.set(r[0],r[1],r[2]).length(),o=_n.set(r[4],r[5],r[6]).length(),s=_n.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vn.copy(this);let c=1/a,l=1/o,u=1/s;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=l,vn.elements[5]*=l,vn.elements[6]*=l,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ot,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ot,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=gn,i.prototype.isMatrix4=!0;var _n=new F,vn=new gn,yn=new F(0,0,0),bn=new F(1,1,1),xn=new F,Sn=new F,Cn=new F,wn=new gn,Tn=new Gt,En=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:M(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tn.setFromEuler(this),this.setFromQuaternion(Tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER=`XYZ`;var Dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},On=0,kn=new F,An=new Gt,jn=new gn,Mn=new F,Nn=new F,Pn=new F,Fn=new Gt,In=new F(1,0,0),Ln=new F(0,1,0),Rn=new F(0,0,1),zn={type:`added`},Bn={type:`removed`},Vn={type:`childadded`,child:null},Hn={type:`childremoved`,child:null},Un=class e extends vt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:On++}),this.uuid=Ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new En,r=new Gt,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gn},normalMatrix:{value:new Jt}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.multiply(An),this}rotateOnWorldAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.premultiply(An),this}rotateX(e){return this.rotateOnAxis(In,e)}rotateY(e){return this.rotateOnAxis(Ln,e)}rotateZ(e){return this.rotateOnAxis(Rn,e)}translateOnAxis(e,t){return kn.copy(e).applyQuaternion(this.quaternion),this.position.add(kn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(In,e)}translateY(e){return this.translateOnAxis(Ln,e)}translateZ(e){return this.translateOnAxis(Rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mn.copy(e):Mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Nn,Mn,this.up):jn.lookAt(Mn,Nn,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),An.setFromRotationMatrix(jn),this.quaternion.premultiply(An.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(mt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null):mt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bn),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,e,Pn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,Fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Un.DEFAULT_UP=new F(0,1,0),Un.DEFAULT_MATRIX_AUTO_UPDATE=!0,Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var I=class extends Un{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Wn={type:`move`},Gn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new I,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new I,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new I,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new I;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function Yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=$t.workingColorSpace){return this.r=e,this.g=t,this.b=n,$t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=$t.workingColorSpace){if(e=Tt(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Yn(i,r,e+1/3),this.g=Yn(i,r,e),this.b=Yn(i,r,e-1/3)}return $t.colorSpaceToWorking(this,r),this}setStyle(e,t=$e){function n(t){t!==void 0&&parseFloat(t)<1&&M(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:M(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);M(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=Kn[e.toLowerCase()];return n===void 0?M(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}copyLinearToSRGB(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return $t.workingToColorSpace(Xn.copy(this),e),Math.round(wt(Xn.r*255,0,255))*65536+Math.round(wt(Xn.g*255,0,255))*256+Math.round(wt(Xn.b*255,0,255))}getHexString(e=$e){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$t.workingColorSpace){$t.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,r=Xn.g,i=Xn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=$t.workingColorSpace){return $t.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=$e){$t.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,r=Xn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Jn);let n=Ot(qn.h,Jn.h,t),r=Ot(qn.s,Jn.s,t),i=Ot(qn.l,Jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new L;L.NAMES=Kn;var Zn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new L(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qn=class extends Un{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new F,er=new F,tr=new F,nr=new F,rr=new F,ir=new F,ar=new F,or=new F,sr=new F,cr=new F,lr=new dn,ur=new dn,dr=new dn,fr=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){$n.subVectors(r,t),er.subVectors(n,t),tr.subVectors(e,t);let a=$n.dot($n),o=$n.dot(er),s=$n.dot(tr),c=er.dot(er),l=er.dot(tr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,nr)!==null&&nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,nr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,nr.x),s.addScaledVector(a,nr.y),s.addScaledVector(o,nr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return lr.setScalar(0),ur.setScalar(0),dr.setScalar(0),lr.fromBufferAttribute(e,t),ur.fromBufferAttribute(e,n),dr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lr,i.x),a.addScaledVector(ur,i.y),a.addScaledVector(dr,i.z),a}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),er.subVectors(e,t),$n.cross(er).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),er.subVectors(this.a,this.b),$n.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;rr.subVectors(r,n),ir.subVectors(i,n),or.subVectors(e,n);let s=rr.dot(or),c=ir.dot(or);if(s<=0&&c<=0)return t.copy(n);sr.subVectors(e,r);let l=rr.dot(sr),u=ir.dot(sr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(rr,a);cr.subVectors(e,i);let f=rr.dot(cr),p=ir.dot(cr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ir,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ar.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ar,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(rr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pr=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,hr):hr.fromBufferAttribute(r,t),hr.applyMatrix4(e.matrixWorld),this.expandByPoint(hr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hr),hr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),wr.subVectors(this.max,Cr),_r.subVectors(e.a,Cr),vr.subVectors(e.b,Cr),yr.subVectors(e.c,Cr),br.subVectors(vr,_r),xr.subVectors(yr,vr),Sr.subVectors(_r,yr);let t=[0,-br.z,br.y,0,-xr.z,xr.y,0,-Sr.z,Sr.y,br.z,0,-br.x,xr.z,0,-xr.x,Sr.z,0,-Sr.x,-br.y,br.x,0,-xr.y,xr.x,0,-Sr.y,Sr.x,0];return!Dr(t,_r,vr,yr,wr)||(t=[1,0,0,0,1,0,0,0,1],!Dr(t,_r,vr,yr,wr))?!1:(Tr.crossVectors(br,xr),t=[Tr.x,Tr.y,Tr.z],Dr(t,_r,vr,yr,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mr=[new F,new F,new F,new F,new F,new F,new F,new F],hr=new F,gr=new pr,_r=new F,vr=new F,yr=new F,br=new F,xr=new F,Sr=new F,Cr=new F,wr=new F,Tr=new F,Er=new F;function Dr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Er.fromArray(e,a);let o=i.x*Math.abs(Er.x)+i.y*Math.abs(Er.y)+i.z*Math.abs(Er.z),s=t.dot(Er),c=n.dot(Er),l=r.dot(Er);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Or=kr();function kr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Ar(e){Math.abs(e)>65504&&M(`DataUtils.toHalfFloat(): Value out of range.`),e=wt(e,-65504,65504),Or.floatView[0]=e;let t=Or.uint32View[0],n=t>>23&511;return Or.baseTable[n]+((t&8388607)>>Or.shiftTable[n])}function jr(e){let t=e>>10;return Or.uint32View[0]=Or.mantissaTable[Or.offsetTable[t]+(e&1023)]+Or.exponentTable[t],Or.floatView[0]}var Mr=class{static toHalfFloat(e){return Ar(e)}static fromHalfFloat(e){return jr(e)}},Nr=new F,Pr=new P,Fr=0,Ir=class extends vt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=it,this.updateRanges=[],this.gpuType=w,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix4(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyNormalMatrix(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.transformDirection(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ut(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ut(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ut(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ut(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ut(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),r=Wt(r,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},Lr=class extends Ir{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Rr=class extends Ir{constructor(e,t,n){super(new Uint32Array(e),t,n)}},zr=class extends Ir{constructor(e,t,n){super(new Float32Array(e),t,n)}},Br=new pr,Vr=new F,Hr=new F,Ur=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Hr)),this.expandByPoint(Vr.copy(e.center).sub(Hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wr=0,Gr=new gn,Kr=new Un,qr=new F,Jr=new pr,Yr=new pr,Xr=new F,Zr=class e extends vt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=Ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(st(e)?Rr:Lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Jt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gr.makeRotationFromQuaternion(e),this.applyMatrix4(Gr),this}rotateX(e){return Gr.makeRotationX(e),this.applyMatrix4(Gr),this}rotateY(e){return Gr.makeRotationY(e),this.applyMatrix4(Gr),this}rotateZ(e){return Gr.makeRotationZ(e),this.applyMatrix4(Gr),this}translate(e,t,n){return Gr.makeTranslation(e,t,n),this.applyMatrix4(Gr),this}scale(e,t,n){return Gr.makeScale(e,t,n),this.applyMatrix4(Gr),this}lookAt(e){return Kr.lookAt(e),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new zr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&M(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,Jr.min),this.boundingBox.expandByPoint(Xr),Xr.addVectors(this.boundingBox.max,Jr.max),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(Jr.min),this.boundingBox.expandByPoint(Jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Yr.setFromBufferAttribute(n),this.morphTargetsRelative?(Xr.addVectors(Jr.min,Yr.min),Jr.expandByPoint(Xr),Xr.addVectors(Jr.max,Yr.max),Jr.expandByPoint(Xr)):(Jr.expandByPoint(Yr.min),Jr.expandByPoint(Yr.max))}Jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Xr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Xr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Xr.fromBufferAttribute(a,t),o&&(qr.fromBufferAttribute(e,t),Xr.add(qr)),r=Math.max(r,n.distanceToSquared(Xr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ir(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ir(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xr.fromBufferAttribute(e,t),Xr.normalize(),e.setXYZ(t,Xr.x,Xr.y,Xr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ir(a,r,i)}if(this.index===null)return M(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qr=0,$r=class extends vt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qr++}),this.uuid=Ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rt,this.stencilZFail=rt,this.stencilZPass=rt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){M(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){M(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ei=new F,ti=new F,ni=new F,ri=new F,ii=new F,ai=new F,oi=new F,si=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ti.copy(e).add(t).multiplyScalar(.5),ni.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(ti);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ni),o=ri.dot(this.direction),s=-ri.dot(ni),c=ri.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ti).addScaledVector(ni,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),r=ei.dot(ei)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,r,i){ii.subVectors(t,e),ai.subVectors(n,e),oi.crossVectors(ii,ai);let a=this.direction.dot(oi),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);let s=o*this.direction.dot(ai.crossVectors(ri,ai));if(s<0)return null;let c=o*this.direction.dot(ii.cross(ri));if(c<0||s+c>a)return null;let l=-o*ri.dot(oi);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},R=class extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new gn,li=new si,ui=new Ur,di=new F,fi=new F,pi=new F,mi=new F,hi=new F,gi=new F,_i=new F,vi=new F,z=class extends Un{constructor(e=new Zr,t=new R){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),!(ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2))&&(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new F;fr.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=fr.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=fr.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=fr.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};fr.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends un{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends Ir{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new gn,wi=new gn,Ti=[],Ei=new pr,Di=new gn,Oi=new z,ki=new Ur,Ai=class extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,oe,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new F,Mi=new F,Ni=new Jt,Pi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ji.subVectors(n,t).cross(Mi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ji),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ni.getNormalMatrix(e),r=this.coplanarPoint(ji).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Ur,Ii=new P(.5,.5),Li=new F,Ri=class{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,i=new Pi,a=new Pi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ot,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476+Ii.distanceTo(e.center),Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Li.x=r.normal.x>0?e.max.x:e.min.x,Li.y=r.normal.y>0?e.max.y:e.min.y,Li.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Li)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zi=class extends $r{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new L(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bi=new gn,Vi=new si,Hi=new Ur,Ui=new F,Wi=class extends Un{constructor(e=new Zr,t=new zi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hi.copy(n.boundingSphere),Hi.applyMatrix4(r),Hi.radius+=i,e.ray.intersectsSphere(Hi)===!1)return;Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ui.fromBufferAttribute(l,n),Gi(Ui,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ui.fromBufferAttribute(l,a),Gi(Ui,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Gi(e,t,n,r,i,a,o){let s=Vi.distanceSqToPoint(e);if(s<n){let n=new F;Vi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ki=class extends un{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends un{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends un{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ie,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new on(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yi=class extends Ji{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ie){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xi=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class e extends Zr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new zr(c,3)),this.setAttribute(`normal`,new zr(l,3)),this.setAttribute(`uv`,new zr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,ee=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)ee[e]=(s*v-b)*r,ee[t]=o*i,ee[n]=S,c.push(ee.x,ee.y,ee.z),ee[e]=0,ee[t]=0,ee[n]=m>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qi=class e extends Zr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new zr(a,3)),this.setAttribute(`normal`,new zr(o,3)),this.setAttribute(`uv`,new zr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$i=class e extends Zr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new zr(u,3)),this.setAttribute(`normal`,new zr(d,3)),this.setAttribute(`uv`,new zr(f,2));function _(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class e extends Zr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new zr(i,3)),this.setAttribute(`normal`,new zr(i.slice(),3)),this.setAttribute(`uv`,new zr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ta=class e extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},na=class e extends Zr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new zr(p,3)),this.setAttribute(`normal`,new zr(m,3)),this.setAttribute(`uv`,new zr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ra=class e extends Zr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new zr(s,3)),this.setAttribute(`normal`,new zr(c,3)),this.setAttribute(`uv`,new zr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ia=class e extends Zr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new zr(p,3)),this.setAttribute(`normal`,new zr(m,3)),this.setAttribute(`uv`,new zr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},aa=class e extends Zr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new zr(c,3)),this.setAttribute(`normal`,new zr(l,3)),this.setAttribute(`uv`,new zr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function oa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ca(i))i.isRenderTargetTexture?(M(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(ca(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function sa(e){let t={};for(let n=0;n<e.length;n++){let r=oa(e[n]);for(let e in r)t[e]=r[e]}return t}function ca(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function la(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ua(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var da={clone:oa,merge:sa},fa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ma=class extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fa,this.fragmentShader=pa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oa(e.uniforms),this.uniformsGroups=la(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ha=class extends ma{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ga=class extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends $r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new L(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},va=class extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var xa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sa=class extends xa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ye,endingEnd:Ye}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xe:i=e,o=2*t-n;break;case Ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Xe:a=e,s=2*n-t;break;case Ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ca=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wa=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ta=class extends xa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Ea=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ge:t=this.InterpolantFactoryMethodDiscrete;break;case Ke:t=this.InterpolantFactoryMethodLinear;break;case qe:t=this.InterpolantFactoryMethodSmooth;break;case Je:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return M(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ge;case this.InterpolantFactoryMethodLinear:return Ke;case this.InterpolantFactoryMethodSmooth:return qe;case this.InterpolantFactoryMethodBezier:return Je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(mt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){mt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){mt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){mt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ea.prototype.ValueTypeName=``,Ea.prototype.TimeBufferType=Float32Array,Ea.prototype.ValueBufferType=Float32Array,Ea.prototype.DefaultInterpolation=Ke;var Da=class extends Ea{constructor(e,t,n){super(e,t,n)}};Da.prototype.ValueTypeName=`bool`,Da.prototype.ValueBufferType=Array,Da.prototype.DefaultInterpolation=Ge,Da.prototype.InterpolantFactoryMethodLinear=void 0,Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}};Oa.prototype.ValueTypeName=`color`;var ka=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName=`number`;var Aa=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Gt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ja=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName=`quaternion`,ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Ea{constructor(e,t,n){super(e,t,n)}};Ma.prototype.ValueTypeName=`string`,Ma.prototype.ValueBufferType=Array,Ma.prototype.DefaultInterpolation=Ge,Ma.prototype.InterpolantFactoryMethodLinear=void 0,Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}};Na.prototype.ValueTypeName=`vector`;var Pa=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fa=class{constructor(e){this.manager=e===void 0?Pa:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ia=class extends Un{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},La=class extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new L(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ra=new gn,za=new F,Ba=new F,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new gn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;za.setFromMatrixPosition(e.matrixWorld),t.position.copy(za),Ba.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ba),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new F,Ua=new Gt,Wa=new F,Ga=class extends Un{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=ot,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Ua,Wa),Wa.x===1&&Wa.y===1&&Wa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ua,Wa.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Ua,Wa),Wa.x===1&&Wa.y===1&&Wa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ua,Wa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ka=new F,qa=new P,Ja=new P,Ya=class extends Ga{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=St*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return St*2*Math.atan(Math.tan(xt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z),Ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z)}getViewSize(e,t){return this.getViewBounds(e,qa,Ja),t.subVectors(Ja,qa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xa=class extends Va{constructor(){super(new Ya(90,1,.5,500)),this.isPointLightShadow=!0}},Za=class extends Ia{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Xa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qa=class extends Ga{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$a=class extends Va{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new $a}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},to=-90,no=1,ro=class extends Un{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ya(to,no,e,t);r.layers=this.layers,this.add(r);let i=new Ya(to,no,e,t);i.layers=this.layers,this.add(i);let a=new Ya(to,no,e,t);a.layers=this.layers,this.add(a);let o=new Ya(to,no,e,t);o.layers=this.layers,this.add(o);let s=new Ya(to,no,e,t);s.layers=this.layers,this.add(s);let c=new Ya(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},io=class extends Ya{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ao=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=oo.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function oo(){this._document.hidden===!1&&this.reset()}var so=`\\[\\]\\.:\\/`,co=RegExp(`[\\[\\]\\.:\\/]`,`g`),lo=`[^\\[\\]\\.:\\/]`,uo=`[^`+so.replace(`\\.`,``)+`]`,fo=`((?:WC+[\\/:])*)`.replace(`WC`,lo),po=`(WCOD+)?`.replace(`WCOD`,uo),mo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lo),ho=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lo),go=RegExp(`^`+fo+po+mo+ho+`$`),_o=[`material`,`materials`,`bones`,`map`],vo=class{constructor(e,t,n){let r=n||yo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(co,``)}static parseTrackName(e){let t=go.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_o.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){M(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){mt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){mt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){mt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){mt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){mt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){mt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){mt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;mt(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){mt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){mt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yo.Composite=vo,yo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yo.prototype.GetterByBindingType=[yo.prototype._getValue_direct,yo.prototype._getValue_array,yo.prototype._getValue_arrayElement,yo.prototype._getValue_toArray],yo.prototype.SetterByBindingTypeAndVersioning=[[yo.prototype._setValue_direct,yo.prototype._setValue_direct_setNeedsUpdate,yo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_array,yo.prototype._setValue_array_setNeedsUpdate,yo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_arrayElement,yo.prototype._setValue_arrayElement_setNeedsUpdate,yo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_fromArray,yo.prototype._setValue_fromArray_setNeedsUpdate,yo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bo=new gn,xo=class{constructor(e,t,n=0,r=1/0){this.ray=new si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bo),this}intersectObject(e,t=!0,n=[]){return Co(e,this,n,t),n.sort(So),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Co(e[r],this,n,t);return n.sort(So),n}};function So(e,t){return e.distance-t.distance}function Co(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Co(r[e],t,n,!0)}}var wo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,M(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function To(e,t,n,r){let i=Eo(r);switch(n){case ne:return e*t;case oe:return e*t/i.components*i.byteLength;case se:return e*t/i.components*i.byteLength;case ce:return e*t*2/i.components*i.byteLength;case le:return e*t*2/i.components*i.byteLength;case re:return e*t*3/i.components*i.byteLength;case k:return e*t*4/i.components*i.byteLength;case ue:return e*t*4/i.components*i.byteLength;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case De:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ne:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ie:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Le:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Re:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case A:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ze:case Be:case Ve:return Math.ceil(e/4)*Math.ceil(t/4)*16;case j:case He:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ue:case We:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eo(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case ee:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case D:case O:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?M(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function Do(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Oo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ko={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
}`},B={common:{diffuse:{value:new L(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new L(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new L(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ao={basic:{uniforms:sa([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:ko.meshbasic_vert,fragmentShader:ko.meshbasic_frag},lambert:{uniforms:sa([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:ko.meshlambert_vert,fragmentShader:ko.meshlambert_frag},phong:{uniforms:sa([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ko.meshphong_vert,fragmentShader:ko.meshphong_frag},standard:{uniforms:sa([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ko.meshphysical_vert,fragmentShader:ko.meshphysical_frag},toon:{uniforms:sa([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new L(0)}}]),vertexShader:ko.meshtoon_vert,fragmentShader:ko.meshtoon_frag},matcap:{uniforms:sa([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:ko.meshmatcap_vert,fragmentShader:ko.meshmatcap_frag},points:{uniforms:sa([B.points,B.fog]),vertexShader:ko.points_vert,fragmentShader:ko.points_frag},dashed:{uniforms:sa([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ko.linedashed_vert,fragmentShader:ko.linedashed_frag},depth:{uniforms:sa([B.common,B.displacementmap]),vertexShader:ko.depth_vert,fragmentShader:ko.depth_frag},normal:{uniforms:sa([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:ko.meshnormal_vert,fragmentShader:ko.meshnormal_frag},sprite:{uniforms:sa([B.sprite,B.fog]),vertexShader:ko.sprite_vert,fragmentShader:ko.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ko.background_vert,fragmentShader:ko.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ko.backgroundCube_vert,fragmentShader:ko.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ko.cube_vert,fragmentShader:ko.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ko.equirect_vert,fragmentShader:ko.equirect_frag},distance:{uniforms:sa([B.common,B.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ko.distance_vert,fragmentShader:ko.distance_frag},shadow:{uniforms:sa([B.lights,B.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:ko.shadow_vert,fragmentShader:ko.shadow_frag}};Ao.physical={uniforms:sa([Ao.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ko.meshphysical_vert,fragmentShader:ko.meshphysical_frag};var jo={r:0,b:0,g:0},Mo=new gn,No=new Jt;No.set(-1,0,0,0,1,0,0,0,1);function Po(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new z(new Zi(1,1,1),new ma({name:`BackgroundCubeMaterial`,uniforms:oa(Ao.backgroundCube.uniforms),vertexShader:Ao.backgroundCube.vertexShader,fragmentShader:Ao.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(No),l.material.toneMapped=$t.getTransfer(i.colorSpace)!==nt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new z(new na(2,2),new ma({name:`BackgroundMaterial`,uniforms:oa(Ao.background.uniforms),vertexShader:Ao.background.vertexShader,fragmentShader:Ao.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=$t.getTransfer(i.colorSpace)!==nt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(jo,ua(e)),n.buffers.color.setClear(jo.r,jo.g,jo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Fo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Io(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Lo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(M(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&M(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ro(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Pi,s=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var zo=4,Bo=[.125,.215,.35,.446,.526,.582],Vo=20,Ho=256,Uo=new Qa,Wo=new L,Go=null,Ko=0,qo=0,Jo=!1,Yo=new F,Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Yo}=i;Go=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ns(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Go,Ko,qo),this._renderer.xr.enabled=Jo,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Go=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:h,minFilter:h,generateMipmaps:!1,type:T,format:k,colorSpace:et,depthBuffer:!1},r=Qo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qo(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Zo(r)),this._blurMaterial=ts(r,e,t),this._ggxMaterial=es(r,e,t)}return r}_compileMaterial(e){let t=new z(new Zr,e);this._renderer.compile(t,Uo)}_sceneToCubeUV(e,t,n,r,i){let a=new Ya(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Wo),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new z(new Zi,new R({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Wo),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;$o(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rs()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ns());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;$o(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Uo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-zo?n-d+zo:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,$o(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Uo),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,$o(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Uo)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&mt(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*Vo-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):Vo;m>Vo&&M(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vo}`);let h=[],g=0;for(let e=0;e<Vo;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];$o(t,3*v*(r>_-zo?r-_+zo:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Uo)}};function Zo(e){let t=[],n=[],r=[],i=e,a=e-zo+1+Bo.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-zo?s=Bo[o-e+zo-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Zr;h.setAttribute(`position`,new Ir(f,3)),h.setAttribute(`uv`,new Ir(p,2)),h.setAttribute(`faceIndex`,new Ir(m,1)),r.push(new z(h,null)),i>zo&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Qo(e,t,n){let r=new pn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function $o(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function es(e,t,n){return new ma({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Ho,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:is(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ts(e,t,n){let r=new Float32Array(Vo),i=new F(0,1,0);return new ma({name:`SphericalGaussianBlur`,defines:{n:Vo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:is(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ns(){return new ma({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:is(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function rs(){return new ma({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:is(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function is(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var as=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ki(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zi(5,5,5),i=new ma({name:`CubemapFromEquirect`,uniforms:oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new ro(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function os(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new as(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Xo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Xo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ss(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ht(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Rr:Lr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ls(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function us(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:mt(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ds(e,t,n){let r=new WeakMap,i=new dn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mn(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new P(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function fs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ps={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ms(e,t,n,r,i,a){let o=new pn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new Ji(t,n):void 0}),s=new pn(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Zr;c.setAttribute(`position`,new zr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new zr([0,2,0,0,2,0],2));let l=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new z(c,l),d=new Qa(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},$t.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=ps[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var hs=new un,gs=new Ji(1,1),_s=new mn,vs=new hn,ys=new Ki,bs=[],xs=[],Ss=new Float32Array(16),Cs=new Float32Array(9),ws=new Float32Array(4);function Ts(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bs[i];if(a===void 0&&(a=new Float32Array(i),bs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Es(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ds(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Os(e,t){let n=xs[t];n===void 0&&(n=new Int32Array(t),xs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ks(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Es(n,t))return;e.uniform2fv(this.addr,t),Ds(n,t)}}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Es(n,t))return;e.uniform3fv(this.addr,t),Ds(n,t)}}function Ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Es(n,t))return;e.uniform4fv(this.addr,t),Ds(n,t)}}function Ns(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Es(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ds(n,t)}else{if(Es(n,r))return;ws.set(r),e.uniformMatrix2fv(this.addr,!1,ws),Ds(n,r)}}function Ps(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Es(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ds(n,t)}else{if(Es(n,r))return;Cs.set(r),e.uniformMatrix3fv(this.addr,!1,Cs),Ds(n,r)}}function Fs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Es(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ds(n,t)}else{if(Es(n,r))return;Ss.set(r),e.uniformMatrix4fv(this.addr,!1,Ss),Ds(n,r)}}function Is(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Es(n,t))return;e.uniform2iv(this.addr,t),Ds(n,t)}}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Es(n,t))return;e.uniform3iv(this.addr,t),Ds(n,t)}}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Es(n,t))return;e.uniform4iv(this.addr,t),Ds(n,t)}}function Bs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Es(n,t))return;e.uniform2uiv(this.addr,t),Ds(n,t)}}function Hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Es(n,t))return;e.uniform3uiv(this.addr,t),Ds(n,t)}}function Us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Es(n,t))return;e.uniform4uiv(this.addr,t),Ds(n,t)}}function Ws(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(gs.compareFunction=n.isReversedDepthBuffer()?518:515,a=gs):a=hs,n.setTexture2D(t||a,i)}function Gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vs,i)}function Ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ys,i)}function qs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_s,i)}function Js(e){switch(e){case 5126:return ks;case 35664:return As;case 35665:return js;case 35666:return Ms;case 35674:return Ns;case 35675:return Ps;case 35676:return Fs;case 5124:case 35670:return Is;case 35667:case 35671:return Ls;case 35668:case 35672:return Rs;case 35669:case 35673:return zs;case 5125:return Bs;case 36294:return Vs;case 36295:return Hs;case 36296:return Us;case 35678:case 36198:case 36298:case 36306:case 35682:return Ws;case 35679:case 36299:case 36307:return Gs;case 35680:case 36300:case 36308:case 36293:return Ks;case 36289:case 36303:case 36311:case 36292:return qs}}function Ys(e,t){e.uniform1fv(this.addr,t)}function Xs(e,t){let n=Ts(t,this.size,2);e.uniform2fv(this.addr,n)}function Zs(e,t){let n=Ts(t,this.size,3);e.uniform3fv(this.addr,n)}function Qs(e,t){let n=Ts(t,this.size,4);e.uniform4fv(this.addr,n)}function $s(e,t){let n=Ts(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ec(e,t){let n=Ts(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tc(e,t){let n=Ts(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nc(e,t){e.uniform1iv(this.addr,t)}function rc(e,t){e.uniform2iv(this.addr,t)}function ic(e,t){e.uniform3iv(this.addr,t)}function ac(e,t){e.uniform4iv(this.addr,t)}function oc(e,t){e.uniform1uiv(this.addr,t)}function sc(e,t){e.uniform2uiv(this.addr,t)}function cc(e,t){e.uniform3uiv(this.addr,t)}function lc(e,t){e.uniform4uiv(this.addr,t)}function uc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?gs:hs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vs,a[e])}function fc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ys,a[e])}function pc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_s,a[e])}function mc(e){switch(e){case 5126:return Ys;case 35664:return Xs;case 35665:return Zs;case 35666:return Qs;case 35674:return $s;case 35675:return ec;case 35676:return tc;case 5124:case 35670:return nc;case 35667:case 35671:return rc;case 35668:case 35672:return ic;case 35669:case 35673:return ac;case 5125:return oc;case 36294:return sc;case 36295:return cc;case 36296:return lc;case 35678:case 36198:case 36298:case 36306:case 35682:return uc;case 35679:case 36299:case 36307:return dc;case 35680:case 36300:case 36308:case 36293:return fc;case 36289:case 36303:case 36311:case 36292:return pc}}var hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Js(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mc(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function yc(e,t){e.seq.push(t),e.map[t.id]=t}function bc(e,t,n){let r=e.name,i=r.length;for(vc.lastIndex=0;;){let a=vc.exec(r),o=vc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yc(n,l===void 0?new hc(s,e,t):new gc(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new _c(s),yc(n,e)),n=e}}}var xc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cc=37297,wc=0;function Tc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ec=new Jt;function Dc(e){$t._getMatrix(Ec,$t.workingColorSpace,e);let t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(e)){case tt:return[t,`LinearTransferOETF`];case nt:return[t,`sRGBTransferOETF`];default:return M(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Oc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Tc(e.getShaderSource(t),r)}else return i}function kc(e,t){let n=Dc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Ac={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function jc(e,t){let n=Ac[t];return n===void 0?(M(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Mc=new F;function Nc(){return $t.getLuminanceCoefficients(Mc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Mc.x.toFixed(4)}, ${Mc.y.toFixed(4)}, ${Mc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Pc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Lc).join(`
`)}function Fc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ic(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lc(e){return e!==``}function Rc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(e){return e.replace(Bc,Uc)}var Hc=new Map;function Uc(e,t){let n=ko[t];if(n===void 0){let e=Hc.get(t);if(e!==void 0)n=ko[e],M(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Vc(n)}var Wc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(e){return e.replace(Wc,Kc)}function Kc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function qc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Jc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Yc(e){return Jc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xc={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Zc(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Xc[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Qc={302:`ENVMAP_MODE_REFRACTION`};function $c(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Qc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var el={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:el[e.combine]||`ENVMAP_BLENDING_NONE`}function nl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function rl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Yc(n),l=Zc(n),u=$c(n),d=tl(n),f=nl(n),p=Pc(n),m=Fc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lc).join(`
`),_.length>0&&(_+=`
`)):(g=[qc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Lc).join(`
`),_=[qc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ko.tonemapping_pars_fragment,n.toneMapping===0?``:jc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ko.colorspace_pars_fragment,kc(`linearToOutputTexel`,n.outputColorSpace),Nc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Lc).join(`
`)),o=Vc(o),o=Rc(o,n),o=zc(o,n),s=Vc(s),s=Rc(s,n),s=zc(s,n),o=Gc(o),s=Gc(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Sc(i,i.VERTEX_SHADER,y),S=Sc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Oc(i,x,`vertex`),n=Oc(i,S,`fragment`);mt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):M(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new xc(i,h),T=Ic(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Cc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var il=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ol(e),t.set(e,n)),n}},ol=class{constructor(e){this.id=il++,this.code=e,this.usedTimes=0}};function sl(e){return e===1030||e===37490||e===36285}function cl(e,t,n,r,i,a){let o=new Dn,s=new al,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&M(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let ee,te,D,O;if(C){let e=Ao[C];ee=e.vertexShader,te=e.fragmentShader}else{ee=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=h.isInstancedMesh===!0,ie=h.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,se=!!x,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.dispersion>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=ge&&!!i.anisotropyMap,Ce=_e&&!!i.clearcoatMap,we=_e&&!!i.clearcoatNormalMap,Te=_e&&!!i.clearcoatRoughnessMap,Ee=ye&&!!i.iridescenceMap,De=ye&&!!i.iridescenceThicknessMap,Oe=be&&!!i.sheenColorMap,ke=be&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=xe&&!!i.transmissionMap,Pe=xe&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,Le=i.alphaTest>0,Re=!!i.alphaHash,A=!!i.extensions,ze=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ze=e.toneMapping);let Be={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:te,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ie,batchingColor:ie&&h._colorsTexture!==null,instancing:k,instancingColor:k&&h.instanceColor!==null,instancingMorph:k&&h.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapCubeUVHeight:S,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&sl(i.normalMap.format),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:Se,clearcoat:_e,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,dispersion:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:be,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:xe,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Le,alphaHash:Re,combine:i.combine,mapUv:ae&&m(i.map.channel),aoMapUv:ce&&m(i.aoMap.channel),lightMapUv:le&&m(i.lightMap.channel),bumpMapUv:ue&&m(i.bumpMap.channel),normalMapUv:de&&m(i.normalMap.channel),displacementMapUv:fe&&m(i.displacementMap.channel),emissiveMapUv:pe&&m(i.emissiveMap.channel),metalnessMapUv:me&&m(i.metalnessMap.channel),roughnessMapUv:he&&m(i.roughnessMap.channel),anisotropyMapUv:Se&&m(i.anisotropyMap.channel),clearcoatMapUv:Ce&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&m(i.sheenRoughnessMap.channel),specularMapUv:Ae&&m(i.specularMap.channel),specularColorMapUv:je&&m(i.specularColorMap.channel),specularIntensityMapUv:Me&&m(i.specularIntensityMap.channel),transmissionMapUv:Ne&&m(i.transmissionMap.channel),thicknessMapUv:Pe&&m(i.thicknessMap.channel),alphaMapUv:Ie&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ae||Ie),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&$t.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&$t.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:A&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(A&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Ao[t];n=da.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new rl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ll(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ul(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||ul),r.length>1&&r.sort(t||dl),i.length>1&&i.sort(t||dl),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fl,e.set(t,[i])):n>=r.length?(i=new fl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ml(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new F,color:new L};break;case`SpotLight`:n={position:new F,direction:new F,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function hl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var gl=0;function _l(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vl(e){let t=new ml,n=hl(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new gn,o=new gn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(_l);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=gl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function yl(e){let t=new vl(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function bl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yl(e),t.set(n,[a])):r>=i.length?(a=new yl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sl=`uniform sampler2D shadow_pass;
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
}`,Cl=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],wl=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Tl=new gn,El=new F,Dl=new F;function Ol(e,t,n){let r=new Ri,i=new P,a=new P,o=new dn,s=new va,c=new ya,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:xl,fragmentShader:Sl}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Zr;g.setAttribute(`position`,new Ir(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new z(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(M(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){M(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){M(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pn(i.x,i.y,{format:ce,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ji(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ie,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new as(i.x),d.map.depthTexture=new Yi(i.x,C)):(d.map=new pn(i.x,i.y),d.map.depthTexture=new Ji(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ie,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}let v=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<v;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),El.setFromMatrixPosition(l.matrixWorld),e.position.copy(El),Dl.copy(e.position),Dl.add(Cl[t]),e.up.copy(wl[t]),e.lookAt(Dl),e.updateMatrixWorld(),n.makeTranslation(-El.x,-El.y,-El.z),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tl,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),S(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new pn(i.x,i.y,{format:ce,type:T})),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function kl(e,t){function n(){let t=!1,n=new dn,r=null,i=new dn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?me(e.DEPTH_TEST):he(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_t[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?me(e.STENCIL_TEST):he(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,ee=null,te=null,D=null,O=null,ne=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ie=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),k=ie>=2):(ie=parseFloat(/^WebGL (\d)/.exec(ae)[1]),k=ie>=1);let oe=null,se={},ce=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),ue=new dn().fromArray(ce),de=new dn().fromArray(le);function fe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let pe={};pe[e.TEXTURE_2D]=fe(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=fe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=fe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=fe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),me(e.DEPTH_TEST),o.setFunc(3),Ce(!1),we(1),me(e.CULL_FACE),xe(0);function me(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function he(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ge(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function _e(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ve(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let ye={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ye[103]=e.MIN,ye[104]=e.MAX;let be={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function xe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(he(e.BLEND),g=!1);return}if(g===!1&&(me(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:mt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:mt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:mt(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(ye[n],ye[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(be[r],be[i],be[o],be[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function Se(t,n){t.side===2?he(e.CULL_FACE):me(e.CULL_FACE);let r=t.side===1;n&&(r=!r),Ce(r),t.blending===1&&t.transparent===!1?xe(0):xe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ee(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):he(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function we(t){t===0?he(e.CULL_FACE):(me(e.CULL_FACE),t!==te&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),te=t}function Te(t){t!==D&&(k&&e.lineWidth(t),D=t)}function Ee(t,n,r){t?(me(e.POLYGON_OFFSET_FILL),(O!==n||ne!==r)&&(O=n,ne=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):he(e.POLYGON_OFFSET_FILL)}function De(t){t?me(e.SCISSOR_TEST):he(e.SCISSOR_TEST)}function Oe(t){t===void 0&&(t=e.TEXTURE0+re-1),oe!==t&&(e.activeTexture(t),oe=t)}function ke(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+re-1:oe);let i=se[r];i===void 0&&(i={type:void 0,texture:void 0},se[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||pe[t]),i.type=t,i.texture=n)}function Ae(){let t=se[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function je(){try{e.compressedTexImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Me(){try{e.compressedTexImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Ne(){try{e.texSubImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Pe(){try{e.texSubImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Fe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Ie(){try{e.compressedTexSubImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Le(){try{e.texStorage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Re(){try{e.texStorage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function A(){try{e.texImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function ze(){try{e.texImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Be(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ve(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function j(t){ue.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ue.copy(t))}function He(t){de.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),de.copy(t))}function Ue(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function We(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},oe=null,se={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,ee=null,te=null,D=null,O=null,ne=null,ue.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:me,disable:he,bindFramebuffer:ge,drawBuffers:_e,useProgram:ve,setBlending:xe,setMaterial:Se,setFlipSided:Ce,setCullFace:we,setLineWidth:Te,setPolygonOffset:Ee,setScissorTest:De,activeTexture:Oe,bindTexture:ke,unbindTexture:Ae,compressedTexImage2D:je,compressedTexImage3D:Me,texImage2D:A,texImage3D:ze,pixelStorei:Ve,getParameter:Be,updateUBOMapping:Ue,uniformBlockBinding:We,texStorage2D:Le,texStorage3D:Re,texSubImage2D:Ne,texSubImage3D:Pe,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ie,scissor:j,viewport:He,reset:Ge}}function Al(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):lt(`canvas`)}function T(e,t,n){let r=1,i=Be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),M(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&M(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function E(e){return e.generateMipmaps}function ee(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];M(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||M(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tt:$t.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,M(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),ie(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),se(t)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function se(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let ce=0;function le(){ce=0}function ue(){return ce}function de(e){ce=e}function fe(){let e=ce;return e>=i.maxTextures&&M(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e}function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,i){let a=r.get(t);if(t.isVideoTexture&&A(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)M(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)M(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Te(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Te(a,t,i);return}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function ge(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Te(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function _e(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){Ee(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ve={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ye={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},be={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function xe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&M(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ve[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ve[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ve[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ye[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ye[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,be[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=pe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function Ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function we(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=Ce(n.start,r.width,4),c=Ce(t.start,r.width,4);n.start<=i+1&&a===c&&Ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Te(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=$t.getPrimaries($t.workingColorSpace),r=o.colorSpace===``?null:$t.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=ze(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);xe(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=ne(o,t);if(o.isDepthTexture)p=O(o.format===ae,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture)if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&we(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023)if(r!==null)if(g){if(v)if(o.layerUpdates.size>0){let t=To(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0);else M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data)}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}else if(o.isDataArrayTexture)if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v)if(o.layerUpdates.size>0){let i=To(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_)if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Be(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Be(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);E(o)&&ee(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ee(t,o,s){if(o.image.length!==6)return;let c=Se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=$t.getPrimaries($t.workingColorSpace),r=o.colorSpace===``?null:$t.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ze(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=D(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=ne(o,h);xe(e.TEXTURE_CUBE_MAP,o);let C;if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&ee(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function De(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Re(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Re(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,c,l,o.normalized,o.colorSpace);Re(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,re)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),xe(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else me(i.depthTexture,0);let u=l.__webglTexture,d=Le(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Re(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Re(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer)if(a)for(let e=0;e<6;e++)ke(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ke(i.__webglFramebuffer[0],t,0):ke(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function je(t,n,i){let a=r.get(t);n!==void 0&&De(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ae(t)}function Me(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Re(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),xe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)De(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else De(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&ee(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),xe(c,a),De(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),xe(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)De(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else De(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&ee(r),n.unbindTexture()}t.depthBuffer&&Ae(t)}function Ne(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=te(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}}let Pe=[],Fe=[];function Ie(t){if(t.samples>0){if(Re(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Pe.length=0,Fe.length=0,Pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Pe.push(l),Fe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Le(e){return Math.min(i.maxSamples,e.samples)}function Re(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function A(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ze(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&($t.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&M(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):mt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=fe,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=de,this.setTexture2D=me,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=_e,this.rebindTextures=je,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Re,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function jl(e,t){function n(n,r=``){let i,a=$t.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ml=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nl=`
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

}`,Pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ma({vertexShader:Ml,fragmentShader:Nl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends vt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Pl,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new P,T=null,E=new Ya;E.viewport=new dn;let ee=new Ya;ee.viewport=new dn;let D=[E,ee],O=new io,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Gn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Gn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Gn,x[e]=t),t.getHandSpace()};function oe(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ne=null,re=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ae:ie,a=_.stencil?te:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new pn(d.textureWidth,d.textureHeight,{format:k,type:v,depthTexture:new Ji(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new pn(f.framebufferWidth,f.framebufferHeight,{format:k,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let le=new F,ue=new F;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=ee.near=E.near=t,O.far=ee.far=E.far=n,(ne!==O.near||re!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ne=O.near,re=O.far),O.layers.mask=e.layers.mask|6,E.layers.mask=O.layers.mask&-5,ee.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;fe(O,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(O,E,ee):O.projectionMatrix.copy(E.projectionMatrix),pe(e,O,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=St*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let me=null;function he(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=D[n];o===void 0&&(o=new Ya,o.layers.enable(n),o.viewport=new dn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Xi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ge=new Do;ge.setAnimationLoop(he),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},Il=new gn,Ll=new Jt;Ll.set(-1,0,0,0,1,0,0,0,1);function Rl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ua(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Il.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ll),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zl(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return mt(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?M(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):M(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Bl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vl=null;function Hl(){return Vl===null&&(Vl=new xi(Bl,16,16,ce,T),Vl.name=`DFG_LUT`,Vl.minFilter=h,Vl.magFilter=h,Vl.wrapS=u,Vl.wrapT=u,Vl.generateMipmaps=!1,Vl.needsUpdate=!0),Vl}var Ul=class{constructor(e={}){let{canvas:t=ut(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ue,le,se]),g=new Set([v,C,x,te,E,ee]),y=new Uint32Array(4),b=new Int32Array(4),S=new F,w=null,D=null,O=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,ie=!1,ae=null,oe=null,ce=null,de=null;this._outputColorSpace=$e;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new dn,ve=new dn,ye=null,be=new L(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,De=new dn(0,0,Se,Ce),Oe=new dn(0,0,Se,Ce),ke=!1,Ae=new Ri,je=!1,Me=!1,Ne=new gn,Pe=new F,Fe=new dn,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return me===null?we:1}let A=n;function ze(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),A===null){let t=`webgl2`;if(A=ze(t,e),A===null)throw ze(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw mt(`WebGLRenderer: `+e.message),e}let Be,Ve,j,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,et,tt,nt,rt,it,at,st,ct,lt;function dt(){Be=new ss(A),Be.init(),st=new jl(A,Be),Ve=new Lo(A,Be,e,st),j=new kl(A,Be),Ve.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),oe=A.createFramebuffer(),ce=A.createFramebuffer(),de=A.createFramebuffer(),He=new us(A),Ue=new ll,We=new Al(A,Be,j,Ue,Ve,st,He),Ge=new os(k),Ke=new Oo(A),ct=new Fo(A,Ke),qe=new cs(A,Ke,He,ct),Je=new fs(A,qe,Ke,ct,He),rt=new ds(A,Ve,We),et=new Ro(Ue),Ye=new cl(k,Ge,Be,Ve,ct,et),Xe=new Rl(k,Ue),Ze=new pl,Qe=new bl(Be),nt=new Po(k,Ge,j,Je,p,s),tt=new Ol(k,Je,Ve),lt=new zl(A,He,Ve,j),it=new Io(A,Be,He),at=new ls(A,Be,He),He.programs=Ye.programs,k.capabilities=Ve,k.extensions=Be,k.properties=Ue,k.renderLists=Ze,k.shadowMap=tt,k.state=j,k.info=He}dt(),m!==1009&&(re=new ms(m,t.width,t.height,o,r,i));let pt=new Fl(k,A);this.xr=pt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){if(pt.isPresenting){M(`WebGLRenderer: Can't change size while VR device is presenting.`);return}Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){mt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){M(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(De)},this.setViewport=function(e,t,n,r){e.isVector4?De.set(e.x,e.y,e.z,e.w):De.set(e,t,n,r),j.viewport(_e.copy(De).multiplyScalar(we).round())},this.getScissor=function(e){return e.copy(Oe)},this.setScissor=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),j.scissor(ve.copy(Oe).multiplyScalar(we).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(e){j.setScissorTest(ke=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=h.has(t)}if(e){let e=me.texture.type,t=g.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,A.clearBufferuiv(A.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,A.clearBufferiv(A.COLOR,0,b))}else r|=A.COLOR_BUFFER_BIT}t&&(r|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&A.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),nt.dispose(),Ze.dispose(),Qe.dispose(),Ue.dispose(),Ge.dispose(),Je.dispose(),ct.dispose(),lt.dispose(),Ye.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,Tt),pt.removeEventListener(`sessionend`,Et),Dt.stop()};function ht(e){e.preventDefault(),ft(`WebGLRenderer: Context Lost.`),ie=!0}function _t(){ft(`WebGLRenderer: Context Restored.`),ie=!1;let e=He.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;dt(),He.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function vt(e){mt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),bt(t)}function bt(e){xt(e),Ue.remove(e)}function xt(e){let t=Ue.get(e).programs;t!==void 0&&(t.forEach(function(e){Ye.releaseProgram(e)}),e.isShaderMaterial&&Ye.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ie);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Lt(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=qe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=Ke.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(j.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(A.LINES)):g.setMode(A.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*Re()),i.isLineSegments?g.setMode(A.LINES):i.isLineLoop?g.setMode(A.LINE_LOOP):g.setMode(A.LINE_STRIP)}else i.isPoints?g.setMode(A.POINTS):i.isSprite&&g.setMode(A.TRIANGLES);if(i.isBatchedMesh)if(Be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ke.get(c).bytesPerElement:1,o=Ue.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(A,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Nt(e,t,n),e.side=0,e.needsUpdate=!0,Nt(e,t,n),e.side=2):Nt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),D=Qe.get(n),D.init(t),ne.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];St(a,n,e),r.add(a)}else St(t,n,e),r.add(t)}),D=ne.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){Ue.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(e){Ct&&Ct(e)}function Tt(){Dt.stop()}function Et(){Dt.start()}let Dt=new Do;Dt.setAnimationLoop(wt),typeof self<`u`&&Dt.setContext(self),this.setAnimationLoop=function(e){Ct=e,pt.setAnimationLoop(e),e===null?Dt.stop():Dt.start()},pt.addEventListener(`sessionstart`,Tt),pt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){mt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=re!==null&&(me===null||n)&&re.begin(k,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,me),D=Qe.get(e,ne.length),D.init(t),D.state.textureUnits=We.getTextureUnits(),ne.push(D),Ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ae.setFromProjectionMatrix(Ne,ot,t.reversedDepth),Me=this.localClippingEnabled,je=et.init(this.clippingPlanes,Me),w=Ze.get(e,O.length),w.init(),O.push(w),pt.enabled===!0&&pt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&Ot(e,t,-1/0,k.sortObjects)}Ot(e,t,0,k.sortObjects),w.finish(),k.sortObjects===!0&&w.sort(Te,Ee,t.reversedDepth),Le=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Le&&nt.addToRenderList(w,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),je===!0&&et.beginShadows();let i=D.state.shadowsArray;if(tt.render(i,e,t),je===!0&&et.endShadows(),(r&&re.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];At(n,r,e,a)}Le&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];kt(w,e,n,n.viewport)}}else r.length>0&&At(n,r,e,t),Le&&nt.render(e),kt(w,e,t)}me!==null&&pe===0&&(We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me)),r&&re.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),ct.resetDefaultState(),he=-1,ge=null,ne.pop(),ne.length>0?(D=ne[ne.length-1],We.setTextureUnits(D.state.textureUnits),je===!0&&et.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,O.pop(),w=O.length>0?O[O.length-1]:null,ae!==null&&ae.renderEnd()};function Ot(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)D.pushLightProbeGrid(e);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||Ae.intersectsSprite(e)){r&&Fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ne);let t=Je.update(e),i=e.material;i.visible&&w.push(e,t,i,n,Fe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||Ae.intersectsObject(e))){let t=Je.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Fe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Fe.copy(e.boundingSphere.center)),Fe.applyMatrix4(e.matrixWorld).applyMatrix4(Ne)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&w.push(e,t,s,n,Fe.z,o)}}else i.visible&&w.push(e,t,i,n,Fe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ot(i[e],t,n,r)}function kt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),je===!0&&et.setGlobalState(k.clippingPlanes,n),r&&j.viewport(_e.copy(r)),i.length>0&&jt(i,t,n),a.length>0&&jt(a,t,n),o.length>0&&jt(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function At(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=Be.has(`EXT_color_buffer_half_float`)||Be.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new pn(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(be),xe=k.getClearAlpha(),xe<1&&k.setClearColor(16777215,.5),k.clear(),Le&&nt.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),je===!0&&et.setGlobalState(k.clippingPlanes,r),jt(e,n,r),We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a),Be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Mt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(be,xe),d!==void 0&&(r.viewport=d),k.toneMapping=u}function jt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Mt(o,t,n,s,l,c)}}function Mt(e,t,n,r,i,a){e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Nt(e,t,n){t.isScene!==!0&&(t=Ie);let r=Ue.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=Ye.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=Ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ge.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ft(e,s),d}else s.uniforms=Ye.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,k),d=Ye.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),Ft(e,s),r.needsLights=zt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=D.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ft(e,t){let n=Ue.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function It(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];S.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(S))return n}return null}function Lt(e,t,n,r,i){t.isScene!==!0&&(t=Ie),We.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=me===null?k.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:$t.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ge.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ue.get(r),y=D.state.lights;if(je===!0&&(Me===!0||e!==ge)){let t=e===ge&&r.id===he;et.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=D.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Nt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(j.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==he&&(he=r.id,C=!0),v.needsLights){let e=It(D.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ge!==e){j.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(A,`projectionMatrix`,e.projectionMatrix),T.setValue(A,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(A,Pe.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&T.setValue(A,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(A,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(A,`directionalShadowMap`,y.state.directionalShadowMap,We),y.state.spotShadowMap.length>0&&T.setValue(A,`spotShadowMap`,y.state.spotShadowMap,We),y.state.pointShadowMap.length>0&&T.setValue(A,`pointShadowMap`,y.state.pointShadowMap,We)),i.isSkinnedMesh){T.setOptional(A,i,`bindMatrix`),T.setOptional(A,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(A,`boneTexture`,e.boneTexture,We))}i.isBatchedMesh&&(T.setOptional(A,i,`batchingTexture`),T.setValue(A,`batchingTexture`,i._matricesTexture,We),T.setOptional(A,i,`batchingIdTexture`),T.setValue(A,`batchingIdTexture`,i._indirectTexture,We),T.setOptional(A,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(A,`batchingColorTexture`,i._colorsTexture,We));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&rt.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(A,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Hl()),C){if(T.setValue(A,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&Rt(E,w),a&&r.fog===!0&&Xe.refreshFogUniforms(E,a),Xe.refreshMaterialUniforms(E,r,we,Ce,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}xc.upload(A,Pt(v),E,We)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xc.upload(A,Pt(v),E,We),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(A,`center`,i.center),T.setValue(A,`modelViewMatrix`,i.modelViewMatrix),T.setValue(A,`normalMatrix`,i.normalMatrix),T.setValue(A,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,x),lt.bind(n,x)}}return x}function Rt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function zt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=Ue.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ue.get(e.texture).__webglTexture=t,Ue.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ue.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=Ue.get(e);if(o.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(A.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,j.viewport(_e),j.scissor(ve),j.setScissorTest(ye),he=-1;return}else if(o.__webglFramebuffer===void 0)We.setupRenderTarget(e);else if(o.__hasExternalTextures)We.rebindTextures(e,Ue.get(e.texture).__webglTexture,Ue.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ue.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);We.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ue.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&We.useMultisampledRTT(e)===!1?Ue.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(De).multiplyScalar(we).floor(),ve.copy(Oe).multiplyScalar(we).floor(),ye=ke;if(n!==0&&(r=oe),j.bindFramebuffer(A.FRAMEBUFFER,r)&&j.drawBuffers(e,r),j.viewport(_e),j.scissor(ve),j.setScissorTest(ye),i){let r=Ue.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ue.get(e.textures[t]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ue.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){j.bindFramebuffer(A.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),!Ve.textureFormatReadable(c)){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ve.textureTypeReadable(l)){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&A.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{let e=me===null?null:Ue.get(me).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(A.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),!Ve.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ve.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.bufferData(A.PIXEL_PACK_BUFFER,a.byteLength,A.STREAM_READ),A.readPixels(t,n,r,i,st.convert(l),st.convert(u),0);let f=me===null?null:Ue.get(me).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,f);let p=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await gt(A,p,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,a),A.deleteBuffer(d),A.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;We.setTexture2D(e,0),A.copyTexSubImage2D(A.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(We.setTexture3D(t,0),v=A.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(We.setTexture2DArray(t,0),v=A.TEXTURE_2D_ARRAY):(We.setTexture2D(t,0),v=A.TEXTURE_2D),j.activeTexture(A.TEXTURE0),j.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,t.flipY),j.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),j.pixelStorei(A.UNPACK_ALIGNMENT,t.unpackAlignment);let y=j.getParameter(A.UNPACK_ROW_LENGTH),b=j.getParameter(A.UNPACK_IMAGE_HEIGHT),x=j.getParameter(A.UNPACK_SKIP_PIXELS),S=j.getParameter(A.UNPACK_SKIP_ROWS),C=j.getParameter(A.UNPACK_SKIP_IMAGES);j.pixelStorei(A.UNPACK_ROW_LENGTH,h.width),j.pixelStorei(A.UNPACK_IMAGE_HEIGHT,h.height),j.pixelStorei(A.UNPACK_SKIP_PIXELS,l),j.pixelStorei(A.UNPACK_SKIP_ROWS,u),j.pixelStorei(A.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ue.get(e),r=Ue.get(t),h=Ue.get(n.__renderTarget),g=Ue.get(r.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,h.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ue.get(e).__webglTexture,i,d+n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ue.get(t).__webglTexture,a,m+n)),A.blitFramebuffer(l,u,o,s,f,p,o,s,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ue.has(e)){let n=Ue.get(e),r=Ue.get(t);j.bindFramebuffer(A.READ_FRAMEBUFFER,ce),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n.__webglTexture,i),T?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,r.__webglTexture,a),i===0?T?A.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):A.copyTexSubImage2D(v,a,f,p,l,u,o,s):A.blitFramebuffer(l,u,o,s,f,p,o,s,A.COLOR_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?A.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h);j.pixelStorei(A.UNPACK_ROW_LENGTH,y),j.pixelStorei(A.UNPACK_IMAGE_HEIGHT,b),j.pixelStorei(A.UNPACK_SKIP_PIXELS,x),j.pixelStorei(A.UNPACK_SKIP_ROWS,S),j.pixelStorei(A.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&A.generateMipmap(v),j.unbindTexture()},this.initRenderTarget=function(e){Ue.get(e).__webglFramebuffer===void 0&&We.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?We.setTextureCube(e,0):e.isData3DTexture?We.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?We.setTexture2DArray(e,0):We.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,j.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ot}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(e),t.unpackColorSpace=$t._getUnpackColorSpace()}},V=function(e){return e[e.Air=0]=`Air`,e[e.Road=1]=`Road`,e[e.Sidewalk=2]=`Sidewalk`,e[e.Grass=3]=`Grass`,e[e.Water=4]=`Water`,e[e.Dirt=5]=`Dirt`,e[e.WallGray=6]=`WallGray`,e[e.WallTan=7]=`WallTan`,e[e.WallBrick=8]=`WallBrick`,e[e.Window=9]=`Window`,e[e.WindowLit=10]=`WindowLit`,e[e.Glass=11]=`Glass`,e[e.Roof=12]=`Roof`,e[e.Trunk=13]=`Trunk`,e[e.Leaves=14]=`Leaves`,e[e.Red=15]=`Red`,e[e.White=16]=`White`,e[e.NeonPink=17]=`NeonPink`,e[e.NeonCyan=18]=`NeonCyan`,e[e.Sand=19]=`Sand`,e[e.Plaza=20]=`Plaza`,e[e.RoadLine=21]=`RoadLine`,e[e.Yellow=22]=`Yellow`,e[e.Flower=23]=`Flower`,e[e.Sakura=24]=`Sakura`,e[e.SakuraTrunk=25]=`SakuraTrunk`,e[e.Wood=26]=`Wood`,e[e.TempleRoof=27]=`TempleRoof`,e[e.Gold=28]=`Gold`,e[e.BridgeDeck=29]=`BridgeDeck`,e[e.Lantern=30]=`Lantern`,e[e.Puddle=31]=`Puddle`,e[e.LightRed=32]=`LightRed`,e[e.LightAmber=33]=`LightAmber`,e[e.LightGreen=34]=`LightGreen`,e[e.Pole=35]=`Pole`,e[e.Stone=36]=`Stone`,e[e.Snow=37]=`Snow`,e[e.Deck=38]=`Deck`,e[e.Crate=39]=`Crate`,e[e.CrateB=40]=`CrateB`,e[e.Steel=41]=`Steel`,e[e.RoofTile=42]=`RoofTile`,e[e.RoofTileB=43]=`RoofTileB`,e[e.BlockWall=44]=`BlockWall`,e[e.Tarmac=45]=`Tarmac`,e[e.Mint=46]=`Mint`,e[e.Lilac=47]=`Lilac`,e[e.Rose=48]=`Rose`,e[e.Aqua=49]=`Aqua`,e[e.Marine=50]=`Marine`,e[e.Citrus=51]=`Citrus`,e[e.Lime=52]=`Lime`,e[e.Shop=53]=`Shop`,e[e.Awning=54]=`Awning`,e[e.Shade=55]=`Shade`,e[e.Fan=56]=`Fan`,e[e.Shutter=57]=`Shutter`,e[e.Vending=58]=`Vending`,e[e.LaneNS=59]=`LaneNS`,e[e.LaneEW=60]=`LaneEW`,e[e.Hangar=61]=`Hangar`,e[e.Realty=62]=`Realty`,e[e.Electronics=63]=`Electronics`,e[e.Bank=64]=`Bank`,e[e.Pharmacy=65]=`Pharmacy`,e[e.Hotel=66]=`Hotel`,e[e.Karaoke=67]=`Karaoke`,e[e.Dentist=68]=`Dentist`,e[e.Izakaya=69]=`Izakaya`,e}({}),H=[];H[1]=6449024,H[2]=15984078,H[3]=10607200,H[4]=630737,H[5]=12880995,H[6]=16774886,H[7]=16767634,H[8]=16751497,H[9]=6393012,H[10]=9159900,H[11]=5687787,H[12]=12436694,H[13]=10775366,H[14]=3979891,H[15]=16730691,H[16]=16777215,H[17]=16742811,H[18]=4254947,H[19]=16768913,H[20]=15721950,H[21]=16448253,H[22]=16764217,H[23]=16301272,H[24]=16752328,H[25]=10255736,H[26]=14203026,H[27]=16738378,H[28]=15978362,H[29]=16402749,H[30]=16767400,H[32]=16734802,H[33]=16761935,H[34]=6088314,H[35]=5988464,H[36]=9931666,H[37]=16449023,H[38]=12888194,H[39]=16738370,H[40]=3191772,H[41]=7571360,H[31]=3767976,H[42]=4555188,H[43]=14964816,H[44]=14473423,H[45]=15711121,H[46]=8776648,H[47]=13088511,H[48]=16756688,H[49]=7462386,H[50]=1472940,H[51]=16748071,H[52]=9230663,H[53]=16448255,H[54]=16339528,H[55]=1624763,H[56]=14872052,H[57]=11847385,H[58]=16777215,H[59]=6449024,H[60]=6449024,H[61]=16777215,H[62]=16777215,H[63]=16777215,H[64]=16777215,H[65]=16777215,H[66]=16777215,H[67]=16777215,H[68]=16777215,H[69]=16777215;function Wl(e){return e===14||e===24||e===52}function Gl(e){return Wl(e)||e===13||e===25}function Kl(e){return e===35||e===44||e===30||e===58||e===18||ql(e)||e===23}function ql(e){return e===54||e===55}function Jl(e){return e!==0&&e!==4&&e!==31}var Yl=new Set([6,7,8,9,10,12,13,14,24,25,26,27,15,16,22,46,47,48,49,50,51,52,53,54,55,58,61,62,63,64,65,66,67,68,69,42,43]);function Xl(e){return Yl.has(e)}function Zl(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Ql(e,t,n){let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,2246822519);return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296}function $l(e){return e*e*(3-2*e)}function eu(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=Zl(n,r),s=Zl(n+1,r),c=Zl(n,r+1),l=Zl(n+1,r+1),u=$l(i),d=$l(a);return o+(s-o)*u+(c-o)*d+(o-s-c+l)*u*d}function tu(e,t,n=3){let r=0,i=.5,a=1,o=0;for(let s=0;s<n;s++)r+=eu(e*a,t*a)*i,o+=i,i*=.5,a*=2.07;return r/o}var nu=-230,ru=190,iu=205,au=34,ou=54;function U(e,t){return(e%t+t)%t}var su=[{x:255,z:55,name:`EAST WARD`},{x:-155,z:150,name:`SOUTH WARD`},{x:65,z:-110,name:`RIVERSIDE`},{x:-30,z:-250,name:`NORTH GATE`},{x:-200,z:-30,name:`WEST RIDGE`}],cu={x:0,z:0},lu={x:520,z:-560},uu=820;function du(e,t){let n=Math.hypot(e-lu.x,t-lu.z);return Math.max(0,Math.min(1,1-n/uu))**1.6}function fu(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.max(r,i),o=Math.min(r,i);for(let e=1;e<=62;e++){let t=2+Math.round(12*(1-e/62)**2);if(a<=1&&n(e,V.Marine),a<=t&&a>=t-1){let r=2+Math.round(12*(1-(e-1)/62)**2),i=Math.round(Math.abs(e%12-6)*t/6),a=Math.round(Math.abs((e-1)%12-6)*r/6),s=o>=Math.min(i,a)&&o<=Math.max(i,a);(o>=t-2||e%6==0||s)&&n(e,e>=37&&e<42?V.White:V.Red)}e>=23&&e<=28&&a<=9&&n(e,e===23||e===28?V.Red:e===25||e===26?V.Glass:V.White),e>=45&&e<=48&&a<=5&&n(e,e===47?V.WindowLit:V.White),e===62&&a<=2&&n(e,V.White)}if(a===0){for(let e=63;e<=74;e++)n(e,e%6<3?V.Red:V.White);n(75,V.LightRed)}}function pu(e,t,n){let r=Math.sqrt(e*e+t*t);for(let i=1;i<=78;i++){let a=7.2*(1-i/78)+2.2;Math.abs(r-a)<.75&&(i%2==0||U(e*3+t*5+i,3)!==0)&&n(i,Ql(e,i,t)<.25?V.Glass:V.White),i>=34&&i<=37&&r<=a+2&&n(i,V.White),i>=62&&i<=64&&r<=a+1.5&&n(i,V.NeonCyan)}if(e===0&&t===0)for(let e=78;e<=92;e++)n(e,V.White)}function mu(e,t,n){for(let r=-1;r<=1;r++){let i=r*10;if(t===0&&(e===i-3||e===i+3))for(let e=1;e<=7;e++)n(e,V.Red);t===0&&e>=i-4&&e<=i+4&&n(8,V.Red),t===0&&e>=i-5&&e<=i+5&&n(9,V.Red)}}function hu(e,t,n){let r=Math.abs(e),i=Math.abs(t);r<=9&&i<=9&&n(1,V.Sidewalk),r<=8&&i<=8&&n(2,V.Wood);let a=3;for(let e=0;e<5;e++){let t=5-e*.6,o=t+1.6;for(let e=0;e<3;e++)if(r<=t&&i<=t){let o=r>=t-1||i>=t-1;n(a+e,o?V.Red:V.White)}a+=3,r<=o&&i<=o&&n(a,V.TempleRoof),r<=o&&i<=o&&(r>=o-1||i>=o-1)&&n(a+1,V.TempleRoof),a+=1}if(e===0&&t===0)for(let e=0;e<6;e++)n(a+e,V.Gold)}function gu(e,t,n){let r=Math.abs(e),i=Math.abs(t);if(r<=11&&i<=11&&n(1,V.Sidewalk),r<=9&&i<=9&&n(2,V.Sidewalk),t>=8&&t<=9){if(e===-3||e===3)for(let e=3;e<=8;e++)n(e,V.Red);r<=4&&n(9,V.Red),r<=5&&n(10,V.Red)}if(r<=6&&i<=5)for(let a=3;a<=7;a++){let o=(r===6||i===5)&&U(e+t,3)===0;n(a,o?V.Red:V.Wood)}if(r<=8&&i<=7&&n(8,V.TempleRoof),r<=7&&i<=6&&n(9,V.TempleRoof),r<=5&&i<=4&&n(10,V.TempleRoof),i<=1&&r<=4&&n(11,V.Gold),(e===-7||e===7)&&t===6){for(let e=3;e<=4;e++)n(e,V.Sidewalk);n(5,V.Lantern),n(6,V.Sidewalk)}}function _u(e,t,n){let r=Math.abs(e),i=Math.abs(t);for(let e=1;e<=6;e++){let t=13-e;r<=t&&i<=t&&n(e,V.Sidewalk)}let a=7;for(let e=0;e<3;e++){let t=8-e*2;for(let e=0;e<4;e++)if(r<=t&&i<=t){let o=r>=t-1||i>=t-1;n(a+e,o?V.White:V.WallGray)}a+=4;let o=t+1.5;r<=o&&i<=o&&n(a,V.TempleRoof),a+=1}r<=1&&i<=1&&(n(a,V.Gold),n(a+1,V.Gold))}function vu(e,t,n){let r=Math.abs(e),i=Math.abs(t);if(!(i>4)){if(n(10,i===4?V.BridgeDeck:V.Steel),n(15,i===4?V.BridgeDeck:i===0&&U(e,6)<3?V.LaneEW:V.Road),i===4){n(11,V.White),n(16,e%6==0?V.Lantern:V.White);let t=e=>e<=11?Math.round(19+13*(e/11)**2):Math.max(16,32-2*(e-11)),i=t(r),a=r%3==0?16:Math.min(i,t(r<11?r-1:r+1));for(let e=a;e<=i;e++)n(e,e===i?V.BridgeDeck:V.Citrus)}if(r===11||r===10)if(i>=3){for(let e=1;e<=33;e++)n(e,e<5?V.WallGray:V.BridgeDeck);r===11&&i===4&&n(34,V.LightRed)}else for(let e of[8,9,14,23,29,30,32])n(e,V.BridgeDeck);if(r===24&&i>=3)for(let e=1;e<15;e++)n(e,V.WallGray)}}function yu(e,t,n){let r=Math.abs(e),i=Math.abs(t);r>13||i>3||r+i>14||(n(1,V.Red),n(2,V.Marine),n(3,V.White),i===3&&r<=11&&n(4,V.Yellow),r<=8&&i<=2&&(n(4,V.White),n(5,e%3?V.Window:V.White),n(6,V.White),e>=4&&(n(7,V.Glass),n(8,V.White)),e>=-6&&e<=-4&&i<=1&&(n(7,V.Red),n(8,V.Red),n(9,V.Pole)),e===6&&!i&&(n(9,V.Pole),n(10,V.Lantern))))}function bu(e,t,n){let r=Math.hypot(e,t);if(!(r>11)&&(n(1,V.Sand),!(r>9)&&(n(2,V.Stone),n(3,V.Grass),r<=3))){for(let e=4;e<=22;e++)(e<11||r<=2.3)&&n(e,e%8<4?V.Red:V.White);n(23,V.Marine),r<=2.3&&(n(24,V.Lantern),n(25,V.Lantern),n(26,V.Red),r<1.5&&n(27,V.Red))}}function xu(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=ou;for(let e=0;e<=a;e++)r<=12&&i<=12&&n(e,e===a?V.Sidewalk:V.Stone);if(r<=2&&t>6)for(let e=0;e<=a;e++)n(e,V.Stone);if(t===7&&(e===-3||e===3))for(let e=1;e<=5;e++)n(a+e,V.Red);t===7&&r<=4&&n(60,V.Red);let o=55;for(let e=0;e<3;e++){let t=4.5-e*.8;for(let e=0;e<3;e++)r<=t&&i<=t&&n(o+e,r>=t-1||i>=t-1?V.Red:V.White);o+=3;let a=t+1.5;r<=a&&i<=a&&n(o,V.TempleRoof),o+=1}if(e===0&&t===0)for(let e=0;e<5;e++)n(o+e,V.Gold);(e===-8||e===8)&&i<=1&&(n(55,V.Stone),n(56,V.Lantern))}function Su(e,t,n){let r=Math.abs(e),i=Math.abs(t);if(r<=11&&i<=11){let a=i<=9&&U(e,2)===0&&r>5||r<=9&&U(t,2)===0&&i>5,o=Math.abs(r-i)<=1&&U(e+t,2)===0;n(0,a||o?V.RoadLine:V.Road);return}if(r>=14&&r<=22&&i>=14&&i<=22){let a=22+(e>0?10:0)+(t<0?6:0),o=r===14||r===22||i===14||i===22,s=V.Hotel+ +(e>0)+(t>0?2:0);for(let e=1;e<=a;e++)o?r===14&&i===14&&e>=4&&e<=9?n(e,s):e<=2?n(e,V.Shop):e===3?n(e,V.Marine):n(e,e%4==1?V.WallGray:V.Window):n(e,V.WallGray);n(a+1,V.Roof),r===18&&i===18&&(n(a+2,V.Fan),n(a+3,V.LightRed))}let a=e+15,o=t-15,s=Math.sqrt(a*a+o*o);if(s>6&&s<8.5){for(let e=1;e<=26;e++)n(e,e%5==0?V.White:V.Glass);n(27,V.White)}}function Cu(e,t,n){let r=Math.abs(e);if(t>=15&&t<=17){if(r===6)for(let e=1;e<=11;e++)n(e,V.Red);if(r<=7&&(n(12,V.Red),n(13,V.TempleRoof)),r<=8&&n(14,V.TempleRoof),r<=2&&t===16)for(let e=5;e<=9;e++)n(e,r<=1?V.Red:V.Lantern)}if(t>-2&&t<15&&r<=5){if(n(0,V.Sidewalk),r===5){for(let e=1;e<=4;e++)n(e,V.Wood);n(5,V.TempleRoof)}r===4&&U(t,3)===0&&n(4,V.Lantern)}if(r<=10&&t>=-12&&t<=-3){n(1,V.Sidewalk),n(2,V.Wood);let e=r===10||t===-12||t===-3;for(let t=3;t<=9;t++)n(t,e?V.Red:V.White);n(10,V.TempleRoof),r<=9&&t>=-11&&t<=-4&&n(11,V.TempleRoof),r<=6&&t>=-9&&t<=-6&&n(12,V.TempleRoof),r<=1&&t>=-9&&t<=-6&&n(13,V.Gold)}let i=e+14,a=t+4,o=Math.abs(i),s=Math.abs(a);if(o<=6&&s<=6){let e=1;for(let t=0;t<5;t++){let r=3.4-t*.4;for(let t=0;t<3;t++)o<=r&&s<=r&&n(e+t,o>=r-1||s>=r-1?V.Red:V.White);e+=3;let i=r+1.6;o<=i&&s<=i&&n(e,V.TempleRoof),e+=1}if(o===0&&s===0)for(let t=0;t<5;t++)n(e+t,V.Gold)}}function wu(e,t,n){let r=Math.abs(e),i=Math.abs(t);if(r<=20&&i<=6){let t=i===6||r===20;for(let r=1;r<=9;r++)n(r,r===4||r===8?V.White:t&&U(e+r,3)===0?V.Window:V.WallBrick);n(10,V.Roof)}for(let r of[-14,0,14]){let i=e-r,a=Math.sqrt(i*i+t*t),o=r===0?7:5.5;if(a<=o){let e=Math.round(Math.sqrt(Math.max(0,o*o-a*a)));for(let t=10;t<=10+e;t++)n(t,t===10+e?V.Roof:V.WallBrick);a<1&&n(11+e,V.Gold)}}}function Tu(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.hypot(e,t);if(a<=13){n(0,a>12?V.Red:a>11?V.White:a>10?V.Citrus:r<=1&&i<=5||i<=1&&r<=5||Math.abs(a-7.5)<.65?V.RoadLine:V.Marine),a>12&&(r===0||i===0||r===9&&i===9)&&n(1,V.Lantern);return}if(t>=-29&&t<=-15&&r<=15){let i=U(t+15,4)===0,a=r<9?16:r<13?15:14;n(0,r===9||r===11?V.Yellow:V.Roof);for(let o=1;o<a;o++){if(r===15||t===-29){let t=r===15?i:U(e,6)===0;n(o,o<3?V.Marine:o===4?V.Citrus:!t&&o>=7&&o<=11?V.Glass:V.WallGray)}t===-15&&(r<=8&&o>=11?n(o,V.Hangar):(r>=10||o>=11)&&n(o,r===10||o===10?V.Yellow:r===11||r===15?V.Red:o<3?V.Marine:o>=5&&o<=9?V.Glass:V.White))}(r===8||r===12)&&t!==-15&&n(a-1,V.Marine),n(a,t===-15?V.Red:i?V.White:V.Aqua),r===14&&(t===-15||t===-29)&&(n(15,V.Red),n(16,V.White),n(17,V.LightRed)),r===11&&t<=-18&&t>=-26&&!i&&n(a+1,V.Fan),r<=8&&t===-16&&e%4==0&&n(11,V.Lantern)}let o=e-20,s=t+6,c=Math.max(Math.abs(o),Math.abs(s));if(c<=4){if(c<=3)for(let e=1;e<=18;e++)n(e,e<3?V.Marine:e%8<=1?V.Red:Math.abs(o)<=1||Math.abs(s)<=1?V.Glass:V.White);n(19,V.Red);for(let e=20;e<=22;e++)n(e,Math.abs(o)+Math.abs(s)===8?V.White:V.Window);n(23,V.White),c<4&&n(24,V.Citrus),c||(n(25,V.Pole),n(26,V.LightRed))}if(e>=-26&&e<=-18&&i<=8&&U(t,6)<4&&U(e,5)<4){let t=e<-22;for(let e=1;e<=(t?5:3);e++)n(e,e===1?V.Steel:e===4?V.White:t?V.CrateB:V.Crate)}if(r>=18&&r<=28&&(t<-13||t>=11&&t<=26)){n(0,r===18||r===28?V.Sidewalk:V.Grass);let a=Math.min(Math.abs(t+23),Math.abs(t+16),Math.abs(t-16),Math.abs(t-23)),o=(r-22)**2+a*a;if(!o)for(let e=1;e<7;e++)n(e,V.Trunk);for(let t=4;t<=10;t++)o+(t-7)**2<=10&&n(t,e<0?V.Sakura:i>20?V.Leaves:V.Lime)}}function Eu(e,t,n){let r=Math.abs(e),i=Math.abs(t);if(r<=13&&i<=13&&(r>9||i>9)){let e=13-Math.max(r,i);for(let t=1;t<=Math.max(1,e);t++)n(t,V.Stone);return}if(r<=9&&i<=9){for(let e=1;e<=7;e++)n(e,r===9||i===9?V.WallGray:V.Plaza);n(8,V.Steel),r<=7&&i<=7&&n(9,V.Steel),(r<=1&&i<=5||i<=1&&r<=5)&&n(10,V.Grass),i===9&&r<=2&&(n(1,V.Lantern),n(2,V.Lantern)),r===9&&U(t,4)===0&&n(6,V.WindowLit)}}function Du(e,t,n){let r=Math.abs(e),i=Math.abs(t);if(r<=13&&i<=9){let e=r===13||i===9;for(let t=1;t<=12;t++)n(t,e?t%3==0?V.Stone:V.Window:V.WallGray);n(13,V.Roof)}for(let r of[-8,8]){let a=Math.abs(e-r);if(a<=5&&i<=5){for(let r=13;r<=54;r++){let o=a===5||i===5,s=(Math.floor(r/3)+Math.floor((e+t)/3))%2==0;n(r,o?s?V.Stone:V.Window:V.WallGray)}n(55,V.Roof),a<=1&&i<=1&&(n(56,V.Pole),n(57,V.Pole),n(58,V.LightRed))}}if(r<=8&&i<=2)for(let e=40;e<=42;e++)n(e,e===41?V.Glass:V.White)}function Ou(e,t,n){if(Math.abs(t)>2)return;let r=Math.hypot(e,0);for(let r=1;r<=46;r++){let i=r-26,a=Math.hypot(e,i);if(Math.abs(a-20)<.7){let a=Math.atan2(i,e)+Math.PI,o=Math.PI/8,s=a-Math.round(a/o)*o;n(r,t===0&&Math.abs(s)<.09?V.NeonPink:V.White)}else(a<20&&t===0&&Math.abs(Math.abs(e)-Math.abs(i))<.6||a<2&&t===0)&&n(r,V.Steel)}if(t===0)for(let t=1;t<26;t++){let r=Math.round((26-t)*.45);Math.abs(Math.abs(e)-r)<.6&&n(t,V.Steel)}r<=10&&Math.abs(t)<=2&&n(0,V.Plaza)}function ku(e,t,n){let r=Math.hypot(e/20,t/16);if(r>1.08)return;if(r<.72){n(0,V.Grass);return}if(r<.78){n(0,V.Tarmac);return}let i=(r-.78)/.3,a=2+Math.round(i*14);for(let e=1;e<=a;e++)n(e,e%3==0?V.Stone:V.WallGray);if(r>.9){let i=U(e+t,3)!==0;n(a+3,i?V.Wood:V.Air),r>1&&n(a+4,V.Wood)}}function Au(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.hypot(e,t);if(r<=3&&i<=3)for(let e=1;e<=24;e++)n(e,r===3||i===3?V.Steel:V.WallGray);for(let e=23;e<=41;e++){let t=Math.sqrt(Math.max(0,81-(e-32)*(e-32)));Math.abs(a-t)<.75&&n(e,e===32||e===36||e===28?V.Steel:V.Glass)}a<=12&&n(0,V.Plaza)}function ju(e,t,n){if(Math.abs(t)>4)return;let r=Math.abs(t);if(U(e,8)===0&&r<=3)for(let e=1;e<=10;e++)n(e,V.Stone);r<=4&&n(11,V.Stone),r===4&&(n(12,V.Steel),n(13,V.Steel)),(r===1||r===2)&&n(12,V.Steel),r===3&&U(e,6)===0&&(n(13,V.Pole),n(14,V.Pole),n(15,V.LightAmber))}var Mu=[{x:55,z:-45,r:17,build:fu},{x:-70,z:-100,r:15,build:pu},{x:6,z:58,r:16,build:mu,ground:(e,t)=>Math.abs(t)<=1?V.Sand:V.Grass},{x:-40,z:70,r:13,build:hu},{x:96,z:74,r:14,build:gu},{x:-128,z:24,r:16,build:_u},{x:120,z:-166,r:14,build:vu},{x:-152,z:-128,r:13,build:hu},{x:150,z:40,r:14,build:gu},{x:-352,z:-46,r:15,build:xu},{x:-96,z:-34,r:24,build:Su,ground:()=>V.Road},{x:132,z:118,r:22,build:Cu,ground:()=>V.Plaza},{x:-14,z:-118,r:23,build:wu},{x:-190,z:196,r:26,build:vu,ground:()=>V.Water},{x:-226,z:-78,r:20,build:Du},{x:214,z:148,r:26,build:Ou,ground:()=>V.Plaza},{x:62,z:214,r:24,build:ku,ground:()=>V.Plaza},{x:188,z:-108,r:16,build:Au,ground:()=>V.Plaza},{x:-108,z:132,r:24,build:ju},{x:244,z:-30,r:17,build:fu},{x:-272,z:118,r:15,build:_u},{x:168,z:210,r:16,build:pu},{x:-204,z:245,r:12,build:bu,ground:()=>V.Water},{x:-155,z:236,r:14,build:yu,ground:()=>V.Water},{x:14,z:249,r:14,build:yu,ground:()=>V.Water},{x:0,z:0,r:30,build:Tu},...su.map(e=>({x:e.x,z:e.z,r:15,build:Eu}))];function Nu(e,t){if(e>nu)return 0;let n=Math.min(1,(nu-e)/ru),r=tu(e*.0075+5.5,t*.0075-3.2,4),i=tu(e*.03-12.1,t*.03+8.4,2)*.18,a=(10+r*70+i*40)*n*n;return Math.round(a)}function Pu(e,t){if(t<iu)return 0;let n=tu(e*.013-21.7,t*.013+44.3,3);return n<.66?0:Math.round((n-.66)*46)}function Fu(e,t){let n=Nu(e,t);return n<5||n>48?!1:Zl(e*5+61,t*5-17)<.014}function Iu(e){return-170+Math.round(28*Math.sin(e*.011)+14*Math.sin(e*.027))}function Lu(e,t){for(let n of Mu)if(Math.abs(e-n.x)<=n.r&&Math.abs(t-n.z)<=n.r)return{kind:6,lm:n};if(Nu(e,t)>0)return{kind:7};if(t>=iu)return Pu(e,t)>0?{kind:9}:{kind:8};if(t>=iu-au)return{kind:10};let n=Math.abs(t-Iu(e));if(n<9)return{kind:4};if(n<12)return{kind:5};let r=U(e,26),i=U(t,26);if(r<5||i<5)return{kind:0};if(r===5||i===5||r===25||i===25)return{kind:1};let a=Math.floor(e/26),o=Math.floor(t/26);return tu(e*.005+31.7,t*.005-12.3,3)<.34&&zu(a*26+26/2,o*26+26/2)!==4?{kind:2,lotX:a,lotZ:o}:{kind:3,lotX:a,lotZ:o}}function Ru(e,t){let n=Math.round(e/860),r=Math.round(t/860);if(n===0&&r===0)return 0;let i=(Zl(n*13+1,r*7-5)-.5)*860*.45,a=(Zl(n*17-3,r*11+9)-.5)*860*.45,o=Math.hypot(e-(n*860+i),t-(r*860+a));return Math.max(0,1-o/230)}function zu(e,t){let n=Math.hypot(e,t),r=tu(e*.005+31.7,t*.005-12.3,3),i=tu(e*.0031-88.1,t*.0031+51.4,3),a=Ru(e,t);if(n>210&&i>.7&&a<.3)return 4;if(r>.545+Math.max(0,(n-240)/900)-a*.62)return 0;let o=n>165&&a<.4;return r>.47-a*.2?i<.46?o?5:2:1:o&&i>.44?5:3}function Bu(e,t){return Math.floor(Zl(e*9,t+181)*4)}function Vu(e,t){let n=Zl(e*3+7,t*5-3),r=Zl(e-91,t+44),i=zu(e*26+26/2,t*26+26/2),a,o=!1;switch(i){case 0:a=26+Math.floor(n*30),o=r<.3;break;case 1:a=10+Math.floor(n*16),o=r<.12;break;case 2:a=8+Math.floor(n*6);break;case 4:a=5+Math.floor(n*5);break;default:a=4+Math.floor(n*7)}let s=[V.WallGray,V.WallTan,V.WallBrick,V.Mint,V.Lilac,V.Rose,V.White,V.Aqua],c=[V.Red,V.Citrus,V.Marine,V.Marine,V.NeonPink,V.Red,V.Aqua,V.Marine],l=Math.floor(Zl(e+73,t-12)*s.length),u=i===4?V.Steel:s[l],d=c[l],f=i===4?0:Math.floor(Zl(e+17,t-61)*3),p=Bu(e,t),m=Zl(e+5,t-9),h=V.Realty+U(e+2*t+Math.floor(Zl(Math.floor(e/4),Math.floor(t/4))*2),4);for(let n=-4;n<=4;n++)if(Lu(e*26+15+(p%2?0:n),t*26+15+(p%2?n:0)).kind!==3){h=0;break}let g=l%2?V.Shade:V.Awning,_=Zl(e*5-23,t*3+61),v;v=i===0?_<.34?1:_<.58?4:_<.78?0:2:i===1?_<.3?3:_<.55?2:_<.8?0:1:i===3&&_<.52?3:0;let y=v===2?3+Math.floor(Zl(e+3,t-8)*3):0;return{zone:i,height:a,wall:u,glassy:o,inset:f,accent:d,style:p,roof:m,advert:h,awning:g,form:v,pinch:y}}function Hu(e,t){let n=U(e,26),r=U(t,26);return n!==5&&r!==5?!1:U(e*2+t,13)===0}function Uu(e,t){let n=Lu(e,t);if(n.kind===2)return Zl(e+1e3,t-2e3)<.035;if(n.kind===1){let n=U(e,26),r=U(t,26);return(n===25&&r===14||r===25&&n===18)&&Zl(e,t)<.76}return n.kind===6&&n.lm===Mu[2]&&Math.abs(t-n.lm.z)>2&&Zl(e+1e3,t-2e3)<.03}function Wu(e,t){return 5+Math.floor(Zl(e-555,t+777)*3)}function Gu(e,t){return Zl(e+313,t-131)<.4}function Ku(e,t){let n=new Uint8Array(1024*96),r=(e,t,r,i)=>{t>=0&&t<96&&(n[(t*32+r)*32+e]=i)},i=new Map;for(let n=0;n<32;n++)for(let a=0;a<32;a++){let o=e*32+a,s=t*32+n,c=Lu(o,s),l=(e,t)=>r(a,e,n,t),u=U(o,26)<5||U(s,26)<5;if((c.kind===4||c.kind===5)&&u){if(c.kind===4?l(0,V.Water):l(0,V.Sand),c.kind===4&&U(o,4)===0&&U(s,4)===0)for(let e=1;e<3;e++)l(e,V.BridgeDeck);l(3,V.BridgeDeck);let e=U(o,26),t=U(s,26);(e<5?e===0||e===4:t===0||t===4)&&(l(4,V.BridgeDeck),l(5,V.Red));continue}switch(c.kind){case 4:l(0,V.Water);break;case 7:{let e=Nu(o,s);for(let t=0;t<=e;t++){let n=V.Stone;if(t===e){let t=tu(o*.02+3.3,s*.02-7.7,2)*10;n=e+t>62?V.Snow:e+t<26?V.Grass:V.Stone}l(t,n)}for(let e=s-2;e<=s+2;e++)for(let t=o-2;t<=o+2;t++){if(!Fu(t,e))continue;let n=Nu(t,e),r=5+Math.floor(Zl(t-9,e+4)*5),i=Math.abs(o-t),a=Math.abs(s-e),c=Math.max(i,a);if(c===0)for(let e=1;e<=r;e++)l(n+e,V.Trunk);for(let e=0;e<6;e++)c<=(e<2?2:+(e<4))&&l(n+r-2+e,V.Leaves)}break}case 8:l(0,V.Water);break;case 9:{let e=Pu(o,s);for(let t=0;t<=e;t++)l(t,t===e&&e>3?V.Grass:V.Sand);if(e>5&&Zl(o*3-77,s*3+22)<.09){for(let t=1;t<=4;t++)l(e+t,V.Trunk);for(let t=0;t<3;t++)l(e+5+t,V.Leaves)}break}case 10:{let e=iu-s,t=U(o,42),n=t<9;if(e<=4&&n){if(l(0,V.Water),U(o,3)===0&&U(s,3)===0)for(let e=1;e<=3;e++)l(e,V.Trunk);l(4,V.Deck)}else if(e<=4)l(0,V.Water);else{l(0,V.Plaza);let r=Math.floor(o/6),i=Math.floor(s/6);if(U(o,6)<5&&U(s,6)<4&&Zl(r+3,i-8)<.3){let e=1+Math.floor(Zl(r-2,i+5)*3);for(let t=1;t<=e*2;t++)l(t,Zl(r,i+Math.floor((t-1)/2))<.5?V.Crate:V.CrateB)}if(n&&e>=6&&e<=8){if(t===0||t===8)for(let e=1;e<=18;e++)l(e,e%6==0?V.White:V.Citrus);if(e===7&&l(19,V.Yellow),t<=2&&e===7&&(l(20,V.Glass),l(21,V.Red)),t===4&&e===7){for(let e=11;e<19;e++)l(e,V.Pole);l(10,V.Yellow)}}if(e>14){let e=Math.floor(o/22),t=Math.floor(s/14);if(U(o,22)<18&&U(s,14)<10&&Zl(e+11,t-4)<.55){let t=U(o,22)===0||U(o,22)===17||U(s,14)===0||U(s,14)===9;for(let e=1;e<=7;e++){let n=U(s,14)===9&&Math.abs(U(o,22)-9)<=4;l(e,t?e===6?V.Glass:n&&e<5?V.Shutter:e===1?V.Marine:V.WallGray:V.WallTan)}l(8,e%2?V.RoofTile:V.RoofTileB)}}}break}case 5:l(0,V.Sand);break;case 0:{let e=U(o,26),t=U(s,26),n=e<5,r=t<5,i=V.Road;n&&!r?(e===2&&U(s,6)<3&&(i=V.LaneNS),(t>=6&&t<=7||t>=24)&&(i=U(o,2)===0?V.RoadLine:V.Road)):r&&!n&&(t===2&&U(o,6)<3&&(i=V.LaneEW),(e>=6&&e<=7||e>=24)&&(i=U(s,2)===0?V.RoadLine:V.Road)),l(0,i);break}case 1:{l(0,V.Sidewalk);let e=U(o,26),t=U(s,26);if(zu(Math.floor(o/26)*26+26/2,Math.floor(s/26)*26+26/2)===5){if(Hu(o,s)){for(let e=1;e<=8;e++)l(e,V.BlockWall);l(9,V.Steel),Zl(o+3,s-3)<.4&&l(7,V.Steel),l(10,V.Lantern)}else for(let e=-1;e<=1;e+=2)(Hu(o+e,s)||Hu(o,s+e))&&l(9,V.Steel);break}let n=e===5||t===5,r=t===5?U(o,22)===4:U(s,22)===4;if(n&&r&&!Uu(o,s)){for(let e=1;e<=5;e++)l(e,V.Pole);l(6,V.Roof),l(7,V.Lantern)}let i=e===5&&t===5;if(i)for(let e=1;e<=5;e++)l(e,V.Pole);if(!n&&!i&&!Uu(o,s)){let e=Zl(o*7-19,s*7+23);e<.02?(l(1,e<.01?V.Red:V.NeonCyan),l(2,V.Vending)):e<.032?l(1,V.Wood):e<.038?(l(1,V.Pole),l(2,V.Lantern)):e>.995&&(l(1,V.Pole),l(2,V.Pole),l(3,V.NeonCyan))}break}case 6:{let e=c.lm,t=o-e.x,n=s-e.z;l(0,e.ground?e.ground(t,n):V.Plaza),e.build(t,n,l);break}case 2:{let e=Zl(c.lotX+5,c.lotZ-5)<.5,t=U(o,26),n=U(s,26);if(zu(c.lotX*26+26/2,c.lotZ*26+26/2)===5&&Zl(c.lotX-21,c.lotZ+33)<.55){if(!(t>=6&&t<=24&&n>=6&&n<=24)){l(0,V.Sidewalk);break}if(l(0,V.Tarmac),(t===6||n===6||t===24||n===24)&&!(t===13||n===13)){l(1,V.BlockWall);break}if(n===9&&t>=8&&t<=13){if(t===8||t===13)for(let e=1;e<=4;e++)l(e,V.Steel);l(4,V.Steel),(t===10||t===12)&&l(2,V.Wood)}if(n===14&&t>=9&&t<=14){let e=t-9,n=e<=2?1+e:Math.max(1,5-(e-2));for(let e=1;e<=n;e++)l(e,t<=11?V.Steel:V.Yellow)}if(t>=17&&t<=21&&n>=16&&n<=20){let e=t===17||t===21||n===16||n===20;if(e&&U(t+n,2)===0)for(let e=1;e<=4;e++)l(e,V.Steel);e&&l(4,V.Steel)}t>=8&&t<=12&&n>=18&&n<=21&&l(0,V.Sand),n===20&&t===15&&l(1,V.Wood),n===19&&t===15&&(l(1,V.Steel),l(2,V.NeonCyan));break}let r=e&&(t===13||n===13);l(0,r?V.Sand:V.Grass),r||Zl(o+9,s+9)<.05&&l(1,V.Flower);break}case 3:{let e=c.lotX+`,`+c.lotZ,t=i.get(e);t||(t=Vu(c.lotX,c.lotZ),i.set(e,t));let n=U(o,26),r=U(s,26),a=6+t.inset+t.pinch,u=24-t.inset-t.pinch;if((t.zone===5||t.zone===3||t.zone===2)&&Zl(c.lotX*17-5,c.lotZ*23+11)<.052){let e=n-6,t=r-6;if(e<0||t<0||e>18||t>18){l(0,V.Sidewalk);break}if(l(0,V.Tarmac),(e===0||t===0||e===18||t===18)&&!(t===0&&e>=8&&e<=10)){l(1,V.BlockWall),U(e+t,3)!==0&&l(2,V.Pole);break}if(t>=2&&t<=6&&e>=1&&e<=17){let n=t===2||t===6||e===1||e===17;for(let e=1;e<=12;e++){let t=U(e-1,3);l(e,n&&t===1?Ql(o,e,s)<.4?V.WindowLit:V.Window:V.WallGray)}l(13,V.Roof),n&&l(14,V.Roof),t===2&&e===9&&l(11,V.Gold);break}if(t>=13&&t<=17&&e>=1&&e<=7){let n=t===13||t===17||e===1||e===7;for(let r=1;r<=6;r++)l(r,n?r===3&&U(e+t,2)===0?V.Window:V.WallTan:V.Air);let r=Math.max(0,2-Math.abs(t-15));for(let e=7;e<=7+r;e++)l(e,V.RoofTile);break}if(t>=13&&t<=16&&e>=10&&e<=16){l(0,t===13||t===16||e===10||e===16?V.Plaza:V.Water);break}if(t===11&&e>=9&&e<=15){for(let t=1;t<=5;t++)U(e+t,2)===0&&l(t,V.Steel);l(6,V.Steel);break}break}if(t.zone===5){if(!(n>=6&&n<=24&&r>=6&&r<=24)){l(0,V.Sidewalk);break}let e=n-6,t=r-6,i=e<9?0:1,a=t<9?0:1,u=e-i*9,d=t-a*9,f=Zl(c.lotX*7+i*131,c.lotZ*11+a*197);l(0,V.Plaza);let p=u===0||d===0||u===8||d===8;if(p&&!(u===4&&d===0)&&(l(1,V.BlockWall),f<.4&&l(2,V.BlockWall)),f>.84){if(!p){l(0,f>.93?V.Plaza:V.Grass);let e=Zl(o*3+5,s*3-8);f<=.93&&e<.1&&l(1,e<.05?V.Flower:V.Leaves)}break}if(!(u>=2&&u<=6&&d>=2&&d<=6))break;let m=1+(f<.22?3:2)*3,h=f<.23?V.WallGray:f<.44?V.Mint:f<.62?V.Rose:V.WallTan;for(let e=1;e<m;e++){let t=(e-1)%3==1&&U(u+d,2)===0;if(d===2&&u===4&&e<=2){l(e,V.Wood);continue}l(e,t?Ql(o,e,s)<.35?V.WindowLit:V.Window:h)}let g=f<.62?V.RoofTile:V.RoofTileB,_=f<.5?d-2:u-2,v=Math.max(0,Math.round(2-Math.abs(_-2)));for(let e=m;e<m+v;e++)l(e,h);l(m+v,g),f<.28&&u===3&&d===3&&(l(m+v+1,V.WallBrick),l(m+v+2,V.White));break}if(t.zone===4){let e=Zl(c.lotX+29,c.lotZ-13)<.45;if(l(0,V.Plaza),e){if(n>=a+1&&n<=u-1&&r>=a+1&&r<=u-1&&U(n,4)<3&&U(r,6)<4){let e=1+Math.floor(Zl(o*2+3,s*2-7)*3);for(let t=1;t<=e;t++)l(t,Ql(o,t,s)<.5?V.Crate:V.CrateB)}if(r===a+1&&U(n,5)===0)for(let e=1;e<=9;e++)l(e,V.Steel);r===a+1&&n>=a&&n<=u&&l(10,V.Steel)}else{let e=n===a||n===u||r===a||r===u;if(n>=a&&n<=u&&r>=a&&r<=u){for(let i=1;i<t.height;i++)e&&l(i,i===2&&U(n+r,7)===0?V.Window:t.wall);if(l(t.height,V.Roof),Math.abs(n-(a+u)/2)<1.5&&l(t.height+1,V.Roof),Zl(c.lotX-41,c.lotZ+7)<.3&&Math.abs(n-(a+3))<1&&Math.abs(r-(a+3))<1){for(let e=1;e<=10;e++)l(t.height+e,V.WallGray);l(t.height+11,V.Red)}}}break}Xu(o,s,n-15,r-15,u-15,t,l);break}}}let a=e*32,o=t*32;for(let e=o-2;e<o+32+2;e++)for(let t=a-2;t<a+32+2;t++){if(!Uu(t,e))continue;let i=Wu(t,e),s=Gu(t,e),c=s?V.Sakura:Zl(e,t)<.45?V.Lime:V.Leaves;for(let l=Math.max(0,e-o-2);l<=Math.min(31,e-o+2);l++)for(let u=Math.max(0,t-a-2);u<=Math.min(31,t-a+2);u++){let d=(u+a-t)**2+(l+o-e)**2;if(d===0)for(let e=1;e<i;e++)r(u,e,l,s?V.SakuraTrunk:V.Trunk);for(let e=i-2;e<=i+2;e++){let t=(e*32+l)*32+u;d+(i-e)**2<=6&&n[t]===V.Air&&(n[t]=c)}}}return n}function qu(e,t){return U(e,26)!==5||U(t,26)!==5?!1:Lu(e,t).kind===1}function Ju(e,t){let n=Lu(e,t).kind;return n===0||n===1||n===2}function Yu(e,t){if(Lu(e,t).kind!==0)return 0;let n=U(e,26)<5,r=U(t,26)<5;return n&&r?3:n?1:2}function Xu(e,t,n,r,i,a,o){let s=Math.abs(n),c=Math.abs(r),l=Math.max(s,c),u=Math.min(s,c),{height:d,wall:f,style:p,accent:m}=a,h=a.form===1&&d>=22,g=a.form===4&&d>=26,_=h?Math.floor(d*.55):g?Math.floor(d*.78):d,v=h?Math.floor(d*.8):_,y=g?Math.floor(d*1.22):d,b=h||g?i-4:i,x=p===1&&i>=6,S=x&&l===u?l+1:l;if(o(0,l<=i?V.Plaza:V.Sidewalk),S>i){if(l===i+1&&u<i&&(i>=5||s<c)&&Lu(e-(s>c?Math.sign(n):0),t-(s<c?Math.sign(r):0)).kind===3){if(o(3,a.awning),_>10&&r===i+1&&n===1-i&&p!==2)for(let n=4;n<=9;n++)o(n,V.Hotel+U(Math.floor(e/26)+3*Math.floor(t/26),4));if(p===2&&i>=5&&s<c)for(let e=7;e<_;e+=4)o(e,V.White)}return}let C=Lu(e-1,t).kind!==3||Lu(e+1,t).kind!==3,w=Lu(e,t-1).kind!==3||Lu(e,t+1).kind!==3,T=S>i-2?_:S>b?v:y;for(let n=1;n<T;n++){let r=n<=_?i:n<=v?i-2:b;if(!(S===r||C||w)){o(n,n%4==0?V.Roof:f);continue}let l=C?c:w?s:u,h=l===r||x&&l===r-1,g=f;if(n<=2)h||(g=l===0?V.Shutter:n===1?V.Shop:V.Glass);else if(n===3||n===T-1&&d>=8)g=m;else if(h)g=p===3?m:V.White;else{let r=n%4;!(!a.glassy&&(p===0?l%3==2:p===1?l%5==3:p===2?l%4==2:l%3==0))&&r!==3&&(r!==0||a.glassy||p===3)?g=Ql(Math.floor(e/2),Math.floor(n/4),Math.floor(t/2))<.27?V.WindowLit:a.glassy?V.Glass:V.Window:r===3&&p===1&&(g=V.White)}o(n,g)}let E=S===(T===y?b:T===v&&v!==_?i-2:i);if(o(T,E?V.White:V.Roof),T<y){E&&u<l-1&&p===0&&o(T+1,V.Leaves);return}if(a.advert&&b>=5&&(a.form===3||a.roof<.4)){let e=p%2==0?n:r,t=p%2==0?r:n,i=Math.ceil((y+1)/5)*5;if(t===0&&Math.abs(e)<=4){for(let t=y+1;t<i;t++)(Math.abs(e)===3||t===i-1)&&o(t,V.Steel);for(let e=i;e<i+5;e++)o(e,a.advert);Math.abs(e)===4&&o(i+5,V.LightRed)}else t===-3&&Math.abs(e)<=2&&o(y+1,V.Fan)}else if(b>=5&&y>=22&&a.roof>.72){let e=Math.hypot(s,c);e<=4.5&&o(y,e>3.6?V.Yellow:s<=2&&c<=2&&(s===2||!c)?V.White:V.Marine)}else if(a.roof<.64&&b>=3){if(s===1&&c===1&&o(y+1,V.Steel),s*s+c*c<=5){for(let e=2;e<=5;e++)o(y+e,e===3?m:V.White);s<=1&&c<=1&&o(y+6,m)}}else if(s<=1&&c<=1&&(o(y+1,V.WallGray),o(y+2,V.Fan)),y>=16&&!l){for(let e=3;e<=8;e++)o(y+e,e%4<2?V.White:V.Red);o(y+9,V.LightRed)}}function Zu(e){"@babel/helpers - typeof";return Zu=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Zu(e)}function Qu(e,t){if(Zu(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(Zu(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function $u(e){var t=Qu(e,`string`);return Zu(t)==`symbol`?t:t+``}function W(e,t,n){return(t=$u(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var ed=class{constructor(){W(this,`chunks`,new Map)}key(e,t){return e+`,`+t}getChunk(e,t){let n=this.key(e,t),r=this.chunks.get(n);return r||(r=Ku(e,t),this.chunks.set(n,r)),r}hasChunk(e,t){return this.chunks.has(this.key(e,t))}getBlock(e,t,n){if(t<0)return V.Dirt;if(t>=96)return V.Air;let r=Math.floor(e/32),i=Math.floor(n/32),a=this.getChunk(r,i),o=e-r*32,s=n-i*32;return a[(t*32+s)*32+o]}setBlock(e,t,n,r){if(t<0||t>=96)return;let i=Math.floor(e/32),a=Math.floor(n/32),o=this.getChunk(i,a),s=e-i*32,c=n-a*32;o[(t*32+c)*32+s]=r}markDirty(e,t,n){let r=Math.floor(e/32),i=Math.floor(t/32),a=e-r*32,o=t-i*32,s=a===0?-1:+(a===31),c=o===0?-1:+(o===31);n.add(this.key(r,i)),s&&n.add(this.key(r+s,i)),c&&n.add(this.key(r,i+c)),s&&c&&n.add(this.key(r+s,i+c))}dirtyKeysFor(e,t){let n=new Set;return this.markDirty(e,t,n),[...n]}solidAt(e,t,n){return Jl(this.getBlock(Math.floor(e),Math.floor(t),Math.floor(n)))}groundHeight(e,t,n=95){let r=Math.floor(e),i=Math.floor(t);for(let e=Math.min(n,95);e>=0;e--)if(Jl(this.getBlock(r,e,i)))return e+1;return 0}destroySphere(e,t,n,r){let i=new Set,a=[],o=0,s=r*r,c=Math.floor(e-r),l=Math.ceil(e+r),u=Math.max(1,Math.floor(t-r)),d=Math.min(95,Math.ceil(t+r)),f=Math.floor(n-r),p=Math.ceil(n+r);for(let r=u;r<=d;r++)for(let u=f;u<=p;u++)for(let d=c;d<=l;d++){let c=d+.5-e,l=r+.5-t,f=u+.5-n;if(c*c+l*l+f*f>s)continue;let p=this.getBlock(d,r,u);p===V.Air||p===V.Water||(this.setBlock(d,r,u,V.Air),o++,a.length<6&&a.push(p),this.markDirty(d,u,i))}return{count:o,ids:a,dirty:i,cx:e,cy:t,cz:n}}onPost(e,t,n,r){if(t>10||r!==V.Roof&&r!==V.Steel)return!1;let i=this.getBlock(e,t-1,n);return i===V.Pole||i===V.BlockWall}crush(e,t,n,r,i,a=!1){let o=[],s=Math.floor(e-r),c=Math.floor(e+r),l=Math.floor(t),u=Math.floor(t+i-.01),d=Math.floor(n-r),f=Math.floor(n+r);for(let e=l;e<=u;e++)for(let t=d;t<=f;t++)for(let n=s;n<=c;n++){let r=this.getBlock(n,e,t);if(Jl(r)){if(!Gl(r)&&(a||!(Kl(r)||this.onPost(n,e,t,r))))return null;o.push([n,e,t,r])}}if(!o.length)return null;let p=new Set,m=[],h=0,g=!1,_=(e,t,n,r)=>{this.setBlock(e,t,n,V.Air),this.markDirty(e,n,p),m.length<8&&m.push(r),h++};for(let[e,t,n,r]of o){if(this.getBlock(e,t,n)===V.Air)continue;if(Gl(r)){g=!0;let r=[[e,t,n]],i=[];for(;r.length&&h<420;){let[t,a,o]=r.pop(),s=this.getBlock(t,a,o);if(!(a<1||a>=96||!Gl(s))){if(Math.abs(t-e)>5||Math.abs(o-n)>5){i.push([t,a,o]);continue}_(t,a,o,s),r.push([t+1,a,o],[t-1,a,o],[t,a+1,o],[t,a-1,o],[t,a,o+1],[t,a,o-1])}}let a=new Set;for(let e of i){let t=[],n=[e],r=!1;for(;n.length;){let[e,i,o]=n.pop(),s=e+`,`+i+`,`+o;if(a.has(s))continue;let c=this.getBlock(e,i,o);if(Gl(c)){if(a.add(s),!Wl(c)||t.length>400){r=!0;continue}t.push([e,i,o,c]),n.push([e+1,i,o],[e-1,i,o],[e,i+1,o],[e,i-1,o],[e,i,o+1],[e,i,o-1])}}if(!r)for(let[e,n,r,i]of t)_(e,n,r,i)}continue}if(ql(r)){for(let i=e-2;i<=e+2;i++)for(let e=n-2;e<=n+2;e++)for(let n=t-1;n<=t+1;n++)ql(this.getBlock(i,n,e))&&_(i,n,e,r);continue}let i=t=>{let r=this.getBlock(e,t,n);return Kl(r)||t<=10&&(r===V.Roof||r===V.Steel||r===V.Red)},a=t,o=t;for(;a>1&&i(a-1);)a--;for(;o<95&&i(o+1);)o++;for(let t=a;t<=o;t++){_(e,t,n,this.getBlock(e,t,n));for(let[r,i]of[[e+1,n],[e-1,n],[e,n+1],[e,n-1]])t>5&&t<=10&&this.getBlock(r,t,i)===V.Steel&&_(r,t,i,V.Steel)}}return{ids:m,count:h,dirty:p,tree:g}}collapseScan(e,t,n,r){let i=new Set,a=[],o=new Set,s=Math.ceil(r)+1,c=Math.floor(e),l=Math.floor(t),u=Math.floor(n);for(let e=Math.max(1,l-s);e<=Math.min(95,l+s+1);e++)for(let t=u-s;t<=u+s;t++)for(let n=c-s;n<=c+s;n++){if(!Jl(this.getBlock(n,e,t)))continue;let r=n+`,`+e+`,`+t;if(i.has(r))continue;let s=[],l=[[n,e,t]];i.add(r);let d=!1;for(;l.length>0;){let[e,t,n]=l.pop();if(s.push([e,t,n]),s.length>22e3){d=!0;break}if(t<=1&&(d=!0),Math.abs(e-c)>48||Math.abs(n-u)>48){d=!0;continue}let r=[[e+1,t,n],[e-1,t,n],[e,t+1,n],[e,t-1,n],[e,t,n+1],[e,t,n-1]];for(let[e,t,n]of r){if(t<1||t>=96)continue;let r=e+`,`+t+`,`+n;i.has(r)||Jl(this.getBlock(e,t,n))&&(i.add(r),l.push([e,t,n]))}}if(!d&&s.length>=4&&a.length+s.length<=22e3)for(let[e,t,n]of s){let r=this.getBlock(e,t,n);a.push([e,t,n,r]),this.setBlock(e,t,n,V.Air),this.markDirty(e,n,o)}}return a.length>0?{blocks:a,dirty:o}:null}foundationScan(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.min(95,Math.max(4,Math.round(n))+2),o=new Set,s=[];for(let e=-6;e<=6;e++)for(let t=-6;t<=6;t++)for(let n=0;n<=4;n++){let c=r+e,l=a+n,u=i+t;if(l>=96||!Jl(this.getBlock(c,l,u)))continue;let d=c+`,`+l+`,`+u;o.has(d)||(o.add(d),s.push([c,l,u]))}if(s.length===0)return null;let c=[],l=new Set,u=new Set,d=!1;for(;s.length>0;){let[e,t,n]=s.pop();if(c.push([e,t,n]),c.length>4e4){d=!0;break}let a=e*8192+n;if(l.add(a),t<=2&&u.add(a),Math.abs(e-r)>26||Math.abs(n-i)>26){d=!0;continue}let f=[[e+1,t,n],[e-1,t,n],[e,t+1,n],[e,t-1,n],[e,t,n+1],[e,t,n-1]];for(let[e,t,n]of f){if(t<1||t>=96)continue;let r=e+`,`+t+`,`+n;o.has(r)||!Jl(this.getBlock(e,t,n))||(o.add(r),s.push([e,t,n]))}}if(d||c.length<12||u.size>l.size*.7)return null;let f=[],p=new Set;for(let[e,t,n]of c){let r=this.getBlock(e,t,n);f.push([e,t,n,r]),this.setBlock(e,t,n,V.Air),this.markDirty(e,n,p)}return{blocks:f,dirty:p}}raycast(e,t,n,r,i,a,o){let s=Math.floor(e),c=Math.floor(t),l=Math.floor(n),u=r>0?1:-1,d=i>0?1:-1,f=a>0?1:-1,p=r===0?1/0:Math.abs(1/r),m=i===0?1/0:Math.abs(1/i),h=a===0?1/0:Math.abs(1/a),g=r===0?1/0:(r>0?s+1-e:e-s)*p,_=i===0?1/0:(i>0?c+1-t:t-c)*m,v=a===0?1/0:(a>0?l+1-n:n-l)*h,y=0;for(let b=0;b<512&&y<=o;b++){if(c>=0&&c<96&&Jl(this.getBlock(s,c,l)))return{x:s,y:c,z:l,px:e+r*y,py:t+i*y,pz:n+a*y,dist:y};g<_&&g<v?(y=g,g+=p,s+=u):_<v?(y=_,_+=m,c+=d):(y=v,v+=h,l+=f)}return null}},td;function nd(){if(td)return td;let e=new Uint8Array(256*256*4),t=233,n=()=>((t=Math.imul(t,1664525)+1013904223)>>>0)/4294967296,r=Array.from({length:144},()=>[n(),n(),n()]);for(let t=0;t<256;++t)for(let i=0;i<256;++i){let a=i/256*12,o=t/256*12,s=10,c=10,l=0;for(let e=Math.floor(o)-1;e<=Math.floor(o)+1;++e)for(let t=Math.floor(a)-1;t<=Math.floor(a)+1;++t){let[n,i,u]=r[(e+12)%12*12+(t+12)%12],d=a-t-.15-n*.7,f=o-e-.15-i*.7,p=d*d+f*f;p<s?(c=s,s=p,l=u):p<c&&(c=p)}let u=n(),d=Math.min(1,Math.sqrt(c)-Math.sqrt(s)),f=Math.min(1,d*6)*(.45+.22*l+.22*d)+u*.1;e.set([f*255,u*255,0,255],(t*256+i)*4)}for(let t=0;t<181;++t){let t=n()*256,r=n()*256,i=n()*Math.PI,a=3+n()**4*47;for(let n=0;n<a;n++){let o=Math.floor(t+n*Math.cos(i)+256)%256,s=Math.floor(r+n*Math.sin(i))%256;e[(s*256+o)*4+2]=Math.sin(n/a*Math.PI)*220}}return td=new xi(e,256,256),td.wrapS=td.wrapT=l,td.generateMipmaps=!0,td.minFilter=_,td.magFilter=h,td.needsUpdate=!0,td}function rd(e,t){e.uniforms.uSurface={value:nd()},e.vertexShader=`varying vec3 vPartPoint; varying vec3 vPartNormal;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vPartPoint = position * ${t?`0.39`:`1.6`};
    vPartNormal = normal;
  `),e.fragmentShader=`varying vec3 vPartPoint; varying vec3 vPartNormal;
uniform sampler2D uSurface;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 w = abs(vPartNormal);
      w *= w;
      w *= w;
      w /= max(0.0001, w.x + w.y + w.z);
      vec3 grain = texture2D(uSurface, vPartPoint.yz).rgb*w.x
                 + texture2D(uSurface, vPartPoint.xz).rgb*w.y
                 + texture2D(uSurface, vPartPoint.xy).rgb*w.z;
      ${t?`
        diffuseColor.rgb *= 0.58 + grain.r*0.68;
        float relief = grain.r*0.026;
      `:`
        diffuseColor.rgb *= 0.94 + grain.g*0.08;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.47,0.52,0.6), grain.b*0.165);
        float relief = (grain.g-grain.b)*0.00032;
      `}
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + (grain.g-0.5)*0.23 + grain.b*0.21,0.14,1.0);
    `).replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
      vec3 r1 = cross(dy,normal), r2 = cross(normal,dx);
      float det = dot(dx,r1);
      vec3 grad = dFdx(relief)*r1 + dFdy(relief)*r2;
      normal = normalize(normal - grad*sign(det)/max(abs(det),0.000001));
    `)}var id={value:1},ad={value:1},od={value:1},sd={value:0},cd={value:new L(13625087)},ld=e=>e.blending===2||e.userData.glow===!0||e.fog===!0,ud=!1;function dd(){if(ud)return;ud=!0;let e=R.prototype;e.onBeforeCompile=function(e){ld(this)&&(e.uniforms.uEmitterGain=id,e.fragmentShader=`uniform float uEmitterGain;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight *= uEmitterGain;
#include <opaque_fragment>`))},e.customProgramCacheKey=function(){return(ld(this)?`hdr-emitter|`:`hdr-plain|`)+this.onBeforeCompile.toString()};for(let e of[_a.prototype,ga.prototype]){let t=e;t.onBeforeCompile=function(e){(this.userData.hide||this.userData.armor)&&rd(e,!this.userData.armor),e.uniforms.uEmissiveGain=ad;let t=this.userData.rim===!0;t&&(e.uniforms.uRimStrength=sd,e.uniforms.uRimColor=cd),e.fragmentShader=`uniform float uEmissiveGain;
`+(t?`uniform float uRimStrength;
uniform vec3 uRimColor;
`:``)+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= uEmissiveGain;`+(this.userData.hide===!0&&this.vertexColors?`
totalEmissiveRadiance *= 0.3 + 1.3 * dot(vColor.rgb, vec3(0.2126, 0.7152, 0.0722));`:``)+(t?`
{ float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += uRimColor * (pow(rimF, 2.2) * uRimStrength); }`:``))},t.customProgramCacheKey=function(){return`hdr-emissive|`+(this.userData.armor?`armor|`:``)+(this.userData.rim===!0?`rim|`:``)+(this.userData.hide===!0?`hide|`:``)+this.onBeforeCompile.toString()}}}function fd(e){e.traverse(e=>{let t=e.material;!t||t.isMeshBasicMaterial||t.userData.rim||!t.isMeshStandardMaterial&&!t.isMeshLambertMaterial||(t.userData.rim=!0,t.needsUpdate=!0)})}function pd(e){return e.userData.glow=!0,e.needsUpdate=!0,e}function md(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Zr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=hd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=hd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function hd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ir(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function gd(e,t=Math.PI/3){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=r.count,a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(i*3);for(let e=0;e<i;e++)a[3*e+0]=r.getX(e),a[3*e+1]=r.getY(e),a[3*e+2]=r.getZ(e)}let o=Math.cos(t),s=1.0000000001*100,c=i/3,l=new Float64Array(c*3);for(let e=0;e<c;e++){let t=9*e,n=a[t+0],r=a[t+1],i=a[t+2],o=a[t+3],s=a[t+4],c=a[t+5],u=a[t+6],d=a[t+7],f=a[t+8],p=u-o,m=d-s,h=f-c,g=n-o,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);l[3*e+0]=y*S,l[3*e+1]=b*S,l[3*e+2]=x*S}let u=new Int32Array(i),d=new Int32Array(i*3),f=1;for(;f<i*2;)f<<=1;let p=f-1,m=new Int32Array(f),h=0;for(let e=0;e<i;e++){let t=3*e,n=~~(a[t+0]*s),r=~~(a[t+1]*s),i=~~(a[t+2]*s),o=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&p;for(;;){let t=m[o];if(t===0){let t=3*h;d[t+0]=n,d[t+1]=r,d[t+2]=i,m[o]=h+1,u[e]=h++;break}let a=3*(t-1);if(d[a+0]===n&&d[a+1]===r&&d[a+2]===i){u[e]=t-1;break}o=o+1&p}}let g=new Int32Array(h+1);for(let e=0;e<i;e++)g[u[e]+1]++;for(let e=0;e<h;e++)g[e+1]+=g[e];let _=new Int32Array(i),v=g.slice(0,h);for(let e=0;e<c;e++){let t=3*e;_[v[u[t+0]]++]=e,_[v[u[t+1]]++]=e,_[v[u[t+2]]++]=e}let y=new Float32Array(i*3);for(let e=0;e<c;e++){let t=3*e,n=l[t+0],r=l[t+1],i=l[t+2];for(let e=0;e<3;e++){let a=t+e,s=u[a],c=0,d=0,f=0;for(let e=g[s],t=g[s+1];e<t;e++){let t=3*_[e],a=l[t+0],s=l[t+1],u=l[t+2];n*a+r*s+i*u>o&&(c+=a,d+=s,f+=u)}let p=1/(Math.sqrt(c*c+d*d+f*f)||1);y[3*a+0]=c*p,y[3*a+1]=d*p,y[3*a+2]=f*p}}return n.setAttribute(`normal`,new Ir(y,3,!1)),n}function _d(e,t=.22){let n=[],r=(e,t,r)=>n.push(...e,...t,...r),i=[];e.forEach(([n,a,o,s=0,c=0],l)=>{let u=a/2,d=o/2,f=u-Math.min(a*t,o*.4),p=d-Math.min(o*t,a*.4),m=[[f,d],[-f,d],[-u,p],[-u,-p],[-f,-d],[f,-d],[u,-p],[u,p]].map(([e,t])=>[s+e,n,c+t]);for(let t=0;t<8;++t){let a=(t+1)%8;l===0?r([s,n,c],m[t],m[a]):(r(i[t],m[t],m[a]),r(i[t],m[a],i[a])),l===e.length-1&&r([s,n,c],m[a],m[t])}i=m});let a=new Zr;return a.setAttribute(`position`,new zr(n,3)),a.computeVertexNormals(),a}function vd(e,t,n,r=e,i=n,a=0){let o=Math.min(e,n,r,i,t)*.095;return _d([[-t/2,e-2*o,n-2*o],[-t/2+o,e,n],[t/2-o,r,i,0,a],[t/2,r-2*o,i-2*o,0,a]],.16)}var yd;function bd(){if(yd)return yd;let e=new Uint16Array(8192*4);for(let t=0;t<64;++t)for(let n=0;n<128;++n){let r=(t+.5)/64,i=n/128,a=new L(r<.48?3682873:9746926);a.multiplyScalar(r<.48?1:1.28-r);let o=(i>.08&&i<.22||i>.6&&i<.66)&&r>.5&&r<.76;a.addScalar(o?3:r>.47&&r<.51?.72:0),e.set([a.r,a.g,a.b,1].map(Mr.toHalfFloat),(t*128+n)*4)}return yd=new xi(e,128,64,k,T),yd.mapping=303,yd.magFilter=yd.minFilter=h,yd.needsUpdate=!0,yd}function xd(e,t=[]){let n=new Map;for(let r of e.children){if(!(r instanceof z)||!r.visible||r.children.length||t.includes(r))continue;let e=r.material;if(!e.isMeshStandardMaterial&&!r.material.isMeshLambertMaterial)continue;let i=[e.type,e.color.getHex(),e.emissive.getHex(),e.emissiveIntensity,e.roughness,e.metalness].join(`/`);n.has(i)||n.set(i,[]),n.get(i).push(r)}for(let t of n.values()){if(t.length===1)continue;let n=new z(md(t.map(e=>{e.updateMatrix();let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();return t.deleteAttribute(`uv`),t.applyMatrix4(e.matrix)})),t[0].material);n.castShadow=t[0].castShadow,n.receiveShadow=t[0].receiveShadow,e.remove(...t),e.add(n)}}function Sd(e,t,n){let r=new z(new $i(e*.85,e,t,20).rotateX(Math.PI/2),new ga({color:n,metalness:.7,roughness:.32,envMap:bd()})),i=new z(new aa(e*.77,e*.21,8,20),r.material);i.position.z=t/2;let a=new z(new Qi(e*.74,20),new ga({color:593687}));return a.position.z=t/2+e*.012,r.add(i,a),r.castShadow=r.receiveShadow=!0,r}var Cd=16053752,wd=14760752,Td=2678770,Ed=9015709,Dd=3816773,Od=2303531,kd=Math.PI/2;function Ad(e,t,n=0){let r=t===9015709||t===Dd||t===Od,i=new ga({color:t,emissive:n,emissiveIntensity:n?1.65:0,metalness:r?.74:.19,roughness:t===9015709?.26:r?.42:.31,envMap:bd(),envMapIntensity:r?.86:.36});i.userData.armor=!n,!e.index&&e.type===`BufferGeometry`&&gd(e,.59);let a=new z(e,i);return a.castShadow=a.receiveShadow=!0,a}function jd(e,t,n,r=Cd){return Ad(vd(e,t,n),r)}function Md(e,t,n,r,i,a=Cd){return Ad(vd(e,n,r,t,i),a)}function Nd(e,t,n,r=20){return Ad(new $i(e,e,t,r),n)}function Pd(e){function t(t,n,r,i,a=0,o=0,s=0){return t.position.set(n,r,i),t.rotation.set(o,s,a),e.add(t),t}function n(e,n,r,i,a,o,s,c=0,l=0,u=0){return t(jd(a,o,s,e),n,r,i,c,l,u)}function r(e,n,r,i,a,o,s=0,c=0){t(Ad(vd(i,a,o),Td,Td),e,n,r,s,0,c)}function i(e,n,r,i,a){t(Nd(i,.11,Od),e,n,r,kd),t(Nd(i*.78,.045,Ed),e+a*.065,n,r,kd),t(Nd(i*.56,.055,Dd,8),e+a*.074,n,r,kd),t(Nd(i*.28,.04,Ed,6),e+a*.087,n,r,kd)}return{fit:t,panel:n,lamp:r,bearing:i}}function Fd(e){let{fit:t,panel:n}=Pd(e);t(Md(.96,.76,.35,.52,.56,Od),0,2.08,0),t(Md(.23,.35,.38,.23,.22,wd),0,2.02,.27),n(Cd,0,1.909,.384,.22,.14,.075);for(let e of[-1,1])t(Md(.31,.25,.43,.13,.19),e*.29,1.94,.315,e*.23,-.24),n(wd,e*.265,2.073,.401,.197,.117,.048,e*.23),t(Md(.17,.25,.49,.52,.37),e*.56,1.93,0,e*.25),n(Cd,e*.67,1.93,.02,.07,.21,.28,e*.25),t(Md(.31,.32,.45,.14,.19),e*.26,1.94,-.316,e*.18,.19),n(Dd,e*.26,1.91,-.406,.18,.07,.04,e*.18);xd(e)}function Id(){let e=new I;e.position.y=1.956;let{fit:t,panel:n,lamp:r}=Pd(e);t(Ad(_d([[-.25,.34,.35],[-.09,.55,.53],[.14,.565,.6],[.285,.37,.37]]),Od),0,0,0),t(Ad(_d([[-.127,.46,.306,0,-.138],[.105,.604,.711,0,.023],[.195,.571,.644,0,.014],[.283,.485,.512,0,-.008],[.349,.324,.331,0,-.032],[.372,.148,.188,0,-.047]],.298),Cd),0,0,0),t(Ad(_d([[.124,.134,.708,0,.03],[.203,.155,.659,0,.01],[.293,.151,.547,0,-.005],[.365,.118,.351,0,-.035],[.38,.105,.181,0,-.044]]),Ed),0,0,0),t(Ad(_d([[.126,.118,.723,0,.03],[.207,.138,.668,0,.01],[.298,.134,.557,0,-.005],[.37,.101,.363,0,-.035],[.385,.096,.189,0,-.044]]),Cd),0,0,0),t(Ad(_d([[-.133,.197,.203],[-.044,.481,.234],[.117,.576,.244]],.32),Od),0,0,.245);let i=Ad(_d([[-.101,.151,.156],[-.053,.279,.164],[-.017,.431,.171],[.048,.467,.194],[.081,.482,.193]],.28),Td,28052),a=i.geometry.getAttribute(`position`),o=new Ir(new Float32Array(a.count*3),3);for(let e=0;e<a.count;e++){let t=N.smoothstep(.083-a.getY(e),0,.119);o.setXYZ(e,t,.12+t,.32+t)}i.geometry.setAttribute(`color`,o),i.material.vertexColors=!0,i.material.roughness=.13,t(i,0,0,.288),t(Ad(_d([[-.254,.158,.122,0,-.058],[-.194,.206,.142,0,-.022],[-.098,.128,.134]]),Cd),0,0,.298);for(let e of[-1,1]){t(Md(.109,.152,.211,.197,.228),e*.138,-.145,.208,-e*.32,.13,e*.439),n(Cd,e*.22,-.09,.143,.082,.171,.231,-e*.26,.15,e*.418),t(Nd(.165,.126,Dd),e*.276,.012,-.047,kd),t(Nd(.142,.121,Cd,10),e*.31,.012,-.047,kd),n(Ed,e*.371,.014,-.045,.029,.191,.157),n(Cd,e*.389,.024,-.043,.045,.187,.13);let r=(n,r,i,a,o)=>t(Ad(new $i(i,r,a,8),o),e*(.302+n*.21),.072+n,-.063-n*.12,-e*.207,-.12);r(.071,.066,.056,.139,Od),r(.203,.052,.043,.148,wd),r(.28,.044,.044,.018,Dd),r(.427,.044,.028,.29,wd),r(.572,.028,.02,.02,wd),n(Cd,e*.139,-.019,-.231,.183,.219,.166,-e*.2)}for(let e of[-.133,.133])t(Nd(.019,.027,Ed,6),e,.144,.355,0,kd);return n(Od,0,.066,-.309,.27,.101,.065),r(0,.065,-.346,.147,.026,.021),xd(e),e}function Ld(){let e=new I;e.position.y=2.25;let{fit:t,panel:n}=Pd(e);for(let e of[-1,1])t(Nd(.043,.394,Ed),e*.227,.314,.224,-e*.227),t(Nd(.066,.17,Od),e*.248,.421,.224,-e*.227),t(Nd(.049,.62,Ed),e*.147,1.782,.139);t(Nd(.29,.8,Od),0,.29,0);for(let e=0;e<3;e++)t(Md(.55+e*.06,.63+e*.06,.143,.55,.59,Dd),0,.11+e*.165,0),n(Ed,0,.15+e*.165,.289,.28,.032,.042);t(Ad(_d([[.46,.66,.55],[.95,1.32,.85],[1.34,1.59,.82],[1.57,1.03,.63]]),Od),0,0,0),t(Nd(.236,.31,Dd),0,1.632,0);for(let e of[-1,1])t(Md(.264,.525,.523,.626,.77),e*.432,.788,.043,-e*.32),t(Md(.424,.462,.376,.269,.348),e*.478,1.299,.344,-e*.189,.04,e*.283),n(Od,e*.476,1.105,.456,.376,.136,.094,-e*.188,0,e*.283),t(Md(.216,.338,.266,.148,.162,wd),e*.459,.937,.46,-e*.152,.23,e*.303),n(Ed,e*.503,1.467,.495,.349,.019,.025,-e*.189,0,e*.283),t(Md(.49,.34,.22,.72,.53),e*.48,1.511,.014,e*.28),n(Cd,e*.442,1.626,-.052,.128,.175,.57,-e*.13,-.1),n(Cd,e*.598,1.02,-.249,.28,.59,.347,-e*.31),n(Ed,e*.331,.366,-.157,.092,.449,.116,-e*.27);t(Md(.324,.541,.593,.259,.292),0,.687,.327,0,.187),t(Md(.461,.651,.342,.271,.301),0,1.387,.354),t(Ad(_d([[.673,.216,.199,0,.423],[1.128,.573,.259,0,.526],[1.293,.544,.269,0,.508],[1.396,.401,.201,0,.456]]),Od),0,0,0),t(Ad(_d([[.722,.191,.153,0,.48],[.79,.272,.182,0,.523],[1.114,.507,.245,0,.564],[1.143,.496,.242,0,.564]]),wd),0,0,0),t(Ad(_d([[1.155,.502,.244,0,.566],[1.274,.485,.236,0,.554],[1.368,.363,.183,0,.508]]),wd),0,0,0),t(Md(.78,.94,.911,.472,.5,Dd),0,1.056,-.518);for(let e of[-1,1]){t(Md(.169,.252,.79,.45,.326),e*.471,1.157,-.6,-e*.16),n(Cd,e*.386,1.135,-.777,.163,.674,.12,-e*.073),n(wd,e*.388,1.341,-.839,.116,.123,.033,-e*.073);for(let t=0;t<4;++t)n(Ed,e*.176,1.28+t*.063,-.796,.247,.026,.117,0,-.29);t(Nd(.204,.345,Od),e*.25,.729,-.69);for(let n of[.546,.664,.776])t(Nd(.21,.048,Ed),e*.25,n,-.69);t(Ad(new $i(.14,.204,.175,20),Dd),e*.25,.469,-.69),t(Ad(new aa(.166,.017,6,24),Td,Td),e*.25,.388,-.69,0,kd)}for(let[e,n,r,i]of[[.305,.14,-.794,Ed],[.27,.118,-.854,Od],[.16,.09,-.915,Dd]])t(Nd(e,n,i),0,1.045,r,0,kd);return t(Ad(new aa(.203,.024,8,32),Td,Td),0,1.045,-.926),t(Ad(new $i(.09,.09,.04,6),Td,Td),0,1.045,-.966,0,kd),xd(e),e}function Rd(e){let t=new I,n=new I;t.position.set(e*.354,2.08,0),n.position.y=-.901;let r=Pd(t);r.fit(Nd(.197,.807,Dd),0,-.396,0),r.fit(Md(.384,.492,.545,.502,.561),0,-.459,.019),r.panel(Ed,e*.053,-.469,.288,.014,.469,.018,0,.054),r.panel(wd,e*.199,-.556,.03,.094,.262,.238,-e*.11),r.panel(Od,0,-.536,-.238,.227,.23,.076);for(let e of[-.066,.066])r.fit(Nd(.036,.331,Ed),e,-.659,-.24);let{fit:i,panel:a,lamp:o,bearing:s}=Pd(n);i(Nd(.191,.465,Od),0,0,0,kd),s(e*.205,0,0,.175,e),i(Md(.256,.442,.361,.182,.245,wd),0,.007,.213,0,.2),a(Dd,0,.073,.343,.199,.045,.039),i(Ad(_d([[-.927,.329,.365],[-.525,.49,.569,0,-.03],[-.169,.434,.409]]),Dd),0,0,0),i(Md(.432,.343,.64,.249,.193),0,-.5,.199,0,-.113);for(let e of[-.084,.084])a(Ed,e,-.499,.314,.012,.534,.016,0,-.154);a(Cd,0,-.481,.323,.149,.518,.029,0,-.154),a(Dd,0,-.725,.374,.115,.028,.021,0,-.15),i(Md(.157,.198,.573,.368,.441),e*.201,-.506,-.04,-e*.089),a(wd,e*.284,-.48,-.072,.042,.289,.137,-e*.091),i(Md(.349,.437,.479,.226,.221),0,-.436,-.231,0,-.176),a(Od,0,-.446,-.34,.257,.312,.073,0,-.176);for(let e=0;e<3;e++)a(Ed,0,-.476+e*.083,-.389-e*.011,.215,.027,.068,0,-.35);return o(0,-.567,-.365,.171,.038,.021),s(e*.188,-.854,0,.123,e),a(Od,0,-1.123,.143,.552,.112,.91),i(Md(.534,.453,.192,.876,.67,wd),0,-1.003,.147,0,-.052),i(Md(.457,.34,.209,.49,.333),0,-.921,.109,0,-.242),a(Cd,0,-.923,-.215,.409,.203,.176),a(Dd,0,-.997,-.313,.26,.09,.048),xd(t),xd(n),t.add(n),[t,n]}function zd(e){let t=new I,n=new I;t.position.set(e*.981,1.302,0),n.position.y=-.906;let{fit:r,panel:i,bearing:a}=Pd(t);r(Nd(.308,.725,Dd),0,0,0,kd),r(Nd(.334,.112,Od),-e*.185,.07,0,kd);let o=[[-.177,-.098,.185,.349,.537],[-.071,-.161,.207,.407,.693],[.106,-.229,.248,.499,.795],[.221,-.235,.203,.523,.816],[.344,-.195,.188,.477,.75],[.437,-.142,.166,.392,.623],[.499,-.074,.153,.271,.447],[.518,.012,.14,.194,.274]];for(let t of[Cd,wd,Dd])r(Ad(_d(o.map(([n,r,i,a,o])=>{let s=t===16053752?r:t===14760752?i+.005:i-.04,c=t===16053752?i-.005:t===14760752?a:i+.04;return[n,c-s,t===Dd?o-.044:o,e*(s+c)/2]}),.112),t),0,0,0);for(let t of[-1,1]){for(let n of[-.041,.118])r(Nd(.014,.025,Ed,6),e*n,.264,t*.392,0,kd);i(Dd,e*.053,.3,t*.388,.209,.035,.023,-e*.073,.154*t)}r(Nd(.169,.109,Od),e*.42,-.028,0,kd),r(Nd(.108,.079,Dd,10),e*.449,-.028,0,kd),r(Nd(.16,.659,Od),0,-.509,0),r(Md(.335,.439,.536,.391,.461),0,-.436,.016),i(Ed,e*.058,-.488,.227,.011,.36,.011,0,.065),i(Dd,0,-.694,.123,.174,.109,.105),i(Dd,e*.173,-.514,0,.086,.211,.213,-e*.134);for(let e of[-.084,.084])r(Nd(.032,.282,Ed),e,-.714,-.115);r(Nd(.171,.38,Od),0,-.906,0,kd),a(e*.167,-.906,0,.149,e);let s=Pd(n);s.panel(Ed,0,-.147,.134,.159,.184,.122),s.panel(Od,0,-.113,.182,.092,.14,.043),s.fit(Nd(.147,.713,Dd),0,-.434,0),s.fit(Md(.327,.462,.493,.391,.521),0,-.405,.025),s.fit(Md(.089,.14,.433,.331,.424,Cd),e*.191,-.344,0,-e*.152);for(let e of[-.093,.093])s.panel(Ed,e,-.407,.254,.012,.399,.014,0,.132),s.fit(Nd(.016,.023,Dd,6),e,-.569,.232,0,kd);s.panel(Od,0,-.349,-.206,.215,.27,.048,0,-.114),s.lamp(0,-.337,-.235,.076,.163,.017),s.fit(Md(.354,.391,.137,.388,.422,wd),0,-.676,.014),s.panel(Od,0,-.891,0,.326,.326,.31),s.panel(Cd,e*.139,-.884,-.02,.097,.234,.278);for(let e=0;e<4;e++)s.panel(Dd,0,-.775-e*.084,.158,.305,.073,.135);if(s.panel(Ed,-e*.129,-.867,.199,.103,.186,.117,-e*.399),e<0)s.fit(Nd(.142,.094,Ed),0,-1.045,.081),s.fit(Ad(new $i(.096,.096,.04,16),Td,Td),0,-1.092,.081);else{s.fit(Nd(.112,.521,Od),0,-1.011,.222);for(let e of[-.779,-1.121,-1.204])s.fit(Nd(.126,.04,Ed),0,e,.222);s.panel(wd,0,-1.131,.225,.469,.083,.154)}return xd(t),xd(n),t.add(n),[t,n]}var Bd=new L(5888255),Vd=2.2,Hd=6553475,Ud=16720968,Wd=class{constructor(){W(this,`group`,new I),W(this,`legL`,void 0),W(this,`legR`,void 0),W(this,`armL`,void 0),W(this,`armR`,void 0),W(this,`elbowL`,void 0),W(this,`elbowR`,void 0),W(this,`torso`,void 0),W(this,`head`,void 0),W(this,`saberBlade`,void 0),W(this,`saberGlow`,void 0),W(this,`saberTrails`,[]),W(this,`crimsonEmitter`,void 0),W(this,`crimsonEdge`,!1),W(this,`aegisParts`,[]),W(this,`aegisBarrier`,void 0),W(this,`aegisEnabled`,!1),W(this,`aegisPulseT`,0),W(this,`thrusterL`,void 0),W(this,`thrusterR`,void 0),W(this,`dashJetL`,void 0),W(this,`dashJetR`,void 0),W(this,`swingT`,-1),W(this,`swingStyle`,0),W(this,`chainedSwing`,!1),W(this,`aiming`,!1),W(this,`kneeL`,void 0),W(this,`kneeR`,void 0),W(this,`landT`,0),W(this,`flinchT`,0),W(this,`recoilT`,0),W(this,`dashT`,0),W(this,`prevYaw`,0),W(this,`bank`,0),W(this,`lean`,0),W(this,`wasAirborne`,!1),W(this,`flying`,!1),W(this,`muzzle`,void 0),W(this,`aimT`,0),W(this,`boostGlow`,0),W(this,`overdrive`,!1),W(this,`boostLitParts`,[]);let e=this.group;e.scale.set(-2.2,Vd,Vd),Fd(e),[this.legL,this.kneeL]=Rd(-1),[this.legR,this.kneeR]=Rd(1),e.add(this.legL,this.legR);let t=t=>{let n=new I;n.position.set(t,.48,-.42);let r=new z(new $i(.113,.01,2.1,12).rotateX(Math.PI/2),new R({color:12580863,toneMapped:!1}));r.position.z=-1.05;let i=new z(new $i(.22,.012,2.5,12).rotateX(Math.PI/2),new R({color:1477887,transparent:!0,opacity:.48,blending:2,depthWrite:!1,toneMapped:!1}));i.position.z=-1.2;let a=new Za(2399743,7,7,2);return a.position.z=-.65,n.add(i,r,a),n.visible=!1,e.add(n),n};this.dashJetL=t(-.37),this.dashJetR=t(.37),this.torso=Ld(),this.head=Id(),[this.armL,this.elbowL]=zd(-1),[this.armR,this.elbowR]=zd(1),this.torso.add(this.head,this.armL,this.armR),e.add(this.torso),this.muzzle=Ad(new ia(.05,10,6),16756968,16756968),this.muzzle.position.set(0,-1.07,.1),this.muzzle.visible=!1,this.elbowL.add(this.muzzle),this.thrusterL=Nd(.134,.16,16756820,14),this.thrusterL.position.set(-.25,.36,-.69);let n=this.thrusterL.material;n.emissive.setHex(16739108),n.emissiveIntensity=4.5,n.toneMapped=!1;let r=new z(new $i(.116,.008,1.18,12),new R({color:16773286,blending:2,depthWrite:!1,toneMapped:!1}));r.position.y=-.48;let i=new z(new $i(.206,.003,1.51,14),new R({color:16734751,transparent:!0,opacity:.38,blending:2,depthWrite:!1,toneMapped:!1}));i.position.y=-.5;let a=new Za(16738858,9,7,2);a.position.set(0,-.62,0),this.thrusterL.add(i,r,a),this.thrusterL.visible=!1,this.thrusterR=this.thrusterL.clone(),this.thrusterR.position.x=.25,this.torso.add(this.thrusterL,this.thrusterR),this.saberBlade=Ad(new $i(.073,.036,3.15,12),Hd,Hd),this.saberBlade.position.set(0,-2.82,.22),this.saberBlade.visible=!1,this.saberGlow=new z(new $i(.143,.081,3.2,12),new R({color:Hd,transparent:!0,opacity:.35,blending:2,depthWrite:!1})),this.saberBlade.add(this.saberGlow);for(let e=0;e<4;e++){let t=new z(new $i(.04+e*.023,.032,3.08,8),new R({color:Hd,transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1}));t.position.set(0,-2.82,.22),t.visible=!1,this.elbowR.add(t),this.saberTrails.push(t)}this.crimsonEmitter=Nd(.145,.18,Ud,12),this.crimsonEmitter.position.set(0,-1.23,.22);let o=this.crimsonEmitter.material;o.emissive.setHex(9307677),o.emissiveIntensity=2.2,this.crimsonEmitter.visible=!1,this.elbowR.add(this.crimsonEmitter),this.elbowR.add(this.saberBlade),this.buildAegisArmor(),this.aegisBarrier=new z(new ta(2.35,1),new R({color:4582143,transparent:!0,opacity:0,blending:2,depthWrite:!1,wireframe:!0,toneMapped:!1})),this.aegisBarrier.position.y=2.45,this.aegisBarrier.scale.set(.72,1.18,.72),this.aegisBarrier.visible=!1,this.group.add(this.aegisBarrier)}setCrimsonEdge(e){this.crimsonEdge=e,this.crimsonEmitter.visible=e;let t=this.saberBlade.material;t.color.setHex(e?Ud:Hd),t.emissive.setHex(e?16714546:Hd),t.emissiveIntensity=e?3.6:1.65,t.toneMapped=!e;let n=this.saberGlow.material;n.color.setHex(e?16717373:Hd),n.opacity=e?.58:.35;for(let t of this.saberTrails)t.material.color.setHex(e?16717636:Hd)}setAegisArmor(e){this.aegisEnabled=e;for(let t of this.aegisParts)t.visible=e;e||(this.aegisPulseT=0,this.aegisBarrier.visible=!1)}pulseAegis(){this.aegisEnabled&&(this.aegisPulseT=.34,this.aegisBarrier.visible=!0)}buildAegisArmor(){let e=(e,t)=>(t.visible=!1,e.add(t),this.aegisParts.push(t),t);for(let t of[-1,1]){let n=Md(.228,.428,.667,.212,.249,Cd);n.position.set(t*.501,1.133,.504),n.rotation.set(.089,t*.245,-t*.176),e(this.torso,n);let r=jd(.049,.45,.066,Td);r.position.set(t*.373,1.118,.642),r.rotation.x=.137;let i=r.material;i.emissive.setHex(556445),i.emissiveIntensity=1.8,e(this.torso,r);let a=Md(.66,.46,.24,.76,.58,Cd);a.position.set(t*.08,.518,-.02),a.rotation.z=t*-.1,e(t<0?this.armL:this.armR,a);let o=Md(.46,.36,.58,.16,.12,Cd);o.position.set(t*.05,-.387,.271),o.rotation.x=.163,e(t<0?this.elbowL:this.elbowR,o);let s=Md(.39,.368,.459,.14,.1,Cd);s.position.set(t*.04,-.49,.295),e(t<0?this.legL:this.legR,s);let c=Md(.5,.36,.66,.16,.11,Cd);c.position.set(t*.04,-.52,.348),c.rotation.x=-.156,e(t<0?this.kneeL:this.kneeR,c)}let t=Nd(.145,.095,2303531,8);t.rotation.x=Math.PI/2,t.position.set(0,1.156,.693),e(this.torso,t);let n=Nd(.098,.041,Td,8);n.rotation.x=Math.PI/2,n.position.set(0,1.156,.744);let r=n.material;r.emissive.setHex(Td),r.emissiveIntensity=2.5,e(this.torso,n);for(let t of[-1,1]){let n=Md(.13,.2,.74,.42,.3,Cd);n.position.set(t*.563,1.15,-.74),n.rotation.z=t*-.18,n.rotation.x=-.1,e(this.torso,n)}}setThrusters(e){this.thrusterL.visible=e,this.thrusterR.visible=e,this.flying=e}setOverdrive(e){this.overdrive=e,e||(this.dashJetL.visible=!1,this.dashJetR.visible=!1,this.setBoostGlow(0))}setDashThrusters(e){let t=e&&this.overdrive;this.dashJetL.visible=t,this.dashJetR.visible=t}setBoostGlow(e){if(this.overdrive||(e=0),e<=.001&&this.boostGlow<=.001)return;this.boostGlow=e,this.boostLitParts.length||this.group.traverse(e=>{let t=e,n=t.material;t.isMesh&&n&&`emissive`in n&&this.boostLitParts.push(t)});let t=e*e,n=t*.55/ad.value;for(let e of this.boostLitParts){let r=e.material,i=r.userData.boostBase??(r.userData.boostBase=r.emissive.clone()),a=r.userData.boostBaseI??(r.userData.boostBaseI=r.emissiveIntensity??1);r.emissive.copy(i).lerp(Bd,n),r.emissiveIntensity=a+(1-a)*t}}flickerThrusters(e){if(!this.thrusterL.visible)return;let t=.85+Math.abs(Math.sin(e*31))*.5;this.thrusterL.scale.set(1,t,1),this.thrusterR.scale.set(1,1.35-(t-.85),1)}animate(e,t,n,r){if(this.flickerThrusters(e),this.dashJetL.visible){let t=.82+Math.abs(Math.sin(e*43))*.5,n=1+this.boostGlow*this.boostGlow*1.6;this.dashJetL.scale.set(1,1,t*n),this.dashJetR.scale.set(1,1,(1.32-(t-.82))*n)}if(this.landT=Math.max(0,this.landT-r),this.flinchT=Math.max(0,this.flinchT-r),this.recoilT=Math.max(0,this.recoilT-r),this.dashT=Math.max(0,this.dashT-r),this.aegisPulseT=Math.max(0,this.aegisPulseT-r),this.aegisBarrier.visible){let t=this.aegisPulseT/.34,n=Math.sin(Math.max(0,t)*Math.PI),i=this.aegisBarrier.material;i.opacity=n*.48;let a=1+(1-t)*.12;this.aegisBarrier.scale.set(.72*a,1.18*a,.72*a),this.aegisBarrier.rotation.y+=r*1.8,this.aegisBarrier.rotation.x=Math.sin(e*2.4)*.04,this.aegisPulseT<=0&&(this.aegisBarrier.visible=!1)}n&&this.wasAirborne&&(this.landT=.18),this.wasAirborne=!n;let i=this.group.rotation.y-this.prevYaw;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;this.prevYaw=this.group.rotation.y;let a=Math.min(1,t/20),o=n?a*.2+this.dashT*.9:this.flying?.38:.16,s=Math.max(-.32,Math.min(.32,-i*7));this.lean+=(o-this.lean)*Math.min(1,r*7),this.bank+=(s-this.bank)*Math.min(1,r*6);let c=Math.min(1,t/9),l=e*(7+a*5);if(n&&c>.05){let e=Math.sin(l),t=Math.sin(l+Math.PI);this.legL.rotation.x=e*.66*c,this.legR.rotation.x=t*.66*c,this.kneeL.rotation.x=(.18+Math.max(0,-e)*1.22)*c,this.kneeR.rotation.x=(.18+Math.max(0,-t)*1.22)*c,this.armL.rotation.x=t*.48*c,this.armR.rotation.x=e*.36*c+.08,this.elbowL.rotation.x=-(.16+Math.max(0,t)*.34)*c,this.elbowR.rotation.x=-(.2+Math.max(0,e)*.28)*c,this.legL.rotation.z=-.025*c,this.legR.rotation.z=.025*c,this.armL.rotation.z=-.04,this.armR.rotation.z=.04,this.group.position.y+=(.055+Math.abs(Math.sin(l))*.11)*c,this.torso.rotation.y=-e*.13*c,this.torso.rotation.z=-e*.035*c,this.head.rotation.y=e*.06*c,this.head.rotation.z=e*.025*c}else if(n){let t=1-Math.exp(-r*8),n=Math.sin(e*1.55),i=Math.sin(e*.68);this.legL.rotation.x=N.lerp(this.legL.rotation.x,-.045+i*.008,t),this.legR.rotation.x=N.lerp(this.legR.rotation.x,-.025-i*.008,t),this.kneeL.rotation.x=N.lerp(this.kneeL.rotation.x,.17-i*.018,t),this.kneeR.rotation.x=N.lerp(this.kneeR.rotation.x,.2+i*.018,t),this.legL.rotation.z=N.lerp(this.legL.rotation.z,-.055,t),this.legR.rotation.z=N.lerp(this.legR.rotation.z,.055,t),this.armL.rotation.x=N.lerp(this.armL.rotation.x,.055+n*.018,t),this.armR.rotation.x=N.lerp(this.armR.rotation.x,.035-n*.014,t),this.armL.rotation.z=N.lerp(this.armL.rotation.z,-.08,t),this.armR.rotation.z=N.lerp(this.armR.rotation.z,.08,t),this.elbowL.rotation.x=N.lerp(this.elbowL.rotation.x,-.24,t),this.elbowR.rotation.x=N.lerp(this.elbowR.rotation.x,-.28,t),this.torso.rotation.y=N.lerp(this.torso.rotation.y,i*.018,t),this.torso.rotation.z=N.lerp(this.torso.rotation.z,-i*.012,t),this.head.rotation.x=N.lerp(this.head.rotation.x,-.018,t),this.head.rotation.y=N.lerp(this.head.rotation.y,-i*.02,t),this.head.rotation.z=N.lerp(this.head.rotation.z,i*.008,t),this.torso.position.y=N.lerp(this.torso.position.y,2.25+n*.012,t)}else{let t=Math.sin(e*5.5),n=Math.sin(e*2.3);this.flying?(this.legL.rotation.x=-.88+t*.05,this.kneeL.rotation.x=1.65+t*.08,this.legR.rotation.x=.18-t*.035,this.kneeR.rotation.x=.2+t*.025,this.legL.rotation.z=.12,this.legR.rotation.z=-.05,this.armL.rotation.x=-.45+t*.05,this.armR.rotation.x=.22-t*.04,this.armL.rotation.z=-.34,this.armR.rotation.z=.24,this.elbowL.rotation.x=-(.82+t*.05),this.elbowR.rotation.x=-(.34-t*.03),this.torso.rotation.y=n*.07,this.torso.rotation.z=-.08+n*.025,this.head.rotation.x=-.18,this.head.rotation.y=-n*.06,this.head.rotation.z=.05,this.group.position.y+=t*.055):(this.legL.rotation.x=-.22+t*.08,this.legR.rotation.x=.3-t*.08,this.kneeL.rotation.x=.82,this.kneeR.rotation.x=.32,this.legL.rotation.z=0,this.legR.rotation.z=0,this.armL.rotation.x=-.12,this.armR.rotation.x=-.06,this.armL.rotation.z=-.34,this.armR.rotation.z=.34,this.elbowL.rotation.x=-.48,this.elbowR.rotation.x=-.42,this.torso.rotation.y*=.85,this.head.rotation.x=-.08,this.head.rotation.y*=.82,this.head.rotation.z*=.82)}if(this.landT>0){let e=this.landT/.18,t=Math.sin(e*Math.PI)*.28;this.kneeL.rotation.x+=t,this.kneeR.rotation.x+=t,this.legL.rotation.x+=t*.25,this.legR.rotation.x+=t*.25,this.group.position.y-=t*.62}if(this.group.rotation.z=this.bank,this.torso.rotation.x=this.lean+(this.flinchT>0?-Math.sin(this.flinchT/.22*Math.PI)*.28:0),this.swingT<0){let e=1-Math.exp(-r*11);this.armL.rotation.y=N.lerp(this.armL.rotation.y,0,e),this.armR.rotation.y=N.lerp(this.armR.rotation.y,0,e),this.elbowL.rotation.y=N.lerp(this.elbowL.rotation.y,0,e),this.elbowR.rotation.y=N.lerp(this.elbowR.rotation.y,0,e),this.elbowL.rotation.z=N.lerp(this.elbowL.rotation.z,0,e),this.elbowR.rotation.z=N.lerp(this.elbowR.rotation.z,0,e)}if(this.swingT>=0){this.swingT+=r/.62;let e=this.swingT,t=this.swingStyle,n=t===2,i=t===0,a=t===1,o=t===1?-1:1;this.saberBlade.visible=!0;let s=e<.14?e/.14:e>.86?Math.max(0,(1-e)/.14):1,c=this.crimsonEdge?1.28:1;this.saberBlade.scale.set(c,Math.max(.05,s),c),this.saberBlade.position.y=-2.82+(1-s)*1.58;let l=e>.2&&e<.74?Math.sin((e-.2)/.54*Math.PI):0;for(let e=0;e<this.saberTrails.length;e++){let n=this.saberTrails[e],r=n.material;n.visible=l>.01,r.opacity=l*(.24-e*.035)*(this.crimsonEdge?1.45:1),n.position.y=this.saberBlade.position.y,n.scale.set(c,Math.max(.05,s),c);let i=t===1?-1:1;n.rotation.z=a?i*(.015+e*.025)*l:i*(.055+e*.065)*l,n.rotation.y=-i*e*.035*l}if(e<.34){let t=1-(1-e/.34)*(1-e/.34);n?(this.armR.rotation.x=N.lerp(.035,-2.2,t),this.armR.rotation.z=N.lerp(.08,.14,t),this.armL.rotation.x=N.lerp(.055,-.78,t),this.armL.rotation.z=N.lerp(-.08,.24,t),this.elbowR.rotation.x=N.lerp(-.28,-1.02,t),this.elbowL.rotation.x=N.lerp(-.24,-.92,t),this.armR.rotation.y=-.12*t,this.armL.rotation.y=.22*t,this.elbowR.rotation.y=.18*t,this.elbowL.rotation.y=-.18*t,this.elbowR.rotation.z=-.1*t,this.elbowL.rotation.z=.05*t,this.torso.rotation.y=.22*t,this.torso.rotation.x=this.lean-.15*t):(this.armR.rotation.x=N.lerp(this.chainedSwing?-.72:.035,i?-1.48:-1.38,t),this.armR.rotation.z=N.lerp(.08,a?-.18:-.48*o,t),this.armL.rotation.x=N.lerp(.055,-.62,t),this.armL.rotation.z=N.lerp(-.08,.18*o,t),this.elbowR.rotation.x=N.lerp(-.28,a?-.06:-1.02,t),this.elbowL.rotation.x=N.lerp(-.24,-.78,t),this.armR.rotation.y=(a?0:-.54*o)*t,this.armL.rotation.y=.18*o*t,this.elbowR.rotation.y=(a?-.08:.38*o)*t,this.elbowL.rotation.y=-.2*o*t,this.elbowR.rotation.z=(a?-.62:-.13*o)*t,this.elbowL.rotation.z=.08*o*t,this.torso.rotation.y=(a?-.3:.58*o)*t,this.torso.rotation.x=this.lean-(i?.16:.06)*t),this.torso.rotation.z=-.12*t*o,this.head.rotation.y=-.2*t*o,this.legL.rotation.x=N.lerp(-.045,-.12*o,t),this.legR.rotation.x=N.lerp(-.025,.12*o,t),this.legL.rotation.z=N.lerp(-.055,-.11,t),this.legR.rotation.z=N.lerp(.055,.11,t),this.kneeL.rotation.x=N.lerp(.17,o>0?.36:.58,t),this.kneeR.rotation.x=N.lerp(.2,o>0?.58:.36,t)}else if(e<.64){let t=1-(1-(e-.34)/.3)**3;n?(this.armR.rotation.x=-2.2+2.78*t,this.armR.rotation.z=.14-.3*t,this.armL.rotation.x=N.lerp(-.78,-.5,t),this.armL.rotation.z=N.lerp(.24,.12,t),this.elbowR.rotation.x=-(1.02-.74*t),this.elbowL.rotation.x=N.lerp(-.92,-.62,t),this.armR.rotation.y=N.lerp(-.12,.18,t),this.armL.rotation.y=N.lerp(.22,-.08,t),this.elbowR.rotation.y=N.lerp(.18,-.1,t),this.elbowL.rotation.y=N.lerp(-.12,.08,t),this.elbowR.rotation.z=N.lerp(-.1,.08,t),this.elbowL.rotation.z=N.lerp(.08,-.05,t),this.torso.rotation.y=.22-.38*t,this.torso.rotation.x=this.lean-.15+.49*t):(this.armR.rotation.x=i?N.lerp(-1.48,-.88,t):N.lerp(-1.38,-1.46,t),this.armR.rotation.z=a?N.lerp(-.18,.18,t):(-.48+1.26*t)*o,this.armL.rotation.x=-.62-.08*t,this.armL.rotation.z=(.18+.1*t)*o,this.elbowR.rotation.x=a?N.lerp(-.06,-.1,t):-(1.02-.68*t),this.elbowL.rotation.x=-(.78-.18*t),this.armR.rotation.y=a?0:N.lerp(-.54,.82,t)*o,this.armL.rotation.y=N.lerp(.18,-.16,t)*o,this.elbowR.rotation.y=a?N.lerp(-.08,.08,t):N.lerp(.38,-.28,t)*o,this.elbowL.rotation.y=N.lerp(-.2,.16,t)*o,this.elbowR.rotation.z=a?N.lerp(-.62,.62,t):N.lerp(-.13,.12,t)*o,this.elbowL.rotation.z=N.lerp(.08,-.07,t)*o,this.torso.rotation.y=a?N.lerp(-.3,.36,t):(.58-1.25*t)*o,this.torso.rotation.x=i?this.lean-.16+.42*t:this.lean-.06+.18*t),this.torso.rotation.z=(-.12+.28*t)*o,this.head.rotation.y=(-.2+.34*t)*o,this.legL.rotation.x=(-.12+.22*t)*o,this.legR.rotation.x=(.12-.22*t)*o,this.legL.rotation.z=-.11,this.legR.rotation.z=.11;let r=o>0?.36:.58,s=o>0?.58:.36,c=o>0?.66:.3,l=o>0?.3:.66;this.kneeL.rotation.x=N.lerp(r,c,t),this.kneeR.rotation.x=N.lerp(s,l,t)}else if(e<1){let t=(e-.64)/.36,r=t*t*(3-2*t),s=Math.sin(t*Math.PI)*.12;if(n)this.armR.rotation.x=N.lerp(.58+s,.035,r),this.armR.rotation.z=N.lerp(-.16,.08,r),this.armL.rotation.x=N.lerp(-.5,.055,r),this.armL.rotation.z=N.lerp(.12,-.08,r),this.elbowR.rotation.x=N.lerp(-.28,-.28,r),this.elbowL.rotation.x=N.lerp(-.42,-.24,r),this.armR.rotation.y=N.lerp(.18,0,r),this.armL.rotation.y=N.lerp(-.12,0,r),this.elbowR.rotation.y=N.lerp(-.1,0,r),this.elbowL.rotation.y=N.lerp(.08,0,r),this.elbowR.rotation.z=N.lerp(.08,0,r),this.elbowL.rotation.z=N.lerp(-.05,0,r),this.torso.rotation.x=this.lean+.34*(1-r);else{let e=i?-.88:a?-1.46:.12,t=this.chainedSwing?-.72:.035;this.armR.rotation.x=N.lerp(e-s,t,r),this.armR.rotation.z=N.lerp(a?.18:.78*o,.08,r),this.armL.rotation.x=N.lerp(-.7,.055,r),this.armL.rotation.z=N.lerp(.28*o,-.08,r),this.elbowR.rotation.x=N.lerp(a?-.1:-.34,-.28,r),this.elbowL.rotation.x=N.lerp(-.56,-.24,r),this.armR.rotation.y=N.lerp(a?0:.82*o,0,r),this.armL.rotation.y=N.lerp(-.42*o,0,r),this.elbowR.rotation.y=N.lerp(-.28*o,0,r),this.elbowL.rotation.y=N.lerp(.16*o,0,r),this.elbowR.rotation.z=N.lerp(a?.62:.12*o,0,r),this.elbowL.rotation.z=N.lerp(-.07*o,0,r),this.torso.rotation.x=this.lean+.2*(1-r)}this.torso.rotation.y=(n?-.16:a?.36:-.67*o)*(1-r),this.torso.rotation.z=.16*o*(1-r),this.legL.rotation.x=N.lerp(o>0?.1:-.1,-.045,r),this.legR.rotation.x=N.lerp(o>0?-.1:.1,-.025,r),this.kneeL.rotation.x=N.lerp(o>0?.66:.3,.17,r),this.kneeR.rotation.x=N.lerp(o>0?.3:.66,.2,r),this.legL.rotation.z=N.lerp(-.11,-.055,r),this.legR.rotation.z=N.lerp(.11,.055,r),this.head.rotation.y=(n?.06:.14*o)*(1-r)}else{this.swingT=-1,this.chainedSwing=!1,this.saberBlade.visible=!1;let e=this.crimsonEdge?1.28:1;this.saberBlade.scale.set(e,1,e),this.saberBlade.position.y=-2.82;for(let e of this.saberTrails)e.visible=!1}}else n&&c>.05&&(this.armR.rotation.x=Math.sin(l)*.42*c);if(this.aimT-=r,this.aiming||this.aimT>0){let e=this.recoilT>0?Math.sin(this.recoilT/.18*Math.PI)*.5:0;this.armL.rotation.x=-Math.PI/2+e,this.armL.rotation.z=-.16,this.elbowL.rotation.x=-(.12+e*.22),this.armR.rotation.x=.28,this.armR.rotation.z=.2,this.elbowR.rotation.x=-.48,this.legL.rotation.x=.3,this.kneeL.rotation.x=1.02,this.legR.rotation.x=-.16,this.kneeR.rotation.x=.34,this.legL.rotation.z=-.13,this.legR.rotation.z=.13,this.torso.rotation.y+=.18+e*.12,this.torso.rotation.x+=.1,this.head.rotation.y=-.12,this.head.rotation.x=-.05}}fireRifle(e){this.aimT=.3,this.recoilT=.18,this.armL.rotation.x=-Math.PI/2,this.group.updateMatrixWorld(!0),this.muzzle.getWorldPosition(e)}startSwing(e=0,t=!1){return this.swingT>=0&&this.swingT<.7?!1:(this.chainedSwing=t,this.swingT=0,this.swingStyle=e%3,!0)}};function G(e,t,n){return{paint:n,min:[e[0]-t[0],e[1]-t[1],e[2]-t[2]],max:[e[0]+t[0],e[1]+t[1],e[2]+t[2]],d(n,r,i){let a=(n-e[0])/t[0],o=(r-e[1])/t[1],s=(i-e[2])/t[2],c=Math.hypot(a,o,s),l=Math.hypot(a/t[0],o/t[1],s/t[2]);return l===0?-Math.min(t[0],t[1],t[2]):c*(c-1)/l}}}function Gd(e,t,n){return G(e,[t,t,t],n)}function K(e,t,n,r,i){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=a*a+o*o+s*s||1e-6,l=n-r,u=c-l*l,d=1/c,f=Math.max(n,r);return{paint:i,min:[Math.min(e[0],t[0])-f,Math.min(e[1],t[1])-f,Math.min(e[2],t[2])-f],max:[Math.max(e[0],t[0])+f,Math.max(e[1],t[1])+f,Math.max(e[2],t[2])+f],d(t,i,f){let p=t-e[0],m=i-e[1],h=f-e[2],g=p*a+m*o+h*s,_=g-c,v=p*c-a*g,y=m*c-o*g,b=h*c-s*g,x=v*v+y*y+b*b,S=g*g*c,C=_*_*c,w=Math.sign(l)*l*l*x;return Math.sign(_)*u*C>w?Math.sqrt(x+C)*d-r:Math.sign(g)*u*S<w?Math.sqrt(x+S)*d-n:(Math.sqrt(x*u*d)+g*l)*d-n}}}function Kd(e,t,n){let r=[];for(let i=0;i<e.length-1;i++)r.push(K(e[i],e[i+1],t[i],t[i+1],n));return r}function qd(e,t,n,r){return{paint:r,min:[e[0]-t[0]-n,e[1]-t[1]-n,e[2]-t[2]-n],max:[e[0]+t[0]+n,e[1]+t[1]+n,e[2]+t[2]+n],d(r,i,a){let o=Math.abs(r-e[0])-t[0],s=Math.abs(i-e[1])-t[1],c=Math.abs(a-e[2])-t[2];return Math.hypot(Math.max(o,0),Math.max(s,0),Math.max(c,0))+Math.min(Math.max(o,s,c),0)-n}}}function Jd(e,t,n){let r=(e,r)=>t[e]+(r-t[e])/n[e];return{paint:e.paint,min:[Math.min(r(0,e.min[0]),r(0,e.max[0])),Math.min(r(1,e.min[1]),r(1,e.max[1])),Math.min(r(2,e.min[2]),r(2,e.max[2]))],max:[Math.max(r(0,e.min[0]),r(0,e.max[0])),Math.max(r(1,e.min[1]),r(1,e.max[1])),Math.max(r(2,e.min[2]),r(2,e.max[2]))],d:(r,i,a)=>e.d(t[0]+(r-t[0])*n[0],t[1]+(i-t[1])*n[1],t[2]+(a-t[2])*n[2])}}function Yd(e,t,n,r,i,a,o){let s=K(e,t,n,r,o),c=t[0]-e[0],l=t[1]-e[1],u=t[2]-e[2],d=Math.hypot(c,l,u)||1,f=c/d,p=l/d,m=u/d,h=a[0]*f+a[1]*p+a[2]*m,g=a[0]-h*f,_=a[1]-h*p,v=a[2]-h*m,y=Math.hypot(g,_,v)||1;g/=y,_/=y,v/=y;let b=i/2;return{paint:o,min:[s.min[0]-b,s.min[1]-b,s.min[2]-b],max:[s.max[0]+b,s.max[1]+b,s.max[2]+b],d(t,n,r){let i=(t-e[0])*g+(n-e[1])*_+(r-e[2])*v;return Math.max(s.d(t-i*g,n-i*_,r-i*v),Math.abs(i)-b)}}}function Xd(e,t,n,r){return{paint:e.paint,min:[e.min[0]-t,e.min[1]-t,e.min[2]-t],max:[e.max[0]+t,e.max[1]+t,e.max[2]+t],d:(i,a,o)=>e.d(i,a,o)+(ef(i*n,a*n,o*n,r)-.5)*t*2}}function Zd(e){let t=[...e];for(let n of e)t.push({paint:n.paint,min:[-n.max[0],n.min[1],n.min[2]],max:[-n.min[0],n.max[1],n.max[2]],d:(e,t,r)=>n.d(-e,t,r)});return t}var Qd=e=>e-Math.floor(e),$d=(e,t,n,r)=>Qd(Math.sin(e*127.1+t*311.7+n*74.7+r*19.19)*43758.5453);function ef(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=(e,t,n)=>e+(t-e)*n,m=(e,t,n)=>$d(i+e,a+t,o+n,r);return p(p(p(m(0,0,0),m(1,0,0),u),p(m(0,1,0),m(1,1,0),u),d),p(p(m(0,0,1),m(1,0,1),u),p(m(0,1,1),m(1,1,1),u),d),f)}var tf=(e,t,n)=>{if(n<=0)return Math.min(e,t);let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},nf=(e,t,n,r,i)=>t>e.min[0]-i&&t<e.max[0]+i&&n>e.min[1]-i&&n<e.max[1]+i&&r>e.min[2]-i&&r<e.max[2]+i,rf=e=>({add:e.add,hard:e.hard??[],cut:e.cut??[],blend:e.blend,cell:e.cell}),af=0;function of(e,t,n,r){let i=e.blend+e.cell*2,a=1/0,o=1/0,s=0;for(let c of e.add){if(!nf(c,t,n,r,i))continue;let l=c.d(t,n,r);a=a===1/0?l:tf(a,l,e.blend),l<o&&(o=l,s=c.paint)}for(let c of e.hard){if(!nf(c,t,n,r,i))continue;let l=c.d(t,n,r);l<a&&(a=l),l<=0&&l<o+e.cell&&(o=l,s=c.paint)}for(let o of e.cut)nf(o,t,n,r,i)&&(a=Math.max(a,-o.d(t,n,r)));return af=s,a}function sf(e,t,n){let r=e.blend+e.cell*2,i=e=>e.max[2]+r>t&&e.min[2]-r<n;return{add:e.add.filter(i),hard:e.hard.filter(i),cut:e.cut.filter(i),blend:e.blend,cell:e.cell}}function cf(e,t){let n=e.blend+e.cell*2,r=e=>e.max[1]+n>t&&e.min[1]-n<t;return{add:e.add.filter(r),hard:e.hard.filter(r),cut:e.cut.filter(r),blend:e.blend,cell:e.cell}}var lf=(e,t)=>(Math.floor(e/t)+.5)*t;function uf(e,t,n,r=120,i=0){let a=rf(e),o=Math.hypot(n[0],n[1],n[2])||1,s=n[0]/o,c=n[1]/o,l=n[2]/o;for(let e=0;e<r;){let n=t[0]+s*e,r=t[1]+c*e,o=t[2]+l*e,u=of(a,n,r,o);if(u<=0)return[n,r,o];e+=i>0?i:Math.max(.02,Math.min(u===1/0?1:u*.5,1))}return null}function df(e,t,n,r=60){let i=uf(e,[t,r,n],[0,-1,0],r*2);return i?i[1]:NaN}function ff(e,t,n,r,i=t.paint){let a=rf(e);return{paint:i,min:t.min,max:t.max,d(i,o,s){let c=t.d(i,o,s);if(c>e.cell)return c;let l=of(a,i,o,s),u=Math.max(c,-l-n);return r?Math.max(u,l):u}}}var pf=[];for(let e=0;e<8;e++)for(let t=0;t<3;t++){let n=1<<t;e&n||pf.push([e,e|n,t])}function mf(e){let t=[...e.add,...e.hard??[]],n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let e of t)for(let t=0;t<3;t++)n[t]=Math.min(n[t],e.min[t]),r[t]=Math.max(r[t],e.max[t]);let i=e.cell/2,a=e.blend+2*i,[o,s,c]=n.map(e=>Math.floor((e-a)/i)*i),l=[o,s,c],[u,d,f]=r.map((e,t)=>Math.ceil((e+a-l[t])/i)+1),p=u*d,m=p*f,h=rf(e),g=new Float32Array(m).fill(i*2),_=new Uint8Array(m);for(let e=0;e<f;e++){let t=c+e*i,n=sf(h,t,t);for(let r=0;r<d;r++){let a=s+r*i,c=cf(n,a);if(!(!c.add.length&&!c.hard.length))for(let n=0,s=e*p+r*u;n<u;n++,s++)g[s]=Math.min(i*2,of(c,o+n*i,a,t)),_[s]=af}}let v=[1,u,p],y=[0,1,u,u+1,p,p+1,p+u,p+u+1],b=new Uint32Array(m),x=[],S=[],C=[];for(let e=0;e<f-1;e++)for(let t=0;t<d-1;t++)for(let n=0,r=e*p+t*u;n<u-1;n++,r++){let a=0;for(let e=0;e<8;e++)g[r+y[e]]<=0&&(a|=1<<e);if(a===0||a===255)continue;let l=0,u=0,d=0,f=0,p=-1/0,m=0;for(let[e,t,n]of pf){let i=r+y[e],a=r+y[t],o=g[i],s=g[a];if(o<=0==s<=0)continue;let c=o/(o-s);l+=n===0?c:e&1,u+=n===1?c:e>>1&1,d+=n===2?c:e>>2,f++;let h=o<=0?i:a;g[h]>p&&(p=g[h],m=_[h])}let h=b[r]=x.length;x.push(m),S.push(o+(n+l/f)*i,s+(t+u/f)*i,c+(e+d/f)*i);for(let e=0;e<3;e++){if(g[r]<=0==g[r+v[e]]<=0)continue;let t=v[(e+1)%3],n=v[(e+2)%3],i=b[r-t],a=b[r-t-n],o=b[r-n];g[r]<=0?C.push(h,i,a,h,a,o):C.push(h,o,a,h,a,i)}}let w=new Zr;w.setAttribute(`position`,new zr(S,3)),w.setIndex(C),w.computeVertexNormals();let T=w.getAttribute(`normal`),E=new Float32Array(S.length),ee=new L;for(let t=0;t<x.length;++t){let n=S[t*3],r=S[t*3+1],a=S[t*3+2],l=[T.getX(t),T.getY(t),T.getZ(t)];ee.setHex(e.paint(x[t],[n,r,a],l));let d=Math.round((n-o)/i+l[0]*1.6),f=Math.round((r-s)/i+l[1]*1.6),m=Math.round((a-c)/i+l[2]*1.6),h=g[d+f*u+m*p]??i*2,_=N.clamp(h/i,0,1.5);ee.multiplyScalar((.55+.3*_)*(.94+.06*$d(n,r,a,e.seed??1))),ee.toArray(E,t*3)}return w.setAttribute(`color`,new Ir(E,3)),w.computeBoundingSphere(),w.computeBoundingBox(),w}var hf=new Map;function gf(e,t){let n=hf.get(e);return n||(n=mf(t()),n.name=e,hf.set(e,n)),n}function _f(e){if(hf.has(e.key))return;let t=new Zr;t.name=e.key;for(let n of[`position`,`normal`,`color`])t.setAttribute(n,new Ir(e[n],3));t.setIndex(new Ir(e.index,1)),t.computeBoundingSphere(),t.computeBoundingBox(),hf.set(e.key,t)}function vf(e=.56,t=.04){let n=new ga({vertexColors:!0,roughness:e,metalness:t});return n.userData.hide=!0,n}var q=.36,yf=new L,bf=new L,xf=(e,t,n)=>yf.setHex(e).lerp(bf.setHex(t),Math.max(0,Math.min(1,n))).getHex(),Sf=(e,t)=>yf.setHex(e).multiplyScalar(t).getHex(),Cf=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function wf(e,t,n,r,i,a=0){let o=(ef(n[0]*1.1,n[1]*1.1,n[2]*1.1,i+7)-.5)*.7,s=Cf(.15,-.6,r[1]-a+o),c=.84+.16*ef(n[0]*.75,n[1]*.75,n[2]*.75,i);return Sf(xf(e,t,s),c)}var Tf={BACK:3095091,BELLY:10262396,SCUTE:11840909,BROW:2502441,PLATE:14081506,PLATE_TIP:10405596,CLAW:15130571,TOOTH:15854816,MOUTH:5972518},Ef=[0,11.55,7.35],Df=null;function Of(){if(!Df){let e=12.46,t=5.05;Df=[(uf(Pf(),[5,e,t],[-1,0,0],5)?.[0]??1.3)-.04,e,t]}return Df}var kf=[2.2,6.4,-.8],Af=[0,6.25,-2.6],jf=[0,9.7,-1.55];function Mf(e,t,n){if(e===0||e===1){let e=Of();if(Math.hypot(Math.abs(t[0])-e[0],t[1]-e[1],t[2]-e[2])<.62)return Sf(Tf.BROW,.7)}switch(e){case 1:return wf(Tf.BROW,Tf.BACK,t,n,3);case 2:return Tf.CLAW;case 3:return Tf.TOOTH;case 4:return n[1]>.45?Tf.MOUTH:wf(Tf.BACK,Tf.BELLY,t,n,5,.25);case 5:{let e=Cf(0,1,(t[1]-9)/4);return xf(Tf.PLATE,Tf.PLATE_TIP,e*.7)}default:if(n[2]>.25&&n[1]<.55&&Math.abs(t[0])<1.55&&t[1]>5.2&&t[1]<10.6&&t[2]>-.5){let e=Math.abs(t[1]*1.45%1-.5)<.12?.82:1;return Sf(Tf.SCUTE,e)}return wf(Tf.BACK,Tf.BELLY,t,n,1,.2)}}var Nf=null;function Pf(){if(Nf)return Nf;{let e=[G([0,9.1,.8],[2.45,2.3,2.35],0),G([0,7.3,.1],[2.6,2.3,2.5],0),G([0,6.6,-1.4],[2.35,1.95,2.25],0),K([0,10.3,1.4],[0,11.9,3.4],1.8,1.25,0),G([0,12.45,4.35],[1.42,1.22,1.65],0),K([0,12.2,5.2],[0,11.95,7.15],1,.68,0),...Zd([G([1.6,9.65,.9],[1.2,1.1,1.2],0),G([.92,12,4.35],[.55,.62,.8],0),K([.84,13,4.4],[.8,12.86,5.6],.38,.26,1),K([2.05,9.3,1.4],[2.55,8.25,2.35],.72,.55,0),K([2.55,8.25,2.35],[2.35,7.55,3.25],.55,.45,0),G([2.3,7.35,3.45],[.46,.36,.46],0)])],t=[];t.push(...Zd([K([1.12,12.84,5.52],[1.56,13.18,4.02],.194,.31,1),K([1.41,13.12,4.08],[1.74,13.68,3.03],.32,.077,1),K([1.21,12.01,4.32],[1.94,11.84,3.56],.384,.092,1),G([.48,12.33,6.973],[.245,.216,.47],1)]));for(let e=0;e<3;++e){let n=1.64-e*.625;t.push(...Zd([K([2.03,10.04,n],[3.02,10.89,n-.84],.47,.08,1),G([2.514,9.79,n],[.41,.52,.388],1)]))}for(let e=0;e<3;e++)t.push(...Zd([K([2.08+e*.22,7.2,3.72],[1.89+e*.388,6.56,4.23],.172,.074,2)]));for(let e=0;e<6;e++){let n=5.43+e*.381,r=.681-e*.051;t.push(...Zd([K([r,11.799,n],[r,e%3==1?10.902:11.16,n+.05],.173,.048,3)]))}return Nf={cell:q,blend:.66,add:e,hard:t,cut:Zd([G([.609,12.392,7.152],[.174,.151,.21],0)]),paint:Mf,seed:11},Nf}}function Ff(){return gf(`gorgosaur.body`,Pf)}var If=[0,11.55,4.5];function Lf(){return gf(`gorgosaur.jaw`,()=>{let e=[Jd(K([0,-.12,.15],[0,-.05,2.6],.72,.5,4),[0,-.1,1.4],[1,1.4,1]),...Zd([G([.6,-.15,.4],[.42,.5,.65],4)])],t=[];for(let e=0;e<5;e++){let n=1+e*.32,r=.536-e*.047;t.push(...Zd([K([r,0,n],[r,.519,n+.04],.135,.06,3)]))}return{cell:q,blend:.5,add:e,hard:t,paint:Mf,seed:13}})}function Rf(){return gf(`gorgosaur.leg`,()=>{let e=[G([-.25,-1.05,.15],[1.38,2.1,1.78],0),K([-.15,-2.6,.55],[-.05,-4.3,-.35],1.08,.78,0),K([-.05,-4.3,-.35],[0,-5.7,.45],.78,.62,0),G([0,-5.94,.95],[.98,.44,1.28],0)],t=[];for(let n=0;n<3;n++){let r=-.58+n*.58;e.push(K([r,-5.98,1.55],[r*1.12,-6.1,2.32],.3,.2,0)),t.push(K([r*1.12,-6.05,2.28],[r*1.18,-6.3,2.8],.17,.05,2))}return{cell:q,blend:.75,add:e,hard:t,paint:Mf,seed:17}})}var zf=[[0,0,0],[0,-.4,-3.2],[0,-.95,-6.6],[.2,-1.45,-10],[.45,-1.75,-13.2],[.5,-1.85,-15.8]],Bf=[1.9,1.56,1.16,.8,.48,.16];function Vf(){return gf(`gorgosaur.tail`,()=>({cell:q,blend:.6,add:Kd(zf,Bf,0),paint:Mf,seed:19}))}function Hf(e,t,n,r,i,a=0){return Jd(K(e,[e[0]+a*n/r,e[1]+t,e[2]-t*i],n/2,.085,5),e,[n/r,1,1])}function Uf(){return gf(`gorgosaur.plates`,()=>{let e=Pf(),t=[],n=(n,r,i,a,o)=>{let s=df(e,n,r);if(Number.isNaN(s))return;let c=o([n,s-i,r]);t.push(...a?Zd([c]):[c])};for(let[e,t]of[[3.1,1.25],[2.3,1.8],[1.45,2.25],[.55,2.55],[-2.55,2]])n(0,e,.35,!1,e=>Hf(e,t+.35,1.65,.72,.5)),n(.66,e-.4,.35,!0,e=>Hf(e,t*.55+.35,1.1,.4,.45,.3));return n(.8,jf[2],.35,!0,e=>Hf(e,1.5,1.05,.4,.35,.4)),{cell:q,blend:0,add:[],hard:t,paint:Mf,seed:23}})}function Wf(){return gf(`gorgosaur.tailplates`,()=>{let e=[];for(let t=0;t<5;t++){let n=(t+.5)/5,r=Math.min(zf.length-2,Math.floor(n*(zf.length-1))),i=n*(zf.length-1)-r,a=zf[r],o=zf[r+1],s=Bf[r]+(Bf[r+1]-Bf[r])*i,c=[a[0]+(o[0]-a[0])*i,a[1]+(o[1]-a[1])*i+s*.7,a[2]+(o[2]-a[2])*i];e.push(Hf(c,1.75-t*.27,1.45-t*.2,.6,.6))}return{cell:q,blend:0,add:[],hard:e,paint:Mf,seed:29}})}var Gf={BACK:4273017,BELLY:11445954,BROW:3090247,BONE:14274484,BONE_BAND:8024156,CLAW:15262416,MOUTH:3806240,NOZZLE:2499375,SPIKE:2761792,EYE:16724821,TUBE:16742959,JET:3794656},J=e=>lf(e,q),Kf=[[J(2.7),J(10.6)],[J(2.34),J(9.9)],[J(3.06),J(9.9)]],qf=-.9,Jf=1.8,Yf=.46,Xf=J(.95),Zf=Kf.flatMap(([e,t])=>[[-e,t,2.2600000000000002],[e,t,2.2600000000000002]]),Qf={c:[0,8.35,4.95],r:[1,.32,.75]},$f=[2,J(2.4),.2];function ep(e,t,n){switch(e){case 1:return wf(Gf.BROW,Gf.BACK,t,n,31);case 3:return Gf.CLAW;case 4:return Gf.NOZZLE;case 5:return Gf.SPIKE;case 2:return Sf(Math.abs((t[2]+4)*1.6%1-.5)<.14?Gf.BONE_BAND:Gf.BONE,.92+.08*ef(t[0]*2,t[1]*2,t[2]*2,37));default:{if(Math.hypot((t[0]-Qf.c[0])/Qf.r[0],(t[1]-Qf.c[1])/Qf.r[1],(t[2]-Qf.c[2])/Qf.r[2])<1.9&&t[2]>4.2)return Gf.MOUTH;let e=wf(Gf.BACK,Gf.BELLY,t,n,33,.1);return n[1]>.15&&t[2]<2.4&&Math.abs((t[2]+8)/1.15%1)<.17?Sf(e,.58):e}}}var tp=null;function np(){if(tp)return tp;let e=[G([0,8.6,.8],[2.4,1.9,2.2],0),G([0,7.7,-1.4],[2.1,1.7,2.2],0),G([0,9.7,0],[2.25,1.25,2.6],0),K([0,7.8,-2.6],[0,7,-5.4],1.4,.4,0),K([0,9,2],[0,8.9,3.2],1.3,1.15,0),G([0,9,3.8],[1.5,1.25,1.35],0),G([0,10.05,3.35],[1.85,.5,1.45],1),G([0,8,4],[1.3,.62,1.25],0),...Zd([G([2.65,10,-.6],[1.2,1.05,1.4],0),G([1.85,6.4,-.5],[1.15,1.5,1.45],0),K([2,5.6,.3],[2.05,4.2,1.25],1,.8,0),K([2.05,4.2,1.25],[2,$f[1]+1.05,-.2],.78,.55,0),G([$f[0],$f[1]+.7,$f[2]+.15],[.85,.5,1.15],0),K([2.2,8,1.9],[2.75,6.7,2.9],.8,.62,0),K([2.75,6.7,2.9],[2.3,7.2,4.3],.6,.5,0),G([2.2,7.15,4.65],[.6,.48,.55],0)])],t=[];for(let[e,n]of Kf)t.push(...Zd([K([e,n,qf],[e,n,Jf],Yf,Yf,2)]));for(let e=0;e<3;e++){let n=(e-1)*.42;t.push(...Zd([K([2.2+n,7.1,5.05],[2.2+n*1.2,6.45,5.45],.2,.05,3)])),t.push(...Zd([K([$f[0]+n*1.3,$f[1]+.6,$f[2]+1.15],[$f[0]+n*1.5,$f[1]+.05,$f[2]+1.55],.2,.05,3)]))}t.push(...Zd([K([$f[0],$f[1]+.4,$f[2]],[$f[0],$f[1]-.15,$f[2]],.52,.6,4)]));for(let e=0;e<5;e++){let n=J(-.72+e*.36),r=J(5.05);t.push(K([n,8.7,r],[n,8.1,r],.15,.05,3))}for(let e of[J(-.5),J(.5)])t.push(K([e,7.9,J(4.9)],[e,8.45,J(4.9)],.14,.05,3));return tp={cell:q,blend:.85,add:e,hard:t,paint:ep,seed:41},tp}var rp=null;function ip(){if(rp)return rp;let e=np(),t=[];for(let[n,r]of[[.5,9.2],[1.3,9.5]]){let i=uf(e,[J(n),J(r),J(8)],[0,0,-1],6,q);i&&t.push(i,[-i[0],i[1],i[2]])}return rp=t,t}function ap(){return[0,df(np(),0,-1)-.25,-1]}function op(){return gf(`maw.body`,()=>{let e=np(),t=[...e.hard??[]];for(let n of[1.5,2.4,-2.3,-3.3]){let r=df(e,0,n);Number.isNaN(r)||t.push(K([0,r-.3,n],[0,r+.85,n-.55],.36,.06,5))}let n=[G(Qf.c,Qf.r,0),...ip().map(e=>Gd(e,.2,0))];for(let[e,t]of Kf)n.push(...Zd([K([e,t,Xf-q*.3],[e,t,2.8],.2,.2,2)]));return n.push(...Zd([K([$f[0],$f[1]-.4,$f[2]],[$f[0],$f[1]+.1,$f[2]],.4,.4,4)])),{...e,hard:t,cut:n}})}function sp(){return gf(`maw.glow`,()=>({cell:q,blend:0,add:[...ip().map(e=>Gd(e,.2,0)),...Zd([G($f,[.3,.2,.3],1)])],paint:e=>e===0?Gf.EYE:Gf.JET,seed:43}))}function cp(){return gf(`maw.muzzles`,()=>({cell:q,blend:0,add:Kf.flatMap(([e,t])=>Zd([Gd([e,t,Xf],.2,0)])),paint:()=>Gf.TUBE,seed:47}))}var lp={BACK:5915824,BACK_LOW:9996e3,BELLY:15849624,GOLD:16310178,HORN:16773808,FIN:3794656,FIN_EDGE:10483440,TOOTH:16776690,MOUTH:2758208,EYE:3794687,NODE:10479871},up=e=>2.6-e*.22,dp={c:[0,2.42,2.5],r:[.95,.24,1.7]};function fp(e,t,n){switch(e){case 1:return wf(lp.GOLD,Sf(lp.GOLD,1.08),t,n,51);case 2:return Sf(lp.HORN,.9+.1*ef(t[0]*3,t[1]*3,t[2]*3,53));case 4:return lp.TOOTH;case 3:{let e=Cf(.3,1,ef(t[0]*2.2,t[1]*2.2,t[2]*2.2,55));return xf(lp.FIN,lp.FIN_EDGE,e*.6)}default:return Math.hypot((t[0]-dp.c[0])/dp.r[0],(t[1]-dp.c[1])/dp.r[1],(t[2]-dp.c[2])/dp.r[2])<1.5&&t[2]>1?lp.MOUTH:n[1]<-.45?Sf(lp.BELLY,Math.abs((t[2]+9)*1.4%1-.5)<.13?.82:1):wf(lp.BACK,lp.BACK_LOW,t,n,57)}}var pp=null;function mp(){if(pp)return pp;let e=[G([0,3.1,0],[1.6,1.35,2],0),K([0,3,1.2],[0,2.8,3.9],1.2,.72,0),K([0,2,-.6],[0,1.9,3.5],.85,.55,1),K([0,2.8,-1.2],[0,2,-3.8],1.4,1.3,0),...Zd([G([1.3,2.6,.5],[.6,.75,1.1],0),K([.95,4.05,.2],[.8,3.85,2],.36,.24,1)])],t=[...Zd([K([1,4.1,-.7],[1.55,5.7,-2.3],.42,.08,2),K([1.55,3.9,-1.3],[2.25,4.6,-2.45],.28,.06,2)])];for(let e=0;e<5;e++){let n=(e/4-.5)*1.6;t.push(Yd([Math.sin(n)*.8,3.7,-1.5],[Math.sin(n)*2.4,3.9+Math.cos(n)*1.4,-3.1],.6,.1,.42,[0,.35,1],3))}for(let e=0;e<4;e++)for(let n of[J(.6),J(-.6)])t.push(K([n,2.62,J(1.6+e*.72)],[n,2.22,J(1.6+e*.72)],.14,.04,4)),t.push(K([n,2.16,J(1.96+e*.72)],[n,2.56,J(1.96+e*.72)],.13,.04,4));return pp={cell:q,blend:.8,add:e,hard:t,paint:fp,seed:59},pp}var hp=null;function gp(){if(!hp){let e=J(3.55),t=J(1.55);hp=uf(mp(),[J(4),e,t],[-1,0,0],4,q)??[J(1.4),e,t]}return hp}var _p=[0,J(4),J(-3)];function vp(){let e=-.5;return[0,df(mp(),0,e)+.05,e]}function yp(){return gf(`serpent.head`,()=>{let e=mp(),t=gp();return{...e,cut:[G(dp.c,dp.r,0),Gd(t,.2,0),Gd([-t[0],t[1],t[2]],.2,0),G(_p,[.5,.45,.5],0)]}})}function bp(){return gf(`serpent.headglow`,()=>{let e=gp();return{cell:q,blend:0,add:[Gd(e,.2,0),Gd([-e[0],e[1],e[2]],.2,0),G(_p,[.5,.45,.5],1)],paint:e=>e===0?lp.EYE:lp.NODE,seed:61}})}function xp(e){let t=up(e),n=t/2+.5;return{cell:q,blend:.6,add:[G([0,n+t*.08,0],[t*.55,t*.6,(t+.8)*.62],0)],hard:[Yd([0,n+t*.36,t*.3],[0,n+t*.62+.9,-t*.5],t*.32,.08,.4,[1,0,0],3),...Zd([Yd([t*.42,n-t*.05,.25],[t*.42+.6+t*.25,n+.35,-.6-t*.15],t*.25,.07,.4,[.45,-.85,0],3)])],paint:e%2?(e,n,r)=>e===0&&r[1]>-.2&&Math.abs(n[2])<t*.16?wf(lp.GOLD,lp.BELLY,n,r,63):fp(e,n,r):fp,seed:67+e}}function Sp(e){let t=J(up(e)*.62);return[0,J(df(xp(e),.18,t)),t]}function Cp(e){return gf(`serpent.seg${e}`,()=>{let t=Sp(e);return{...xp(e),cut:[G(t,[.4,.2,.2],0)]}})}function wp(e){return gf(`serpent.segglow${e}`,()=>({cell:q,blend:0,add:[G(Sp(e),[.4,.2,.2],0)],paint:()=>lp.NODE,seed:71}))}var Tp={IRON:9278366,IRON_LOW:10725811,DARK:3948616,RUST:12090974,RUST_DARK:8211251,FURNACE:16751164,EYE:16724821},Ep=[4.6,11.2,.3],Dp=[2,6,0],Op=[-.3,-7.5,1.9];function kp(e,t,n){if(e===1)return wf(Tp.DARK,Sf(Tp.DARK,1.2),t,n,83);if(e===2){let e=ef(t[0]*1.3,t[1]*1.3,t[2]*1.3,85);return xf(Tp.RUST,Tp.RUST_DARK,Cf(.45,.85,e)*.8)}let r=wf(Tp.IRON,Tp.IRON_LOW,t,n,87),i=ef(t[0]*1.4,t[1]*.3,t[2]*1.4,89);i>.6&&(r=xf(r,Tp.RUST_DARK,Math.min(.75,(i-.6)*2.4)));let a=Math.abs((t[0]+20)*.62%1-.5)>.44,o=Math.abs((t[1]+20)*.5%1-.5)>.45;return a||o?Sf(r,.62):r}var Ap=null;function jp(){return Ap||(Ap={cell:q,blend:.9,add:[G([0,6.4,0],[2.6,1.5,1.8],0),G([0,9.6,.8],[3.5,3,2.9],0),G([0,11.2,-.9],[3.2,2.1,2.5],0),G([0,12,2.2],[1.15,1,1.2],1),...Zd([G([3.9,11.4,.3],[1.8,1.7,2],0)])],hard:[qd([0,12.75,3.05],[1.05,.26,.45],.12,1),qd([0,11.3,2.6],[.85,.36,.65],.15,1),...Zd([K([2.7,7.6,-1.6],[3.1,11,-1.4],.3,.3,1)])],paint:kp,seed:91},Ap)}var Mp=null;function Np(){if(Mp)return Mp;let e=jp(),t=J(12.2),n=J(9.6),r=uf(e,[J(.2),t,J(6)],[0,0,-1],5,q),i=uf(e,[J(.2),n,J(7)],[0,0,-1],6,q);return Mp={visor:G([0,t,r?r[2]:2.7],[.75,.17,.2],0),furnace:G([0,n,i?i[2]:2.9],[.6,.55,.2],1)},Mp}function Pp(){let e=-1.5;return[0,df(jp(),0,e)-.2,e]}function Fp(){return gf(`colossus.body`,()=>{let e=Np();return{...jp(),cut:[e.visor,e.furnace]}})}function Ip(){return gf(`colossus.glow`,()=>{let e=Np();return{cell:q,blend:0,add:[e.visor,e.furnace],paint:e=>e===0?Tp.EYE:Tp.FURNACE,seed:93}})}function Lp(){return gf(`colossus.arm`,()=>({cell:q,blend:.7,paint:kp,seed:95,add:[K([0,0,0],[-.4,-3.4,.8],1.3,1.05,0),K([-.4,-3.4,.8],[-.3,-6.4,1.8],1.12,1.3,0)],hard:[qd(Op,[1.1,.95,1.15],.38,1),qd([Op[0],Op[1]-.2,Op[2]+1.05],[.95,.5,.3],.15,1)]}))}function Rp(){return gf(`colossus.leg`,()=>({cell:q,blend:.7,paint:kp,seed:97,add:[K([0,0,0],[-.2,-2.6,.3],1.4,1.15,0),K([-.2,-2.6,.3],[-.2,-4.9,0],1.15,1,0)],hard:[qd([-.2,-5.6,.5],[1.1,.42,1.5],.3,1)]}))}function zp(){let e=jp(),t=uf(e,[J(1),J(9.6),J(7)],[0,0,-1],6,q)?.[2]??2.9,n=df(e,-3.9,0),r=gf(`colossus.plate.breast`,()=>({cell:q,blend:0,paint:kp,seed:101,add:[qd([0,9.6,t+.2],[2.4,1.8,.32],.22,2)],cut:[qd([0,J(9.6),t],[.85,.75,1.2],.1,2)]})),i=gf(`colossus.plate.shoulder`,()=>({cell:q,blend:0,paint:kp,seed:103,add:[G([-4,n-.4,0],[2,1,2.15],2)]})),a=gf(`colossus.plate.ridge`,()=>({cell:q,blend:0,paint:kp,seed:105,add:[qd([-4.1,n+.55,0],[1.25,.28,1.6],.14,2)]})),o=gf(`colossus.plate.tasset`,()=>({cell:q,blend:0,paint:kp,seed:107,add:[qd([-2.45,5.5,.4],[1,.95,1.3],.26,2)]}));return[{geo:r,mirror:!1},{geo:i,mirror:!1},{geo:i,mirror:!0},{geo:a,mirror:!1},{geo:o,mirror:!1},{geo:a,mirror:!0},{geo:o,mirror:!0}]}var Bp={BACK:3897476,BELLY:12572882,BEAK:15917752,BONE:14280930,MEMBRANE:3501946,MEM_LOW:8830137,CLAW:2828842,EYE:16769359},Vp=[1.4,8.2,0];function Hp(e,t,n){switch(e){case 1:return Sf(Bp.BEAK,.9+.1*ef(t[0]*2,t[1]*2,t[2]*2,111));case 2:return wf(Bp.BONE,Sf(Bp.BONE,1.05),t,n,113);case 4:return Bp.CLAW;case 5:return xf(Bp.BELLY,Bp.BEAK,Cf(8.8,10,t[1]));case 3:{let e=Math.abs((Math.atan2(t[2]-1,-t[0])+3)*3.2%1-.5)<.09,r=wf(Bp.MEMBRANE,Bp.MEM_LOW,t,n,115);return e?Sf(r,.72):r}default:return wf(Bp.BACK,Bp.BELLY,t,n,117,-.1)}}var Up=null;function Wp(){if(Up)return Up;let e=[G([0,8,.2],[1.5,1.1,3],0),G([0,7.3,.9],[.9,.95,1.9],0),G([0,8.4,1],[1.9,.8,1.3],0),K([0,8.4,2.4],[0,8.6,3.8],.75,.6,0),G([0,8.55,4.3],[.75,.65,.95],0),K([0,8.4,4.9],[0,7.95,6.6],.45,.12,1),...Kd([[0,7.9,-2.4],[0,7.9,-5],[0,7.95,-6.6]],[.85,.45,.2],0),...Zd([K([.8,7,.2],[1,6.2,.8],.48,.36,0),K([1,6.2,.8],[1,5.8,1.5],.34,.28,0)])],t=[K([0,7.95,6.55],[0,7.55,6.75],.14,.05,1),Yd([0,8.95,4.1],[0,9.95,2.1],.5,.1,.4,[1,0,0],5)];for(let e of[-.4,0,.4])t.push(Yd([0,7.95,-6],[Math.sin(e)*1.7,7.95,-6-Math.cos(e)*1.9],.5,.18,.4,[0,1,0],3));for(let e=0;e<3;e++)t.push(...Zd([K([.72+e*.28,5.75,1.6],[.72+e*.3,5.3,2],.14,.04,4)]));return Up={cell:q,blend:.7,add:e,hard:t,paint:Hp,seed:119},Up}var Gp=null;function Kp(){if(!Gp){let e=J(8.75),t=J(4.6);Gp=uf(Wp(),[J(3),e,t],[-1,0,0],3,q)??[J(.7),e,t]}return Gp}function qp(){let e=-.6;return[0,df(Wp(),0,e)-.45,e]}function Jp(){return gf(`reaver.body`,()=>{let e=Kp();return{...Wp(),cut:[Gd(e,.2,0),Gd([-e[0],e[1],e[2]],.2,0)]}})}function Yp(){return gf(`reaver.glow`,()=>{let e=Kp();return{cell:q,blend:0,add:[Gd(e,.2,0),Gd([-e[0],e[1],e[2]],.2,0)],paint:()=>Bp.EYE,seed:121}})}function Xp(){return gf(`reaver.wing`,()=>{let e=[-3,.35,1.6],t=[-5.6,.2,1.4],n=[...Kd([[0,.15,1],e,t,[-7.7,0,.3]],[.55,.42,.32,.12],2)],r=[Yd([-.4,.05,.6],[-7,.05,-.2],2.1,.5,.4,[0,1,0],3),K(t,[-6,0,2.3],.18,.05,4)];for(let e=0;e<4;e++){let t=-1.3-e*1.5;r.push(Yd([t,.05,.6],[t-.5,0,-2.3+e*.3],.75,.3,.4,[0,1,0],3))}return{cell:q,blend:.5,add:n,hard:r,paint:Hp,seed:123}})}var Zp={SHELL:12600127,SHELL_LOW:15108722,PLATE:15780274,TEGMINA:10366767,VEIN:15771018,SPINE:16773606,EYE:9371584},Qp=[1.4,8,2],$p=[{at:[.85,6.8,.5],hind:!1},{at:[.85,6.7,-.9],hind:!0}];function em(e,t,n){switch(e){case 1:{let e=Math.abs((t[2]+9)*1.05%1-.5)<.12;return Sf(wf(Zp.PLATE,Sf(Zp.PLATE,1.06),t,n,131),e?.8:1)}case 2:return Math.abs(Math.abs(t[0])-.4)<.1&&n[1]>.3?Zp.VEIN:wf(Zp.TEGMINA,Zp.SHELL,t,n,133);case 3:return Zp.SPINE;default:return wf(Zp.SHELL,Zp.SHELL_LOW,t,n,135,-.1)}}var tm=[J(.95),J(9.3),J(3.65)],nm=null;function rm(){return nm||(nm={cell:q,blend:.6,add:[G([0,7,-.2],[1.1,1,2],0),K([0,7.4,1.3],[0,8.6,3],.75,.55,0),G([0,9.1,3.6],[1.05,.7,.55],0),K([0,8.9,3.8],[0,8.2,4.2],.45,.2,1),...Kd([[0,6.9,-1.6],[0,6.6,-3.9],[0,6,-5.8]],[1.15,1.05,.5],1)],hard:[...Zd([Yd([.4,7.75,-.5],[.35,7.25,-5.2],.9,.3,.4,[0,1,0],2)]),...Zd([K([.3,9.6,3.8],[1.25,11.5,4.7],.25,.17,0)])],paint:em,seed:137},nm)}function im(){let e=-.4;return[0,df(rm(),0,e)-.15,e]}function am(){return gf(`mantis.body`,()=>({...rm(),cut:Zd([Gd(tm,.42,0)])}))}function om(){return gf(`mantis.glow`,()=>({cell:q,blend:0,add:Zd([Gd(tm,.42,0)]),paint:()=>Zp.EYE,seed:139}))}function sm(){return gf(`mantis.scythe`,()=>{let e=[-.15,-1.9,3.2],t=[-.15,-3.6,1.6],n=[Yd(e,t,.42,.1,.42,[1,0,0],1),K(t,[-.15,-3.25,1],.22,.06,3)];for(let e=0;e<4;e++){let t=1+e*.6,r=-1.55-e*.1;n.push(K([-.15,r-.25,t],[-.15,r-.8,t+.15],.15,.05,3))}return{cell:q,blend:.4,paint:em,seed:141,hard:n,add:[K([0,0,0],[-.15,-1.5,.5],.42,.36,0),K([-.15,-1.5,.5],e,.42,.3,0)]}})}function cm(e){return gf(e?`mantis.leg.hind`:`mantis.leg.mid`,()=>{let t=e?-1.4:.9,n=[-1.9,1,t*.4],r=[-2.7,-6.4,t];return{cell:q,blend:.3,paint:em,seed:e?143:145,add:[K([0,0,0],n,.36,.28,0),K(n,r,.28,.2,0)],hard:[K(r,[r[0]-.2,r[1]-.15,r[2]+.5],.2,.08,3)]}})}var lm={ROCK:5194301,CRUST:7688778,HOT:9058850,LAVA:16742959,LAVA_CORE:16765024,EYE:16756768},um=[4.2,11,0],dm=[1.8,6,0],fm=[-.2,-7.2,1.7];function pm(e,t){let n=[];for(let r=0;r<e.length-1;r++){let i=e[r],a=e[r+1],o=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],s=[o[1]*t[2]-o[2]*t[1],o[2]*t[0]-o[0]*t[2],o[0]*t[1]-o[1]*t[0]];n.push(Yd(i,a,1,1,.42,s,0))}return n}var mm=[...pm([[-1.9,11.2,2.8],[-.8,9.9,3.1],[-1.3,8.6,3],[-.4,7.2,2.6]],[0,0,1]),...pm([[-.8,9.9,3.1],[.9,9.3,3.1],[1.9,10.6,2.7]],[0,0,1]),...pm([[1.2,8.6,3],[1.8,7.3,2.6]],[0,0,1]),...pm([[-1.4,11.6,-2.6],[.3,10.2,-2.9],[-.5,8.4,-2.6],[.8,7,-2]],[0,0,-1]),...Zd(pm([[3,12.6,-.8],[3.9,12.9,.4],[3.4,12.4,1.4]],[0,1,0]))],hm=pm([[-1,-2,.9],[-1.25,-3.6,1.3],[-1.15,-5,1.7]],[-1,0,.3]),gm=[...mm,...hm];function _m(e,t,n){if(e===2)return wf(lm.ROCK,lm.CRUST,t,n,151);let r=wf(ef(t[0]*.9,t[1]*.9,t[2]*.9,153)>.55?lm.CRUST:lm.ROCK,Sf(lm.CRUST,1.15),t,n,155),i=1/0;for(let e of gm)i=Math.min(i,e.d(t[0],t[1],t[2]));return i<.7&&(r=xf(r,lm.HOT,(.7-i)/.7*.85)),r}var vm=null;function ym(){if(vm)return vm;let e=[Xd(G([0,6.3,0],[2.4,1.5,1.8],0),.25,.9,161),Xd(G([0,9.2,.5],[3.2,2.9,2.75],0),.3,.8,163),Xd(G([0,11.2,-.9],[2.9,2,2.4],0),.3,.8,165),Xd(G([0,12.6,1],[1.2,1.05,1.15],0),.18,1.2,167),...Zd([Xd(G([3.6,11.3,0],[1.9,1.75,1.9],0),.3,.9,169)])],t=[Xd(qd([0,13.25,1.75],[1,.3,.5],.15,1),.12,1.6,171),qd([0,11.85,1.55],[.8,.35,.6],.2,1)];for(let e=0;e<5;e++){let n=-1.6+e*.8;t.push(K([n,12.2,-1.3],[n*1.4,14.6-Math.abs(e-2)*.5,-2.2],.42,.08,2))}return vm={cell:q,blend:.8,add:e,hard:t,paint:_m,seed:173},vm}var bm=null;function xm(){if(bm)return bm;let e=ym(),t=J(12.85),n=J(1.9),r=uf(e,[J(.55),t,J(5)],[0,0,-1],5,q),i=J(9.6),a=uf(e,[J(.2),i,J(6)],[0,0,-1],6,q);return bm={eyes:r??[J(.55),t,n],heart:G([0,i,a?a[2]:2.6],[.75,.75,.42],1),throat:G([0,J(12.2),J(2)],[.55,.2,.5],1)},bm}function Sm(){let e=-1.6;return[0,df(ym(),0,e)-.25,e]}function Cm(){return gf(`golem.body`,()=>{let e=ym(),t=xm();return{...e,cut:[...mm.map(t=>ff(e,t,.75,!1)),Gd(t.eyes,.2,0),Gd([-t.eyes[0],t.eyes[1],t.eyes[2]],.2,0),t.heart,t.throat]}})}function wm(){return gf(`golem.lava`,()=>{let e=ym(),t=xm();return{cell:q,blend:0,seed:175,add:[...mm.map(t=>ff(e,t,.75,!0)),Gd(t.eyes,.2,2),Gd([-t.eyes[0],t.eyes[1],t.eyes[2]],.2,2),t.throat],paint:(e,t)=>e===2?lm.EYE:xf(lm.LAVA,lm.LAVA_CORE,ef(t[0]*2,t[1]*2,t[2]*2,177)*.6)}})}function Tm(){return gf(`golem.heart`,()=>({cell:q,blend:0,seed:179,add:[xm().heart],paint:()=>lm.LAVA_CORE}))}function Em(){return{cell:q,blend:.7,paint:_m,seed:181,add:[Xd(K([0,0,0],[-.4,-3.3,.9],1.25,1,0),.22,1,183),Xd(K([-.4,-3.3,.9],[-.25,-6.1,1.6],1.05,1.2,0),.22,1,185)],hard:[Xd(G(fm,[1.5,1.3,1.5],1),.25,1.1,187)]}}function Dm(){return gf(`golem.arm`,()=>{let e=Em();return{...e,cut:hm.map(t=>ff(e,t,.75,!1))}})}function Om(){return gf(`golem.armlava`,()=>{let e=Em();return{cell:q,blend:0,seed:189,add:hm.map(t=>ff(e,t,.75,!0)),paint:(e,t)=>xf(lm.LAVA,lm.LAVA_CORE,ef(t[0]*2,t[1]*2,t[2]*2,191)*.6)}})}function km(){return gf(`golem.leg`,()=>({cell:q,blend:.7,paint:_m,seed:193,add:[Xd(K([0,0,0],[-.15,-3,.3],1.35,1.15,0),.22,1,195),Xd(K([-.15,-3,.3],[-.15,-5,.2],1.15,1.1,0),.22,1,197)],hard:[Xd(qd([-.15,-5.55,.55],[1.15,.45,1.5],.3,1),.15,1.2,199)]}))}var Am={HIDE:6254160,HIDE_LOW:9082738,RING:13359280,LIP:11552842,TEETH:16052448,GULLET:16734780},jm=e=>3.2-e*.3,Mm=e=>3+e*2.1;function Nm(e,t,n){switch(e){case 1:return wf(Am.RING,Sf(Am.RING,1.05),t,n,201);case 2:return wf(Am.LIP,Sf(Am.LIP,1.2),t,n,203);case 3:return Am.TEETH;default:{let e=ef(t[0]*1.3,t[1]*.7,t[2]*1.3,205);return xf(wf(Am.HIDE,Am.HIDE_LOW,t,n,207),Sf(Am.HIDE,.7),Cf(.55,.8,e))}}}function Pm(e){return gf(`deepmaw.seg${e}`,()=>{let t=jm(e),n=Mm(e),r=[G([0,n+.55,0],[t*.6,.32,t*.6],1)];for(let i=0;i<7;i++){let a=i/7*Math.PI*2+e*.45,o=t*.58;r.push(K([Math.sin(a)*o,n+.5,Math.cos(a)*o],[Math.sin(a)*(o+.7),n-.2,Math.cos(a)*(o+.7)],.24,.06,1))}let i=[G([0,n,0],[t*.55,1.4,t*.55],0)];return e===0&&i.push(K([0,n,0],[0,-2,0],t*.55,t*.6,0)),{cell:q,blend:.4,paint:Nm,seed:209+e,hard:r,add:i}})}var Fm=K([0,15.4,0],[0,18.5,0],1,1.5,0),Im={paint:0,min:Fm.min,max:[Fm.max[0],15.3,Fm.max[2]],d:(e,t,n)=>Math.max(Fm.d(e,t,n),Math.abs(t-(J(14.45)+q/2))-q)};function Lm(){return gf(`deepmaw.head`,()=>{let e=[G([0,16.5,0],[2,.42,2],2),...Zd(Kd([[1.6,15,.3],[2.6,16.6,.45],[2.85,17.8,.2]],[.48,.32,.08],1))];for(let t=0;t<3;t++){let n=1.3-t*.22,r=J(16.45-t*.6);for(let i=0;i<8;i++){let a=i/8*Math.PI*2+t*.4,o=[J(Math.sin(a)*n),r,J(Math.cos(a)*n)];e.push(K(o,[o[0]*.62,r-.45,o[2]*.62],.27,.08,3))}}return{cell:q,blend:.5,paint:Nm,seed:221,hard:e,add:[G([0,15.3,0],[1.8,1.5,1.8],0)],cut:[Fm]}})}function Rm(){return gf(`deepmaw.gullet`,()=>({cell:q,blend:0,seed:223,add:[Im],paint:()=>Am.GULLET}))}var zm={SCALE:8268320,SCALE_LOW:11682860,UNDER:15770186,HORN:3810336,MEMBRANE:6037274,MEM_EDGE:12871199,EYE:16769359,FIRE:16756800},Bm=[1.3,9,0],Vm=[0,8.85,8.1];function Hm(e,t,n){switch(e){case 2:return wf(zm.HORN,Sf(zm.HORN,1.3),t,n,231);case 1:return zm.UNDER;case 3:{let e=Cf(.35,.8,ef(t[0]*1.6,t[1]*1.6,t[2]*1.6,233));return xf(zm.MEMBRANE,zm.MEM_EDGE,e*.5)}default:return n[1]<-.4?Sf(zm.UNDER,Math.abs((t[2]+12)*1.3%1-.5)<.12?.7:1):wf(zm.SCALE,zm.SCALE_LOW,t,n,235)}}var Um=null;function Wm(){if(Um)return Um;let e=[G([0,8,.2],[1.5,1.3,3.2],0),G([0,8.05,2],[1.45,1.35,1.6],0),...Kd([[0,8.4,2.8],[0,9,4.6],[0,9.3,5.8]],[.95,.8,.75],0),G([0,9.45,6.4],[.95,.75,1.05],0),K([0,9.3,6.8],[0,9.05,8.3],.7,.45,0),K([0,8.6,6.2],[0,8.45,8],.55,.35,0),...Kd([[0,7.9,-2.8],[0,7.8,-5.2],[.3,7.6,-7.6],[.6,7.4,-9.4]],[1,.7,.4,.2],0),...Zd([K([1,7.2,1.8],[1.3,6.2,2.3],.45,.35,0),K([1.3,6.2,2.3],[1.2,5.85,2.95],.33,.28,0),G([1.1,7.2,-1.6],[.7,.9,1],0),K([1.2,6.8,-1.4],[1.25,5.9,-.9],.45,.32,0)])],t=[...Zd(Kd([[.55,9.9,5.9],[.85,10.45,5],[.95,10.65,3.85]],[.3,.2,.06],2)),Yd([.6,7.4,-9.2],[.75,7.4,-10.8],.85,.1,.42,[0,1,0],1)];for(let e=0;e<3;e++){let n=(e-1)*.28;t.push(...Zd([K([1.2+n,5.8,3.15],[1.2+n*1.2,5.45,3.5],.15,.05,2)])),t.push(...Zd([K([1.25+n,5.85,-.7],[1.25+n*1.2,5.5,-.35],.15,.05,2)]))}return Um={cell:q,blend:.7,add:e,hard:t,paint:Hm,seed:237},Um}var Gm=G([0,J(8.85),J(7.55)],[.731,.174,1.07],0),Km=null;function qm(){if(!Km){let e=J(9.7),t=J(6.75);Km=uf(Wm(),[J(3),e,t],[-1,0,0],3,q)??[J(.8),e,t]}return Km}function Jm(){let e=-.6;return[0,df(Wm(),0,e)-.3,e]}function Ym(){return gf(`wyrm.body`,()=>{let e=Wm(),t=[...e.hard??[]];for(let n of[5.4,4.3,3.2,2.1,1,-2.2,-3.4,-4.6,-5.8,-7]){let r=df(e,0,n);if(Number.isNaN(r))continue;let i=n>0?.75:.95-(-n-2)*.1;t.push(Yd([0,r-.25,n],[0,r+i,n-.55],.38,.05,.42,[1,0,0],2))}let n=qm();return{...e,hard:t,cut:[Gm,Gd(n,.2,0),Gd([-n[0],n[1],n[2]],.2,0)]}})}function Xm(){return gf(`wyrm.eyes`,()=>{let e=qm();return{cell:q,blend:0,add:[Gd(e,.2,0),Gd([-e[0],e[1],e[2]],.2,0)],paint:()=>zm.EYE,seed:239}})}function Zm(){return gf(`wyrm.throat`,()=>({cell:q,blend:0,add:[Gm],paint:()=>zm.FIRE,seed:241}))}function Qm(){return gf(`wyrm.wing`,()=>{let e=[-2.6,.6,1.4],t=[-4.8,.4,.8],n=[[-7.8,.1,-.4],[-6.8,-.1,-2.3],[-5,-.2,-3.5]];return{cell:q,blend:.4,add:[...Kd([[0,0,.6],e,t],[.5,.38,.3],0)],hard:[...n.map(e=>K(t,e,.24,.08,2)),K(t,[-5,.6,1.6],.2,.05,2),Yd([-.3,0,.3],[-4.6,.1,-2.7],1.9,.6,.42,[0,1,0],3),Yd([-4.5,.25,.5],[-7.2,.05,-.6],1,.25,.42,[0,1,0],3),Yd([-4.6,.2,.1],[-6.3,-.05,-2.3],1.1,.3,.42,[0,1,0],3)],paint:Hm,seed:243}})}var $m={HIDE:3108748,HIDE_LOW:5215149,BELLY:12576494,FIN:5220548,FIN_EDGE:10477808,CLAW:1913920,TEETH:15398646,MOUTH:993846,GILL:1194570,GLOW:10484991,CORE:8384767},eh=[2.8,9.5,0],th=[1.6,6.4,0],nh={c:[0,12.1,3.2],r:[1.3,.26,.9]},rh=[3.2,J(6.6),0];function ih(e,t,n){switch(e){case 1:return wf($m.BELLY,Sf($m.BELLY,1.04),t,n,251);case 2:return xf($m.FIN,$m.FIN_EDGE,Cf(.4,.85,ef(t[0]*1.8,t[1]*1.8,t[2]*1.8,253))*.6);case 3:return $m.CLAW;case 4:return $m.TEETH;default:{if(Math.hypot((t[0]-nh.c[0])/nh.r[0],(t[1]-nh.c[1])/nh.r[1],(t[2]-nh.c[2])/nh.r[2])<1.6&&t[2]>2.4)return $m.MOUTH;if(Math.abs(t[0])>1.5&&t[1]>10.9&&t[1]<12.3&&Math.abs((t[2]+4)/.75%1-.5)<.16&&t[2]<1.2&&t[2]>-1.2)return $m.GILL;let e=wf($m.HIDE,$m.BELLY,t,n,255,.05);return ef(t[0]*1.2,t[1]*1.2,t[2]*1.2,257)>.68?Sf(e,.78):e}}}var ah=null;function oh(){if(ah)return ah;let e=[G([0,9,.3],[2.6,2.8,2.3],0),G([0,7.9,1.3],[2,2.1,1.6],0),G([0,6.6,0],[2.2,1.4,1.8],0),G([0,12.6,1.6],[1.75,1.25,1.75],0),G([0,11.65,2.3],[1.6,.62,1.5],1),...Kd([[0,7.2,-1.6],[0,5.6,-4.4],[0,3.6,-6.4],[0,2.2,-8]],[1.45,1,.6,.28],0),...Zd([K([2.4,9.9,.8],[3,7.6,1.4],.85,.7,0)]),K([-3,7.6,1.4],[-2.7,5.6,2.3],.7,.55,0),G([-2.6,5.3,2.55],[.6,.45,.6],0),K([3,7.6,1.4],[rh[0],rh[1],3.6],1,.85,0)],t=[Yd([0,13.5,1.6],[0,15.4,-.4],.9,.12,.42,[1,0,0],2),Yd([0,10.4,-2.2],[0,11.9,-3.6],.75,.1,.42,[1,0,0],2),Yd([0,2.6,-7.6],[0,3.6,-9.6],.9,.2,.42,[1,0,0],2),...Zd([K([1,11.5,3.1],[1.45,9.7,3.7],.25,.12,1)]),G([rh[0],rh[1],3.75],[.95,.95,.35],2)];for(let e=0;e<3;e++){let n=(e-1)*.3;t.push(K([-2.6+n,5,2.9],[-2.6+n*1.2,4.5,3.3],.17,.05,3))}for(let e=0;e<7;e++){let n=J(-1.08+e*.36),r=J(3.8-Math.abs(e-3)*.18);t.push(K([n,12.3,r],[n,11.95,r],.15,.05,4))}return ah={cell:q,blend:.8,add:e,hard:t,paint:ih,seed:259},ah}var sh=null;function ch(){if(sh)return sh;let e=oh(),t=[],n=(n,r)=>{let i=uf(e,[J(-5),J(n),J(r)],[1,0,0],5,q);i&&t.push(i,[-i[0],i[1],i[2]])};n(13,2.4);for(let[e,t]of[[10.2,1.6],[9.8,.6],[9.5,-.4],[9,-1.3]])n(e,t);return sh=t,t}function lh(){let e=-1.2;return[0,df(oh(),0,e)-.3,e]}function uh(){return gf(`leviathan.body`,()=>({...oh(),cut:[G(nh.c,nh.r,0),...ch().map(e=>Gd(e,.2,0)),K([rh[0],rh[1],2.9],[rh[0],rh[1],5],.42,.42,0)]}))}function dh(){return gf(`leviathan.glow`,()=>({cell:q,blend:0,seed:261,paint:()=>$m.GLOW,add:ch().map(e=>Gd(e,.2,0))}))}function fh(){return gf(`leviathan.cannon`,()=>({cell:q,blend:0,seed:263,paint:()=>$m.CORE,add:[G([rh[0],rh[1],J(2.75)],[.45,.45,.2],0)]}))}function ph(){return gf(`leviathan.fin`,()=>{let e=[Yd([0,.2,.4],[-1.3,-2.2,-1.6],1.35,.35,.42,[1,.4,0],2)];for(let t=0;t<4;t++){let n=-.4+t*.35;e.push(K([0,.1,.2],[-1-Math.cos(n)*.4,-2.4+Math.sin(n)*.9,-.4-t*.55],.2,.06,3))}return{cell:q,blend:0,add:[],hard:e,paint:ih,seed:265}})}function mh(){return gf(`leviathan.leg`,()=>{let e=[Yd([-.1,-6.15,.3],[-.1,-6.25,2],.9,.55,.42,[0,1,0],2)];for(let t=0;t<3;t++){let n=(t-1)*.55;e.push(K([-.1+n,-6.1,1.9],[-.1+n*1.3,-6.3,2.5],.18,.06,3))}return{cell:q,blend:.6,paint:ih,seed:267,hard:e,add:[G([-.1,-.9,-.1],[1.15,1.6,1.4],0),K([-.1,-2.2,.1],[-.1,-5.6,.4],.95,.75,0),G([-.1,-5.9,.7],[.85,.4,1],0)]}})}var hh=[Ff,Lf,Rf,Vf,Uf,Wf,op,sp,cp,yp,bp,...Array.from({length:8},(e,t)=>()=>Cp(t)),...Array.from({length:8},(e,t)=>()=>wp(t)),Fp,Ip,Lp,Rp,...[0,1,3,4].map(e=>()=>zp()[e].geo),Jp,Yp,Xp,am,om,sm,()=>cm(!1),()=>cm(!0),Cm,wm,Tm,Dm,Om,km,Lm,Rm,...Array.from({length:6},(e,t)=>()=>Pm(t)),Ym,Xm,Zm,Qm,uh,dh,fh,ph,mh];function gh(){let e=[...hh],t=typeof requestIdleCallback==`function`?e=>requestIdleCallback(e,{timeout:2e3}):e=>setTimeout(e,50),n=()=>{let r=e.shift();r&&(r(),t(n))};t(n)}var _h=new F(0,1,0);function vh(e){let t=vf();e.name.startsWith(`colossus.`)&&(t.userData.armor=!0,t.metalness=.63,t.roughness=.399,t.envMap=bd(),t.envMapIntensity=.68);let n=new z(e,t);return n.castShadow=!0,n.receiveShadow=!0,n}function yh(e){return new z(e,pd(new R({vertexColors:!0})))}var bh=class e{get tempo(){return this.phase===1?1:this.phase===2?1.3:1.7}get pace(){return this.phase===1?1:this.phase===2?1.18:1.42}get vulnerable(){return this.vulnT>0}get threatening(){return this.telegraph}markAoe(e,t){this.aoe={radius:e,progress:Math.max(0,Math.min(1,t))}}rewardEvade(e=1.15){this.dying||this.openWindow(e)}constructor(e){W(this,`group`,new I),W(this,`hp`,void 0),W(this,`maxHp`,void 0),W(this,`dead`,!1),W(this,`dying`,!1),W(this,`phase`,1),W(this,`phaseAnnounce`,0),W(this,`vulnT`,0),W(this,`deathT`,0),W(this,`flashT`,0),W(this,`roarT`,0),W(this,`telegraph`,!1),W(this,`aoe`,null),W(this,`coreT`,0),W(this,`staggerT`,0),W(this,`staggerStrength`,0),W(this,`weakCore`,void 0),W(this,`coreScale`,1),W(this,`hitRadius`,8),W(this,`centerY`,14),W(this,`hitBody`,{c:new F,r:0}),W(this,`hitList`,[]),W(this,`hitPool`,[]),W(this,`frameCenter`,null),W(this,`frameRadius`,0),this.hp=e,this.maxHp=e}takeDamage(t,n){if(this.dying)return 0;let r=this.vulnerable?t*e.PUNISH:t;if(this.hp=Math.max(0,this.hp-r),this.flashT=.14,this.staggerT=Math.max(this.staggerT,.16),this.staggerStrength=Math.max(this.staggerStrength,Math.min(1,r/42)),this.hp<=0)return this.dying=!0,r;let i=this.hp/this.maxHp,a=i<=.25?3:i<=.6?2:1;return a>this.phase&&(this.phase=a,this.phaseAnnounce=a,this.roarT=1.1,this.vulnT=0,this.onPhase(a)),r}onPhase(e){}meleeReaches(e,t,n=22){let r=e.x-this.group.position.x,i=e.z-this.group.position.z;return Math.hypot(r,i)>t?!1:e.y-this.group.position.y<=n}openWindow(e){this.vulnT=Math.max(this.vulnT,e)}updateFlash(e){this.aoe=null,this.coreT+=e,this.updateCore(this.coreT),this.flashT-=e,this.vulnT=Math.max(0,this.vulnT-e),this.roarT=Math.max(0,this.roarT-e),this.staggerT=Math.max(0,this.staggerT-e);let t=this.staggerT>0?Math.sin(this.staggerT/.16*Math.PI)*this.staggerStrength:0,n=this.vulnerable?Math.min(1,this.vulnT*2.5)*.06:0,r=this.roarT>0?Math.sin(this.roarT/1.1*Math.PI)*.07:0;this.group.scale.set(xh*(1+t*.018+n*.7+r),xh*(1-t*.035-n+r),xh*(1+t*.018+n*.7+r)),this.staggerT===0&&(this.staggerStrength=0);let i=this.flashT>0,a=!i&&this.roarT>0,o=!i&&!a&&this.vulnerable,s=!i&&!a&&!o&&this.telegraph;for(let e of this.roots())e.traverse(e=>{let t=e;if(t.isMesh){let e=t.material;if(!e||!e.emissive)return;if(i)e.emissive.setHex(16720418),e.emissiveIntensity=.8;else if(a)e.emissive.setHex(16773328),e.emissiveIntensity=.5+Math.sin(this.coreT*34)*.35;else if(o)e.emissive.setHex(5104383),e.emissiveIntensity=.55+Math.sin(this.coreT*18)*.2;else if(s)e.emissive.setHex(16753455),e.emissiveIntensity=.65;else{e.emissive.setHex(e.userData.baseEmissive??0),e.emissiveIntensity=+!!e.userData.baseEmissive;return}e.userData.hide&&(e.emissiveIntensity*=.6)}})}addCore(e,t=-1.5){this.weakCore=new z(new ta(1.42,1),new ga({color:16770140,emissive:16762394,emissiveIntensity:1.55,roughness:.24,metalness:.24,flatShading:!0}));let n=new z(new aa(1.38,.115,6,12),new ga({color:5255202,metalness:.52,roughness:.35})),r=n.clone();r.rotation.y=Math.PI/2,this.weakCore.add(n,r),this.weakCore.castShadow=!0,this.weakCore.position.set(0,e,t),this.group.add(this.weakCore)}corePos(e){return this.weakCore?this.weakCore.getWorldPosition(e):e.copy(this.group.position).setY(this.group.position.y+24),e}updateCore(e){if(!this.weakCore)return;let t=this.weakCore.material;this.vulnerable?(this.weakCore.scale.setScalar(this.coreScale*(1.5+Math.sin(e*20)*.3)),t.color.setHex(12449023),t.emissive.setHex(5104383)):(this.weakCore.scale.setScalar(this.coreScale*(.85+Math.sin(e*6)*.15)),t.color.setHex(16770140),t.emissive.setHex(16762394))}roots(){return[this.group]}hitSpheres(){return this.hitBody.c.copy(this.group.position),this.hitBody.c.y+=this.centerY,this.hitBody.r=this.hitRadius,this.hitList.length=0,this.hitList.push(this.hitBody),this.addHitSpheres(this.hitList),this.hitList}addHitSpheres(e){}hitSphere(e){for(;this.hitPool.length<=e;)this.hitPool.push({c:new F,r:0});return this.hitPool[e]}cinematicFocus(e){if(!this.frameCenter){this.group.updateMatrixWorld(!0);let e=this.group.matrixWorld.clone().invert(),t=new gn,n=new pr,r=new pr;this.group.traverse(i=>{let a=i;!a.isMesh||a===this.weakCore||(a.geometry.boundingBox||a.geometry.computeBoundingBox(),t.multiplyMatrices(e,a.matrixWorld),n.union(r.copy(a.geometry.boundingBox).applyMatrix4(t)))});let i=n.getSize(new F);this.frameCenter=n.getCenter(new F),this.frameRadius=i.length()*.5*.85}return e.copy(this.frameCenter),this.group.localToWorld(e),this.frameRadius*this.group.scale.x}rememberEmissives(){for(let e of this.roots())e.traverse(e=>{let t=e;if(t.isMesh){let e=t.material;if(!e||!e.emissive)return;e.userData.baseEmissive=e.emissive.getHex()||0}})}updateDeath(e){return this.dying?(this.deathT+=e,this.deathT<1.6?this.group.rotation.z=Math.min(Math.PI/2,this.deathT*1.4):(this.group.position.y-=e*2.5,this.deathT>5&&(this.dead=!0)),!0):!1}};W(bh,`PUNISH`,1.4);var xh=2.2,Sh=class extends bh{constructor(e,t){super(140),W(this,`name`,`GORGOSAUR`),W(this,`reward`,`beam`),W(this,`hitRadius`,19),W(this,`legL`,void 0),W(this,`legR`,void 0),W(this,`tail`,void 0),W(this,`heading`,0),W(this,`stompT`,0),W(this,`retargetT`,0),W(this,`target`,new F),W(this,`jaw`,void 0),W(this,`beamT`,5),W(this,`beamFire`,0),W(this,`beamCharge`,0),W(this,`plates`,[]);let n=vh,r=n(Ff());this.group.add(r),this.jaw=n(Lf()),this.jaw.position.set(...If),this.jaw.rotation.x=.31,this.group.add(this.jaw);let i=Of();for(let e of[-1,1]){let t=new z(new ia(1,16,12),new ga({color:16763722,emissive:16742656}));t.scale.set(.18,.175,.327),t.rotation.x=.27;let n=new z(new ia(1,10,6),new ga({color:1576457}));n.position.set(e*.916,0,.22),n.scale.set(.106,.78,.12),t.add(n),t.position.set(e*i[0],i[1],i[2]),this.group.add(t)}let a=n(Uf());this.group.add(a),this.plates.push(a);let o=e=>{let t=new I;t.position.set(e*kf[0],kf[1],kf[2]);let r=n(Rf());return e>0&&(r.scale.x=-1),t.add(r),t};this.legL=o(-1),this.legR=o(1),this.tail=new I,this.tail.position.set(...Af);let s=n(Wf());this.tail.add(n(Vf()),s),this.plates.push(s),this.group.add(this.legL,this.legR,this.tail),this.group.scale.setScalar(xh),this.group.position.set(e,0,t),this.addCore(jf[1],jf[2]),this.coreScale=.72,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;if(this.retargetT-=e,this.retargetT<=0){let e=Math.random()*Math.PI*2;this.target.set(n.playerPos.x+Math.sin(e)*30,0,n.playerPos.z+Math.cos(e)*30),this.retargetT=7+Math.random()*5}let r=this.target.x-this.group.position.x,i=this.target.z-this.group.position.z,a=Math.hypot(r,i),o=Math.atan2(r,i)-this.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.heading+=o*Math.min(1,e*1.5),this.group.rotation.y=this.heading;let s=this.beamCharge>0||this.beamFire>0;if(a>4&&!this.vulnerable&&!s){let t=4.5*this.pace;this.group.position.x+=Math.sin(this.heading)*t*e,this.group.position.z+=Math.cos(this.heading)*t*e}let c=n.world.groundHeight(this.group.position.x,this.group.position.z,20);this.group.position.y+=((c>12?0:c)-this.group.position.y)*Math.min(1,e*3);let l=4*this.pace;if(this.legL.rotation.x=Math.sin(t*l)*.5,this.legR.rotation.x=-Math.sin(t*l)*.5,this.tail.rotation.y=Math.sin(t*1.7)*.25,this.telegraph=this.stompT<.5&&this.stompT>0,this.telegraph&&!s&&this.markAoe(20,1-this.stompT/.5),this.stompT-=e,this.stompT<=0&&!this.vulnerable&&!s){this.stompT=1.1/this.tempo;let e=new F(Math.sin(this.heading),0,Math.cos(this.heading)),t=this.group.position.clone().addScaledVector(e,11);t.y=this.group.position.y+8,n.destroyAt(t,8,.5);let r=this.group.position.clone();r.y+=2,n.destroyAt(r,6,.3),this.group.position.distanceTo(n.playerPos)<20&&n.damagePlayer(14),Math.random()<.2&&this.openWindow(1.2)}this.updateMouthBeam(e,n,a)}glowPlates(e){let t=[Math.max(0,Math.min(1,e*1.6-.6)),Math.min(1,e*1.6)];this.plates.forEach((e,n)=>{let r=e.material;r.emissive.setHex(4176127),r.emissiveIntensity=t[n]*1.3})}aimAt(e,t,n){let r=Math.atan2(e.x-this.group.position.x,e.z-this.group.position.z)-this.heading;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return this.heading+=Math.max(-n*t,Math.min(n*t,r)),this.group.rotation.y=this.heading,Math.abs(r)}updateMouthBeam(e,t,n){let r=new F(...Ef).applyAxisAngle(_h,this.heading).multiplyScalar(xh).add(this.group.position);if(this.beamFire>0){this.beamFire-=e,this.jaw.rotation.x=.85,this.glowPlates(1),this.aimAt(t.playerPos,e,.85*this.pace);let n=new F(Math.sin(this.heading),0,Math.cos(this.heading)),i=t.playerPos.y-r.y,a=Math.hypot(t.playerPos.x-r.x,t.playerPos.z-r.z);n.y=Math.max(-.9,Math.min(1.1,a>1?i/a:0));let o=r.clone().addScaledVector(n.normalize(),200);t.monsterBeam?.(r,o,26,e),this.beamFire<=0&&(this.beamCharge=0,this.openWindow(2),this.beamT=(this.phase===3?5.5:this.phase===2?7:9)/this.tempo);return}if(this.beamCharge>0){this.beamCharge-=e,this.telegraph=!0,this.glowPlates(1-Math.max(0,this.beamCharge)/1.1),this.aimAt(t.playerPos,e,1.7*this.pace),this.jaw.rotation.x=.31+(1-Math.max(0,this.beamCharge)/1.1)*.54,this.beamCharge<=0&&(this.beamFire=this.phase===3?1.5:1.1);return}this.jaw.rotation.x=.31,!this.vulnerable&&(this.beamT-=e,this.beamT<=0&&(this.beamCharge=1.1))}},Ch=class extends bh{constructor(e,t){super(160),W(this,`name`,`MISSILE MAW`),W(this,`reward`,`thrust`),W(this,`hitRadius`,15),W(this,`orbitA`,Math.random()*Math.PI*2),W(this,`fireT`,3),W(this,`salvo`,0),W(this,`salvoT`,0),W(this,`muzzleGlow`,void 0),W(this,`muzzle`,0),this.group.add(vh(op()),yh(sp())),this.muzzleGlow=yh(cp()),this.group.add(this.muzzleGlow),this.group.scale.setScalar(xh),this.group.position.set(e,0,t);let n=ap();this.addCore(n[1],n[2]),this.coreScale=.7,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}nextMuzzle(){let e=Zf[this.muzzle++%Zf.length];return this.group.updateMatrixWorld(),this.group.localToWorld(new F(e[0],e[1],e[2]))}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;if(!this.vulnerable){this.orbitA+=e*.15*this.pace;let t=n.playerPos.x+Math.sin(this.orbitA)*34,r=n.playerPos.z+Math.cos(this.orbitA)*34;this.group.position.x+=(t-this.group.position.x)*Math.min(1,e*.8),this.group.position.z+=(r-this.group.position.z)*Math.min(1,e*.8)}let r=n.world.groundHeight(this.group.position.x,this.group.position.z,40)+9+Math.sin(t*1.3)*2.5;this.group.position.y+=(r-this.group.position.y)*Math.min(1,e*2);let i=n.playerPos.x-this.group.position.x,a=n.playerPos.z-this.group.position.z;this.group.rotation.y=Math.atan2(i,a),this.telegraph=this.fireT<.7&&this.fireT>0;let o=this.telegraph||this.salvo>0;this.muzzleGlow.material.color.setScalar(o?1.7+Math.sin(t*34)*.5:1),this.fireT-=e,this.fireT<=0&&n.fireRocket&&!this.vulnerable&&(this.fireT=3.2/this.tempo,n.fireRocket(this.nextMuzzle(),n.playerPos.clone().setY(n.playerPos.y+2)),this.phase>1&&(this.salvo=this.phase===3?3:2,this.salvoT=.22)),this.salvo>0&&(this.salvoT-=e,this.salvoT<=0&&n.fireRocket&&(this.salvoT=.22,this.salvo--,n.fireRocket(this.nextMuzzle(),n.playerPos.clone().setY(n.playerPos.y+2)),this.salvo===0&&this.openWindow(1.9)))}},wh=class extends bh{constructor(e,t){super(200),W(this,`name`,`VOLT SERPENT`),W(this,`reward`,`nova`),W(this,`hitRadius`,13),W(this,`segments`,[]),W(this,`trail`,[]),W(this,`trailT`,0),W(this,`zapT`,5),W(this,`heading`,0),W(this,`headGlow`,void 0),W(this,`segGlow`,[]),this.group.add(vh(yp())),this.headGlow=yh(bp()),this.group.add(this.headGlow);for(let e=0;e<8;e++){let t=new I,n=yh(wp(e));t.add(vh(Cp(e)),n),this.segGlow.push(n),this.segments.push(t)}this.group.scale.setScalar(xh),this.group.position.set(e,0,t);let n=vp();this.addCore(n[1],n[2]),this.coreScale=.62,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}roots(){return[this.group,...this.segments]}addHitSpheres(e){this.segments.forEach((t,n)=>{let r=this.hitSphere(n),i=up(n);t.localToWorld(r.c.set(0,i*.58+.5,0)),r.r=i*.62*xh,e.push(r)})}addSegmentsTo(e){for(let t of this.segments)e.add(t)}removeSegmentsFrom(e){for(let t of this.segments)e.remove(t)}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e)){for(let t of this.segments)t.position.y-=e*4;return}let r=n.playerPos.x-this.group.position.x,i=n.playerPos.z-this.group.position.z,a=Math.hypot(r,i),o=Math.atan2(r,i)+Math.sin(t*2.2)*.7-this.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;if(this.heading+=o*Math.min(1,e*2.5),this.group.rotation.y=this.heading,a>14&&!this.vulnerable){let t=9*this.pace;this.group.position.x+=Math.sin(this.heading)*t*e,this.group.position.z+=Math.cos(this.heading)*t*e}let s=n.world.groundHeight(this.group.position.x,this.group.position.z,20);this.group.position.y+=((s>14?0:s)-this.group.position.y)*Math.min(1,e*4),this.trailT-=e,this.trailT<=0&&(this.trailT=.09,this.trail.unshift(this.group.position.clone()),this.trail.length>60&&this.trail.pop());for(let e=0;e<this.segments.length;e++){let n=this.trail[Math.min((e+1)*5,this.trail.length-1)];if(n){this.segments[e].position.copy(n),this.segments[e].position.y=n.y+Math.sin(t*6+e)*.4,this.segments[e].scale.setScalar(xh);let r=this.trail[Math.min(e*5,this.trail.length-1)];r&&this.segments[e].lookAt(r.x,this.segments[e].position.y,r.z)}}this.telegraph=this.zapT<.7&&this.zapT>0;let c=this.telegraph?1-this.zapT/.7:0;if(this.headGlow.material.color.setScalar(1+c*1.4),this.segGlow.forEach((e,n)=>{let r=this.telegraph?Math.max(0,Math.sin(t*16+n*.95)):0;e.material.color.setScalar(1+r*1.8)}),this.zapT-=e,this.zapT<=0&&a<70&&!this.vulnerable){this.zapT=4/this.tempo;let e=this.phase===3?3:1;for(let t=0;t<e;t++){let e=n.playerPos.clone();t>0&&(e.x+=(Math.random()-.5)*26,e.z+=(Math.random()-.5)*26),n.zapAt&&n.zapAt(e),n.destroyAt(e,3.2,.3),n.playerPos.distanceTo(e)<8&&n.damagePlayer(12)}e>1&&this.openWindow(1.6)}}},Th=class extends bh{get armor(){return this.phase===3?.85:this.phase===2?.68:.5}constructor(e,t){super(340),W(this,`name`,`IRON COLOSSUS`),W(this,`reward`,`shield`),W(this,`hitRadius`,17),W(this,`armL`,void 0),W(this,`armR`,void 0),W(this,`legL`,void 0),W(this,`legR`,void 0),W(this,`throwT`,4),W(this,`stompT`,0),W(this,`heading`,0),W(this,`plates`,[]),W(this,`sinceHit`,0),this.group.add(vh(Fp()),yh(Ip()));let n=(e,t,n)=>{let r=new I;r.position.set(n*t[0],t[1],t[2]);let i=vh(e);return n>0&&(i.scale.x=-1),r.add(i),this.group.add(r),r};this.armL=n(Lp(),Ep,-1),this.armR=n(Lp(),Ep,1),this.legL=n(Rp(),Dp,-1),this.legR=n(Rp(),Dp,1);for(let{geo:e,mirror:t}of zp()){let n=vh(e);t&&(n.scale.x=-1),this.group.add(n),this.plates.push(n)}this.group.scale.setScalar(xh),this.group.position.set(e,0,t);let r=Pp();this.addCore(r[1],r[2]),this.coreScale=.75,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}takeDamage(e,t){return this.dying?0:(this.sinceHit=0,super.takeDamage(this.vulnerable?e:e*this.armor,t))}onPhase(e){let t=this.plates.splice(0,e===3?this.plates.length:2);for(let e of t)e.visible=!1}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;this.sinceHit+=e;let r=this.maxHp*(this.phase===3?.25:this.phase===2?.6:1);this.sinceHit>3.5&&this.hp<r&&(this.hp=Math.min(r,this.hp+e*6));let i=n.playerPos.x-this.group.position.x,a=n.playerPos.z-this.group.position.z,o=Math.hypot(i,a),s=Math.atan2(i,a)-this.heading;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;if(this.heading+=s*Math.min(1,e*1.2),this.group.rotation.y=this.heading,o>26&&!this.vulnerable){let t=2.6*this.pace;this.group.position.x+=Math.sin(this.heading)*t*e,this.group.position.z+=Math.cos(this.heading)*t*e}let c=n.world.groundHeight(this.group.position.x,this.group.position.z,20);this.group.position.y+=((c>14?0:c)-this.group.position.y)*Math.min(1,e*2.5);let l=2.2*this.pace,u=Math.sin(t*l);this.legL.rotation.x=u*.3,this.legR.rotation.x=-u*.3,this.armL.rotation.x=-u*.14;let d=this.stompT<.6&&this.stompT>0;if(d&&this.markAoe(22,1-this.stompT/.6),this.stompT-=e,this.stompT<=0&&!this.vulnerable){this.stompT=1.6/this.tempo;let e=this.group.position.clone();e.y+=2,n.destroyAt(e,7,.4),this.meleeReaches(n.playerPos,22,26)&&n.damagePlayer(16)}if(this.telegraph=d||this.throwT<.8&&this.throwT>0,this.throwT-=e,this.throwT<=0&&n.throwBoulder&&o<90&&!this.vulnerable){this.throwT=5/this.tempo,this.armR.rotation.x=-2.2,this.group.updateMatrixWorld(!0);let e=this.armR.localToWorld(new F(-Op[0],Op[1],Op[2]));n.throwBoulder(e,n.playerPos.clone()),this.openWindow(3.4)}this.armR.rotation.x+=(u*.14-this.armR.rotation.x)*Math.min(1,e*2)}},Eh=class extends bh{constructor(e,t){super(190),W(this,`name`,`SKY REAVER`),W(this,`reward`,`railgun`),W(this,`hitRadius`,14),W(this,`wingL`,void 0),W(this,`wingR`,void 0),W(this,`orbitA`,Math.random()*Math.PI*2),W(this,`diveT`,6),W(this,`diving`,!1),W(this,`diveDir`,new F),W(this,`diveLife`,0),W(this,`strafeT`,0),this.group.add(vh(Jp()),yh(Yp()));let n=e=>{let t=new I;t.position.set(e*Vp[0],Vp[1],Vp[2]);let n=vh(Xp());return e>0&&(n.scale.x=-1),t.add(n),this.group.add(t),t};this.wingL=n(-1),this.wingR=n(1),this.group.scale.setScalar(xh),this.group.position.set(e,26,t);let r=qp();this.addCore(r[1],r[2]),this.coreScale=.5,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;if(this.diving){if(this.diveLife-=e,this.group.position.addScaledVector(this.diveDir,34*e),this.wingL.rotation.z=.85,this.wingR.rotation.z=-.85,this.strafeT-=e,this.strafeT<=0){this.strafeT=.22;let e=this.group.position.clone();e.y=Math.max(2,e.y-4),n.destroyAt(e,4.5,.3),this.group.position.distanceTo(n.playerPos)<16&&n.damagePlayer(10)}let t=n.world.groundHeight(this.group.position.x,this.group.position.z,40);(this.diveLife<=0||this.group.position.y<t+6)&&(this.diving=!1,this.diveT=(5+Math.random()*3)/this.tempo,this.openWindow(2.4));return}this.orbitA+=e*.35*this.pace;let r=n.playerPos.x+Math.sin(this.orbitA)*46,i=n.playerPos.z+Math.cos(this.orbitA)*46;this.group.position.x+=(r-this.group.position.x)*Math.min(1,e*1.2),this.group.position.z+=(i-this.group.position.z)*Math.min(1,e*1.2);let a=n.world.groundHeight(this.group.position.x,this.group.position.z,40)+(this.vulnerable?11:30)+Math.sin(t*.9)*3;this.group.position.y+=(a-this.group.position.y)*Math.min(1,e*1.5);let o=n.playerPos.x-this.group.position.x,s=n.playerPos.z-this.group.position.z;this.group.rotation.y=Math.atan2(o,s),this.wingL.rotation.z=Math.sin(t*2.5)*.35,this.wingR.rotation.z=-Math.sin(t*2.5)*.35,this.diveT-=e,this.diveT<=0&&(this.diving=!0,this.diveLife=3.2,this.diveDir.copy(n.playerPos).sub(this.group.position),this.diveDir.y-=4,this.diveDir.normalize())}},Dh=class extends bh{constructor(e,t){super(170),W(this,`name`,`CRIMSON MANTIS`),W(this,`reward`,`blades`),W(this,`hitRadius`,12),W(this,`scytheL`,void 0),W(this,`scytheR`,void 0),W(this,`legPhase`,0),W(this,`legs`,[]),W(this,`lungeT`,3),W(this,`slashT`,-1),W(this,`combo`,0),W(this,`heading`,0),W(this,`pounceT`,0),W(this,`pounceWind`,0),W(this,`pounceHit`,!1),W(this,`crouchT`,0),W(this,`pounceFall`,!1),W(this,`pounceAim`,new F),this.group.add(vh(am()),yh(om()));let n=(e,t,n)=>{let r=new I;r.position.set(n*t[0],t[1],t[2]);let i=vh(e);return n>0&&(i.scale.x=-1),r.add(i),this.group.add(r),r};this.scytheL=n(sm(),Qp,-1),this.scytheR=n(sm(),Qp,1);for(let{at:e,hind:t}of $p)for(let r of[-1,1])this.legs.push(n(cm(t),e,r));this.group.scale.setScalar(xh),this.group.position.set(e,0,t);let r=im();this.addCore(r[1],r[2]),this.coreScale=.5,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;let r=n.playerPos.x-this.group.position.x,i=n.playerPos.z-this.group.position.z,a=Math.hypot(r,i),o=Math.atan2(r,i)-this.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;if(this.heading+=o*Math.min(1,e*3),this.group.rotation.y=this.heading,a>16&&!this.vulnerable){let t=11*this.pace;this.group.position.x+=Math.sin(this.heading)*t*e,this.group.position.z+=Math.cos(this.heading)*t*e,this.legPhase+=e*10*this.pace}let s=n.world.groundHeight(this.group.position.x,this.group.position.z,20),c=s>14?0:s,l=n.playerPos.y-c;if(this.pounceT>0){this.pounceT-=e;let t=this.pounceAim.clone().sub(this.group.position),r=t.length();r>.001&&this.group.position.addScaledVector(t.divideScalar(r),Math.min(r,62*e)),this.group.position.distanceTo(n.playerPos)<18&&!this.pounceHit&&(this.pounceHit=!0,n.damagePlayer(15)),this.pounceT<=0&&(this.pounceFall=!0)}else this.pounceFall?(this.group.position.y-=46*e,this.group.position.y<=c&&(this.group.position.y=c,this.pounceFall=!1)):(this.group.position.y+=(c-this.group.position.y)*Math.min(1,e*4),this.crouchT-=e,l>18&&a<60&&!this.vulnerable&&this.crouchT<=0&&(this.crouchT=.5,this.pounceWind=.5),this.pounceWind>0&&(this.pounceWind-=e,this.pounceWind<=0&&(this.pounceT=.95,this.pounceHit=!1,this.pounceAim.copy(n.playerPos),this.crouchT=(this.phase===3?2.4:3.4)/this.tempo)));this.telegraph=this.pounceWind>0||this.slashT<0&&this.lungeT<.45&&this.lungeT>0&&a<30&&!this.vulnerable;let u=Math.sin(t*3)*.1;if(this.group.rotation.z=u*.3,this.legs.forEach((e,t)=>{let n=t%2?1:-1,r=this.legPhase+(t===0||t===3?0:Math.PI);e.rotation.y=Math.sin(r)*.32,e.rotation.z=n*Math.max(0,Math.cos(r))*.12}),this.slashT>=0){this.slashT+=e/.5;let t=Math.min(1,this.slashT),r=Math.sin(t*Math.PI)*2.2;if(this.scytheL.rotation.x=-.6-r,this.scytheR.rotation.x=-.6-r,t>.45&&t<.6){let e=this.group.position.clone(),t=new F(Math.sin(this.heading),0,Math.cos(this.heading));e.addScaledVector(t,14),e.y+=6,n.destroyAt(e,4,.25),this.meleeReaches(n.playerPos,26,20)&&n.damagePlayer(13)}this.slashT>=1&&(this.slashT=-1,this.combo--,this.combo>0?this.slashT=0:this.openWindow(1.4))}else this.scytheL.rotation.x=-.6+Math.sin(t*2)*.1,this.scytheR.rotation.x=-.6-Math.sin(t*2)*.1,this.lungeT-=e,this.lungeT<=0&&a<30&&!this.vulnerable&&(this.lungeT=2.2/this.tempo,this.combo=this.phase===3?3:this.phase===2?2:1,this.slashT=0)}},Oh=class extends bh{constructor(e,t){super(240),W(this,`name`,`MAGMA GOLEM`),W(this,`reward`,`quake`),W(this,`hitRadius`,16),W(this,`armL`,void 0),W(this,`armR`,void 0),W(this,`legL`,void 0),W(this,`legR`,void 0),W(this,`core`,void 0),W(this,`slamT`,3),W(this,`throwT`,5),W(this,`heading`,0),this.group.add(vh(Cm()),yh(wm())),this.core=yh(Tm()),this.group.add(this.core);let n=(e,t,n)=>{let r=new I;r.position.set(n*t[0],t[1],t[2]);for(let t of e)n>0&&(t.scale.x=-1),r.add(t);return this.group.add(r),r};this.armL=n([vh(Dm()),yh(Om())],um,-1),this.armR=n([vh(Dm()),yh(Om())],um,1),this.legL=n([vh(km())],dm,-1),this.legR=n([vh(km())],dm,1),this.group.scale.setScalar(xh),this.group.position.set(e,0,t);let r=Sm();this.addCore(r[1],r[2]),this.coreScale=.7,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}fistR(){return this.group.updateMatrixWorld(!0),this.armR.localToWorld(new F(-fm[0],fm[1],fm[2]))}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;let r=n.playerPos.x-this.group.position.x,i=n.playerPos.z-this.group.position.z,a=Math.hypot(r,i),o=Math.atan2(r,i)-this.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;if(this.heading+=o*Math.min(1,e*1.1),this.group.rotation.y=this.heading,a>22&&!this.vulnerable){let n=3.4*this.pace;this.group.position.x+=Math.sin(this.heading)*n*e,this.group.position.z+=Math.cos(this.heading)*n*e,this.legL.rotation.x=Math.sin(t*3*this.pace)*.4,this.legR.rotation.x=-Math.sin(t*3*this.pace)*.4}let s=n.world.groundHeight(this.group.position.x,this.group.position.z,20);this.group.position.y+=((s>14?0:s)-this.group.position.y)*Math.min(1,e*2.5);let c=.7+Math.sin(t*4)*.3;this.core.material.color.setScalar(.6+c*.7);let l=this.slamT<.7&&this.slamT>0&&a<40&&!this.vulnerable;if(l){this.markAoe(30,1-this.slamT/.7);let e=-2.5*Math.min(1,(.7-this.slamT)/.45);this.armL.rotation.x=e,this.armR.rotation.x=e}if(this.slamT-=e,this.slamT<=0&&(a>=40||this.vulnerable)&&(this.slamT=.7),this.slamT<=0){this.slamT=3.5/this.tempo,this.armL.rotation.x=-.35,this.armR.rotation.x=-.35;let e=this.group.position.clone();e.y+=2,n.destroyAt(e,8,.5);let t=this.phase===3?10:6,r=this.phase===3?20:14;for(let i=0;i<t;i++){let a=i/t*Math.PI*2,o=e.clone();o.x+=Math.sin(a)*r,o.z+=Math.cos(a)*r,n.destroyAt(o,4,.3)}this.meleeReaches(n.playerPos,30,26)&&n.damagePlayer(18),this.openWindow(1.8)}l||(this.armL.rotation.x*=1-Math.min(1,e*2.5),this.armR.rotation.x*=1-Math.min(1,e*2.5)),this.telegraph=l||this.throwT<.8&&this.throwT>0,this.throwT-=e,this.throwT<=0&&n.throwBoulder&&a>24&&a<95&&!this.vulnerable&&(this.throwT=4.5/this.tempo,this.armR.rotation.x=-2.3,n.throwBoulder(this.fistR(),n.playerPos.clone()))}},kh=class extends bh{constructor(e,t){super(180),W(this,`name`,`DEEP MAW`),W(this,`reward`,`vulcan`),W(this,`hitRadius`,12),W(this,`segs`,[]),W(this,`head`,void 0),W(this,`mouth`,void 0),W(this,`submerged`,!0),W(this,`phaseT`,2.5),W(this,`surfaceY`,0),W(this,`spitT`,2.5),this.mouth=new I;for(let e=0;e<6;e++){let t=vh(Pm(e));this.mouth.add(t),this.segs.push(t)}this.head=new I,this.head.add(vh(Lm()),yh(Rm())),this.mouth.add(this.head),this.group.add(this.mouth),this.group.scale.setScalar(xh),this.group.position.set(e,0,t),this.addCore(7,-1.25),this.segs[2].add(this.weakCore),this.coreScale=.6,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}addHitSpheres(e){if(this.submerged)return;this.segs.forEach((t,n)=>{let r=this.hitSphere(n);t.localToWorld(r.c.set(0,3+n*2.1,0)),r.r=(3.2-n*.3)*.6*xh,e.push(r)});let t=this.hitSphere(this.segs.length);this.head.localToWorld(t.c.set(0,15.6,0)),t.r=2.1*xh,e.push(t)}cinematicFocus(e){return this.submerged?(e.set(this.group.position.x,this.surfaceY+8,this.group.position.z),16):super.cinematicFocus(e)}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;let r=n.world.groundHeight(this.group.position.x,this.group.position.z,20);if(this.surfaceY=r>14?0:r,this.phaseT-=e,this.telegraph=!1,this.submerged){let t=n.playerPos.x-this.group.position.x,r=n.playerPos.z-this.group.position.z,i=Math.hypot(t,r);if(i>2){let n=13*this.pace;this.group.position.x+=t/i*n*e,this.group.position.z+=r/i*n*e}if(this.group.position.y=this.surfaceY-42,Math.random()<.25&&n.destroyAt(this.group.position.clone().setY(this.surfaceY+1),2.4,.15),this.spitT-=e,this.spitT<=0&&n.throwBoulder&&i<110&&n.playerPos.y-this.surfaceY>20){this.spitT=(this.phase===3?2.2:3.2)/this.tempo;let e=this.group.position.clone().setY(this.surfaceY+3);n.destroyAt(e,4,.2),n.throwBoulder(e,n.playerPos.clone())}this.telegraph=this.phaseT<.8&&this.phaseT>0&&i<34,this.telegraph&&this.markAoe(22,1-this.phaseT/.8),this.phaseT<=0&&i<30&&(this.submerged=!1,this.phaseT=3.5,n.destroyAt(this.group.position.clone().setY(this.surfaceY+2),7,.5),i<22&&n.playerPos.y-this.surfaceY<=24&&n.damagePlayer(20),this.openWindow(3.5))}else{let n=this.surfaceY;this.group.position.y+=(n-this.group.position.y)*Math.min(1,e*6);for(let e=0;e<this.segs.length;e++)this.segs[e].position.x=Math.sin(t*4+e*.6)*.6,this.segs[e].position.z=Math.cos(t*4+e*.6)*.6;this.head.position.x=Math.sin(t*4+this.segs.length*.6)*.6,this.head.position.z=Math.cos(t*4+this.segs.length*.6)*.6,this.phaseT<=0&&(this.submerged=!0,this.phaseT=(2+Math.random()*1.5)/this.tempo)}}},Ah=class extends bh{constructor(e,t){super(185),W(this,`name`,`CINDER WYRM`),W(this,`reward`,`flamer`),W(this,`hitRadius`,13),W(this,`wingL`,void 0),W(this,`wingR`,void 0),W(this,`maw`,void 0),W(this,`orbitA`,Math.random()*Math.PI*2),W(this,`breathT`,3),W(this,`breathing`,0);let n=vh(Ym());n.material.emissive.setHex(5909008),this.group.add(n,yh(Xm())),this.maw=yh(Zm()),this.group.add(this.maw);let r=e=>{let t=new I;t.position.set(e*Bm[0],Bm[1],Bm[2]);let n=vh(Qm());return e>0&&(n.scale.x=-1),t.add(n),this.group.add(t),t};this.wingL=r(-1),this.wingR=r(1),this.group.scale.setScalar(xh),this.group.position.set(e,22,t);let i=Jm();this.addCore(i[1],i[2]),this.coreScale=.55,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;if(!this.vulnerable){this.orbitA+=e*.3*this.pace;let t=n.playerPos.x+Math.sin(this.orbitA)*40,r=n.playerPos.z+Math.cos(this.orbitA)*40;this.group.position.x+=(t-this.group.position.x)*Math.min(1,e*1.1),this.group.position.z+=(r-this.group.position.z)*Math.min(1,e*1.1)}let r=n.world.groundHeight(this.group.position.x,this.group.position.z,40)+(this.vulnerable?9:20)+Math.sin(t*.8)*3;this.group.position.y+=(r-this.group.position.y)*Math.min(1,e*1.5);let i=n.playerPos.x-this.group.position.x,a=n.playerPos.z-this.group.position.z;this.group.rotation.y=Math.atan2(i,a),this.wingL.rotation.z=Math.sin(t*3)*.4,this.wingR.rotation.z=-Math.sin(t*3)*.4,this.telegraph=this.breathT<.8&&this.breathT>0,this.breathT-=e,this.breathT<=0&&this.breathing<=0&&!this.vulnerable&&(this.breathing=this.phase===3?2.6:this.phase===2?2:1.6,this.breathT=(5+Math.random()*2)/this.tempo);let o=this.breathing>0?2.2+Math.sin(t*30)*.4:this.telegraph?1+(1-this.breathT/.8)*1.4:1;if(this.maw.material.color.setScalar(o),this.breathing>0){let t=this.breathing;this.breathing-=e,t>0&&this.breathing<=0&&this.openWindow(2),this.group.updateMatrixWorld(!0);let r=this.group.localToWorld(new F(...Vm)),i=n.playerPos.clone().setY(n.playerPos.y+4).sub(r).normalize();for(let e=8;e<=46;e+=6){let t=r.clone().addScaledVector(i,e);n.igniteAt&&n.igniteAt(t,4),n.destroyAt&&Math.random()<.15&&n.destroyAt(t,2,.1)}r.clone().addScaledVector(i,r.distanceTo(n.playerPos)).distanceTo(n.playerPos)<12&&n.damagePlayer(14*e)}}},jh=class extends bh{constructor(e,t){super(230),W(this,`name`,`TIDE LEVIATHAN`),W(this,`reward`,`aqua`),W(this,`hitRadius`,16),W(this,`finL`,void 0),W(this,`finR`,void 0),W(this,`legL`,void 0),W(this,`legR`,void 0),W(this,`cannon`,void 0),W(this,`heading`,0),W(this,`fireT`,2.5),W(this,`burst`,0),W(this,`shotT`,0),this.group.add(vh(uh()),yh(dh())),this.cannon=yh(fh()),this.group.add(this.cannon);let n=(e,t,n)=>{let r=new I;r.position.set(n*t[0],t[1],t[2]);let i=vh(e);return n>0&&(i.scale.x=-1),r.add(i),this.group.add(r),r};this.finL=n(ph(),eh,-1),this.finR=n(ph(),eh,1),this.legL=n(mh(),th,-1),this.legR=n(mh(),th,1),this.group.scale.setScalar(xh),this.group.position.set(e,0,t);let r=lh();this.addCore(r[1],r[2]),this.coreScale=.65,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;let r=n.playerPos.x-this.group.position.x,i=n.playerPos.z-this.group.position.z,a=Math.hypot(r,i),o=Math.atan2(r,i)-this.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;if(this.heading+=o*Math.min(1,e*1.3),this.group.rotation.y=this.heading,a>30&&!this.vulnerable){let n=4*this.pace;this.group.position.x+=Math.sin(this.heading)*n*e,this.group.position.z+=Math.cos(this.heading)*n*e;let r=Math.sin(t*2.4*this.pace);this.legL.rotation.x=r*.32,this.legR.rotation.x=-r*.32}else this.legL.rotation.x*=1-Math.min(1,e*3),this.legR.rotation.x*=1-Math.min(1,e*3);let s=n.world.groundHeight(this.group.position.x,this.group.position.z,20);this.group.position.y+=((s>14?0:s)-this.group.position.y)*Math.min(1,e*2.5),this.finL.rotation.x=Math.sin(t*2)*.2,this.finR.rotation.x=-Math.sin(t*2)*.2,this.telegraph=this.fireT<.7&&this.fireT>0,this.fireT-=e,this.fireT<=0&&this.burst<=0&&!this.vulnerable&&(this.burst=this.phase===3?2:this.phase===2?1.6:1.2,this.shotT=0,this.fireT=4.5/this.tempo);let c=this.burst>0?2.2+Math.sin(t*26)*.4:this.telegraph?1+(1-this.fireT/.7)*1.4:1;if(this.cannon.material.color.setScalar(c),this.burst>0){let t=this.burst;if(this.burst-=e,t>0&&this.burst<=0&&this.openWindow(1.7),this.shotT-=e,this.shotT<=0){this.shotT=.24;let e=n.playerPos.clone();e.x+=(Math.random()-.5)*24,e.z+=(Math.random()-.5)*24,n.floodAt&&n.floodAt(e,5);let t=n.world.groundHeight(e.x,e.z,20);n.destroyAt(e.clone().setY(t+4),3.5,.2),e.distanceTo(n.playerPos)<6&&n.damagePlayer(7)}}}},Mh=[[16053752,1907236],[14760752,7152466],[2678770,11565311],[6553475,13081599],[16720968,13081599],[9015709,4867669],[3816773,2433580],[2303531,1315096],[16765774,13672703],[16768105,13672703]],Nh=240,Ph=.28,Fh=9,Ih=class extends bh{constructor(e,t){super(900),W(this,`name`,`REVENANT`),W(this,`reward`,`repair`),W(this,`hitRadius`,11),W(this,`model`,new Wd),W(this,`inner`,new I),W(this,`yaw`,0),W(this,`state`,`stalk`),W(this,`stateT`,1.2),W(this,`slashes`,0),W(this,`shots`,0),W(this,`shotT`,0),W(this,`vel`,new F),W(this,`orbitDir`,Math.random()<.5?1:-1),W(this,`bob`,0),W(this,`plowT`,0),W(this,`learned`,new Map),W(this,`lastMult`,1),W(this,`adaptedTo`,null),W(this,`announced`,new Set),W(this,`resistFloor`,0),this.inner.scale.setScalar(1.18/xh),this.model.setCrimsonEdge(!0),this.inner.add(this.model.group),this.group.add(this.inner);let n=new Map(Mh);this.model.group.traverse(e=>{let t=e;if(!t.isMesh)return;let r=t.material.clone();if(r.color){let e=n.get(r.color.getHex());e===void 0?r.color.multiplyScalar(.32):r.color.setHex(e)}r.emissive&&r.emissive.getHex()!==0&&r.emissive.setHex(8011728),t.material=r}),this.group.position.set(e,0,t),this.centerY=6.5,this.addCore(4.8,-.75),this.coreScale=.42,this.weakCore.scale.setScalar(this.coreScale),this.rememberEmissives()}resistTo(e){let t=this.learned.get(e)??0,n=Math.max(Ph,this.resistFloor);return Math.max(n,1-t/Nh*(1-n))}adaptionTo(e){return Math.min(1,(this.learned.get(e)??0)/Nh)}takeDamage(e,t){if(this.dying)return 0;let n=1;return t&&(n=this.resistTo(t),this.learned.set(t,(this.learned.get(t)??0)+e),!this.announced.has(t)&&this.adaptionTo(t)>=.85&&(this.announced.add(t),this.adaptedTo=t)),this.lastMult=n,super.takeDamage(e*n)}onPhase(e){this.state=`rush`,this.stateT=.9,e===3&&(this.orbitDir=Math.random()<.5?1:-1)}get reiPattern(){return this.phase===3}update(e,t,n){if(this.updateFlash(e),this.updateDeath(e))return;for(let[t,n]of this.learned){let r=n-Fh*e;r<=0?(this.learned.delete(t),this.announced.delete(t)):this.learned.set(t,r)}let r=this.group.position,i=n.playerPos.x-r.x,a=n.playerPos.z-r.z,o=Math.hypot(i,a),s=Math.atan2(i,a)-this.yaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;switch(this.yaw+=s*Math.min(1,e*(this.vulnerable?2:7)),this.group.rotation.y=this.yaw,this.stateT-=e,this.vel.multiplyScalar(Math.max(0,1-e*3.4)),this.state){case`stalk`:this.stalk(e,o);break;case`rush`:this.rush(e,i,a,o);break;case`slash`:this.slash(e,o,n);break;case`shoot`:this.shoot(e,n);break;case`recover`:this.stateT<=0&&this.pick(o);break}r.x+=this.vel.x*e,r.z+=this.vel.z*e;let c=n.world.groundHeight(r.x,r.z,14),l=c>14?0:c,u=n.playerPos.y-l>16?Math.min(n.playerPos.y-2,l+70):l;r.y+=(u-r.y)*Math.min(1,e*(u>r.y?1.5:4));let d=r.y>l+4;this.model.setThrusters(d),this.model.flying=d,this.bob+=e;let f=Math.hypot(this.vel.x,this.vel.z);if(this.model.animate(t,f,!d,e),this.inner.position.y=Math.sin(this.bob*3)*.06,this.plowT-=e,f>14&&this.plowT<=0){this.plowT=.1;let e=r.clone();e.y+=7,e.x+=this.vel.x/f*9,e.z+=this.vel.z/f*9,n.destroyAt(e,7,.12)}}stalk(e,t){let n=t>(this.reiPattern?26:42)?1:-.55,r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=(this.reiPattern?21:15)*this.pace;this.vel.x+=(r*n+i*this.orbitDir*.85)*a*e*3,this.vel.z+=(i*n-r*this.orbitDir*.85)*a*e*3,this.telegraph=this.stateT<.45,this.stateT<=0&&this.pick(t)}rush(e,t,n,r){if(this.telegraph=!1,r>1){let i=78*this.pace;this.vel.x+=t/r*i*e*4,this.vel.z+=n/r*i*e*4}this.model.dashT=.2,(this.stateT<=0||r<20)&&(this.state=`slash`,this.slashes=this.phase===3?4:this.phase===2?3:2,this.stateT=0)}slash(e,t,n){if(this.telegraph=!1,!(this.stateT>0)){if(this.slashes<=0){this.state=`recover`,this.stateT=this.phase===3?.75:1.15,this.openWindow(this.phase===3?.85:1.3);return}if(this.slashes--,this.stateT=.42/this.tempo,this.model.startSwing(this.slashes===0?2:this.slashes%2),t<26){n.damagePlayer(this.phase===3?15:11);let e=new F(Math.sin(this.yaw),0,Math.cos(this.yaw)),t=this.group.position.clone().addScaledVector(e,16);t.y+=6,n.destroyAt(t,4.5,.25)}}}shoot(e,t){if(this.telegraph=this.shots>0&&this.shotT>.16,this.shotT-=e,this.shotT>0)return;if(this.shots<=0){this.state=`recover`,this.stateT=.8,this.openWindow(1.1);return}this.shots--,this.shotT=.26/this.tempo;let n=this.group.position.clone();n.y+=7.5,this.model.fireRifle(n),t.fireRocket&&t.fireRocket(n,t.playerPos.clone().setY(t.playerPos.y+3))}pick(e){if(this.reiPattern){this.state=`rush`,this.stateT=1.1;return}let t=Math.random();e>60&&t<.55?(this.state=`shoot`,this.shots=this.phase===2?4:3,this.shotT=.2):t<.75?(this.state=`rush`,this.stateT=1.2):(this.state=`stalk`,this.stateT=1.1+Math.random()*.9,this.orbitDir=Math.random()<.5?1:-1)}};function Lh(e){return e===V.Flower||e===V.Awning||e===V.Shade||e===V.LaneNS||e===V.LaneEW}var Rh=2048,zh=new Uint8Array(256);zh[V.Window]=zh[V.WindowLit]=1,zh[V.Glass]=2,zh[V.Shop]=3,zh[V.Awning]=4,zh[V.Shade]=5,zh[V.Shutter]=8,zh[V.Vending]=9,zh[V.Fan]=7,zh[V.Sidewalk]=zh[V.Plaza]=zh[V.Roof]=10,zh[V.LaneNS]=11,zh[V.LaneEW]=12,zh[V.Leaves]=zh[V.Lime]=zh[V.Sakura]=13,zh[V.Grass]=14,zh[V.Flower]=21,zh[V.Crate]=zh[V.CrateB]=15,zh[V.RoofTile]=zh[V.RoofTileB]=zh[V.TempleRoof]=16,zh[V.Steel]=17,zh[V.Trunk]=zh[V.SakuraTrunk]=18,zh[V.Water]=zh[V.Puddle]=19,zh[V.Road]=20;var Bh=65535/Rh;function Vh(e,t,n,r,i,a,o){let s=zh[n];n===V.Fan&&r===2&&(s=6),(r===2||r===3)&&(s===3||s===9||s===8)&&(s=0);let c=s%16*128+16,l=(s>>4)*128+16,u=96,d=96;if(n>=V.Hangar&&n<=V.Izakaya&&(c=144,l=144),n>=V.Hotel&&n<=V.Izakaya&&r!==2&&r!==3)c=(n-V.Hotel)*128+16,u=96,d=224/6,l=272+(9-a)*d;else if(n===V.Hangar&&r===4)u=1984/17,d=448/5,c=32+(i+8)*u,l=1568+(15-a)*d;else if(n>=V.Realty&&n<=V.Pharmacy&&r!==2&&r!==3){let e=(((r<2?o:i)%26+26)%26-15)*(r===0||r===5?-1:1),t=Bu(Math.floor(i/26),Math.floor(o/26))%2;if(Math.abs(e)<=4&&r<2==(t===1)){let t=n-V.Realty;u=960/9,d=448/5,c=t%2*1024+32+(e+4)*u,l=544+(t>>1)*512+(4-a%5)*d}}let f=Math.round(c*Bh),p=Math.round((c+u)*Bh),m=Math.round((Rh-l-d)*Bh),h=Math.round((Rh-l)*Bh);r===2?(e[t]=f,e[t+1]=h,e[t+2]=f,e[t+3]=m,e[t+4]=p,e[t+5]=m,e[t+6]=p,e[t+7]=h):(e[t]=p,e[t+1]=m,e[t+2]=p,e[t+3]=h,e[t+4]=f,e[t+5]=h,e[t+6]=f,e[t+7]=m)}var Hh;function Uh(){if(Hh)return Hh;let e=document.createElement(`canvas`);e.width=e.height=Rh;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)},r=(e,n,r,i)=>{t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()},i=`#153962`,a=`#fff9df`,o=`#ffcd29`,s=`#ff5547`;function c(e,n,r,i,a,o){t.font=`800 `+a+`px Arial, "Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", "Meiryo", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`,t.fillStyle=o,t.fillText(e,n,r,i)}function l(e,n){t.save(),t.translate(e%16*128+16,(e>>4)*128+16),t.beginPath(),t.rect(-16,-16,128,128),t.clip(),n(),t.restore()}n(0,0,Rh,Rh,`#fff`);let u=73;function d(){return u=Math.imul(u,1664525)+1013904223|0,(u>>>0)/4294967296}for(let e of[1,2,3])l(e,()=>{let r=t.createLinearGradient(0,0,0,96);if(r.addColorStop(0,`#8e9ab4`),r.addColorStop(.15,`#f6ffff`),r.addColorStop(.62,`#dbeefa`),r.addColorStop(1,`#8aa2c0`),n(-16,-16,128,128,r),e===3){n(0,0,96,96,i);for(let e=0;e<3;e++){n(5,7+e*26,86,21,`#4a94a8`);for(let t=0;t<7;t++)n(8+t*12,e*26+15,9,13,[s,o,a,`#75ded8`][(t+e)%4])}}t.save(),t.transform(1,0,-.62,1,0,0),n(48,0,23,96,`#ffffff48`),n(76,0,6,96,`#ffffff54`),t.restore();let c=e===2?2:5;n(0,0,96,c,`#586077`),n(0,0,c,96,`#7b8498`),n(0,96-c,96,c,`#fff`),n(96-c,0,c,96,`#dde3e8`)});for(let e of[4,5])l(e,()=>{for(let t=0;t<96;t+=48)n(t,-16,24,128,e===4?s:`#17c8bf`);n(0,68,96,13,`#74304729`),n(0,85,96,8,`#432c4644`)});l(6,()=>{r(48,48,44,`#8791a0`),r(48,48,39,`#263b54`),t.translate(48,48);for(let e=0;e<8;e++)t.rotate(Math.PI/4),n(4,0,29,10,`#9baec1`);r(0,0,10,`#e4edf0`)});for(let e of[7,8,16,15,18])l(e,()=>{(e===18||e===15)&&(t.translate(96,0),t.rotate(Math.PI/2));let r=e===16?32:e===7?8:16;for(let t=0;t<96;t+=r)n(0,t,96,r/2,e===7?`#788799`:`#c1c6d4`),n(0,t+r/4,96,r/4,`#e4e5ef`),e===16&&n(46,t,3,r,`#d1c4c1`)});l(9,()=>{n(0,0,96,96,s),n(6,7,84,72,a);for(let e=0;e<6;e++)for(let t=0;t<3;t++)n(10+e*13,t*24+10,10,17,[s,o,`#23c8ea`,i][(e+t)%4]),r(15+e*13,t*24+30,2,i);n(15,84,51,6,i)});for(let e of[10,17])l(e,()=>{if(n(0,0,96,2,`#cfd0d9`),n(0,0,2,96,`#cfd0d9`),e===17)for(let e of[8,88])for(let t of[8,88])r(e,t,4,`#b2b9c7`)});for(let e of[11,12,20,14,13,19])l(e,()=>{(e===11||e===12)&&n(-16,-16,128,128,`#626780`);for(let t=0;t<170;t++){let i=d()*100,a=d()*100;e===13?r(i,a,3+d()*7,d()<.45?`#8596ab80`:`#c9dca858`):e===19?t<5&&n(i,a,22,4,`#b0d9ef85`):n(i,a,e===14?5:2,3,`#69859940`)}e===11&&n(40,-16,16,128,a),e===12&&n(-16,40,128,16,a)});l(21,()=>{n(-16,-16,128,128,`#62b249`);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=16+t*32,i=16+e*32;for(let o=0;o<5;o++)r(n+Math.cos(o*1.257)*8,i+Math.sin(o*1.257)*8,6,(t+e)%2?a:`#ff7186`);r(n,i,6,o)}});let f=`#fafaf7`,p=`#14396b`,m=`#bd1b21`;[[`東都ホテル`,p,f],[`カラオケ`,m,f],[`駅前歯科`,f,`#007283`],[`居酒屋`,`#252627`,f]].forEach(([e,r,i],a)=>{t.save(),t.translate(a*128+16,272),t.scale(1,224/576),n(-16,-32,128,640,`#63707b`),n(5,5,86,566,r),Array.from(e).forEach((t,n)=>c(t,48,26+(n+.5)*488/e.length,81,95,i)),n(5,512,86,58,i),c([`INN`,`5F`,`2F`,`B1`][a],48,544,76,46,r),t.restore()});function h(e,r,i,a){t.save(),t.translate(e,r),n(-32,-32,i+64,512,`#475362`),n(5,5,i-10,438,`#c3cbd1`),n(12,12,i-24,424,a)}function g(e){let r=t.createLinearGradient(0,12,0,436);r.addColorStop(0,`#08182e44`),r.addColorStop(.09,`#ffffff04`),r.addColorStop(.93,`#ffffff00`),r.addColorStop(1,`#13203131`),n(12,12,e-24,424,r);for(let t=240;t<e;t+=240)n(t,12,2,424,`#12192626`),n(t+2,12,2,424,`#ffffff33`);t.restore()}h(32,544,960,p),n(12,320,936,116,f),n(12,302,936,18,`#4297d3`),c(`東都不動産`,480,170,848,183,f),c(`T O T O   R E A L   E S T A T E`,480,381,787,54,p),g(960),h(1056,544,960,f),n(12,12,936,106,m),c(`H I N O D E   E L E C T R I C`,480,69,786,55,f),c(`日の出電機`,480,274,868,198,m),n(12,402,936,34,m),g(960),h(32,1056,960,`#006353`),c(`みどり銀行`,480,193,855,178,f),n(60,310,840,5,`#a6bfab`),c(`M I D O R I    B A N K`,480,368,740,61,f),g(960),h(1056,1056,960,f),n(12,12,340,424,`#bd1424`),c(`薬`,182,231,307,347,f),c(`中央薬局`,650,183,530,153,`#172d50`),n(387,274,525,8,m),c(`CHUO PHARMACY`,650,346,513,58,`#172d50`),g(960);let _=`#263342`;return h(32,1568,1984,_),n(12,12,438,424,`#f4ad28`),c(`01`,231,243,392,390,_),c(`第１格納庫`,1208,181,1310,236,f),n(536,306,1348,5,`#aab3bc`),c(`T E R R A - A R M O R     /     T O K Y O   B A S E`,1210,371,1340,65,f),g(1984),Hh=new qi(e),Hh.colorSpace=$e,Hh.anisotropy=4,Hh}var Wh=[{d:[1,0,0],s:.96,v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],s:.96,v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{d:[0,1,0],s:1,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],s:.5,v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],s:.91,v:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]]},{d:[0,0,-1],s:.91,v:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}],Gh=34,Kh=Gh*Gh,qh=new Uint8Array(Kh*98),Jh=(e,t,n)=>(t+1)*Kh+(n+1)*Gh+(e+1),Yh=(e,t,n)=>e+n*Gh+t*Kh;function Xh(e,t,n,r){qh.fill(V.Dirt,0,Kh),qh.fill(V.Air,97*Kh);let i=(r,i)=>e.getChunk(t+r,n+i),a=i(-1,0),o=i(1,0),s=i(0,-1),c=i(0,1),l=i(-1,-1),u=i(1,-1),d=i(-1,1),f=i(1,1),p=(e,t,n,r)=>e[(n*32+r)*32+t];for(let e=0;e<96;e++){for(let t=0;t<32;t++){let n=(e*32+t)*32;qh.set(r.subarray(n,n+32),Jh(0,e,t)),qh[Jh(-1,e,t)]=p(a,31,e,t),qh[Jh(32,e,t)]=p(o,0,e,t)}let t=(e*32+31)*32,n=e*32*32;qh.set(s.subarray(t,t+32),Jh(0,e,-1)),qh.set(c.subarray(n,n+32),Jh(0,e,32)),qh[Jh(-1,e,-1)]=p(l,31,e,31),qh[Jh(32,e,-1)]=p(u,0,e,31),qh[Jh(-1,e,32)]=p(d,31,e,0),qh[Jh(32,e,32)]=p(f,0,e,0)}}var Zh=Wh.map(e=>Yh(e.d[0],e.d[1],e.d[2])),Qh=Wh.map(e=>{let[t,n]=[0,1,2].filter(t=>e.d[t]===0),r=[];for(let i of[-1,0,1])for(let a of[-1,0,1]){if(a===0&&i===0)continue;let o=[...e.d];o[t]+=a,o[n]+=i,r.push(Yh(o[0],o[1],o[2]))}return r}),$h=Wh.map(e=>{let[t,n]=[0,1,2].filter(t=>e.d[t]===0),r=(e,t)=>{let n=0;for(let r of[-1,0,1])for(let i of[-1,0,1])if(!(i===0&&r===0)){if(i===e&&r===t)return n;n++}return-1};return e.v.map(e=>{let i=e[t]===1?1:-1,a=e[n]===1?1:-1;return[r(i,0),r(0,a),r(i,a)]})}),eg=[.56,.74,.9,1],tg=new Uint8Array(256);for(let e=1;e<256;e++)tg[e]=e===V.Water||e===V.Puddle?0:1;var ng=new Uint8Array(256);ng[V.Air]=1,ng[V.Water]=1,ng[V.Puddle]=1;var rg=new Uint8Array(256);for(let e of[V.NeonCyan,V.NeonPink,V.Lantern,V.LightRed,V.LightAmber,V.LightGreen])rg[e]=1;var ig=new Float32Array(256),ag=new Float32Array(256),og=new Float32Array(256);{let e=new L;for(let t=0;t<256;t++)H[t]!==void 0&&(e.setHex(Lh(t)?16777215:H[t]),ig[t]=e.r,ag[t]=e.g,og[t]=e.b)}var sg=4096,cg=new Uint16Array(sg*8),lg=new Float32Array(sg*12),ug=new Float32Array(sg*12),dg=new Float32Array(sg*12),fg=new Float32Array(sg*4),pg=new Uint32Array(sg*6);function mg(){sg*=2;let e=(e,t)=>{let n=new e.constructor(sg*t);return n.set(e),n};cg=e(cg,8),lg=e(lg,12),ug=e(ug,12),dg=e(dg,12),fg=e(fg,4),pg=e(pg,6)}function hg(e,t){let n=0,r=0,i=0,a=0;for(let t=0;t<8;t++){let o=t&1,s=t>>1&1,c=t>>2,l=qh[e-o-s*Kh-c*Gh];if(l!==V.Air){if(!Wl(l))return;n+=1-2*o,r+=1-2*s,i+=1-2*c,a++}}let o=Math.hypot(n,r,i);if(!o)return;let s=.43/a;lg[t]+=n*s,lg[t+1]+=r*s,lg[t+2]+=i*s,ug[t]=-n/o,ug[t+1]=-r/o,ug[t+2]=-i/o}var gg=new Uint8Array(8),_g=new Float32Array(4);function vg(e,t,n){Xh(e,t,n,e.getChunk(t,n));let r=t*32,i=n*32,a=0;for(let e=0;e<96;e++)for(let t=0;t<32;t++){let n=Jh(0,e,t);for(let o=0;o<32;o++,n++){let s=qh[n];if(s===V.Air)continue;let c=s===V.Water,l=s===V.Puddle,u=rg[s]===1,d=!u&&!c,f=-1;for(let p=0;p<6;p++){let m=qh[n+Zh[p]];if(!(c||l?m===V.Air:ng[m]===1))continue;a===sg&&mg(),f<0&&(f=.978+.022*Ql(r+o,e,i+t));let h=Wh[p],g=(u?1.15:h.s)*f,_=Math.min(1,ig[s]*g),v=Math.min(1,ag[s]*g),y=Math.min(1,og[s]*g);if(d){let e=Qh[p];for(let t=0;t<8;t++)gg[t]=tg[qh[n+e[t]]];let t=$h[p];for(let e=0;e<4;e++){let n=gg[t[e][0]],r=gg[t[e][1]],i=n&&r?1:gg[t[e][2]];_g[e]=eg[3-(n+r+i)]}}else _g[0]=_g[1]=_g[2]=_g[3]=1;Vh(cg,a*8,s,p,r+o,e,i+t);let b=Wl(s),x=a*4,S=a*12;for(let r=0;r<4;r++,S+=3){let i=h.v[r];lg[S]=o+i[0],lg[S+1]=e+i[1],lg[S+2]=t+i[2],ug[S]=h.d[0],ug[S+1]=h.d[1],ug[S+2]=h.d[2],b&&hg(n+Yh(i[0],i[1],i[2]),S);let a=_g[r];dg[S]=_*a,dg[S+1]=v*a,dg[S+2]=y*a,fg[x+r]=u?1:s===V.WindowLit?2:c||l?-2:s===V.Window||s===V.Glass?-1:s>=V.Hangar||s===V.Vending?3:0}let C=a*6;_g[0]+_g[2]>_g[1]+_g[3]?(pg[C]=x+1,pg[C+1]=x+2,pg[C+2]=x+3,pg[C+3]=x+1,pg[C+4]=x+3,pg[C+5]=x):(pg[C]=x,pg[C+1]=x+1,pg[C+2]=x+2,pg[C+3]=x,pg[C+4]=x+2,pg[C+5]=x+3),a++}}}if(a===0)return null;let o=new Zr;return o.setAttribute(`position`,new Ir(lg.slice(0,a*12),3)),o.setAttribute(`normal`,new Ir(ug.slice(0,a*12),3)),o.setAttribute(`uv`,new Ir(cg.slice(0,a*8),2,!0)),o.setAttribute(`color`,new Ir(dg.slice(0,a*12),3)),o.setAttribute(`aGlow`,new Ir(fg.slice(0,a*4),1)),o.setIndex(new Ir(pg.slice(0,a*6),1)),o}var yg=6,bg=4,xg=2.5,Sg=4.5,Cg=5.5,wg=class{makeMaterial(){let e=new ga({vertexColors:!0,map:Uh(),roughness:.82,metalness:.04});return e.onBeforeCompile=e=>{e.uniforms.uTide=this.tide,e.uniforms.uNight=this.nightAmount,e.uniforms.uCityGlow=od,e.vertexShader=`attribute float aGlow;
varying float vGlow; varying vec4 vCity;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          vGlow = aGlow;
          vCity = vec4((modelMatrix * vec4(position, 1.)).xyz, abs(normal.y));
        `),e.fragmentShader=`uniform float uNight, uCityGlow, uTide;
varying float vGlow; varying vec4 vCity;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
          #include <emissivemap_fragment>
          // Sky bounce on the shaded faces keeps the painted plaster warm.
          float day = 1.0 - uNight;
          totalEmissiveRadiance += diffuseColor.rgb * day * (0.14 + 0.22 * (1. - vCity.w));
          if (vGlow < -1.5) {
            float swell = sin(vCity.x * 0.23 + sin(vCity.z * 0.45) + uTide * 0.45);
            float wave = sin(vCity.z * 2.1 + uTide + swell * 1.7) +
                         sin(vCity.x * 0.82 + vCity.z * 1.6 - uTide * 1.3) + 0.45 * swell;
            float ripple = smoothstep(-0.5, 0.4, swell + sin(vCity.z * 0.31));
            totalEmissiveRadiance += day * (mix(vec3(0.,0.025,0.11), vec3(0.,0.17,0.21), ripple)
              + smoothstep(2.1, 2.25, wave) * vec3(0.44,0.65,0.67));
          } else if (vGlow < -0.5 || abs(vGlow - 2.) < 0.5) {
            float reflection = smoothstep(0., 45., vCity.y) * 0.23 +
              0.15 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.);
            totalEmissiveRadiance += day * reflection * vec3(0.3,0.7,1.);
            if (vGlow > 1.5) totalEmissiveRadiance += uNight * uCityGlow * vec3(1.,0.73,0.34) * sampledDiffuseColor.rgb;
          } else if (vGlow > 2.5) {
            totalEmissiveRadiance += diffuseColor.rgb * (0.34 + uNight * 0.55);
          } else if (vGlow > 0.5) {
            totalEmissiveRadiance += uNight * uCityGlow * vec3(1.0,0.84,0.52);
          }
        `)},e}constructor(e,t,n=!1){W(this,`world`,void 0),W(this,`scene`,void 0),W(this,`lastBudgetMs`,0),W(this,`ringCursor`,0),W(this,`meshR`,void 0),W(this,`dataR`,void 0),W(this,`dropR`,void 0),W(this,`meshes`,new Map),W(this,`nightAmount`,{value:0}),W(this,`tide`,{value:0}),W(this,`material`,this.makeMaterial()),W(this,`dirty`,new Set),this.world=e,this.scene=t,this.meshR=n?bg:yg,this.dataR=this.meshR+1,this.dropR=this.meshR+2}get viewDistance(){return this.meshR*32}update(e,t){this.tide.value=performance.now()*.001;let n=Math.floor(e/32),r=Math.floor(t/32),i=performance.now(),a=()=>performance.now()-i;this.lastBudgetMs=0;let o=0;for(let e of this.dirty){if(o>=6||a()>xg)break;this.dirty.delete(e);let[t,i]=e.split(`,`).map(Number);Math.abs(t-n)>this.meshR||Math.abs(i-r)>this.meshR||(this.buildMesh(t,i),o++)}let s=0;for(let e=0;e<=this.meshR&&s<3;e++)for(let t=-e;t<=e&&s<3;t++)for(let i=-e;i<=e&&s<3;i++){if(Math.max(Math.abs(i),Math.abs(t))!==e)continue;if(a()>Sg){e=this.meshR+1,t=e;break}let o=n+i,c=r+t;this.meshes.has(this.world.key(o,c))||(this.buildMesh(o,c),s++)}let c=this.dataR*2+1,l=0;for(;l<c*c&&a()<Cg;){let e=this.ringCursor%(c*c);this.ringCursor=(this.ringCursor+1)%(c*c),l++;let t=n-this.dataR+e%c,i=r-this.dataR+Math.floor(e/c);if(!this.world.hasChunk(t,i)){this.world.getChunk(t,i);break}}this.lastBudgetMs=a();for(let[e,t]of this.meshes){let[i,a]=e.split(`,`).map(Number);(Math.abs(i-n)>this.dropR||Math.abs(a-r)>this.dropR)&&(t&&(this.scene.remove(t),t.geometry.dispose()),this.meshes.delete(e))}}isMeshed(e,t){return!!this.meshes.get(this.world.key(Math.floor(e/32),Math.floor(t/32)))}markDirty(e){for(let t of e)this.dirty.add(t)}buildMesh(e,t){let n=this.world.key(e,t),r=this.meshes.get(n);r&&(this.scene.remove(r),r.geometry.dispose());let i=vg(this.world,e,t);if(!i){this.meshes.set(n,null);return}let a=new z(i,this.material);a.position.set(e*32,0,t*32),a.frustumCulled=!0,a.castShadow=!0,a.receiveShadow=!0,this.scene.add(a),this.meshes.set(n,a)}},Tg={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Eg=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Dg=new Qa(-1,1,1,-1,0,1),Og=new class extends Zr{constructor(){super(),this.setAttribute(`position`,new zr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new zr([0,2,0,0,2,0],2))}},kg=class{constructor(e){this._mesh=new z(Og,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ag=class extends Eg{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ma?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=da.clone(e.uniforms),this.material=new ma({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new kg(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},jg=class extends Eg{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Mg=class extends Eg{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ng=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new P);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ag(Tg),this.copyPass.material.blending=0,this.timer=new ao}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}jg!==void 0&&(r instanceof jg?n=!0:r instanceof Mg&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new P);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Pg=class extends Eg{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new L}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Fg={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Ig=class extends Eg{constructor(){super(),this.isOutputPass=!0,this.uniforms=da.clone(Fg.uniforms),this.material=new ha({name:Fg.name,uniforms:this.uniforms,vertexShader:Fg.vertexShader,fragmentShader:Fg.fragmentShader}),this._fsQuad=new kg(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Lg={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new L(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Rg=class e extends Eg{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new P(256,256):new P(e.x,e.y),this.clearColor=new L(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(i,a,{type:T}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new pn(i,a,{type:T});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new pn(i,a,{type:T});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Lg;this.highPassUniforms=da.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ma({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=da.clone(Tg.uniforms),this.blendMaterial=new ma({uniforms:this.copyUniforms,vertexShader:Tg.vertexShader,fragmentShader:Tg.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new L,this._oldClearAlpha=1,this._basic=new R,this._fsQuad=new kg(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);return new ma({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new P(.5,.5)},direction:{value:new P(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ma({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Rg.BlurDirectionX=new P(1,0),Rg.BlurDirectionY=new P(0,1);var zg={uniforms:{tDiffuse:{value:null},uVignette:{value:.32},uSaturation:{value:1.08},uAberration:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette, uSaturation, uAberration;
    varying vec2 vUv;
    void main() {
      vec2 d = vUv - 0.5;
      vec3 c;
      if (uAberration > 0.0001) {
        vec2 o = d * uAberration;
        c = vec3(texture2D(tDiffuse, vUv + o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - o).b);
      } else {
        c = texture2D(tDiffuse, vUv).rgb;
      }
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSaturation);
      float v = smoothstep(0.85, 0.2, length(d * vec2(1.0, 0.8)));
      c *= mix(1.0 - uVignette, 1.0, v);
      gl_FragColor = vec4(c, 1.0);
    }
  `},Bg=class{constructor(e,t,n){W(this,`renderer`,void 0),W(this,`scene`,void 0),W(this,`camera`,void 0),W(this,`composer`,null),W(this,`quality`,`low`),W(this,`bloom`,null),W(this,`finish`,null),W(this,`kick`,0),this.renderer=e,this.scene=t,this.camera=n}get high(){return this.quality===`high`}setQuality(e){if(e===this.quality&&(e===`low`||this.composer))return;if(this.quality=e,this.dispose(),e===`low`){this.renderer.toneMapping=0,id.value=1,ad.value=1,od.value=1,sd.value=0;return}id.value=2.6,ad.value=2.4,sd.value=.42,od.value=1,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1;let t=this.renderer.getDrawingBufferSize(new P),n=new pn(t.x,t.y,{type:T,samples:4}),r=new Ng(this.renderer,n);r.renderTarget1.dispose(),r.renderTarget1=new pn(t.x,t.y,{type:T}),r.writeBuffer=r.renderTarget1,r.setPixelRatio(Math.min(this.renderer.getPixelRatio(),1.5)),r.addPass(new Pg(this.scene,this.camera));let i=this.renderer.getSize(new P);this.bloom=new Rg(new P(i.x,i.y),.5,.38,1),r.addPass(this.bloom),this.finish=new Ag(zg),r.addPass(this.finish),r.addPass(new Ig),this.composer=r}setSize(e,t){this.composer?.setSize(e,t)}impact(e){this.kick=Math.max(this.kick,Math.min(1,e))}render(e=0){if(this.composer){this.kick=Math.max(0,this.kick-e*3.2),this.finish&&(this.finish.uniforms.uAberration.value=this.kick*this.kick*.012);let t=this.renderer.info,n=t.autoReset;t.autoReset=!1,t.reset(),this.composer.render(),t.autoReset=n}else this.renderer.render(this.scene,this.camera)}dispose(){if(this.composer){this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose();for(let e of this.composer.passes)e.dispose?.();this.composer=null,this.bloom=null,this.finish=null}}},Vg=100,Hg=260,Ug=2048,Wg=Vg*2/Ug,Gg=.28,Kg=new F,qg=new F,Jg=new F,Yg=new F,Xg=new F,Zg=new F(0,1,0),Qg=class{constructor(e,t,n){W(this,`renderer`,void 0),W(this,`scene`,void 0),W(this,`sun`,void 0),W(this,`on`,!1),this.renderer=e,this.scene=t,this.sun=n;let r=n.shadow;r.mapSize.set(Ug,Ug);let i=r.camera;i.left=-100,i.right=Vg,i.top=Vg,i.bottom=-100,i.near=1,i.far=Hg*2,i.updateProjectionMatrix(),r.normalBias=.06,r.bias=-4e-4,r.intensity=.72,this.scene.add(n.target)}get enabled(){return this.on}setEnabled(e){e!==this.on&&(this.on=e,this.renderer.shadowMap.enabled=e,this.renderer.shadowMap.type=1,this.sun.castShadow=e,this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0}))}update(e,t){Kg.copy(t);let n=Math.hypot(Kg.x,Kg.z)||1,r=Math.max(Gg,Kg.y),i=Math.sqrt(Math.max(0,1-r*r))/n;Kg.set(Kg.x*i,r,Kg.z*i).normalize(),Yg.copy(Kg).negate(),qg.crossVectors(Yg,Zg).normalize(),Jg.crossVectors(qg,Yg).normalize();let a=Math.floor(e.dot(qg)/Wg)*Wg,o=Math.floor(e.dot(Jg)/Wg)*Wg,s=e.dot(Yg);Xg.copy(qg).multiplyScalar(a).addScaledVector(Jg,o).addScaledVector(Yg,s),this.sun.target.position.copy(Xg),this.sun.position.copy(Xg).addScaledVector(Kg,Hg),this.sun.target.updateMatrixWorld()}};function $g(e,t=!0){e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material;!r||r.isMeshBasicMaterial||r.transparent||(n.castShadow=!0,n.receiveShadow=t)})}var e_=1.7,t_=9.3,n_=34,r_=17,i_=14,a_=23,o_=.1,s_=.075,c_=.2,l_=.42,u_=15,d_=1.4,f_=class{constructor(e){W(this,`world`,void 0),W(this,`model`,new Wd),W(this,`pos`,new F(2.5,2,2.5)),W(this,`vel`,new F),W(this,`yaw`,0),W(this,`grounded`,!1),W(this,`boostSpool`,0),W(this,`onPlatform`,!1),W(this,`hp`,100),W(this,`maxHp`,100),W(this,`abilities`,{beam:!1,boots:!0,thrust:!1,dash:!1,nova:!1,shield:!1,blades:!1,quake:!1}),W(this,`onCrush`,null),W(this,`skid`,0),W(this,`driveX`,0),W(this,`driveZ`,0),W(this,`stepLag`,0),W(this,`animT`,0),W(this,`dashVel`,new F),W(this,`dashTime`,0),W(this,`impulseDuration`,1),W(this,`running`,!1),W(this,`invulnT`,0),this.world=e}respawn(){let{x:e,z:t}=cu;this.pos.set(e,this.world.groundHeight(e,t)+1,t),this.vel.set(0,0,0),this.driveX=this.driveZ=this.stepLag=0,this.onPlatform=!1,this.hp=this.maxHp}update(e,t,n,r,i,a,o=!1){let s=this.abilities.thrust?.55:.9;this.boostSpool=a?Math.min(1,this.boostSpool+e*s):Math.max(0,this.boostSpool-e*2.4);let c=this.abilities.thrust?a_*1.95:a_,l=a||this.boostSpool>0?i_+(c-i_)*(a?.55+this.boostSpool*.45:this.boostSpool):i_,u=0,d=0;if(t!==0||n!==0){let i=Math.hypot(t,n),a=t/i,o=n/i,s=Math.sin(r),c=Math.cos(r);u=(a*c-o*s)*l,d=(a*-s-o*c)*l;let f=Math.atan2(u,d)-this.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.yaw+=f*Math.min(1,e*12)}let f=this.grounded||this.onPlatform,p=u!==0||d!==0,m=Math.hypot(this.driveX,this.driveZ),h=f?p?o_:s_:p?c_:l_,g=1-Math.exp(-e/h);if(this.driveX+=(u-this.driveX)*g,this.driveZ+=(d-this.driveZ)*g,!p&&Math.hypot(this.driveX,this.driveZ)<.4&&(this.driveX=this.driveZ=0),this.skid=f&&!p&&this.running&&m>17?Math.min(1,m/34):0,this.running=p&&m>17,this.vel.x=this.driveX,this.vel.z=this.driveZ,this.dashTime>0){this.dashTime-=e;let t=Math.max(0,this.dashTime/this.impulseDuration);this.vel.x+=this.dashVel.x*t,this.vel.z+=this.dashVel.z*t}let _=this.grounded||this.onPlatform;if(o&&!_)this.vel.y=Math.max(-32,this.vel.y-120*e),this.model.setThrusters(!1);else if(this.abilities.boots&&i&&!_){let t=this.abilities.thrust?150:80,n=this.abilities.thrust?u_*1.9:u_;this.vel.y=Math.min(this.vel.y+t*e,n),this.model.setThrusters(!0)}else this.model.setThrusters(this.abilities.boots&&i&&!_),this.vel.y-=n_*e;i&&_&&(this.vel.y=r_,this.grounded=!1,this.onPlatform=!1),this.vel.y=Math.max(this.vel.y,-40),this.moveAxis(0,this.vel.x*e),this.moveAxis(2,this.vel.z*e),this.grounded=!1,this.moveAxis(1,this.vel.y*e),this.pos.y<.5&&(this.pos.y=.5,this.vel.y=0,this.grounded=!0),this.animT+=e;let v=Math.hypot(this.vel.x,this.vel.z);this.stepLag*=Math.exp(-e*13),(this.stepLag<.01||!this.grounded)&&(this.stepLag=0),this.model.group.position.copy(this.pos),this.model.group.position.y-=this.stepLag,this.model.group.rotation.y=this.yaw,this.model.animate(this.animT,v,this.grounded||this.onPlatform,e)}collides(e,t,n){let r=Math.floor(e-e_),i=Math.floor(e+e_),a=Math.floor(t),o=Math.floor(t+t_-.01),s=Math.floor(n-e_),c=Math.floor(n+e_);for(let e=a;e<=o;e++)for(let t=s;t<=c;t++)for(let n=r;n<=i;n++)if(this.world.solidAt(n,e,t))return!0;return!1}canStep(e,t){return this.grounded&&e!==1&&Math.abs(t)>0&&!this.collides(this.pos.x,this.pos.y+1.05,this.pos.z)}breakThrough(e){let t=this.world.crush(this.pos.x,this.pos.y,this.pos.z,e_,t_,e===1);return t?(this.driveX*=.8,this.driveZ*=.8,e===1&&(this.vel.y*=.55),this.onCrush?.(t),!0):!1}moveAxis(e,t){if(t===0)return;let n=this.pos,r=e===0?`x`:e===1?`y`:`z`;if(n[r]+=t,this.collides(n.x,n.y,n.z)&&!((e===1||!this.canStep(e,t))&&this.breakThrough(e)))if(e===1)t<0?(n.y=Math.floor(n.y)+1.001,this.grounded=!0):n.y=Math.floor(n.y+t_)-t_-.001,this.vel.y=0;else{if(Math.sign(t)>0?n[r]=Math.floor(n[r]+e_)-e_-.001:n[r]=Math.floor(n[r]-e_)+1+e_+.001,this.grounded){for(let i of[1.05,2.05])if(!this.collides(n.x+(e===0?t:0),n.y+i,n.z+(e===2?t:0))){n[r]+=t,n.y+=i,this.stepLag=Math.min(2.2,this.stepLag+i);return}}e===0?this.vel.x=this.driveX=0:this.vel.z=this.driveZ=0}}dash(e){let t=!this.grounded&&!this.onPlatform,n=this.abilities.thrust,r=n?t?70:58:t?34:29;this.dashVel.set(e.x,0,e.z).normalize().multiplyScalar(r),this.dashTime=this.impulseDuration=d_*(n?1:.62),this.grounded?this.vel.y=6:t&&(this.vel.y=Math.max(this.vel.y,-3)),this.yaw=Math.atan2(e.x,e.z)}knockback(e,t,n=0){this.dashVel.set(e.x,0,e.z).normalize().multiplyScalar(t),this.dashTime=Math.max(this.dashTime,.34),this.impulseDuration=this.dashTime,n&&(this.vel.y=Math.max(this.vel.y,n))}damage(e){this.invulnT>0||(this.hp=Math.max(0,this.hp-e))}heal(e){this.hp=Math.min(this.maxHp,this.hp+e)}},p_=42,m_=70,h_=110,g_=[15902117,10862066,10475944,16310178,13217512,11069154,16171741,12962264],__=[15911333,14264440,11040335,16112061];function v_(e,t=!1){let n=new I,r=t?15895610:g_[Math.floor(Zl(e,1)*g_.length)],i=__[Math.floor(Zl(e,2)*__.length)],a=Zl(e,3)<.5?3028032:7036239,o=e=>new _a({color:e}),s=new z(new Zi(.34,.36,.2),o(r));s.position.y=.5;let c=new z(new Zi(.3,.32,.18),o(a));c.position.y=.16;let l=new z(new Zi(.22,.22,.22),o(i));l.position.y=.8;let u=new z(new Zi(.24,.08,.24),o(t?16309322:2763310));u.position.y=.93;let d=new z(new Zi(.09,.34,.09),o(r));d.position.set(-.23,.62,0),d.geometry.translate(0,-.14,0);let f=d.clone();return f.position.x=.23,n.add(s,c,l,u,d,f),{group:n,armL:d,armR:f}}function y_(e){let t=new I,n=new _a({color:Zl(e,9)<.5?13213802:9080210}),r=new z(new Zi(.18,.16,.4),n);r.position.y=.2;let i=new z(new Zi(.16,.16,.16),n);i.position.set(0,.32,.26);let a=new z(new Zi(.05,.05,.16),n);return a.position.set(0,.3,-.26),a.rotation.x=-.6,t.add(r,i,a),t}var b_=class{constructor(e){W(this,`world`,void 0),W(this,`group`,new I),W(this,`npcs`,[]),W(this,`seed`,1),this.world=e}update(e,t,n,r){for(;this.npcs.length<p_;){let e=this.trySpawn(t);if(!e)break;this.npcs.push(e)}for(let i=this.npcs.length-1;i>=0;i--){let a=this.npcs[i];if(a.pos.distanceTo(t)>h_){this.group.remove(a.group),a.pet&&this.group.remove(a.pet),this.npcs.splice(i,1);continue}let o=null,s=38;for(let e of n){let t=a.pos.distanceTo(e);t<s&&(s=t,o=e)}if(o&&a.state!==`flee`&&(a.state=`flee`,a.timer=3+Math.random()*2,a.dir=Math.atan2(a.pos.x-o.x,a.pos.z-o.z)),a.life!==void 0&&(a.life-=e,a.life<=0)){this.group.remove(a.group),this.npcs.splice(i,1);continue}a.timer-=e;let c=0;if(a.state===`flee`?(c=5.5,o&&(a.dir=Math.atan2(a.pos.x-o.x,a.pos.z-o.z)+Math.sin(r*3+a.phase)*.3),a.timer<=0&&(a.state=`wander`,a.timer=2+Math.random()*4)):a.state===`wander`?(c=1.5,a.timer<=0&&(Math.random()<.3?(a.state=`idle`,a.timer=1+Math.random()*3):(a.dir+=(Math.random()-.5)*2,a.timer=2+Math.random()*4)),a.home&&a.pos.distanceTo(a.home)>14&&(a.dir=Math.atan2(a.home.x-a.pos.x,a.home.z-a.pos.z))):a.timer<=0&&(a.state=`wander`,a.timer=2+Math.random()*4),c>0){let t=a.pos.x+Math.sin(a.dir)*c*e,n=a.pos.z+Math.cos(a.dir)*c*e,r=Math.max(3,Math.ceil(a.pos.y+.9)),i=this.world.groundHeight(t,n,r);Ju(Math.floor(t),Math.floor(n))&&Math.abs(i-a.pos.y)<=.72&&this.world.getBlock(Math.floor(t),Math.max(0,i-1),Math.floor(n))!==4?(a.pos.x=t,a.pos.z=n,a.pos.y=i):a.dir+=Math.PI*(.5+Math.random()*.5)}a.group.position.copy(a.pos),a.group.rotation.y=a.dir;let l=c>0?Math.abs(Math.sin(r*(a.state===`flee`?16:8)+a.phase))*.06:0;if(a.group.position.y+=l,a.state===`flee`)a.armL.rotation.x=Math.PI-.3+Math.sin(r*14+a.phase)*.2,a.armR.rotation.x=Math.PI-.3-Math.sin(r*14+a.phase)*.2;else{let e=c>0?Math.sin(r*8+a.phase)*.5:0;a.armL.rotation.x=e,a.armR.rotation.x=-e}if(a.pet&&a.petPos){let t=new F(a.pos.x-Math.sin(a.dir)*.9,0,a.pos.z-Math.cos(a.dir)*.9);a.petPos.x+=(t.x-a.petPos.x)*Math.min(1,e*4),a.petPos.z+=(t.z-a.petPos.z)*Math.min(1,e*4);let n=Math.max(3,Math.ceil(a.pos.y+.9)),i=this.world.groundHeight(a.petPos.x,a.petPos.z,n);a.petPos.y=Math.abs(i-a.pos.y)<=.72?i:a.pos.y,a.pet.position.copy(a.petPos),a.pet.position.y+=c>0?Math.abs(Math.sin(r*12+a.phase))*.08:0,a.pet.rotation.y=Math.atan2(a.pos.x-a.petPos.x,a.pos.z-a.petPos.z)}}}spawnWorkers(e,t,n=2){for(let r=0;r<n;r++){let{group:n,armL:r,armR:i}=v_(this.seed++,!0),a=e+(Math.random()-.5)*8,o=t+(Math.random()-.5)*8,s=this.world.groundHeight(a,o,12);if(s>6)continue;let c={group:n,armL:r,armR:i,pos:new F(a,s,o),dir:Math.random()*Math.PI*2,state:`wander`,timer:1+Math.random()*2,phase:Math.random()*10,home:new F(e,0,t),life:40+Math.random()*15};this.group.add(n),this.npcs.push(c)}}scare(e,t){for(let n of this.npcs)n.pos.distanceTo(e)<t&&(n.state=`flee`,n.timer=3.5+Math.random()*2,n.dir=Math.atan2(n.pos.x-e.x,n.pos.z-e.z))}trySpawn(e){for(let t=0;t<12;t++){let t=Math.random()*Math.PI*2,n=20+Math.random()*(m_-20),r=Math.floor(e.x+Math.sin(t)*n),i=Math.floor(e.z+Math.cos(t)*n);if(!Ju(r,i))continue;let a=this.world.groundHeight(r,i,12);if(a>4)continue;let o=this.seed++,{group:s,armL:c,armR:l}=v_(o),u={group:s,armL:c,armR:l,pos:new F(r+.5,a,i+.5),dir:Math.random()*Math.PI*2,state:`wander`,timer:2+Math.random()*3,phase:Math.random()*10};return Zl(o,77)<.28&&(u.pet=y_(o),u.petPos=u.pos.clone(),this.group.add(u.pet)),this.group.add(s),u}return null}},x_=700,S_=3.2,C_=.35,w_=new gn,T_=new Gt,E_=new F,D_=new F,O_=new L,k_=class{constructor(){W(this,`group`,new I),W(this,`fires`,new Map),W(this,`inst`,void 0),W(this,`t`,0);let e=new Zi(.85,1.5,.85);e.translate(0,.6,0);let t=new R({color:16777215,transparent:!0,opacity:.96,depthWrite:!1,vertexColors:!1});this.inst=new Ai(e,t,x_),this.inst.instanceMatrix.setUsage(at),this.inst.instanceColor=new Si(new Float32Array(x_*3),3),this.inst.count=0,this.inst.frustumCulled=!1,this.group.add(this.inst)}get count(){return this.fires.size}key(e,t,n){return e+`,`+t+`,`+n}light(e,t,n){if(this.fires.size>=x_)return!1;let r=this.key(e,t,n);return this.fires.has(r)?!1:(this.fires.set(r,{x:e,y:t,z:n,age:0,spreadT:C_*Math.random()}),!0)}igniteSphere(e,t,n,r,i){let a=0,o=Math.floor(t-i),s=Math.ceil(t+i),c=Math.max(1,Math.floor(n-i)),l=Math.ceil(n+i),u=Math.floor(r-i),d=Math.ceil(r+i),f=i*i;for(let i=c;i<=l;i++)for(let c=u;c<=d;c++)for(let l=o;l<=s;l++){let o=l+.5-t,s=i+.5-n,u=c+.5-r;o*o+s*s+u*u>f||Xl(e.getBlock(l,i,c))&&this.exposed(e,l,i,c)&&this.light(l,i,c)&&a++}return a}douse(e,t,n){let r=0,i=n*n;for(let[n,a]of this.fires){let o=a.x+.5-e,s=a.z+.5-t;o*o+s*s>i||(this.fires.delete(n),r++)}return r}exposed(e,t,n,r){return!Jl(e.getBlock(t+1,n,r))||!Jl(e.getBlock(t-1,n,r))||!Jl(e.getBlock(t,n+1,r))||!Jl(e.getBlock(t,n-1,r))||!Jl(e.getBlock(t,n,r+1))||!Jl(e.getBlock(t,n,r-1))}update(e,t){if(this.fires.size===0)return this.inst.count=0,null;this.t+=e;let n=new Set,r=[],i=[];for(let[a,o]of this.fires){if(o.age+=e,!Xl(t.getBlock(o.x,o.y,o.z))){this.fires.delete(a);continue}if(o.spreadT-=e,o.spreadT<=0&&this.fires.size<x_){o.spreadT=C_;let e=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][Math.random()*6|0],n=o.x+e[0],r=o.y+e[1],a=o.z+e[2];r>=1&&Xl(t.getBlock(n,r,a))&&Math.random()<.6&&i.push([n,r,a])}o.age>=S_&&(t.setBlock(o.x,o.y,o.z,0),r.push([o.x,o.y,o.z]),this.markDirty(t,o.x,o.y,o.z,n),this.fires.delete(a))}for(let[e,t,n]of i)this.light(e,t,n);return this.render(),r.length>0||n.size>0?{dirty:n,destroyed:r}:null}markDirty(e,t,n,r,i){for(let n of e.dirtyKeysFor(t,r))i.add(n)}render(){let e=0;for(let t of this.fires.values()){let n=.7+.5*Math.abs(Math.sin(this.t*13+t.x*1.7+t.z));D_.set(t.x+.5,t.y,t.z+.5),E_.set(.8+Math.sin(this.t*9+t.x)*.2,n,.8+Math.cos(this.t*8+t.z)*.2),w_.compose(D_,T_,E_),this.inst.setMatrixAt(e,w_);let r=.5+.5*Math.abs(Math.sin(this.t*16+t.x*2.3+t.z*1.1));if(O_.setRGB(1,.42+r*.5,.08+r*.25),this.inst.setColorAt(e,O_),++e>=x_)break}this.inst.count=e,this.inst.instanceMatrix.needsUpdate=!0,this.inst.instanceColor&&(this.inst.instanceColor.needsUpdate=!0)}},A_=900,j_=9,M_=.4,N_=class{constructor(){W(this,`cells`,new Map)}get count(){return this.cells.size}key(e,t,n){return e+`,`+t+`,`+n}floodSphere(e,t,n,r){let i=new Set,a=Math.floor(t-r),o=Math.ceil(t+r),s=Math.floor(n-r),c=Math.ceil(n+r),l=r*r;for(let r=s;r<=c;r++)for(let s=a;s<=o;s++){let a=s+.5-t,o=r+.5-n;a*a+o*o>l||this.wet(e,s,r,i)}return i}wet(e,t,n,r){if(this.cells.size>=A_)return!1;let i=e.groundHeight(t,n,40);if(i<1||i>40||e.getBlock(t,i,n)!==V.Air)return!1;let a=this.key(t,i,n);if(this.cells.has(a))return!1;e.setBlock(t,i,n,V.Puddle),this.cells.set(a,{x:t,y:i,z:n,age:0,spreadT:M_*Math.random()});for(let i of e.dirtyKeysFor(t,n))r.add(i);return!0}update(e,t){if(this.cells.size===0)return null;let n=new Set,r=[];for(let[i,a]of this.cells){if(t.getBlock(a.x,a.y,a.z)!==V.Puddle){this.cells.delete(i);continue}if(a.age+=e,a.spreadT-=e,a.spreadT<=0&&this.cells.size<A_){a.spreadT=M_;let e=[[1,0],[-1,0],[0,1],[0,-1]][Math.random()*4|0];r.push([a.x+e[0],a.z+e[1]])}if(a.age>=j_){t.getBlock(a.x,a.y,a.z)===V.Puddle&&t.setBlock(a.x,a.y,a.z,V.Air);for(let e of t.dirtyKeysFor(a.x,a.z))n.add(e);this.cells.delete(i)}}for(let[e,i]of r)this.wet(t,e,i,n);return n.size>0?{dirty:n}:null}},P_=18,F_=120,I_=26,L_=[15902117,10863858,16448250,10132656,16310178,11069154,16171741,12774066];function R_(e){let t=new I,n=L_[Math.floor(Zl(e,4)*L_.length)],r=(e,t=0)=>new _a({color:e,emissive:t,emissiveIntensity:+!!t}),i=Zl(e,5)<.2,a=new z(vd(1.7,.55,3.4),r(i?16238920:n));a.position.y=.55;let o=new z(vd(1.52,.5,2.22,1.29,1.28,-.084),r(4217719));o.position.set(0,1.05,-.2);let s=new z(vd(1.4,.25,.1),r(2303531));s.position.set(0,.5,1.72);let c=new z(vd(.3,.18,.08),r(16773808,16773808));c.position.set(-.55,.68,1.72);let l=c.clone();l.position.x=.55,t.add(a,o,s,c,l);for(let[e,n]of[[-.85,1.1],[.85,1.1],[-.85,-1.1],[.85,-1.1]]){let i=new z(new $i(.303,.303,.227,12).rotateZ(Math.PI/2),r(1842724));i.position.set(e,.28,n),t.add(i)}let u=new z(vd(1.336,.091,1.334),a.material);u.position.set(0,1.304,-.284),t.add(u);for(let e of[-1,1]){let n=new z(vd(.412,.133,.092),r(15607347,7997716));n.position.set(e*.52,.596,-1.687),t.add(n)}if(i){let e=new z(vd(.5,.2,.4),r(15220800));e.position.set(0,1.4,-.2),t.add(e)}return xd(t),t}var z_=class{constructor(e){W(this,`world`,void 0),W(this,`group`,new I),W(this,`cars`,[]),W(this,`seed`,1),this.world=e}update(e,t){for(;this.cars.length<P_;){let e=this.trySpawn(t);if(!e)break;this.cars.push(e)}for(let n=this.cars.length-1;n>=0;n--){let r=this.cars[n];if(r.pos.distanceTo(t)>F_){this.group.remove(r.group),this.cars.splice(n,1);continue}r.panicT-=e;let i=r.panicT>0?r.baseSpeed*2.2:r.baseSpeed,a=t.clone().sub(r.pos),o=a.x*r.dir.x+a.z*r.dir.z,s=a.x*r.dir.z-a.z*r.dir.x;o>0&&o<14&&Math.abs(s)<4.5?(r.swerveTarget=s>0?-3:3,o<7&&(i=Math.max(0,i*((o-3)/4)))):r.swerveTarget=0,r.swerve+=(r.swerveTarget-r.swerve)*Math.min(1,e*3);let c=Math.floor(r.pos.x/I_)+`,`+Math.floor(r.pos.z/I_);if(Yu(Math.floor(r.pos.x),Math.floor(r.pos.z))===3&&c!==r.lastCell){r.lastCell=c;let e=Math.random();if(e<.35){let t=new F(r.dir.z,0,-r.dir.x);e<.175&&t.negate(),r.dir.copy(t)}}let l=r.pos.clone().addScaledVector(r.dir,2.6),u=Math.floor(l.x),d=Math.floor(l.z);if(Yu(u,d)===0||this.world.solidAt(u+.5,this.world.groundHeight(r.pos.x,r.pos.z,6)+.5,d+.5)){let e=new F(r.dir.z,0,-r.dir.x),t=e.clone().negate(),n=e=>Yu(Math.floor(r.pos.x+e.x*2.6),Math.floor(r.pos.z+e.z*2.6))!==0;n(e)?r.dir.copy(e):n(t)?r.dir.copy(t):r.dir.negate()}else r.pos.addScaledVector(r.dir,i*e);let f=this.world.groundHeight(r.pos.x,r.pos.z,6);r.pos.y=f,r.group.position.copy(r.pos),r.group.position.x+=r.dir.z*r.swerve,r.group.position.z+=-r.dir.x*r.swerve,r.group.rotation.y=Math.atan2(r.dir.x,r.dir.z)-r.swerve*.12}}scare(e,t){for(let n of this.cars)n.pos.distanceTo(e)<t&&(n.panicT=3)}trySpawn(e){for(let t=0;t<14;t++){let t=Math.random()*Math.PI*2,n=25+Math.random()*75,r=Math.floor(e.x+Math.sin(t)*n),i=Math.floor(e.z+Math.cos(t)*n),a=Yu(r,i);if(a!==1&&a!==2||this.world.groundHeight(r,i,6)>2)continue;let o=Math.random()<.5?1:-1,s=a===1?new F(0,0,o):new F(o,0,0),c=e=>Math.floor(e/I_)*I_,l=o>0?1.2:3.8,u=a===1?new F(c(r)+l,1,i+.5):new F(r+.5,1,c(i)+(o>0?3.8:1.2)),d=R_(this.seed++);return this.group.add(d),{group:d,pos:u,dir:s,baseSpeed:7+Math.random()*4,panicT:0,lastCell:``,swerve:0,swerveTarget:0}}return null}},B_=new F,V_=new F,H_=4,U_=620,W_=90;function G_(e,t,n,r,i=0){return new z(vd(e,t,n),new _a({color:r,emissive:i,emissiveIntensity:+!!i}))}function K_(e,t,n){return new z(new $i(e,e*.89,t,24).rotateX(Math.PI/2),new _a({color:n}))}function q_(){let e=new I,t=16448511,n=13949156,r=15696760,i=3817290,a=8884381,o=new z(_d([[-43,.488,.468,0,-2.1],[-36,5.73,4.66,0,-1.03],[-29,9.22,8.6,0,-.4],[-25,9.89,10.46],[25,9.89,10.46],[31,9.11,8.41],[36,7.136,5.782,0,.27],[40,4.344,3.535,0,.71],[42.32,.658,.674,0,.962]],.284).rotateX(Math.PI/2),new _a({color:t}));e.add(o);let s=G_(6.2,1.35,1,i);s.position.set(0,2.25,35.5),s.rotation.x=-.12,e.add(s);for(let n of[-1,1]){let r=G_(2.45,1.15,.28,7194860,1455948);r.position.set(n*1.45,2.25,36.08),r.rotation.z=n*-.12,r.rotation.x=-.12;let i=G_(2.65,.22,.38,t);i.position.set(n*1.45,3.05,35.9),i.rotation.z=n*-.1,e.add(r,i)}for(let t=0;t<18;t++){let n=-25.5+t*3.05;for(let t of[-1,1]){let r=G_(.3,.62,1.28,9420776,2241348);r.position.set(t*4.98,1.35,n),e.add(r)}}for(let t of[-1,1]){let a=G_(.22,.7,51,r);a.position.set(t*4.96,-.85,0),e.add(a);for(let r of[-20,21]){let a=G_(.26,3,2,n);a.position.set(t*5.04,.05,r);let o=G_(.12,.18,.6,i);o.position.set(t*5.2,.7,r+.45),e.add(a,o)}let o=G_(.2,1.7,8,i);o.position.set(t*4.06,-3.3,-8),o.rotation.z=-t*Math.PI/4,e.add(o)}let c=G_(.65,.35,.65,r,16717848);c.position.set(0,-5.31,-2),e.add(c);for(let t of[-1,1]){let s=new z(_d([[3.4,1.15,20,0,-.5],[12.5,.955,15,0,-4.21],[31.24,.45,5.29,0,-13.21]]).rotateZ(-t*Math.PI/2),o.material);s.position.y=-1,e.add(s);let c=G_(1.15,5.2,3.1,r);c.position.set(t*31,1.3,-13.3),c.rotation.z=t*-.2,e.add(c);for(let[r,o,s]of[[12.5,2.1,1],[21.5,-3,.88]]){let c=K_(2.5*s,9.5,n);c.position.set(t*r,-4.2,o);let l=K_(2.62*s,.85,i);l.position.set(t*r,-4.2,o+4.95);let u=K_(.78*s,.8,a);u.position.set(t*r,-4.2,o+5.33);for(let n=0;n<14;++n){let i=n*Math.PI/7,c=G_(.166,1.609*s,.19,a);c.rotation.z=i+.23,c.position.set(t*r-Math.sin(i)*1.43*s,-4.2+Math.cos(i)*1.43*s,o+5.361),e.add(c)}let d=K_(1.59*s,1.05,i);d.position.set(t*r,-4.2,o-4.9);let f=G_(1.1,2.4,3.8,n);f.position.set(t*r,-2.35,o-.3),f.rotation.x=-.1,e.add(c,l,u,d,f)}let l=G_(.65,.55,1,t<0?16724016:3669875,t<0?16715792:1113925);l.position.set(t*31.4,.2,-12),e.add(l)}let l=new z(vd(1.29,14,11,.65,3.8,-5.19),o.material);l.position.set(0,10.94,-31.21);let u=G_(.737,1.717,4.27,r);u.position.set(0,17.74,-36.27),e.add(l,u);for(let t of[-1,1]){let n=new z(_d([[1.98,.854,9.84,0,-31],[17.684,.394,4.25,0,-36.31]]).rotateZ(-t*Math.PI/2),o.material);n.position.y=2.74,e.add(n)}for(let t of[-1,1]){let n=G_(1.6,.2,5.4,i);n.position.set(t*1.58,-5.224,-5.5),e.add(n)}let d=G_(.5,.5,.55,t,16777215);return d.position.set(0,2.1,-43.2),e.add(d),xd(e),e.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),{group:e,deckY:5.4*.96,halfLen:78/2,halfWide:62/2}}var J_=class{constructor(){W(this,`group`,new I),W(this,`planes`,[]);for(let e=0;e<H_;e++){let{group:e,deckY:t,halfLen:n,halfWide:r}=q_(),i=Math.random()*Math.PI*2;e.position.set((Math.random()-.5)*U_,62+Math.random()*34,(Math.random()-.5)*U_),e.rotation.y=i,this.group.add(e),this.planes.push({group:e,heading:i,deckY:t,halfLen:n,halfWide:r,speed:4+Math.random()*3.5,dx:0,dz:0,hp:W_,crashing:!1,fallVel:0,roll:0,smokeT:0})}}update(e,t,n){let r=[];for(let i of this.planes){if(i.crashing){i.fallVel=Math.min(70,i.fallVel+26*e),i.roll+=e*1.6,i.speed=Math.max(0,i.speed-e*1.2),i.dx=Math.sin(i.heading)*i.speed*e,i.dz=Math.cos(i.heading)*i.speed*e,i.group.position.x+=i.dx,i.group.position.z+=i.dz,i.group.position.y-=i.fallVel*e,i.group.rotation.z=Math.sin(i.roll)*.9,i.group.rotation.x=Math.min(1.1,i.fallVel/55),i.smokeT-=e;let a=n(i.group.position.x,i.group.position.z);i.group.position.y<=a+6&&(r.push({at:i.group.position.clone(),heading:i.heading}),this.reset(i,t));continue}i.dx=Math.sin(i.heading)*i.speed*e,i.dz=Math.cos(i.heading)*i.speed*e,i.group.position.x+=i.dx,i.group.position.z+=i.dz;let a=i.group.position.x-t.x,o=i.group.position.z-t.z;a>U_/2&&(i.group.position.x-=U_),a<-620/2&&(i.group.position.x+=U_),o>U_/2&&(i.group.position.z-=U_),o<-620/2&&(i.group.position.z+=U_)}return r}reset(e,t){let n=Math.random()*Math.PI*2;e.heading=Math.random()*Math.PI*2,e.group.position.set(t.x+Math.sin(n)*U_*.45,62+Math.random()*34,t.z+Math.cos(n)*U_*.45),e.group.rotation.set(0,e.heading,0),e.hp=W_,e.crashing=!1,e.fallVel=0,e.roll=0,e.speed=4+Math.random()*3.5}damageSphere(e,t,n){let r=[];for(let i of this.planes)i.crashing||this.overlaps(i,e,t)&&(i.hp-=n,i.hp<=0&&(i.crashing=!0,r.push(i)));return r}damageRay(e,t,n,r){let i=[];for(let a of this.planes){if(a.crashing)continue;B_.copy(a.group.position).sub(e);let o=B_.dot(t);o<0||o>n||(V_.copy(t).multiplyScalar(o),!(B_.sub(V_).length()>a.halfWide*.55)&&(a.hp-=r,a.hp<=0&&(a.crashing=!0,i.push(a))))}return i}overlaps(e,t,n){if(Math.abs(t.y-e.group.position.y)>10+n)return!1;let r=t.x-e.group.position.x,i=t.z-e.group.position.z,a=Math.sin(e.heading),o=Math.cos(e.heading),s=r*o-i*a,c=r*a+i*o,l=Math.abs(s)<=8+n&&Math.abs(c)<=e.halfLen+n,u=Math.abs(s)<=e.halfWide+n&&c>=-18-n&&c<=12+n;return l||u}deckUnder(e,t,n,r){for(let i of this.planes){let a=i.group.position.y+i.deckY;if(t<a-r||t>a+r+3)continue;let o=e-i.group.position.x,s=n-i.group.position.z,c=Math.sin(i.heading),l=Math.cos(i.heading),u=o*l-s*c,d=o*c+s*l,f=Math.abs(u)<=7&&Math.abs(d)<=i.halfLen,p=Math.abs(u)<=i.halfWide&&d>=-14&&d<=10;if(f||p)return i}return null}},Y_=3,X_=26,Z_=10;function Q_(e,t,n,r,i=0){let a=new z(vd(e,t,n),new ga({color:r,emissive:i,emissiveIntensity:i?2.1:0,metalness:.38,roughness:.36,envMap:bd(),envMapIntensity:.65}));return a.castShadow=!0,a}function $_(){let e=new I,t=12239823,n=2435892,r=14238024,i=Q_(2.2,1.55,8.2,t);i.geometry=_d([[-6.34,2.24,1.13],[-2.1,3.23,1.544],[1.9,2.21,1.627],[4.62,1.65,1.18,0,.043],[7.03,.88,.751,0,.17],[8.7,.074,.084,0,.23]],.26).rotateX(Math.PI/2);let a=Q_(1.35,.65,7.4,14410216);a.position.y=.73;let o=Q_(1.25,.72,2.2,3508408,732488);o.position.set(0,1.18,2.1),o.rotation.x=-.12,o.geometry=vd(1.34,.805,3.627,.775,1.669,-.278),e.add(i,a,o);for(let i of[-1,1]){let a=Q_(1,1,1,t);a.geometry=_d([[.78,.518,7.924,0,-.831],[7.61,.14,1.734,0,-3.47]],.19).rotateZ(-i*Math.PI/2),a.position.y=-.18;let o=Q_(.42,.157,1.736,r);o.position.set(i*7.635,-.18,-3.47),e.add(a,o);let s=Q_(2.4,.3,2.7,t);s.position.set(i*2.1,.5,-5.25),e.add(s);let c=Q_(.85,.85,1.45,n);c.position.set(i*1.3,-.5,1);let l=Q_(.28,.28,2.1,15198699);l.position.set(i*4.2,-.65,-.8);let u=Q_(.18,.18,.45,r);u.position.set(i*4.2,-.65,.47),e.add(c,l,u)}for(let t of[-.65,.65]){let r=Q_(.72,.72,.65,n);r.position.set(t,-.25,-6.25);let i=Q_(.36,.36,1.6,7526911,1477887);i.position.set(t,-.25,-7.35),e.add(r,i)}for(let n of[-1,1]){let i=Q_(.3,3.45,3.35,t);i.geometry=vd(.31,3.45,3.52,.107,1.336,-1.604),i.position.set(n*1.141,1.737,-4.182),i.rotation.z=-n*.257;let a=Q_(.151,.245,1.405,r);a.position.set(n*1.579,3.39,-5.77),e.add(i,a)}return xd(e),e.scale.setScalar(.72),e}var ev=class{constructor(){W(this,`group`,new I),W(this,`fighters`,[]),W(this,`tracers`,[]);for(let e=0;e<Y_;e++){let t=$_();t.visible=!1,this.group.add(t),this.fighters.push({group:t,alive:!1,respawnT:2.5+e*2.2,fireT:.7+e*.3,dangerT:1.2,orbit:e*Math.PI*2/Y_,slot:e})}}update(e,t,n,r){let i={hits:[],crashes:[],respawned:0};this.updateTracers(e);for(let a of this.fighters){if(!a.alive){a.respawnT-=e,a.respawnT<=0&&r&&!r.dying&&(this.deploy(a,n),i.respawned++);continue}if(!r||r.dying){a.orbit+=e*.16,this.flyToward(a,n.x+Math.sin(a.orbit)*70,n.y+38,n.z+Math.cos(a.orbit)*70,e);continue}a.orbit+=e*(.42+a.slot*.025);let o=38+a.slot*7,s=r.group.position,c=s.x+Math.sin(a.orbit)*o,l=s.z+Math.cos(a.orbit)*o,u=Math.max(s.y+r.centerY+18+a.slot*5,28);if(this.flyToward(a,c,u,l,e),a.fireT-=e,a.fireT<=0&&a.group.position.distanceTo(s)<105){a.fireT=.85+Math.random()*.55;let e=s.clone();e.y+=r.centerY+(Math.random()-.5)*5,this.fireTracer(a.group.position,e),i.hits.push({at:e,damage:1.5})}a.dangerT-=e;let d=r.hitRadius+32;a.dangerT<=0&&a.group.position.distanceTo(s)<d&&(a.dangerT=1.1+Math.random()*.8,(r.threatening||Math.random()<.48)&&(a.group.rotation.z+=(Math.random()-.5)*.35,this.destroy(a,i))),a.group.position.y+=Math.sin(t*15+a.slot*2.1)*.025}return i}reset(){for(let e of this.fighters)e.alive=!1,e.group.visible=!1,e.respawnT=2.5+e.slot*2.2;for(let e of this.tracers)this.group.remove(e.mesh);this.tracers.length=0}deploy(e,t){e.alive=!0,e.group.visible=!0,e.fireT=.4+Math.random()*.7,e.dangerT=1.2,e.group.position.set(t.x-130-e.slot*15,t.y+45+e.slot*4,t.z-110),e.group.rotation.set(0,0,0)}destroy(e,t){t.crashes.push(e.group.position.clone()),e.alive=!1,e.group.visible=!1,e.respawnT=X_+Math.random()*Z_}flyToward(e,t,n,r,i){let a=t-e.group.position.x,o=n-e.group.position.y,s=r-e.group.position.z,c=Math.max(1,Math.hypot(a,o,s));e.group.position.x+=a/c*38*i,e.group.position.y+=o/c*38*i,e.group.position.z+=s/c*38*i;let l=Math.atan2(a,s)-e.group.rotation.y;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;e.group.rotation.y+=l*Math.min(1,i*3.4),e.group.rotation.z=N.lerp(e.group.rotation.z,-l*.75,Math.min(1,i*3)),e.group.rotation.x=N.lerp(e.group.rotation.x,N.clamp(-o/c,-.22,.22),Math.min(1,i*3))}fireTracer(e,t){let n=new z(new Zi(.24,.24,t.clone().sub(e).length()),new R({color:8382719,transparent:!0,opacity:.9,toneMapped:!1}));n.position.copy(e).lerp(t,.5),n.lookAt(t),this.group.add(n),this.tracers.push({mesh:n,life:.11})}updateTracers(e){for(let t=this.tracers.length-1;t>=0;t--){let n=this.tracers[t];n.life-=e,n.mesh.material.opacity=Math.max(0,n.life/.11),!(n.life>0)&&(this.group.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.tracers.splice(t,1))}}},tv=14,nv=new F,rv=new F;function iv(e,t,n,r,i=0){return new z(vd(e,t,n),new _a({color:r,emissive:i,emissiveIntensity:+!!i}))}var av=class{constructor(){W(this,`group`,new I),W(this,`drones`,[]),W(this,`spawnT`,3),W(this,`target`,3)}get count(){return this.drones.length}build(){let e=new I,t=5923182,n=15690346,r=iv(2.6,1.2,2.6,t);r.geometry=_d([[-.62,1.99,2.26],[-.09,2.94,2.82],[.56,2.271,2.09]],.31);let i=iv(1.1,.45,.3,16731469,16720418);i.position.set(0,.1,1.746);let a=iv(.34,.28,.18,16721703,16711680);a.position.set(-.78,.02,1.733);let o=a.clone();o.position.x=.78;let s=iv(2.2,.5,2.2,n);s.position.y=-.75;let c=iv(2.15,.42,1.85,7634317);c.position.set(0,.78,-.05),c.rotation.x=-.08;let l=iv(1.75,.72,.48,2435379);l.position.set(0,-.12,1.48);let u=iv(.74,.34,.36,8198176,16718125);u.position.set(0,-.48,1.7);let d=iv(1.55,.85,1.85,3422531);d.position.set(0,-.75,-1.35);let f=iv(.72,.3,1.25,15690346,9113624);f.position.set(0,-1.18,-1.3);for(let t of[-1,1]){for(let n=0;n<3;n++){let r=iv(.18,.22,.72+n*.12,13357272);r.position.set(t*(.28+n*.3),-.52,1.82+n*.1),r.rotation.x=-.36,r.rotation.y=t*(.12+n*.08),e.add(r)}let r=iv(.92,.2,.42,n);r.position.set(t*.62,.34,1.52),r.rotation.z=t*-.16,e.add(r)}for(let[n,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let i=iv(.39,.3,2.25,t);i.position.set(n*1.5,.35,r*1.5),i.rotation.y=Math.atan2(n,r),e.add(i);let a=iv(.7,.5,.7,3093308);a.position.set(n*2.1,.35,r*2.1),e.add(a);let o=iv(.22,1.15,.22,2369584);o.position.set(n*2.24,-.42,r*2.24),o.rotation.x=r*.24,o.rotation.z=n*-.24,e.add(o)}for(let t of[-1,1]){let r=iv(.28,.34,1.5,n);r.position.set(t*.75,-.35,1.65),r.rotation.y=t*-.24;let i=iv(.2,1.25,.7,3093308);i.position.set(t*1.1,.75,-.55),i.rotation.z=t*-.45,e.add(r,i)}let p=iv(5.6,.12,.5,12173516);p.position.y=1.405;let m=new z(new $i(.254,.411,.557,16),l.material);m.position.y=1.199,e.add(m);let h=new z(new aa(2.89,.081,6,36),l.material);h.rotation.x=Math.PI/2,h.position.y=1.406,e.add(h);for(let n of[-1,1]){let r=iv(1.96,.125,.155,t);r.position.set(n*2.036,.968,0),r.rotation.z=n*.475,e.add(r)}return e.add(r,i,a,o,s,c,l,u,d,f,p),xd(e,[r,p]),e.scale.setScalar(1.6),{group:e,rotor:p,body:r,hp:tv,vel:new F,orbitA:Math.random()*Math.PI*2,radius:26+Math.random()*24,height:14+Math.random()*16,strikeT:2+Math.random()*4,diving:!1,flashT:0}}spawnAt(e,t,n){let r=this.build();r.group.position.set(e,t,n),this.group.add(r.group),this.drones.push(r)}spawn(e){let t=this.build(),n=Math.random()*Math.PI*2;t.group.position.set(e.playerPos.x+Math.sin(n)*90,e.world.groundHeight(e.playerPos.x,e.playerPos.z,60)+t.height+10,e.playerPos.z+Math.cos(n)*90),this.group.add(t.group),this.drones.push(t)}update(e,t,n){this.spawnT-=e,this.spawnT<=0&&this.drones.length<this.target&&(this.spawnT=1.6,this.spawn(n));for(let r=this.drones.length-1;r>=0;r--){let i=this.drones[r];i.rotor.rotation.y+=e*26,i.flashT>0&&(i.flashT-=e,i.body.material.emissive.setHex(i.flashT>0?16724787:0));let a=n.world.groundHeight(i.group.position.x,i.group.position.z,60);if(i.diving){i.group.position.addScaledVector(i.vel,e),i.group.rotation.x=-.5;let t=i.group.position.distanceTo(n.playerPos)<11;if(t||i.group.position.y<a+3){t&&n.damagePlayer(7);let e=i.group.position.clone();n.destroyAt(e,3,.15),i.diving=!1,i.strikeT=3+Math.random()*3,i.group.rotation.x=0}continue}i.orbitA+=e*.5;let o=n.playerPos.x+Math.sin(i.orbitA)*i.radius,s=n.playerPos.z+Math.cos(i.orbitA)*i.radius,c=a+i.height+Math.sin(t*1.7+i.orbitA)*2;i.group.position.x+=(o-i.group.position.x)*Math.min(1,e*1.1),i.group.position.z+=(s-i.group.position.z)*Math.min(1,e*1.1),i.group.position.y+=(c-i.group.position.y)*Math.min(1,e*1.4),i.group.rotation.y=Math.atan2(n.playerPos.x-i.group.position.x,n.playerPos.z-i.group.position.z),i.strikeT-=e,i.strikeT<=0&&(i.diving=!0,nv.copy(n.playerPos).sub(i.group.position).normalize(),i.vel.copy(nv).multiplyScalar(38))}}damageSphere(e,t,n){let r=[];for(let i=this.drones.length-1;i>=0;i--){let a=this.drones[i];a.group.position.distanceTo(e)>t+3.5||(a.hp-=n,a.flashT=.1,a.hp<=0&&(r.push(a.group.position.clone()),this.remove(i)))}return r}damageRay(e,t,n,r){let i=[];for(let a=this.drones.length-1;a>=0;a--){let o=this.drones[a];nv.copy(o.group.position).sub(e);let s=nv.dot(t);s<0||s>n||(rv.copy(t).multiplyScalar(s),!(nv.sub(rv).length()>5)&&(o.hp-=r,o.flashT=.1,o.hp<=0&&(i.push(o.group.position.clone()),this.remove(a))))}return i}clear(){for(let e=this.drones.length-1;e>=0;e--)this.remove(e)}remove(e){let t=this.drones[e];this.group.remove(t.group),t.group.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),this.drones.splice(e,1)}},ov=150,sv=6,cv=7,lv=18,uv=2830136,dv=16734802,fv=16761935,pv=6088314;function mv(e,t){return(e%t+t)%t}var hv=class{constructor(){W(this,`group`,new I),W(this,`live`,new Map),W(this,`pool`,[]),W(this,`scanT`,0)}build(){let e=new I,t=new z(new Zi(1.1,3.2,.9),new _a({color:3356735}));t.position.y=1.6,e.add(t);let n=[];for(let t=0;t<3;t++){let r=new z(new Zi(.7,.7,.3),new _a({color:uv,emissive:0}));r.position.set(0,2.6-t*1,.55),e.add(r),n.push(r)}let r=new z(new Zi(1.3,.25,1.2),new _a({color:2237996}));return r.position.y=3.3,e.add(r),{group:e,lamps:n,axis:!0,key:``}}acquire(){let e=this.pool.pop()??this.build();return this.group.add(e.group),e}release(e){this.group.remove(e.group),this.pool.push(e)}update(e,t,n,r,i){if(this.scanT-=e,this.scanT<=0){this.scanT=.5;let e=new Set,t=Math.floor((n.x-ov)/26)*26,a=Math.floor((n.z-ov)/26)*26;for(let o=t;o<=n.x+ov;o+=26)for(let t=a;t<=n.z+ov;t+=26){let a=o+mv(5-o,26),s=t+mv(5-t,26);if(Math.hypot(a-n.x,s-n.z)>ov||!qu(a,s)||!i(a,s))continue;let c=a+`,`+s;if(e.add(c),this.live.has(c))continue;let l=this.acquire();l.key=c,l.axis=mv(Math.floor(a/26)+Math.floor(s/26),2)===0,l.group.position.set(a,Math.max(r(a,s),sv),s),l.group.rotation.y=l.axis?0:Math.PI/2,this.live.set(c,l)}for(let[t,n]of this.live)e.has(t)&&i(n.group.position.x,n.group.position.z)||(this.release(n),this.live.delete(t))}for(let e of this.live.values()){let n=mv(t+(e.axis?0:lv/2),lv),r=n<cv?2:+(n<9);for(let t=0;t<3;t++){let n=t===0&&r===0||t===1&&r===1||t===2&&r===2,i=e.lamps[t].material,a=t===0?dv:t===1?fv:pv;i.color.setHex(n?a:uv),i.emissive.setHex(n?a:0),i.emissiveIntensity=+!!n}}}},gv={main:14696508,trim:16183264,metal:9278623,glass:8378600},_v=3093307;function vv(e,t,n,r,i=0){let a=new z(vd(e,t,n),new ga({color:r,emissive:i,emissiveIntensity:i?1.6:0,metalness:r===_v?.7:.2,roughness:.34,envMap:bd(),envMapIntensity:.65}));return a.castShadow=!0,a.receiveShadow=!0,a}var yv=class{constructor(e=gv){W(this,`pal`,void 0),W(this,`group`,new I),W(this,`active`,!1),W(this,`legL`,void 0),W(this,`legR`,void 0),W(this,`torso`,void 0),W(this,`cannon`,void 0),W(this,`yaw`,0),W(this,`fireT`,2),W(this,`bob`,0),this.pal=e;let t=e.main,n=e.trim,r=e.metal,i=e.glass,a=this.group;a.scale.setScalar(2),this.legL=this.makeLeg(-.62),this.legR=this.makeLeg(.62),a.add(this.legL,this.legR);let o=vv(1.5,.5,1,n);o.position.y=1.35;let s=vv(.72,.38,.72,_v);s.position.y=1.25;let c=vv(.34,.24,.12,i,2846586);c.position.set(0,1.36,.58),a.add(o,s,c);for(let e of[-1,1]){let n=vv(.58,.52,.24,t);n.position.set(e*.34,1.03,.52),n.rotation.z=e*-.08;let r=vv(.24,.48,.76,t);r.position.set(e*.86,1.08,0),r.rotation.z=e*-.12,a.add(n,r)}this.torso=new I,this.torso.position.y=1.6,a.add(this.torso);let l=vv(1.9,1,1.25,t);l.position.y=.55;let u=vv(1.5,.4,1.1,n);u.position.y=-.05;let d=vv(.9,.22,.1,_v);d.position.set(0,.75,.65);let f=vv(.34,.34,.14,i,2846586);f.position.set(0,.42,.66);let p=vv(.42,.68,.16,n);p.position.set(0,.5,.67);let m=vv(1,.22,.76,_v);m.position.set(0,1.08,0),this.torso.add(l,u,d,f,p,m);for(let e of[-1,1]){let t=vv(.48,.2,.16,n);t.position.set(e*.55,.88,.68),t.rotation.z=e*-.18;let r=vv(.28,.22,.08,_v);r.position.set(e*.58,.48,.71),this.torso.add(t,r)}for(let e of[-1,1]){let i=vv(.86,.8,.94,t);i.position.set(e*1.28,.72,0);let a=vv(.9,.2,.98,n);a.position.set(e*1.28,1.16,0);let o=vv(.64,.46,.12,n);o.position.set(e*1.28,.75,.53);let s=vv(.38,.13,.05,_v);s.position.set(e*1.28,.75,.61);let c=vv(.14,.5,.6,r);i.position.y=.72,c.position.set(e*1.74,.72,0),this.torso.add(i,a,o,s,c);let l=vv(.42,.42,.46,_v);l.position.set(e*1.28,.31,0);let u=vv(.5,.62,.55,n);u.position.set(e*1.28,.05,0);let d=vv(.48,.34,.5,_v);d.position.set(e*1.28,-.3,0);let f=vv(.6,.44,.62,r);f.position.set(e*1.28,-.42,.05),this.torso.add(l,u,d,f)}let h=vv(.22,1.5,1.25,n);h.position.set(-1.85,.2,.1);let g=vv(.1,1.5,.3,t);g.position.set(-1.97,.2,.1);let _=vv(.05,.82,.62,_v);_.position.set(-1.99,.2,.1);let v=vv(.04,.28,.28,i,2846586);v.position.set(-2.03,.2,.1),this.torso.add(h,g,_,v),this.cannon=Sd(.25,1.91,r),this.cannon.position.set(1.3,1.52,.35);let y=vv(.61,.62,.68,_v);y.position.set(1.3,1.51,-.18);let b=vv(.1,.1,1.35,n);b.position.set(1.03,1.52,.35);let x=b.clone();x.position.x=1.57,this.torso.add(this.cannon,y,b,x);let S=vv(.62,.48,.6,n);S.position.y=1.32;let C=vv(.5,.16,.1,i,2846586);C.position.set(0,1.34,.32);let w=vv(.1,.34,.1,t);w.position.set(0,1.66,.16);let T=vv(.38,.16,.2,_v);T.position.set(0,1.12,.22);let E=vv(.42,.12,.48,t);E.position.set(0,1.61,-.02),this.torso.add(S,C,w,T,E);for(let e of[-1,1]){for(let t=0;t<3;++t){let n=vv(.24,.027,.08,r);n.position.set(e*.58,.423+t*.063,.762),n.rotation.x=-.25,this.torso.add(n)}let n=vv(.113,.28,.262,t);n.position.set(e*1.52,-.23,0),this.torso.add(n)}xd(this.torso,[this.cannon]),xd(a),a.visible=!1}makeLeg(e){let t=this.pal.trim,n=this.pal.main,r=this.pal.metal,i=new I;i.position.set(e,1.3,0);let a=vv(.66,.6,.72,t);a.position.y=-.34;let o=vv(.46,.46,.5,_v);o.position.y=-.05;let s=vv(.78,.6,.84,n);s.position.y=-.92;let c=vv(.5,.3,.18,_v);c.position.set(0,-.65,.42);let l=vv(.5,.38,.12,t);l.position.set(0,-.93,.48);let u=vv(.94,.3,1.15,r);u.position.set(0,-1.32,.16);let d=vv(.68,.18,.36,n);return d.position.set(0,-1.34,.77),i.add(o,a,c,s,l,u,d),xd(i),i}deploy(e){this.active=!0,this.group.visible=!0,this.group.position.copy(e),this.fireT=1.5}retire(){this.active=!1,this.group.visible=!1}update(e,t,n){if(!this.active)return;let r=this.group.position,i=n.playerPos.clone();i.x+=Math.sin(t*.25)*4-13,i.z+=Math.cos(t*.25)*4+9;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o),c=Math.min(26,6+s*.9);s>3&&(r.x+=a/s*c*e,r.z+=o/s*c*e);let l=n.world.groundHeight(r.x,r.z,60);r.y+=((l>40?0:l)-r.y)*Math.min(1,e*4);let u=n.target??i,d=Math.atan2(u.x-r.x,u.z-r.z)-this.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.yaw+=d*Math.min(1,e*4),this.group.rotation.y=this.yaw;let f=s>3;this.bob+=e*(f?9:1.6);let p=f?.5:.06;if(this.legL.rotation.x=Math.sin(this.bob)*p,this.legR.rotation.x=-Math.sin(this.bob)*p,this.group.rotation.z=Math.sin(this.bob)*(f?.06:.015),this.torso.position.y=1.6+Math.abs(Math.sin(this.bob))*(f?.1:.03),this.fireT-=e,n.target&&this.fireT<=0){this.fireT=1.1+Math.random()*.7;let e=r.clone();e.y+=2.6*2,this.cannon.position.z=.05,n.fire(e,n.target)}this.cannon.position.z+=(.35-this.cannon.position.z)*Math.min(1,e*6)}},bv=5071986,xv=14279398,Sv=8357778,Cv=2830648,wv=9367752;function Tv(e,t,n,r,i=0){let a=new z(vd(e,t,n),new ga({color:r,emissive:i,emissiveIntensity:i?1.5:0,metalness:r===Sv||r===Cv?.78:.36,roughness:.42,envMap:bd(),envMapIntensity:.65}));return a.castShadow=!0,a.receiveShadow=!0,a}var Ev=class{constructor(){W(this,`group`,new I),W(this,`active`,!1),W(this,`turret`,void 0),W(this,`barrel`,void 0),W(this,`wheels`,[]),W(this,`yaw`,0),W(this,`turretYaw`,0),W(this,`fireT`,4),W(this,`spread`,.16);let e=this.group;e.scale.setScalar(2);let t=Tv(3.4,1.1,5,bv);t.position.y=1.5;let n=Tv(3.2,.7,1.4,xv);n.position.set(0,1.4,2.5),n.rotation.x=-.4;let r=Tv(3,.2,4.2,xv);r.position.y=2.08;let i=Tv(1.5,.34,.12,Cv);i.position.set(0,1.57,3.13),i.rotation.x=-.4;let a=Tv(.34,.28,.12,wv,2846554);a.position.set(-1.12,1.7,3.12);let o=a.clone();o.position.x=1.12,e.add(t,n,r,i,a,o);for(let t of[-1,1]){let n=Tv(.9,1.5,5.6,Cv);n.position.set(t*2,.9,0);let r=Tv(1.1,.25,5.2,bv);r.position.set(t*2,1.75,0);let i=Tv(.12,1.18,5.25,Cv);i.position.set(t*2.47,.9,0),e.add(n,r,i);for(let n of[.244,1.473])for(let r=0;r<15;r++){let i=Tv(.297,.142,.284,Cv);i.position.set(t*2.465,n,-2.38+r*.34),e.add(i)}for(let n=0;n<4;n++){let r=new z(new $i(.5,.5,.28,16),new _a({color:Sv}));r.rotation.z=Math.PI/2,r.position.set(t*2.48,.82,-1.9+n*1.25),e.add(r),this.wheels.push(r);let i=Tv(.14,.24,.24,xv);i.position.set(t*2.63,.82,-1.9+n*1.25),e.add(i)}}this.turret=new I,this.turret.position.y=2.2,e.add(this.turret);let s=Tv(2.2,.25,2.2,Sv),c=Tv(2.4,1.1,2.8,bv);c.position.y=.65;let l=Tv(2,.24,2.35,xv);l.position.set(0,1.16,.1);let u=Tv(1.2,.9,.7,xv);u.position.set(0,.65,1.5);let d=Tv(.9,.5,.9,xv);d.position.set(-.6,1.35,-.4);let f=Tv(.5,.2,.1,wv,2846554);f.position.set(-.6,1.4,.06);let p=Tv(.9,.4,.7,14197322);p.position.set(.8,1.4,-.9);let m=Tv(.55,.55,.55,13201498);m.position.set(.85,1.45,.2);let h=Tv(.38,.62,1.7,xv);h.position.set(-1.12,.62,.12);let g=h.clone();g.position.x=1.12;let _=Tv(.08,1.25,.08,Sv);_.position.set(-.95,1.8,-.72),this.turret.add(s,c,l,u,d,f,p,m,h,g,_),this.barrel=Sd(.275,5.24,Sv),this.barrel.position.set(0,.65,3.6);let v=Tv(.72,.72,1.35,xv);v.position.set(0,.65,2.15),this.turret.add(this.barrel,v),xd(this.turret,[this.barrel]),xd(e,this.wheels),e.visible=!1}deploy(e){this.active=!0,this.group.visible=!0,this.group.position.copy(e),this.fireT=3}retire(){this.active=!1,this.group.visible=!1}update(e,t,n){if(!this.active)return;let r=this.group.position,i=n.playerPos.clone();i.x+=22,i.z+=18;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o),c=Math.min(5,1.4+s*.1),l=s>5;if(l){let t=n.world.groundHeight(r.x,r.z,6),i=r.x+a/s*c*e,l=r.z+o/s*c*e;n.world.groundHeight(i,l,6)<=t+1.1&&(r.x=i,r.z=l);let u=Math.atan2(a,o)-this.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.yaw+=u*Math.min(1,e*1.4)}this.group.rotation.y=this.yaw;let u=n.world.groundHeight(r.x,r.z,6);if(r.y+=(u-r.y)*Math.min(1,e*4),l)for(let t of this.wheels)t.rotation.x+=e*7;if(n.target){let t=Math.atan2(n.target.x-r.x,n.target.z-r.z)-this.yaw-this.turretYaw;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;this.turretYaw+=t*Math.min(1,e*1.1)}if(this.turret.rotation.y=this.turretYaw,this.fireT-=e,n.target&&this.fireT<=0&&Math.abs(this.turretYaw)<Math.PI){this.fireT=3.4+Math.random()*1.8;let e=r.clone();e.y+=2.85*2,this.barrel.position.z=3,n.fire(e,n.target)}this.barrel.position.z+=(3.6-this.barrel.position.z)*Math.min(1,e*4)}},Dv=14921013,Ov=15131087,kv=5858155,Av=2435888,jv=7396584;function Mv(e,t,n,r,i=0){let a=new z(vd(e,t,n),new ga({color:r,emissive:i,emissiveIntensity:i?1.5:0,metalness:r===kv||r===Av?.72:.22,roughness:.4,envMap:bd(),envMapIntensity:.65}));return a.castShadow=!0,a.receiveShadow=!0,a}var Nv=class{constructor(){W(this,`group`,new I),W(this,`active`,!1),W(this,`yaw`,0),W(this,`armL`,new I),W(this,`armR`,new I),W(this,`beacon`,void 0);let e=this.group;e.scale.setScalar(1.75);for(let t of[-1,1]){let n=Mv(.62,.55,2.25,Av);n.position.set(t*.58,.36,0);for(let n=0;n<3;n++){let r=new z(new $i(.21,.21,.15,12),new ga({color:kv,metalness:.63,envMap:bd()}));r.rotation.z=Math.PI/2,r.position.set(t*.9,.36,-.68+n*.68),e.add(r)}let r=Mv(.42,1.45,.55,Ov);r.position.set(t*.58,1.25,0);let i=Mv(.18,.9,.18,Dv);i.position.set(t*.58,1.3,.34),e.add(n,r,i)}let t=Mv(1.3,.42,.9,kv);t.position.y=2;let n=Mv(.72,.7,.65,Av);n.position.y=2.5;let r=Mv(1.15,1.55,.9,Dv);r.position.y=3.55;let i=Mv(.7,.75,.16,Ov);i.position.set(0,3.65,.52);let a=Mv(.36,.24,.08,jv,2586501);a.position.set(0,3.82,.63);let o=Mv(.46,.12,.08,Av);o.position.set(0,3.45,.63);let s=Mv(1.42,.16,1,kv);s.position.set(0,4.22,0),e.add(t,n,r,i,a,o,s);let c=Mv(.58,.52,.58,Ov);c.position.y=4.7;let l=Mv(.48,.16,.08,jv,2586501);l.position.set(0,4.72,.33);let u=Mv(.36,.18,.18,Av);u.position.set(0,4.48,.24);let d=Mv(.12,.46,.66,Dv);d.position.set(-.4,4.7,0);let f=d.clone();f.position.x=.4,this.beacon=Mv(.16,.18,.16,16738866,16724504),this.beacon.position.set(0,5.08,0),e.add(c,l,u,d,f,this.beacon);for(let t of[-1,1]){let n=t<0?this.armL:this.armR;n.position.set(t*.78,4,0);let r=Mv(.34,1.35,.38,Dv);r.position.y=-.58;let i=Mv(.14,1.05,.46,Ov);i.position.set(t*.16,-.58,0);let a=Mv(.42,.38,.42,kv);a.position.y=-1.28;let o=Mv(.3,1.15,.34,Ov);o.position.set(0,-1.88,.18);let s=Mv(.1,1.1,.1,Av);if(s.position.set(-t*.21,-1.85,.08),n.add(r,i,a,o,s),t<0){let e=Mv(.72,.5,.7,Av);e.position.set(0,-2.55,.35),e.rotation.x=.35,n.add(e);for(let e=-2;e<=2;e++){let t=Mv(.087,.165,.235,kv);t.position.set(e*.135,-2.83,.608),t.rotation.x=.35,n.add(t)}}else{let e=Mv(.28,.62,.3,jv,2586501);e.position.set(0,-2.55,.32),n.add(e)}xd(n),e.add(n)}let p=Mv(1,1.35,.7,kv);p.position.set(0,3.45,-.82);let m=Mv(1.18,.18,.86,Dv);m.position.set(0,4.1,-.82);let h=Mv(.18,.8,.18,Av);h.position.set(-.62,3.8,-.82);let g=h.clone();g.position.x=.62,e.add(p,m,h,g),xd(e,[this.beacon]),e.visible=!1}deploy(e){this.active=!0,this.group.visible=!0,this.group.position.copy(e)}retire(){this.active=!1,this.group.visible=!1}update(e,t,n){if(!this.active)return;let r=this.group.position,i=n.workTarget??n.playerPos,a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o);if(s>10){let t=Math.min(7,2.5+s*.025),i=r.x+a/s*t*e,c=r.z+o/s*t*e,l=n.world.groundHeight(r.x,r.z,6);n.world.groundHeight(i,c,6)<=l+1.2&&(r.x=i,r.z=c);let u=Math.atan2(a,o)-this.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.yaw+=u*Math.min(1,e*1.8)}this.group.rotation.y=this.yaw;let c=n.world.groundHeight(r.x,r.z,6);r.y+=(c-r.y)*Math.min(1,e*5);let l=s<28,u=l?Math.sin(t*4.2)*.3:Math.sin(t*1.8)*.06;this.armL.rotation.x=-.18+u,this.armR.rotation.x=-.18-u,this.beacon.material.emissiveIntensity=l?1.5+Math.sin(t*8)*.5:.35}},Pv=100,Fv=5.2,Iv=26,Lv=1.6,Rv=300,zv=2.5,Bv=560,Vv=900,Hv=1400,Uv=class{constructor(e){W(this,`groundAt`,void 0),W(this,`group`,new I),W(this,`shelters`,[]),W(this,`lost`,null),this.groundAt=e;for(let t of su){let n=e(t.x,t.z),r=new z(new ra(15,17.5,40),new R({color:6091424,transparent:!0,opacity:.42,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(t.x,n+.4,t.z),this.group.add(r),this.shelters.push({name:t.name,pos:new F(t.x,n,t.z),hp:Pv,underAttack:!1,ring:r,people:0,capacity:Rv,maxCapacity:Bv,retired:!1})}}get active(){return this.shelters.filter(e=>!e.retired)}get targets(){return this.shelters.map(e=>e.retired?null:e.pos)}get weakest(){return this.active.reduce((e,t)=>e.hp<=t.hp?e:t)}get anyUnderAttack(){return this.shelters.find(e=>e.underAttack&&!e.retired)??null}get fullest(){return this.active.reduce((e,t)=>e.people/e.capacity>=t.people/t.capacity?e:t)}admit(e){let t=null;for(let n=0;n<e.length&&n<this.shelters.length;n++){if(e[n]<=0)continue;let r=this.shelters[n];r.retired||(r.people+=e[n],r.people>r.capacity&&!t&&(t=r))}return t}consolidate(e,t){let n=this.shelters[0];if(this.active.length===1)return this.relocate(e,t),n;let r=0;for(let e of this.shelters)r+=e.people,e!==n&&(e.retired=!0,e.underAttack=!1,e.people=0,e.ring.visible=!1);return n.retired=!1,n.hp=Pv,n.capacity=Vv,n.maxCapacity=Hv,n.people=Math.min(r*.45,Vv*.5),this.relocate(e,t),n}relocate(e,t){let n=this.shelters[0];n.name=t,n.pos.copy(e),n.ring.visible=!0,n.ring.position.set(e.x,e.y+.4,e.z)}release(e){for(let t of this.active)t.hp>0&&!t.underAttack&&t.people>0&&(t.people=Math.max(0,t.people-e*zv))}expand(e){for(let t of this.active)t.hp>0&&(t.capacity=Math.min(t.maxCapacity,t.capacity+e*3.2))}update(e,t,n,r){let i=null;for(let a of this.active){if(a.hp<=0)continue;let o=0;n&&n.distanceTo(a.pos)<46&&(o+=Fv);for(let e of r)e.distanceTo(a.pos)<Iv&&(o+=Lv);a.underAttack=o>0,o>0&&(a.hp=Math.max(0,a.hp-o*e),a.hp===0&&(i=a));let s=a.ring.material;if(a.underAttack)s.color.setHex(16731469),s.opacity=.4+Math.sin(t*9)*.28;else{let e=a.hp/Pv;s.color.setHex(e>.5?6091424:16761935),s.opacity=.42}}return i&&!this.lost&&(this.lost=i),i}mend(e){for(let t of this.active)t.hp>0&&!t.underAttack&&(t.hp=Math.min(Pv,t.hp+e*.9))}reconstruct(e){let t=this.active.reduce((e,t)=>Pv-e.hp+e.people/e.capacity*70>=Pv-t.hp+t.people/t.capacity*70?e:t);return!t.underAttack&&t.hp>0&&(t.hp=Math.min(Pv,t.hp+e*2.4)),t.people=Math.max(0,t.people-e*.22),t}reset(){this.lost=null;for(let e=0;e<this.shelters.length;e++){let t=this.shelters[e],n=su[e];t.hp=Pv,t.underAttack=!1,t.people=0,t.capacity=Rv,t.maxCapacity=Bv,t.retired=!1,t.name=n.name,t.pos.set(n.x,this.groundAt(n.x,n.z),n.z),t.ring.visible=!0,t.ring.position.set(t.pos.x,t.pos.y+.4,t.pos.z)}}},Wv=46,Gv=7.5,Kv=17,qv=.72,Jv=class{constructor(e){W(this,`group`,new I),W(this,`walkers`,[]),W(this,`pool`,[]),W(this,`seed`,1),W(this,`arrived`,[]),this.arrived=Array(e).fill(0)}get walking(){return this.walkers.length}take(){let e=this.pool.pop();if(e)return e.group.visible=!0,this.group.add(e.group),e;let{group:t,armL:n,armR:r}=v_(this.seed++);return t.scale.setScalar(3.2),this.group.add(t),{group:t,armL:n,armR:r,pos:new F,target:new F,shelter:0,phase:Math.random()*10}}release(e){this.group.remove(e.group),e.group.visible=!1,this.pool.push(e)}displace(e,t,n,r){if(n.length===0)return;let i=Math.min(6,1+Math.floor(t));for(let t=0;t<i&&!(this.walkers.length>=Wv);t++){let t=-1,i=1/0;for(let r=0;r<n.length;r++){let a=n[r];if(!a)continue;let o=a.distanceToSquared(e);o<i&&(i=o,t=r)}if(t<0)return;let a=n[t],o=e.x,s=e.z;for(let t=0;t<16;t++){let t=Math.random()*Math.PI*2,n=7+Math.random()*18,r=e.x+Math.sin(t)*n,i=e.z+Math.cos(t)*n;if(Ju(Math.floor(r),Math.floor(i))){o=r,s=i;break}}let c=this.take();c.pos.set(o,r.groundHeight(o,s,6),s),c.target=a,c.shelter=t,c.phase=Math.random()*10,this.walkers.push(c)}}update(e,t,n){let r=Array(this.arrived.length).fill(0);for(let i=this.walkers.length-1;i>=0;i--){let a=this.walkers[i],o=a.target.x-a.pos.x,s=a.target.z-a.pos.z;if(Math.hypot(o,s)<Kv){this.arrived[a.shelter]++,r[a.shelter]++,this.release(a),this.walkers.splice(i,1);continue}let c=Math.atan2(o,s),l=Gv*e,u=[0,.42,-.42,.82,-.82,1.25,-1.25,Math.PI],d=!1;for(let e of u){let t=c+e+Math.sin(a.phase)*.035,r=a.pos.x+Math.sin(t)*l,i=a.pos.z+Math.cos(t)*l;if(!Ju(Math.floor(r),Math.floor(i)))continue;let o=Math.max(3,Math.ceil(a.pos.y+qv+.2)),s=n.groundHeight(r,i,o);if(!(Math.abs(s-a.pos.y)>qv)&&n.getBlock(Math.floor(r),Math.max(0,s-1),Math.floor(i))!==4){a.pos.set(r,s,i),d=!0;break}}d||(a.phase+=.6),a.group.position.copy(a.pos),a.group.position.y+=Math.abs(Math.sin(t*16+a.phase))*.2,a.group.rotation.y=c,a.armL.rotation.x=Math.PI-.3+Math.sin(t*14+a.phase)*.2,a.armR.rotation.x=Math.PI-.3-Math.sin(t*14+a.phase)*.2}return r}reset(){for(let e of this.walkers)this.release(e);this.walkers.length=0,this.arrived.fill(0)}},Yv=22,Xv=26,Zv=.45,Qv=class{constructor(e){W(this,`world`,void 0),W(this,`damaged`,new Map),W(this,`sites`,new Map),W(this,`tickT`,0),this.world=e}noteDamage(e,t){for(let n of e)this.damaged.set(n,t),this.sites.delete(n)}update(e,t,n,r,i=1){if(this.tickT-=e*i,this.tickT>0)return null;this.tickT=Zv;let a={dirty:new Set,restored:[],startedSites:[]};for(let[e,n]of this.damaged){if(this.sites.size>=3)break;if(t-n<Yv||this.sites.has(e))continue;let[r,i]=e.split(`,`).map(Number);this.sites.set(e,{cx:r,cz:i,pristine:Ku(r,i),cursor:0,skipped:!1}),a.startedSites.push({x:r*32+32/2,z:i*32+32/2})}let o=Math.round(Xv*i);for(let[e,i]of this.sites){if(o<=0)break;let s=this.world.getChunk(i.cx,i.cz),c=1024*96;for(;i.cursor<c&&o>0;){let e=i.cursor++,t=s[e],c=i.pristine[e];if(t===c||c===V.Air||t!==V.Air)continue;let l=Math.floor(e/1024),u=e-l*32*32,d=Math.floor(u/32),f=u-d*32,p=i.cx*32+f,m=i.cz*32+d,h=p-n,g=m-r;if(h*h+g*g<144){i.skipped=!0;continue}if(!(!Jl(c)&&c!==V.Water)){this.world.setBlock(p,l,m,c);for(let e of this.world.dirtyKeysFor(p,m))a.dirty.add(e);a.restored.push({x:p,y:l,z:m,id:c}),o--}}i.cursor>=c&&(this.sites.delete(e),i.skipped?this.damaged.set(e,t):this.damaged.delete(e))}return a.dirty.size>0||a.startedSites.length>0?a:null}activeSiteCount(){return this.sites.size}},$v=500,ey=new Un,ty=class{constructor(){W(this,`mesh`,void 0),W(this,`particles`,[]);let e=new Zi(1,1,1),t=new _a;this.mesh=new Ai(e,t,$v),this.mesh.instanceMatrix.setUsage(at),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,new L(1,1,1))}burst(e,t,n){for(let r=0;r<n;r++){this.particles.length>=$v&&this.particles.shift();let n=t[r%Math.max(1,t.length)]??6;this.particles.push({pos:e.clone().add(new F((Math.random()-.5)*3,(Math.random()-.5)*3,(Math.random()-.5)*3)),vel:new F((Math.random()-.5)*12,Math.random()*12+3,(Math.random()-.5)*12),life:1+Math.random()*.8,size:.25+Math.random()*.45,color:new L(H[n]??10066329)})}}sparks(e,t,n=10,r=!1){let i=t.lengthSq()>.001?t.clone().normalize():new F(0,1,0);for(let t=0;t<n;t++){this.particles.length>=$v&&this.particles.shift();let t=9+Math.random()*(r?20:13),n=new F((Math.random()-.5)*1.1,Math.random()*.75,(Math.random()-.5)*1.1),a=i.clone().multiplyScalar(t).addScaledVector(n,t*.72);a.y+=3+Math.random()*8,this.particles.push({pos:e.clone().add(new F((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2)),vel:a,life:.28+Math.random()*(r?.5:.3),size:.1+Math.random()*(r?.22:.14),color:new L(Math.random()<.28?16777215:r?16742944:16764757)})}}update(e){for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];if(n.life-=e,n.life<=0||n.pos.y<-2){this.particles.splice(t,1);continue}n.vel.y-=28*e,n.pos.addScaledVector(n.vel,e)}this.mesh.count=this.particles.length;for(let e=0;e<this.particles.length;e++){let t=this.particles[e],n=t.size*Math.min(1,t.life);ey.position.copy(t.pos),ey.scale.setScalar(n),ey.rotation.set(t.life*3,t.life*5,0),ey.updateMatrix(),this.mesh.setMatrixAt(e,ey.matrix),this.mesh.setColorAt(e,t.color)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},ny=new L,ry=new _a({vertexColors:!0});function iy(e,t){let n=1/0,r=1/0,i=1/0,a=-1/0,o=-1/0,s=new Set;for(let[t,c,l]of e)s.add(t+`,`+c+`,`+l),t<n&&(n=t),c<r&&(r=c),l<i&&(i=l),t>a&&(a=t),l>o&&(o=l);let c=(n+a+1)/2,l=(i+o+1)/2,u=[],d=[],f=[],p=[],m=[],h=new Uint16Array(8),g=[];for(let[t,n,i,a]of e){g.length<6&&g.push(a);for(let e=0;e<Wh.length;e++){let o=Wh[e];if(s.has(t+o.d[0]+`,`+(n+o.d[1])+`,`+(i+o.d[2])))continue;let g=u.length/3;Vh(h,0,a,e,t,n,i),m.push(...h),ny.setHex(Lh(a)?16777215:H[a]??10066329);let _=o.s*(.978+.022*Ql(t,n,i));for(let e of o.v)u.push(t-c+e[0],n-r+e[1],i-l+e[2]),d.push(o.d[0],o.d[1],o.d[2]),f.push(Math.min(1,ny.r*_),Math.min(1,ny.g*_),Math.min(1,ny.b*_));p.push(g,g+1,g+2,g,g+2,g+3)}}let _=new Zr;_.setAttribute(`position`,new zr(u,3)),_.setAttribute(`normal`,new zr(d,3)),_.setAttribute(`color`,new zr(f,3)),_.setAttribute(`uv`,new Lr(m,2,!0)),_.setIndex(p),!ry.map&&typeof document<`u`&&(ry.map=Uh());let v=new z(_,ry);v.position.set(c,r,l);let y=a-n+1,b=o-i+1,x=e.length/Math.max(1,y*b),S=Math.random()*Math.PI*2,C=new F(Math.cos(S),0,Math.sin(S)),w=Math.min(2.2,.3+x*.06)*(Math.random()<.5?1:-1);return{mesh:v,vel:0,spin:(Math.random()-.5)*.25,tipAxis:C,tipRate:w,tip:0,yaw:0,bottomY:r,groundY:t,blockCount:e.length,sampleIds:g}}var ay=new Gt,oy=new Gt,sy=new F(0,1,0);function cy(e,t){return e.vel+=24*t,e.mesh.position.y-=e.vel*t,e.tip=Math.sign(e.tipRate)*Math.min(Math.PI/2,Math.abs(e.tip)+Math.abs(e.tipRate)*t),e.yaw+=e.spin*t,oy.setFromAxisAngle(sy,e.yaw),ay.setFromAxisAngle(e.tipAxis,e.tip),e.mesh.quaternion.copy(oy).multiply(ay),e.mesh.position.y<=e.groundY}var ly=1400,uy=900,dy=new Un,fy=new L,py=new ia(1,12,10),my=new ra(.82,1,32),hy=[16774084,16765018,16747050,14172956].map(e=>new L(e)),gy=class{constructor(){W(this,`group`,new I),W(this,`flashes`,[]),W(this,`smoke`,void 0),W(this,`fire`,void 0),W(this,`puffs`,[]),W(this,`flames`,[]),W(this,`rings`,[]);let e=(e,t)=>{let n=new Ai(new Zi(1,1,1),e,t);return n.instanceMatrix.setUsage(at),n.count=0,n.frustumCulled=!1,n.setColorAt(0,new L(1,1,1)),this.group.add(n),n};this.smoke=e(new _a({color:16777215}),ly),this.fire=e(new R({color:new L().setScalar(.42)}),uy)}add(e,t,n){e.length>=t&&e.shift(),e.push(n)}boom(e,t){let n=new z(py,new R({color:16767392,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));if(n.position.copy(e),n.scale.setScalar(t*.3),this.group.add(n),this.flashes.push({mesh:n,life:.12,maxLife:.12,size:t*.62}),t>=5){let n=new z(my,new R({color:16769192,transparent:!0,opacity:.8,blending:2,depthWrite:!1,side:2}));n.position.set(e.x,e.y-t*.4,e.z),n.rotation.x=-Math.PI/2,n.scale.setScalar(t*.5),this.group.add(n),this.rings.push({mesh:n,life:.5,maxLife:.5,size:t})}let r=Math.min(3.4,.7+t*.26),i=(n,r,i,a,o,s,c,l)=>{for(let u=0;u<i;u++){let i=Math.random()*Math.PI*2,u=Math.random()*1.7-.7,d=Math.sqrt(Math.max(0,1-u*u)),f=new F(Math.sin(i)*d,u,Math.cos(i)*d),p=Math.random()**.8,m=a*(.12+p);this.add(n,r,{pos:e.clone().addScaledVector(f,t*.3*p),vel:new F(f.x*m,f.y*m*.8+l*(.4+Math.random()*.8),f.z*m),life:-s*Math.random(),maxLife:o*(1.25-p*.6+Math.random()*.3),size:c*(1.15-p*.85)*(.8+Math.random()*.4),gray:.68+p*.2+Math.random()*.1,drag:4.2,spin:Math.random()*1.6-.8})}};i(this.flames,uy,Math.min(46,9+Math.round(t*3)),t*2.7,.34,.04,r,1.5),i(this.puffs,ly,Math.min(50,9+Math.round(t*3.2)),t*2.3,1.05,.12,r*1.1,5)}smokePuff(e,t,n=4,r=!1){let i=Math.min(2.6,.7+t*.3);for(let a=0,o=Math.ceil(n*1.6);a<o;a++){let n=Math.random()*Math.PI*2,a=Math.random()*t*.6;this.add(this.puffs,ly,{pos:new F(e.x+Math.sin(n)*a,e.y+(Math.random()-.5)*t*.4,e.z+Math.cos(n)*a),vel:new F((Math.random()-.5)*2.4,1.2+Math.random()*2.8,(Math.random()-.5)*2.4),life:0,maxLife:1.7+Math.random()*1.7,size:i*(.6+Math.random()*.7),gray:r?.1+Math.random()*.12:.5+Math.random()*.32,drag:.6,spin:Math.random()*2-1})}}dust(e,t,n){for(let r=0;r<n;r++){let n=Math.random()*Math.PI*2,r=t*(.4+Math.random()*.6);this.add(this.puffs,ly,{pos:new F(e.x+Math.sin(n)*r,e.y+.3,e.z+Math.cos(n)*r),vel:new F(Math.sin(n)*5,1+Math.random()*1.4,Math.cos(n)*5),life:0,maxLife:.4+Math.random()*.35,size:.35+Math.random()*.55,gray:.78+Math.random()*.12,drag:3,spin:Math.random()*4-2})}}run(e,t,n,r){for(let t=e.length-1;t>=0;t--)(e[t].life+=n)>=e[t].maxLife&&e.splice(t,1);if(t.count=e.length,e.length){for(let i=0;i<e.length;i++){let a=e[i],o=Math.max(0,a.life/a.maxLife);a.pos.addScaledVector(a.vel,n);let s=Math.exp(-n*a.drag);a.vel.x*=s,a.vel.z*=s,a.vel.y*=Math.exp(-n*a.drag*.55);let c=Math.min(1,o/.16),l=1-Math.max(0,(o-.35)/.65)**1.6;dy.position.copy(a.pos),dy.scale.setScalar(Math.max(.001,a.life<0?0:a.size*c*l)),dy.rotation.set(a.spin*o,a.spin*o*1.4+i,0),dy.updateMatrix(),t.setMatrixAt(i,dy.matrix),r(a,o),t.setColorAt(i,fy)}t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}update(e){for(let t=this.flashes.length-1;t>=0;t--){let n=this.flashes[t];if(n.life-=e,n.life<=0){this.group.remove(n.mesh),n.mesh.material.dispose(),this.flashes.splice(t,1);continue}let r=1-n.life/n.maxLife;n.mesh.scale.setScalar(n.size*(.45+r*.9)),n.mesh.material.opacity=.9*(1-r)}for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.life-=e,n.life<=0){this.group.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(t,1);continue}let r=1-n.life/n.maxLife;n.mesh.scale.setScalar(n.size*(.5+r*2.6)),n.mesh.material.opacity=.8*(1-r)}this.run(this.flames,this.fire,e,(e,t)=>{let n=Math.min(hy.length-1.001,Math.max(0,t*2.6+(e.gray-.76)*5));fy.lerpColors(hy[Math.floor(n)],hy[Math.floor(n)+1],n%1)}),this.run(this.puffs,this.smoke,e,(e,t)=>{let n=e.gray*(.82+t*.3);fy.setRGB(n*1.03,n,n*.99)})}},_y=300,vy=new L(1707819),yy=new L(3809106),by=new L(16777215),xy=new L(3316958),Sy=new L(12184315),Cy=new L(15905932),wy=new L(16173988),Ty=new L(1054770),Ey=new L(1779012);function Dy(e,t,n,r=1,i){let a=1/0,o=-1/0,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let e of t)a=Math.min(a,e.x-e.rx),o=Math.max(o,e.x+e.rx),s=Math.min(s,e.y-e.ry),c=Math.max(c,e.y+e.ry),l=Math.min(l,e.z-e.rz),u=Math.max(u,e.z+e.rz);let d=[],f=new Zi(e*1.02,e*1.02,e*1.02),p=(e,t,n)=>{let i=Math.sin(e*12.9898+t*78.233+n*37.719+r*4.1)*43758.5453;return i-Math.floor(i)},m=(e,n,r)=>{let i=0;for(let a of t){let t=(e-a.x)/a.rx,o=(n-a.y)/a.ry,s=(r-a.z)/a.rz;i=Math.max(i,1-(t*t+o*o+s*s))}return i>=.06+p(e,n,r)*.22};for(let t=a;t<=o;t+=e)for(let n=s;n<=c;n+=e)for(let r=l;r<=u;r+=e){if(!m(t,n,r)||m(t+e,n,r)&&m(t-e,n,r)&&m(t,n+e,r)&&m(t,n-e,r)&&m(t,n,r+e)&&m(t,n,r-e))continue;let a=f.clone();if(a.translate(t,n,r),i){let e=i((n-s)/Math.max(.001,c-s));if(e<=.02){a.dispose();continue}let t=a.getAttribute(`position`).count,r=new Float32Array(t*4);for(let n=0;n<t;n++)r[n*4]=1,r[n*4+1]=1,r[n*4+2]=1,r[n*4+3]=e;a.setAttribute(`color`,new Ir(r,4))}d.push(a)}f.dispose();let h=Oy(d);for(let e of d)e.dispose();return new z(h,n)}function Oy(e){let t=new Zr;if(!e.length)return t;let n=0,r=0;for(let t of e)n+=t.getAttribute(`position`).count,r+=t.getIndex().count;let i=!!e[0].getAttribute(`color`),a=new Float32Array(n*3),o=new Float32Array(n*3),s=i?new Float32Array(n*4):null,c=new Uint32Array(r),l=0,u=0;for(let t of e){let e=t.getAttribute(`position`),n=t.getAttribute(`normal`),r=t.getIndex();a.set(e.array,l*3),o.set(n.array,l*3),s&&s.set(t.getAttribute(`color`).array,l*4);for(let e=0;e<r.count;e++)c[u+e]=r.getX(e)+l;l+=e.count,u+=r.count}return t.setAttribute(`position`,new Ir(a,3)),t.setAttribute(`normal`,new Ir(o,3)),s&&t.setAttribute(`color`,new Ir(s,4)),t.setIndex(new Ir(c,1)),t.computeBoundingSphere(),t}var ky=new L,Ay=new L;function jy(){let e=new ma({side:1,depthWrite:!1,fog:!1,uniforms:{sky:{value:ky},haze:{value:Ay}},vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform vec3 sky, haze;
      varying vec3 ray;
      void main() {
        vec3 d = normalize(ray);
        vec3 color = mix(haze, sky, smoothstep(-0.06, 0.64, d.y));
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new z(new ia(1200,32,18),e);return t.renderOrder=-10,t}var My=class{get tearOpen(){if(this.tearLife<=0)return 0;let e=1-this.tearT/this.tearLife;return Math.min(1,Math.sin(Math.min(1,e)*Math.PI)*1.6)}buildFuji(){let e=new I;for(let t=0;t<15;t++){let n=t/15,r=n*250,i=400*(1-n)*(1-n*.15),a=17.666666666666668,o=new R({color:n>.68?15923199:7176096,fog:!1,transparent:!0,opacity:.92}),s=new z(new $i(i*.86,i,a,7,1),o);s.position.y=r+a/2,e.add(s)}let t=new z(new $i(400*.12,400*.16,10,7),new R({color:14213872,fog:!1}));t.position.y=252,e.add(t);let n=()=>new R({color:15922939,fog:!1,transparent:!0,opacity:.85,depthWrite:!1,vertexColors:!0}),r=e=>Math.min(1,Math.max(0,e)**1.35*1.25+.04),i=(t,i,a,o,s,c,l)=>{let u=t/i*Math.PI*2+a,d=400*s,f=[];for(let e=0;e<3;e++){let n=1-Math.abs(e-2/2)/3;f.push({x:(e-2/2)*c*.8,y:n*c*.16,z:Math.sin(t+e)*c*.12,rx:c*.55,ry:c*(.16+n*.12),rz:c*.3})}let p=Dy(18,f,n(),l+t,r);p.position.set(Math.sin(u)*d,o,Math.cos(u)*d),p.rotation.y=-u,e.add(p)};for(let e=0;e<22;e++)i(e,22,Math.sin(e*3.1)*.18,34+Math.sin(e*1.3)*9,.93+Math.sin(e*2.3)*.07,400*.3,11);for(let e=0;e<16;e++)i(e,16,.4,12+Math.sin(e*2.1)*6,1.07+Math.sin(e*1.9)*.08,400*.38,57);return e.renderOrder=-1,e}buildRift(e=430){let t=new I;for(let n=0;n<26;n++){let r=n/25,i=Math.sin(r**.8*Math.PI),a=4+i*30,o=e/26+2,s=new z(new Zi(a+22+i*34,o,1),new R({color:1378080,fog:!1,transparent:!0,opacity:.55+i*.4,depthWrite:!1})),c=Math.sin(n*2.3)*9;s.position.set(c,r*e,-3);let l=new z(new Zi(a,o,1),pd(new R({color:13081599,fog:!1,transparent:!0,opacity:.5+i*.45,depthWrite:!1})));l.position.set(c,r*e,0);let u=new z(new Zi(Math.max(1.6,a*.22),o,1),pd(new R({color:16643327,fog:!1,transparent:!0,opacity:.5+i*.45,depthWrite:!1})));u.position.set(c,r*e,1.5),t.add(s,l,u)}return t.renderOrder=-1,t}constructor(){W(this,`dome`,jy()),W(this,`group`,new I),W(this,`sun`,void 0),W(this,`fuji`,void 0),W(this,`rift`,void 0),W(this,`tear`,void 0),W(this,`tearT`,0),W(this,`tearLife`,0),W(this,`riftFlare`,0),W(this,`moon`,void 0),W(this,`clouds`,[]),W(this,`birds`,[]),W(this,`birdMat`,new _a({color:16775389})),W(this,`stars`,void 0),W(this,`starMat`,void 0),W(this,`cloudMat`,void 0),W(this,`cirrusMat`,void 0),W(this,`footCloud`,null),W(this,`footMat`,new R({color:15660284,fog:!1,transparent:!0,opacity:.8,depthWrite:!1})),W(this,`ash`,void 0),W(this,`haze`,void 0),W(this,`ashPos`,void 0),W(this,`state`,{sunDir:new F(.6,1,.35).normalize(),sunIntensity:1.3,hemiIntensity:1.2,skyColor:ky,fogColor:Ay}),this.group.add(this.dome),this.fuji=this.buildFuji(),this.group.add(this.fuji),this.rift=this.buildRift(),this.rift.position.set(lu.x,0,lu.z),this.group.add(this.rift),this.tear=this.buildRift(120),this.tear.visible=!1,this.group.add(this.tear),this.sun=new I;let e=new z(new Qi(30,48),pd(new R({color:16764209,fog:!1}))),t=new z(new Qi(45,48),new R({color:16773296,fog:!1,transparent:!0,opacity:.28,depthWrite:!1}));t.position.z=-.5,this.sun.add(e,t),this.group.add(this.sun);let n=new Float32Array(520*3),r=new Float32Array(520);for(let e=0;e<520;e++){let t=Math.random(),i=Math.random()*.92+.06,a=t*Math.PI*2,o=Math.acos(1-i);n[e*3]=Math.sin(o)*Math.cos(a)*900,n[e*3+1]=Math.cos(o)*900,n[e*3+2]=Math.sin(o)*Math.sin(a)*900,r[e]=Math.random()<.08?3.4:1.1+Math.random()*1.1}let i=new Zr;i.setAttribute(`position`,new Ir(n,3)),i.setAttribute(`aSize`,new Ir(r,1)),this.starMat=new zi({color:16777215,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1}),this.starMat.onBeforeCompile=e=>{e.vertexShader=`attribute float aSize;
`+e.vertexShader.replace(`gl_PointSize = size;`,`gl_PointSize = size * aSize;`)},this.stars=new Wi(i,this.starMat),this.stars.renderOrder=-2,this.group.add(this.stars),this.moon=new I;let a=new z(new Qi(27,26),new R({color:15922431,fog:!1,transparent:!0,opacity:.96}));this.moon.add(a);for(let[e,t,n]of[[-8,6,9],[5,10,6],[10,-4,7],[-4,-9,5],[-12,-3,4],[2,-2,4]]){let r=new z(new na(n*1.6,n*1.5),new R({color:13817838,fog:!1,transparent:!0,opacity:.75,depthWrite:!1}));r.position.set(e,t,.4),r.rotation.z=(e+t)*.11,this.moon.add(r)}let o=new z(new Qi(27*.55,18),new R({color:13817838,fog:!1,transparent:!0,opacity:.35,depthWrite:!1}));o.position.set(27*.72,27*.38,.3),this.moon.add(o);let s=new z(new Qi(27*2.2,26),new R({color:13490431,fog:!1,transparent:!0,opacity:.16,depthWrite:!1}));s.position.z=-.6,this.moon.add(s),this.group.add(this.moon),this.cloudMat=new R({color:15922939,fog:!1,transparent:!0,opacity:.85,depthWrite:!1}),this.cirrusMat=new R({color:16185855,fog:!1,transparent:!0,opacity:.4,depthWrite:!1}),this.ashPos=new Float32Array(720);for(let e=0;e<240;e++)this.ashPos[e*3]=(Math.random()-.5)*180,this.ashPos[e*3+1]=Math.random()*90,this.ashPos[e*3+2]=(Math.random()-.5)*180;let c=new Zr;c.setAttribute(`position`,new Ir(this.ashPos,3)),this.ash=new Wi(c,new zi({color:14141920,size:.65,transparent:!0,opacity:0,depthWrite:!1,blending:1})),this.group.add(this.ash);let l=Array.from({length:4},()=>({x:(Math.random()-.5)*620,z:(Math.random()-.5)*620})),u=[`stratus`,`stratus`,`stratus`,`stratus`,`stratus`,`cumulus`,`cumulus`,`cumulus`,`cumulus`,`cumulus`,`cumulus`,`cumulus`,`cirrus`,`cirrus`,`cirrus`,`cirrus`,`cirrus`,`cirrus`],d=(e,t,n,r,i)=>{let a=[{x:0,y:0,z:0,...e}];for(let o=0;o<t;o++){let t=Math.random()*Math.PI*2,o=(.35+Math.random()*.75)*n,s=(1-Math.min(.72,o/n*.72))*(.45+Math.random()*.45),c=e.ry*s;a.push({x:Math.sin(t)*o*e.rx,y:i?(e.ry-c)*r*Math.random():(Math.random()-.5)*e.ry*r,z:Math.cos(t)*o*e.rz*.75,rx:e.rx*s,ry:c,rz:e.rz*s})}return a};for(let e=0;e<u.length;e++){let t=u[e],n=new I,r,i=2.4,a=0;t===`stratus`?(i=2.6,a=74+Math.random()*16,r=d({rx:16+Math.random()*7,ry:6+Math.random()*2,rz:14+Math.random()*6},7+Math.floor(Math.random()*4),1.6,.6,!0)):t===`cumulus`?(i=2.4,a=106+Math.random()*40,r=d({rx:12+Math.random()*5,ry:13+Math.random()*5,rz:10+Math.random()*4},6+Math.floor(Math.random()*4),1.35,1.2,!0)):(i=2.2,a=168+Math.random()*55,r=d({rx:14+Math.random()*6,ry:4.5+Math.random()*1.5,rz:6+Math.random()*3},5+Math.floor(Math.random()*3),1.5,.8,!1));let o=t===`cirrus`?this.cirrusMat:this.cloudMat;n.add(Dy(i,r,o,e+1));let s=l[e%l.length];n.position.set(s.x+(Math.random()-.5)*260,a,s.z+(Math.random()-.5)*260),n.rotation.y=Math.random()*Math.PI*2,this.group.add(n);let c=t===`cirrus`?2.4:t===`cumulus`?1:.55;this.clouds.push({group:n,speed:(1.1+Math.random()*.7)*c})}this.haze=new I;for(let e=0;e<44;e++){let t=e/44*Math.PI*2,n=430+Math.sin(e*2.7)*40,r=new I,i=[];for(let t=0;t<3;t++)i.push({x:(t-1)*44,y:Math.sin(e*2.1+t)*7,z:Math.sin(e+t*2)*12,rx:34+Math.sin(e+t)*10,ry:9+Math.sin(e*1.7+t)*4,rz:22});r.add(Dy(10,i,new R({color:14478070,fog:!1,transparent:!0,opacity:.34+Math.sin(e*1.3)*.08,depthWrite:!1}),e+101)),r.position.set(Math.sin(t)*n,16+Math.sin(e*1.9)*14,Math.cos(t)*n),r.rotation.y=-t,this.haze.add(r)}this.haze.renderOrder=-1,this.group.add(this.haze);for(let e=0;e<3;e++){let e=new F((Math.random()-.5)*160,0,(Math.random()-.5)*160),t=4+Math.floor(Math.random()*3);for(let n=0;n<t;n++){let t=new I,n=new z(new Zi(.5,.35,1.4),this.birdMat),r=new z(new Zi(2,.1,.7),this.birdMat);r.geometry.translate(-1,0,0);let i=new z(new Zi(2,.1,.7),this.birdMat);i.geometry.translate(1,0,0),t.add(n,r,i),t.scale.setScalar(.72),this.group.add(t),this.birds.push({group:t,wingL:r,wingR:i,center:e,radius:14+Math.random()*18,angle:Math.random()*Math.PI*2,speed:.35+Math.random()*.25,height:38+Math.random()*22,flap:Math.random()*10})}}}showFootCloud(e,t,n,r){if(!this.footCloud){let e=new I;for(let t=0;t<7;t++){let n=t/7*Math.PI*2,r=[];for(let e=0;e<3;e++)r.push({x:(e-1)*3.6,y:(Math.random()-.5)*1.2,z:(Math.random()-.5)*2.4,rx:3.4+Math.random()*1.6,ry:1.5+Math.random()*.7,rz:2.6+Math.random()*1.2});let i=Dy(.85,r,this.footMat,300+t);i.position.set(Math.sin(n)*7,Math.sin(t*2.1)*.9,Math.cos(n)*7),i.rotation.y=-n,e.add(i)}this.footCloud=e,this.group.add(e)}let i=Math.max(.6,r/7);this.footCloud.visible=!0,this.footCloud.position.set(e,t,n),this.footCloud.scale.set(i,Math.min(1.2,i*.7),i)}hideFootCloud(){this.footCloud&&(this.footCloud.visible=!1)}openTear(e,t,n,r=11){return this.tear.position.set(e,n+24,t),this.tear.visible=!0,this.tearLife=r,this.tearT=r,this.riftFlare=1,new F(e,n+70,t)}get tearActive(){return this.tearLife>0}update(e,t,n,r,i=0){let a=(t/_y+.22)%1*Math.PI*2,o=Math.sin(a),s=this.state.sunDir;if(s.set(Math.cos(a)*.9,o,.35).normalize(),o>.25)ky.copy(xy),Ay.copy(Sy);else if(o>0){let e=o/.25;ky.lerpColors(Cy,xy,e),Ay.lerpColors(wy,Sy,e)}else if(o>-.2){let e=-o/.2;ky.lerpColors(Cy,Ty,e),Ay.lerpColors(wy,Ey,e)}else ky.copy(Ty),Ay.copy(Ey);i>.001&&(ky.lerp(vy,i),Ay.lerp(yy,i));let c=Math.max(0,Math.min(1,o*3+.2));c*=1-i*.75,this.dome.position.copy(r.position),this.state.sunIntensity=.05+c*1.3,this.state.hemiIntensity=.38+c*.9,this.sun.position.copy(n).addScaledVector(s,430),this.sun.visible=o>-.06,this.sun.lookAt(r.position),this.stars.position.copy(n),this.stars.rotation.y=t*.004,this.stars.rotation.z=.22;let l=Math.max(0,Math.min(1,-o*4));this.starMat.opacity=l*.9*(1-i*.85),this.stars.visible=this.starMat.opacity>.01,this.moon.position.copy(n).addScaledVector(s,-430),this.moon.visible=o<.06,this.moon.lookAt(r.position),this.fuji.position.set(n.x-620,-168,n.z-880),this.fuji.traverse(e=>{let t=e;if(t.isMesh){let e=t.material,n=e.userData.base??(e.userData.base=e.color.clone());e.color.copy(n).multiplyScalar(.3+c*.7)}});let u=.86+Math.sin(t*.7)*.07+Math.sin(t*2.3)*.03;if(this.rift.scale.set(1+i*.35+this.riftFlare*.22,u,1),this.rift.rotation.y=Math.atan2(r.position.x-this.rift.position.x,r.position.z-this.rift.position.z),this.rift.traverse(e=>{let t=e;if(t.isMesh){let e=t.material,n=e.userData.baseOpacity??(e.userData.baseOpacity=e.opacity);e.opacity=Math.min(1,n*(.75+i*.6+this.riftFlare*.5)*u)}}),this.tearLife>0){this.tearT=Math.max(0,this.tearT-e);let t=this.tearOpen;this.tear.scale.set(.35+t*.85,Math.max(.02,t),1),this.tear.rotation.y=Math.atan2(r.position.x-this.tear.position.x,r.position.z-this.tear.position.z),this.tear.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material,i=r.userData.baseOpacity??(r.userData.baseOpacity=r.opacity);r.opacity=Math.min(1,i*t*1.2)}),this.tearT<=0&&(this.tearLife=0,this.tear.visible=!1)}this.riftFlare=Math.max(0,this.riftFlare-e*.16),this.cloudMat.color.copy(Ay).lerp(by,.45+c*.35),this.cirrusMat.color.copy(Ay).lerp(by,.55+c*.3),this.footMat.color.copy(Ay).lerp(by,.5+c*.3);let d=this.ash.material;if(d.opacity=Math.max(0,(i-.08)*.8),this.ash.visible=d.opacity>.01,this.ash.position.set(n.x,n.y,n.z),this.ash.visible){for(let t=0;t<this.ashPos.length;t+=3)this.ashPos[t]+=e*(1.4+i*2.2),this.ashPos[t+1]-=e*(2.1+t%7*.08),this.ashPos[t]>90&&(this.ashPos[t]=-90),this.ashPos[t+1]<0&&(this.ashPos[t+1]=90);this.ash.geometry.getAttribute(`position`).needsUpdate=!0}this.haze.position.set(n.x,0,n.z),this.haze.traverse(e=>{let t=e;t.isMesh&&t.material.color.copy(Ay).lerp(by,.38*c)});for(let t of this.clouds)t.group.position.x+=t.speed*.94*e,t.group.position.z+=t.speed*.34*e,t.group.position.x-n.x>330&&(t.group.position.x-=660),t.group.position.x-n.x<-330&&(t.group.position.x+=660),t.group.position.z-n.z>330&&(t.group.position.z-=660),t.group.position.z-n.z<-330&&(t.group.position.z+=660);let f=c>.25;for(let t of this.birds){if(t.group.visible=f,!f)continue;t.angle+=t.speed*e,t.flap+=e*(7+t.speed*6);let r=n.x+t.center.x+Math.sin(t.angle)*t.radius,i=n.z+t.center.z+Math.cos(t.angle)*t.radius;t.group.position.set(r,t.height+Math.sin(t.angle*3)*2,i),t.group.rotation.y=t.angle+Math.PI/2;let a=Math.sin(t.flap)*.6;t.wingL.rotation.z=a,t.wingR.rotation.z=-a}return this.state}},Y=new class{constructor(){W(this,`ctx`,null),W(this,`master`,void 0),W(this,`beamNodes`,[]),W(this,`beamGain`,null),W(this,`musicGain`,null),W(this,`musicVoice`,null),W(this,`musicFilter`,null),W(this,`musicTimer`,null),W(this,`panL`,null),W(this,`panR`,null),W(this,`nextBarTime`,0),W(this,`barIndex`,0),W(this,`musicMode`,`intro`),W(this,`requestedMode`,`intro`),W(this,`sfxVolume`,.4),W(this,`musicVolume`,.145),W(this,`lowHealth`,!1)}ensure(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=this.sfxVolume,this.master.connect(this.ctx.destination)}reverbImpulse(e,t){let n=this.ctx,r=Math.floor(n.sampleRate*e),i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let n=i.getChannelData(e);for(let e=0;e<r;e++){let i=e/r;n[e]=(Math.random()*2-1)*(1-i)**t*(i<.02?i/.02:1)}}return i}noiseBuffer(e){let t=this.ctx,n=t.createBuffer(1,Math.ceil(t.sampleRate*e),t.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}env(e,t,n,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(n,t+.01),e.gain.exponentialRampToValueAtTime(1e-4,t+r)}laser(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type=`square`,n.frequency.setValueAtTime(950,t),n.frequency.exponentialRampToValueAtTime(180,t+.16);let r=e.createGain();this.env(r,t,.25,.18),n.connect(r).connect(this.master),n.start(t),n.stop(t+.2)}swing(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer(.35);let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(300,t),r.frequency.exponentialRampToValueAtTime(1400,t+.18),r.frequency.exponentialRampToValueAtTime(400,t+.32),r.Q.value=2.5;let i=e.createGain();this.env(i,t,.5,.34),n.connect(r).connect(i).connect(this.master),n.start(t)}explode(e,t=1){if(!this.ctx||t<=0)return;let n=this.ctx,r=n.currentTime,i=.35+e*.45,a=n.createBufferSource();a.buffer=this.noiseBuffer(i);let o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(900+e*600,r),o.frequency.exponentialRampToValueAtTime(80,r+i);let s=n.createGain();this.env(s,r,(.25+e*.45)*t,i),a.connect(o).connect(s).connect(this.master),a.start(r);let c=n.createOscillator();c.type=`sine`,c.frequency.setValueAtTime(90,r),c.frequency.exponentialRampToValueAtTime(28,r+.3);let l=n.createGain();this.env(l,r,(.4+e*.3)*t,.32),c.connect(l).connect(this.master),c.start(r),c.stop(r+.35)}thud(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(120,t),n.frequency.exponentialRampToValueAtTime(35,t+.25);let r=e.createGain();this.env(r,t,.5,.28),n.connect(r).connect(this.master),n.start(t),n.stop(t+.3)}impact(e=1,t=!1){if(!this.ctx)return;let n=this.ctx,r=n.currentTime,i=n.createBufferSource();i.buffer=this.noiseBuffer(.14);let a=n.createBiquadFilter();a.type=`bandpass`,a.frequency.value=t?1800:720,a.Q.value=t?1.8:.8;let o=n.createGain();this.env(o,r,Math.min(.65,.22+e*.25),.13),i.connect(a).connect(o).connect(this.master),i.start(r);let s=n.createOscillator();s.type=`triangle`,s.frequency.setValueAtTime(t?240:105,r),s.frequency.exponentialRampToValueAtTime(42,r+.16);let c=n.createGain();this.env(c,r,Math.min(.55,.18+e*.22),.18),s.connect(c).connect(this.master),s.start(r),s.stop(r+.2)}rocket(e=1){if(!this.ctx||e<=.04)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer(.5);let i=t.createBiquadFilter();i.type=`highpass`,i.frequency.value=900;let a=t.createGain();this.env(a,n,.22*e,.5),r.connect(i).connect(a).connect(this.master),r.start(n)}zap(e=1){if(!this.ctx||e<=.04)return;let t=this.ctx,n=t.currentTime,r=t.createOscillator();r.type=`sawtooth`,r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(120,n+.22);let i=t.createGain();this.env(i,n,.35*e,.24),r.connect(i).connect(this.master),r.start(n),r.stop(n+.26);let a=t.createBufferSource();a.buffer=this.noiseBuffer(.2);let o=t.createBiquadFilter();o.type=`highpass`,o.frequency.value=2e3;let s=t.createGain();this.env(s,n,.25*e,.18),a.connect(o).connect(s).connect(this.master),a.start(n)}roar(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type=`sawtooth`,n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(45,t+1.1);let r=e.createOscillator();r.frequency.value=9;let i=e.createGain();i.gain.value=22,r.connect(i).connect(n.frequency);let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=500;let o=e.createGain();this.env(o,t,.55,1.15),n.connect(a).connect(o).connect(this.master),n.start(t),r.start(t),n.stop(t+1.2),r.stop(t+1.2)}jingle(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime;[523,659,784,1047].forEach((n,r)=>{let i=e.createOscillator();i.type=`triangle`,i.frequency.value=n;let a=e.createGain();this.env(a,t+r*.12,.3,.5),i.connect(a).connect(this.master),i.start(t+r*.12),i.stop(t+r*.12+.55)})}beamOn(){if(!this.ctx||this.beamNodes.length)return;let e=this.ctx,t=e.currentTime;this.beamGain=e.createGain(),this.beamGain.gain.setValueAtTime(1e-4,t),this.beamGain.gain.exponentialRampToValueAtTime(.26,t+.03),this.beamGain.connect(this.master);let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=1500,n.Q.value=3.2,n.connect(this.beamGain);let r=e.createOscillator();r.type=`square`,r.frequency.setValueAtTime(420,t),r.frequency.exponentialRampToValueAtTime(880,t+.05);let i=e.createGain();i.gain.value=.3,r.connect(i).connect(n),r.start(t),this.beamNodes.push(r);let a=e.createOscillator();a.type=`sawtooth`,a.frequency.setValueAtTime(630,t),a.frequency.exponentialRampToValueAtTime(1320,t+.05),a.detune.value=11;let o=e.createGain();o.gain.value=.16,a.connect(o).connect(n),a.start(t),this.beamNodes.push(a);let s=e.createOscillator();s.frequency.value=24;let c=e.createGain();c.gain.value=26,s.connect(c),c.connect(r.frequency),c.connect(a.frequency),s.start(t),this.beamNodes.push(s);let l=e.createOscillator();l.frequency.value=3.1;let u=e.createGain();u.gain.value=420,l.connect(u).connect(n.frequency),l.start(t),this.beamNodes.push(l);let d=e.createBufferSource();d.buffer=this.noiseBuffer(2),d.loop=!0;let f=e.createBiquadFilter();f.type=`highpass`,f.frequency.value=4200;let p=e.createGain();p.gain.value=.035,d.connect(f).connect(p).connect(this.beamGain),d.start(t),this.beamNodes.push(d)}startMusic(e=`intro`){if(!this.ctx)return;if(this.musicTimer!==null){this.requestedMode=e;return}this.musicMode=this.requestedMode=e,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVolume;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-20,t.knee.value=16,t.ratio.value=3,t.attack.value=.018,t.release.value=.28,this.musicGain.connect(t).connect(this.ctx.destination);let n=this.ctx,r=n.createBiquadFilter();r.type=`lowpass`,r.frequency.value=3200,r.Q.value=.4,this.musicFilter=r;let i=n.createGain();i.gain.value=.78;let a=n.createGain();a.gain.value=.42;let o=n.createConvolver();o.buffer=this.reverbImpulse(2.6,2.4),r.connect(i).connect(this.musicGain),r.connect(o).connect(a).connect(this.musicGain),this.musicVoice=r,this.panL=n.createStereoPanner(),this.panL.pan.value=-.35,this.panL.connect(r),this.panR=n.createStereoPanner(),this.panR.pan.value=.35,this.panR.connect(r),this.nextBarTime=this.ctx.currentTime+.1,this.barIndex=0,this.musicTimer=window.setInterval(()=>this.scheduleMusic(),250)}setMusicIntensity(e){this.setMusicMode(e>.5?`boss`:`explore`)}setMusicMode(e){this.requestedMode=e}setVolumes(e,t){if(this.musicVolume=Math.max(0,Math.min(1,e))*.24,this.sfxVolume=Math.max(0,Math.min(1,t))*.65,!this.ctx)return;let n=this.ctx.currentTime;if(this.master.gain.setTargetAtTime(this.sfxVolume,n,.04),this.musicGain){let e=this.lowHealth?.72:1;this.musicGain.gain.setTargetAtTime(this.musicVolume*e,n,.18)}}setLowHealth(e){this.lowHealth!==e&&(this.lowHealth=e,!(!this.ctx||!this.musicGain)&&(this.musicGain.gain.setTargetAtTime(this.musicVolume*(e?.72:1),this.ctx.currentTime,.35),e&&this.warningPulse()))}crunch(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=e?.34:.14,i=t.createBufferSource();i.buffer=this.noiseBuffer(r);let a=t.createBiquadFilter();a.type=`bandpass`,a.Q.value=e?.7:3,a.frequency.setValueAtTime(e?2600:1500,n),a.frequency.exponentialRampToValueAtTime(e?700:420,n+r);let o=t.createGain();this.env(o,n,e?.2:.16,r),i.connect(a).connect(o).connect(this.master),i.start(n)}footstep(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=t.createOscillator();r.type=`sine`,r.frequency.setValueAtTime(72,n),r.frequency.exponentialRampToValueAtTime(32,n+.12);let i=t.createGain();this.env(i,n,.18*e,.14),r.connect(i).connect(this.master),r.start(n),r.stop(n+.16)}servo(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=t.createOscillator();r.type=`triangle`,r.frequency.setValueAtTime(180,n),r.frequency.exponentialRampToValueAtTime(420,n+.09);let i=t.createGain();this.env(i,n,.06*e,.1),r.connect(i).connect(this.master),r.start(n),r.stop(n+.12)}bossStinger(e=!1){if(!this.ctx)return;let t=this.ctx.currentTime;(e?[55,77.78,58.27]:[73.42,110,146.83]).forEach((n,r)=>this.note(n,t+r*.13,.75,e?`sawtooth`:`triangle`,.18,this.master)),this.drum(t,.28,!1,this.master)}phaseStinger(e=!1){if(!this.ctx)return;let t=this.ctx.currentTime;[146.83,174.61,e?293.66:220].forEach((e,n)=>this.note(e,t+n*.08,.4,`sawtooth`,.12,this.master))}victoryStinger(){if(!this.ctx)return;let e=this.ctx.currentTime;[220,277.18,329.63,440].forEach((t,n)=>this.note(t,e+n*.14,.65,`triangle`,.16,this.master))}warningPulse(){if(!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++)this.note(82.41,e+t*.22,.12,`square`,.06,this.master)}scheduleMusic(){let e=this.ctx,t=this.barLength(this.musicMode);for(;this.nextBarTime<e.currentTime+t*2;){if(this.musicMode!==this.requestedMode){let e=this.musicMode;this.musicMode=this.requestedMode,this.barIndex=0,this.scheduleTransition(e,this.musicMode,this.nextBarTime)}let e=this.barLength(this.musicMode);this.scheduleBar(this.nextBarTime,e),this.nextBarTime+=e,this.barIndex++}}barLength(e){return e===`boss`?1.35:e===`revenant`?1.72:e===`intro`?2.4:2.05}note(e,t,n,r,i,a,o=.04,s=0){let c=this.ctx,l=c.createOscillator();l.type=r,l.frequency.value=e,s&&(l.detune.value=s);let u=c.createGain(),d=Math.min(o,n*.5);u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+d),u.gain.setValueAtTime(i,t+Math.min(n*.55,d+n*.3)),u.gain.exponentialRampToValueAtTime(1e-4,t+n),l.connect(u).connect(a),l.start(t),l.stop(t+n+.08)}drum(e,t,n,r){let i=this.ctx,a=i.createBufferSource();a.buffer=this.noiseBuffer(n?.11:.2);let o=i.createBiquadFilter();o.type=n?`highpass`:`lowpass`,o.frequency.value=n?2600:240;let s=i.createGain();this.env(s,e,t,n?.1:.18),a.connect(o).connect(s).connect(r),a.start(e)}scheduleTransition(e,t,n){let r=this.musicGain,i=this.musicVolume*(this.lowHealth?.72:1);if(r.gain.cancelScheduledValues(n),r.gain.setValueAtTime(Math.max(1e-4,i),n),r.gain.exponentialRampToValueAtTime(Math.max(1e-4,i*.62),n+.12),r.gain.exponentialRampToValueAtTime(Math.max(1e-4,i),n+.72),this.musicFilter){let r=this.musicFilter.frequency;r.cancelScheduledValues(n),r.setValueAtTime(e===`revenant`?2100:3200,n),r.exponentialRampToValueAtTime(t===`revenant`?1500:t===`boss`?4200:3e3,n+.58)}let a=t===`revenant`;if(t===`boss`||a){let e=a?55:73.42;this.note(e,n,.72,a?`sawtooth`:`triangle`,.1,r,.025),this.note(e*(a?Math.SQRT2:2),n+.16,.56,`sine`,.055,r,.035),this.drum(n,.16,!1,r)}else(e===`boss`||e===`revenant`)&&(this.note(110,n,1.2,`sine`,.055,this.musicVoice??r,.24),this.note(164.81,n+.08,1.15,`triangle`,.035,this.musicVoice??r,.28))}scheduleBar(e,t){let n=this.musicGain,r=this.musicMode,i={intro:[[146.83,220,293.66],[174.61,261.63,349.23],[196,293.66,392],[220,329.63,440]],explore:[[220,261.63,329.63],[174.61,220,261.63],[130.81,196,261.63],[196,246.94,293.66]],boss:[[146.83,174.61,220],[116.54,146.83,174.61],[130.81,164.81,196],[138.59,174.61,207.65]],revenant:[[110,155.56,164.81],[103.83,146.83,155.56],[92.5,130.81,138.59],[110,155.56,164.81]]}[r][this.barIndex%4],a=r===`boss`,o=r===`revenant`,s=r===`intro`,c=this.musicVoice??n,l=this.barIndex%2==0?this.panL??c:this.panR??c,u=Math.floor(this.barIndex/4)%2==1,d=Math.floor(this.barIndex/8)%2==1;for(let n of i)this.note(n,e,t*1.6,o?`sawtooth`:`triangle`,(o?.025:.042)*(d?.82:1),c,t*.3),this.note(n,e,t*1.6,o?`sawtooth`:`triangle`,o?.018:.03,l,t*.34,o?9:5),o||this.note(n*2.003,e,t*1.35,`sine`,(s?.04:.025)*(u?1.25:1),c,t*.4),a&&this.note(n*.997,e,t*.72,`sawtooth`,.025,c,.02);let f=i[0]/2;if(this.note(f,e,t*(o?1.15:.9),o?`triangle`:`sine`,o?.14:.11,n,.03),a){let r=u&&this.barIndex%4==3?[0,.25,.75]:[0,.25,.5,.75];for(let i of r)this.note(f,e+t*i,t*.18,`sawtooth`,.055,n,.012),this.drum(e+t*i,i===0?.12:.07,!1,n);if(this.drum(e+t*.5,.07,!0,n),u&&this.drum(e+t*.875,.05,!0,n),d){for(let r=1;r<8;r+=2)this.drum(e+r/8*t,r===7?.045:.028,!0,n);this.note(f*2,e+t*.625,t*.13,`triangle`,.036,n,.01)}}else o?(this.drum(e,.11,!1,n),this.drum(e+t*.75,.045,!0,n),this.barIndex%2==1&&(this.drum(e+t*.18,.065,!1,n),this.note(f*Math.SQRT2,e+t*.46,t*.7,`sine`,.045,n,.12,-8))):(this.drum(e,.05,!1,n),!s&&d&&[0,2,1].forEach((n,r)=>this.note(i[n]*2,e+t*(.18+r*.22),t*.18,`sine`,.024,r%2?this.panL??c:this.panR??c,.035)));let p={intro:[[0,null,1,2],[2,1,null,0]],explore:[[0,null,2,1,null],[2,1,null,0,null]],boss:[[0,2,1,2,0,null,1,2],[0,1,2,null,2,1,0,null]],revenant:[[0,null,2],[2,null,1]]}[r][+!!u];for(let n=0;n<p.length;n++){let r=p[n];if(r===null)continue;let l=a?d?4:2:s&&n===p.length-1||u||d?4:2,f=i[r]*l,m=n===0?1.25:1;this.note(f,e+n/p.length*t,o?.62:a?.26:.44,o?`sine`:`triangle`,(a?.062:o?.035:.04)*m,n%2==0?this.panR??c:this.panL??c,a?.015:.06)}}beamOff(){if(!this.ctx||!this.beamNodes.length)return;let e=this.ctx.currentTime;this.beamGain.gain.cancelScheduledValues(e),this.beamGain.gain.setValueAtTime(this.beamGain.gain.value,e),this.beamGain.gain.exponentialRampToValueAtTime(1e-4,e+.14);for(let t of this.beamNodes)t.stop(e+.18);this.beamNodes=[],this.beamGain=null}},X=`AYA · COMMAND`,Z=`DR. KUROSAWA`,Q=`KUROKI`,Ny=`REI · MEMORIAL`,$=`HINATA · PILOT`,Py=`KOTETSU · SUPPORT`,Fy=`JOTETSU · ENGINEER`,Iy=[{who:X,text:`Kuroki, are you even listening? The bay tore open fourteen hours ago.`},{who:Q,text:`Heard you the first time. Big hole, big monsters, big hero. Got it.`},{who:X,text:`Every defence line we had is GONE. This is not a joke!`},{who:Z,text:`The suit is a prototype. Untested. Please bring it back in one piece.`},{who:Q,text:`No promises on the suit. …The shelters. They full?`},{who:X,text:`…They are full.`},{who:X,text:`Kuroki. This is not the last one. Do you understand me? Not again.`},{who:Q,text:`Then nothing gets past me. Launching.`}],Ly=[{no:1,title:`FIRST CONTACT`,cold:`The bay is still open.<br/>Whatever came through is in the eastern wards, and it is not leaving.`,brief:[{who:X,text:`Contact in the eastern wards — it is tearing the district apart!`},{who:Q,text:`Finally. Thought I got dressed up for nothing.`},{who:X,text:`Kuroki, I swear— just get between it and the shelters!`}],debrief:[{who:Q,text:`One down. Did everyone see that, or should I go slower?`},{who:X,text:`You took a hit you did NOT need to take, showing off like that.`},{who:Z,text:`The carcass is venting plasma. I can route it into your rifle.`},{who:X,text:`…Good work. Do not let it go to your head.`},{who:Q,text:`Too late.`}]},{no:2,title:`THE SKY OPENS`,cold:`It has been circling since dawn without landing.<br/>It was not lost. It was choosing.`,brief:[{who:X,text:`Airborne contact. It has circled since dawn — it was WAITING.`},{who:Q,text:`Patient. I respect that. Does not change how this ends.`},{who:X,text:`You cannot outrun it on the ground. Please, for once, be careful.`},{who:X,text:`And you are not going alone. Kurosawa cleared the second frame this morning.`},{who:$,text:`HINATA, dropping in! Hi! Oh wow, you are TALLER than the file said.`},{who:Q,text:`…Aya. Who is this.`},{who:$,text:`Hinata! I am your wingman! Please look after me, senpai!`},{who:Q,text:`Do not call me that.`},{who:X,text:`Second-frame descent cleared. Hinata — deploy now!`}],debrief:[{who:Z,text:`Thrust core intact! Bolt it to your boots and you will fly properly.`},{who:Q,text:`You are telling me I did all that WITHOUT proper boots?`},{who:X,text:`They are not attacking at random. They are pushing inland. Together.`},{who:Q,text:`…Yeah. I noticed that too.`}]},{no:3,title:`BENEATH THE STREETS`,cold:`The seismographs under the subway line will not settle.<br/>Something is using the tunnels.`,brief:[{who:Z,text:`Seismic readings all down the subway line. It is underneath you.`},{who:Q,text:`Under me. Perfect. My favourite place for a two-hundred-tonne snake.`},{who:X,text:`It lights up before it strikes. Watch for it. WATCH for it, Kuroki.`},{who:X,text:`Heavy support is approaching from the south. Identify yourself.`},{who:Py,text:`Kotetsu. Kurogane support tank. I brought shells, tools, and several bad ideas.`},{who:Q,text:`You know how to drive that thing?`},{who:Py,text:`Drive, yes. Aim is currently more theoretical.`},{who:$,text:`Kotetsu fixes everything! Usually after he accidentally hits it.`},{who:X,text:`Kurogane descent cleared. Kotetsu, deploy!`}],debrief:[{who:Q,text:`Told you I would watch for it.`},{who:X,text:`You watched for NONE of it! I have the damage readout right here!`},{who:X,text:`…That last turn. Where did you learn that?`},{who:Q,text:`You know exactly where.`},{who:Z,text:`I can weaponise the discharge. Call it a nova pulse.`},{who:Z,text:`Kuroki… its spine had a seam. A machined seam.`},{who:Q,text:`Say that again.`}]},{no:4,title:`THE MACHINE IN THE MONSTER`,cold:`It came up the boulevard in daylight, in the open,<br/>and it did not hurry.`,brief:[{who:X,text:`This one is walking straight up the boulevard. No stealth. No fear.`},{who:Q,text:`Something we have in common.`},{who:X,text:`It has plating we cannot identify. And you are not going alone.`},{who:Q,text:`I work alone. You know I work alone.`},{who:$,text:`I am on your wing, senpai. I will cover the east side.`},{who:Fy,text:`Jotetsu. Senior reconstruction engineer. Digger frame awaiting clearance.`},{who:Py,text:`My older brother. He is friendlier than he sounds. Marginally.`},{who:Fy,text:`Kotetsu, you arrived one chapter ago and have already shelled a pharmacy.`},{who:Py,text:`The monster moved.`},{who:Fy,text:`Of course it did. Even the monster understands what your aim means.`},{who:X,text:`Enough. Jotetsu, repair the shelters. Digger deployment cleared.`}],debrief:[{who:Z,text:`It is not armour. It is fabrication. These things are being BUILT.`},{who:Q,text:`Then somebody is aiming them. At us. On purpose.`},{who:X,text:`Built by WHO? Kurosawa, tell me you have something—`},{who:Z,text:`I have nothing. Salvage the plating. We will need it.`},{who:$,text:`I blocked four hits for you. Just so it is on the record.`},{who:Q,text:`Nobody asked you to.`},{who:X,text:`Nobody ever has to ask her. That is rather the point.`}]},{no:5,title:`WHAT CIRCLES ABOVE`,cold:`The shadow crossed three districts before anyone<br/>thought to look up.`,brief:[{who:Z,text:`It has been mapping us. Flight paths in a perfect survey grid.`},{who:X,text:`It is scouting. Something is using it to look at our city.`},{who:Q,text:`Then let us give it something to look at.`},{who:Py,text:`Kurogane is in position. I can miss it from here just as effectively.`},{who:Fy,text:`Three shelter blocks restored. Try not to demolish them again before lunch.`},{who:$,text:`No promises! Senpai is already doing the hero pose.`}],debrief:[{who:Z,text:`Its spine houses a rail accelerator. That is yours now.`},{who:X,text:`Its logs point back to the bay. All of them. To the rift.`},{who:Q,text:`So that is where this ends. Good. I hate loose ends.`},{who:X,text:`You hate PAPERWORK. Which you still owe me, by the way.`}]},{no:6,title:`BLADE AND BONE`,cold:`It clears a city block in under four seconds.<br/>Nothing that big should move like that.`,brief:[{who:X,text:`Fast mover closing on the old quarter — do not let it flank you!`},{who:Q,text:`Relax. Nothing out here is faster than me.`},{who:X,text:`It hunts like it was TAUGHT to. Stop grinning and focus.`}],debrief:[{who:Z,text:`That scythe alloy holds an edge better than anything we make. Take both.`},{who:Q,text:`Two swords. Now we are talking.`},{who:X,text:`Casualty reports are dropping. People are starting to believe again.`},{who:X,text:`They are painting your suit on the shelter walls. Do not tell him, doctor.`},{who:Q,text:`Too late. Heard it. I am going to be unbearable now.`},{who:X,text:`They painted my sister up there too. Years ago. It is still there.`},{who:Q,text:`…I know. I walk past it every morning.`}]},{no:7,title:`THE GROUND BREAKS`,cold:`The asphalt has been warm since midnight.<br/>Kurosawa says that is the least of it.`,brief:[{who:Z,text:`Magma surge under the western hills. It is coming up through the rock.`},{who:X,text:`If it lands a slam it will BURY you. Do you understand me?`},{who:Q,text:`Loud and clear. You worry too much.`},{who:$,text:`She worries the correct amount, senpai.`},{who:X,text:`Thank you, Hinata.`}],debrief:[{who:Z,text:`I can push that shockwave through your legs. Do not stand near anything.`},{who:$,text:`Senpai, you took eleven hits I could have blocked. I counted!`},{who:Q,text:`Nobody asked you to count.`},{who:X,text:`Your integrity dropped to nine percent out there. NINE, Kuroki.`},{who:Q,text:`Nine is still a number.`},{who:X,text:`…The rift is widening. Whatever is sending them is out of patience.`}]},{no:8,title:`FROM BELOW`,cold:`No contact on any scope.<br/>Only the sound of something moving under the foundations.`,brief:[{who:X,text:`It burrows. No visual, no warning — then it is on top of you.`},{who:$,text:`I will watch the ground! If it moves under you I will shout!`},{who:Q,text:`Stay behind me.`},{who:$,text:`Nope!`},{who:X,text:`Keep moving. Kuroki. Please. Keep moving.`},{who:Q,text:`…You never say please.`},{who:X,text:`I said it once before. On a comm channel exactly like this one.`},{who:X,text:`So humour me.`}],debrief:[{who:Z,text:`Head repeaters recovered. Small calibre, very fast. You will like them.`},{who:Z,text:`I decoded part of its control signal. Kuroki — it is a countdown.`},{who:Q,text:`To what?`},{who:Z,text:`I do not know. But it is nearly finished.`}]},{no:9,title:`THE CITY BURNS`,cold:`Six wards are alight and the wind is turning.<br/>The fire is the weapon, not the wound.`,brief:[{who:Z,text:`The countdown ended. THIS is what it was waiting for.`},{who:X,text:`It is torching the wards faster than we can evacuate them!`},{who:Q,text:`How many are still down there?`},{who:X,text:`Too many. GO!`},{who:$,text:`I will take the east wards! You take the fire!`},{who:Q,text:`Hinata — do not plant yourself in front of it. It is not worth—`},{who:$,text:`That is literally what the shield is for, senpai!`}],debrief:[{who:Q,text:`Hinata. Report.`},{who:$,text:`…Shield is slag and I cannot feel my left arm. But I am here!`},{who:Q,text:`…Good.`},{who:$,text:`Was that concern? Aya, was that concern?`},{who:X,text:`That was absolutely concern.`},{who:Q,text:`How many did we lose.`},{who:X,text:`Kuroki—`},{who:Q,text:`How many, Aya.`},{who:X,text:`…Three districts. But thousands got out. Because you held the line.`},{who:Z,text:`Take its igniter. And — the rift is fully open. One signature left.`}]},{no:10,title:`WHAT CAME THROUGH FIRST`,cold:`Everything since the bay split has been an escort.<br/>This is what they were escorting.`,brief:[{who:Z,text:`This is the one that opened the bay. Everything else was an escort.`},{who:X,text:`If it reaches the mainland there is nothing after it. Nothing, Kuroki.`},{who:Q,text:`Then it does not reach the mainland.`},{who:$,text:`Senpai. I am on your wing. Say it properly this time.`},{who:Q,text:`…Hinata. On my wing. Match my turns and do not fall behind.`},{who:$,text:`YES! Aya, he said it!`},{who:X,text:`I heard. …Kuroki. Come back. That is an order.`},{who:Q,text:`You have never once made me follow one of those.`},{who:X,text:`Then do it for me. I have buried one pilot I loved. I am not burying two.`}],debrief:[{who:Z,text:`The rift is collapsing! You did it — you actually did it!`},{who:X,text:`Kuroki? Kuroki, answer me. ANSWER ME.`},{who:Q,text:`…Still here. Suit is a write-off though. Sorry, doc.`},{who:X,text:`You absolute IDIOT. I thought— …I thought we lost you.`},{who:Q,text:`Not this time. I kept talking. Like you asked.`},{who:X,text:`…You did. You kept talking the whole way down.`},{who:$,text:`And I caught him! Tell them I caught him!`},{who:Q,text:`She caught me.`}]},{no:11,title:`THE ROAD OUT`,cold:`Sealing the seam from this side has stopped working.<br/>So the line moves. Outward.`,advance:{frac:.22,name:`STAGING · THE CAUSEWAY`},brief:[{who:Z,text:`The seam is widening again. Sealing it from this side has stopped working.`},{who:X,text:`So we stop sealing it from this side. Command has approved the advance.`},{who:Q,text:`We go to it.`},{who:X,text:`We go to it. The wards are emptying into one staging shelter behind you — it moves as you move.`},{who:$,text:`Everyone we could not get onto the boats is in that shelter. Just so we are all clear.`},{who:Py,text:`I reinforced it myself. It will hold. …It will hold if nothing sits on it.`},{who:X,text:`Then nothing sits on it. Move out, Kuroki.`}],debrief:[{who:Z,text:`Curious. There is a Terra-Armor signature inside the rift.`},{who:X,text:`…Say that again.`},{who:Z,text:`Debris, almost certainly. We lost a frame near the bay three years ago.`},{who:Z,text:`The seam has been pulling wreckage in since it opened. This will be some of it.`},{who:X,text:`…Understood. Log it and move on.`},{who:Q,text:`Aya.`},{who:X,text:`Log it and move on, Kuroki.`}]},{no:12,title:`WHAT THE TIDE LEFT`,cold:`Past the causeway the maps stop being useful.<br/>Nothing out here has been surveyed since it opened.`,advance:{frac:.4,name:`STAGING · THE SHALLOWS`},brief:[{who:X,text:`City is behind you now. Everything ahead of this point is ours only while you are standing on it.`},{who:Fy,text:`I have moved the shelter up. Do not make me move it again under fire.`},{who:$,text:`Senpai, the ground out here is wrong. It is not burnt. It is just… less.`},{who:Z,text:`Matter nearest the seam is being unmade slowly. Do not stand still for long.`}],debrief:[{who:Z,text:`The Terra-Armor signature has changed position.`},{who:X,text:`Drift. The seam moves everything.`},{who:Z,text:`It moved four kilometres against the pull, Commander. That is not drift.`},{who:Z,text:`…It is under power.`},{who:Py,text:`Nothing has power after three years in there. Nothing.`},{who:X,text:`…`},{who:$,text:`Aya? You have gone quiet. You never go quiet.`}]},{no:13,title:`DEAD GROUND`,cold:`This ground has been inside the seam and come back.<br/>Nothing grows on it now.`,advance:{frac:.58,name:`STAGING · DEAD GROUND`},brief:[{who:Z,text:`No terrain, no salvage, no life. This stretch has been inside the seam and come back out.`},{who:Q,text:`Kurosawa. The frame in there. Whose was it.`},{who:Z,text:`…You know whose it was.`},{who:X,text:`It was a prototype. It was the FIRST prototype. That is all it was.`},{who:Q,text:`Understood.`},{who:X,text:`…Contact inbound. Go.`}],debrief:[{who:Z,text:`Something is pressing against the carrier wave. No voice pattern yet.`},{who:$,text:`It is matching Kuroki's transponder rhythm.`},{who:Q,text:`Then it knows we are coming.`},{who:X,text:`Do not answer it. Not until we can see what is transmitting.`}]},{no:14,title:`IT WILL NOT ENGAGE`,cold:`It has matched your advance for two days<br/>and has not once taken a shot.`,advance:{frac:.76,name:`STAGING · THE APPROACH`},brief:[{who:X,text:`I am back on. I am fine. Do not ask.`},{who:Q,text:`I was not going to.`},{who:X,text:`…Thank you.`},{who:Z,text:`The Terra-Armor is holding station two kilometres out. It has matched your advance exactly.`},{who:X,text:`It is escorting you. Whatever else it is, it is escorting you.`}],debrief:[{who:$,text:`It watched the whole fight. It had a firing solution on me twice and it did not take it.`},{who:Py,text:`Maybe it is out of ammunition.`},{who:$,text:`It is not out of ammunition, Kotetsu.`},{who:$,text:`It looked at you, senpai. The entire time. Only you.`},{who:Q,text:`…I know.`},{who:X,text:`Kuroki. Whatever is in that frame, it is not her. Do you understand me?`},{who:Q,text:`Say that again when your voice is steadier and I will believe you.`}]},{no:15,title:`THE MOUTH`,cold:`Past this line the seam stops being a place<br/>and becomes a direction.`,advance:{frac:.9,name:`STAGING · THE MOUTH`},brief:[{who:Z,text:`This is the threshold. Past this the seam is not a place, it is a direction.`},{who:X,text:`Three signatures converging on you. They are trying to keep you off the rift.`},{who:$,text:`Then they are about to be very disappointed. Senpai — on your wing.`},{who:Py,text:`Shelter is as far forward as it goes. If we lose ground here, we lose it with people on it.`}],debrief:[{who:Z,text:`The Terra-Armor is moving to intercept. It is coming to you.`},{who:X,text:`All units break off. BREAK OFF.`},{who:Q,text:`It has locked onto my old wing channel.`},{who:X,text:`Do not open it. We identify the frame first.`},{who:Z,text:`It is powering weapons. Kuroki — it is powering weapons.`}]},{no:16,title:`THE FIRST PROTOTYPE`,cold:`It has been waiting three years for someone<br/>to answer the question.`,advance:{frac:.98,name:`STAGING · THE SEAM`},brief:[{who:Z,text:`Designation TA-00. That frame is not a copy of yours, Kuroki.`},{who:Z,text:`Yours is the copy of it. She flew the first one.`},{who:X,text:`Doctor, I am asking you once. Is my sister in there.`},{who:Z,text:`…Everything she was up to a particular moment is in there.`},{who:Z,text:`Nothing after it. The seam took an impression and it has been holding it since.`},{who:$,text:`So it does not know. It does not know that it—`},{who:X,text:`It does not know.`},{who:Q,text:`Then I will tell it. Everyone off this channel except Aya.`},{who:$,text:`Senpai—`},{who:Q,text:`Hinata. Off the channel. Please.`}],debrief:[{who:Q,text:`Rei. I did not leave.`},{who:Ny,text:`…`},{who:Q,text:`I called the turn and you followed it and I came back for you.`},{who:Q,text:`I came back four times. There was nothing to come back to.`},{who:Ny,text:`That is not— I have been waiting. I have been waiting the whole time.`},{who:Q,text:`I know. I am sorry it was this long.`},{who:X,text:`Rei. It is Aya.`},{who:Ny,text:`Aya? Aya, are the shelters clear? Tell me the shelters are clear.`},{who:X,text:`…The shelters are clear. Everyone got out. You did that.`},{who:X,text:`You can stop now. You are allowed to stop.`},{who:Ny,text:`…Good. That is good.`},{who:Ny,text:`Kuroki. Do not call that turn again.`},{who:Q,text:`I never have.`},{who:Z,text:`The seam is closing. It is closing from the inside — she is closing it.`},{who:X,text:`Kuroki, GET OUT OF THERE.`},{who:Q,text:`…Understood, Commander.`}]}],Ry={phase2:[{who:Ny,text:`You have changed the approach. You never came in that low.`},{who:Q,text:`I learned it after.`},{who:Ny,text:`After what?`},{who:Q,text:`…`},{who:Ny,text:`Kuroki. The bay. The bay is the wrong shape. Those towers are not— when did they build those?`},{who:Z,text:`It is comparing what it sees against what it remembers. Do not answer that.`},{who:X,text:`Doctor, shut up.`},{who:Ny,text:`Aya. Aya, how long have I been out here?`}],phase3:[{who:Ny,text:`I have been counting. I counted the whole time.`},{who:Ny,text:`I got to four hundred and something and then I started again.`},{who:X,text:`Rei—`},{who:Ny,text:`Do not. I know what you are going to say and I do not want it yet.`},{who:Ny,text:`I want the shelters first. Tell me about the shelters.`},{who:$,text:`…Senpai, I am so sorry. I am so sorry, I did not know.`},{who:Ny,text:`Who is that? Kuroki, who IS that?`},{who:Q,text:`That is my wing. You would like her.`},{who:Ny,text:`…Then I have been gone a long time.`}]},zy=[{who:Z,text:`The seam is gone. Not sealed — gone. There is nothing there to reopen.`},{who:X,text:`Casualty report is zero. First one I have ever filed.`},{who:$,text:`Senpai. Are you… is he alright? He has not said anything.`},{who:X,text:`Give him a minute, Hinata.`},{who:Q,text:`…She asked about the shelters. Three years in there and that is what she asked.`},{who:X,text:`That is who she was. That is exactly who she was.`},{who:Q,text:`Yes. It was.`},{who:X,text:`Come home, Kuroki. That is not an order.`},{who:Q,text:`I know. I am coming anyway.`}],By=[{who:Z,text:`The tear is sealed — but the seam never fully closed.`},{who:Z,text:`Smaller fractures are opening across the districts. They will keep coming.`},{who:X,text:`Then we keep flying. …And you keep coming back. Every time.`},{who:Q,text:`That is the arrangement.`},{who:X,text:`That is the arrangement. Call it in when you see one.`}],Vy=[{who:X,text:`Another fracture, another contact. You know the drill by now.`},{who:Z,text:`Signature matches an earlier specimen. Stronger, though. Much stronger.`},{who:X,text:`Shelters are holding. Go buy them a little more time.`},{who:Q,text:`Same city. Same me. Should be over quickly.`},{who:X,text:`One of these days that mouth is going to get you killed.`},{who:Z,text:`Every one you put down slows the spread. Keep going.`}],Hy={cityDamage:[{who:X,text:`HEY! Stop that! You are destroying the city!`},{who:X,text:`KUROKI! That was a residential block!`},{who:X,text:`Do you have ANY idea how long that took to build?!`},{who:X,text:`We are DEFENDING Neo Tokyo. Defending! Say it with me!`},{who:Q,text:`It was in my way.`},{who:X,text:`Everything is in your way!`},{who:X,text:`Those were HOMES, Kuroki. People lived in those.`},{who:X,text:`Every block you drop is another hundred people at a ward door!`},{who:X,text:`The wards are filling up because of YOU, not the kaiju!`},{who:X,text:`Stop. Just— stop swinging at things that are not the target!`},{who:X,text:`That was a school! Tell me you did not just hit a school!`},{who:Q,text:`It was empty. They evacuated it on day one.`},{who:X,text:`That is not the POINT and you know it is not the point!`},{who:X,text:`I am watching the damage bill climb in real time.`},{who:X,text:`You have cost this city more than the last three kaiju combined.`},{who:$,text:`Senpai, maybe fight it in the park? There is a park right there!`},{who:Q,text:`The park is full of trees.`},{who:$,text:`Trees grow BACK!`},{who:Py,text:`Every building you drop is another week of my life. Just so you know.`},{who:X,text:`Kuroki, I have the reconstruction office on the other line and they are CRYING.`},{who:X,text:`One district. Give me ONE district you have not touched.`},{who:Q,text:`…I will get back to you on that.`}],heavyDestruction:[{who:X,text:`You are levelling the district faster than the kaiju is!`},{who:X,text:`I genuinely cannot tell which one of you I am supposed to be tracking!`},{who:Z,text:`For the record, I am logging all of this.`},{who:Q,text:`Log it under "necessary".`},{who:X,text:`I am logging it under KUROKI!`}],buildingDown:[{who:X,text:`That entire building just came down! Was that you?!`},{who:Q,text:`Structurally it was already unwell.`},{who:X,text:`It was FINE until you leaned on it!`},{who:Z,text:`Collapse logged. The reconstruction office has stopped replying to me.`}],planeDown:[{who:X,text:`THAT WAS A PASSENGER FLIGHT! Watch your fire!`},{who:Q,text:`…That one is on me.`},{who:X,text:`Yes it is! Check your targets!`}],lowHealth:[{who:X,text:`Your integrity is critical — break off! BREAK OFF!`},{who:X,text:`Kuroki, you are one hit from gone. Please. Fall back.`},{who:Q,text:`I have been worse.`},{who:X,text:`You have NOT been worse!`},{who:Z,text:`The frame will not survive another impact. I am begging you.`}],repaired:[{who:Z,text:`Good — that salvage is patching the frame nicely.`},{who:X,text:`Integrity climbing. …Thank you for actually listening for once.`},{who:Q,text:`Do not get used to it.`}],died:[{who:X,text:`KUROKI! …Answer me. Answer me right now.`},{who:Q,text:`…Still here. Mostly.`},{who:X,text:`Do not EVER do that again!`},{who:X,text:`I have sat through one silent channel already. I am not doing a second.`},{who:Z,text:`Emergency reconstruction complete. Half integrity — all I could manage.`}],bigCombo:[{who:X,text:`The whole command deck just went quiet watching you.`},{who:Q,text:`They should. I am magnificent.`},{who:X,text:`And there it is. Ruined it.`},{who:Z,text:`You are performing beyond the suit rated limits. Please continue.`}],weakPoint:[{who:Z,text:`Direct hit on the core! That is the weak point!`},{who:X,text:`Its readings just fell off a cliff — keep hitting that spot!`},{who:Q,text:`Already ahead of you.`}],bossHurt:[{who:X,text:`It is faltering — finish it!`},{who:Q,text:`Say please.`},{who:X,text:`FINISH IT!`}],bossPhase:[{who:X,text:`Its output just jumped. Whatever it was doing before, that was not all of it.`},{who:Z,text:`It was measuring you. Now it has finished measuring.`},{who:Q,text:`Good. I was getting bored.`},{who:X,text:`Pattern change — it is moving differently. Do not fight the old one.`},{who:Z,text:`That is not desperation. That is a second gear. Be careful.`},{who:X,text:`Kuroki, it just stopped holding back. Please read that as the warning it is.`},{who:$,text:`Whoa — it got FAST. Captain, did you see that?`},{who:Q,text:`I saw it.`},{who:Py,text:`It sped up. Wonderful. I could barely hit it at the old speed.`}],bossEnrage:[{who:X,text:`It is dying and it knows it. That makes it more dangerous, not less.`},{who:Z,text:`A cornered animal spends everything. Do not trade blows now.`},{who:Q,text:`Then I will not miss.`},{who:X,text:`Vitals critical — and it has stopped defending itself entirely. It is all attack now.`},{who:$,text:`It is throwing everything at you! Captain, break off, break off!`},{who:Q,text:`No. This is where it ends.`},{who:X,text:`Last quarter. Whatever it does next, it only gets to do once.`},{who:Py,text:`If it is going to explode, tell me BEFORE and not after.`}],incoming:[{who:X,text:`New signature breaking atmosphere. Stand by, Kuroki.`},{who:Z,text:`Something is coming down. Get off the open ground.`},{who:X,text:`Contact in seconds. Wherever you are standing, be somewhere better.`},{who:Q,text:`I am always somewhere better.`},{who:X,text:`Second signature. That was a short rest, I am sorry.`},{who:$,text:`Another one?! Captain, I am with you — right behind you!`},{who:Py,text:`Give me ten more seconds. Please. Ten.`},{who:X,text:`You do not have ten. Nobody has ten.`},{who:Z,text:`They are coming faster than they used to. That means something.`}],revenantAdapt:[{who:Z,text:`It is compensating. Every hit you land teaches it the shape of that weapon.`},{who:X,text:`Switch, Kuroki. Do not give it a pattern to read.`},{who:Z,text:`It learned that one. Use something it has not seen yet.`},{who:X,text:`It is doing what you taught HER to do. Stop repeating yourself!`},{who:$,text:`Senpai, it is reading you! Change it up!`},{who:Z,text:`Its plating is reconfiguring mid-fight. Remarkable. Also very bad.`}],reiPattern:[{who:X,text:`Kuroki. Kuroki, that is her approach. That is the pattern she flew.`},{who:Z,text:`It has abandoned ranged engagement entirely. That is not a system decision.`},{who:X,text:`It is not calculating any more. It is just… coming at you.`},{who:Q,text:`I know the pattern. I taught her half of it.`},{who:X,text:`And she taught you the other half. …Do not let that make you slow.`}],bossFar:[{who:X,text:`Target is a long way out. Follow the marker, I will keep it lit.`},{who:Q,text:`You always know where I am going.`},{who:X,text:`Someone has to. You certainly never do.`}],droneSwarm:[{who:X,text:`Multiple contacts converging — watch your back!`},{who:Z,text:`They are herding you. Do not let them box you in.`},{who:Q,text:`Let them come. Saves me the walk.`}],hinataBanter:[{who:$,text:`Senpai! Look! I got one! Did you see it?`},{who:Q,text:`I saw it.`},{who:$,text:`You did not even turn around!`},{who:$,text:`I am keeping score, senpai. You are only four ahead.`},{who:Q,text:`I am eleven ahead.`},{who:$,text:`Four! I am counting the drones!`},{who:$,text:`Left side is clear, I am holding it. Go be dramatic somewhere else.`},{who:X,text:`She is a better wingman than you deserve, Kuroki.`},{who:Q,text:`…I know.`}],hinataWorried:[{who:$,text:`Senpai, your armour is really low. Get behind the shield. GET BEHIND IT.`},{who:$,text:`I can take the hits! That is the whole point of me!`},{who:Q,text:`Not for you. Never for me.`},{who:$,text:`That is not how wingmen work!`}],shelterAttacked:[{who:X,text:`It is on a SHELTER, Kuroki! There are people under that!`},{who:X,text:`Get it off the ward! Get it off RIGHT NOW!`},{who:$,text:`Senpai, it is standing on the shelter! Go, I will cover the drones!`},{who:Q,text:`I see it. Moving.`}],shelterCritical:[{who:X,text:`The shelter is caving in! KUROKI!`},{who:X,text:`They cannot evacuate in time — you are the evacuation!`},{who:$,text:`It is going to break! SENPAI!`}],shelterFilling:[{who:X,text:`The wards are filling up fast. Where do you think these people are coming from?`},{who:Py,text:`I am extending the frames as fast as I can weld.`},{who:X,text:`Weld faster. Kuroki, STOP KNOCKING THINGS DOWN.`},{who:$,text:`There is a queue at the east ward door. A real queue.`},{who:X,text:`If a ward overflows we have nowhere to put them. Nowhere, Kuroki.`}],shelterOverfull:[{who:X,text:`…They could not get in. There was no room left.`},{who:Py,text:`I ran out of ward to build. I am sorry. I ran out.`},{who:Q,text:`That one is on me. All of it is on me.`}],shelterLost:[{who:X,text:`…The ward is gone. Kuroki. It is gone.`},{who:Q,text:`How many.`},{who:X,text:`Do not ask me that. Please do not ask me that.`}],idle:[{who:X,text:`Sensors are quiet. Check your armour while you can.`},{who:X,text:`The shelters keep asking about you. I keep telling them you are fine.`},{who:Q,text:`Am I fine?`},{who:X,text:`No. But they do not need to know that.`},{who:Z,text:`Reactor is steady. Whatever you are doing, keep doing it.`},{who:X,text:`It is strange, seeing the city this still.`},{who:Q,text:`…It is worth keeping. The city. That is all I meant.`},{who:X,text:`I know what you meant, Kuroki.`}]},Uy={GORGOSAUR:[{who:X,text:`Please do not let that thing near my apartment block! Quickly, Kuroki, beat it!`},{who:X,text:`It just ate a bus shelter. An entire bus shelter. Why?`},{who:Q,text:`Roughage.`},{who:X,text:`Look at the SIZE of those teeth. How is that even structurally possible?`},{who:Z,text:`Jaw pressure is off my scale. Do not let it close on you.`}],"MISSILE MAW":[{who:X,text:`It fires without aiming. It does not even LOOK. Who builds that?`},{who:Q,text:`Someone who does not pay for the ammunition.`},{who:X,text:`Two more volleys inbound — Kuroki, MOVE!`},{who:Z,text:`Fascinating reload cycle. Terrible for everyone underneath it.`}],"VOLT SERPENT":[{who:X,text:`Yuck. That worm is far too slimy for my liking.`},{who:Q,text:`You are describing it like a menu item.`},{who:X,text:`It is dripping on the ROAD, Kuroki! Someone has to clean that!`},{who:X,text:`It went under again — I hate it when it does that. I HATE it.`}],"IRON COLOSSUS":[{who:X,text:`Every step it takes registers on the seismographs. Every single one.`},{who:Q,text:`Big and slow. My favourite combination.`},{who:X,text:`It is slow until it is NOT. Stop standing in front of it!`},{who:Z,text:`The plating is bolted. Bolted! Somebody assembled this by hand.`}],"SKY REAVER":[{who:X,text:`It keeps circling my sector like it is choosing a table.`},{who:Q,text:`Tell it the kitchen is closed.`},{who:X,text:`Incoming dive — pull up, PULL UP!`},{who:X,text:`I do not like things that watch you before they attack.`}],"CRIMSON MANTIS":[{who:X,text:`Oh, I hate this one. Look at those arms. Look at them!`},{who:Q,text:`You said that about the worm too.`},{who:X,text:`The worm was slimy! This one is POINTY! Different problems!`},{who:Z,text:`Its reflexes exceed yours by a comfortable margin. Sorry.`}],"MAGMA GOLEM":[{who:X,text:`It is melting the tram lines. The tram lines, Kuroki!`},{who:Q,text:`I will buy the city new trams.`},{who:X,text:`With WHAT? You do not even do your paperwork!`},{who:Z,text:`Surface temperature is absurd. Do not touch it. Obviously.`}],"DEEP MAW":[{who:X,text:`I lost it on sensors again. I hate that. Keep moving, please keep moving.`},{who:Q,text:`Relax. I can feel it coming.`},{who:X,text:`You CANNOT feel it coming, you are guessing!`},{who:X,text:`Tremors under the eastern blocks — it is surfacing, brace!`}],"CINDER WYRM":[{who:X,text:`It is burning the market district. That is where I get my lunch!`},{who:Q,text:`Priorities, Aya.`},{who:X,text:`THAT IS A PRIORITY!`},{who:X,text:`Fire crews cannot get within two blocks of it. Put it out. Please.`}],"TIDE LEVIATHAN":[{who:X,text:`The whole bay is rising with it. It is dragging the sea inland.`},{who:Z,text:`Displacement readings like nothing on record. This is the source.`},{who:X,text:`Kuroki, this is the one. Whatever you have left, use it now.`},{who:Q,text:`I always have something left.`}]},Wy=[[{who:X,text:`You know you still fly exactly like you did in training.`},{who:Q,text:`Brilliantly?`},{who:X,text:`Recklessly. I wrote it in every single report I filed on you.`},{who:Q,text:`And they promoted me anyway. Devastating for you, that.`}],[{who:X,text:`I outranked you, you know. Before all this.`},{who:Q,text:`You outflew me too. Once.`},{who:X,text:`Twice.`},{who:Q,text:`…Twice.`}],[{who:Z,text:`Aya was in the seat before you, Kuroki. Did you know that?`},{who:X,text:`Doctor.`},{who:Z,text:`Best reflex scores the programme ever recorded. It is in the file.`},{who:X,text:`Doctor. Drop it.`}],[{who:Q,text:`Do you ever miss it? Flying.`},{who:X,text:`Every day.`},{who:Q,text:`Then why the command chair?`},{who:X,text:`Because somebody has to be on the other end of the radio.`},{who:X,text:`Nobody was on Rei's. Not really. Not in time.`}],[{who:X,text:`Rei used to fly the pattern you just pulled. Almost exactly.`},{who:Q,text:`I know. She taught it to me.`},{who:X,text:`…She taught it to me first. She taught me everything first.`},{who:Q,text:`She would. Older sisters are like that.`}],[{who:Q,text:`You never ask about that day.`},{who:X,text:`I was on comms that day, Kuroki. I do not need to ask.`},{who:X,text:`The last order on the recording was to clear the shelters. I heard it once. That was enough.`},{who:X,text:`I heard my sister go quiet. I do not need anybody to describe it to me.`}],[{who:Q,text:`I was lead. I called the turn. She followed it.`},{who:X,text:`I know exactly what you called. I was listening.`},{who:Q,text:`Then say it. Whatever it is you have not said for three years.`},{who:X,text:`…That I do not blame you. And that some mornings I do anyway.`},{who:X,text:`Both of those are true. I have stopped trying to fix it.`}],[{who:X,text:`You think I shout because you break things.`},{who:Q,text:`I break a LOT of things.`},{who:X,text:`I shout because the last time a signal went quiet on me it was my sister, and it stayed quiet.`},{who:Q,text:`…`},{who:X,text:`So keep talking out there. That is all I am asking.`}],[{who:Q,text:`Aya. If this one goes badly—`},{who:X,text:`No.`},{who:Q,text:`I am only saying—`},{who:X,text:`I said NO. You come back. You always come back. That is the arrangement.`},{who:Q,text:`…Understood, Commander.`}],[{who:X,text:`When this is over I am putting you back in front of a review board.`},{who:Q,text:`For what?`},{who:X,text:`Everything! Pick anything from the last month!`},{who:X,text:`…And then I am buying you a drink. Do not read into that.`},{who:Q,text:`Reading into it heavily.`}]],Gy=[[{who:$,text:`Aya says you flew with someone before me.`},{who:Q,text:`Aya talks too much.`},{who:$,text:`She said Rei was better than you. She smiled when she said it.`},{who:Q,text:`Rei was her sister. And my wingwoman.`},{who:$,text:`And your ex. That part was not in the flight report.`},{who:Q,text:`That part is not for the flight report.`}],[{who:$,text:`Senpai, why do you always put yourself between me and it?`},{who:Q,text:`Habit.`},{who:X,text:`It is not habit.`},{who:Q,text:`Aya.`},{who:X,text:`…It is not habit, Hinata.`}],[{who:$,text:`I read the report from three years ago. The whole thing.`},{who:Q,text:`Then you know I called the turn. And whose sister followed it.`},{who:$,text:`I know she followed it because she trusted you. Those are different sentences.`},{who:Q,text:`…`},{who:$,text:`I am going to keep following them too, by the way. Just so you know.`}]],Ky={arrival:[{who:Py,text:`KUROGANE rolling. Slowly. Everything about this is slow.`}],missed:[{who:Py,text:`…That was close. To something. Not the target.`},{who:X,text:`That was a BANK, Kotetsu!`},{who:Py,text:`The bank was between me and the kaiju. Physics.`},{who:Py,text:`In fairness nobody asked whether I could aim.`},{who:X,text:`I ASSUMED, Kotetsu! I assumed!`},{who:$,text:`Kotetsu that was my side! That was MY side!`},{who:Py,text:`Noted. Adjusting. Probably.`}],hit:[{who:Py,text:`Oh! That one connected. Nobody make a fuss.`},{who:$,text:`THAT WAS AMAZING! Do it again!`},{who:Py,text:`I would rather not press my luck.`}],mechanic:[{who:Py,text:`Reinforcing the east ward while you two argue. Do carry on.`},{who:Py,text:`I have extended the ward frames. They will hold more people now.`},{who:X,text:`How much more?`},{who:Py,text:`More than yesterday. Less than you would like.`},{who:Py,text:`If you all stopped flattening buildings I would have less to do.`}]},qy={damage:[{who:Fy,text:`Kuroki, I rebuilt that façade twelve seconds ago. Your restraint remains inspiring.`},{who:Fy,text:`Another building. Excellent. I was worried my work queue might become manageable.`},{who:Fy,text:`Try aiming at the monster, Kuroki. The architecture has not declared war on you.`},{who:Fy,text:`I am beginning to understand why Aya always sounds exhausted.`}],kotetsu:[{who:Fy,text:`Kotetsu, if you cannot hit the target, at least miss away from my construction site.`},{who:Fy,text:`My brother has turned incompetence into a weapons platform.`},{who:Py,text:`Good to hear your personality survived the launch, brother.`},{who:Fy,text:`Somebody in this family had to bring standards.`}],repair:[{who:Fy,text:`Ward integrity restored. You are welcome to preserve it this time.`},{who:Fy,text:`Housing block is open. Civilians are leaving the shelter in an orderly fashion — observe and learn.`}]},Jy=[[{who:$,text:`Aya, can I ask you something? About senpai.`},{who:X,text:`You can ask. He will not answer, but you can ask.`},{who:$,text:`Does he ever sleep?`},{who:X,text:`No. I have three years of logs proving it.`}],[{who:X,text:`Hinata. Your shield took forty percent that pass. Are you all right?`},{who:$,text:`Totally fine! That is what it is for!`},{who:X,text:`That is what he says. I do not like hearing it from you as well.`},{who:$,text:`…Sorry, Aya.`},{who:X,text:`Do not be sorry. Just be careful. One of you is enough.`}],[{who:$,text:`You shout at him a lot.`},{who:X,text:`He earns it a lot.`},{who:$,text:`You do not shout at me.`},{who:X,text:`…You listen the first time.`}],[{who:$,text:`Aya, when this is over, can I buy you lunch?`},{who:X,text:`Only if it is not in the market district. He levelled it.`},{who:Q,text:`That was the kaiju.`},{who:X,text:`That was HALF the kaiju!`}],[{who:X,text:`You are good at this, Hinata. I do not say that often.`},{who:$,text:`You do not say it EVER, Aya!`},{who:X,text:`Then treasure it.`},{who:Py,text:`She has never said it to me.`},{who:X,text:`You overslept.`}]],Yy=[{id:`strike`,objective:`Cut the marked block — hold A or click`,say:[{who:Z,text:`Frame is live. That block ahead is condemned and empty — put the saber through it.`}],cleared:[`WEAPON HOT`,`The saber cuts anything the city is made of.`],done:(e,t)=>t.wrecked-e.wrecked>=30,nudge:{who:Z,text:`Stand against it and attack, Kuroki. It will come apart.`}},{id:`fly`,objective:`Get airborne — hold jump to climb`,say:[{who:X,text:`Now get off the ground. Hold the jump — hold it, do not tap — and stay up. The things coming through the bay do not stay down here.`}],cleared:[`LIFT JETS NOMINAL`,`Altitude is the whole fight. Use it.`],done:(e,t)=>t.altitude>=26,nudge:{who:X,text:`Hold the jump down. It is a throttle, not a button.`}}],Xy=[{who:X,text:`Check done. Kuroki — sonar just lit up under the bay.`},{who:Z,text:`It is big. I am so sorry.`}],Zy=class{constructor(){W(this,`index`,0),W(this,`from`,null),W(this,`stepT`,0),W(this,`nudged`,0),W(this,`complete`,!1),W(this,`justCleared`,null),W(this,`pending`,null)}get step(){return this.complete?null:Yy[this.index]??null}update(e,t){if(this.justCleared=null,this.pending=null,this.complete)return;let n=Yy[this.index];if(!n){this.complete=!0,this.pending=Xy;return}if(this.from===null){this.from={...t},this.stepT=0,this.nudged=0,this.pending=n.say;return}if(this.stepT+=e,n.done(this.from,t)){this.justCleared=n.cleared,this.index++,this.from=null,this.index>=Yy.length&&(this.complete=!0,this.pending=Xy);return}this.nudged<2&&this.stepT>18+this.nudged*22&&n.nudge&&(this.nudged++,this.pending=[n.nudge])}},Qy=[{id:`saber`,icon:`⚔`,label:`SABER`},{id:`rifle`,icon:`🔫`,label:`RIFLE`},{id:`railgun`,icon:`⚡`,label:`RAILGUN`},{id:`vulcan`,icon:`💥`,label:`VULCAN`},{id:`flamer`,icon:`🔥`,label:`FLAMER`},{id:`aqua`,icon:`💧`,label:`AQUA`}],$y={story:{label:`STORY`,blurb:`For the campaign, not the challenge`,incoming:.55,tempo:.84,bossHp:.82},normal:{label:`NORMAL`,blurb:`The fight as it was designed`,incoming:1,tempo:1,bossHp:1},veteran:{label:`VETERAN`,blurb:`They hit harder and move sooner`,incoming:1.4,tempo:1.12,bossHp:1.18}},eb=`▓▒░#%&/\\|=+*<>`,tb=`./`,nb=class{constructor(){W(this,`commsQueue`,[]),W(this,`typed`,0),W(this,`bled`,!1),W(this,`bledT`,0),W(this,`holdT`,0),W(this,`commsOn`,!1),W(this,`isTouch`,!1),W(this,`cardOpen`,!1),W(this,`root`,void 0),W(this,`hpFill`,void 0),W(this,`bossWrap`,void 0),W(this,`bossName`,void 0),W(this,`bossFill`,void 0),W(this,`toastEl`,void 0),W(this,`vignette`,void 0),W(this,`chips`,{}),W(this,`toastTimer`,0),W(this,`hurry`,!1),W(this,`blips`,[]),W(this,`rangedLabel`,`RIFLE`),W(this,`meleeLabel`,`SABER`),W(this,`titleOpen`,!1),W(this,`suppressToasts`,!1),this.root=document.getElementById(`hud`),this.root.innerHTML=`
      <style>
        :root { --ui-cyan:#66e8f2; --ui-blue:#77bde8; --ui-ink:#050a12;
                --ui-panel:#07121ee8; --ui-line:#78e9f25c; --ui-warm:#ffd06a; }
        #hud { color:#eaf7ff; isolation:isolate; }
        #hud::after { content:''; position:absolute; inset:0; pointer-events:none; z-index:80;
          background:repeating-linear-gradient(180deg,transparent 0 3px,#bceeff08 4px);
          mix-blend-mode:soft-light; opacity:.28; }
        .hud-bar { position:absolute; left:24px; top:20px; width:260px; padding:10px 12px 11px;
                   background:linear-gradient(110deg,#071522e8,#0715228a 72%,transparent);
                   border-left:2px solid var(--ui-cyan); clip-path:polygon(0 0,92% 0,100% 35%,100% 100%,0 100%); }
        .hud-label { color:#cfe6ff; font-size:11px; letter-spacing:2px; margin-bottom:4px; text-shadow:0 1px 3px #000a; }
        .hud-track { height:10px; background:#000b; border:1px solid #7fdcff55; border-radius:2px; overflow:hidden; }
        .hud-fill { height:100%; background:linear-gradient(90deg,#26e0a8,#7fdcff); transition:width .15s; }
        .boss { position:absolute; top:20px; left:50%; transform:translateX(-50%); width:min(590px,58vw); display:none; text-align:center;
                padding:9px 22px 10px; background:linear-gradient(90deg,transparent,#080b14dd 15%,#080b14dd 85%,transparent); }
        .boss-name { color:#ffd0d0; font-size:14px; letter-spacing:6px; margin-bottom:5px; text-shadow:0 1px 4px #000; }
        .boss-state { min-height:14px; margin-top:5px; color:#ffb4c0; font-size:9px;
                      letter-spacing:3px; text-shadow:0 1px 3px #000; }
        .boss.open .boss-state { color:#7ff0ff; }
        .boss.enraged .boss-state { color:#ff786f; animation:openPulse .45s ease-in-out infinite alternate; }
        .boss-track { position:relative; height:12px; background:#0009; border:1px solid #ff5a5a66; border-radius:6px; overflow:hidden; }
        .boss-fill { height:100%; background:linear-gradient(90deg,#ff3b3b,#ff9a3b); transition:width .15s, background .25s; }
        /* the track itself reacts, so the fight state is readable even when
           the bar is nearly empty and there is no fill left to colour */
        .boss.enraged .boss-track { border-color:#ff3b5c; box-shadow:0 0 16px #ff3b5c66; }
        .boss.open .boss-track { border-color:#7ff0ff; box-shadow:0 0 20px #4de2ff88; }
        /* Sits on top of the track rather than below it — the objective line
           lives directly under the bar and cannot be pushed around. */
        .boss-open { display:none; position:absolute; inset:0; line-height:12px;
                     color:#eaffff; font-size:9px; letter-spacing:4px; font-weight:700;
                     text-shadow:0 0 6px #003a4a, 0 1px 2px #000;
                     animation:openPulse .5s ease-in-out infinite alternate; }
        .boss.open .boss-open { display:block; }
        @keyframes openPulse { from { opacity:.6; } to { opacity:1; } }
        /* Leave room for the control hint bottom-right (250px + its 24px
           margin, plus a gap). At 62vw the chip row reached under the hint on
           anything narrower than about 1000px and the two overlapped. */
        .chips { position:absolute; left:24px; bottom:18px; display:flex; gap:6px; flex-wrap:wrap;
                 max-width:min(calc(100vw - 320px), 760px); }
        .chip { padding:6px 10px; border-radius:2px; font-size:10px; letter-spacing:1.2px; color:#eaf6ff;
                background:linear-gradient(110deg,#081625e8,#081625a8); border:1px solid #537b9a88;
                border-left:2px solid #7fdcff; text-shadow:0 1px 2px #000; box-shadow:0 5px 16px #0005; }
        .chip.locked { opacity:.35; filter:grayscale(1); }
        .chip b { color:#7fdcff; }
        .toast { position:absolute; top:31%; left:50%; transform:translate(-50%,-50%); text-align:center;
                 opacity:0; transition:opacity .3s; padding:16px 34px;
                 background:linear-gradient(90deg,transparent,#07131fdd 18%,#07131fdd 82%,transparent); }
        /* Fluid: at a fixed 34px with 8px tracking a 23-character title needs
           ~740px, so below ~800px wide it wrapped to four lines across the
           middle of the fight. */
        /* width:max-content, or an absolute box at left:50% shrink-wraps to
           half the viewport and wraps long before it has to */
        .toast { width:max-content; max-width:92vw; box-sizing:border-box; }
        .toast h1 { color:#fff; font-size:clamp(17px, 3.1vw, 34px); letter-spacing:clamp(2px, 0.62vw, 8px);
                    margin:0; white-space:nowrap; text-shadow:0 0 18px #39e6e0, 0 2px 4px #000; }
        .toast p { color:#bfe9ff; font-size:clamp(11px, 1.3vw, 14px); letter-spacing:clamp(1px, 0.25vw, 3px); margin:8px 0 0; text-shadow:0 1px 3px #000; }
        /* phones: one line no longer fits the longest titles, so let them
           wrap rather than run off the edge of the screen */
        @media (max-width:600px) {
          .toast { padding:12px 16px; }
          .toast h1 { white-space:normal; font-size:16px; letter-spacing:2px; line-height:1.25; }
        }
        .cross { position:absolute; left:50%; top:50%; width:6px; height:6px; margin:-3px; border-radius:50%;
                 background:#7fdcffcc; box-shadow:0 0 6px #39e6e0; }
        .target-lock { position:absolute; width:68px; height:68px; margin:-34px; display:none;
                       pointer-events:none; border:2px solid #ff6680; border-radius:50%;
                       box-shadow:0 0 15px #ff4d6a88, inset 0 0 12px #ff4d6a33;
                       transition:left .06s linear,top .06s linear,border-color .12s,box-shadow .12s;
                       animation:lockSpin 5s linear infinite; }
        .target-lock::before,.target-lock::after { content:''; position:absolute; background:#ff8da0; }
        .target-lock::before { width:86px; height:2px; left:-11px; top:31px; }
        .target-lock::after { width:2px; height:86px; left:31px; top:-11px; }
        .target-lock .target-data { position:absolute; top:72px; left:50%; transform:translateX(-50%);
                                   white-space:nowrap; color:#ffc1cb; font-size:9px; letter-spacing:2px;
                                   text-shadow:0 1px 4px #000; animation:lockSpinReverse 5s linear infinite; }
        .target-lock.evade { border-color:#ffcf4f; box-shadow:0 0 22px #ff8a2f; }
        .target-lock.evade::before,.target-lock.evade::after { background:#ffcf4f; }
        .target-lock.open { border-color:#58f4ff; box-shadow:0 0 25px #39e6e0; }
        .target-lock.open::before,.target-lock.open::after { background:#58f4ff; }
        @keyframes lockSpin { to { transform:rotate(360deg); } }
        @keyframes lockSpinReverse { to { transform:translateX(-50%) rotate(-360deg); } }
        .critical-state { position:absolute; inset:0; pointer-events:none; opacity:0;
                          box-shadow:inset 0 0 120px 24px #d5072d99;
                          background:radial-gradient(circle,transparent 54%,#8d001733 100%);
                          transition:opacity .3s; }
        .critical-state.on { animation:criticalPulse 1.05s ease-in-out infinite; }
        .critical-label { position:absolute; left:24px; top:43px; color:#ff8b9e; font-size:9px;
                          letter-spacing:3px; opacity:0; text-shadow:0 0 8px #ff2049; }
        .critical-label.on { opacity:1; animation:criticalText .7s ease-in-out infinite alternate; }
        @keyframes criticalPulse { 0%,100% { opacity:.24; } 50% { opacity:.62; } }
        @keyframes criticalText { to { color:#fff; } }
        .evade-flash { position:absolute; left:50%; top:42%; transform:translate(-50%,-50%);
                       color:#eaffff; font-size:28px; font-weight:800; letter-spacing:9px;
                       text-shadow:0 0 18px #39e6e0,0 2px 5px #000; opacity:0; pointer-events:none; }
        @keyframes perfectEvade { 0% { opacity:0; transform:translate(-50%,-40%) scale(.7); }
                                  20%,65% { opacity:1; transform:translate(-50%,-50%) scale(1); }
                                  100% { opacity:0; transform:translate(-50%,-70%) scale(1.08); } }
        .vig { position:absolute; inset:0; box-shadow:inset 0 0 140px #ff2020; opacity:0; transition:opacity .4s; }
        .impact-flash { position:absolute; inset:0; pointer-events:none; opacity:0;
                        background:radial-gradient(circle at center,transparent 42%,#ffcf7a33 70%,#ff713366 100%);
                        mix-blend-mode:screen; }
        .impact-flash.weak {
          background:radial-gradient(circle at center,transparent 32%,#fff3a855 62%,#39e6e099 100%);
        }
        @keyframes impact-hit {
          0% { opacity:.95; transform:scale(1.035); }
          100% { opacity:0; transform:scale(1); }
        }
        .boss-intro { position:absolute; inset:0; display:flex; flex-direction:column;
                      align-items:center; justify-content:center; pointer-events:none; opacity:0;
                      background:linear-gradient(180deg,transparent 20%,#02050acc 46%,#02050acc 58%,transparent 82%); }
        .boss-intro.show { animation:boss-reveal 3s ease-in-out both; }
        .boss-intro .threat { color:#ff6f61; font-size:12px; letter-spacing:9px; }
        .boss-intro .name { color:#fff; font-size:clamp(34px,6vw,76px); font-weight:800;
                            letter-spacing:12px; margin:8px 0; text-shadow:0 0 28px #ff3b3baa; }
        .boss-intro .subtitle { color:#ffd4c7; font-size:13px; letter-spacing:3px; max-width:760px; text-align:center; }
        @keyframes boss-reveal {
          0% { opacity:0; transform:scale(1.08); }
          14%,72% { opacity:1; transform:scale(1); }
          100% { opacity:0; transform:scale(.98); }
        }
        .start { position:absolute; inset:0; background:linear-gradient(90deg,#02050bea 0%,#07101a99 49%,#02050bd9 100%),
                 linear-gradient(180deg,#02050a66,transparent 40%,#02050ad9),
                 url('${tb}title-screen.png') center/cover no-repeat; display:flex; flex-direction:column;
                 align-items:center; justify-content:center; pointer-events:auto; cursor:pointer; overflow:hidden;
                 /* over the combat HUD, under the DEBUG button and story cards */
                 z-index:34; }
        .start::before { content:''; position:absolute; inset:18px; border:1px solid #7fdcff25; pointer-events:none;
                         clip-path:polygon(0 0,19% 0,19% 1px,81% 1px,81% 0,100% 0,100% 100%,81% 100%,81% calc(100% - 1px),19% calc(100% - 1px),19% 100%,0 100%); }
        .start-shell { position:relative; display:flex; flex-direction:column; align-items:center; padding:44px 72px 36px;
                       background:radial-gradient(ellipse at center,#071521c7,transparent 70%); }
        .start-eyebrow { color:#7fdcff; font-size:10px; letter-spacing:8px; margin-bottom:13px; }
        .start h1 { color:#fff; font-size:clamp(44px,6vw,74px); letter-spacing:clamp(10px,1.6vw,22px); margin:0 0 6px;
                    text-shadow:0 0 30px #39e6e0,0 3px 18px #000; font-weight:700; }
        .start h2 { color:#ff4fa3; font-size:15px; letter-spacing:8px; margin:0 0 34px; font-weight:400; }
        .start .keys { color:#b6cde0; font-size:12px; line-height:2.05; letter-spacing:1.2px; text-align:center;
                       padding:12px 22px; border-top:1px solid #7fdcff33; border-bottom:1px solid #7fdcff33; }
        .start .keys b { color:#7fdcff; }
        .start .go.resume { border-color:#ffd86a; color:#ffe9b0; box-shadow:0 0 26px #ffd86a33; margin-top:30px; }
        .start .go.resume:hover { background:#3a3213; }
        /* Pushed well clear of CONTINUE — these two sat close enough that a
           slightly low click on the resume button started a new run instead,
           which wipes the checkpoint. */
        .start .go + .go { margin-top:42px; font-size:12px; opacity:.75; letter-spacing:3px; }
        .start .go { margin-top:30px; color:#fff; font-size:13px; letter-spacing:5px; border:1px solid #69eff5;
                     padding:12px 34px; border-radius:2px; background:#071725cc; animation:pulse 1.6s infinite; }
        .start-footer { position:absolute; left:32px; right:32px; bottom:24px; display:flex; justify-content:space-between;
                        color:#7393aa; font-size:9px; letter-spacing:3px; }
        @keyframes pulse { 50% { box-shadow:0 0 22px #39e6e088; } }
        .hint { position:absolute; right:24px; bottom:18px; width:250px; color:#8fb4d8cc; font-size:10.5px;
                letter-spacing:.6px; text-align:right; line-height:1.8; text-shadow:0 1px 2px #000; }
        /* persistent objective, so the player always knows the current goal */
        .obj { position:absolute; top:76px; left:50%; transform:translateX(-50%); text-align:center;
               background:#0a1626bb; border:1px solid #7fdcff55; border-radius:20px; padding:6px 18px;
               color:#eaf6ff; font-size:12px; letter-spacing:2.5px; text-shadow:0 1px 3px #000;
               white-space:nowrap; }
        .obj b { color:#ffcf4f; }
        /* radio traffic from Command — speaker tag + typed-out line */
        .comms { position:absolute; left:50%; bottom:94px; transform:translateX(-50%);
                 width:min(720px, 76vw); background:linear-gradient(110deg,#06121ff5,#071522df); border:1px solid #39e6e088;
                 border-left:3px solid #39e6e0; border-radius:2px; padding:10px 16px 12px;
                 box-shadow:0 10px 34px #000b; display:none; clip-path:polygon(0 0,96% 0,100% 24%,100% 100%,0 100%); }
        .comms.show { display:block; }
        .comms-row { display:flex; align-items:center; gap:16px; }
        .comms-avatar { width:72px; height:72px; flex:0 0 72px; object-fit:cover; object-position:center;
                         border:1px solid #7fdcffaa; border-radius:2px; box-shadow:0 0 14px #39e6e044; }
        .comms-copy { min-width:0; flex:1; }
        .comms-who { color:#39e6e0; font-size:11px; letter-spacing:3px; margin-bottom:6px; }
        /* the pilot's own replies read back warm, so the exchange is legible */
        .comms.self { border-color:#ffcf4f88; border-left-color:#ffcf4f; }
        .comms.self .comms-who { color:#ffcf4f; }
        /* A transmission coming out of the seam. Rei's channel is three years
           dead, so it reads as something being pulled through rather than
           spoken: violet, unstable, and never quite locked. */
        .comms.bled { border-color:#8a5cff88; box-shadow:0 0 30px #6a2fbf44, inset 0 0 40px #2a0f4566; }
        .comms.bled .comms-who { color:#c79bff; }
        .comms.bled .comms-who::after { content:' · SIGNAL UNVERIFIED'; color:#8a5cff88; letter-spacing:2px; }
        .comms.bled .comms-text { color:#e8dbff; text-shadow:0 0 10px #8a5cff66; }
        .comms.bled .comms-avatar { filter:grayscale(.75) contrast(1.15) brightness(.72); }
        .comms.bled .comms-next { color:#c79bffaa; }
        /* a slow band of interference crawling down the panel */
        .comms.bled::after { content:''; position:absolute; inset:0; pointer-events:none; border-radius:inherit;
          background:linear-gradient(180deg, transparent 0%, #b078ff22 46%, #ffffff18 50%, #b078ff22 54%, transparent 100%);
          background-size:100% 260%; animation:bleed 3.4s linear infinite; }
        @keyframes bleed { from { background-position:0 -130%; } to { background-position:0 130%; } }
        .comms-text { color:#e8f4ff; font-size:16px; line-height:1.6; letter-spacing:.4px;
                      min-height:2.8em; }
        .comms-next { position:absolute; right:14px; bottom:8px; color:#7fdcff99;
                      font-size:10px; letter-spacing:2px; }
        /* On touch the bottom of the screen belongs to the joystick and the
           action buttons, so radio traffic moves up under the objective bar
           and stops short of the radar rather than hiding behind controls. */
        .tc-on .comms { left:10px; right:134px; bottom:auto; top:116px;
                        width:auto; transform:none; padding:10px 14px 12px; }
        .tc-on .comms-avatar { width:52px; height:52px; flex-basis:52px; }
        .tc-on .comms-text { font-size:13px; min-height:2.2em; }
        .tc-on .comms-who { font-size:9.5px; letter-spacing:2px; }
        /* The panel above already keeps radio traffic clear of the pad. It
           also has to be a tap target, because touch has no Enter key to
           hurry the radio with. */
        .tc-on .comms { pointer-events:auto; cursor:pointer; }
        .tc-on .comms-next { right:12px; bottom:6px; font-size:8.5px; letter-spacing:2px; }
        /* touch already has its own WEAPON button on the pad — the desktop
           dial would only collide with the radar */
        /* The phone top band has to hold five things in the space the desktop
           gives to two, so it is laid out as explicit rows rather than left
           to overlap: integrity and score share row one, the boss bar takes
           row two full width, the objective row three, radar below that. */
        .tc-on .hud-bar { left:10px; top:6px; width:118px; }
        .tc-on .hud-label { font-size:8px; letter-spacing:1.2px; margin-bottom:2px; }
        .tc-on .hud-track { height:8px; border-radius:4px; }
        /* Wave and score share one line so the block stays short enough to
           clear the boss bar; the combo drops below so a long "x9 COMBO"
           cannot widen the row into the integrity bar on the far side. */
        .tc-on .scorebox { left:auto; right:10px; top:6px; text-align:right; }
        .tc-on .score-wave { display:inline; font-size:9px; letter-spacing:1.5px; margin-right:5px; }
        .tc-on .score-val { display:inline; font-size:17px; line-height:1; }
        .tc-on .score-combo { display:block; font-size:11px; height:auto; line-height:1.25; }
        .tc-on .boss { width:92vw; top:44px; }
        .tc-on .boss-name { font-size:10px; letter-spacing:3px; margin-bottom:3px; }
        .tc-on .obj { top:84px; font-size:10px; letter-spacing:1.5px; padding:4px 12px;
                      max-width:74vw; overflow:hidden; text-overflow:ellipsis; }
        /* a smaller dial on touch, so dialogue has room beside it */
        .tc-on .minimap { width:112px; height:112px; right:10px; top:112px; }
        /* The boss reveal is a full-screen overlay and was never scaled for a
           phone: at clamp(34px,6vw,76px) with 12px letter-spacing, a name like
           TIDE LEVIATHAN is ~450px wide on a 390px screen, so it ran off both
           edges and sat on top of the objective and the radio panel. */
        /* Only appears below 25% integrity, which is why the layout audit
           never caught it: at its desktop position it lands straight on the
           boss name. Tucked under the compacted integrity bar instead. */
        .tc-on .critical-label { left:10px; top:32px; font-size:7.5px; letter-spacing:.8px; }
        .tc-on .boss-intro { padding:0 16px; }
        .tc-on .boss-intro .threat { font-size:9px; letter-spacing:clamp(2px,1.4vw,6px); }
        .tc-on .boss-intro .name { font-size:clamp(19px,6.4vw,34px);
                                   letter-spacing:clamp(1px,1vw,5px); margin:5px 0;
                                   max-width:100%; overflow-wrap:anywhere; }
        .tc-on .boss-intro .subtitle { font-size:10.5px; letter-spacing:1.4px;
                                       max-width:100%; line-height:1.5; }
        /* Landscape phones are short and wide. Everything moves up and the
           radio narrows so it clears the radar — these have to come after the
           portrait .tc-on rules or equal specificity lets those win. */
        @media (orientation:landscape) and (max-height:520px) {
          /* the top band is one row in landscape: integrity left, score right,
             boss between them — so it has to be narrow enough to fit */
          .tc-on .boss { top:8px; width:min(440px, 44vw); }
          .tc-on .boss-name { font-size:9px; margin-bottom:2px; }
          .tc-on .obj { top:58px; }
          .tc-on .minimap { width:104px; height:104px; top:58px; }
          .tc-on .comms { top:86px; right:164px; }
          .tc-on .comms-avatar { width:40px; height:40px; flex-basis:40px; }
          .tc-on .comms-text { font-size:12px; min-height:1.9em; }
        }
        .tc-on .mm-label { font-size:8px; bottom:2px; }
        @media (max-width:600px) { .comms { width:calc(100vw - 30px); bottom:96px; padding:9px 12px 12px; }
          .comms-avatar { width:44px; height:44px; flex-basis:44px; } .comms-text { font-size:13px; }
          .comms-who { font-size:9px; letter-spacing:2px; } }
        /* full-screen story card for the prologue / chapter titles / ending */
        .card { position:absolute; inset:0; background:
                linear-gradient(90deg,#02050bf2,#06101be8 50%,#02050bf2),
                radial-gradient(circle at 50% 45%,#12304755,transparent 48%); display:none;
                flex-direction:column; align-items:center; justify-content:center;
                pointer-events:auto; z-index:40; text-align:center; padding:0 8vw; }
        .card.show { display:flex; }
        .card::before,.card::after { content:''; position:absolute; left:7vw; right:7vw; height:1px;
                                     background:linear-gradient(90deg,transparent,#65e9f277,transparent); }
        .card::before { top:18%; } .card::after { bottom:18%; }
        .card .ch { color:#39e6e0; font-size:13px; letter-spacing:8px; margin-bottom:10px; }
        /* a loss should not read like a chapter break */
        .card.over { background:#120608; }
        .card.over .ch { color:#ff6b7f; }
        .card.over h1 { color:#ffd9df; text-shadow:0 0 26px #ff4d6aaa; }
        .card.over .go { border-color:#ff6b7faa; background:#2a0d13aa;
                         animation:overGlow 1.7s ease-in-out infinite; }
        @keyframes overGlow {
          0%,100% { color:#ffc2cc; text-shadow:0 0 8px #ff4d6a99;
                    box-shadow:0 0 14px #ff4d6a44; border-color:#ff6b7f66; }
          50%     { color:#ffffff; text-shadow:0 0 14px #ff8fa3,0 0 30px #ff4d6acc;
                    box-shadow:0 0 34px #ff4d6a99,0 0 62px #ff4d6a44; border-color:#ff9bb0cc; }
        }
        .card h1 { color:#fff; font-size:clamp(26px,5vw,46px); letter-spacing:10px; margin:0 0 26px;
                   text-shadow:0 0 26px #39e6e0aa; }
        .card .body { color:#cfe3f5; font-size:15px; line-height:2; letter-spacing:1px;
                      max-width:640px; }
        .card.epilogue { background:linear-gradient(180deg,#071426ee,#102333e8 58%,#d68b5255),
                         url('${tb}title-screen.png') center/cover no-repeat; }
        .card.epilogue .ch { color:#ffd582; }
        .card.epilogue h1 { text-shadow:0 0 30px #ffd58288; }
        .card.epilogue .body { color:#f3eadc; }
        /* the continue prompt should glow enough to read as the way out */
        .card .go { margin-top:36px; color:#d6f7ff; font-size:13px; letter-spacing:5px;
                    padding:10px 26px; border:1px solid #39e6e0aa; border-radius:4px;
                    background:#0a2029aa; animation:goGlow 1.7s ease-in-out infinite; }
        @keyframes goGlow {
          0%, 100% { color:#bfeef7;
                     text-shadow:0 0 8px #39e6e0aa;
                     box-shadow:0 0 14px #39e6e044, inset 0 0 12px #39e6e015;
                     border-color:#39e6e066; }
          50%      { color:#ffffff;
                     text-shadow:0 0 14px #7ffcff, 0 0 30px #39e6e0cc;
                     box-shadow:0 0 34px #39e6e099, 0 0 62px #39e6e044, inset 0 0 18px #39e6e033;
                     border-color:#7ffcffcc; }
        }
        .minimap { position:absolute; right:24px; top:142px; width:154px; height:154px;
                   border-radius:50%; background:radial-gradient(circle,#071624e8,#030912e8); border:1px solid #7fdcff77;
                   overflow:hidden; box-shadow:0 8px 26px #0009,0 0 0 6px #07111b88; }
        .mm-dot { position:absolute; border-radius:50%; transform:translate(-50%,-50%); }
        .mm-me { width:9px; height:9px; background:#7fdcff; box-shadow:0 0 8px #39e6e0;
                 left:50%; top:50%; }
        /* the view wedge never moves — up is always where you are looking */
        .mm-cone { position:absolute; left:50%; top:50%; width:0; height:0;
                   border-left:26px solid transparent; border-right:26px solid transparent;
                   border-bottom:74px solid #7fdcff1c;
                   margin-left:-26px; margin-top:-74px; }
        .mm-ring { position:absolute; left:50%; top:50%; border-radius:50%;
                   border:1px solid #7fdcff22; transform:translate(-50%,-50%); }
        .mm-fwd { position:absolute; left:50%; top:6px; transform:translateX(-50%);
                  color:#7fdcff; font-size:9px; letter-spacing:2px; font-weight:700; }
        /* compass ring turns with your heading so world north stays true */
        .mm-compass { position:absolute; inset:0; }
        .mm-card { position:absolute; left:50%; top:50%; width:0; height:0;
                   color:#ffcf4f; font-size:10px; font-weight:700; letter-spacing:1px; }
        .mm-card span { position:absolute; transform:translate(-50%,-50%); }
        .mm-label { position:absolute; left:0; right:0; bottom:4px; text-align:center;
                    color:#8fb4d8; font-size:9px; letter-spacing:2px; }
        /* off-screen boss pointer that hugs the edge of the view */
        .bossarrow { position:absolute; left:50%; top:50%; width:0; height:0; display:none;
                     border-left:15px solid transparent; border-right:15px solid transparent;
                     border-bottom:30px solid #ff5a7a; filter:drop-shadow(0 0 8px #ff5a7a);
                     transform-origin:50% 50%; }
        .bossdist { position:absolute; color:#ff9bb0; font-size:12px; font-weight:700;
                    letter-spacing:1px; text-shadow:0 1px 4px #000; display:none;
                    transform:translate(-50%,-50%); }
        .pause { position:absolute; inset:0; background:radial-gradient(circle at center,#102238ed,#03060bf5 65%); display:none; flex-direction:column;
                 align-items:center; justify-content:center; pointer-events:auto; z-index:30; }
        .pause.open { display:flex; }
        .pause h1 { color:#fff; font-size:40px; letter-spacing:12px; margin:0 0 4px; text-shadow:0 0 26px #39e6e0; }
        .pause .stats { color:#9fc4e8; font-size:13px; letter-spacing:3px; margin-bottom:26px; }
        .pause .stats b { color:#7fdcff; }
        .pbtn { color:#fff; font-size:13px; letter-spacing:4px; border:1px solid #39e6e0; background:#0a1626;
                padding:11px 34px; border-radius:2px; margin:5px; cursor:pointer; min-width:240px; text-align:center; }
        .pbtn:hover { background:#12283f; box-shadow:0 0 18px #39e6e055; }
        .pkeys { margin-top:24px; color:#8fb4d8; font-size:11.5px; letter-spacing:1px; line-height:2;
                 text-align:center; max-width:520px; }
        .pkeys b { color:#7fdcff; }
        .settings { width:min(660px,88vw); margin:12px 0 4px; padding:16px 20px;
                    border:1px solid #456d8a; border-radius:2px; background:linear-gradient(135deg,#081522ee,#07101acc); }
        .settings-title { color:#7fdcff; font-size:10px; letter-spacing:4px; margin-bottom:10px; text-align:center; }
        .settings-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px 20px; }
        .difficulty { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-bottom:14px; }
        .difficulty.gfx { grid-template-columns:repeat(2,1fr); }
        .diff { display:flex; flex-direction:column; gap:3px; padding:8px 6px; cursor:pointer;
                border:1px solid #31516d; border-radius:8px; background:#0a1622; font:inherit; text-align:center; }
        .diff-name { color:#b9d6ed; font-size:11px; letter-spacing:3px; }
        .diff-blurb { color:#6f92b3; font-size:9px; letter-spacing:.5px; line-height:1.4; }
        .diff:hover { border-color:#4d7ea6; }
        .diff.on { border-color:#39e6e0; background:#0d2733; box-shadow:0 0 18px #39e6e033; }
        .diff.on .diff-name { color:#7fdcff; }
        .setting { display:grid; grid-template-columns:110px 1fr 34px; align-items:center; gap:8px;
                   color:#b9d6ed; font-size:10px; letter-spacing:1px; }
        .setting input[type=range] { width:100%; accent-color:#39e6e0; }
        .setting output { color:#7fdcff; text-align:right; }
        .setting.toggle { grid-template-columns:1fr auto; cursor:pointer; }
        .setting.toggle input { accent-color:#39e6e0; }
        .hc-on .boss-track, .hc-on .hud-track { border-color:#fff; }
        .hc-on .hud-label, .hc-on .hint { color:#fff; text-shadow:0 1px 4px #000,0 0 4px #000; }
        .subtitles-off #comms { display:none !important; }
        .reduced-motion *, .reduced-motion *::before, .reduced-motion *::after {
          animation-duration:.001ms !important; animation-iteration-count:1 !important; transition-duration:.001ms !important;
        }
        .shield-flash { position:absolute; inset:0; pointer-events:none; opacity:0;
                        border:5px solid #67e8ff; box-shadow:inset 0 0 90px #31cfff88; }
        .shield-flash.on { animation:shieldHit .32s ease-out both; }
        @keyframes shieldHit { 0%{opacity:.9;transform:scale(.985)} 100%{opacity:0;transform:scale(1)} }
        /* three blurbs side by side at phone width wrap to four lines each and
           push the sliders off the panel; the labels alone still read */
        @media(max-width:650px){ .diff-blurb{display:none} .diff{padding:10px 4px}
                                 .settings-grid{grid-template-columns:1fr}.settings{max-height:42vh;overflow:auto}.pkeys{display:none} }
        .perf { position:absolute; right:14px; bottom:14px; display:none; pointer-events:none;
                font:11px/1.55 ui-monospace,Menlo,monospace; color:#9fe8c4; white-space:pre;
                text-shadow:0 1px 3px #000; letter-spacing:.5px; }
        .perf.on { display:block; }
        .perf b { color:#ffd06a; font-weight:400; }
        .scorebox { position:absolute; left:36px; top:84px; }
        .score-wave { color:#ffd0a0; font-size:12px; letter-spacing:3px; text-shadow:0 1px 3px #000; }
        .score-val { color:#fff; font-size:32px; font-weight:700; letter-spacing:2px; line-height:1.1;
                     text-shadow:0 0 12px #39e6e0aa, 0 2px 4px #000; font-variant-numeric:tabular-nums; }
        .score-combo { color:#ffcf4f; font-size:20px; font-weight:700; letter-spacing:1px; height:24px;
                       text-shadow:0 0 12px #ff8a2f, 0 2px 3px #000; transition:transform .1s; }
        .dmgpop { position:absolute; left:50%; top:38%; transform:translateX(-50%); color:#fff3a0;
                  font-size:30px; font-weight:800; text-shadow:0 0 10px #ff8a2f,0 2px 4px #000; opacity:0;
                  pointer-events:none; }
        @keyframes dmgpop { 0%{opacity:1;transform:translate(-50%,0) scale(1.1)} 100%{opacity:0;transform:translate(-50%,-40px) scale(.8)} }
        /* development tool: only revealed when bindChapterDebug is called,
           which now happens solely under ?debug */
        .debug-btn { display:none; position:absolute; right:24px; top:326px; pointer-events:auto; cursor:pointer; z-index:35;
                     color:#ffd86a; background:#17150dcc; border:1px solid #ffd86a99;
                     border-radius:4px; padding:7px 10px; font-size:9px; letter-spacing:2px; }
        .debug-btn:hover { background:#3a3213; box-shadow:0 0 14px #ffd86a55; }
        /* The radar occupies right:24 top:150 through 318. Both this and the
           debug button were sitting inside that box and drawing over it. They
           now use the gap above it that the old weapon button left behind. */
        .dash-action { display:block; position:absolute; right:24px; top:74px; width:74px; height:42px;
                       pointer-events:auto; cursor:pointer; z-index:18; border-radius:5px;
                       border:1px solid #58c8ff; color:#eaffff; background:#09233ddd;
                       font-size:10px; letter-spacing:2px; box-shadow:0 0 15px #168cff44; }
        .dash-action.ready { display:block; }
        .dash-action:active { background:#168cff; transform:scale(.96); }
        .tc-on .dash-action { display:none !important; }
        .debug-panel { position:absolute; right:108px; top:326px; width:250px; padding:12px;
                       display:none; pointer-events:auto; z-index:36; background:#080d16f2;
                       border:1px solid #ffd86a88; border-radius:6px; box-shadow:0 8px 28px #000b; }
        .debug-panel.open { display:block; }
        .debug-title { color:#ffd86a; font-size:10px; letter-spacing:3px; margin-bottom:9px; }
        .debug-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:6px; }
        .debug-ch { cursor:pointer; color:#eaf6ff; background:#111d2c; border:1px solid #3a5a7a;
                    border-radius:3px; padding:7px 5px; font-size:9px; letter-spacing:1px; }
        .debug-ch:hover { border-color:#ffd86a; color:#ffd86a; }
        .hint { opacity:.58; transition:opacity .2s; }
        .hint:hover { opacity:1; }
        @media(max-width:720px) {
          .start-shell { padding:28px 18px; width:calc(100% - 36px); }
          .start h2 { font-size:10px; letter-spacing:4px; text-align:center; }
          .start-footer { display:none; }
          .card h1 { letter-spacing:5px; }
        }
                       color:#bfe9ff; font-size:13px; letter-spacing:4px; text-shadow:0 1px 3px #000; }
      </style>
      <div class="hud-bar">
        <div class="hud-label">MECHA INTEGRITY</div>
        <div class="hud-track"><div class="hud-fill" id="hpfill" style="width:100%"></div></div>
      </div>
      <div class="scorebox">
        <div class="score-wave" id="score-wave">WAVE 0</div>
        <div class="score-val" id="score-val">0</div>
        <div class="score-combo" id="score-combo"></div>
      </div>
      <div class="dmgpop" id="dmgpop"></div>
      <div class="obj" id="obj">OBJECTIVE · <b>Explore Neo Tokyo</b></div>
      <div class="boss" id="boss">
        <div class="boss-name" id="bossname"></div>
        <div class="boss-track">
          <div class="boss-fill" id="bossfill" style="width:100%"></div>
          <div class="boss-open">OPENING · STRIKE THE CORE</div>
        </div>
        <div class="boss-state" id="boss-state"></div>
      </div>
      <div class="chips">
        <div class="chip" id="chip-weapon"><b>A</b> SABER · <b>E</b> RIFLE · <b>1-6</b> to switch</div>
        <div class="chip" id="chip-boots"><b>SPACE (hold)</b> ROCKET BOOTS</div>
        <div class="chip locked" id="chip-nova"><b>Q</b> NOVA — ???</div>
        <div class="chip locked" id="chip-blades">CRIMSON EDGE — ???</div>
        <div class="chip" id="chip-power" style="display:none"></div>
      </div>
      <div class="perf" id="perf"></div>
      <div class="toast" id="toast"><h1 id="toast-h"></h1><p id="toast-p"></p></div>
      <div class="impact-flash" id="impact-flash"></div>
      <div class="critical-state" id="critical-state"></div>
      <div class="critical-label" id="critical-label">⚠ INTEGRITY CRITICAL</div>
      <div class="evade-flash" id="evade-flash">PERFECT EVADE</div>
      <div class="target-lock" id="target-lock"><div class="target-data" id="target-data"></div></div>
      <div class="boss-intro" id="boss-intro">
        <div class="threat" id="boss-intro-threat">HOSTILE SIGNATURE</div>
        <div class="name" id="boss-intro-name"></div>
        <div class="subtitle" id="boss-intro-sub"></div>
      </div>
      <div class="cross"></div>
      <button class="debug-btn" id="debug-btn" type="button">DEBUG</button>
      <button class="dash-action ready" id="dash-action" type="button"><b>SHIFT</b> DODGE</button>
      <div class="debug-panel" id="debug-panel">
        <div class="debug-title">JUMP TO CHAPTER</div>
        <div class="debug-grid" id="debug-grid"></div>
      </div>
      <div class="minimap" id="minimap">
        <div class="mm-ring" style="width:56px;height:56px"></div>
        <div class="mm-ring" style="width:112px;height:112px"></div>
        <div class="mm-cone"></div>
        <div class="mm-compass" id="mm-compass">
          <div class="mm-card" id="mm-n"><span>N</span></div>
          <div class="mm-card" id="mm-e"><span>E</span></div>
          <div class="mm-card" id="mm-s"><span>S</span></div>
          <div class="mm-card" id="mm-w"><span>W</span></div>
        </div>
        <div class="mm-dot mm-me"></div>
        <div class="mm-fwd">▲ FWD</div>
        <div class="mm-label">RADAR</div>
      </div>
      <div class="bossarrow" id="bossarrow"></div>
      <div class="bossdist" id="bossdist"></div>
      <div class="comms" id="comms">
        <div class="comms-row">
          <img class="comms-avatar" id="comms-avatar" src="${tb}portraits/aya-command.png" alt="" />
          <div class="comms-copy"><div class="comms-who" id="comms-who"></div>
          <div class="comms-text" id="comms-text"></div></div>
        </div>
        <div class="comms-next" id="comms-next">ENTER ▸ SKIP</div>
      </div>
      <div class="card" id="card">
        <div class="ch" id="card-ch"></div>
        <h1 id="card-title"></h1>
        <div class="body" id="card-body"></div>
        <div class="go">CLICK TO CONTINUE</div>
      </div>
      <div class="vig" id="vig"></div>
      <div class="shield-flash" id="shield-flash"></div>
      <div class="pause" id="pause">
        <h1>PAUSED</h1>
        <div class="stats" id="pause-stats"></div>
        <div class="pbtn" id="p-resume">RESUME</div>
        <div class="pbtn" id="p-restart">RESTART RUN</div>
        <div class="settings">
          <div class="settings-title">SYSTEM CONFIGURATION</div>
          <div class="difficulty" id="set-difficulty">
            ${Object.keys($y).map(e=>`<button type="button" class="diff" data-diff="${e}">
                 <span class="diff-name">${$y[e].label}</span>
                 <span class="diff-blurb">${$y[e].blurb}</span>
               </button>`).join(``)}
          </div>
          <div class="difficulty gfx" id="set-graphics">
            <button type="button" class="diff" data-gfx="high">
              <span class="diff-name">GRAPHICS · HIGH</span>
              <span class="diff-blurb">Shadows, bloom, tone mapping</span>
            </button>
            <button type="button" class="diff" data-gfx="low">
              <span class="diff-name">GRAPHICS · LOW</span>
              <span class="diff-blurb">For phones and older GPUs</span>
            </button>
          </div>
          <div class="settings-grid">
            <label class="setting">MUSIC <input id="set-music" type="range" min="0" max="100"/><output id="out-music"></output></label>
            <label class="setting">EFFECTS <input id="set-effects" type="range" min="0" max="100"/><output id="out-effects"></output></label>
            <label class="setting">CAMERA SHAKE <input id="set-shake" type="range" min="0" max="100"/><output id="out-shake"></output></label>
            <label class="setting">LOOK SPEED <input id="set-sensitivity" type="range" min="40" max="160"/><output id="out-sensitivity"></output></label>
            <label class="setting toggle">SUBTITLES <input id="set-subtitles" type="checkbox"/></label>
            <label class="setting toggle">HIGH CONTRAST <input id="set-contrast" type="checkbox"/></label>
            <label class="setting toggle">REDUCED MOTION <input id="set-motion" type="checkbox"/></label>
          </div>
        </div>
        <div class="pkeys">
          <b>ARROWS / WASD</b> move &nbsp; <b>SHIFT</b> tap dodge / hold run &nbsp; <b>SPACE</b> jump / fly<br/>
          <b>A</b> or <b>click</b> saber &nbsp; <b>E (hold)</b> ranged &nbsp; <b>1-6</b> switch &nbsp; <b>Q</b> nova pulse<br/>
          <b>L</b> or <b>middle-click</b> lock on &nbsp; <b>ESC</b> pause
        </div>
      </div>
      <div class="hint">ARROWS / WASD move · SHIFT tap = DODGE, hold = run · SPACE rise · X descend<br/>A / click attack · E ranged · Q nova · 1-6 weapon · L lock-on</div>
    `,this.hpFill=document.getElementById(`hpfill`),this.bossWrap=document.getElementById(`boss`),this.bossName=document.getElementById(`bossname`),this.bossFill=document.getElementById(`bossfill`),this.toastEl=document.getElementById(`toast`),this.vignette=document.getElementById(`vig`),this.chips={boots:document.getElementById(`chip-boots`),nova:document.getElementById(`chip-nova`),blades:document.getElementById(`chip-blades`)}}bindDash(e){document.getElementById(`dash-action`).addEventListener(`click`,t=>{t.stopPropagation(),e()})}unlockDash(){let e=document.getElementById(`dash-action`);e.classList.add(`ready`),e.innerHTML=`<b>SHIFT</b> DODGE+`}setRangedSlot(e){this.rangedLabel=e,this.paintWeaponChip()}unlockWeapon(e){}setScore(e,t){document.getElementById(`score-val`).textContent=e.toLocaleString();let n=document.getElementById(`score-combo`);n.textContent=t>1?`×`+t+` COMBO`:``,n.style.transform=t>1?`scale(1.15)`:`scale(1)`,setTimeout(()=>n.style.transform=`scale(1)`,90)}resetUnlocks(){document.getElementById(`dash-action`).innerHTML=`<b>SHIFT</b> DODGE`;let e={nova:`<b>Q</b> NOVA — ???`,blades:`CRIMSON EDGE — ???`};for(let t of Object.keys(e)){let n=this.chips[t];n&&(n.classList.add(`locked`),n.innerHTML=e[t],n.style.borderColor=``)}let t=this.chips.boots;t&&(t.classList.remove(`locked`),t.innerHTML=`<b>SPACE (hold)</b> ROCKET BOOTS`,t.style.borderColor=``);let n=document.getElementById(`chip-power`);n.style.display=`none`}setPaused(e,t){document.getElementById(`pause`).classList.toggle(`open`,e),e&&t&&(document.getElementById(`pause-stats`).innerHTML=`SCORE <b>${t.score.toLocaleString()}</b> &nbsp;·&nbsp; WAVE <b>${t.wave}</b> &nbsp;·&nbsp; LOSSES <b>${t.deaths}</b>`)}bindPause(e,t){document.getElementById(`p-resume`).addEventListener(`click`,e),document.getElementById(`p-restart`).addEventListener(`click`,t)}bindSettings(e,t){let n=[[`music`,`music`,100],[`effects`,`effects`,100],[`shake`,`shake`,100],[`sensitivity`,`sensitivity`,100]],r=()=>{for(let[t,r,i]of n){let n=document.getElementById(`set-`+r);e[t]=Number(n.value)/i,document.getElementById(`out-`+r).textContent=Math.round(Number(n.value))+`%`}e.subtitles=document.getElementById(`set-subtitles`).checked,e.highContrast=document.getElementById(`set-contrast`).checked,e.reducedMotion=document.getElementById(`set-motion`).checked,this.root.classList.toggle(`subtitles-off`,!e.subtitles),this.root.classList.toggle(`hc-on`,e.highContrast),this.root.classList.toggle(`reduced-motion`,e.reducedMotion),t({...e})};for(let[t,i,a]of n){let n=document.getElementById(`set-`+i);n.value=String(Math.round(e[t]*a)),n.addEventListener(`input`,r)}document.getElementById(`set-subtitles`).checked=e.subtitles,document.getElementById(`set-contrast`).checked=e.highContrast,document.getElementById(`set-motion`).checked=e.reducedMotion;for(let e of[`set-subtitles`,`set-contrast`,`set-motion`])document.getElementById(e).addEventListener(`change`,r);let i=Array.from(document.querySelectorAll(`#set-difficulty .diff`)),a=()=>{for(let t of i)t.classList.toggle(`on`,t.dataset.diff===e.difficulty)};for(let t of i)t.addEventListener(`click`,n=>{n.stopPropagation(),e.difficulty=t.dataset.diff,a(),r()});a();let o=Array.from(document.querySelectorAll(`#set-graphics .diff`)),s=()=>{for(let t of o)t.classList.toggle(`on`,t.dataset.gfx===e.graphics)};for(let t of o)t.addEventListener(`click`,n=>{n.stopPropagation(),e.graphics=t.dataset.gfx,s(),r()});s(),r()}bindChapterDebug(e,t){let n=document.getElementById(`debug-panel`),r=document.getElementById(`debug-btn`);r.style.display=`block`;let i=document.getElementById(`debug-grid`);i.innerHTML=e.map((e,t)=>`<button class="debug-ch" type="button" data-ch="${t}">CH ${e.no}<br/>${e.title}</button>`).join(``),r.addEventListener(`click`,e=>{e.stopPropagation(),n.classList.toggle(`open`)}),i.querySelectorAll(`.debug-ch`).forEach(e=>{e.addEventListener(`click`,r=>{r.stopPropagation(),n.classList.remove(`open`),t(Number(e.dataset.ch))})})}say(e){this.commsQueue.push(...e)}sayNow(e){this.commsQueue.length=Math.min(this.commsQueue.length,+!!this.commsOn),this.commsOn&&(this.hurry=!0),this.commsQueue.push(...e)}skipLine(){let e=this.commsQueue[0];if(e&&this.commsOn){if(this.typed<e.text.length){this.typed=e.text.length,document.getElementById(`comms-text`).textContent=e.text,this.holdT=.35;return}this.commsQueue.shift(),this.commsOn=!1,this.typed=0,this.holdT=0,this.commsQueue.length===0&&document.getElementById(`comms`).classList.remove(`show`)}}get busy(){return this.commsQueue.length>0}closeCard(){document.getElementById(`card`).classList.remove(`show`),this.cardOpen=!1}clearComms(){this.hurry=!1,this.commsQueue.length=0,this.typed=0,this.holdT=0,this.commsOn=!1,this.bled=!1;let e=document.getElementById(`comms`);e.classList.remove(`show`),e.classList.remove(`bled`)}updateComms(e){let t=document.getElementById(`comms`);if(!this.commsOn){if(this.commsQueue.length===0)return;this.commsOn=!0,this.typed=0,this.holdT=0;let e=this.commsQueue[0],n=document.getElementById(`comms-avatar`),r=e.who.includes(`KUROSAWA`)?`dr-kurosawa`:e.who.includes(`KUROKI`)?`kuroki-pilot`:e.who.includes(`HINATA`)?`hinata-pilot`:e.who.includes(`JOTETSU`)?`jotetsu-engineer`:e.who.includes(`KOTETSU`)?`kotetsu-support`:e.who.includes(`REI`)?`rei-memorial`:`aya-command`;n.onerror=()=>{n.style.display=`none`},n.style.display=``,n.src=`${tb}portraits/${r}.png`,n.alt=e.who,document.getElementById(`comms-who`).textContent=e.who,document.getElementById(`comms-text`).textContent=``,t.classList.toggle(`self`,e.who.includes(`KUROKI`)),this.bled=e.who.includes(`REI`),t.classList.toggle(`bled`,this.bled),t.classList.add(`show`)}let n=this.commsQueue[0];if(!n){this.commsOn=!1,t.classList.remove(`show`);return}if(this.typed<n.text.length){if(this.bled){this.bledT-=e,this.bledT<=0&&(this.bledT=.03+Math.random()*.17,this.typed+=2+Math.floor(Math.random()*8));let t=Math.min(n.text.length,Math.floor(this.typed)),r=n.text.slice(0,Math.max(0,t-2)),i=n.text.slice(Math.max(0,t-2),t).split(``).map(e=>e===` `||Math.random()<.5?e:eb[Math.floor(Math.random()*14)]).join(``);document.getElementById(`comms-text`).textContent=r+i}else this.typed+=e*46,document.getElementById(`comms-text`).textContent=n.text.slice(0,Math.floor(this.typed));this.holdT=1.1+n.text.length*.028}else this.hurry&&(this.holdT=Math.min(this.holdT,.5)),this.holdT-=e,this.holdT<=0&&(this.hurry=!1,this.commsQueue.shift(),this.commsOn=!1,this.commsQueue.length===0&&t.classList.remove(`show`))}showGameOver(e,t,n){let r=document.getElementById(`card`);return r.classList.remove(`epilogue`),document.getElementById(`card-ch`).textContent=e,document.getElementById(`card-title`).textContent=t,document.getElementById(`card-body`).innerHTML=n+`<br/><br/><span style="color:#ff9bb0">CAMPAIGN OVER</span>`,document.querySelector(`.card .go`).textContent=this.isTouch?`TAP TO RESTART FROM CHAPTER 1`:`PRESS SPACE TO RESTART FROM CHAPTER 1`,r.classList.add(`show`,`over`),this.cardOpen=!0,new Promise(e=>{let t=()=>{r.removeEventListener(`click`,t),window.removeEventListener(`keydown`,n,!0),r.classList.remove(`show`,`over`),this.cardOpen=!1,e()},n=e=>{e.code!==`Space`&&e.code!==`Enter`||(e.preventDefault(),t())};r.addEventListener(`click`,t),window.addEventListener(`keydown`,n,!0)})}showCard(e,t,n){let r=document.getElementById(`card`);return r.classList.toggle(`epilogue`,e.toUpperCase().includes(`EPILOGUE`)),document.getElementById(`card-ch`).textContent=e,document.getElementById(`card-title`).textContent=t,document.getElementById(`card-body`).innerHTML=n,document.querySelector(`.card .go`).textContent=this.isTouch?`TAP TO CONTINUE`:`PRESS SPACE TO CONTINUE`,r.classList.add(`show`),this.cardOpen=!0,new Promise(e=>{let t=()=>{r.removeEventListener(`click`,t),window.removeEventListener(`keydown`,n,!0),r.classList.remove(`show`,`epilogue`),this.cardOpen=!1,e()},n=e=>{e.code!==`Space`&&e.code!==`Enter`&&e.code!==`Escape`||(e.preventDefault(),t())};r.addEventListener(`click`,t),window.addEventListener(`keydown`,n,!0)})}setRadar(e,t,n){let r=document.getElementById(`minimap`),i=r.clientWidth||168,a=i/2,o=i*.46;for(;this.blips.length<e.length;){let e=document.createElement(`div`);e.className=`mm-dot`,r.appendChild(e),this.blips.push(e)}for(let t=0;t<this.blips.length;t++){let r=this.blips[t],i=e[t];if(!i){r.style.display=`none`;continue}let s=Math.hypot(i.dx,i.dz),c=s>n?n/s:1,l=a+i.dx/n*o*c,u=a+i.dz/n*o*c,d=i.kind===`boss`,f=i.kind===`shelter`||i.kind===`shelterHit`,p=d?13:f?11:i.kind===`pickup`?7:8;r.style.display=`block`,r.style.left=l+`px`,r.style.top=u+`px`,r.style.width=p+`px`,r.style.height=p+`px`,r.style.borderRadius=f?`2px`:`50%`,r.style.background=d?`#ff5a52`:i.kind===`shelterHit`?`#ff4d4d`:i.kind===`shelter`||i.kind===`pickup`?`#5cf2a0`:`#ffb454`,r.style.boxShadow=d?`0 0 10px #ff5a52`:i.kind===`shelterHit`?`0 0 12px #ff4d4d`:`none`,r.style.opacity=s>n?`0.65`:`1`}let s=[[`mm-n`,0],[`mm-e`,Math.PI/2],[`mm-s`,Math.PI],[`mm-w`,-Math.PI/2]];for(let[e,n]of s){let r=t+n,i=document.getElementById(e);i.style.left=a+a*.83*Math.sin(r)+`px`,i.style.top=a-a*.83*Math.cos(r)+`px`}}setBossPointer(e,t=0){let n=document.getElementById(`bossarrow`),r=document.getElementById(`bossdist`);if(e===null){n.style.display=`none`,r.style.display=`none`;return}let i=window.innerWidth*.36,a=window.innerHeight*.34,o=window.innerWidth/2+Math.sin(e)*i,s=window.innerHeight/2-Math.cos(e)*a;n.style.display=`block`,n.style.left=o+`px`,n.style.top=s+`px`,n.style.transform=`translate(-50%,-50%) rotate(${e+Math.PI}rad)`,r.style.display=`block`,r.style.left=o+`px`,r.style.top=s+34+`px`,r.textContent=Math.round(t)+`m`}setObjective(e){document.getElementById(`obj`).innerHTML=`OBJECTIVE · <b>`+e+`</b>`}togglePerf(){return document.getElementById(`perf`).classList.toggle(`on`)}get perfOn(){return document.getElementById(`perf`).classList.contains(`on`)}setPerf(e){document.getElementById(`perf`).innerHTML=e}setWave(e){document.getElementById(`score-wave`).textContent=`WAVE `+e}setLockOn(e){let t=document.querySelector(`.cross`);t.style.background=e?`#ff5a7a`:`#7fdcffcc`,t.style.boxShadow=e?`0 0 10px #ff5a7a, 0 0 0 8px #ff5a7a33`:`0 0 6px #39e6e0`,t.style.transform=e?`scale(1.6)`:`scale(1)`}popDamage(e,t=!1){let n=document.getElementById(`dmgpop`);n.textContent=t?`-`+Math.round(e)+`!`:`-`+Math.round(e),n.style.color=t?`#7ff0ff`:``,n.style.textShadow=t?`0 0 18px #4de2ff`:``,n.style.animation=`none`,n.offsetWidth,n.style.animation=t?`dmgpop .75s ease-out`:`dmgpop .6s ease-out`}impactFeedback(e,t=1){let n=document.getElementById(`impact-flash`);n.classList.toggle(`weak`,e),n.style.animation=`none`,n.offsetWidth,n.style.animation=`impact-hit ${Math.max(.12,.2+t*.05)}s ease-out`}showBossIntro(e,t){let n=document.getElementById(`boss-intro`);document.getElementById(`boss-intro-name`).textContent=e,document.getElementById(`boss-intro-sub`).textContent=t,n.classList.remove(`show`),n.offsetWidth,n.classList.add(`show`)}paintWeaponChip(){let e=document.getElementById(`chip-weapon`);e&&(e.innerHTML=`<b>A</b> ${this.meleeLabel} · <b>E</b> ${this.rangedLabel} · <b>1-6</b> to switch`)}setWeapon(e,t){let n=Qy.find(t=>t.id===e);this.meleeLabel=t??n.label,this.paintWeaponChip()}showStart(e,t=!1,n){if(this.isTouch=t,t){document.getElementById(`comms-next`).textContent=`TAP ▸ SKIP`;let e=document.getElementById(`comms`),t=e=>{e.preventDefault(),e.stopPropagation(),this.skipLine()};e.addEventListener(`touchstart`,t,{passive:!1}),e.addEventListener(`click`,t)}let r=document.createElement(`div`);r.className=`start`,r.innerHTML=`
      <div class="start-shell">
        <div class="start-eyebrow">N.T.D.F. PRIORITY DEPLOYMENT</div>
        <h1>MECHA CITY</h1>
        <h2>NEO TOKYO · TERRA-ARMOR DEPLOYMENT</h2>
        <div class="keys">
          ${t?`<b>D-PAD / LEFT SIDE</b> move &nbsp; <b>RIGHT SIDE</b> drag to look around<br/>
         <b>SABER / RIFLE</b> attack &nbsp; <b>JUMP (hold)</b> fly with rocket boots<br/>`:`<b>ARROW KEYS / WASD</b> move &nbsp; <b>SHIFT</b> boost &nbsp; <b>SPACE</b> jump<br/>
         <b>A / LEFT CLICK</b> attack &nbsp; <b>E (hold)</b> charge the rifle<br/>`}
          Everything breaks. Civilians cannot be hurt — but they will run.<br/>
          Hunt the monsters. Every victory evolves Terra-Armor.
        </div>
        ${n?`<div class="go resume" id="go-resume">CONTINUE · CHAPTER ${n.chapter} — ${n.title}</div>`:``}
        <div class="go" id="go-new">${n?`START A NEW RUN`:`${t?`TAP`:`CLICK`} TO DEPLOY`}</div>
      </div>
      <div class="start-footer"><span>TA-01 · SYSTEM READY</span><span>NEO TOKYO DEFENCE FORCE</span></div>
    `,this.titleOpen=!0;let i=t=>{if(!this.titleOpen){window.removeEventListener(`keydown`,i,!0);return}t.code!==`Space`&&t.code!==`Enter`||(t.preventDefault(),t.stopImmediatePropagation(),a(n?n.onResume:e))};window.addEventListener(`keydown`,i,!0);let a=e=>{window.removeEventListener(`keydown`,i,!0),this.dismissStart(),e()};n?(r.querySelector(`#go-resume`).addEventListener(`click`,e=>{e.stopPropagation(),a(n.onResume)}),r.querySelector(`#go-new`).addEventListener(`click`,t=>{t.stopPropagation(),a(e)})):r.addEventListener(`click`,()=>a(e)),this.root.appendChild(r)}dismissStart(){this.titleOpen=!1,this.root.querySelector(`.start`)?.remove()}setHP(e){this.hpFill.style.width=Math.max(0,e*100)+`%`,this.hpFill.style.background=e<.3?`linear-gradient(90deg,#ff3b3b,#ff9a3b)`:`linear-gradient(90deg,#26e0a8,#7fdcff)`;let t=e>0&&e<=.25;document.getElementById(`critical-state`).classList.toggle(`on`,t),document.getElementById(`critical-label`).classList.toggle(`on`,t)}setTargetLock(e,t=0,n=0,r=0,i=`track`){let a=document.getElementById(`target-lock`);a.style.display=e?`block`:`none`,e&&(a.style.left=t+`px`,a.style.top=n+`px`,a.classList.toggle(`evade`,i===`evade`),a.classList.toggle(`open`,i===`open`),document.getElementById(`target-data`).textContent=i===`open`?`PUNISH · ${Math.round(r)}m`:i===`evade`?`EVADE · ${Math.round(r)}m`:`LOCK · ${Math.round(r)}m`)}perfectEvade(){let e=document.getElementById(`evade-flash`);e.style.animation=`none`,e.offsetWidth,e.style.animation=`perfectEvade 1.05s ease-out`}showBoss(e){this.bossWrap.style.display=`block`,this.bossName.textContent=`⚠ `+e+` ⚠`}setBossHP(e,t=1,n=!1){this.bossFill.style.width=Math.max(0,e*100)+`%`,this.bossFill.style.background=n?`linear-gradient(90deg,#7ff0ff,#4de2ff)`:t===3?`linear-gradient(90deg,#ff3b5c,#ff8a3d)`:t===2?`linear-gradient(90deg,#ff7a3d,#ffc44f)`:`linear-gradient(90deg,#ff4d6a,#ff9bb0)`,this.bossWrap.classList.toggle(`open`,n),this.bossWrap.classList.toggle(`enraged`,!n&&t===3),document.getElementById(`boss-state`).textContent=n?`CORE EXPOSED · COUNTERATTACK`:t===3?`PHASE III · ENRAGED`:t===2?`PHASE II · ESCALATING`:`PHASE I · ENGAGED`}hideBoss(){this.bossWrap.style.display=`none`}toast(e,t,n=3.5){this.suppressToasts||(document.getElementById(`toast-h`).textContent=e,document.getElementById(`toast-p`).textContent=t,this.toastEl.style.opacity=`1`,this.toastTimer=n)}unlock(e,t){let n=this.chips[e];n&&(n.classList.remove(`locked`),n.innerHTML=t,n.style.borderColor=`#39e6e0`)}setPowerLevel(e){let t=document.getElementById(`chip-power`);t.style.display=`block`,t.style.borderColor=`#f6b1d5`,t.innerHTML=`<b>PWR</b> Lv ${e}`}damageFlash(){this.vignette.style.opacity=`1`,setTimeout(()=>this.vignette.style.opacity=`0`,250)}shieldFlash(){let e=document.getElementById(`shield-flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}update(e){this.updateComms(e),this.toastTimer>0&&(this.toastTimer-=e,this.toastTimer<=0&&(this.toastEl.style.opacity=`0`))}};function rb(){return new URLSearchParams(location.search).has(`touch`)?!0:window.matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0}var ib=52,ab=class{constructor(e,t){W(this,`cb`,void 0),W(this,`moveX`,0),W(this,`moveZ`,0),W(this,`jump`,!1),W(this,`boost`,!1),W(this,`beam`,!1),W(this,`layer`,void 0),W(this,`stickBase`,void 0),W(this,`stickKnob`,void 0),W(this,`moveId`,null),W(this,`lookId`,null),W(this,`moveOrigin`,{x:0,y:0}),W(this,`lookLast`,{x:0,y:0}),W(this,`beamBtn`,void 0),W(this,`novaBtn`,void 0),this.cb=t,this.layer=document.createElement(`div`),this.layer.innerHTML=`
      <style>
        .tc-layer { position:absolute; inset:0; pointer-events:auto; touch-action:none;
                    font-family:inherit; user-select:none; -webkit-user-select:none; }
        .tc-stick { position:absolute; width:${ib*2}px; height:${ib*2}px; border-radius:50%;
                    border:2px solid #7fdcff66; background:#0a162655; display:none;
                    transform:translate(-50%,-50%); pointer-events:none; }
        .tc-knob { position:absolute; width:44px; height:44px; border-radius:50%;
                   background:#7fdcffbb; box-shadow:0 0 12px #39e6e088;
                   transform:translate(-50%,-50%); pointer-events:none; display:none; }
        /* Thumb-shaped pad rather than a column. The old 2-wide stack ran
           310px up the screen — over a third of a phone — which put the
           abilities out of reach. Attack sits in the corner where the thumb
           rests; movement is one reach away; abilities are a strip on top.
           Rounded rectangles rather than circles: they carry a word legibly
           at this size, and they tile without the wasted gaps discs leave. */
        .tc-btns { position:absolute; right:calc(10px + env(safe-area-inset-right));
                   bottom:calc(14px + env(safe-area-inset-bottom)); display:grid;
                   grid-template-columns:70px 70px 92px;
                   grid-template-rows:44px 48px 58px;
                   grid-template-areas:
                     ".     nova  beam"
                     "dash  .     boost"
                     ".     jump  attack";
                   gap:7px; }
        .tc-btn { border-radius:13px; border:1px solid #4d76a0;
                  background:linear-gradient(180deg,#12263bd9,#0a1626e6);
                  color:#dfeeff; font-size:11px; font-weight:600; letter-spacing:1.2px;
                  display:flex; align-items:center; justify-content:center; text-align:center;
                  line-height:1.1; text-shadow:0 1px 2px #000a; touch-action:none;
                  box-shadow:0 1px 0 #ffffff14 inset, 0 2px 6px #0006; }
        /* situational abilities read quieter than the things used every second */
        .tc-btn.minor { font-size:9.5px; letter-spacing:1px; color:#a9c8e4;
                        border-color:#31536f; background:linear-gradient(180deg,#0e1e2fc4,#0a1626cc); }
        #tc-nova { grid-area:nova; } #tc-beam { grid-area:beam; }
        #tc-boost { grid-area:boost; } #tc-dash { grid-area:dash; }
        #tc-jump { grid-area:jump; } #tc-attack { grid-area:attack; }
        /* the primary action reads as the primary action */
        .tc-btn.big { border-color:#4fe6e0; color:#eaffff; font-size:12.5px; letter-spacing:1.6px;
                      background:linear-gradient(180deg,#12414ce0,#0a2630e6);
                      box-shadow:0 0 18px #39e6e03d, 0 1px 0 #ffffff1f inset, 0 2px 8px #0007; }
        .tc-btn.held { background:linear-gradient(180deg,#2ea9b0,#1d7f8a); border-color:#7ff5ef;
                       color:#f2ffff; box-shadow:0 0 22px #39e6e077; }
        .tc-btn.hidden { visibility:hidden; }
        .tc-btn.cycling { border-color:#ffd06a; color:#fff3d0; box-shadow:0 0 18px #ffd06a66; }
        /* the swipe hint only matters once there is more than one weapon */
        .tc-btn.multi::after { content:'▲'; position:absolute; top:2px; right:5px;
                               font-size:7px; color:#7fdcff99; }
        #tc-attack { position:relative; }
        /* Landscape phones are short. The portrait pad would take well over
           half the height, so it flattens into two rows and the abilities
           tuck in beside the movement keys instead of above them. */
        @media (orientation:landscape) and (max-height:520px) {
          .tc-btns { grid-template-columns:44px 48px 48px 64px;
                     grid-template-rows:44px 60px;
                     grid-template-areas:
                       ".    .     nova  beam"
                       "dash boost jump  attack";
                     gap:7px; bottom:calc(10px + env(safe-area-inset-bottom)); }
          .tc-btn { font-size:9px; }
          .tc-btn.big { font-size:10px; }
          /* The fixed desktop debug button otherwise intercepts Saber taps
             at phone heights. Use the vacant cells above Dodge and Boost. */
          .tc-on .debug-btn { top:auto; right:calc(150px + env(safe-area-inset-right));
                              bottom:calc(85px + env(safe-area-inset-bottom)); }
          .tc-on .debug-panel { top:10px; right:10px; max-height:calc(100vh - 48px); overflow:auto; }
        }
        /* hint ring showing where the movement stick lives until first touch */
        .tc-hint { position:absolute; left:calc(64px + env(safe-area-inset-left));
                   bottom:calc(120px + env(safe-area-inset-bottom)); width:96px; height:96px;
                   margin:-48px 0 0 -48px; border-radius:50%; border:2px dashed #7fdcff33;
                   display:flex; align-items:center; justify-content:center;
                   color:#7fdcff66; font-size:10px; letter-spacing:1px; pointer-events:none; }
        .tc-hint.gone { display:none; }
        /* declutter the desktop HUD while touch controls are active */
        .tc-on .hint { display:none !important; }
        .tc-on .chips { display:none !important; }
        /* The title screen was laid out for a desktop width and ran off the
           side of a phone — the subtitle alone is 34 characters and clipped
           at both edges. Everything here scales with the viewport instead. */
        .tc-on .start { padding:0 18px; text-align:center; }
        .tc-on .start h1 { font-size:clamp(22px,8.5vw,34px) !important;
                           letter-spacing:clamp(3px,1.6vw,8px) !important; margin-bottom:4px !important; }
        .tc-on .start h2 { font-size:clamp(8px,2.7vw,12px) !important;
                           letter-spacing:clamp(1px,.9vw,4px) !important; margin-bottom:20px !important;
                           max-width:100%; }
        .tc-on .start .keys { font-size:clamp(9.5px,3vw,12px) !important; line-height:1.85;
                              padding:0; max-width:100%; }
        .tc-on .start .go { font-size:clamp(11px,3.2vw,14px); padding:12px 20px;
                            letter-spacing:clamp(2px,1vw,4px); max-width:calc(100vw - 44px); }
      </style>
      <div class="tc-stick" id="tc-stick"><div class="tc-knob" id="tc-knob"></div></div>
      <div class="tc-hint" id="tc-hint">DRAG<br/>TO MOVE</div>
      <div class="tc-btns">
        <div class="tc-btn minor hidden" id="tc-nova">NOVA</div>
        <div class="tc-btn minor" id="tc-beam">RIFLE</div>
        <div class="tc-btn" id="tc-dash">DODGE</div>
        <div class="tc-btn" id="tc-boost">BOOST</div>
        <div class="tc-btn" id="tc-jump">JUMP</div>
        <div class="tc-btn big" id="tc-attack">ATTACK</div>
      </div>
    `,this.layer.className=`tc-layer`,e.classList.add(`tc-on`),e.appendChild(this.layer),this.stickBase=this.layer.querySelector(`#tc-stick`),this.stickKnob=this.layer.querySelector(`#tc-knob`),this.beamBtn=this.layer.querySelector(`#tc-beam`),this.novaBtn=this.layer.querySelector(`#tc-nova`),this.bindButtons(),this.bindTouches()}unlock(e){(e===`beam`?this.beamBtn:this.novaBtn)?.classList.remove(`hidden`),e===`beam`&&(this.beamBtn.textContent=`BEAM`)}unlockWeapon(e){this.layer.querySelector(`#tc-attack`)?.classList.add(`multi`)}unlockDash(){let e=this.layer.querySelector(`#tc-dash`);e?.classList.remove(`hidden`),e&&(e.textContent=`DODGE+`)}setWeapon(e){let t=Qy.find(t=>t.id===e),n=this.layer.querySelector(`#tc-attack`);n&&(n.textContent=t.label)}bindButtons(){let e=(e,t)=>{let n=this.layer.querySelector(`#`+e);n.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),n.classList.add(`held`),t(!0)});let r=e=>{e.preventDefault(),e.stopPropagation(),n.classList.remove(`held`),t(!1)};n.addEventListener(`touchend`,r),n.addEventListener(`touchcancel`,r)},t=(e,t)=>{let n=this.layer.querySelector(`#`+e);n.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),n.classList.add(`held`),t(),setTimeout(()=>n.classList.remove(`held`),120)})};t(`tc-nova`,()=>this.cb.onNova()),t(`tc-dash`,()=>this.cb.onDash());let n=this.layer.querySelector(`#tc-attack`),r=0,i=!1;n.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),r=e.changedTouches[0]?.clientY??0,i=!1,n.classList.add(`held`),this.cb.onAttackDown()}),n.addEventListener(`touchmove`,e=>{if(e.preventDefault(),e.stopPropagation(),i)return;let t=e.changedTouches[0]?.clientY??r;r-t>28&&(i=!0,this.cb.onAttackUp(),this.cb.onCycleWeapon(),n.classList.remove(`held`),n.classList.add(`cycling`),setTimeout(()=>n.classList.remove(`cycling`),200))});let a=e=>{e.preventDefault(),e.stopPropagation(),n.classList.remove(`held`),i||this.cb.onAttackUp()};n.addEventListener(`touchend`,a),n.addEventListener(`touchcancel`,a),e(`tc-jump`,e=>this.jump=e),e(`tc-boost`,e=>this.boost=e),e(`tc-beam`,e=>this.beam=e)}bindTouches(){this.layer.addEventListener(`touchstart`,e=>{e.preventDefault();for(let t of Array.from(e.changedTouches))t.clientX<window.innerWidth*.45&&this.moveId===null?(this.moveId=t.identifier,this.moveOrigin={x:t.clientX,y:t.clientY},this.stickBase.style.left=t.clientX+`px`,this.stickBase.style.top=t.clientY+`px`,this.stickBase.style.display=`block`,this.stickKnob.style.display=`block`,this.layer.querySelector(`#tc-hint`).classList.add(`gone`),this.setKnob(0,0)):this.lookId===null&&(this.lookId=t.identifier,this.lookLast={x:t.clientX,y:t.clientY})}),this.layer.addEventListener(`touchmove`,e=>{e.preventDefault();for(let t of Array.from(e.changedTouches))if(t.identifier===this.moveId){let e=t.clientX-this.moveOrigin.x,n=t.clientY-this.moveOrigin.y,r=Math.hypot(e,n);r>ib&&(e*=ib/r,n*=ib/r),this.setKnob(e,n),this.moveX=Math.abs(e)>8?e/ib:0,this.moveZ=Math.abs(n)>8?-n/ib:0}else t.identifier===this.lookId&&(this.cb.onLook(t.clientX-this.lookLast.x,t.clientY-this.lookLast.y),this.lookLast={x:t.clientX,y:t.clientY})});let e=e=>{for(let t of Array.from(e.changedTouches))t.identifier===this.moveId?(this.moveId=null,this.moveX=0,this.moveZ=0,this.stickBase.style.display=`none`,this.stickKnob.style.display=`none`):t.identifier===this.lookId&&(this.lookId=null)};this.layer.addEventListener(`touchend`,e),this.layer.addEventListener(`touchcancel`,e)}setKnob(e,t){this.stickKnob.style.left=ib+e+`px`,this.stickKnob.style.top=ib+t+`px`}},ob=new F,sb=new F(0,1,0),cb=new F,lb=new L(16777215),ub=.7,db=.14,fb=.08,pb=.4,mb=new L(4862048),hb=class e{constructor(){W(this,`renderer`,void 0),W(this,`scene`,new Qn),W(this,`camera`,void 0),W(this,`world`,new ed),W(this,`chunks`,void 0),W(this,`player`,void 0),W(this,`npcs`,void 0),W(this,`cars`,void 0),W(this,`debris`,new ty),W(this,`planes`,new J_),W(this,`defenseWing`,new ev),W(this,`defenseWingAnnounced`,!1),W(this,`defenseLossCursor`,0),W(this,`drones`,new av),W(this,`traffic`,new hv),W(this,`ally`,new yv),W(this,`tank`,new Ev),W(this,`digger`,new Nv),W(this,`shelters`,void 0),W(this,`evacuees`,void 0),W(this,`lateMemoryIdx`,0),W(this,`ayaHinataIdx`,0),W(this,`kotetsuCursor`,new Map),W(this,`jotetsuCursor`,new Map),W(this,`mechanicT`,40),W(this,`diggerChatterT`,32),W(this,`supportArrivalChapter`,-1),W(this,`supportArrivalArmed`,!1),W(this,`diggerWorkTarget`,null),W(this,`ridingPlane`,null),W(this,`hud`,new nb),W(this,`touch`,null),W(this,`keys`,new Set),W(this,`mouseDown`,[!1,!1,!1]),W(this,`drag`,null),W(this,`lastCollapseScan`,0),W(this,`collapseQueue`,[]),W(this,`camYaw`,0),W(this,`camPitch`,.32),W(this,`locked`,!1),W(this,`started`,!1),W(this,`titleFrames`,0),W(this,`lastCrunch`,0),W(this,`taught`,!1),W(this,`lockedAt`,0),W(this,`projectiles`,[]),W(this,`laserCooldown`,0),W(this,`beamMesh`,void 0),W(this,`beamTick`,0),W(this,`beamActive`,!1),W(this,`sky`,void 0),W(this,`falling`,[]),W(this,`lastBoomSound`,0),W(this,`explosions`,new gy),W(this,`fire`,new k_),W(this,`flood`,new N_),W(this,`repair`,void 0),W(this,`hemi`,void 0),W(this,`sun`,void 0),W(this,`novaCooldown`,0),W(this,`chargeT`,0),W(this,`charging`,!1),W(this,`power`,1),W(this,`powerLevel`,1),W(this,`unlockedWeapons`,new Set([`saber`,`rifle`])),W(this,`selectedWeapon`,`saber`),W(this,`railCooldown`,0),W(this,`vulcanCooldown`,0),W(this,`streamCooldown`,0),W(this,`attackHeld`,!1),W(this,`pickups`,[]),W(this,`deaths`,0),W(this,`taughtWeakPoint`,!1),W(this,`campaignOver`,!1),W(this,`gameOver`,!1),W(this,`barkT`,0),W(this,`lastBark`,``),W(this,`barkCursor`,new Map),W(this,`idleChatterT`,30),W(this,`supportCallT`,8),W(this,`blocksWrecked`,0),W(this,`tutorial`,null),W(this,`tutWrecked`,0),W(this,`tutMarker`,null),W(this,`tutPainted`,null),W(this,`monsterBarkT`,0),W(this,`monsterBarkFor`,``),W(this,`memoryIdx`,0),W(this,`paused`,!1),W(this,`monster`,null),W(this,`bossIndex`,0),W(this,`latestFinishedChapter`,-1),W(this,`bossTimer`,14),W(this,`corruption`,0),W(this,`notedReiPattern`,!1),W(this,`revenantBeats`,new Set),W(this,`droneBase`,3),W(this,`warnedContact`,!1),W(this,`lastSpawnFar`,!1),W(this,`wave`,0),W(this,`score`,0),W(this,`combo`,1),W(this,`comboTimer`,0),W(this,`shake`,0),W(this,`kick`,new F),W(this,`camRoll`,0),W(this,`rollTarget`,0),W(this,`slowmo`,0),W(this,`hitStop`,0),W(this,`impactZoom`,0),W(this,`monsterSmokeT`,0),W(this,`dashCameraT`,0),W(this,`bossIntroT`,0),W(this,`bossIntroDuration`,3),W(this,`introShot`,void 0),W(this,`introFocus`,new F),W(this,`bossRay`,new xo),W(this,`lockOn`,!1),W(this,`cameraPivot`,new F),W(this,`cameraChase`,new F),W(this,`cameraReady`,!1),W(this,`dashT`,0),W(this,`touchBoostHeld`,!1),W(this,`monsterBeamMesh`,null),W(this,`monsterBeamLive`,0),W(this,`lastMonsterBeamCarve`,0),W(this,`lastMonsterBeamSound`,0),W(this,`dashFxT`,0),W(this,`evadeT`,0),W(this,`bossBounceT`,0),W(this,`counterWindow`,0),W(this,`crimsonCooldown`,0),W(this,`redeploying`,!1),W(this,`chapterStartScore`,0),W(this,`chapterStartDeaths`,0),W(this,`chapterStartDamage`,0),W(this,`bossTelegraph`,new z(new ra(5.5,7.3,32),new R({color:16734773,transparent:!0,opacity:.55,depthWrite:!1,side:2}))),W(this,`bossTelegraphCore`,new z(new ra(2.1,2.75,32),new R({color:16756810,transparent:!0,opacity:.52,depthWrite:!1,side:2}))),W(this,`aoeRing`,new z(new ra(.93,1,64),new R({color:16730666,transparent:!0,opacity:.85,depthWrite:!1,side:2,blending:2}))),W(this,`aoeFill`,new z(new Qi(1,64),new R({color:16726554,transparent:!0,opacity:.22,depthWrite:!1,side:2,blending:2}))),W(this,`evadeRewarded`,!1),W(this,`comboWindow`,0),W(this,`comboStep`,0),W(this,`clock`,new wo),W(this,`perfFrames`,0),W(this,`perfSum`,0),W(this,`perfWorst`,0),W(this,`perfWindow`,0),W(this,`time`,0),W(this,`footstepT`,0),W(this,`servoT`,0),W(this,`post`,void 0),W(this,`sunShadow`,void 0),W(this,`shadowSweepT`,0),W(this,`lightKey`,1.8),W(this,`lightFill`,.6),W(this,`settings`,{difficulty:`normal`,graphics:rb()?`low`:`high`,music:.62,effects:.68,shake:.85,sensitivity:1,subtitles:!0,highContrast:!1,reducedMotion:!1}),W(this,`due`,[]),W(this,`swingBuffer`,0),W(this,`breachTimer`,70+Math.random()*50),W(this,`breachMouth`,null),W(this,`breachSpawns`,0),W(this,`breachDrip`,0),W(this,`bossPlowFrom`,new F),W(this,`plowPoint`,new F);try{let e=JSON.parse(localStorage.getItem(`mecha-city.settings.v1`)??`null`);e&&typeof e==`object`&&(this.settings={...this.settings,...e})}catch{}dd(),this.renderer=new Ul({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),document.body.appendChild(this.renderer.domElement),this.camera=new Ya(65,window.innerWidth/window.innerHeight,.2,1600),this.post=new Bg(this.renderer,this.scene,this.camera),this.post.setQuality(this.settings.graphics),this.scene.background=new L(10868213),this.scene.fog=new Zn(12838136,165,420),this.hemi=new La(15136511,9083526,1.25),this.sun=new eo(16774365,1.35),this.sun.position.set(.6,1,.35),this.scene.add(this.hemi,this.sun),this.sunShadow=new Qg(this.renderer,this.scene,this.sun),this.sunShadow.setEnabled(this.settings.graphics===`high`),this.sky=new My,this.scene.add(this.sky.group),this.chunks=new wg(this.world,this.scene,rb()),this.scene.fog.near=this.chunks.viewDistance*.55,this.scene.fog.far=this.chunks.viewDistance*1.5,this.player=new f_(this.world),this.player.respawn(),this.scene.add(this.player.model.group),this.npcs=new b_(this.world),this.cars=new z_(this.world),this.repair=new Qv(this.world),this.shelters=new Uv((e,t)=>this.world.groundHeight(e,t,60)),this.scene.add(this.shelters.group),this.evacuees=new Jv(this.shelters.shelters.length),this.scene.add(this.evacuees.group),this.scene.add(this.npcs.group,this.cars.group,this.debris.mesh,this.explosions.group,this.fire.group),this.scene.add(this.planes.group,this.defenseWing.group,this.drones.group,this.traffic.group,this.ally.group,this.tank.group,this.digger.group),this.bossTelegraph.rotation.x=-Math.PI/2,this.bossTelegraph.visible=!1,this.scene.add(this.bossTelegraph),this.bossTelegraphCore.rotation.x=-Math.PI/2,this.bossTelegraphCore.visible=!1,this.scene.add(this.bossTelegraphCore);for(let e of[this.aoeRing,this.aoeFill])e.rotation.x=-Math.PI/2,e.visible=!1,e.renderOrder=2,this.scene.add(e);this.beamMesh=new z(new Zi(.7,.7,1),new R({color:3794656,transparent:!0,opacity:.85})),this.beamMesh.visible=!1,this.scene.add(this.beamMesh),this.player.onCrush=e=>{this.chunks.markDirty(e.dirty),this.repair.noteDamage(e.dirty,this.time);let t=this.player.pos.clone();t.y+=e.tree?5:2.5,this.debris.burst(t,e.ids,e.tree?22:9),this.shake=Math.max(this.shake,e.tree?.16:.1),this.time-this.lastCrunch>.12&&(this.lastCrunch=this.time,Y.crunch(e.tree),this.rumble(60,.12,.2)),this.npcs.scare(t,18)},this.bindInput(),rb()&&(this.touch=new ab(document.getElementById(`hud`),{onAttackDown:()=>this.attackDown(),onAttackUp:()=>this.attackUp(),onNova:()=>this.novaPulse(),onCycleWeapon:()=>this.cycleWeapon(),onDash:()=>this.dash(),onLook:(e,t)=>{this.camYaw-=e*.006*this.settings.sensitivity,this.camPitch=Math.max(-.5,Math.min(1.2,this.camPitch+t*.005*this.settings.sensitivity))}})),window.addEventListener(`resize`,()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.post.setSize(window.innerWidth,window.innerHeight)}),window.__game=this,this.hud.bindDash(()=>this.dash()),this.hud.bindPause(()=>this.setPaused(!1),()=>this.restart()),this.hud.bindSettings(this.settings,e=>{this.settings=e,this.post?.setQuality(e.graphics),this.sunShadow?.setEnabled(e.graphics===`high`),Y.setVolumes(e.music,e.effects);try{localStorage.setItem(`mecha-city.settings.v1`,JSON.stringify(e))}catch{}});let e=new URLSearchParams(location.search),t=e.has(`debug`)||e.has(`all`);if(this.hud.bindChapterDebug(Ly,e=>this.jumpToChapter(e)),t)this.unlockEverything();else{for(let e of this.unlockedWeapons)this.hud.unlockWeapon(e);this.selectWeapon(`saber`)}this.hud.showStart(()=>{Y.ensure(),Y.startMusic(`intro`),this.hud.showCard(`PROLOGUE`,`THE BAY SPLIT OPEN`,`Fourteen hours ago something came through the water.<br/>The defence line is gone. The shelters are full.<br/><br/>You are the last Terra-Armor standing.`).then(()=>{Y.setMusicMode(`explore`),this.started=!0,this.touch||this.lockPointer(),this.hud.say(Iy),this.hud.setObjective(`Hold Neo Tokyo`),this.beginTutorial()})},this.touch!==null,this.resumeOffer()),this.renderer.setAnimationLoop(()=>this.frame())}saveProgress(){if(this.campaignOver){this.clearProgress();return}try{let t={v:1,chapter:this.bossIndex,score:this.score,deaths:this.deaths,powerLevel:this.powerLevel,weapons:[...this.unlockedWeapons],abilities:{...this.player.abilities}};localStorage.setItem(e.SAVE_KEY,JSON.stringify(t))}catch{}}loadProgress(){try{let t=localStorage.getItem(e.SAVE_KEY);if(!t)return null;let n=JSON.parse(t);return n?.v!==1||typeof n.chapter!=`number`||n.chapter<=0||n.chapter>=Ly.length?null:n}catch{return null}}clearProgress(){try{localStorage.removeItem(e.SAVE_KEY)}catch{}}resumeOffer(){let e=this.loadProgress();if(!e)return;let t=Ly[e.chapter];return{chapter:t.no,title:t.title,onResume:()=>{Y.ensure(),Y.startMusic(`explore`),this.resumeFrom(e)}}}resumeFrom(e){this.hud.dismissStart(),this.restart(),this.started=!0,this.bossIndex=e.chapter,this.latestFinishedChapter=e.chapter-1,this.endTutorial(),this.wave=e.chapter,this.score=e.score,this.deaths=e.deaths,this.powerLevel=e.powerLevel??1,this.bossTimer=7,this.player.invulnT=5,this.unlockedWeapons=new Set(e.weapons),this.player.abilities={...this.player.abilities,...e.abilities},this.player.model.setCrimsonEdge(this.player.abilities.blades),this.player.model.setAegisArmor(this.player.abilities.shield),this.player.model.setOverdrive(this.player.abilities.thrust),this.player.abilities.thrust&&(this.player.abilities.dash=!0);for(let e of this.unlockedWeapons)this.hud.unlockWeapon(e),this.touch?.unlockWeapon(e);this.powerLevel>1&&this.hud.setPowerLevel(this.powerLevel),this.player.abilities.beam&&(this.hud.unlock(`beam`,`<b>E (hold)</b> PLASMA BEAM`),this.hud.setRangedSlot(`PLASMA BEAM`)),this.player.abilities.thrust&&this.hud.unlock(`boots`,`<b>SPACE</b> OVERDRIVE THRUSTERS`),this.player.abilities.dash&&(this.hud.unlockDash(),this.touch?.unlockDash()),this.player.abilities.nova&&this.hud.unlock(`nova`,this.novaLabel()),this.player.abilities.blades&&this.hud.unlock(`blades`,`CRIMSON EDGE`),this.player.abilities.quake&&this.hud.unlock(`nova`,this.novaLabel()),this.selectWeapon(`saber`),this.droneBase=Math.min(14,4+Math.floor(e.chapter*.75)),this.drones.target=this.droneBase,this.deploySupportFromEarlierChapters(e.chapter),this.hud.setWave(e.chapter),this.hud.setScore(this.score,1),this.touch||this.lockPointer();let t=Ly[e.chapter];this.hud.toast(`RESUMING`,`Chapter ${t.no} · ${t.title}`,3.5),this.hud.setObjective(`Reacquire systems — next contact inbound`)}lockPointer(){this.renderer.domElement.requestPointerLock()?.catch?.(()=>{})}bindInput(){window.addEventListener(`keydown`,e=>{if((e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault(),this.hud.cardOpen)return;let t=!this.keys.has(e.code);if(this.keys.add(e.code),e.code===`Enter`||e.code===`NumpadEnter`){this.hud.skipLine();return}if(e.code===`KeyQ`&&this.novaPulse(),(e.code===`ShiftLeft`||e.code===`ShiftRight`)&&t&&this.dash(),(e.code===`KeyL`||e.code===`Tab`)&&!e.repeat&&(e.preventDefault(),this.toggleLockOn()),e.code===`KeyA`&&!e.repeat&&this.attackDown(),e.code===`KeyF`&&!e.repeat&&this.crimsonFinisher(),e.code.startsWith(`Digit`)){let t=Number(e.code.slice(5))-1;t>=0&&t<Qy.length&&this.selectWeapon(Qy[t].id)}e.code===`Escape`&&this.started&&this.setPaused(!this.paused),e.code===`F3`&&!e.repeat&&(e.preventDefault(),this.hud.togglePerf()),e.code===`KeyE`&&!e.repeat&&this.started&&!this.player.abilities.beam&&(this.charging=!0,this.chargeT=0)}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code),e.code===`KeyE`&&this.charging&&this.releaseCharge(),e.code===`KeyA`&&this.attackUp()}),document.addEventListener(`pointerlockchange`,()=>{let e=this.locked;this.locked=document.pointerLockElement===this.renderer.domElement,this.locked?this.lockedAt=performance.now():e&&performance.now()-this.lockedAt>1500&&this.pauseIfPlaying()}),window.addEventListener(`blur`,()=>this.releaseControls()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.pauseIfPlaying()}),this.renderer.domElement.addEventListener(`mousedown`,e=>{if(this.started){if(this.mouseDown[e.button]=!0,e.button===1){this.toggleLockOn();return}this.locked?(e.button===0&&this.attackDown(),e.button===2&&this.fireLaser()):this.drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,button:e.button,moved:!1}}}),window.addEventListener(`mouseup`,e=>{this.mouseDown[e.button]=!1,this.locked&&e.button===0&&this.attackUp(),this.drag&&e.button===this.drag.button&&(!this.drag.moved&&this.started&&(this.lockPointer(),e.button===0&&(this.attackDown(),this.attackUp()),e.button===2&&this.fireLaser()),this.drag=null)}),window.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{if(this.locked)this.camYaw-=e.movementX*.0026*this.settings.sensitivity,this.camPitch=Math.max(-.5,Math.min(1.2,this.camPitch+e.movementY*.0022*this.settings.sensitivity));else if(this.drag){let t=e.clientX-this.drag.x,n=e.clientY-this.drag.y;Math.abs(e.clientX-this.drag.sx)+Math.abs(e.clientY-this.drag.sy)>5&&(this.drag.moved=!0),this.camYaw-=t*.005*this.settings.sensitivity,this.camPitch=Math.max(-.5,Math.min(1.2,this.camPitch+n*.004*this.settings.sensitivity)),this.drag.x=e.clientX,this.drag.y=e.clientY}})}aimDir(){if(this.lockOn&&this.monster&&!this.monster.dying){ob.copy(this.monster.group.position),ob.y+=this.monster.centerY;let e=this.player.pos.clone();return e.y+=6.6,ob.sub(e).normalize()}return new F(-Math.sin(this.camYaw)*Math.cos(this.camPitch),-Math.sin(this.camPitch)*.6+.05,-Math.cos(this.camYaw)*Math.cos(this.camPitch)).normalize()}toggleLockOn(){!this.lockOn&&(!this.monster||this.monster.dying)||(this.lockOn=!this.lockOn,this.hud.setLockOn(this.lockOn))}dash(){if(this.dashT>0||!this.started)return;let e=this.player.abilities.thrust;this.dashT=e?d_*.62:d_*1.15,this.evadeT=e?.36:.22,this.evadeRewarded=!1;let t=this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`),n=this.keys.has(`ArrowLeft`),r=this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`),i=this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`),a=!!t-+!!n,o=!!i-+!!r;this.touch&&(a+=this.touch.moveX,o+=this.touch.moveZ);let s;if(a!==0||o!==0){let e=Math.hypot(a,o),t=a/e,n=o/e,r=Math.sin(this.camYaw),i=Math.cos(this.camYaw);s=new F(t*i-n*r,0,t*-r-n*i)}else s=new F(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));this.player.dash(s),this.player.model.dashT=.3,this.player.model.setDashThrusters(!0),this.dashFxT=d_,this.dashCameraT=.3,this.shake=Math.max(this.shake,.18),this.explosions.dust(this.player.pos,2.4,9),e&&this.explosions.boom(this.player.pos.clone().setY(this.player.pos.y+3),3),Y.rocket(.6),this.rumble(150,.2,.38)}later(e,t){this.due.push({t:e,fn:t})}runDue(e){if(!this.due.length)return;let t=this.due.filter(t=>(t.t-=e)<=0);if(t.length){this.due=this.due.filter(e=>e.t>0);for(let e of t)e.fn()}}updateSaber(e){this.swingBuffer=Math.max(0,this.swingBuffer-e),!(!this.started||this.selectedWeapon!==`saber`)&&(this.attackHeld||this.swingBuffer>0)&&this.swingSaber()}meleeTarget(){let e=new F(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)),t=this.player.pos.clone().setY(this.player.pos.y+6),n=null,r=1/0,i=(i,a)=>{let o=i.clone().sub(t),s=o.length();if(s>a||s>=r)return;let c=Math.hypot(o.x,o.z)||1;(o.x*e.x+o.z*e.z)/c<.55||(n=i.clone(),r=s)};for(let e of this.drones.group.children)i(e.position,21);let a=this.monster;if(a&&!a.dying)for(let e of a.hitSpheres())i(e.c,16+e.r);return n}swingSaber(){let e=this.comboWindow>0,t=e?(this.comboStep+1)%3:0;if(!this.player.model.startSwing(t,e))return;this.swingBuffer=0,this.comboStep=t,this.comboWindow=this.player.abilities.blades?1:.7;let n=this.lockOn&&this.monster&&!this.monster.dying,r=n?null:this.meleeTarget();if(n){let e=this.monster.group.position;this.player.yaw=Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z)}else r?this.player.yaw=Math.atan2(r.x-this.player.pos.x,r.z-this.player.pos.z):this.player.yaw=this.camYaw+Math.PI;let i=this.counterWindow>0;i&&(this.counterWindow=0,this.hud.toast(`REVERSAL`,`Perfect-evade counter · amplified strike`,1.5));let a=!this.player.grounded&&!this.player.onPlatform,o=this.dashFxT>0;Y.swing(),this.rumble(55,.08,.16),this.later(.19,()=>{let e=r?r.clone().sub(this.player.pos).setY(r.y-this.player.pos.y-6).normalize():this.aimDir(),n=t===2,s=n?[-.7,-.35,0,.35,.7]:[-.45,0,.45],c=(n?11:9)+(a?2:0)+(o?3:0);for(let t of s){let r=Math.cos(t),i=Math.sin(t),a=new F(e.x*r-e.z*i,e.y,e.x*i+e.z*r),o=this.player.pos.clone().addScaledVector(a,c);o.y+=5.6,this.destroyAt(o,n?5.2:4.4,n?.5:.25)}let l=this.player.pos.clone().addScaledVector(e,c);l.y+=5.6;let u=this.player.abilities.blades?1.6:1,d=(i?2.15:1)*(a?1.25:1)*(o?1.35:1),f=(n?26:12+t*4)*this.power*u*d;this.hitMonster(l,n?14:11,f,n?1.6:1.05)&&n&&(this.shake=Math.max(this.shake,.8))})}crimsonFinisher(){!this.started||!this.player.abilities.blades||this.crimsonCooldown>0||this.player.model.startSwing(2)&&(this.crimsonCooldown=4.5,this.comboWindow=0,this.hud.toast(`CRIMSON BREAKER`,`Charged edge released`,1.25),Y.swing(),this.later(.22,()=>{if(!this.started)return;let e=this.aimDir(),t=this.player.pos.clone().addScaledVector(e,14);t.y+=6,this.destroyAt(t,7.5,.75),this.hitMonster(t,16,48*this.power,1.9,`crimson-breaker`),this.shake=Math.max(this.shake,.8),this.rumble(180,.45,.85)}))}fireLaser(){if(this.laserCooldown>0||!this.started)return;this.laserCooldown=.22,Y.laser(),this.player.yaw=this.camYaw+Math.PI,this.player.model.group.rotation.y=this.player.yaw;let e=this.aimDir(),t=new F;this.player.model.fireRifle(t),t.addScaledVector(e,1.2);let n=new z(new Zi(.3,.3,2.2),new R({color:16756968}));n.position.copy(t),n.lookAt(t.clone().add(e)),this.scene.add(n),this.projectiles.push({pos:t,vel:e.multiplyScalar(70),life:2.5,kind:`laser`,mesh:n})}cycleWeapon(){let e=Qy.filter(e=>this.unlockedWeapons.has(e.id));if(e.length<2)return;let t=e[(e.findIndex(e=>e.id===this.selectedWeapon)+1)%e.length];this.selectWeapon(t.id),this.hud.toast(t.label,`Weapon equipped`,1.4)}selectWeapon(e){this.unlockedWeapons.has(e)&&(this.selectedWeapon=e,this.hud.setWeapon(e,e===`saber`&&this.player.abilities.blades?`CRIMSON EDGE`:void 0),this.touch?.setWeapon(e))}attackDown(){if(!this.started)return;let e=this.selectedWeapon;e===`saber`?(this.attackHeld=!0,this.swingBuffer=.32,this.swingSaber()):e===`railgun`?this.fireRailgun():e===`flamer`||e===`aqua`||e===`vulcan`?this.attackHeld=!0:(this.charging=!0,this.chargeT=0)}attackUp(){this.attackHeld=!1,this.selectedWeapon===`rifle`&&this.charging&&this.releaseCharge()}fireRailgun(){if(this.railCooldown>0||!this.started)return;this.railCooldown=1.6,Y.zap(1),this.player.yaw=this.camYaw+Math.PI,this.player.model.group.rotation.y=this.player.yaw;let e=this.aimDir(),t=new F;this.player.model.fireRifle(t);let n=new z(new Zi(1.1,1.1,150),new R({color:12577023,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));n.position.copy(t).addScaledVector(e,150/2),n.lookAt(t.clone().addScaledVector(e,150)),this.scene.add(n);let r={t:.32},i=()=>{r.t-=.016,n.material.opacity=Math.max(0,r.t/.32)*.9,r.t>0?requestAnimationFrame(i):(this.scene.remove(n),n.geometry.dispose(),n.material.dispose())};i();for(let n=6;n<150;n+=5){let r=t.clone().addScaledVector(e,n);if(r.y<.5)break;this.destroyAt(r,3.4,.3)}this.hitMonsterRay(t,e,150,55*this.power),this.shake=Math.max(this.shake,.7)}fireVulcan(){if(this.vulcanCooldown>0||!this.started)return;this.vulcanCooldown=.08,this.player.yaw=this.camYaw+Math.PI,this.player.model.group.rotation.y=this.player.yaw;let e=this.aimDir();e.x+=(Math.random()-.5)*.06,e.y+=(Math.random()-.5)*.04,e.z+=(Math.random()-.5)*.06,e.normalize();let t=this.player.pos.clone();t.y+=9.6,t.addScaledVector(e,2);let n=new z(new Zi(.18,.18,1.1),new R({color:16774064}));n.position.copy(t),n.lookAt(t.clone().add(e)),this.scene.add(n),this.projectiles.push({pos:t,vel:e.multiplyScalar(95),life:1.2,kind:`laser`,mesh:n,dmg:3*this.power}),Math.random()<.35&&Y.laser()}updateStreams(e){let t=this.selectedWeapon,n=this.attackHeld&&(t===`flamer`||t===`aqua`);if(this.player.model.aiming=n||this.player.model.aiming,this.attackHeld&&t===`vulcan`&&this.fireVulcan(),!n||(this.streamCooldown-=e,this.streamCooldown>0))return;this.streamCooldown=.09,this.player.yaw=this.camYaw+Math.PI;let r=this.aimDir(),i=this.player.pos.clone();i.y+=7;let a=this.world.raycast(i.x,i.y,i.z,r.x,r.y,r.z,46),o=a?a.dist:46,s=i.clone().addScaledVector(r,o);if(t===`flamer`)this.fire.igniteSphere(this.world,s.x,s.y,s.z,4),this.explosions.boom(s,3),this.hitMonsterRay(i,r,o+6,5*this.power),Y.rocket(.5);else{let e=this.flood.floodSphere(this.world,s.x,s.z,5);this.chunks.markDirty(e),this.hitMonsterRay(i,r,o+6,4*this.power),this.fire.douse(s.x,s.z,6),Y.rocket(.35)}}releaseCharge(){if(this.charging=!1,!this.started)return;let e=Math.min(1,this.chargeT/1.1);if(e<.25){this.fireLaser();return}Y.laser(),this.player.yaw=this.camYaw+Math.PI,this.player.model.group.rotation.y=this.player.yaw;let t=this.aimDir(),n=new F;this.player.model.fireRifle(n),n.addScaledVector(t,1.5);let r=.4+e*.9,i=new z(new Zi(r,r,2.6+e*2),new R({color:12577023}));i.position.copy(n),i.lookAt(n.clone().add(t)),this.scene.add(i),this.explosions.boom(n.clone(),2+e*2),this.projectiles.push({pos:n,vel:t.multiplyScalar(85),life:2.5,kind:`charge`,mesh:i,dmg:(14+e*40)*this.power})}fireRocket(e,t){Y.rocket(1-Math.min(1,e.distanceTo(this.player.pos)/130));let n=t.clone().sub(e).normalize(),r=new z(new Zi(.5,.5,1.4),new R({color:16742959}));r.position.copy(e),r.lookAt(t),this.scene.add(r),this.projectiles.push({pos:e.clone(),vel:n.multiplyScalar(26),life:6,kind:`rocket`,mesh:r})}novaLabel(){return this.player.abilities.quake?`<b>Q</b> NOVA PULSE · OVERCHARGED`:`<b>Q</b> NOVA PULSE`}novaPulse(){if(!this.player.abilities.nova||this.novaCooldown>0||!this.started)return;let e=this.player.abilities.quake;this.novaCooldown=e?7:6;let t=this.player.pos.clone();t.y+=4,this.explosions.boom(t,e?16:14),Y.explode(1,1),this.shake=Math.max(this.shake,e?1.1:.6);let n=e?[[10,8],[19,14]]:[[10,8]];for(let[e,r]of n)for(let n=0;n<r;n++){let i=n/r*Math.PI*2,a=t.clone();a.x+=Math.sin(i)*e,a.z+=Math.cos(i)*e,e>12&&(a.y=this.world.groundHeight(a.x,a.z,40)+1),this.destroyAt(a,e>12?5:4.5,e>12?.4:.3)}if(this.monster&&!this.monster.dying){let t=this.monster.group.position.distanceTo(this.player.pos),n=e?40:34,r=(e?75:45)*this.power*ub*pb;t<n&&this.monster.takeDamage(r,`nova`)}}zapAt(e){let t=new z(new Zi(1.2,60,1.2),new R({color:12577023,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));t.position.set(e.x,e.y+30,e.z),this.scene.add(t),setTimeout(()=>{this.scene.remove(t),t.geometry.dispose(),t.material.dispose()},140),this.explosions.boom(e,5),Y.zap(1-Math.min(1,e.distanceTo(this.player.pos)/130))}monsterBeam(e,t,n,r){let i=t.clone().sub(e),a=Math.min(210,i.length()+24);i.normalize();let o=this.player.pos.clone().addScaledVector(ob.set(0,4,0),1).sub(e),s=Math.max(0,Math.min(a,o.dot(i)));if(e.clone().addScaledVector(i,s).distanceTo(this.player.pos)<7&&this.damagePlayer(n*r),this.time-this.lastMonsterBeamCarve>.09){this.lastMonsterBeamCarve=this.time;for(let t=14;t<a;t+=16){let n=e.clone().addScaledVector(i,t);this.destroyAt(n,3.4,.12,!1)}}this.monsterBeamMesh||(this.monsterBeamMesh=new z(new Zi(1,1,1),new R({color:5228799,transparent:!0,opacity:.85,blending:2,depthWrite:!1})),this.scene.add(this.monsterBeamMesh));let c=this.monsterBeamMesh;c.visible=!0;let l=2.6+Math.sin(this.time*40)*.5;c.scale.set(l,l,a),c.position.copy(e).addScaledVector(i,a/2),c.lookAt(e.clone().addScaledVector(i,a)),this.monsterBeamLive=.08,this.shake=Math.max(this.shake,.22),this.time-this.lastMonsterBeamSound>.35&&(this.lastMonsterBeamSound=this.time,Y.zap(.7*(1-Math.min(1,e.distanceTo(this.player.pos)/160))))}throwBoulder(e,t){let n=t.clone().sub(e),r=n.length();n.normalize();let i=new z(new Zi(2.4,2.4,2.4),new _a({color:9278366}));i.position.copy(e),i.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(i);let a=n.multiplyScalar(Math.min(30,r*.45));a.y+=14,this.projectiles.push({pos:e.clone(),vel:a,life:8,kind:`boulder`,mesh:i}),Y.rocket(1-Math.min(1,e.distanceTo(this.player.pos)/130))}updateBeam(e){if(!this.player.abilities.beam&&this.started){let e=this.touch?.beam===!0;e&&!this.charging?(this.charging=!0,this.chargeT=0):!e&&this.charging&&this.touch&&this.releaseCharge()}let t=this.player.abilities.beam&&(this.keys.has(`KeyE`)||this.touch?.beam===!0)&&this.started;if(this.player.model.aiming=t,this.beamMesh.visible=t,t!==this.beamActive&&(this.beamActive=t,t?Y.beamOn():Y.beamOff()),!t)return;this.player.yaw=this.camYaw+Math.PI;let n=this.aimDir(),r=this.player.pos.clone();r.y+=7;let i=this.world.raycast(r.x,r.y,r.z,n.x,n.y,n.z,90),a=i?i.dist:90;this.beamMesh.position.copy(r).addScaledVector(n,a/2),this.beamMesh.scale.set(1,1,a),this.beamMesh.lookAt(r.clone().addScaledVector(n,a+1));let o=.8+Math.sin(this.time*40)*.2;if(this.beamMesh.material.opacity=o,this.beamTick-=e,this.beamTick<=0){this.beamTick=.12;let e=r.clone().addScaledVector(n,a);i&&this.destroyAt(e,3,.15),this.hitMonsterRay(r,n,a+8,6*this.power,`beam`)}}hitMonster(e,t,n,r=.7,i,a=ub){let o=!1,s=n*a,c=a===ub;this.killDrones(this.drones.damageSphere(e,t,s)),this.notePlanesDowned(this.planes.damageSphere(e,t,s));let l=this.monster,u=null;if(l&&!l.dying){for(let n of l.hitSpheres())if(n.c.distanceTo(e)<t+n.r){u=n;break}}if(l&&u){ob.copy(u.c);{let t=this.weakPointBonus(e);t>1&&this.bark(`weakPoint`);let n=l.vulnerable,a=l.takeDamage(s*t*pb,i??this.selectedWeapon),u=t>1||n,d=e.clone().sub(ob);this.debris.sparks(e,d,u?18:9,u||a>=14),this.monsterSmokeT<=0&&(u||a>=10)&&(this.monsterSmokeT=u?.22:.42,this.explosions.smokePuff(e.clone().addScaledVector(d.normalize(),.8),u?2.6:1.7,u?3:2,!0));let f=Math.min(1.9,Math.max(.25,a/28)*r);c&&(this.hitStop=Math.max(this.hitStop,.012+f*.03+(u?.018:0)+(n?.022:0)),this.shake=Math.max(this.shake,.18+f*.34),this.impactZoom=Math.max(this.impactZoom,f+(u?.35:0)),this.hud.impactFeedback(u,f),this.addKick(e.clone().sub(this.player.pos),f*(n?2.6:1.7)),Y.impact(f,u),this.rumble(u?135:80,Math.min(1,.22+f*.25),Math.min(1,.35+f*.38)),this.addScore(Math.round(a*2),!0),this.hud.popDamage(a,n)),this.debris.burst(e,[15],c?n?12:6:3),o=!0}}return o}killDrones(e){for(let t of e)this.explosions.boom(t,4),this.debris.burst(t,[6,12],8),this.addScore(120,!0),Y.explode(.25,1-Math.min(1,t.distanceTo(this.player.pos)/120)),Math.random()<.55&&this.spawnPickup(t)}hitMonsterRay(e,t,n,r,i){let a=r*ub;this.killDrones(this.drones.damageRay(e,t,n,a)),this.notePlanesDowned(this.planes.damageRay(e,t,n,a));let o=this.monster;if(!o||o.dying)return;let s=1/0;for(let r of o.hitSpheres()){let i=r.c.clone().sub(e),a=i.dot(t);a<0||a>n||i.sub(t.clone().multiplyScalar(a)).length()<r.r&&a<s&&(s=a)}if(s!==1/0){let n=o.vulnerable,r=o.takeDamage(a*pb,i??this.selectedWeapon),c=e.clone().addScaledVector(t,s);this.debris.sparks(c,t.clone().negate(),n?14:6,n||r>=10),this.monsterSmokeT<=0&&(n||r>=10)&&(this.monsterSmokeT=n?.22:.5,this.explosions.smokePuff(c,n?2.4:1.5,n?3:1,!0)),this.addScore(Math.round(r*2),!0),this.hud.popDamage(r,n)}}addScore(e,t=!1){t?(this.combo=Math.min(9,this.combo+1),this.comboTimer=3.5):this.comboTimer<=0&&(this.combo=1),this.score+=Math.round(e*this.combo),this.hud.setScore(this.score,this.combo)}destroyAt(e,t,n,r=!0){let i=this.world.destroySphere(e.x,e.y,e.z,t);if(i.count>0){r&&(this.score+=i.count,this.hud.setScore(this.score,this.combo)),n>.25&&(this.shake=Math.max(this.shake,Math.min(1.4,n))),this.chunks.markDirty(i.dirty),this.repair.noteDamage(i.dirty,this.time),this.blocksWrecked+=i.count,r&&(this.tutWrecked+=i.count),i.count>12&&this.evacuees.displace(e,i.count/26,this.shelters.targets,this.world),this.debris.burst(e,i.ids,Math.min(26,6+i.count/3)),i.count>4&&this.explosions.boom(e,Math.min(9,2+t));let a=1-Math.min(1,e.distanceTo(this.player.pos)/110);a>.04&&this.time-this.lastBoomSound>.09&&(this.lastBoomSound=this.time,Y.explode(Math.min(1,i.count/60),a)),i.count>=4?this.checkCollapse(e,t):i.count>0&&this.queueCollapse(e)}this.npcs.scare(e,34),this.cars.scare(e,34)}queueCollapse(e){for(let t of this.collapseQueue)if(t.distanceToSquared(e)<100)return;this.collapseQueue.length<24&&this.collapseQueue.push(e.clone())}drainCollapseQueue(){if(this.collapseQueue.length===0||this.time-this.lastCollapseScan<.2)return;let e=this.collapseQueue.shift();this.checkCollapse(e,6)}checkCollapse(e,t){if(this.time-this.lastCollapseScan<.15){this.queueCollapse(e);return}this.lastCollapseScan=this.time;let n=this.world.collapseScan(e.x,e.y,e.z,t);if(!n&&e.y<26&&(n=this.world.foundationScan(e.x,e.z,e.y+t)),!n)return;if(this.chunks.markDirty(n.dirty),this.repair.noteDamage(n.dirty,this.time),this.falling.length>=7){this.debris.burst(e,n.blocks.slice(0,6).map(e=>e[3]),30);return}let r=this.world.groundHeight(e.x,e.z,40),i=iy(n.blocks,r);this.scene.add(i.mesh),this.falling.push(i),n.blocks.length>1500&&this.bark(`buildingDown`)}updateFalling(e){for(let t=this.falling.length-1;t>=0;t--){let n=this.falling[t];if(!cy(n,e))continue;let r=n.mesh.position.clone();if(r.y=n.groundY+1,this.debris.burst(r,n.sampleIds,Math.min(40,10+n.blockCount/8)),this.explosions.boom(r,Math.min(12,4+n.blockCount/60)),n.blockCount>260){let e=r.clone().add(new F(-4,1.5,2)),t=r.clone().add(new F(4,2.5,-2));this.explosions.boom(e,5),this.explosions.boom(t,4),this.explosions.smokePuff(r.clone().setY(r.y+4),8,10,!0),n.blockCount>700&&this.fire.igniteSphere(this.world,r.x,r.y,r.z,4)}let i=1-Math.min(1,r.distanceTo(this.player.pos)/130);i>.04&&Y.explode(Math.min(1,n.blockCount/150),i),this.npcs.scare(r,40),this.cars.scare(r,40),this.scene.remove(n.mesh),n.mesh.geometry.dispose(),this.falling.splice(t,1)}}updatePlaneRiding(e){let t=this.player;if(this.ridingPlane){let n=this.ridingPlane.group.position.y+this.ridingPlane.deckY,r=this.planes.deckUnder(t.pos.x,t.pos.y,t.pos.z,2.5)===this.ridingPlane;if(e&&t.vel.y>0){this.ridingPlane=null,t.onPlatform=!1;return}if(!r){this.ridingPlane=null,t.onPlatform=!1;return}t.pos.y=n,t.vel.y=0,t.grounded=!0,t.onPlatform=!0;return}if(t.vel.y>0){t.onPlatform=!1;return}let n=this.planes.deckUnder(t.pos.x,t.pos.y,t.pos.z,2.5);if(!n){t.onPlatform=!1;return}this.ridingPlane=n,t.pos.y=n.group.position.y+n.deckY,t.vel.y=0,t.grounded=!0,t.onPlatform=!0,this.hud.toast(`AIRBORNE`,`Standing on a passing airliner`,2.5)}notePlanesDowned(e){for(let t of e){this.addScore(400,!0),this.hud.toast(`AIRLINER HIT`,`It is going down — clear the impact zone`,3),this.bark(`planeDown`,!0);let e=t.group.position.clone(),n=1-Math.min(1,e.distanceTo(this.player.pos)/150);this.explosions.boom(e,13),this.debris.burst(e,[16,6,12],26),this.explosions.smokePuff(e,9,10,!0),this.shake=Math.max(this.shake,.6),Y.explode(.7,n),this.ridingPlane===t&&(this.ridingPlane=null)}}trailCrashingPlanes(e){for(let t of this.planes.planes){if(!t.crashing||(t.smokeT-=e,t.smokeT>0))continue;t.smokeT=.05;let n=t.group.position.clone();this.explosions.smokePuff(n,7,3,!0),Math.random()<.5&&this.explosions.boom(n,3.5),Math.random()<.3&&this.debris.burst(n,[16,12],4)}}planeCrash(e){let t=new F(Math.sin(e.heading),0,Math.cos(e.heading));Y.explode(1,1-Math.min(1,e.at.distanceTo(this.player.pos)/200)),this.shake=Math.max(this.shake,1.5);for(let n=0;n<7;n++){let r=e.at.clone().addScaledVector(t,n*9);r.y=this.world.groundHeight(r.x,r.z,60)+2,this.destroyAt(r,n===0?13:10-n*.7,.6),this.explosions.boom(r,12-n),this.explosions.smokePuff(r,12-n,12-n,!0),this.debris.burst(r,[16,6,12,20],30-n*2),this.fire.igniteSphere(this.world,r.x,r.y,r.z,7)}for(let t=0;t<6;t++){let n=e.at.clone();n.y=this.world.groundHeight(n.x,n.z,60)+6+t*5,this.explosions.smokePuff(n,10,6,!0)}this.npcs.scare(e.at,90),this.cars.scare(e.at,90),e.at.distanceTo(this.player.pos)<26&&this.damagePlayer(28),this.addScore(800,!0),this.hud.toast(`AIRLINER DOWN`,`Wreckage burning in the streets`,3.5)}updateAlly(e){if(!this.ally.active)return;let t=null,n=190;if(this.monster&&!this.monster.dying){let e=this.monster.group.position.distanceTo(this.ally.group.position);e<n&&(n=e,t=this.monster.group.position.clone().setY(this.monster.group.position.y+14))}for(let e of this.drones.group.children){let r=e.position.distanceTo(this.ally.group.position);r<n&&(n=r,t=e.position.clone())}this.ally.update(e,this.time,{world:this.world,playerPos:this.player.pos,target:t,fire:(e,t)=>this.allyShot(e,t)})}updateTank(e){if(!this.tank.active)return;let t=null,n=230;if(this.monster&&!this.monster.dying){let e=this.monster.group.position.distanceTo(this.tank.group.position);e<n&&(n=e,t=this.monster.group.position.clone().setY(this.monster.group.position.y+14))}for(let e of this.drones.group.children){let r=e.position.distanceTo(this.tank.group.position);r<n&&(n=r,t=e.position.clone())}this.tank.update(e,this.time,{world:this.world,playerPos:this.player.pos,target:t,fire:(e,t)=>this.tankShell(e,t)})}updateSupportArrivals(){if(!this.supportArrivalArmed||this.hud.busy||this.hud.cardOpen)return;let e=this.supportArrivalChapter,t=[];if(e>=1&&!this.ally.active){let e=this.player.pos.clone();e.x-=14,e.z+=10,e.y=this.world.groundHeight(e.x,e.z,60),this.ally.deploy(e),t.push(`TSUBAKI`)}if(e>=2&&!this.tank.active){let e=this.player.pos.clone();e.x+=22,e.z+=18,e.y=this.world.groundHeight(e.x,e.z,60),this.tank.deploy(e),t.push(`KUROGANE`)}if(e>=3&&!this.digger.active){let e=this.shelters.weakest.pos.clone();e.x+=12,e.z+=10,e.y=this.world.groundHeight(e.x,e.z,60),this.digger.deploy(e),t.push(`DIGGER`)}this.supportArrivalArmed=!1,this.supportArrivalChapter=-1,t.length&&this.hud.toast(`SUPPORT DEPLOYED`,`${t.join(` · `)} now operating in Neo Tokyo`,4)}tankShell(e,t){let n=t.clone().sub(e).normalize(),r=(Math.random()-.5)*this.tank.spread*2,i=(Math.random()-.5)*this.tank.spread,a=Math.cos(r),o=Math.sin(r);n.set(n.x*a-n.z*o,n.y+i,n.x*o+n.z*a).normalize();let s=new z(new Zi(.7,.7,2),new R({color:16769162}));s.position.copy(e),s.lookAt(e.clone().add(n)),this.scene.add(s),this.projectiles.push({pos:e.clone(),vel:n.multiplyScalar(54),life:4,kind:`shell`,mesh:s,dmg:36}),Y.explode(.45,1-Math.min(1,e.distanceTo(this.player.pos)/140)),Math.random()<.3&&this.sayKotetsu(`missed`)}sayKotetsu(e){if(!this.started||this.hud.busy||this.hud.cardOpen||this.barkT>0)return;let t=Ky[e];if(!t||t.length===0)return;let n=this.kotetsuCursor.get(e)??0;this.kotetsuCursor.set(e,(n+1)%t.length),this.barkT=14,this.hud.say([t[n]])}sayJotetsu(e){if(!this.digger.active||!this.started||this.hud.busy||this.hud.cardOpen||this.barkT>0)return;let t=qy[e];if(!t||t.length===0)return;let n=this.jotetsuCursor.get(e)??0;this.jotetsuCursor.set(e,(n+1)%t.length),this.barkT=15,this.hud.say([t[n]])}allyShot(e,t){let n=t.clone().sub(e).normalize(),r=new z(new Zi(.4,.4,1.5),new R({color:16761962}));r.position.copy(e),r.lookAt(t),this.scene.add(r),this.projectiles.push({pos:e.clone(),vel:n.multiplyScalar(78),life:2.4,kind:`ally`,mesh:r,dmg:7}),Y.laser()}updateRadar(){let e=Math.sin(this.camYaw),t=Math.cos(this.camYaw),n=(n,r)=>({dx:n*t-r*e,dz:n*e+r*t}),r=[];if(this.monster&&!this.monster.dying){let e=this.monster.group.position,t=n(e.x-this.player.pos.x,e.z-this.player.pos.z);r.push({...t,kind:`boss`})}for(let e of this.drones.group.children){let t=n(e.position.x-this.player.pos.x,e.position.z-this.player.pos.z);Math.hypot(t.dx,t.dz)<320*1.4&&r.push({...t,kind:`drone`})}for(let e of this.shelters.active){let t=n(e.pos.x-this.player.pos.x,e.pos.z-this.player.pos.z);r.push({...t,kind:e.underAttack?`shelterHit`:`shelter`})}for(let e of this.pickups){let t=n(e.mesh.position.x-this.player.pos.x,e.mesh.position.z-this.player.pos.z);Math.hypot(t.dx,t.dz)<320&&r.push({...t,kind:`pickup`})}if(this.hud.setRadar(r,this.camYaw,320),!this.monster||this.monster.dying){this.hud.setBossPointer(null);return}let i=this.monster.group.position;ob.set(i.x,i.y+this.monster.centerY,i.z);let a=Math.hypot(i.x-this.player.pos.x,i.z-this.player.pos.z),o=ob.clone().project(this.camera);if(o.z<1&&Math.abs(o.x)<.72&&Math.abs(o.y)<.72){this.hud.setBossPointer(null);return}let s=Math.atan2(i.x-this.player.pos.x,i.z-this.player.pos.z)-(this.camYaw+Math.PI);for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;this.hud.setBossPointer(s,a)}playDebrief(){let e=this.bossIndex-1,t=Ly[e];if(!t)return;this.saveProgress();let n=Math.max(0,this.score-this.chapterStartScore),r=Math.max(0,this.deaths-this.chapterStartDeaths),i=Math.max(0,this.blocksWrecked-this.chapterStartDamage),a=Math.round(this.player.hp/this.player.maxHp*100),o=r===0&&a>=75&&i<180?`S`:r===0&&a>=45&&i<350?`A`:r<=1?`B`:`C`;setTimeout(()=>{this.hud.cardOpen||this.hud.showCard(`CHAPTER ${t.no} COMPLETE`,`COMBAT RANK · ${o}`,`Score earned: <b>${n.toLocaleString()}</b><br/>Terra-Armor integrity: <b>${a}%</b><br/>City blocks damaged: <b>${i}</b><br/>Redeployments: <b>${r}</b>`)},1e3),this.hud.say(t.debrief),this.ally.active&&this.lateMemoryIdx<Gy.length&&e%2==1?(this.hud.say(Gy[this.lateMemoryIdx++]),this.idleChatterT=60):this.memoryIdx<Wy.length&&(this.hud.say(Wy[this.memoryIdx++]),this.idleChatterT=60),e===9&&(this.hud.setObjective(`The rift is sealed — hold the line`),setTimeout(()=>{this.hud.showCard(`EPILOGUE`,`NEO TOKYO STANDS`,`The bay is quiet for the first time in weeks.<br/>The rift is closed — but the seam it tore is still there,<br/>and the fractures are spreading.<br/><br/><b>Sealing it from this side has stopped working.</b>`).then(()=>this.hud.say(By))},7e3)),e===Ly.length-1&&!this.campaignOver&&(this.campaignOver=!0,this.hud.setObjective(`The seam is gone — nothing left to hold`),setTimeout(()=>{this.hud.showCard(`EPILOGUE`,`THE SHELTERS ARE CLEAR`,`The seam is gone. Not sealed — gone.<br/>Rei closed it from the inside, three years late,<br/>and she asked about the shelters first.<br/><br/><b>Endless deployment begins now.</b>`).then(()=>this.hud.say(zy))},9e3))}bark(e,t=!1){if(!this.started||this.hud.cardOpen||this.barkT>0&&!t||e===this.lastBark&&!t||this.hud.busy&&!t)return;let n=Hy[e];if(!n||n.length===0)return;let r=this.barkCursor.get(e)??Math.floor(Math.random()*n.length),i=null;for(let e=0;e<n.length;e++){let t=n[(r+e)%n.length];if(this.hasJoined(t.who)){i=t,r=(r+e+1)%n.length;break}}i&&(this.barkCursor.set(e,r),this.barkT=t?9:16,this.lastBark=e,this.idleChatterT=34,this.hud.say([i]))}hasJoined(e){return e.includes(`HINATA`)?this.ally.active:e.includes(`KOTETSU`)?this.tank.active:!e.includes(`JOTETSU`)||this.digger.active}sayAbout(e){if(this.hud.busy||this.hud.cardOpen)return;let t=Uy[e];!t||t.length===0||(this.hud.say([t[Math.floor(Math.random()*t.length)]]),this.barkT=Math.max(this.barkT,8))}updateChatter(e){this.barkT-=e,this.idleChatterT-=e,this.supportCallT-=e;let t=this.player.hp/this.player.maxHp;if(t>0&&t<.28&&this.bark(`lowHealth`),this.combo>=5&&this.bark(`bigCombo`),this.ally.active&&(t>0&&t<.3?this.bark(`hinataWorried`):this.drones.count>0&&Math.random()<.02&&this.bark(`hinataBanter`)),this.drones.count>=6&&this.bark(`droneSwarm`),this.monster&&!this.monster.dying?(this.monster.hp/this.monster.maxHp<.2&&this.bark(`bossHurt`),this.monster.group.position.distanceTo(this.player.pos)>320&&this.bark(`bossFar`),this.monster.vulnerable&&this.supportCallT<=0&&!this.hud.busy&&(this.supportCallT=18,this.ally.active?this.hud.say([{who:`HINATA · PILOT`,text:`Core is open! I have your flank — go, senpai!`}]):this.tank.active&&this.hud.say([{who:`KOTETSU · SUPPORT`,text:`It stopped moving! Even I can hit that — probably!`}])),this.monster.name!==this.monsterBarkFor&&(this.monsterBarkFor=this.monster.name,this.monsterBarkT=12),this.monsterBarkT-=e,this.monsterBarkT<=0&&(this.monsterBarkT=20+Math.random()*14,this.sayAbout(this.monster.name))):this.monsterBarkFor=``,this.blocksWrecked>700&&this.blocksWrecked<=2600&&(this.digger.active?this.sayJotetsu(`damage`):this.bark(`cityDamage`)),this.blocksWrecked>2600&&(this.blocksWrecked=0,this.digger.active?this.sayJotetsu(`damage`):this.bark(`heavyDestruction`)),this.idleChatterT<=0&&!this.monster&&this.drones.count===0){this.idleChatterT=45;let e=this.ayaHinataIdx<Jy.length?Jy[this.ayaHinataIdx]:null,t=!!e&&e.every(e=>this.hasJoined(e.who));this.ally.active&&t&&this.memoryIdx%2==1&&!this.hud.busy&&!this.hud.cardOpen?(this.hud.say(Jy[this.ayaHinataIdx++]),this.barkT=20):this.memoryIdx<Wy.length&&!this.hud.busy&&!this.hud.cardOpen?(this.hud.say(Wy[this.memoryIdx++]),this.barkT=20):this.bark(`idle`)}}warnShelters(){let e=this.shelters.anyUnderAttack;if(e){this.hud.setObjective(`DEFEND `+e.name+` — `+Math.round(e.hp)+`%`),this.bark(e.hp<40?`shelterCritical`:`shelterAttacked`,e.hp<40);return}let t=this.shelters.fullest,n=t.people/t.capacity;n>.6&&(this.hud.setObjective(t.name+` — `+Math.round(t.people)+`/`+Math.round(t.capacity)+` SHELTERED`),n>.8&&this.bark(`shelterFilling`,n>.92))}endRun(e,t){this.gameOver=!0,this.clearProgress(),this.slowmo=1.6,this.shake=1.6,Y.explode(1,1),this.hud.clearComms(),this.hud.say(t===`destroyed`?Hy.shelterLost:Hy.shelterOverfull);let n=`Score <b>${this.score.toLocaleString()}</b> · Wave <b>${this.wave}</b>`;this.hud.showGameOver(t===`destroyed`?`THE LINE BROKE`:`NO ROOM LEFT`,t===`destroyed`?e.name+` IS GONE`:e.name+` IS OVERWHELMED`,t===`destroyed`?`The shelter could not hold.<br/><br/>${n}<br/><br/>Neo Tokyo needed you somewhere else.`:`Too many people, too little city left standing.<br/>They had nowhere to put them.<br/><br/>${n}`).then(()=>this.restart())}retryLatestFinishedChapter(e){let t=this.latestFinishedChapter,n=Math.max(0,t),r={...this.player.abilities},i=new Set(this.unlockedWeapons),a=this.selectedWeapon,o=this.powerLevel,s=this.power,c=this.memoryIdx,l=this.lateMemoryIdx,u=this.ayaHinataIdx,d=new Map(this.kotetsuCursor);this.restart(),this.latestFinishedChapter=t,this.bossIndex=n,this.bossTimer=2,this.wave=n,this.player.abilities=r,this.player.model.setCrimsonEdge(r.blades),this.player.model.setAegisArmor(r.shield),this.unlockedWeapons=i,this.powerLevel=o,this.power=s,this.memoryIdx=c,this.lateMemoryIdx=l,this.ayaHinataIdx=u,this.kotetsuCursor=d,r.beam&&(this.hud.unlock(`beam`,`<b>E (hold)</b> PLASMA BEAM`),this.hud.setRangedSlot(`PLASMA BEAM`)),r.thrust&&this.hud.unlock(`boots`,`<b>SPACE</b> OVERDRIVE THRUSTERS`),this.player.model.setOverdrive(r.thrust),r.dash&&(this.hud.unlockDash(),this.touch?.unlockDash()),r.nova&&this.hud.unlock(`nova`,this.novaLabel()),r.quake&&this.hud.unlock(`nova`,this.novaLabel()),r.blades&&this.hud.unlock(`blades`,`CRIMSON EDGE`);for(let e of i)this.hud.unlockWeapon(e),this.touch?.unlockWeapon(e);o>1&&this.hud.setPowerLevel(o),this.selectWeapon(i.has(a)?a:`saber`),this.hud.setWave(this.wave),this.hud.setObjective(`RETRY CHAPTER ${n+1} — EVACUATE ${e.name}`),this.hud.toast(`SHELTER OVERFLOW`,`Returning to Chapter ${n+1}`,3.5)}jumpToChapter(e){this.endTutorial();let t=Math.max(0,Math.min(Ly.length-1,Math.floor(e)));this.hud.dismissStart(),this.started=!0,Y.ensure(),Y.startMusic(`explore`),this.restart();let n=[`beam`,`thrust`,`nova`,`shield`,`railgun`,`blades`,`quake`,`vulcan`,`flamer`,`aqua`];this.hud.suppressToasts=!0;for(let e=0;e<Math.min(t,n.length);e++)this.grantReward(n[e]);this.hud.suppressToasts=!1,this.bossIndex=t,this.latestFinishedChapter=t-1,this.wave=t,this.bossTimer=.2,this.droneBase=Math.min(14,4+Math.floor(t*.75)),this.drones.target=this.droneBase,this.deploySupportFromEarlierChapters(t),this.hud.setWave(t),this.hud.setObjective(`DEBUG · Preparing Chapter ${t+1}`),this.hud.toast(`DEBUG CHAPTER JUMP`,`Loading Chapter ${t+1} · ${Ly[t].title}`,2.5)}deploySupportFromEarlierChapters(e){let t=(e,t,n)=>{let r=this.player.pos.clone();r.x+=t,r.z+=n,r.y=this.world.groundHeight(r.x,r.z,60),e.deploy(r)};e>1&&t(this.ally,-14,10),e>2&&t(this.tank,22,18),e>3&&t(this.digger,30,-16)}pauseIfPlaying(){this.started&&!this.paused&&!this.gameOver&&!this.hud.cardOpen&&this.setPaused(!0)}releaseControls(){this.attackHeld=!1,this.charging=!1,this.keys.clear()}setPaused(e){this.paused=e,this.hud.setPaused(e,{score:this.score,wave:this.wave,deaths:this.deaths}),e?(this.releaseControls(),document.pointerLockElement&&document.exitPointerLock()):this.touch||this.lockPointer()}restart(){this.monster&&(this.scene.remove(this.monster.group),this.monster instanceof wh&&this.monster.removeSegmentsFrom(this.scene),this.monster=null),this.hud.hideBoss();for(let e of this.projectiles)this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.projectiles.length=0,this.due.length=0;for(let e of this.falling)this.scene.remove(e.mesh),e.mesh.geometry.dispose();this.falling.length=0;for(let e of this.pickups)this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.pickups.length=0,this.score=0,this.combo=1,this.comboTimer=0,this.wave=0,this.deaths=0,this.bossIndex=0,this.latestFinishedChapter=-1,this.bossTimer=14,this.powerLevel=1,this.power=1,this.droneBase=4,this.drones.clear(),this.drones.target=this.droneBase,this.warnedContact=!1,this.lastSpawnFar=!1,this.notedReiPattern=!1,this.revenantBeats.clear(),this.unlockedWeapons=new Set([`saber`,`rifle`]),this.player.abilities={beam:!1,boots:!0,thrust:!1,dash:!1,nova:!1,shield:!1,blades:!1,quake:!1},this.player.model.setCrimsonEdge(!1),this.player.model.setAegisArmor(!1),this.player.model.setOverdrive(!1),this.player.respawn(),this.ridingPlane=null,this.slowmo=0,this.hitStop=0,this.impactZoom=0,this.dashCameraT=0,this.dashT=0,this.dashFxT=0,this.player.model.setDashThrusters(!1),this.defenseWing.reset(),this.defenseWingAnnounced=!1,this.defenseLossCursor=0,this.evadeT=0,this.bossBounceT=0,this.evadeRewarded=!1,this.counterWindow=0,this.crimsonCooldown=0,this.redeploying=!1,this.kick.set(0,0,0),this.camRoll=0,this.rollTarget=0,this.bossIntroT=0,this.shake=0,this.cameraReady=!1,this.barkT=0,this.lastBark=``,this.barkCursor.clear(),this.blocksWrecked=0,this.monsterBarkFor=``,this.memoryIdx=0,this.lateMemoryIdx=0,this.ayaHinataIdx=0,this.kotetsuCursor.clear(),this.jotetsuCursor.clear(),this.diggerChatterT=32,this.ally.retire(),this.tank.retire(),this.digger.retire(),this.supportArrivalChapter=-1,this.supportArrivalArmed=!1,this.diggerWorkTarget=null,this.shelters.reset(),this.evacuees.reset(),this.gameOver=!1,this.hud.closeCard(),this.hud.clearComms(),this.campaignOver=!1,this.hud.resetUnlocks(),this.hud.setRangedSlot(`RIFLE`),this.hud.setScore(0,1),this.hud.setWave(0),this.hud.setObjective(`Explore Neo Tokyo — something big is coming`),this.selectWeapon(`saber`),this.beginTutorial(),this.setPaused(!1),this.hud.toast(`REDEPLOYED`,`New run — the city is whole again`,3)}spawnPickup(e){let t=new z(new Zi(2.2,2.2,2.2),new R({color:6091424,transparent:!0,opacity:.9}));t.position.copy(e),this.scene.add(t),this.pickups.push({mesh:t,spin:1+Math.random(),life:26})}updatePickups(e){for(let t=this.pickups.length-1;t>=0;t--){let n=this.pickups[t];n.life-=e,n.mesh.rotation.y+=n.spin*e,n.mesh.rotation.x+=n.spin*.4*e;let r=this.world.groundHeight(n.mesh.position.x,n.mesh.position.z,60)+2.5;n.mesh.position.y+=(r-n.mesh.position.y)*Math.min(1,e*2.2),n.mesh.position.y+=Math.sin(this.time*3+t)*.02,n.mesh.material.opacity=n.life<2?n.life/2*.9:.9;let i=n.mesh.position.distanceTo(this.player.pos)<9;i&&(this.player.heal(18),this.hud.toast(`+18 REPAIR`,`Salvage recovered`,1.2),this.bark(`repaired`),Y.jingle(),this.addScore(40,!1)),(i||n.life<=0)&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.pickups.splice(t,1))}}weakPointBonus(e){let t=this.monster;return t?(t.corePos(ob),ob.distanceTo(e)<8?2.1:1):1}announcePhase(e){let t=this.monster;if(!t||(t.phaseAnnounce=0,e===1))return;if(this.slowmo=e===3?.55:.35,this.shake=e===3?1.25:.85,this.hitStop=Math.max(this.hitStop,.06),t instanceof Ih){Y.phaseStinger(e===3),this.revenantBeat(e),this.hud.toast(e===3?`IT HAS WORKED IT OUT`:`IT IS REMEMBERING`,e===3?`TA-00 has stopped defending itself entirely.`:`TA-00 is comparing what it sees against what it remembers.`,3.5);return}Y.explode(.8,1),Y.phaseStinger(e===3);let n=t.group.position.clone().setY(t.group.position.y+14);this.explosions.boom(n,e===3?13:9);let r=this.player.pos.clone().sub(t.group.position).setY(0),i=r.length();i>.001&&i<70&&(this.player.knockback(r,30+(1-i/70)*34,9),this.addKick(r,4)),this.hud.toast(e===3?`⚠ ENRAGED ⚠`:`IT IS CHANGING`,e===3?`${t.name} has nothing left to lose — it is faster and it is not stopping.`:`${t.name} is taking this seriously now.`,3),this.bark(e===3?`bossEnrage`:`bossPhase`,e===3)}revenantBeat(e){let t=e===3?`phase3`:`phase2`;this.revenantBeats.has(t)||(this.revenantBeats.add(t),this.hud.clearComms(),this.hud.say(Ry[t]))}warnNextContact(){if(this.campaignOver||this.monster||this.gameOver)return;let e=Math.max(0,this.bossTimer),t=e>7?.55:e>3?.85:1.15;this.drones.target=Math.max(2,Math.round(this.droneBase*t)),!(e>10)&&(this.shelters.anyUnderAttack||(this.hud.setObjective(e>3?`NEXT CONTACT IN ${Math.ceil(e)}s — hold the line`:`CONTACT IMMINENT — brace`),e<=5&&!this.warnedContact&&(this.warnedContact=!0,this.bark(`incoming`,!0))))}updateRevenant(e){let t=e.adaptionTo(this.selectedWeapon);if(e.adaptedTo){let t=Qy.find(t=>t.id===e.adaptedTo);this.hud.toast(`IT HAS LEARNED THAT`,`${t?.label??e.adaptedTo.toUpperCase()} is barely scratching it now — switch.`,3.5),this.bark(`revenantAdapt`,!0),e.adaptedTo=null}if(!this.shelters.anyUnderAttack&&t>.3){let e=Math.round(t*100);this.hud.setObjective(t>.85?`IT HAS READ YOUR ${Qy.find(e=>e.id===this.selectedWeapon)?.label??`WEAPON`} — SWITCH`:`ADAPTING TO YOUR LOADOUT — ${e}%`)}e.reiPattern&&!this.notedReiPattern&&(this.notedReiPattern=!0,this.bark(`reiPattern`,!0))}advanceLine(e){let t=new F(lu.x*e.frac,0,lu.z*e.frac);t.y=this.world.groundHeight(t.x,t.z,90);let n=Math.max(0,e.frac-.11),r=new F(lu.x*n,0,lu.z*n);return r.y=this.world.groundHeight(r.x,r.z,90),this.shelters.consolidate(r,e.name),this.hud.toast(`THE LINE HAS MOVED`,`${e.name} — the shelter is behind you`,4),t}corruptMonster(e,t){e.maxHp=e.hp=Math.round(e.maxHp*(1.35+t*.6)),e.phase=2;for(let n of e.roots())n.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material,i=.3+t*.34,a=n.geometry.getAttribute(`color`);if(!(r.vertexColors&&r.isMeshBasicMaterial))if(r.vertexColors&&a){n.geometry=n.geometry.clone();let e=n.geometry.getAttribute(`color`);for(let t=0;t<e.count;t++)e.setXYZ(t,e.getX(t)+(mb.r-e.getX(t))*i,e.getY(t)+(mb.g-e.getY(t))*i,e.getZ(t)+(mb.b-e.getZ(t))*i);e.needsUpdate=!0}else r.color.lerp(mb,i)})}tuneCampaignBoss(e,t){let n=e instanceof Ih?1.68:t>=10?1.18+(t-10)*.025:1.14+t*.035;e.maxHp=e.hp=Math.round(e.maxHp*n*this.diff.bossHp),e instanceof Ih&&(e.resistFloor=this.settings.difficulty===`story`?.55:0)}beginTutorial(){if(this.bossIndex>0||this.wave>0||this.latestFinishedChapter>=0||this.taught){this.endTutorial();return}this.tutorial=new Zy,this.tutPainted=null,this.drones.target=0,this.tutWrecked=0,this.clearTutorialMarker()}endTutorial(){this.tutorial&&(this.tutorial=null,this.tutPainted=null,this.clearTutorialMarker(),this.drones.target=this.droneBase)}clearTutorialMarker(){this.tutMarker&&(this.scene.remove(this.tutMarker),this.tutMarker.geometry.dispose(),this.tutMarker.material.dispose(),this.tutMarker=null)}markCondemnedBuilding(){let e=null;for(let t=0;t<40;t++){let n=t/40*Math.PI*2;for(let t of[26,40,56]){let r=Math.round(this.player.pos.x+Math.sin(n)*t),i=Math.round(this.player.pos.z+Math.cos(n)*t),a=this.world.groundHeight(r,i);Wl(this.world.getBlock(r,a-1,i))||a>=8&&a<=26&&(!e||t<e.d)&&(e={x:r,z:i,h:a,d:t})}}if(!e)return;let t=e.h+14,n=new z(new Zi(9,t,9),new R({color:16761935,transparent:!0,opacity:.34,depthWrite:!1,blending:2}));n.position.set(e.x+.5,t/2,e.z+.5),this.scene.add(n),this.tutMarker=n}updateTutorial(e){let t=this.tutorial;if(!t)return;let n=this.world.groundHeight(this.player.pos.x,this.player.pos.z);t.update(e,{altitude:this.player.pos.y-n,wrecked:this.tutWrecked}),t.justCleared&&(this.hud.toast(t.justCleared[0],t.justCleared[1],3),Y.jingle()),t.pending&&!this.hud.cardOpen&&(t.step?.id===Yy[0].id?this.hud.say(t.pending):this.hud.sayNow(t.pending));let r=t.step;if(r&&r.id!==this.tutPainted&&(this.tutPainted=r.id,this.hud.setObjective(r.objective),this.clearTutorialMarker(),r.id===`strike`&&this.markCondemnedBuilding()),this.tutMarker){let e=this.tutMarker.material;e.opacity=.34+Math.sin(this.time*2.4)*.12}t.complete&&(this.taught=!0,this.endTutorial(),this.hud.setObjective(`Hold the line — first contact inbound`),this.bossTimer=Math.max(this.bossTimer,8))}updateBreach(e){if(this.tutorial||this.campaignOver||this.gameOver||this.paused)return;if(this.breachMouth){this.breachDrip-=e,this.breachDrip<=0&&this.breachSpawns>0&&this.sky.tearOpen>.45&&(this.breachDrip=.42,this.breachSpawns--,this.drones.spawnAt(this.breachMouth.x+(Math.random()-.5)*14,this.breachMouth.y+(Math.random()-.5)*10,this.breachMouth.z+(Math.random()-.5)*14),this.explosions.boom(this.breachMouth.clone(),5),Y.zap(.5)),this.sky.tearActive||(this.breachMouth=null);return}if(this.monster||(this.breachTimer-=e,this.breachTimer>0))return;this.breachTimer=95+Math.random()*70;let t=this.camYaw+Math.PI+(Math.random()-.5)*1.4,n=70+Math.random()*50,r=this.player.pos.x+Math.sin(t)*n,i=this.player.pos.z+Math.cos(t)*n,a=this.world.groundHeight(r,i,60);this.breachMouth=this.sky.openTear(r,i,a),this.breachSpawns=3+Math.floor(Math.random()*3),this.breachDrip=1.1,this.shake=Math.max(this.shake,.5),Y.explode(.6,.8),this.hud.toast(`SEAM BREACH`,`The tear opened over the ward — contacts coming through`,4),this.hud.busy||this.hud.say([{who:X,text:`Kuroki, the seam just opened over you. Whatever comes out of that, it did not walk here.`}])}plowBoss(e){if(e.dying||e.dead)return;let t=e.group.position,n=this.bossPlowFrom;if(n.x===0&&n.z===0&&n.y===0){n.copy(t);return}if(Math.hypot(t.x-n.x,t.z-n.z)<3)return;n.copy(t);let r=Math.max(4,e.hitRadius*.5);this.plowPoint.set(t.x,t.y+e.centerY*.45,t.z),this.destroyAt(this.plowPoint,r,.18,!1),this.plowPoint.set(t.x,t.y+e.centerY*.12,t.z),this.destroyAt(this.plowPoint,r*.8,0,!1)}veilBossFeet(e){let t=e.group.position;if(e.dying||e.dead||this.chunks.isMeshed(t.x,t.z)){this.sky.hideFootCloud();return}let n=t.y+Math.min(6,e.centerY*.22);this.sky.showFootCloud(t.x,n,t.z,e.hitRadius*.9)}bounceFromBoss(e,t,n){if(this.bossBounceT>0||e.dying)return;let r=this.player.pos.clone().sub(e.group.position).setY(0);r.lengthSq()<.001&&r.set(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw)),r.normalize(),this.player.knockback(r,t,n),this.player.model.flinchT=Math.max(this.player.model.flinchT,.28),this.addKick(r,Math.min(4.2,t*.075)),this.shake=Math.max(this.shake,Math.min(1,t*.018)),this.bossBounceT=.48}resolveBossContact(e){if(this.bossBounceT>0||this.evadeT>0||this.bossIntroT>0||e.dying)return;let t=this.player.pos.x-e.group.position.x,n=this.player.pos.z-e.group.position.z,r=e.hitRadius*.68+2.2;if(t*t+n*n>=r*r)return;let i=this.player.pos.y-e.group.position.y;i<-2||i>e.centerY*1.35||(this.bounceFromBoss(e,34+Math.min(18,e.hitRadius*.65),8.5),Y.thud())}updateBosses(e){if(this.monster||this.sky.hideFootCloud(),this.monster){let t={world:this.world,playerPos:this.player.pos,destroyAt:(e,t,n)=>this.destroyAt(e,t,n),damagePlayer:e=>this.damagePlayer(e),fireRocket:(e,t)=>this.fireRocket(e,t),throwBoulder:(e,t)=>this.throwBoulder(e,t),zapAt:e=>this.zapAt(e),igniteAt:(e,t)=>{this.fire.igniteSphere(this.world,e.x,e.y,e.z,t)},monsterBeam:(e,t,n,r)=>this.monsterBeam(e,t,n,r),floodAt:(e,t)=>{let n=this.flood.floodSphere(this.world,e.x,e.z,t);n.size&&this.chunks.markDirty(n)}};if(this.monster.update(e*this.diff.tempo,this.time,t),this.plowBoss(this.monster),this.resolveBossContact(this.monster),this.veilBossFeet(this.monster),this.hud.setBossHP(this.monster.hp/this.monster.maxHp,this.monster.phase,this.monster.vulnerable),this.monster.phaseAnnounce&&this.announcePhase(this.monster.phaseAnnounce),this.monster instanceof Ih&&this.updateRevenant(this.monster),this.monster.dying&&this.monster.hp<=0&&!this.monster.dead&&this.monster._rewarded!==!0){this.monster._rewarded=!0,this.hud.hideBoss(),this.addScore(1e3+this.wave*250,!0),this.slowmo=1.1,this.shake=1.4,this.explosions.boom(this.monster.group.position.clone().setY(this.monster.group.position.y+14),16),this.grantReward(this.monster.reward),Y.victoryStinger(),this.ally.active&&!this.hud.busy?this.hud.say([{who:`HINATA · PILOT`,text:`Confirmed down! That was incredible, senpai!`}]):this.tank.active&&!this.hud.busy&&this.hud.say([{who:`KOTETSU · SUPPORT`,text:`See? Perfect support fire. I definitely meant all of that.`}]);let e=this.bossIndex-1;Ly[e]&&(this.latestFinishedChapter=Math.max(this.latestFinishedChapter,e)),this.playDebrief()}this.monster.dead&&(this.scene.remove(this.monster.group),this.monster instanceof wh&&this.monster.removeSegmentsFrom(this.scene),this.monster=null,this.bossTimer=13,Y.setMusicMode(`explore`),this.campaignOver||this.hud.setObjective(`Clear the drones — next contact inbound`));return}if(this.tutorial){this.bossTimer=Math.max(this.bossTimer,6);return}if(this.bossTimer-=e,this.warnNextContact(),this.bossTimer>0||this.hud.busy||this.hud.cardOpen)return;let t=this.player.abilities.thrust&&!this.lastSpawnFar,n=this.bossIndex===0&&this.wave===0?0:Math.random(),r=t&&n>=.78,i=r?320+Math.random()*180:n<.42?90+Math.random()*40:170+Math.random()*110;this.lastSpawnFar=r;let{x:a,z:o}=this.landingSite(this.player.pos.x,this.player.pos.z,()=>i),s=[{make:(e,t)=>new Sh(e,t),toast:[`⚠ KAIJU SIGNAL ⚠`,`GORGOSAUR is tearing through the city. Defeat it to learn the BEAM.`]},{make:(e,t)=>new Ch(e,t),toast:[`⚠ AIRBORNE THREAT ⚠`,`MISSILE MAW inbound. Defeat it for OVERDRIVE THRUSTERS.`]},{make:(e,t)=>new wh(e,t),toast:[`⚠ SEISMIC WEAVE ⚠`,`VOLT SERPENT surfacing. Defeat it to learn the NOVA PULSE.`]},{make:(e,t)=>new Th(e,t),toast:[`⚠ HEAVY FOOTFALLS ⚠`,`IRON COLOSSUS approaching. Plated — hit it when it is open, and do not let up.`]},{make:(e,t)=>new Eh(e,t),toast:[`⚠ SHADOW OVERHEAD ⚠`,`SKY REAVER circling above. Defeat it to salvage its RAILGUN.`]},{make:(e,t)=>new Dh(e,t),toast:[`⚠ RAPID MOVEMENT ⚠`,`CRIMSON MANTIS closing fast. Defeat it to forge the CRIMSON EDGE.`]},{make:(e,t)=>new Oh(e,t),toast:[`⚠ MOLTEN MASS ⚠`,`MAGMA GOLEM erupting. Defeat it to overcharge the NOVA PULSE.`]},{make:(e,t)=>new kh(e,t),toast:[`⚠ TREMORS ⚠`,`DEEP MAW burrowing below. Defeat it to mount HEAD VULCANS.`]},{make:(e,t)=>new Ah(e,t),toast:[`⚠ FIRESTORM ⚠`,`CINDER WYRM torching the district. Defeat it to claim its FLAMETHROWER.`]},{make:(e,t)=>new jh(e,t),toast:[`⚠ FLOOD WARNING ⚠`,`TIDE LEVIATHAN surfacing. Defeat it to claim its AQUA BLASTER.`]},{make:(e,t)=>new Th(e,t),toast:[`⚠ SEAM-TOUCHED ⚠`,`A COLOSSUS is holding the causeway. It has been in there a long time.`]},{make:(e,t)=>new kh(e,t),toast:[`⚠ THE GROUND IS MOVING ⚠`,`Something is running under the shallows.`]},{make:(e,t)=>new Dh(e,t),toast:[`⚠ FAST MOVER ⚠`,`Contact on the dead ground — closing quickly.`]},{make:(e,t)=>new Eh(e,t),toast:[`⚠ OVERHEAD ⚠`,`It has been circling the approach since before you arrived.`]},{make:(e,t)=>new Oh(e,t),toast:[`⚠ THE MOUTH ⚠`,`The seam is defending itself. Break through.`]},{make:(e,t)=>new Ih(e,t),toast:[`⚠ TA-00 · REVENANT ⚠`,`It has your moveset and it learns. Do not lean on one weapon.`]}];if(this.wave++,this.hud.setWave(this.wave),this.warnedContact=!1,this.droneBase=Math.min(14,4+Math.floor(this.wave*.75)),this.drones.target=this.droneBase,this.bossIndex<s.length){let e=this.bossIndex,t=s[this.bossIndex++],n=Ly[e]?.advance,r=a,i=o;if(n){let e=this.advanceLine(n);({x:r,z:i}=this.landingSite(e.x,e.z,()=>70+Math.random()*90))}this.monster=t.make(r,i),this.bossPlowFrom.set(0,0,0),this.tuneCampaignBoss(this.monster,e),this.chapterStartScore=this.score,this.chapterStartDeaths=this.deaths,this.chapterStartDamage=this.blocksWrecked,e>=10&&!(this.monster instanceof Ih)&&(this.monster.reward=`none`),n&&!(this.monster instanceof Ih)&&this.corruptMonster(this.monster,n.frac),(e>=1&&!this.ally.active||e>=2&&!this.tank.active||e>=3&&!this.digger.active)&&(this.supportArrivalChapter=e,this.supportArrivalArmed=!1);let c=Ly[e];this.hud.showCard(`CHAPTER ${c.no}`,c.title,c.cold).then(()=>{this.beginBossIntro(this.monster?.name??t.toast[0],t.toast[1]),this.hud.say(c.brief),this.supportArrivalChapter===e&&(this.supportArrivalArmed=!0)})}else{let e=[Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh],t=e[Math.floor(Math.random()*e.length)],n=new t(a,o);n.maxHp=n.hp=Math.round(n.maxHp*(1.45+this.powerLevel*.22+(this.wave-s.length)*.17)),n.reward=`repair`,this.monster=n,this.bossPlowFrom.set(0,0,0),this.hud.toast(`⚠ WAVE `+this.wave+` ⚠`,n.name+` detected.`,3),this.beginBossIntro(n.name,`Escalating hostile signature · endless deployment`),this.hud.say([Vy[this.wave%Vy.length]])}this.monster instanceof wh&&this.monster.addSegmentsTo(this.scene),this.scene.add(this.monster.group),this.hud.showBoss(this.monster.name),this.hud.setObjective(`Destroy `+this.monster.name),this.taughtWeakPoint||(this.taughtWeakPoint=!0,setTimeout(()=>{this.monster&&!this.monster.dying&&this.hud.toast(`WEAK POINT: DORSAL CORE`,`Strike high on its back for 2.1x damage`,4)},5200)),Y.setMusicMode(this.monster instanceof Ih?`revenant`:`boss`),Y.bossStinger(this.monster instanceof Ih)}landingSite(e,t,n){let r={x:e,z:t},i=-1;for(let a=0;a<16;a++){let a=Math.random()*Math.PI*2,o=n(),s=e+Math.sin(a)*o,c=t+Math.cos(a)*o,l=1/0;for(let e of this.shelters.active)l=Math.min(l,Math.hypot(s-e.pos.x,c-e.pos.z));if(l>=86)return{x:s,z:c};l>i&&(i=l,r={x:s,z:c})}return r}beginBossIntro(e,t){this.bossIntroT=this.bossIntroDuration,this.introShot=void 0,this.hud.showBossIntro(e,t),this.shake=Math.max(this.shake,.3),Y.roar()}unlockEverything(){let e=this.player.abilities;e.beam=e.boots=e.thrust=e.dash=e.nova=e.shield=e.blades=e.quake=!0,this.player.model.setCrimsonEdge(!0),this.player.model.setAegisArmor(!0),this.player.model.setOverdrive(!0),this.hud.unlockDash(),this.touch?.unlockDash(),this.hud.unlock(`beam`,`<b>E (hold)</b> PLASMA BEAM`),this.hud.setRangedSlot(`PLASMA BEAM`),this.hud.unlock(`boots`,`<b>SPACE</b> OVERDRIVE THRUSTERS`),this.hud.unlock(`nova`,`<b>Q</b> NOVA PULSE`),this.hud.unlock(`nova`,this.novaLabel()),this.hud.unlock(`blades`,`CRIMSON EDGE`),this.touch?.unlock(`beam`),this.touch?.unlock(`nova`);for(let e of Qy)this.unlockedWeapons.add(e.id),this.hud.unlockWeapon(e.id);this.selectWeapon(`saber`)}grantWeapon(e,t,n){this.unlockedWeapons.add(e),this.hud.unlockWeapon(e),this.touch?.unlockWeapon(e),this.selectWeapon(e),this.hud.toast(t,n,5)}grantReward(e){if(e===`none`){this.player.heal(28),this.hud.toast(`SALVAGE RECOVERED`,`Integrity restored · no duplicate upgrade`,3.5);return}switch(Y.jingle(),e){case`beam`:this.player.abilities.beam=!0,this.touch?.unlock(`beam`),this.hud.unlock(`beam`,`<b>E (hold)</b> PLASMA BEAM`),this.hud.setRangedSlot(`PLASMA BEAM`),this.hud.toast(`BEAM UNLOCKED`,`Hold E to fire the plasma beam`,5);break;case`thrust`:this.player.abilities.thrust=!0,this.player.abilities.dash=!0,this.player.model.setOverdrive(!0),this.hud.unlock(`boots`,`<b>SPACE</b> OVERDRIVE THRUSTERS`),this.hud.unlockDash(),this.touch?.unlockDash(),this.hud.toast(`OVERDRIVE ONLINE`,`SHIFT dodges further and recovers faster · boost runs hotter`,5);break;case`nova`:this.player.abilities.nova=!0,this.touch?.unlock(`nova`),this.hud.unlock(`nova`,this.novaLabel()),this.hud.toast(`NOVA PULSE UNLOCKED`,`Press Q for a devastating shockwave`,5);break;case`shield`:this.player.abilities.shield=!0,this.player.model.setAegisArmor(!0),this.hud.toast(`AEGIS ARMOR ONLINE`,`Reinforced plating deployed · incoming damage reduced by 35%`,5);break;case`blades`:this.player.abilities.blades=!0,this.player.model.setCrimsonEdge(!0),this.hud.unlock(`blades`,`CRIMSON EDGE`),this.selectWeapon(`saber`),this.hud.toast(`CRIMSON EDGE FORGED`,`Red laser saber · 60% stronger strikes`,5);break;case`quake`:this.player.abilities.quake=!0,this.player.abilities.nova||(this.player.abilities.nova=!0,this.touch?.unlock(`nova`)),this.hud.unlock(`nova`,this.novaLabel()),this.hud.toast(`NOVA PULSE OVERCHARGED`,`The pulse now ruptures the ground it lands on`,5);break;case`railgun`:this.grantWeapon(`railgun`,`RAILGUN ACQUIRED`,`Weapon 4 · a piercing lance that bores through city blocks`);break;case`vulcan`:this.grantWeapon(`vulcan`,`HEAD VULCANS ONLINE`,`Weapon 5 · hold ATTACK for rapid-fire chatter`);break;case`flamer`:this.grantWeapon(`flamer`,`FLAMETHROWER SALVAGED`,`Weapon 6 · hold ATTACK to set the city ablaze`);break;case`aqua`:this.grantWeapon(`aqua`,`AQUA BLASTER SALVAGED`,`Weapon 7 · hold ATTACK to flood streets and douse fires`);break;default:this.player.heal(100),this.powerLevel++,this.power=1+(this.powerLevel-1)*.25,this.hud.setPowerLevel(this.powerLevel),this.hud.toast(`POWER LEVEL `+this.powerLevel,`Weapons upgraded · full repairs delivered`,4)}}get diff(){return $y[this.settings.difficulty]}damagePlayer(e){if(this.redeploying)return;if(this.evadeT>0){this.evadeRewarded||(this.evadeRewarded=!0,this.slowmo=Math.max(this.slowmo,.5),this.impactZoom=Math.max(this.impactZoom,.75),this.shake=Math.max(this.shake,.32),this.monster?.rewardEvade(1.2),this.counterWindow=1.5,this.addScore(180,!0),this.hud.perfectEvade(),Y.impact(.65,!0));return}let t=1+Math.min(.42,Math.max(0,this.bossIndex-1)*.028);if(e*=t*this.diff.incoming,this.player.abilities.shield){e*=.65,this.player.model.pulseAegis();let t=this.player.pos.clone();t.y+=5,this.explosions.boom(t,3),this.hud.shieldFlash(),Y.impact(.45,!0),this.rumble(120,.3,.6)}this.player.damage(e),this.player.model.flinchT=.22,this.hud.damageFlash();let n=this.monster&&!this.monster.dying?this.monster:null;if(n){let t=this.player.pos.clone().sub(n.group.position);this.addKick(t,Math.min(3.4,.9+e*.09)),this.bounceFromBoss(n,N.clamp(20+e*1.15,24,48),N.clamp(4.5+e*.22,5,10))}if(this.shake=Math.max(this.shake,Math.min(.9,.25+e*.022)),this.hitStop=Math.max(this.hitStop,Math.min(.05,e*.0022)),Y.thud(),this.player.hp<=0&&!this.redeploying){this.deaths++;let e=Math.round(this.score*.25);this.score=Math.max(0,this.score-e),this.combo=1,this.comboTimer=0,this.hud.setScore(this.score,this.combo),this.redeploying=!0,this.started=!1,this.slowmo=.8,this.shake=1.2,this.explosions.boom(this.player.pos.clone().setY(this.player.pos.y+5),12),this.hud.say([{who:`AYA · COMMAND`,text:`Terra-Armor signal lost! Recovery team, lock onto Kuroki’s beacon. Emergency frame inbound.`}]),setTimeout(()=>{this.hud.showCard(`TERRA-ARMOR DESTROYED`,`EMERGENCY REDEPLOYMENT`,`Combat score lost: <b>${e.toLocaleString()}</b><br/>Combo chain terminated.<br/><br/>Command has restored the latest frame backup at 50% integrity.`).then(()=>{this.player.respawn(),this.player.hp=Math.round(this.player.maxHp*.5),this.player.invulnT=3.5,this.redeploying=!1,this.started=!0,this.hud.toast(`REDEPLOYED`,`Emergency invulnerability active`,2.5),this.touch||this.lockPointer()})},700)}}frame(){let e=this.hud.perfOn?performance.now():0,t=Math.min(.05,this.clock.getDelta());if(this.paused||this.hud.cardOpen){this.post.render(0);return}if(this.hud.titleOpen){this.chunks.update(this.player.pos.x,this.player.pos.z),this.titleFrames++%30==0&&this.post.render(0);return}this.slowmo>0&&(this.slowmo-=t),this.hitStop>0&&(this.hitStop=Math.max(0,this.hitStop-t)),this.bossIntroT>0&&(this.bossIntroT=Math.max(0,this.bossIntroT-t)),this.impactZoom=Math.max(0,this.impactZoom-t*4.2),this.monsterSmokeT=Math.max(0,this.monsterSmokeT-t),this.bossBounceT=Math.max(0,this.bossBounceT-t),this.dashCameraT=Math.max(0,this.dashCameraT-t),this.player.invulnT=Math.max(0,this.player.invulnT-t);let n=this.hitStop>0?0:this.bossIntroT>0?t*.16:this.slowmo>0?t*.35:t;this.time+=n,this.laserCooldown-=n,this.novaCooldown-=n,this.railCooldown-=n,this.vulcanCooldown-=n,this.crimsonCooldown-=n,this.monsterBeamLive>0&&(this.monsterBeamLive-=t,this.monsterBeamLive<=0&&this.monsterBeamMesh&&(this.monsterBeamMesh.visible=!1)),this.dashT=Math.max(0,this.dashT-t),this.dashFxT=Math.max(0,this.dashFxT-t),this.player.model.setDashThrusters(this.dashFxT>0),this.player.model.setBoostGlow(this.player.boostSpool),this.evadeT=Math.max(0,this.evadeT-t),this.counterWindow=Math.max(0,this.counterWindow-t),this.comboWindow-=n,this.runDue(n),this.updateSaber(n),this.charging&&(this.chargeT+=n),this.lockOn&&(!this.monster||this.monster.dying)&&(this.lockOn=!1,this.hud.setLockOn(!1)),this.shake=Math.max(0,this.shake-t*2.2),this.kick.multiplyScalar(Math.max(0,1-t*7));let r=Math.hypot(this.player.vel.x,this.player.vel.z);if(r>1){let e=Math.atan2(this.player.vel.x,this.player.vel.z)-this.camYaw;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;let n=!this.player.grounded&&!this.player.onPlatform?.09:.05;this.rollTarget+=(Math.sin(e)*Math.min(1,r/34)*n-this.rollTarget)*Math.min(1,t*3)}else this.rollTarget*=Math.max(0,1-t*4);this.camRoll+=(this.rollTarget-this.camRoll)*Math.min(1,t*8),this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&this.combo>1&&(this.combo=1,this.hud.setScore(this.score,this.combo)));let i=!1,a=this.player.grounded||this.player.onPlatform,o=this.player.vel.y;if(this.started){let e=this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`),t=this.keys.has(`ArrowLeft`),r=this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`),a=this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`),o=!!e-+!!t,s=!!a-+!!r;i=this.keys.has(`Space`);let c=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`),l=this.keys.has(`KeyX`);this.touch&&(o+=this.touch.moveX,s+=this.touch.moveZ,i=i||this.touch.jump,this.touch.boost&&!this.touchBoostHeld&&this.dash(),this.touchBoostHeld=this.touch.boost,c=c||this.touch.boost),this.ridingPlane&&(this.player.pos.x+=this.ridingPlane.dx,this.player.pos.z+=this.ridingPlane.dz),this.player.update(n,o,s,this.camYaw,i,c,l)}else this.player.update(n,0,0,this.camYaw,!1,!1,!1);let s=this.player.grounded||this.player.onPlatform;if(this.player.skid>0&&(this.shake=Math.max(this.shake,.12+this.player.skid*.14),this.explosions.dust(this.player.pos,2.2,5),Y.footstep(1)),Y.setLowHealth(this.player.hp>0&&this.player.hp/this.player.maxHp<=.25),!a&&s&&o<-7){let e=Math.min(1,Math.abs(o)/28);this.shake=Math.max(this.shake,.28+e*.55),this.impactZoom=Math.max(this.impactZoom,.35+e*.35),this.explosions.boom(this.player.pos.clone().setY(this.player.pos.y+.6),2.5+e*2),Y.thud()}let c=Math.hypot(this.player.vel.x,this.player.vel.z);if(this.footstepT-=n,this.servoT-=n,s&&c>2&&this.footstepT<=0){let e=c>24?.27:c>11?.38:.52;this.footstepT=e,Y.footstep(Math.min(1,.45+c/30)),c>17&&this.explosions.dust(this.player.pos,1.5,2),this.servoT<=0&&(this.servoT=e*2,Y.servo(.7)),this.shake=Math.max(this.shake,.035+Math.min(.06,c*.002))}let l=this.planes.update(n,this.player.pos,(e,t)=>this.world.groundHeight(e,t,60));this.trailCrashingPlanes(n);for(let e of l)this.planeCrash(e);this.updatePlaneRiding(i);let u=this.defenseWing.update(n,this.time,this.player.pos,this.monster&&!this.monster.dying?this.monster:null);u.respawned>0&&!this.defenseWingAnnounced&&(this.defenseWingAnnounced=!0,this.hud.toast(`N.T.D.F. DEFENSE WING`,`Allied interceptors commencing attack runs`,4),this.hud.say([{who:`DEFENSE LEAD`,text:`Terra-Armor, Defense Wing is on station. We will keep its attention off the shelters.`}]));for(let e of u.hits){let t=this.monster;if(!t||t.dying)break;t.takeDamage(e.damage*fb,`defense-wing`),this.debris.burst(e.at,[15],2)}for(let e of u.crashes){this.explosions.boom(e,7),this.debris.burst(e,[6,12,15],14),this.shake=Math.max(this.shake,e.distanceTo(this.player.pos)<80?.3:.12),Y.explode(.45,1-Math.min(1,e.distanceTo(this.player.pos)/140));let t=[`Interceptor lost! Their airframes cannot survive a direct hit — keep that monster occupied.`,`Defense aircraft down. Search and rescue is moving, but replacement launch will take time.`,`We just lost another pilot. Kuroki, break the monster’s attack pattern before the next run.`,`One hit was all it took. Defense Wing, widen your spacing and stay out of its reach.`],n=t[this.defenseLossCursor++%t.length];this.hud.say([{who:`AYA · COMMAND`,text:n}])}this.chunks.update(this.player.pos.x,this.player.pos.z),this.traffic.update(n,this.time,this.player.pos,(e,t)=>this.world.groundHeight(e,t,40),(e,t)=>{for(let n=1;n<=5;n++)if(this.world.getBlock(e,n,t)===V.Pole)return!0;return!1});let d=[];if(this.monster&&!this.monster.dying&&d.push(this.monster.group.position),this.npcs.update(n,this.player.pos,d,this.time),this.cars.update(n,this.player.pos),this.updateTutorial(n),this.updateBreach(n),this.updateBosses(n),this.monster&&!this.monster.dying&&this.monster.threatening){this.bossTelegraph.visible=!0,this.bossTelegraphCore.visible=!0;let e=this.world.groundHeight(this.player.pos.x,this.player.pos.z,60);this.bossTelegraph.position.set(this.player.pos.x,e+.18,this.player.pos.z),this.bossTelegraphCore.position.set(this.player.pos.x,e+.2,this.player.pos.z);let t=1+Math.sin(this.time*18)*.12;this.bossTelegraph.scale.setScalar(t),this.bossTelegraph.rotation.z+=n*1.9,this.bossTelegraphCore.rotation.z-=n*3.2,this.bossTelegraphCore.scale.setScalar(1.35-Math.sin(this.time*18)*.2),this.bossTelegraph.material.opacity=.42+Math.sin(this.time*18)*.18,this.bossTelegraphCore.material.opacity=.46+Math.sin(this.time*22)*.16}else this.bossTelegraph.visible=!1,this.bossTelegraphCore.visible=!1;let f=this.monster&&!this.monster.dying?this.monster.aoe:null;if(this.aoeRing.visible=this.aoeFill.visible=!!f,f&&this.monster){let e=this.monster.group.position,t=this.world.groundHeight(e.x,e.z,30),n=(t>12?0:t)+.3;this.aoeRing.position.set(e.x,n,e.z),this.aoeFill.position.set(e.x,n+.02,e.z),this.aoeRing.scale.setScalar(f.radius),this.aoeFill.scale.setScalar(Math.max(.05,f.progress)*f.radius),this.aoeRing.material.opacity=.55+f.progress*.4+Math.sin(this.time*24)*.05,this.aoeFill.material.opacity=.12+f.progress*.22}let p=this.drones.group.children.map(e=>e.position),m=this.monster&&!this.monster.dying?this.monster.group.position:null,h=this.shelters.update(n,this.time,m,p);this.shelters.mend(n),m||this.shelters.release(n),this.tank.active&&(this.shelters.expand(n),this.mechanicT-=n,this.mechanicT<=0&&(this.mechanicT=55,this.sayKotetsu(`mechanic`))),this.digger.active?(this.diggerWorkTarget=this.shelters.reconstruct(n).pos,this.diggerChatterT-=n,this.diggerChatterT<=0&&(this.diggerChatterT=48+Math.random()*24,this.sayJotetsu(Math.random()<.55?`repair`:`kotetsu`))):this.diggerWorkTarget=null;let g=this.evacuees.update(n,this.time,this.world),_=this.shelters.admit(g);h&&!this.gameOver?this.endRun(h,`destroyed`):_&&!this.gameOver&&this.retryLatestFinishedChapter(_),this.warnShelters(),this.updateAlly(n),this.updateTank(n),this.digger.update(n,this.time,{world:this.world,playerPos:this.player.pos,workTarget:this.diggerWorkTarget}),this.drones.update(n,this.time,{world:this.world,playerPos:this.player.pos,damagePlayer:e=>this.damagePlayer(e),destroyAt:(e,t,n)=>this.destroyAt(e,t,n)}),this.updateBeam(n),this.updateStreams(n),this.updateProjectiles(n),this.updateFalling(n),this.drainCollapseQueue(),this.updatePickups(n),this.debris.update(n),this.explosions.update(n),this.updateFire(n);let v=this.flood.update(n,this.world);v&&this.chunks.markDirty(v.dirty);let y=this.repair.update(n,this.time,this.player.pos.x,this.player.pos.z,this.digger.active?2.25:1);if(y){this.chunks.markDirty(y.dirty);for(let e of y.startedSites)this.npcs.spawnWorkers(e.x,e.z);for(let e=0;e<Math.min(3,y.restored.length);e++){let e=y.restored[Math.floor(Math.random()*y.restored.length)];this.debris.burst(new F(e.x+.5,e.y+1,e.z+.5),[18],2)}}this.corruption=du(this.player.pos.x,this.player.pos.z);let b=this.sky.update(n,this.time,this.player.pos,this.camera,this.corruption);if(this.scene.background.copy(b.skyColor),this.scene.fog.color.copy(b.fogColor),cd.value.copy(b.skyColor).lerp(lb,.35),this.sun.intensity=b.sunIntensity,this.hemi.intensity=b.hemiIntensity,this.sunShadow.enabled){this.sun.intensity*=this.lightKey;let e=Math.max(0,this.hemi.intensity-.38);this.hemi.intensity-=e*(1-this.lightFill)}if(this.sunShadow.enabled?this.sunShadow.update(this.player.pos,b.sunDir):(this.sun.target.position.set(0,0,0),this.sun.position.copy(b.sunDir)),this.shadowSweepT-=n,this.sunShadow.enabled&&this.shadowSweepT<=0){this.shadowSweepT=1.5,$g(this.player.model.group),fd(this.player.model.group);for(let e of this.monster?.roots()??[])$g(e),fd(e);for(let e of[this.planes.group,this.defenseWing.group,this.ally.group,this.tank.group,this.digger.group])$g(e,!1)}this.chunks.nightAmount.value=Math.max(0,Math.min(1,1-b.sunIntensity/.75)),this.updateChatter(n),this.updateRadar(),this.hud.setHP(this.player.hp/this.player.maxHp),this.hud.update(n),this.updateSupportArrivals(),this.updateCamera(t),this.updateTargetLock(),this.settings.reducedMotion||this.post.impact(Math.max(this.impactZoom-.2,(this.shake-.6)*.8)),this.post.render(t),e&&this.samplePerf(performance.now()-e,t)}samplePerf(e,t){if(this.perfFrames++,this.perfSum+=e,this.perfWorst=Math.max(this.perfWorst,e),this.perfWindow+=t,this.perfWindow<1)return;let n=this.perfSum/Math.max(1,this.perfFrames),r=this.renderer.info,i=e=>e>16.6?`<b>${e.toFixed(1)}</b>`:e.toFixed(1);this.hud.setPerf(`fps  ${Math.round(this.perfFrames/this.perfWindow)}
mean ${i(n)} ms
worst ${i(this.perfWorst)} ms
chunks ${this.chunks.lastBudgetMs.toFixed(1)} ms
draws ${r.render.calls}  tris ${(r.render.triangles/1e3).toFixed(0)}k`),this.perfFrames=0,this.perfSum=0,this.perfWorst=0,this.perfWindow=0}updateFire(e){let t=this.fire.update(e,this.world);if(!t)return;t.dirty.size&&(this.chunks.markDirty(t.dirty),this.repair.noteDamage(t.dirty,this.time));let n=null;for(let e of t.destroyed)Math.random()<.5&&this.debris.burst(new F(e[0]+.5,e[1]+.5,e[2]+.5),[12],3),(!n||e[1]<n[1])&&(n=e);n&&n[1]<10&&(ob.set(n[0]+.5,n[1]+.5,n[2]+.5),this.checkCollapse(ob,5))}updateProjectiles(e){let t=e=>e===`laser`||e===`charge`||e===`ally`||e===`shell`;for(let n=this.projectiles.length-1;n>=0;n--){let r=this.projectiles[n];r.life-=e,r.kind===`rocket`&&(r.vel.y-=2*e),r.kind===`boulder`&&(r.vel.y-=16*e,r.mesh.rotation.x+=e*3,r.mesh.rotation.z+=e*2),r.pos.addScaledVector(r.vel,e),r.mesh.position.copy(r.pos);let i=!1;if((this.world.solidAt(r.pos.x,r.pos.y,r.pos.z)||r.pos.y<.2)&&(i=!0),t(r.kind)){let e=r.kind===`shell`?12:r.kind===`charge`?4:2,t=r.kind===`ally`||r.kind===`shell`,n=r.kind===`ally`?`hinata-support`:r.kind===`shell`?`kotetsu-support`:void 0;this.hitMonster(r.pos,e,(r.dmg??7)*(r.kind===`laser`?this.power:1),.7,n,t?db:ub)&&(i=!0)}else r.pos.distanceTo(this.player.pos)<(r.kind===`boulder`?8:7)&&(i=!0,this.damagePlayer(r.kind===`boulder`?22:16));if(i){let e=r.kind===`shell`?10:r.kind===`charge`?4.5:r.kind===`laser`?2.4:r.kind===`boulder`?5:3.6;this.destroyAt(r.pos,e,.2)}(i||r.life<=0)&&(this.scene.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.projectiles.splice(n,1))}}addKick(e,t){e.lengthSq()<1e-6||(this.kick.addScaledVector(e.clone().normalize(),t),this.kick.length()>4.5&&this.kick.setLength(4.5),this.rollTarget+=(Math.random()<.5?-1:1)*t*.012,this.rollTarget=N.clamp(this.rollTarget,-.09,.09))}rumble(e,t,n){let r=navigator.getGamepads?.();if(r)for(let i of r){let r=i?.vibrationActuator;if(r?.playEffect){r.playEffect(`dual-rumble`,{duration:e,weakMagnitude:N.clamp(t,0,1),strongMagnitude:N.clamp(n,0,1)}).catch(()=>void 0);break}}}planIntroShot(t){let n=t.cinematicFocus(this.introFocus),r=this.introFocus,i=N.degToRad(e.INTRO_FOV/2),a=Math.min(i,Math.atan(Math.tan(i)*this.camera.aspect)),o=Math.min(150,n/Math.sin(a)*1.08),s=new F(this.player.pos.x-r.x,0,this.player.pos.z-r.z);s.lengthSq()<1&&s.set(Math.sin(this.camYaw),0,Math.cos(this.camYaw)),s.normalize();let c=new F,l=new F,u=new F,d=new F,f=new F,p=(e,t)=>{u.subVectors(t,e);let r=u.length();return u.divideScalar(r),!this.world.raycast(e.x,e.y,e.z,u.x,u.y,u.z,r-n*.3)},m=(e,t)=>{u.subVectors(t,e);let n=u.length();return n<.5?!0:(u.divideScalar(n),!this.world.raycast(e.x,e.y,e.z,u.x,u.y,u.z,n))},h=null,g=0,_=null,v=0,y=Math.hypot(r.x-this.player.pos.x,r.z-this.player.pos.z),b=this.chunks.viewDistance;if(y>b+n*.5)return null;let x=()=>{let e=new F,t=new F,i=r.clone().setY(r.y+n*.45);for(let r of[0,12,24,40,60,85]){if(e.copy(this.cameraChase).setY(this.cameraChase.y+r),this.world.solidAt(e.x,e.y,e.z))continue;t.subVectors(i,e);let a=t.length()-n*.3;if(t.normalize(),!this.world.raycast(e.x,e.y,e.z,t.x,t.y,t.z,a))return r}return null};if(y+n*1.5>b)return x();let S=[.12,.3,.5,.75,1,1.2,1.38],C=[0,.45,-.45,.9,-.9,1.4,-1.4,2.1,-2.1,Math.PI];for(let e of S)for(let t of C){if(c.copy(s).applyAxisAngle(sb,t),c.multiplyScalar(Math.cos(e)).setY(Math.sin(e)),l.copy(r).addScaledVector(c,o),l.y<this.world.groundHeight(l.x,l.z)+3||this.world.solidAt(l.x,l.y,l.z)||Math.hypot(l.x-this.player.pos.x,l.z-this.player.pos.z)>b-8||!m(this.cameraChase,l))continue;let i=this.world.raycast(l.x,l.y,l.z,-c.x,-c.y,-c.z,o-n*.3);if(i){let e=o-i.dist-2;e>=n*1.6&&e>v&&m(this.cameraChase,u.copy(r).addScaledVector(c,e).clone())&&(v=e,_=c.clone());continue}d.crossVectors(c,sb).normalize().multiplyScalar(n*.75),f.crossVectors(d,c).normalize().multiplyScalar(n*.6);let a=1;for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])p(l,u.copy(r).addScaledVector(d,e).addScaledVector(f,t).clone())&&a++;if(a===5)return c.clone().multiplyScalar(o);a>g&&(g=a,h=c.clone())}return h?h.multiplyScalar(o):_?_.multiplyScalar(v):x()}updateCamera(t){let n=this.player.pos.clone();n.y+=9.9;let r=Math.hypot(this.player.vel.x,this.player.vel.z),i=this.dashCameraT>0?Math.sin(this.dashCameraT/.3*Math.PI):0,a=0,o=this.monster;if(this.bossIntroT>0&&o&&!o.dying){let e=this.bossIntroDuration-this.bossIntroT,t=e=>{let t=N.clamp(e,0,1);return t*t*(3-2*t)};this.introShot===void 0&&(this.introShot=this.planIntroShot(o)),this.introShot!==null&&(a=t(e/.55)*t(this.bossIntroT/.75))}if(a<.01&&this.lockOn&&o&&!o.dying){ob.copy(o.group.position),ob.y+=o.centerY;let e=ob.distanceTo(this.player.pos),t=N.clamp((155-e)/430,0,.27);n.lerp(ob,t)}let s=28+Math.min(5,r*.18)+i*4.5-Math.min(4.2,this.impactZoom*2.8),c=65+Math.min(6,r*.16)+i*3-Math.min(5,this.impactZoom*3.4),l=e.INTRO_FOV;if(a>0&&o&&typeof this.introShot==`number`){let t=o.cinematicFocus(this.introFocus),n=this.introFocus.distanceTo(this.cameraChase);l=N.clamp(N.radToDeg(2*Math.atan(t*1.4/Math.max(1,n))),24,e.INTRO_FOV)}let u=c+(l-c)*a;this.camera.fov+=(u-this.camera.fov)*(1-Math.exp(-t*10)),this.camera.updateProjectionMatrix();let d=new F(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch)),f=this.world.raycast(n.x,n.y,n.z,d.x,d.y,d.z,s),p=f?Math.max(3.5,f.dist-.8):s,m=!!f;if(o&&!o.dying){let e=o.cinematicFocus(ob);if(ob.distanceTo(n)<e*1.6+p){this.bossRay.set(n,d),this.bossRay.far=p;let e=this.bossRay.intersectObjects(o.roots(),!0);e.length&&(p=Math.max(3.5,Math.min(p,e[0].distance-1.5)),m=!0)}}let h=n.clone().addScaledVector(d,p);if(!this.cameraReady)this.cameraPivot.copy(n),this.cameraChase.copy(h),this.cameraReady=!0;else{let e=1-Math.exp(-t*11),r=1-Math.exp(-t*(m?24:7.5));this.cameraPivot.lerp(n,e),this.cameraChase.lerp(h,r)}this.camera.position.copy(this.cameraChase);let g=cb.copy(this.cameraPivot);if(a>0&&o&&this.introShot!=null&&(o.cinematicFocus(this.introFocus),typeof this.introShot==`number`?(this.camera.position.y+=this.introShot*a,this.introFocus.y+=o.cinematicFocus(ob)*.3):(ob.copy(this.introFocus).add(this.introShot),this.camera.position.lerp(ob,a)),g.lerp(this.introFocus,a)),this.camera.position.add(this.kick),this.shake>.01){let e=this.shake*1.6*this.settings.shake*(this.settings.reducedMotion?.2:1);this.camera.position.x+=(Math.random()-.5)*e,this.camera.position.y+=(Math.random()-.5)*e,this.camera.position.z+=(Math.random()-.5)*e}this.camera.lookAt(g),Math.abs(this.camRoll)>5e-4&&this.camera.rotateZ(this.camRoll)}updateTargetLock(){let e=this.monster;if(!this.lockOn||!e||e.dying){this.hud.setTargetLock(!1);return}ob.copy(e.group.position),ob.y+=e.centerY;let t=ob.distanceTo(this.player.pos);if(ob.project(this.camera),!(ob.z>-1&&ob.z<1&&Math.abs(ob.x)<1.1&&Math.abs(ob.y)<1.1)){this.hud.setTargetLock(!1);return}let n=(ob.x*.5+.5)*window.innerWidth,r=(-ob.y*.5+.5)*window.innerHeight,i=e.vulnerable?`open`:e.threatening?`evade`:`track`;this.hud.setTargetLock(!0,n,r,t,i)}};W(hb,`SAVE_KEY`,`mecha-city.progress.v1`),W(hb,`INTRO_FOV`,52),new hb;try{let e=new Worker(new URL(``+new URL(`bossWorker-BL-zfpKO.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>_f(e.data),e.onerror=()=>{e.terminate(),gh()}}catch{gh()}