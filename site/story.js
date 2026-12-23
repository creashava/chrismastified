(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _h=0,Gl=1,xh=2;var wi=1,vh=2,ks=3,ci=0,tn=1,Bt=2,Gi=0,Vs=1,Hs=2,kl=3,Vl=4,yh=5;var ki=100,Mh=101,Sh=102,bh=103,Ah=104,Th=200,wh=201,Eh=202,Ch=203,Hl=204,Wl=205,Rh=206,Ph=207,Ih=208,Lh=209,Nh=210,Dh=211,Uh=212,Fh=213,Oh=214,ba=0,Aa=1,Ta=2,_s=3,wa=4,Ea=5,Ca=6,Ra=7,Xl=0,Bh=1,zh=2,vn=0,ql=1,Yl=2,Jl=3,so=4,Zl=5,$l=6,Kl=7;var Ql=300,Vi=301,Ws=302,ro=303,ao=304,Ui=1e3,Vn=1001,Pa=1002,Ft=1003,Gh=1004;var Lr=1005;var jt=1006,oo=1007;var hi=1008;var ln=1009,jl=1010,ec=1011,Xs=1012,lo=1013,Nn=1014,Tn=1015,Dn=1016,co=1017,ho=1018,Hi=1020,tc=35902,nc=35899,ic=1021,sc=1022,Un=1023,ri=1026,ui=1027,uo=1028,fo=1029,Ei=1030,po=1031;var mo=1033,Nr=33776,Dr=33777,Ur=33778,Fr=33779,go=35840,_o=35841,xo=35842,vo=35843,yo=36196,Mo=37492,So=37496,bo=37488,Ao=37489,Or=37490,To=37491,wo=37808,Eo=37809,Co=37810,Ro=37811,Po=37812,Io=37813,Lo=37814,No=37815,Do=37816,Uo=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,Go=36492,ko=36494,Vo=36495,Ho=36283,Wo=36284,Br=36285,Xo=36286;var mr=2300,Ia=2301,ya=2302,Pl=2303,Il=2400,Ll=2401,Nl=2402;var kh=3200;var qo=0,Vh=1,di="",Vt="srgb",gr="srgb-linear",_r="linear",ot="srgb";var Ma=7680;var Hh=519,Wh=512,Xh=513,qh=514,rc=515,Yh=516,Jh=517,ac=518,oc=519,Zh=35044;var lc="300 es",bn=2e3,xs=2001;function rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=vs("canvas");return i.style.display="block",i}var Bc={},ys=null;function cc(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function Kh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Kh(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Kh(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in Bc||(Bc[e]=!0,Oe(...i))}function Qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jh={[ba]:ba,[Ta]:Ca,[wa]:wa,[_s]:Ea,[Aa]:Aa,[Ca]:Ta,[Ra]:Ra,[Ea]:_s},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rl=Math.PI/180,La=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function od(i,e){return(i%e+e)%e}function al(i,e,t){return(1-t)*i+t*e}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(i,e){if(e.constructor===Float32Array)return i;let t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cd(i,e){if(e.constructor===Float32Array)return i;let t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==u||h!==_){let m=l*d+c*u+h*_+f*M;m<0&&(d=-d,u=-u,_=-_,M=-M,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),C=Math.sin(b);p=Math.sin(p*b)/C,o=Math.sin(o*b)/C,l=l*p+d*o,c=c*p+u*o,h=h*p+_*o,f=f*p+M*o}else{l=l*p+d*o,c=c*p+u*o,h=h*p+_*o,f=f*p+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],_=r[a+3];return e[t]=o*_+h*f+l*u-c*d,e[t+1]=l*_+h*d+c*f-o*u,e[t+2]=c*_+h*u+o*d-l*f,e[t+3]=h*_-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"YXZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"ZXY":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"ZYX":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"YZX":this._x=d*h*f+c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f-d*u*_;break;case"XZY":this._x=d*h*f-c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f+d*u*_;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new B,zc=new on,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],_=n[8],M=s[0],m=s[3],p=s[6],b=s[1],C=s[4],v=s[7],w=s[2],A=s[5],g=s[8];return r[0]=a*M+o*b+l*w,r[3]=a*m+o*C+l*A,r[6]=a*p+o*v+l*g,r[1]=c*M+h*b+f*w,r[4]=c*m+h*C+f*A,r[7]=c*p+h*v+f*g,r[2]=d*M+u*b+_*w,r[5]=d*m+u*C+_*A,r[8]=d*p+u*v+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,_=t*f+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=f*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=u*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ll.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ll=new ke,Gc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:e,whitePoint:n,transfer:_r,toXYZ:Gc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Gc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var je=hd();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=vs("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ud=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var dd=0,hl=new B,$t=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=jt,a=hi,o=Un,l=ln,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=zr(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Ql;$t.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],_=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,v=(u+1)/2,w=(p+1)/2,A=(h+d)/4,g=(f+M)/4,S=(_+m)/4;return C>v&&C>w?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=A/n,r=g/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=S/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(f-M)/b,this.z=(d-h)/b,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,_,M,m)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,_,M,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,_=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+_*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=_+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,_=c*h,M=c*f;t[0]=d+M*o,t[4]=_*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-_,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,_=c*h,M=c*f;t[0]=d-M*o,t[4]=-a*f,t[8]=_+u*o,t[1]=u+_*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,_=o*h,M=o*f;t[0]=l*h,t[4]=_*c-u,t[8]=d*c+M,t[1]=l*f,t[5]=M*c+d,t[9]=u*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-d*f,t[8]=_*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+_,t[10]=d-M*f}else if(e.order==="XZY"){let d=a*l,u=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+M,t[5]=a*h,t[9]=u*f-_,t[2]=_*f-u,t[6]=o*h,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fd,e,pd)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),mi.crossVectors(n,fn),mi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),mi.crossVectors(n,fn)),mi.normalize(),Kr.crossVectors(fn,mi),s[0]=mi.x,s[4]=Kr.x,s[8]=fn.x,s[1]=mi.y,s[5]=Kr.y,s[9]=fn.y,s[2]=mi.z,s[6]=Kr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],_=n[2],M=n[6],m=n[10],p=n[14],b=n[3],C=n[7],v=n[11],w=n[15],A=s[0],g=s[4],S=s[8],F=s[12],I=s[1],U=s[5],L=s[9],z=s[13],R=s[2],G=s[6],K=s[10],X=s[14],ae=s[3],J=s[7],ie=s[11],re=s[15];return r[0]=a*A+o*I+l*R+c*ae,r[4]=a*g+o*U+l*G+c*J,r[8]=a*S+o*L+l*K+c*ie,r[12]=a*F+o*z+l*X+c*re,r[1]=h*A+f*I+d*R+u*ae,r[5]=h*g+f*U+d*G+u*J,r[9]=h*S+f*L+d*K+u*ie,r[13]=h*F+f*z+d*X+u*re,r[2]=_*A+M*I+m*R+p*ae,r[6]=_*g+M*U+m*G+p*J,r[10]=_*S+M*L+m*K+p*ie,r[14]=_*F+M*z+m*X+p*re,r[3]=b*A+C*I+v*R+w*ae,r[7]=b*g+C*U+v*G+w*J,r[11]=b*S+C*L+v*K+w*ie,r[15]=b*F+C*z+v*X+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],_=e[3],M=e[7],m=e[11],p=e[15],b=l*u-c*d,C=o*u-c*f,v=o*d-l*f,w=a*u-c*h,A=a*d-l*h,g=a*f-o*h;return t*(M*b-m*C+p*v)-n*(_*b-m*w+p*A)+s*(_*C-M*w+p*g)-r*(_*v-M*A+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],_=e[12],M=e[13],m=e[14],p=e[15],b=t*o-n*a,C=t*l-s*a,v=t*c-r*a,w=n*l-s*o,A=n*c-r*o,g=s*c-r*l,S=h*M-f*_,F=h*m-d*_,I=h*p-u*_,U=f*m-d*M,L=f*p-u*M,z=d*p-u*m,R=b*z-C*L+v*U+w*I-A*F+g*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/R;return e[0]=(o*z-l*L+c*U)*G,e[1]=(s*L-n*z-r*U)*G,e[2]=(M*g-m*A+p*w)*G,e[3]=(d*A-f*g-u*w)*G,e[4]=(l*I-a*z-c*F)*G,e[5]=(t*z-s*I+r*F)*G,e[6]=(m*v-_*g-p*C)*G,e[7]=(h*g-d*v+u*C)*G,e[8]=(a*L-o*I+c*S)*G,e[9]=(n*I-t*L-r*S)*G,e[10]=(_*A-M*v+p*b)*G,e[11]=(f*v-h*A-u*b)*G,e[12]=(o*F-a*U-l*S)*G,e[13]=(t*U-n*F+s*S)*G,e[14]=(M*C-_*w-m*b)*G,e[15]=(h*w-f*C+d*b)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,_=r*f,M=a*h,m=a*f,p=o*f,b=l*c,C=l*h,v=l*f,w=n.x,A=n.y,g=n.z;return s[0]=(1-(M+p))*w,s[1]=(u+v)*w,s[2]=(_-C)*w,s[3]=0,s[4]=(u-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(_+C)*g,s[9]=(m-b)*g,s[10]=(1-(d+M))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,f=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===bn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===xs)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===bn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===xs)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new B,Cn=new tt,fd=new B(0,0,0),pd=new B(1,1,1),mi=new B,Kr=new B,fn=new B,Vc=new tt,Hc=new on,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},md=0,Wc=new B,is=new on,jn=new tt,Qr=new B,ar=new B,gd=new B,_d=new on,Xc=new B(1,0,0),qc=new B(0,1,0),Yc=new B(0,0,1),Jc={type:"added"},xd={type:"removed"},ss={type:"childadded",child:null},ul={type:"childremoved",child:null},Wt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new gn,n=new on,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new ke}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Xc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Yc,e)}translateOnAxis(e,t){return Wc.copy(e).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ar,Qr,this.up):jn.lookAt(Qr,ar,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jc),ss.child=e,this.dispatchEvent(ss),ss.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xd),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,_d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wt.DEFAULT_UP=new B(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vd={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,_=.005;c.inputState.pinching&&d>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=od(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dl(a,r,e+1/3),this.g=dl(a,r,e),this.b=dl(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return je.workingToColorSpace(Jt.copy(this),e),Math.round(Ze(Jt.r*255,0,255))*65536+Math.round(Ze(Jt.g*255,0,255))*256+Math.round(Ze(Jt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Vt){je.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(jr);let n=al(gi.h,jr.h,t),s=al(gi.s,jr.s,t),r=al(gi.l,jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new qe;qe.NAMES=tu;var As=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new B,ei=new B,fl=new B,ti=new B,rs=new B,as=new B,Zc=new B,pl=new B,ml=new B,gl=new B,_l=new gt,xl=new gt,vl=new gt,yi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ei.subVectors(n,t),fl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(ei),l=Rn.dot(fl),c=ei.dot(ei),h=ei.dot(fl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-u-_,_,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _l.setScalar(0),xl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ei.subVectors(e,t),Rn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Rn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),pl.subVectors(e,n);let l=rs.dot(pl),c=as.dot(pl);if(l<=0&&c<=0)return t.copy(n);ml.subVectors(e,s);let h=rs.dot(ml),f=as.dot(ml);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(rs,a);gl.subVectors(e,r);let u=rs.dot(gl),_=as.dot(gl);if(_>=0&&u<=_)return t.copy(r);let M=u*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(as,o);let m=h*_-u*f;if(m<=0&&f-h>=0&&u-_>=0)return Zc.subVectors(r,s),o=(f-h)/(f-h+(u-_)),t.copy(s).addScaledVector(Zc,o);let p=1/(m+M+d);return a=M*p,o=d*p,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),ta.subVectors(this.max,or),os.subVectors(e.a,or),ls.subVectors(e.b,or),cs.subVectors(e.c,or),_i.subVectors(ls,os),xi.subVectors(cs,ls),Ii.subVectors(os,cs);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Ii.z,Ii.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Ii.z,0,-Ii.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Ii.y,Ii.x,0];return!yl(t,os,ls,cs,ta)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,os,ls,cs,ta))?!1:(na.crossVectors(_i,xi),t=[na.x,na.y,na.z],yl(t,os,ls,cs,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new B,new B,new B,new B,new B,new B,new B,new B],Pn=new B,ea=new Wn,os=new B,ls=new B,cs=new B,_i=new B,xi=new B,Ii=new B,or=new B,ta=new B,na=new B,Li=new B;function yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Et=new B,ia=new Ie,yd=0,Zt=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?hc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var vr=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Md=new Wn,lr=new B,Ml=new B,ai=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Md.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Ml)),this.expandByPoint(lr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sd=0,Sn=new tt,Sl=new Wt,hs=new B,pn=new Wn,cr=new Wn,Ut=new B,Ot=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(pn.min,cr.min),pn.expandByPoint(Ut),Ut.addVectors(pn.max,cr.max),pn.expandByPoint(Ut)):(pn.expandByPoint(cr.min),pn.expandByPoint(cr.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),Ut.add(hs)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new B,l[F]=new B;let h=new B,f=new B,d=new B,u=new Ie,_=new Ie,M=new Ie,m=new B,p=new B;function b(F,I,U){c[F]=c[I]=c[U]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,U),u.fromBufferAttribute(r,F),_.fromBufferAttribute(r,I),M.fromBufferAttribute(r,U),f.sub(h),d.sub(h),_.sub(u),M.sub(u);let L=1/(_.x*M.y-M.x*_.y);isFinite(L)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(L),p.copy(d).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(L),o[F].add(m),o[I].add(m),o[U].add(m),l[F].add(p),l[I].add(p),l[U].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,I=C.length;F<I;++F){let U=C[F],L=U.start,z=U.count;for(let R=L,G=L+z;R<G;R+=3)b(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new B,w=new B,A=new B,g=new B;function S(F){A.fromBufferAttribute(s,F),g.copy(A);let I=o[F];v.copy(I),v.sub(A.multiplyScalar(A.dot(I))).normalize(),w.crossVectors(g,I);let L=w.dot(l[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,L)}for(let F=0,I=n.count;F<I;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let d=0,u=e.count;d<u;d+=3){let _=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*h;for(let p=0;p<h;p++)d[_++]=c[u++]}return new Zt(d,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bl=new B,bd=new B,Ad=new ke,In=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bl.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ad.getNormalMatrix(e),s=this.coplanarPoint(bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Td=0,oi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Vs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ii=new B,Al=new B,sa=new B,ra=new B,ws=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Al.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=ra.dot(this.direction),l=-ra.dot(sa),c=ra.lengthSq(),h=Math.abs(1-a*a),f,d,u,_;if(h>0)if(f=a*l-o,d=a*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let M=1/h;f*=M,d*=M,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Al).addScaledVector(sa,d),u}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,_=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,C=n.z-a.z,v=Math.abs(l),w=Math.abs(c),A=Math.abs(h),g,S,F,I,U,L,z,R,G,K,X,ae;if(v>=w&&v>=A?(F=l,L=f,G=_,ae=p,l>=0?(g=c,S=h,I=d,U=u,z=M,R=m,K=b,X=C):(g=h,S=c,I=u,U=d,z=m,R=M,K=C,X=b)):w>=A?(F=c,L=d,G=M,ae=b,c>=0?(g=h,S=l,I=u,U=f,z=m,R=_,K=C,X=p):(g=l,S=h,I=f,U=u,z=_,R=m,K=p,X=C)):(F=h,L=u,G=m,ae=C,h>=0?(g=l,S=c,I=f,U=d,z=_,R=M,K=p,X=b):(g=c,S=l,I=d,U=f,z=M,R=_,K=b,X=p)),F===0)return null;let J=g/F,ie=S/F,re=1/F,Ce=I-J*L,De=U-ie*L,ee=z-J*G,Se=R-ie*G,we=K-J*ae,xe=X-ie*ae,Ae=we*Se-xe*ee,ve=Ce*xe-De*we,Ge=ee*De-Se*Ce;if(s){if(Ae<0||ve<0||Ge<0)return null}else if((Ae<0||ve<0||Ge<0)&&(Ae>0||ve>0||Ge>0))return null;let Ue=Ae+ve+Ge;if(Ue===0)return null;let st=re*(Ae*L+ve*G+Ge*ae);return(Ue>0?st<0:st>0)?null:this.at(st/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$c=new tt,Ni=new ws,aa=new ai,Kc=new B,oa=new B,la=new B,ca=new B,Tl=new B,ha=new B,Qc=new B,ua=new B,$e=class extends Wt{constructor(e=new Ot,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Tl.fromBufferAttribute(f,e),a?ha.addScaledVector(Tl,h):ha.addScaledVector(Tl.sub(t),h))}t.add(ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(aa.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(aa,Kc)===null||Ni.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Ni.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let m=d[_],p=a[m.materialIndex],b=Math.max(m.start,u.start),C=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,w=C;v<w;v+=3){let A=o.getX(v),g=o.getX(v+1),S=o.getX(v+2);s=da(this,p,e,n,c,h,f,A,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let m=_,p=M;m<p;m+=3){let b=o.getX(m),C=o.getX(m+1),v=o.getX(m+2);s=da(this,a,e,n,c,h,f,b,C,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let m=d[_],p=a[m.materialIndex],b=Math.max(m.start,u.start),C=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,w=C;v<w;v+=3){let A=v,g=v+1,S=v+2;s=da(this,p,e,n,c,h,f,A,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let m=_,p=M;m<p;m+=3){let b=m,C=m+1,v=m+2;s=da(this,a,e,n,c,h,f,b,C,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wd(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,oa),i.getVertexPosition(l,la),i.getVertexPosition(c,ca);let h=wd(i,e,t,n,oa,la,ca,Qc);if(h){let f=new B;yi.getBarycoord(Qc,oa,la,ca,f),s&&(h.uv=yi.getInterpolatedAttribute(s,o,l,c,f,new Ie)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,f,new Ie)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};yi.getNormal(oa,la,ca,d.normal),h.face=d,h.barycoord=f}return h}var Mr=class extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,h=Ft,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new tt,jc=new tt,fa=[],eh=new Wn,Ed=new tt,hr=new $e,ur=new ai,Fi=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),eh.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),ur.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),jc.multiplyMatrices(n,us),hr.matrixWorld=jc,hr.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){let l=fa[a];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,uo,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Di=new ai,Cd=new Ie(.5,.5),pa=new B,Si=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],_=r[8],M=r[9],m=r[10],p=r[11],b=r[12],C=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,u-h,p-_,w-b).normalize(),s[1].setComponents(c+a,u+h,p+_,w+b).normalize(),s[2].setComponents(c+o,u+f,p+M,w+C).normalize(),s[3].setComponents(c-o,u-f,p-M,w-C).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,u-d,p-m,w-v).normalize();else if(s[4].setComponents(c-l,u-d,p-m,w-v).normalize(),t===bn)s[5].setComponents(c+l,u+d,p+m,w+v).normalize();else if(t===xs)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=Cd.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},th=new tt,Fa=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Oi=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nh=new tt,Dl=new ws,ma=new ai,ga=new B,Es=class extends Wt{constructor(e=new Ot,t=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;nh.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let _=d,M=u;_<M;_++){let m=c.getX(_);ga.fromBufferAttribute(f,m),ih(ga,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let _=d,M=u;_<M;_++)ga.fromBufferAttribute(f,_),ih(ga,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ih(i,e,t,n,s,r,a){let o=Dl.distanceSqToPoint(i);if(o<t){let l=new B;Dl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var br=class extends $t{constructor(e=[],t=Vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends $t{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends $t{constructor(e,t,n=Nn,s,r,a,o=Ft,l=Ft,c,h=ri,f=1){if(h!==ri&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ar=class extends li{constructor(e,t=Nn,n=Vi,s,r,a=Ft,o=Ft,l,c=ri){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ln=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function _(M,m,p,b,C,v,w,A,g,S,F){let I=v/g,U=w/S,L=v/2,z=w/2,R=A/2,G=g+1,K=S+1,X=0,ae=0,J=new B;for(let ie=0;ie<K;ie++){let re=ie*U-z;for(let Ce=0;Ce<G;Ce++){let De=Ce*I-L;J[M]=De*b,J[m]=re*C,J[p]=R,c.push(J.x,J.y,J.z),J[M]=0,J[m]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),f.push(Ce/g),f.push(1-ie/S),X+=1}}for(let ie=0;ie<S;ie++)for(let re=0;re<g;re++){let Ce=d+re+G*ie,De=d+re+G*(ie+1),ee=d+(re+1)+G*(ie+1),Se=d+(re+1)+G*ie;l.push(Ce,De,Se),l.push(De,ee,Se),ae+=6}o.addGroup(u,ae,F),u+=ae,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _n=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],_=0,M=[],m=n/2,p=0;b(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(u,2));function b(){let v=new B,w=new B,A=0,g=(t-e)/n;for(let S=0;S<=r;S++){let F=[],I=S/r,U=I*(t-e)+e;for(let L=0;L<=s;L++){let z=L/s,R=z*l+o,G=Math.sin(R),K=Math.cos(R);w.x=U*G,w.y=-I*n+m,w.z=U*K,f.push(w.x,w.y,w.z),v.set(G,g,K).normalize(),d.push(v.x,v.y,v.z),u.push(z,1-I),F.push(_++)}M.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let I=M[F][S],U=M[F+1][S],L=M[F+1][S+1],z=M[F][S+1];(e>0||F!==0)&&(h.push(I,U,z),A+=3),(t>0||F!==r-1)&&(h.push(U,L,z),A+=3)}c.addGroup(p,A,0),p+=A}function C(v){let w=_,A=new Ie,g=new B,S=0,F=v===!0?e:t,I=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*I,0),d.push(0,I,0),u.push(.5,.5),_++;let U=_;for(let L=0;L<=s;L++){let R=L/s*l+o,G=Math.cos(R),K=Math.sin(R);g.x=F*K,g.y=m*I,g.z=F*G,f.push(g.x,g.y,g.z),d.push(0,I,0),A.x=G*.5+.5,A.y=K*.5*I+.5,u.push(A.x,A.y),_++}for(let L=0;L<s;L++){let z=w+L,R=U+L;v===!0?h.push(R,R+1,z):h.push(R+1,R,z),S+=3}c.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ie:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new tt;for(let u=0;u<=e;u++){let _=u/e;s[u]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ze(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ze(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oa=class extends wr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sh=new B,rh=new B,wl=new uc,El=new uc,Cl=new uc,Bi=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),u),M=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),wl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,M,m),El.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,M,m),Cl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,M,m)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),El.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Cl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(wl.calc(l),El.calc(l),Cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ah(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Rd(i,e){let t=1-i;return t*t*e}function Pd(i,e){return 2*(1-i)*i*e}function Id(i,e){return i*i*e}function fr(i,e,t,n){return Rd(i,e)+Pd(i,t)+Id(i,n)}function Ld(i,e){let t=1-i;return t*t*t*e}function Nd(i,e){let t=1-i;return 3*t*t*i*e}function Dd(i,e){return 3*(1-i)*i*i*e}function Ud(i,e){return i*i*i*e}function pr(i,e,t,n,s){return Ld(i,e)+Nd(i,t)+Dd(i,n)+Ud(i,s)}var Ba=class extends An{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends An{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y),pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends An{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends An{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends An{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends An{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y),fr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,f.x),ah(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Fd=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:Bi,CubicBezierCurve:Ba,CubicBezierCurve3:za,EllipseCurve:wr,LineCurve:Ga,LineCurve3:ka,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Er,SplineCurve:Ha});var Rs=class i extends Ot{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new B,d=new Ie,u=new B,_=new B,M=new B,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,M.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),l.push(u.x,u.y,u.z),M.copy(_)}for(let b=0;b<=t;b++){let C=n+b*h*s,v=Math.sin(C),w=Math.cos(C);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*v,f.y=e[A].y,f.z=e[A].x*w,a.push(f.x,f.y,f.z),d.x=b/t,d.y=A/(e.length-1),o.push(d.x,d.y);let g=l[3*A+0]*v,S=l[3*A+1],F=l[3*A+0]*w;c.push(g,S,F)}}for(let b=0;b<t;b++)for(let C=0;C<e.length-1;C++){let v=C+b*e.length,w=v,A=v+e.length,g=v+e.length+1,S=v+1;r.push(w,A,S),r.push(g,S,A)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var en=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],_=[],M=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let C=0;C<c;C++){let v=C*f-r;_.push(v,-b,0),M.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let C=b+c*p,v=b+c*(p+1),w=b+1+c*(p+1),A=b+1+c*p;u.push(C,v,A),u.push(v,w,A)}this.setIndex(u),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(M,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ps=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,d=new B,u=[],_=[],M=[],m=[];for(let p=0;p<=n;p++){let b=[],C=p/n,v=a+C*o,w=e*Math.cos(v),A=Math.sqrt(e*e-w*w),g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let F=S/t,I=s+F*r;f.x=-A*Math.cos(I),f.y=w,f.z=A*Math.sin(I),_.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),m.push(F+g,1-C),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let C=h[p][b+1],v=h[p][b],w=h[p+1][b],A=h[p+1][b+1];(p!==0||a>0)&&u.push(C,v,A),(p!==n-1||l<Math.PI)&&u.push(v,w,A)}this.setIndex(u),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(M,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new B,u=new B,_=new B;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let p=0;p<=s;p++){let b=p/s*r;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),_.subVectors(u,d).normalize(),h.push(_.x,_.y,_.z),f.push(p/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let p=(s+1)*M+m-1,b=(s+1)*(M-1)+m-1,C=(s+1)*(M-1)+m,v=(s+1)*M+m;l.push(p,b,v),l.push(b,C,v)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ls=class i extends Ot{constructor(e=new Er(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Ie,h=new B,f=[],d=[],u=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(u,2));function M(){for(let C=0;C<t;C++)m(C);m(r===!1?t:0),b(),p()}function m(C){h=e.getPointAt(C/t,h);let v=a.normals[C],w=a.binormals[C];for(let A=0;A<=s;A++){let g=A/s*Math.PI*2,S=Math.sin(g),F=-Math.cos(g);l.x=F*v.x+S*w.x,l.y=F*v.y+S*w.y,l.z=F*v.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let C=1;C<=t;C++)for(let v=1;v<=s;v++){let w=(s+1)*(C-1)+(v-1),A=(s+1)*C+(v-1),g=(s+1)*C+v,S=(s+1)*(C-1)+v;_.push(w,A,S),_.push(A,g,S)}}function b(){for(let C=0;C<=t;C++)for(let v=0;v<=s;v++)c.x=C/t,c.y=v/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(oh(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var nu={clone:Wi,merge:Kt},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wa=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ns=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xa=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:r=e,o=2*t-n;break;case Nl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=e,l=2*n-t;break;case Nl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-t)/(s-t),M=_*_,m=M*_,p=-d*m+2*d*M-d*_,b=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*_+1,C=(-1-u)*m+(1.5+u)*M+.5*_,v=u*m-u*M;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+b*a[c+w]+C*a[l+w]+v*a[f+w];return r}},Ja=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Za=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class extends bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-t)/(s-t),M=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*_;return r}let d=o*2,u=e-1;for(let _=0;_!==o;++_){let M=a[c+_],m=a[l+_],p=u*d+_*2,b=f[p],C=f[p+1],v=e*d+_*2,w=h[v],A=h[v+1],g=kd(n,t,b,w,s);r[_]=iu(g,M,C,A,m)}return r}};function iu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Gd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function kd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=iu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Gd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break;case Pl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(lh(this.settings.inTangents,e),lh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ad(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let _=0;_!==n;++_){let M=t[f+_];if(M!==t[d+_]||M!==t[u+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ia;var Ai=class extends xn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=mr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="color";var Qa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="number";var ja=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends xn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=mr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="vector";var Sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var to=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],_=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},su=new to,Ds=class{constructor(e){this.manager=e!==void 0?e:su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=new WeakMap,no=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=fs.get(a);f===void 0&&(f=[],fs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=vs("img");function l(){h(),t&&t(this);let f=fs.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}fs.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Sa.remove(`image:${e}`);let d=fs.get(this)||[];for(let u=0;u<d.length;u++){let _=d[u];_.onError&&_.onError(f)}fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var zi=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new $t,a=new no(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Us=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fs=class extends Us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rl=new tt,uh=new B,dh=new B,Rr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xa=new B,va=new on,kn=new B,Pr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,va,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xa,va,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new B,fh=new Ie,ph=new Ie,Ht=class extends Pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ul=class extends Rr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},Os=class extends Us{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ul}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ir=class extends Pr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fl=class extends Rr{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,ms=1,zs=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new Ht(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Ht(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},io=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Vd=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",Hd="[^"+fc.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",pc),Xd=/(WCOD+)?/.source.replace("WCOD",Hd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Jd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Zd=["material","materials","bones","map"],Ol=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(e){let t=Jd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ol;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K0=new Float32Array(1);var mh=new tt,Gs=class{constructor(e,t,n=0,s=1/0){this.ray=new ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(e,t=!0,n=[]){return Bl(e,this,n,t),n.sort(gh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bl(e[s],this,n,t);return n.sort(gh),n}};function gh(i,e){return i.distance-e.distance}function Bl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bl(r[a],e,t,!0)}}var zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function mc(i,e,t,n){let s=$d(n);switch(t){case ic:return i*e;case uo:return i*e/s.components*s.byteLength;case fo:return i*e/s.components*s.byteLength;case Ei:return i*e*2/s.components*s.byteLength;case po:return i*e*2/s.components*s.byteLength;case sc:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case mo:return i*e*4/s.components*s.byteLength;case Nr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case vo:return Math.max(i,16)*Math.max(e,8)/4;case go:case xo:return Math.max(i,8)*Math.max(e,8)/2;case yo:case Mo:case bo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case Or:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case ko:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Br:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $d(i){switch(i){case ln:case jl:return{byteLength:1,components:1};case Xs:case ec:case Dn:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case Nn:case lo:case Tn:return{byteLength:4,components:1};case tc:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<f.length;u++){let _=f[d],M=f[u];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,f[d]=M)}f.length=d+1;for(let u=0,_=f.length;u<_;u++){let M=f[u];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,Af=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Kf=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Qf=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,Tm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:jd,alphahash_pars_fragment:ef,alphamap_fragment:tf,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:of,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:xf,color_fragment:vf,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:Sf,common:bf,defaultnormal_vertex:Af,displacementmap_pars_vertex:Tf,displacementmap_vertex:wf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Cf,colorspace_fragment:Rf,colorspace_pars_fragment:Pf,envmap_fragment:If,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Nf,envmap_pars_vertex:Df,envmap_physical_pars_fragment:Xf,envmap_vertex:Uf,fog_vertex:Ff,fog_pars_vertex:Of,fog_fragment:Bf,fog_pars_fragment:zf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:kf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:Yf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Zf,lights_physical_fragment:$f,lights_physical_pars_fragment:Kf,lights_fragment_begin:Qf,lights_fragment_maps:jf,lights_fragment_end:ep,lightprobes_pars_fragment:tp,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:vp,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:wp,opaque_fragment:Ep,packing:Cp,premultiplied_alpha_fragment:Rp,project_vertex:Pp,dithering_fragment:Ip,dithering_pars_fragment:Lp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:Gp,skinning_vertex:kp,skinnormal_vertex:Vp,specularmap_fragment:Hp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:Jp,uv_pars_fragment:Zp,uv_pars_vertex:$p,uv_vertex:Kp,worldpos_vertex:Qp,background_vert:jp,background_frag:em,backgroundCube_vert:tm,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:am,distance_vert:om,distance_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:vm,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:Am,meshtoon_vert:Tm,meshtoon_frag:wm,points_vert:Em,points_frag:Cm,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Im,sprite_frag:Lm},Te={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Yn={basic:{uniforms:Kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Kt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Kt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Kt([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Kt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Kt([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Kt([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Kt([Te.common,Te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Kt([Te.lights,Te.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Yn.physical={uniforms:Kt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Yo={r:0,b:0,g:0},Nm=new tt,Eu=new ke;Eu.set(-1,0,0,0,1,0,0,0,1);function Dm(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){let v=b.backgroundBlurriness>0;C=e.get(C,v)}return C}function _(b){let C=!1,v=u(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),C=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,C){let v=u(C);v&&v.isCubeTexture?(c===void 0&&(c=new $e(new Ln(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Wi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(C.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Eu),c.material.toneMapped=je.getTransfer(v.colorSpace)!==ot,(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $e(new en(2,2),new Xn({name:"BackgroundMaterial",uniforms:Wi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=je.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,C){b.getRGB(Yo,dc(i)),t.buffers.color.setClear(Yo.r,Yo.g,Yo.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:_,addToRenderList:M,dispose:p}}function Um(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,L,z,R,G){let K=!1,X=f(U,R,z,L);r!==X&&(r=X,c(r.object)),K=u(U,R,z,G),K&&_(U,R,z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(U,L,z,R),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,L,z,R){let G=R.wireframe===!0,K=n[L.id];K===void 0&&(K={},n[L.id]=K);let X=U.isInstancedMesh===!0?U.id:0,ae=K[X];ae===void 0&&(ae={},K[X]=ae);let J=ae[z.id];J===void 0&&(J={},ae[z.id]=J);let ie=J[G];return ie===void 0&&(ie=d(l()),J[G]=ie),ie}function d(U){let L=[],z=[],R=[];for(let G=0;G<t;G++)L[G]=0,z[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:R,object:U,attributes:{},index:null}}function u(U,L,z,R){let G=r.attributes,K=L.attributes,X=0,ae=z.getAttributes();for(let J in ae)if(ae[J].location>=0){let re=G[J],Ce=K[J];if(Ce===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Ce=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Ce=U.instanceColor)),re===void 0||re.attribute!==Ce||Ce&&re.data!==Ce.data)return!0;X++}return r.attributesNum!==X||r.index!==R}function _(U,L,z,R){let G={},K=L.attributes,X=0,ae=z.getAttributes();for(let J in ae)if(ae[J].location>=0){let re=K[J];re===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));let Ce={};Ce.attribute=re,re&&re.data&&(Ce.data=re.data),G[J]=Ce,X++}r.attributes=G,r.attributesNum=X,r.index=R}function M(){let U=r.newAttributes;for(let L=0,z=U.length;L<z;L++)U[L]=0}function m(U){p(U,0)}function p(U,L){let z=r.newAttributes,R=r.enabledAttributes,G=r.attributeDivisors;z[U]=1,R[U]===0&&(i.enableVertexAttribArray(U),R[U]=1),G[U]!==L&&(i.vertexAttribDivisor(U,L),G[U]=L)}function b(){let U=r.newAttributes,L=r.enabledAttributes;for(let z=0,R=L.length;z<R;z++)L[z]!==U[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function C(U,L,z,R,G,K,X){X===!0?i.vertexAttribIPointer(U,L,z,G,K):i.vertexAttribPointer(U,L,z,R,G,K)}function v(U,L,z,R){M();let G=R.attributes,K=z.getAttributes(),X=L.defaultAttributeValues;for(let ae in K){let J=K[ae];if(J.location>=0){let ie=G[ae];if(ie===void 0&&(ae==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),ae==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),ie!==void 0){let re=ie.normalized,Ce=ie.itemSize,De=e.get(ie);if(De===void 0)continue;let ee=De.buffer,Se=De.type,we=De.bytesPerElement,xe=Se===i.INT||Se===i.UNSIGNED_INT||ie.gpuType===lo;if(ie.isInterleavedBufferAttribute){let Ae=ie.data,ve=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Ge=ie.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ue=0;Ue<J.locationSize;Ue++)p(J.location+Ue,Ae.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ue=0;Ue<J.locationSize;Ue++)m(J.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ue=0;Ue<J.locationSize;Ue++)C(J.location+Ue,Ce/J.locationSize,Se,re,ve*we,(Ge+Ce/J.locationSize*Ue)*we,xe)}else{if(ie.isInstancedBufferAttribute){for(let Ae=0;Ae<J.locationSize;Ae++)p(J.location+Ae,ie.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)m(J.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ae=0;Ae<J.locationSize;Ae++)C(J.location+Ae,Ce/J.locationSize,Se,re,Ce*we,Ce/J.locationSize*Ae*we,xe)}}else if(X!==void 0){let re=X[ae];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(J.location,re);break;case 3:i.vertexAttrib3fv(J.location,re);break;case 4:i.vertexAttrib4fv(J.location,re);break;default:i.vertexAttrib1fv(J.location,re)}}}}b()}function w(){F();for(let U in n){let L=n[U];for(let z in L){let R=L[z];for(let G in R){let K=R[G];for(let X in K)h(K[X].object),delete K[X];delete R[G]}}delete n[U]}}function A(U){if(n[U.id]===void 0)return;let L=n[U.id];for(let z in L){let R=L[z];for(let G in R){let K=R[G];for(let X in K)h(K[X].object),delete K[X];delete R[G]}}delete n[U.id]}function g(U){for(let L in n){let z=n[L];for(let R in z){let G=z[R];if(G[U.id]===void 0)continue;let K=G[U.id];for(let X in K)h(K[X].object),delete K[X];delete G[U.id]}}}function S(U){for(let L in n){let z=n[L],R=U.isInstancedMesh===!0?U.id:0,G=z[R];if(G!==void 0){for(let K in G){let X=G[K];for(let ae in X)h(X[ae].object),delete X[ae];delete G[K]}delete z[R],Object.keys(z).length===0&&delete n[L]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function Fm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Om(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ln&&g!==Tn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:v,maxSamples:w,samples:A}}function Bm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,C=b*4,v=p.clippingState||null;l.value=v,v=h(_,d,C,u);for(let w=0;w!==C;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,_){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let p=u+M*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,v=u;C!==M;++C,v+=4)a.copy(f[C]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Vr=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Gi});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=jt),new zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ru=256,zm=3,Gm=20,Cu=256,Ru=16,km=3,Vm=new B,Hm=new qe,Zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new $e(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Hm));let m=new zs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ru,eu(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===Ws?this._setSize(e.image.length===0?ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),n=Math.log2(e)-zm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vi||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ou()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wm(),this._integrationMaterial=Xm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-km)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function au(i,e,t){return new Vr(i,{minFilter:hi,generateMipmaps:e,type:Dn,colorSpace:gr,depthBuffer:t})}function Wr(i,e,t){return new Xn({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:tn,blending:Gi,depthTest:!1,depthWrite:!1})}function Wm(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xm(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ru}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qm(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ou(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lu(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ym(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ro||u===ao)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new Vr(_.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===ro||u===ao,M=u===Vi||u===Ws;if(_||M){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Zo(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return _&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new Zo(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===ro?d.mapping=Vi:u===ao&&(d.mapping=Ws),d}function l(d){let u=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&u++;return u===_}function c(d){let u=d.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(_){let M=_.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function f(_){let M=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let b=M!==null?M.array.length:m.array.length/3-1,C=m.count>=65535?yr:vr,v=new C(Math.ceil(b/3)*6,1),w=v.array;if(M!==null){let g=M.array;p=M.version;for(let S=0,F=0;S<b;S+=3){let I=g[S+0],U=g[S+1],L=g[S+2];w[F++]=I,w[F++]=U,w[F++]=U,w[F++]=L,w[F++]=L,w[F++]=I}}else{p=m.version;for(let g=0,S=0;g<b;g+=3){let F=g+0,I=g+1,U=g+2;w[S++]=F,w[S++]=I,w[S++]=I,w[S++]=U,w[S++]=U,w[S++]=F}}v.version=p;let A=r.get(_);A&&e.remove(A),r.set(_,v)}function d(_){let M=r.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&f(_)}else f(_);return r.get(_)}function u(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function $m(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let M=0;for(let m=0;m<u;m++)M+=d[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;u===!0&&(C=1),_===!0&&(C=2),M===!0&&(C=3);let v=o.attributes.position.count*C,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*w*4*f),g=new xr(A,v,w,f);g.type=Tn,g.needsUpdate=!0;let S=C*4;for(let I=0;I<f;I++){let U=m[I],L=p[I],z=b[I],R=v*w*4*I;for(let G=0;G<U.count;G++){let K=G*S;u===!0&&(s.fromBufferAttribute(U,G),A[R+K+0]=s.x,A[R+K+1]=s.y,A[R+K+2]=s.z,A[R+K+3]=0),_===!0&&(s.fromBufferAttribute(L,G),A[R+K+4]=s.x,A[R+K+5]=s.y,A[R+K+6]=s.z,A[R+K+7]=0),M===!0&&(s.fromBufferAttribute(z,G),A[R+K+8]=s.x,A[R+K+9]=s.y,A[R+K+10]=s.z,A[R+K+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new Ie(v,w)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let _=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var eg={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function tg(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ot;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let f=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,f),u=new Ir(-1,1,1,-1,0,1),_=null,M=null,m=!1,p,b=null,C=[],v=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let g=0;g<C.length;g++){let S=C[g];S.setSize&&S.setSize(w,A)}},this.setEffects=function(w){C=w,v=C.length>0&&C[0].isRenderPass===!0;let A=a.width,g=a.height;C.length>0&&o===null&&(o=new mn(A,g,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(A,g,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&C.some(F=>F.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new li(A,g),r===!0&&(c.format=ui,c.type=Hi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let F=0;F<C.length;F++){let I=C[F];I.setSize&&I.setSize(A,g),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,A){if(m||w.toneMapping===vn&&C.length===0)return!1;if(b=A,A!==null){let g=A.width,S=A.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return v===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=vn,!0},this.hasRenderPass=function(){return v},this.end=function(w,A){w.toneMapping=p,m=!0;let g=a,S=o;for(let F=0;F<C.length;F++){let I=C[F];I.enabled!==!1&&(I.render(w,S,g,A),I.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,f.defines={},je.getTransfer(_)===ot&&(f.defines.SRGB_TRANSFER="");let F=eg[M];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(b),w.render(d,u),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Pu=new $t,Iu=new li(1,1),Lu=new Ar(1),Nu=new xr,Du=new Ua,Uu=new br,cu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $o(i,e){let t=hu[e];t===void 0&&(t=new Int32Array(e),hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),It(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),It(t,n)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),It(t,n)}}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Ko(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(Iu):r=Pu,t.setTexture2D(e||r,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Du,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(Lu):r=Uu,t.setTextureCube(e||r,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nu,s)}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}function Sg(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Ag(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Tg(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function wg(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Eg(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cg(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rg(i,e){i.uniform1iv(this.addr,e)}function Pg(i,e){i.uniform2iv(this.addr,e)}function Ig(i,e){i.uniform3iv(this.addr,e)}function Lg(i,e){i.uniform4iv(this.addr,e)}function Ng(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Ug(i,e){i.uniform3uiv(this.addr,e)}function Fg(i,e){i.uniform4uiv(this.addr,e)}function Og(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(Iu):a=Pu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Bg(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Du,r[a])}function zg(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(Lu):a=Uu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gg(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nu,r[a])}function kg(i){switch(i){case 5126:return Sg;case 35664:return bg;case 35665:return Ag;case 35666:return Tg;case 35674:return wg;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return Ng;case 36294:return Dg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Gg}}var xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function pu(i,e){i.seq.push(e),i.map[e.id]=e}function Vg(i,e,t){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),a=gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pu(t,c===void 0?new xc(o,i,e):new vc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new yc(o),pu(t,f)),t=f}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Vg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function mu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hg=37297,Wg=0;function Xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gu=new ke;function qg(i){je._getMatrix(gu,je.workingColorSpace,i);let e=`mat3( ${gu.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case _r:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(e),o)}else return r}function Yg(i,e){let t=qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jg={[ql]:"Linear",[Yl]:"Reinhard",[Jl]:"Cineon",[so]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Zl]:"Custom"};function Zg(i,e){let t=Jg[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new B;function $g(){je.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kr(i){return i!==""}function xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(e0,t0)}function t0(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mc(t)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(n0,i0)}function i0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var s0={[wi]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function r0(i){return s0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a0={[Ws]:"ENVMAP_MODE_REFRACTION"};function o0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l0={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Bh]:"ENVMAP_BLENDING_MIX",[zh]:"ENVMAP_BLENDING_ADD"};function c0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l0[i.combine]||"ENVMAP_BLENDING_NONE"}function h0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=r0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o0(t),f=c0(t),d=Kg(t),u=Qg(r),_=s.createProgram(),M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(kr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(M=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?Je.tonemapping_pars_fragment:"",t.toneMapping!==vn?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Mc(a),a=xu(a,t),a=vu(a,t),o=Mc(o),o=xu(o,t),o=vu(o,t),a=yu(a),o=yu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+M+a,C=p+m+o,v=mu(s,s.VERTEX_SHADER,b),w=mu(s,s.FRAGMENT_SHADER,C);s.attachShader(_,v),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(w)||"",R=U.trim(),G=L.trim(),K=z.trim(),X=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,w);else{let J=_u(s,v,"vertex"),ie=_u(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+J+`
`+ie)}else R!==""?Oe("WebGLProgram: Program Info Log:",R):(G===""||K==="")&&(ae=!1);ae&&(I.diagnostics={runnable:X,programLog:R,vertexShader:{log:G,prefix:M},fragmentShader:{log:K,prefix:m}})}s.deleteShader(v),s.deleteShader(w),g=new qs(s,_),S=jg(s,_)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,Hg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=w,this}var u0=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bc(e),t.set(e,n)),n}},bc=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function d0(i){return i===Ei||i===Or||i===Br}function f0(i,e,t,n,s,r){let a=new Ss,o=new Sc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,F,I,U,L){let z=I.fog,R=U.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=e.get(g.envMap||G,K),ae=d[g.type],J=n.precision;g.precision!==null&&(J=n.getMaxPrecision(g.precision),J!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead."));let ie=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,re=ie!==void 0?ie.length:0,Ce=0;R.morphAttributes.position!==void 0&&(Ce=1),R.morphAttributes.normal!==void 0&&(Ce=2),R.morphAttributes.color!==void 0&&(Ce=3);let De,ee,Se,we;if(ae){let be=Yn[ae];De=be.vertexShader,ee=be.fragmentShader}else{De=g.vertexShader,ee=g.fragmentShader;let be=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,be,nt),Se=be.id,we=nt.id}let xe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),ve=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,Ue=!!g.map,st=!!g.matcap,at=!!X,Ye=at&&X.isPMREMTexture===!0,Mt=!!g.aoMap,_t=!!g.lightMap,zt=!!g.bumpMap&&g.wireframe===!1,dt=!!g.normalMap,hn=!!g.displacementMap,St=!!g.emissiveMap,sn=!!g.metalnessMap,Nt=!!g.roughnessMap,Xt=g.anisotropy>0,O=g.clearcoat>0,wt=g.diffuseRoughness>0,ft=g.dispersion>0,pt=g.retroreflectivity>0,de=g.iridescence>0,bt=g.sheen>0,Ne=g.transmission>0,Fe=Xt&&!!g.anisotropyMap,E=O&&!!g.clearcoatMap,x=O&&!!g.clearcoatNormalMap,k=O&&!!g.clearcoatRoughnessMap,oe=wt&&!!g.diffuseRoughnessMap,ne=de&&!!g.iridescenceMap,me=de&&!!g.iridescenceThicknessMap,ye=bt&&!!g.sheenColorMap,Q=bt&&!!g.sheenRoughnessMap,j=!!g.specularMap,ge=!!g.specularColorMap,P=!!g.specularIntensityMap,te=Ne&&!!g.transmissionMap,q=Ne&&!!g.thicknessMap,fe=!!g.gradientMap,he=!!g.alphaMap,pe=g.alphaTest>0,Pe=!!g.alphaHash,Ve=!!g.extensions,ce=vn;g.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Le=Ye?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,He={shaderID:ae,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:ee,defines:g.defines,customVertexShaderID:Se,customFragmentShaderID:we,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:ve,instancingColor:ve&&U.instanceColor!==null,instancingMorph:ve&&U.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:st,envMap:at,envMapMode:at&&X.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Le.length-1:null,envMapSize:Ye?Le[0].width:null,aoMap:Mt,lightMap:_t,bumpMap:zt,normalMap:dt,displacementMap:hn,emissiveMap:St,normalMapObjectSpace:dt&&g.normalMapType===Vh,normalMapTangentSpace:dt&&g.normalMapType===qo,packedNormalMap:dt&&g.normalMapType===qo&&d0(g.normalMap.format),metalnessMap:sn,roughnessMap:Nt,anisotropy:Xt,anisotropyMap:Fe,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:wt,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:pt,iridescence:de,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:bt,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ge,specularIntensityMap:P,transmission:Ne,transmissionMap:te,thicknessMap:q,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Vs&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Pe,combine:g.combine,mapUv:Ue&&u(g.map.channel),aoMapUv:Mt&&u(g.aoMap.channel),lightMapUv:_t&&u(g.lightMap.channel),bumpMapUv:zt&&u(g.bumpMap.channel),normalMapUv:dt&&u(g.normalMap.channel),displacementMapUv:hn&&u(g.displacementMap.channel),emissiveMapUv:St&&u(g.emissiveMap.channel),metalnessMapUv:sn&&u(g.metalnessMap.channel),roughnessMapUv:Nt&&u(g.roughnessMap.channel),anisotropyMapUv:Fe&&u(g.anisotropyMap.channel),clearcoatMapUv:E&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(g.sheenRoughnessMap.channel),specularMapUv:j&&u(g.specularMap.channel),specularColorMapUv:ge&&u(g.specularColorMap.channel),specularIntensityMapUv:P&&u(g.specularIntensityMap.channel),transmissionMapUv:te&&u(g.transmissionMap.channel),thicknessMapUv:q&&u(g.thicknessMap.channel),alphaMapUv:he&&u(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(dt||Xt),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!R.attributes.uv&&(Ue||he),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&je.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:St&&g.emissiveMap.isVideoTexture===!0&&je.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Bt,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ve&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&g.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)S.push(F),S.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let S=d[g.type],F;if(S){let I=Yn[S];F=nu.clone(I.uniforms)}else F=g.uniforms;return F}function C(g,S){let F=h.get(S);return F!==void 0?++F.usedTimes:(F=new h0(i,S,g,s),c.push(F),h.set(S,F)),F}function v(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:b,acquireProgram:C,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:A}}function p0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,_,M,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:u,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=u,b.material=_,b.materialVariant=a(d),b.groupOrder=M,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function l(d,u,_,M,m,p,b){b.reversedDepth===!0&&(m=-m);let C=o(d,u,_,M,m,p);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(d,u,_,M,m,p){let b=o(d,u,_,M,m,p);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,u){t.length>1&&t.sort(d||m0),n.length>1&&n.sort(u||Su),s.length>1&&s.sort(u||Su)}function f(){for(let d=e,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function g0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bu,i.set(n,[a])):s>=r.length?(a=new bu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new qe};break;case"SpotLight":t={position:new B,direction:new B,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v0=0;function y0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M0(i){let e=new _0,t=x0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new tt,a=new tt;function o(c){let h=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,_=0,M=0,m=0,p=0,b=0,C=0,v=0,w=0,A=0,g=0,S=0,F=0,I=0;c.sort(y0);for(let L=0,z=c.length;L<z;L++){let R=c[L],G=R.color,K=R.intensity,X=R.distance,ae=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ei?ae=R.shadow.map.texture:ae=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=G.r*K,f+=G.g*K,d+=G.b*K;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],K);I++}else if(R.isSunLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[_]=re,n.sunShadowMap[_]=ae;let Ce=ie.getViewportCount();for(let De=0;De<Ce;De++)n.sunShadowMatrix[M+De]=ie.getMatrix(De),n.sunShadowCascade[M+De]=ie._cascadeData[De];M+=Ce,_++}n.sun[u]=J,u++}else if(R.isDirectionalLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=ae,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=J,m++}else if(R.isSpotLight){let J=e.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(G).multiplyScalar(K),J.distance=X,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[b]=J;let ie=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,ie.updateMatrices(R),R.castShadow&&F++),n.spotLightMatrix[b]=ie.matrix,R.castShadow){let re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,n.spotShadow[b]=re,n.spotShadowMap[b]=ae,g++}b++}else if(R.isRectAreaLight){let J=e.get(R);J.color.copy(G).multiplyScalar(K),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[C]=J,C++}else if(R.isPointLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,n.pointShadow[p]=re,n.pointShadowMap[p]=ae,n.pointShadowMatrix[p]=R.shadow.matrix,A++}n.point[p]=J,p++}else if(R.isHemisphereLight){let J=e.get(R);J.skyColor.copy(R.color).multiplyScalar(K),J.groundColor.copy(R.groundColor).multiplyScalar(K),n.hemi[v]=J,v++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.sunLength!==u||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==b||U.rectAreaLength!==C||U.hemiLength!==v||U.numSunShadows!==_||U.numDirectionalShadows!==w||U.numPointShadows!==A||U.numSpotShadows!==g||U.numSpotMaps!==S||U.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=m,n.spot.length=b,n.rectArea.length=C,n.point.length=p,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,U.sunLength=u,U.directionalLength=m,U.pointLength=p,U.spotLength=b,U.rectAreaLength=C,U.hemiLength=v,U.numSunShadows=_,U.numDirectionalShadows=w,U.numPointShadows=A,U.numSpotShadows=g,U.numSpotMaps=S,U.numLightProbes=I,n.version=v0++)}function l(c,h){let f=0,d=0,u=0,_=0,M=0,m=0,p=h.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){let v=c[b];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),f++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(v.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),_++}else if(v.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Au(i){let e=new M0(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Au(i),e.set(s,[o])):r>=a.length?(o=new Au(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`,T0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],w0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Tu=new tt,Gr=new B,_c=new B;function E0(i,e,t){let n=new Si,s=new Ie,r=new Ie,a=new gt,o=new Xa,l=new qa,c={},h=t.maxTextureSize,f={[ci]:tn,[tn]:ci,[Bt]:Bt},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:b0,fragmentShader:A0}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Ot;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new $e(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wi;let p=this.type;this.render=function(A,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===vh&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wi);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Gi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=p!==this.type;z&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(G=>G.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,G=A.length;R<G;R++){let K=A[R],X=K.shadow;if(X===void 0){Oe("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();s.multiply(ae),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ks){if(K.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mn(s.x,s.y,{format:Ei,type:Dn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new li(s.x,s.y,Tn),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=ri,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ft,X.map.depthTexture.magFilter=Ft}else K.isPointLight?(X.map=new Vr(s.x),X.map.depthTexture=new Ar(s.x,Nn)):(X.map=new mn(s.x,s.y),X.map.depthTexture=new li(s.x,s.y,Nn)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=ri,this.type===wi?(X.map.depthTexture.compareFunction=J?ac:rc,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ft,X.map.depthTexture.magFilter=Ft);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,S);let re=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Ce=0;Ce<ie;Ce++){let De=X.getCamera(Ce);if(K.isPointLight){let ee=X.camera,Se=X.matrix,we=K.distance||ee.far;we!==ee.far&&(ee.far=we,ee.updateProjectionMatrix()),Gr.setFromMatrixPosition(K.matrixWorld),ee.position.copy(Gr),_c.copy(ee.position),_c.add(T0[Ce]),ee.up.copy(w0[Ce]),ee.lookAt(_c),ee.updateMatrixWorld(),Se.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Tu.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Tu,ee.coordinateSystem,ee.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(X.map),i.clear());let ee=X.getViewport(Ce);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),L.viewport(a)}n=X.getFrustum(Ce),v(g,S,De,K,re,this.type)}X.isPointLightShadow!==!0&&this.type===ks&&b(X,S),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,U)};function b(A,g){let S=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new mn(s.x,s.y,{format:Ei,type:Dn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,M,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,S,u,M,null)}function C(A,g,S,F){let I=null,U=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)I=U;else if(I=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=I.uuid,z=g.uuid,R=c[L];R===void 0&&(R={},c[L]=R);let G=R[z];G===void 0&&(G=I.clone(),R[z]=G,g.addEventListener("dispose",w)),I=G}if(I.visible=g.visible,I.wireframe=g.wireframe,F===ks?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:f[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=S}return I}function v(A,g,S,F,I,U){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===ks)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let R=e.update(A),G=A.material;if(Array.isArray(G)){let K=R.groups;for(let X=0,ae=K.length;X<ae;X++){let J=K[X],ie=G[J.materialIndex];if(ie&&ie.visible){let re=C(A,ie,F,U);A.onBeforeShadow(i,A,g,S,R,re,J),i.renderBufferDirect(S,null,R,re,A,J),A.onAfterShadow(i,A,g,S,R,re,J)}}}else if(G.visible){let K=C(A,G,F,U);A.onBeforeShadow(i,A,g,S,R,K,null),i.renderBufferDirect(S,null,R,K,A,null),A.onAfterShadow(i,A,g,S,R,K,null)}}let z=A.children;for(let R=0,G=z.length;R<G;R++)v(z[R],g,S,F,I,U)}function w(A){A.target.removeEventListener("dispose",w);for(let S in c){let F=c[S],I=A.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function C0(i,e){function t(){let P=!1,te=new gt,q=null,fe=new gt(0,0,0,0);return{setMask:function(he){q!==he&&!P&&(i.colorMask(he,he,he,he),q=he)},setLocked:function(he){P=he},setClear:function(he,pe,Pe,Ve,ce){ce===!0&&(he*=Ve,pe*=Ve,Pe*=Ve),te.set(he,pe,Pe,Ve),fe.equals(te)===!1&&(i.clearColor(he,pe,Pe,Ve),fe.copy(te))},reset:function(){P=!1,q=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,te=!1,q=null,fe=null,he=null;return{setReversed:function(pe){if(te!==pe){let Pe=e.get("EXT_clip_control");pe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),te=pe;let Ve=he;he=null,this.setClear(Ve)}},getReversed:function(){return te},setTest:function(pe){pe?Ae(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(pe){q!==pe&&!P&&(i.depthMask(pe),q=pe)},setFunc:function(pe){if(te&&(pe=jh[pe]),fe!==pe){switch(pe){case ba:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=pe}},setLocked:function(pe){P=pe},setClear:function(pe){he!==pe&&(he=pe,te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){P=!1,q=null,fe=null,he=null,te=!1}}}function s(){let P=!1,te=null,q=null,fe=null,he=null,pe=null,Pe=null,Ve=null,ce=null;return{setTest:function(Le){P||(Le?Ae(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Le){te!==Le&&!P&&(i.stencilMask(Le),te=Le)},setFunc:function(Le,He,be){(q!==Le||fe!==He||he!==be)&&(i.stencilFunc(Le,He,be),q=Le,fe=He,he=be)},setOp:function(Le,He,be){(pe!==Le||Pe!==He||Ve!==be)&&(i.stencilOp(Le,He,be),pe=Le,Pe=He,Ve=be)},setLocked:function(Le){P=Le},setClear:function(Le){ce!==Le&&(i.clearStencil(Le),ce=Le)},reset:function(){P=!1,te=null,q=null,fe=null,he=null,pe=null,Pe=null,Ve=null,ce=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,_=[],M=null,m=!1,p=null,b=null,C=null,v=null,w=null,A=null,g=null,S=new qe(0,0,0),F=0,I=!1,U=null,L=null,z=null,R=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ae>=1):J.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ae>=2);let ie=null,re={},Ce=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ee=new gt().fromArray(Ce),Se=new gt().fromArray(De);function we(P,te,q,fe){let he=new Uint8Array(4),pe=i.createTexture();i.bindTexture(P,pe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<q;Pe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return pe}let xe={};xe[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(_s),zt(!1),dt(Gl),Ae(i.CULL_FACE),Mt(Gi);function Ae(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ve(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ge(P,te){return d[P]!==te?(i.bindFramebuffer(P,te),d[P]=te,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ue(P,te){let q=_,fe=!1;if(P){q=u.get(te),q===void 0&&(q=[],u.set(te,q));let he=P.textures;if(q.length!==he.length||q[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Pe=he.length;pe<Pe;pe++)q[pe]=i.COLOR_ATTACHMENT0+pe;q.length=he.length,fe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,fe=!0);fe&&i.drawBuffers(q)}function st(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let at={[ki]:i.FUNC_ADD,[Mh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};at[bh]=i.MIN,at[Ah]=i.MAX;let Ye={[Th]:i.ZERO,[wh]:i.ONE,[Eh]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Ih]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Dh]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(P,te,q,fe,he,pe,Pe,Ve,ce,Le){if(P===Gi){m===!0&&(ve(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),P!==yh){if(P!==p||Le!==I){if((b!==ki||w!==ki)&&(i.blendEquation(i.FUNC_ADD),b=ki,w=ki),Le)switch(P){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}C=null,v=null,A=null,g=null,S.set(0,0,0),F=0,p=P,I=Le}return}he=he||te,pe=pe||q,Pe=Pe||fe,(te!==b||he!==w)&&(i.blendEquationSeparate(at[te],at[he]),b=te,w=he),(q!==C||fe!==v||pe!==A||Pe!==g)&&(i.blendFuncSeparate(Ye[q],Ye[fe],Ye[pe],Ye[Pe]),C=q,v=fe,A=pe,g=Pe),(Ve.equals(S)===!1||ce!==F)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ce),S.copy(Ve),F=ce),p=P,I=!1}function _t(P,te){P.side===Bt?ve(i.CULL_FACE):Ae(i.CULL_FACE);let q=P.side===tn;te&&(q=!q),zt(q),P.blending===Vs&&P.transparent===!1?Mt(Gi):Mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),St(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function dt(P){P!==_h?(Ae(i.CULL_FACE),P!==L&&(P===Gl?i.cullFace(i.BACK):P===xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),L=P}function hn(P){P!==z&&(X&&i.lineWidth(P),z=P)}function St(P,te,q){P?(Ae(i.POLYGON_OFFSET_FILL),(R!==te||G!==q)&&(R=te,G=q,a.getReversed()&&(te=-te,q=-q),i.polygonOffset(te,q))):ve(i.POLYGON_OFFSET_FILL)}function sn(P){P?Ae(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Nt(P){P===void 0&&(P=i.TEXTURE0+K-1),ie!==P&&(i.activeTexture(P),ie=P)}function Xt(P,te,q){q===void 0&&(ie===null?q=i.TEXTURE0+K-1:q=ie);let fe=re[q];fe===void 0&&(fe={type:void 0,texture:void 0},re[q]=fe),(fe.type!==P||fe.texture!==te)&&(ie!==q&&(i.activeTexture(q),ie=q),i.bindTexture(P,te||xe[P]),fe.type=P,fe.texture=te)}function O(){let P=re[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function pt(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function de(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Fe(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function k(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function oe(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ne(P,te){f[P]!==te&&(i.pixelStorei(P,te),f[P]=te)}function me(P){ee.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ee.copy(P))}function ye(P){Se.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function Q(P,te){let q=c.get(te);q===void 0&&(q=new WeakMap,c.set(te,q));let fe=q.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(te,P.name),i.uniformBlockBinding(te,fe,fe),q.set(P,fe))}function j(P,te,q){let he=c.get(te).get(P);l[he]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,q),l[he]=q)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ie=null,re={},d={},l={},u=new WeakMap,_=[],M=null,m=!1,p=null,b=null,C=null,v=null,w=null,A=null,g=null,S=new qe(0,0,0),F=0,I=!1,U=null,L=null,z=null,R=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:ve,bindFramebuffer:Ge,drawBuffers:Ue,useProgram:st,setBlending:Mt,setMaterial:_t,setFlipSided:zt,setCullFace:dt,setLineWidth:hn,setPolygonOffset:St,setScissorTest:sn,activeTexture:Nt,bindTexture:Xt,unbindTexture:O,compressedTexImage2D:wt,compressedTexImage3D:ft,texImage2D:x,texImage3D:k,pixelStorei:ne,getParameter:oe,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Fe,texStorage3D:E,texSubImage2D:pt,texSubImage3D:de,compressedTexSubImage2D:bt,compressedTexSubImage3D:Ne,scissor:me,viewport:ye,reset:ge}}function R0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,f=new Set,d,u=new WeakMap,_=new Set,M=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return m?new OffscreenCanvas(E,x):vs("canvas")}function b(E,x,k){let oe=1,ne=Fe(E);if((ne.width>k||ne.height>k)&&(oe=k/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(oe*ne.width),ye=Math.floor(oe*ne.height);d===void 0&&(d=p(me,ye));let Q=x?p(me,ye):d;return Q.width=me,Q.height=ye,Q.getContext("2d").drawImage(E,0,0,me,ye),Oe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+ye+")."),Q}else return"data"in E&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function C(E){return E.generateMipmaps}function v(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,x,k,oe,ne,me=!1){if(E!==null){if(i[E]!==void 0)return i[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8),k===i.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),k===i.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),x===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8),k===i.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),k===i.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),k===i.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let j=me?_r:je.getTransfer(ne);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=j===ot?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),k===i.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(E,x){let k;return E?x===null||x===Nn||x===Hi?k=i.DEPTH24_STENCIL8:x===Tn?k=i.DEPTH32F_STENCIL8:x===Xs&&(k=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===Hi?k=i.DEPTH_COMPONENT24:x===Tn?k=i.DEPTH_COMPONENT32F:x===Xs&&(k=i.DEPTH_COMPONENT16),k}function S(E,x){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==jt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function F(E){let x=new WeakRef(E);n.get(E).__ref=x,_.add(x),M.register(E,x,x)}function I(E){let x=n.get(E).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function U(E){z(E.target)}function L(E){R(E.target)}function z(E){E.removeEventListener("dispose",U),I(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function R(E){E.removeEventListener("dispose",L),I(E),ae(E)}function G(){for(let E of _){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):z(x))}_.clear(),f.clear()}function K(E){let x=n.get(E);if(x.__webglInit===void 0)return;let k=E.source,oe=u.get(k);if(oe){let ne=oe[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(E),Object.keys(oe).length===0&&u.delete(k)}n.remove(E)}function X(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let k=E.source,oe=u.get(k);delete oe[x.__cacheKey],a.memory.textures--}function ae(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&z(k),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let me=0;me<x.__webglFramebuffer[ne].length;me++)i.deleteFramebuffer(x.__webglFramebuffer[ne][me]);else i.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[ne]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let oe=E.textures;for(let ne=0,me=oe.length;ne<me;ne++){let ye=n.get(oe[ne]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(oe[ne])}n.remove(E)}let J=0;function ie(){J=0}function re(){return J}function Ce(E){J=E}function De(){let E=J;return E>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,E}function ee(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Se(E,x){let k=n.get(E);if(E.isVideoTexture&&bt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let oe=E.image;if(oe===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(k,E,x);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function we(E,x){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){_t(k,E,x);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function xe(E,x){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){_t(k,E,x);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function Ae(E,x){let k=n.get(E);if(E.version>0&&k.__version!==E.version){zt(k,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let ve={[Ui]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Ge={[Ft]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},Ue={[Wh]:i.NEVER,[oc]:i.ALWAYS,[Xh]:i.LESS,[rc]:i.LEQUAL,[qh]:i.EQUAL,[ac]:i.GEQUAL,[Yh]:i.GREATER,[Jh]:i.NOTEQUAL};function st(E,x){if(x.type===Tn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===jt||x.magFilter===oo||x.magFilter===Lr||x.magFilter===hi||x.minFilter===jt||x.minFilter===oo||x.minFilter===Lr||x.minFilter===hi)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ve[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ve[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ve[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ge[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ge[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ue[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ft||x.minFilter!==Lr&&x.minFilter!==hi||x.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function at(E,x){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",U),F(x));let oe=x.source,ne=u.get(oe);ne===void 0&&(ne={},u.set(oe,ne));let me=ee(x);if(me!==E.__cacheKey){ne[me]===void 0&&(ne[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[me].usedTimes++;let ye=ne[E.__cacheKey];ye!==void 0&&(ne[E.__cacheKey].usedTimes--,ye.usedTimes===0&&X(x)),E.__cacheKey=me,E.__webglTexture=ne[me].texture}return k}function Ye(E,x,k){return Math.floor(Math.floor(E/k)/x)}function Mt(E,x,k,oe){let me=E.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,oe,x.data);else{me.sort((P,te)=>P.start-te.start);let ye=0;for(let P=1;P<me.length;P++){let te=me[ye],q=me[P],fe=te.start+te.count,he=Ye(q.start,x.width,4),pe=Ye(te.start,x.width,4);q.start<=fe+1&&he===pe&&Ye(q.start+q.count-1,x.width,4)===he?te.count=Math.max(te.count,q.start+q.count-te.start):(++ye,me[ye]=q)}me.length=ye+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,te=me.length;P<te;P++){let q=me[P],fe=Math.floor(q.start/4),he=Math.ceil(q.count/4),pe=fe%x.width,Pe=Math.floor(fe/x.width),Ve=he,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,pe,Pe,Ve,ce,k,oe,x.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function _t(E,x,k){let oe=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(oe=i.TEXTURE_3D);let ne=at(E,x),me=x.source;t.bindTexture(oe,E.__webglTexture,i.TEXTURE0+k);let ye=n.get(me);if(me.version!==ye.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ce=je.getPrimaries(je.workingColorSpace),Le=x.colorSpace===di?null:je.getPrimaries(x.colorSpace),He=x.colorSpace===di||ce===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=b(x.image,!1,s.maxTextureSize);j=Ne(x,j);let ge=r.convert(x.format,x.colorSpace),P=r.convert(x.type),te=A(x.internalFormat,ge,P,x.normalized,x.colorSpace,x.isVideoTexture);st(oe,x);let q,fe=x.mipmaps,he=x.isVideoTexture!==!0,pe=ye.__version===void 0||ne===!0,Pe=me.dataReady,Ve=S(x,j);if(x.isDepthTexture)te=g(x.format===ui,x.type),pe&&(he?t.texStorage2D(i.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,ge,P,null));else if(x.isDataTexture)if(fe.length>0){he&&pe&&t.texStorage2D(i.TEXTURE_2D,Ve,te,fe[0].width,fe[0].height);for(let ce=0,Le=fe.length;ce<Le;ce++)q=fe[ce],he?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,q.width,q.height,ge,P,q.data):t.texImage2D(i.TEXTURE_2D,ce,te,q.width,q.height,0,ge,P,q.data);x.generateMipmaps=!1}else he?(pe&&t.texStorage2D(i.TEXTURE_2D,Ve,te,j.width,j.height),Pe&&Mt(x,j,ge,P)):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,ge,P,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,te,fe[0].width,fe[0].height,j.depth);for(let ce=0,Le=fe.length;ce<Le;ce++)if(q=fe[ce],x.format!==Un)if(ge!==null)if(he){if(Pe)if(x.layerUpdates.size>0){let He=mc(q.width,q.height,x.format,x.type);for(let be of x.layerUpdates){let nt=q.data.subarray(be*He/q.data.BYTES_PER_ELEMENT,(be+1)*He/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,be,q.width,q.height,1,ge,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,q.width,q.height,j.depth,ge,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,te,q.width,q.height,j.depth,0,q.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,q.width,q.height,j.depth,ge,P,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,te,q.width,q.height,j.depth,0,ge,P,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(i.TEXTURE_2D,Ve,te,fe[0].width,fe[0].height);for(let ce=0,Le=fe.length;ce<Le;ce++)q=fe[ce],x.format!==Un?ge!==null?he?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,q.width,q.height,ge,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,te,q.width,q.height,0,q.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,q.width,q.height,ge,P,q.data):t.texImage2D(i.TEXTURE_2D,ce,te,q.width,q.height,0,ge,P,q.data)}else if(x.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,te,j.width,j.height,j.depth),Pe)if(x.layerUpdates.size>0){let ce=mc(j.width,j.height,x.format,x.type);for(let Le of x.layerUpdates){let He=j.data.subarray(Le*ce/j.data.BYTES_PER_ELEMENT,(Le+1)*ce/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,j.width,j.height,1,ge,P,He)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ge,P,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,ge,P,j.data);else if(x.isData3DTexture)he?(pe&&t.texStorage3D(i.TEXTURE_3D,Ve,te,j.width,j.height,j.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ge,P,j.data)):t.texImage3D(i.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,ge,P,j.data);else if(x.isFramebufferTexture){if(pe)if(he)t.texStorage2D(i.TEXTURE_2D,Ve,te,j.width,j.height);else{let ce=j.width,Le=j.height;for(let He=0;He<Ve;He++)t.texImage2D(i.TEXTURE_2D,He,te,ce,Le,0,ge,P,null),ce>>=1,Le>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),j.parentNode!==ce){ce.appendChild(j),f.add(x),ce.onpaint=Le=>{let He=Le.changedElements;for(let be of f)He.includes(be.image)&&(be.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let He=i.RGBA,be=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,be,nt,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(he&&pe){let ce=Fe(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ve,te,ce.width,ce.height)}for(let ce=0,Le=fe.length;ce<Le;ce++)q=fe[ce],he?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge,P,q):t.texImage2D(i.TEXTURE_2D,ce,te,ge,P,q);x.generateMipmaps=!1}else if(he){if(pe){let ce=Fe(j);t.texStorage2D(i.TEXTURE_2D,Ve,te,ce.width,ce.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,P,j)}else t.texImage2D(i.TEXTURE_2D,0,te,ge,P,j);C(x)&&x.mipmapsAutoUpdate===!0&&v(oe),ye.__version=me.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function zt(E,x,k){if(x.image.length!==6)return;let oe=at(E,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let me=n.get(ne);if(ne.version!==me.__version||oe===!0){t.activeTexture(i.TEXTURE0+k);let ye=je.getPrimaries(je.workingColorSpace),Q=x.colorSpace===di?null:je.getPrimaries(x.colorSpace),j=x.colorSpace===di||ye===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ge=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,te=[];for(let be=0;be<6;be++)!ge&&!P?te[be]=b(x.image[be],!0,s.maxCubemapSize):te[be]=P?x.image[be].image:x.image[be],te[be]=Ne(x,te[be]);let q=te[0],fe=r.convert(x.format,x.colorSpace),he=r.convert(x.type),pe=A(x.internalFormat,fe,he,x.normalized,x.colorSpace),Pe=x.isVideoTexture!==!0,Ve=me.__version===void 0||oe===!0,ce=ne.dataReady,Le=S(x,q);st(i.TEXTURE_CUBE_MAP,x);let He;if(x.isDepthTexture){if(pe=g(x.format===ui,x.type),Ve)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,q.width,q.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,q.width,q.height,0,fe,he,null)}else if(ge){Pe&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,pe,q.width,q.height);for(let be=0;be<6;be++){He=te[be].mipmaps;for(let nt=0;nt<He.length;nt++){let vt=He[nt];x.format!==Un?fe!==null?Pe?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,vt.width,vt.height,fe,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,pe,vt.width,vt.height,0,vt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,vt.width,vt.height,fe,he,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,pe,vt.width,vt.height,0,fe,he,vt.data)}}}else{if(He=x.mipmaps,Pe&&Ve){He.length>0&&Le++;let be=Fe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,pe,be.width,be.height)}for(let be=0;be<6;be++)if(P){Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te[be].width,te[be].height,fe,he,te[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,te[be].width,te[be].height,0,fe,he,te[be].data);for(let nt=0;nt<He.length;nt++){let rn=He[nt].image[be].image;Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,rn.width,rn.height,fe,he,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,pe,rn.width,rn.height,0,fe,he,rn.data)}}else{Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,fe,he,te[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,fe,he,te[be]);for(let nt=0;nt<He.length;nt++){let vt=He[nt];Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,fe,he,vt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,pe,fe,he,vt.image[be])}}}C(x)&&x.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),me.__version=ne.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function dt(E,x,k,oe,ne,me){let ye=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),j=A(k.internalFormat,ye,Q,k.normalized,k.colorSpace),ge=n.get(x),P=n.get(k);if(P.__renderTarget=x,!ge.__hasExternalTextures){let te=Math.max(1,x.width>>me),q=Math.max(1,x.height>>me);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,j,te,q,x.depth,0,ye,Q,null):t.texImage2D(ne,me,j,te,q,0,ye,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ne,P.__webglTexture,0,pt(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ne,P.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(E,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let oe=x.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,me=g(x.stencilBuffer,ne),ye=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(x),me,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(x),me,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,me,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,E)}else{let oe=x.textures;for(let ne=0;ne<oe.length;ne++){let me=oe[ne],ye=r.convert(me.format,me.colorSpace),Q=r.convert(me.type),j=A(me.internalFormat,ye,Q,me.normalized,me.colorSpace);de(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(x),j,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(E,x,k){let oe=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(x.depthTexture);ne.__renderTarget=x;let me=oe?x.depthTexture.image[0]:x.depthTexture.image;(!ne.__webglTexture||me.width!==x.width||me.height!==x.height)&&(me.width=x.width,me.height=x.height,x.depthTexture.needsUpdate=!0),oe?Ae(x.depthTexture,0):Se(x.depthTexture,0);let ye=ne.__webglTexture,Q=pt(x),j=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ge=x.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ri)de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,j,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,j,ye,0);else if(x.depthTexture.format===ui)de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,j,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,j,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(E){let x=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let oe=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),oe){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=oe}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let oe=0;oe<6;oe++)St(x.__webglFramebuffer[oe],E,oe);else E.texture.mipmaps.length>0?St(x.__webglFramebuffer[0],E,0):St(x.__webglFramebuffer,E,0);else if(k){x.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[oe]),x.__webglDepthbuffer[oe]===void 0)x.__webglDepthbuffer[oe]=i.createRenderbuffer(),hn(x.__webglDepthbuffer[oe],E,!1);else{let ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=x.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,me)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),hn(x.__webglDepthbuffer,E,!1);else{let ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(E,x,k){let oe=n.get(E);x!==void 0&&dt(oe.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&sn(E)}function Xt(E){let x=E.texture,k=n.get(E),oe=n.get(x);E.addEventListener("dispose",L),F(E);let ne=E.textures,me=E.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=x.version,a.memory.textures++),me){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let j=0;j<x.mipmaps.length;j++)k.__webglFramebuffer[Q][j]=i.createFramebuffer()}else k.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)k.__webglFramebuffer[Q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Q=0,j=ne.length;Q<j;Q++){let ge=n.get(ne[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let j=ne[Q];k.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let ge=r.convert(j.format,j.colorSpace),P=r.convert(j.type),te=A(j.internalFormat,ge,P,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),q=pt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),st(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)dt(k.__webglFramebuffer[Q][j],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else dt(k.__webglFramebuffer[Q],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);C(x)?v(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,j=ne.length;Q<j;Q++){let ge=ne[Q],P=n.get(ge),te=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,P.__webglTexture),st(te,ge),dt(k.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+Q,te,0),C(ge)&&v(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),st(Q,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)dt(k.__webglFramebuffer[j],E,x,i.COLOR_ATTACHMENT0,Q,j);else dt(k.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,Q,0);C(x)?v(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&sn(E)}function O(E){let x=E.textures;for(let k=0,oe=x.length;k<oe;k++){let ne=x[k];if(C(ne)&&ne.mipmapsAutoUpdate===!0){let me=w(E),ye=n.get(ne).__webglTexture;t.bindTexture(me,ye),v(me),t.unbindTexture()}}}let wt=[];function ft(E){if(E.samples>0){if(de(E)===!1){let x=E.textures,k=E.width,oe=E.height,ne=i.COLOR_BUFFER_BIT,me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(E),Q=x.length>1;if(Q)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let P=n.get(x[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,k,oe,0,0,k,oe,ne,i.NEAREST),l===!0&&(wt.length=0,wt.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&wt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let P=n.get(x[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pt(E){return Math.min(s.maxSamples,E.samples)}function de(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function bt(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Ne(E,x){let k=E.colorSpace,oe=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==gr&&k!==di&&(je.getTransfer(k)===ot?(oe!==Un||ne!==ln)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",k)),x}function Fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=Ce,this.setTexture2D=Se,this.setTexture2DArray=we,this.setTexture3D=xe,this.setTextureCube=Ae,this.rebindTextures=Nt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=de,this.dispose=G}function P0(i,e){function t(n,s=di){let r,a=je.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===ec)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===lo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Un)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Nr||n===Dr||n===Ur||n===Fr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===_o||n===xo||n===vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===Mo||n===So||n===bo||n===Ao||n===Or||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===Mo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===No||n===Do||n===Uo||n===Fo||n===Oo||n===Bo||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===ko||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Wo||n===Br||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:I0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,_=null,M=typeof XRWebGLBinding<"u",m=new Ac,p={},b=t.getContextAttributes(),C=null,v=null,w=[],A=[],g=new Ie,S=null,F=null,I=new Ht;I.viewport=new gt;let U=new Ht;U.viewport=new gt;let L=[I,U],z=new io,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Se=w[ee];return Se===void 0&&(Se=new bs,w[ee]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ee){let Se=w[ee];return Se===void 0&&(Se=new bs,w[ee]=Se),Se.getGripSpace()},this.getHand=function(ee){let Se=w[ee];return Se===void 0&&(Se=new bs,w[ee]=Se),Se.getHandSpace()};function K(ee){let Se=A.indexOf(ee.inputSource);if(Se===-1)return;let we=w[Se];we!==void 0&&(we.update(ee.inputSource,ee.frame,c||a),we.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let ee=0;ee<w.length;ee++){let Se=A[ee];Se!==null&&(A[ee]=null,w[ee].disconnect(Se))}R=null,G=null,m.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(C),u=null,d=null,f=null,s=null,v=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),F!==null){let ee=F.camera;ee.fov=F.fov,ee.zoom=F.zoom,ee.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,xe=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?ui:ri,xe=b.stencil?Hi:Nn);let ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new mn(d.textureWidth,d.textureHeight,{format:Un,type:ln,depthTexture:new li(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new mn(u.framebufferWidth,u.framebufferHeight,{format:Un,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(ee){for(let Se=0;Se<ee.removed.length;Se++){let we=ee.removed[Se],xe=A.indexOf(we);xe>=0&&(A[xe]=null,w[xe].disconnect(we))}for(let Se=0;Se<ee.added.length;Se++){let we=ee.added[Se],xe=A.indexOf(we);if(xe===-1){for(let ve=0;ve<w.length;ve++)if(ve>=A.length){A.push(we),xe=ve;break}else if(A[ve]===null){A[ve]=we,xe=ve;break}if(xe===-1)break}let Ae=w[xe];Ae&&Ae.connect(we)}}function J(ee,Se){Se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Se=ee.near,we=ee.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(we=m.depthFar)),z.near=U.near=I.near=Se,z.far=U.far=I.far=we,(R!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),R=z.near,G=z.far),z.layers.mask=ee.layers.mask|6,I.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let xe=ee.parent,Ae=z.cameras;J(z,xe);for(let ve=0;ve<Ae.length;ve++)J(Ae[ve],xe);z.projectionMatrix.copy(I.projectionMatrix),z.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&ee.isPerspectiveCamera&&(F={camera:ee,fov:ee.fov,zoom:ee.zoom}),ie(ee,z,xe)};function ie(ee,Se,we){we===null?ee.matrix.copy(Se.matrixWorld):(ee.matrix.copy(we.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Se.projectionMatrix),ee.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=La*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(ee){return p[ee]};let re=null;function Ce(ee,Se){if(h=Se.getViewerPose(c||a),_=Se,h!==null){let we=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let xe=!1;we.length!==z.cameras.length&&(z.cameras.length=0,xe=!0);for(let Ue=0;Ue<we.length;Ue++){let st=we[Ue],at=null;if(u!==null)at=u.getViewport(st);else{let Mt=f.getViewSubImage(d,st);at=Mt.viewport,Ue===0&&(e.setRenderTargetTextures(v,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(v))}let Ye=L[Ue];Ye===void 0&&(Ye=new Ht,Ye.layers.enable(Ue),Ye.viewport=new gt,L[Ue]=Ye),Ye.matrix.fromArray(st.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(st.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(at.x,at.y,at.width,at.height),Ue===0&&(z.matrix.copy(Ye.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),xe===!0&&z.cameras.push(Ye)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ue=f.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(Ae&&Ae.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<we.length;Ue++){let st=we[Ue].camera;if(st){let at=p[st];at||(at=new Tr,p[st]=at);let Ye=f.getCameraImage(st);at.sourceTexture=Ye}}}}for(let we=0;we<w.length;we++){let xe=A[we],Ae=w[we];xe!==null&&Ae!==void 0&&Ae.update(xe,Se,c||a)}re&&re(ee,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),_=null}let De=new wu;De.setAnimationLoop(Ce),this.setAnimationLoop=function(ee){re=ee},this.dispose=function(){}}},N0=new tt,Fu=new ke;Fu.set(-1,0,0,0,1,0,0,0,1);function D0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,C,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),C=b.envMap,v=b.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(N0.makeRotationFromEuler(v)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,e,t,n){let s={},r={};function a(b,C){let v=C.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,C){let v=s[b.id];v===void 0&&(_(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",m));let w=C.program;n.updateUBOMapping(b,w);let A=e.render.frame;r[b.id]!==A&&(c(b),r[b.id]=A)}function l(b){let C=i.createBuffer(),v=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(b){let C=s[b.id],v=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let A=0,g=v.length;A<g;A++){let S=v[A];if(Array.isArray(S))for(let F=0,I=S.length;F<I;F++)h(S[F],A,F,w);else h(S,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,C,v,w){if(d(b,C,v,w)===!0){let A=b.__offset,g=b.value;if(Array.isArray(g)){let S=0;for(let F=0;F<g.length;F++){let I=g[F],U=M(I,!0);f(I,b.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,b.__data)}}function f(b,C,v){typeof b=="number"||typeof b=="boolean"?C[v]=b:b.isMatrix3?(C[v]=b.elements[0],C[v+1]=b.elements[1],C[v+2]=b.elements[2],C[v+3]=0,C[v+4]=b.elements[3],C[v+5]=b.elements[4],C[v+6]=b.elements[5],C[v+7]=0,C[v+8]=b.elements[6],C[v+9]=b.elements[7],C[v+10]=b.elements[8],C[v+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-v),v):b.toArray(C,v)}function d(b,C,v,w){let A=b.value,g=C+"_"+v;if(Array.isArray(A)){w[g]===void 0&&(w[g]=[]);let S=w[g],F=!1;for(let I=0;I<A.length;I++)u(A[I],S,I)===!0&&(F=!0);return F}return u(A,w,g)}function u(b,C,v){if(C[v]===void 0)return typeof b=="number"||typeof b=="boolean"?C[v]=b:ArrayBuffer.isView(b)?C[v]=b.slice():C[v]=b.clone(),!0;{let w=C[v];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return C[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function _(b){let C=b.uniforms,v=0,w=16;for(let g=0,S=C.length;g<S;g++){let F=Array.isArray(C[g])?C[g]:[C[g]];for(let I=0,U=F.length;I<U;I++){let L=F[I],z=Array.isArray(L.value)?L.value:[L.value],R=Array.isArray(C[g])||Array.isArray(L.value),G=v;for(let X=0,ae=z.length;X<ae;X++){let J=z[X],ie=M(J,R),re=v%w,Ce=re%ie.boundary,De=re+Ce;v+=Ce,De!==0&&w-De<ie.storage&&(v+=w-De),X===0&&(G=v),v+=ie.storage}let K=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new K((v-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let A=v%w;return A>0&&(v+=w-A),b.__size=v,b.__cache={},this}function M(b,C){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let C=b.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var F0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function O0(){return qn===null&&(qn=new Mr(F0,16,16,Ei,Dn),qn.name="DFG_LUT",qn.minFilter=jt,qn.magFilter=jt,qn.wrapS=Vn,qn.wrapT=Vn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Hr=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ln}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=u,m=new Set([mo,po,fo]),p=new Set([ln,Nn,Xs,Hi,co,ho]),b=new Uint32Array(4),C=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,A=null,g=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,L=null,z=null,R=null,G=null;this._outputColorSpace=Vt;let K=0,X=0,ae=null,J=-1,ie=null,re=new gt,Ce=new gt,De=null,ee=new qe(0),Se=0,we=t.width,xe=t.height,Ae=1,ve=null,Ge=null,Ue=new gt(0,0,we,xe),st=new gt(0,0,we,xe),at=!1,Ye=new Si,Mt=new Fa,_t=!1,zt=!1,dt=new tt,hn=new B,St=new gt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Xt(){return ae===null?Ae:1}let O=n;function wt(y,N){return t.getContext(y,N)}let ft,pt,de,bt,Ne,Fe,E,x,k,oe,ne,me,ye,Q,j,ge,P,te,q,fe,he,pe,Pe;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let N="webgl2";if(O=wt(N,y),O===null)throw wt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(y){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ze("WebGLRenderer: "+y.message),y}function Ve(){ft=new Jm(O),ft.init(),he=new P0(O,ft),pt=new Om(O,ft,e,he),de=new C0(O,ft),pt.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),z=O.createFramebuffer(),R=O.createFramebuffer(),G=O.createFramebuffer(),bt=new Km(O),Ne=new p0,Fe=new R0(O,ft,de,Ne,pt,he,bt),E=new Ym(I),x=new Qd(O),pe=new Um(O,x),k=new Zm(O,x,bt,pe),oe=new jm(O,k,x,pe,bt),te=new Qm(O,pt,Fe),j=new Bm(Ne),ne=new f0(I,E,ft,pt,pe,j),me=new D0(I,Ne),ye=new g0,Q=new S0(ft),P=new Dm(I,E,de,oe,_,l),ge=new E0(I,oe,pt),Pe=new U0(O,bt,pt,de),q=new Fm(O,ft,bt),fe=new $m(O,ft,bt),bt.programs=ne.programs,I.capabilities=pt,I.extensions=ft,I.properties=Ne,I.renderLists=ye,I.shadowMap=ge,I.state=de,I.info=bt}M!==ln&&(F=new tg(M,t.width,t.height,o,s,r));let ce=new Tc(I,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=ft.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ft.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(y){y!==void 0&&(Ae=y,this.setSize(we,xe,!1))},this.getSize=function(y){return y.set(we,xe)},this.setSize=function(y,N,W=!0){if(ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=y,xe=N,t.width=Math.floor(y*Ae),t.height=Math.floor(N*Ae),W===!0&&(t.style.width=y+"px",t.style.height=N+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(we*Ae,xe*Ae).floor()},this.setDrawingBufferSize=function(y,N,W){we=y,xe=N,Ae=W,t.width=Math.floor(y*W),t.height=Math.floor(N*W),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(M===ln){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(Ue)},this.setViewport=function(y,N,W,V){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,N,W,V),de.viewport(re.copy(Ue).multiplyScalar(Xt()).round())},this.getScissor=function(y){return y.copy(st)},this.setScissor=function(y,N,W,V){y.isVector4?st.set(y.x,y.y,y.z,y.w):st.set(y,N,W,V),de.scissor(Ce.copy(st).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(y){de.setScissorTest(at=y)},this.setOpaqueSort=function(y){ve=y},this.setTransparentSort=function(y){Ge=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,W=!0){let V=0;if(y){let H=!1;if(ae!==null){let T=ae.texture.format;H=m.has(T)}if(H){let T=ae.texture.type,D=p.has(T),Y=P.getClearColor(),Z=P.getClearAlpha(),se=Y.r,le=Y.g,Me=Y.b;D?(b[0]=se,b[1]=le,b[2]=Me,b[3]=Z,O.clearBufferuiv(O.COLOR,0,b)):(C[0]=se,C[1]=le,C[2]=Me,C[3]=Z,O.clearBufferiv(O.COLOR,0,C))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),ye.dispose(),Q.dispose(),Fe.dispose(),Ne.dispose(),E.dispose(),oe.dispose(),k.dispose(),pe.dispose(),Pe.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Qs),ce.removeEventListener("sessionend",js),On.stop()};function Le(y){y.preventDefault(),cc("WebGLRenderer: Context Lost."),U=!0}function He(){cc("WebGLRenderer: Context Restored."),U=!1;let y=bt.autoReset,N=ge.enabled,W=ge.autoUpdate,V=ge.needsUpdate,H=ge.type;Ve(),bt.autoReset=y,ge.enabled=N,ge.autoUpdate=W,ge.needsUpdate=V,ge.type=H}function be(y){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function nt(y){let N=y.target;N.removeEventListener("dispose",nt),vt(N)}function vt(y){rn(y),Ne.remove(y)}function rn(y){let N=Ne.get(y).programs;N!==void 0&&(N.forEach(function(W){ne.releaseProgram(W)}),y.isShaderMaterial&&ne.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,W,V,H,T){N===null&&(N=sn);let D=H.isMesh&&H.matrixWorld.determinantAffine()<0,Y=Zr(y,N,W,V,H);de.setMaterial(V,D);let Z=W.index,se=1;if(V.wireframe===!0){if(Z=k.getWireframeAttribute(W),Z===void 0)return;se=2}let le=W.drawRange,Me=W.attributes.position,ue=le.start*se,Re=(le.start+le.count)*se;T!==null&&(ue=Math.max(ue,T.start*se),Re=Math.min(Re,(T.start+T.count)*se)),Z!==null?(ue=Math.max(ue,0),Re=Math.min(Re,Z.count)):Me!=null&&(ue=Math.max(ue,0),Re=Math.min(Re,Me.count));let Ke=Re-ue;if(Ke<0||Ke===1/0)return;pe.setup(H,V,Y,W,Z);let Be,Xe=q;if(Z!==null&&(Be=x.get(Z),Xe=fe,Xe.setIndex(Be)),H.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*Xt()),Xe.setMode(O.LINES)):Xe.setMode(O.TRIANGLES);else if(H.isLine){let xt=V.linewidth;xt===void 0&&(xt=1),de.setLineWidth(xt*Xt()),H.isLineSegments?Xe.setMode(O.LINES):H.isLineLoop?Xe.setMode(O.LINE_LOOP):Xe.setMode(O.LINE_STRIP)}else H.isPoints?Xe.setMode(O.POINTS):H.isSprite&&Xe.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let xt=H._multiDrawStarts,Ee=H._multiDrawCounts,kt=H._multiDrawCount,et=Z?x.get(Z).bytesPerElement:1,$n=Ne.get(V).currentProgram.getUniforms();for(let Dt=0;Dt<kt;Dt++)$n.setValue(O,"_gl_DrawID",Dt),Xe.render(xt[Dt]/et,Ee[Dt])}else if(H.isInstancedMesh)Xe.renderInstances(ue,Ke,H.count);else if(W.isInstancedBufferGeometry){let xt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,xt);Xe.renderInstances(ue,Ke,Ee)}else Xe.render(ue,Ke)};function Jr(y,N,W,V){L!==null&&y.isNodeMaterial&&L.setObject(V,y),_t===!0&&j.setState(y,W,!1),y.transparent===!0&&y.side===Bt&&y.forceSinglePass===!1?(y.side=tn,y.needsUpdate=!0,Gt(y,N,V),y.side=ci,y.needsUpdate=!0,Gt(y,N,V),y.side=Bt):Gt(y,N,V)}this.compile=function(y,N,W=null){W===null&&(W=y),L!==null&&L.renderStart(y,N,W),A=Q.get(W),A.init(N),S.push(A),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),y!==W&&y.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),zt=this.localClippingEnabled,_t=j.init(this.clippingPlanes,zt),_t===!0&&j.setGlobalState(this.clippingPlanes,N),L!==null&&ge.render(A.state.shadowsArray,W,N);let V=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let T=H.material;if(T)if(Array.isArray(T))for(let D=0;D<T.length;D++){let Y=T[D];Jr(Y,W,N,H),V.add(Y)}else Jr(T,W,N,H),V.add(T)}),A=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(y,N,W=null){let V=this.compile(y,N,W);return new Promise(H=>{function T(){if(V.forEach(function(D){let Z=Ne.get(D).currentProgram;(Z===void 0||Z.isReady())&&V.delete(D)}),V.size===0){H(y);return}setTimeout(T,10)}ft.get("KHR_parallel_shader_compile")!==null?T():setTimeout(T,10)})};let Ri=null;function il(y){Ri&&Ri(y)}function Qs(){On.stop()}function js(){On.start()}let On=new wu;On.setAnimationLoop(il),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(y){Ri=y,ce.setAnimationLoop(y),y===null?On.stop():On.start()},ce.addEventListener("sessionstart",Qs),ce.addEventListener("sessionend",js),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(y,N);let W=ce.enabled===!0&&ce.isPresenting===!0,V=F!==null&&(ae===null||W)&&F.begin(I,ae);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,N,ae),A=Q.get(y,S.length),A.init(N),A.state.textureUnits=Fe.getTextureUnits(),S.push(A),dt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Mt.setFromArrayCamera(N):Ye.setFromProjectionMatrix(dt,bn,N.reversedDepth),zt=this.localClippingEnabled,_t=j.init(this.clippingPlanes,zt),w=ye.get(y,g.length),w.init(),g.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let D=I.xr.getDepthSensingMesh();D!==null&&Pi(D,N,-1/0,I.sortObjects)}Pi(y,N,0,I.sortObjects),w.finish(),L!==null&&L.updateLights(A.state.lightsArray),I.sortObjects===!0&&w.sort(ve,Ge),Nt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Nt&&P.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),_t===!0&&j.beginShadows();let H=A.state.shadowsArray;if(ge.render(H,y,N),_t===!0&&j.endShadows(),(V&&F.hasRenderPass())===!1){let D=w.opaque,Y=w.transmissive;if(A.setupLights(),N.isArrayCamera){let Z=N.cameras;if(Y.length>0)for(let se=0,le=Z.length;se<le;se++){let Me=Z[se];ji(D,Y,y,Me)}Nt&&P.render(y);for(let se=0,le=Z.length;se<le;se++){let Me=Z[se];Qi(w,y,Me,Me.viewport)}}else Y.length>0&&ji(D,Y,y,N),Nt&&P.render(y),Qi(w,y,N)}ae!==null&&X===0&&(Fe.updateMultisampleRenderTarget(ae),Fe.updateRenderTargetMipmap(ae)),V&&F.end(I),y.isScene===!0&&y.onAfterRender(I,y,N),pe.resetDefaultState(),J=-1,ie=null,S.pop(),S.length>0?(A=S[S.length-1],Fe.setTextureUnits(A.state.textureUnits),_t===!0&&j.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,L!==null&&L.renderEnd()};function Pi(y,N,W,V){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let D=N.isArrayCamera?Mt:Ye;if(!y.frustumCulled||y.intersectsFrustum(D)){V&&St.setFromMatrixPosition(y.matrixWorld).applyMatrix4(dt);let Y=oe.update(y),Z=y.material;Z.visible&&w.push(y,Y,Z,W,St.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let D=N.isArrayCamera?Mt:Ye;if(!y.frustumCulled||y.intersectsFrustum(D)){let Y=oe.update(y),Z=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),St.copy(y.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),St.copy(Y.boundingSphere.center)),St.applyMatrix4(y.matrixWorld).applyMatrix4(dt)),Array.isArray(Z)){let se=Y.groups;for(let le=0,Me=se.length;le<Me;le++){let ue=se[le],Re=Z[ue.materialIndex];Re&&Re.visible&&w.push(y,Y,Re,W,St.z,ue,N)}}else Z.visible&&w.push(y,Y,Z,W,St.z,null,N)}}}let T=y.children;for(let D=0,Y=T.length;D<Y;D++)Pi(T[D],N,W,V)}function Qi(y,N,W,V){let{opaque:H,transmissive:T,transparent:D}=y;A.setupLightsView(W),_t===!0&&j.setGlobalState(I.clippingPlanes,W),V&&de.viewport(re.copy(V)),H.length>0&&Bn(H,N,W),T.length>0&&Bn(T,N,W),D.length>0&&Bn(D,N,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ji(y,N,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let ue=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new mn(1,1,{generateMipmaps:!0,type:ue?Dn:ln,minFilter:hi,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let T=A.state.transmissionRenderTarget[V.id],D=V.viewport||re;T.setSize(D.z*I.transmissionResolutionScale,D.w*I.transmissionResolutionScale);let Y=I.getRenderTarget(),Z=I.getActiveCubeFace(),se=I.getActiveMipmapLevel();I.setRenderTarget(T),I.getClearColor(ee),Se=I.getClearAlpha(),Se<1&&I.setClearColor(16777215,.5),I.clear(),Nt&&P.render(W);let le=I.toneMapping;I.toneMapping=vn;let Me=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),_t===!0&&j.setGlobalState(I.clippingPlanes,V),Bn(y,W,V),Fe.updateMultisampleRenderTarget(T),Fe.updateRenderTargetMipmap(T),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Re=0,Ke=N.length;Re<Ke;Re++){let Be=N[Re],{object:Xe,geometry:xt,material:Ee,group:kt}=Be;if(Ee.side===Bt&&Xe.layers.test(V.layers)){let et=Ee.side;Ee.side=tn,Ee.needsUpdate=!0,an(Xe,W,V,xt,Ee,kt),Ee.side=et,Ee.needsUpdate=!0,ue=!0}}ue===!0&&(Fe.updateMultisampleRenderTarget(T),Fe.updateRenderTargetMipmap(T))}I.setRenderTarget(Y,Z,se),I.setClearColor(ee,Se),Me!==void 0&&(V.viewport=Me),I.toneMapping=le}function Bn(y,N,W){let V=N.isScene===!0?N.overrideMaterial:null;for(let H=0,T=y.length;H<T;H++){let D=y[H],{object:Y,geometry:Z,group:se}=D,le=D.material;le.allowOverride===!0&&V!==null&&(le=V),Y.layers.test(W.layers)&&an(Y,N,W,Z,le,se)}}function an(y,N,W,V,H,T){L!==null&&H.isNodeMaterial&&L.setObject(y,H),y.onBeforeRender(I,N,W,V,H,T),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(I,N,W,V,y,T),H.transparent===!0&&H.side===Bt&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,I.renderBufferDirect(W,N,V,H,y,T),H.side=ci,H.needsUpdate=!0,I.renderBufferDirect(W,N,V,H,y,T),H.side=Bt):I.renderBufferDirect(W,N,V,H,y,T),y.onAfterRender(I,N,W,V,H,T)}function un(y){let N=0;for(let W of y)W.texture!==null&&N++;return N}function Gt(y,N,W){N.isScene!==!0&&(N=sn);let V=Ne.get(y),H=A.state.lights,T=A.state.shadowsArray,D=H.state.version,Y=ne.getParameters(y,H.state,T,N,W,A.state.lightProbeGridArray),Z=ne.getProgramCacheKey(Y),se=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let le=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=E.get(y.envMap||V.environment,le),V.envMapRotation=V.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,se===void 0&&(y.addEventListener("dispose",nt),se=new Map,V.programs=se,V.programVariants=new Map);let Me=se.get(Z);if(Me!==void 0){if(V.currentProgram===Me&&V.lightsStateVersion===D)return nr(y,Y),Me}else Y.uniforms=ne.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,W,Y),y.onBeforeCompile(Y,I),Me=ne.acquireProgram(Y,Z),se.set(Z,Me),V.uniforms=Y.uniforms;let ue=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ue.clippingPlanes=j.uniform),nr(y,Y),V.needsLights=sr(y),V.lightsStateVersion=D,V.needsLights&&(ue.ambientLightColor.value=H.state.ambient,ue.lightProbe.value=H.state.probe,ue.sunLights.value=H.state.sun,ue.sunLightShadows.value=H.state.sunShadow,ue.directionalLights.value=H.state.directional,ue.directionalLightShadows.value=H.state.directionalShadow,ue.spotLights.value=H.state.spot,ue.spotLightShadows.value=H.state.spotShadow,ue.rectAreaLights.value=H.state.rectArea,ue.ltc_1.value=H.state.rectAreaLTC1,ue.ltc_2.value=H.state.rectAreaLTC2,ue.pointLights.value=H.state.point,ue.pointLightShadows.value=H.state.pointShadow,ue.hemisphereLights.value=H.state.hemi,ue.sunShadowMatrix.value=H.state.sunShadowMatrix,ue.sunShadowCascade.value=H.state.sunShadowCascade,ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ue.spotLightMatrix.value=H.state.spotLightMatrix,ue.spotLightMap.value=H.state.spotLightMap,ue.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=un(A.state.lightProbeGridArray),V.currentProgram=Me,V.uniformsList=null,Me}function er(y,N,W,V,H){let T=Ne.get(y),D=T.currentProgram.id+","+V+","+H,Y=T.programVariants.get(D);return Y===void 0?(Y=Gt(y,N,W),T.programVariants.set(D,Y)):(T.currentProgram=Y,T.uniformsList=null,T.outputColorSpace=V,T.toneMapping=H),Y}function tr(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=qs.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function nr(y,N){let W=Ne.get(y);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Zr(y,N,W,V,H){N.isScene!==!0&&(N=sn),Fe.resetTextureUnits();let T=N.fog,D=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Y=ae===null?I.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:je.workingColorSpace,Z=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,se=E.get(V.envMap||D,Z),le=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Me=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ue=!!W.morphAttributes.position,Re=!!W.morphAttributes.normal,Ke=!!W.morphAttributes.color,Be=vn;V.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Be=I.toneMapping);let Xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xt=Xe!==void 0?Xe.length:0,Ee=Ne.get(V),kt=A.state.lights;if(_t===!0&&(zt===!0||y!==ie)){let lt=y===ie&&V.id===J;j.setState(V,y,lt)}let et=!1,$n=!1;V.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==kt.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==se||V.fog===!0&&Ee.fog!==T||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==j.numPlanes||Ee.numIntersection!==j.numIntersection)||Ee.vertexAlphas!==le||Ee.vertexTangents!==Me||Ee.morphTargets!==ue||Ee.morphNormals!==Re||Ee.morphColors!==Ke||Ee.morphTargetsCount!==xt||Ee.numLightProbeGrids!==un(A.state.lightProbeGridArray)?et=!0:(Ee.outputColorSpace!==Y||Ee.toneMapping!==Be)&&($n=!0):(et=!0,Ee.__version=V.version);let Dt=Ee.currentProgram;(et===!0||$n===!0)&&(Dt=$n===!0?er(V,N,H,Y,Be):Gt(V,N,H),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Dt,Ee));let es=!1,Qt=!1,Kn=!1,Qe=Dt.getUniforms(),At=Ee.uniforms;if(de.useProgram(Dt.program)&&(es=!0,Qt=!0,Kn=!0),V.id!==J&&(J=V.id,Qt=!0),es||ie!==y){de.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Qe.setValue(O,"projectionMatrix",y.projectionMatrix),Qe.setValue(O,"viewMatrix",y.matrixWorldInverse);let Tt=Qe.map.cameraPosition;Tt!==void 0&&Tt.setValue(O,hn.setFromMatrixPosition(y.matrixWorld)),pt.logarithmicDepthBuffer&&Qe.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Qe.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),ie!==y&&(ie=y,Qt=!0,Kn=!0)}if(Ee.needsLights&&(kt.state.sunShadowMap.length>0&&Qe.setValue(O,"sunShadowMap",kt.state.sunShadowMap,Fe),kt.state.directionalShadowMap.length>0&&Qe.setValue(O,"directionalShadowMap",kt.state.directionalShadowMap,Fe),kt.state.spotShadowMap.length>0&&Qe.setValue(O,"spotShadowMap",kt.state.spotShadowMap,Fe),kt.state.pointShadowMap.length>0&&Qe.setValue(O,"pointShadowMap",kt.state.pointShadowMap,Fe)),H.isSkinnedMesh){Qe.setOptional(O,H,"bindMatrix"),Qe.setOptional(O,H,"bindMatrixInverse");let lt=H.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Qe.setValue(O,"boneTexture",lt.boneTexture,Fe))}H.isBatchedMesh&&(Qe.setOptional(O,H,"batchingTexture"),Qe.setValue(O,"batchingTexture",H._matricesTexture,Fe),Qe.setOptional(O,H,"batchingIdTexture"),Qe.setValue(O,"batchingIdTexture",H._indirectTexture,Fe),Qe.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Qe.setValue(O,"batchingColorTexture",H._colorsTexture,Fe));let dn=W.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(H,W,Dt),(Qt||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,Qe.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(At.envMapIntensity.value=N.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=O0()),Qt){if(Qe.setValue(O,"toneMappingExposure",I.toneMappingExposure),Ee.needsLights&&ir(At,Kn),T&&V.fog===!0&&me.refreshFogUniforms(At,T),me.refreshMaterialUniforms(At,V,Ae,xe,A.state.transmissionRenderTarget[y.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let lt=v,Tt=0;for(let yn of A.state.lightProbeGridArray)yn.texture!==null&&(lt.textures[Tt]=yn.texture,lt.min[Tt]=yn.boundingBox.min,lt.max[Tt]=yn.boundingBox.max,lt.resolution[Tt]=yn.resolution,Tt++);for(let yn in lt)lt[yn].length=Tt;At.probesSH.value=lt.textures,At.probesMin.value=lt.min,At.probesMax.value=lt.max,At.probesResolution.value=lt.resolution}qs.upload(O,tr(Ee),At,Fe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qs.upload(O,tr(Ee),At,Fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Qe.setValue(O,"center",H.center),Qe.setValue(O,"modelViewMatrix",H.modelViewMatrix),Qe.setValue(O,"normalMatrix",H.normalMatrix),Qe.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let lt=V.uniformsGroups;for(let Tt=0,yn=lt.length;Tt<yn;Tt++){let rr=lt[Tt];Pe.update(rr,Dt),Pe.bind(rr,Dt)}}return Dt}function ir(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function sr(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(y,N,W){let V=Ne.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(y.texture).__webglTexture=N,Ne.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let W=Ne.get(y);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,W=0){ae=y,K=N,X=W;let V=null,H=!1,T=!1;if(y){let Y=Ne.get(y);if(Y.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,Y.__webglFramebuffer),re.copy(y.viewport),Ce.copy(y.scissor),De=y.scissorTest,de.viewport(re),de.scissor(Ce),de.setScissorTest(De),J=-1;return}else if(Y.__webglFramebuffer===void 0)Fe.setupRenderTarget(y);else if(Y.__hasExternalTextures)Fe.rebindTextures(y,Ne.get(y.texture).__webglTexture,Ne.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let le=y.depthTexture;if(Y.__boundDepthTexture!==le){if(le!==null&&Ne.has(le)&&(y.width!==le.image.width||y.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(y)}}let Z=y.texture;(Z.isData3DTexture||Z.isDataArrayTexture||Z.isCompressedArrayTexture)&&(T=!0);let se=Ne.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(se[N])?V=se[N][W]:V=se[N],H=!0):y.samples>0&&Fe.useMultisampledRTT(y)===!1?V=Ne.get(y).__webglMultisampledFramebuffer:Array.isArray(se)?V=se[W]:V=se,re.copy(y.viewport),Ce.copy(y.scissor),De=y.scissorTest}else re.copy(Ue).multiplyScalar(Ae).floor(),Ce.copy(st).multiplyScalar(Ae).floor(),De=at;if(W!==0&&(V=z),de.bindFramebuffer(O.FRAMEBUFFER,V)&&de.drawBuffers(y,V),de.viewport(re),de.scissor(Ce),de.setScissorTest(De),H){let Y=Ne.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Y.__webglTexture,W)}else if(T){let Y=N;for(let Z=0;Z<y.textures.length;Z++){let se=Ne.get(y.textures[Z]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Z,se.__webglTexture,W,Y)}}else if(y!==null&&W!==0){let Y=Ne.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Y.__webglTexture,W)}J=-1};function qt(y){let N=Ne.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=pt.textureFormatReadable(y.format),N.__typeReadable=pt.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,W,V,H,T,D,Y=0){if(!(y&&y.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=Ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&D!==void 0&&(Z=Z[D],Array.isArray(Z)&&(Z=Z[0])),Z){de.bindFramebuffer(O.FRAMEBUFFER,Z);try{let se=y.textures[Y],le=se.format,Me=se.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Y);let ue=qt(se);if(ue.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-V&&W>=0&&W<=y.height-H&&O.readPixels(N,W,V,H,he.convert(le),he.convert(Me),T)}finally{let se=ae!==null?Ne.get(ae).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(y,N,W,V,H,T,D,Y=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=Ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&D!==void 0&&(Z=Z[D],Array.isArray(Z)&&(Z=Z[0])),Z)if(N>=0&&N<=y.width-V&&W>=0&&W<=y.height-H){de.bindFramebuffer(O.FRAMEBUFFER,Z);let se=y.textures[Y],le=se.format,Me=se.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Y);let ue=qt(se);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.bufferData(O.PIXEL_PACK_BUFFER,T.byteLength,O.STREAM_READ),O.readPixels(N,W,V,H,he.convert(le),he.convert(Me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ke=ae!==null?Ne.get(ae).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ke);let Be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qh(O,Be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,T),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Re),O.deleteSync(Be),T}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,W=0){let V=Math.pow(2,-W),H=Math.floor(y.image.width*V),T=Math.floor(y.image.height*V),D=N!==null?N.x:0,Y=N!==null?N.y:0;Fe.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,D,Y,H,T),de.unbindTexture()},this.copyTextureToTexture=function(y,N,W=null,V=null,H=0,T=0){let D,Y,Z,se,le,Me,ue,Re,Ke,Be=y.isCompressedTexture?y.mipmaps[T]:y.image;if(W!==null)D=W.max.x-W.min.x,Y=W.max.y-W.min.y,Z=W.isBox3?W.max.z-W.min.z:1,se=W.min.x,le=W.min.y,Me=W.isBox3?W.min.z:0;else{let Qe=Math.pow(2,-H);D=Math.floor(Be.width*Qe),Y=Math.floor(Be.height*Qe),y.isDataArrayTexture?Z=Be.depth:y.isData3DTexture?Z=Math.floor(Be.depth*Qe):Z=1,se=0,le=0,Me=0}V!==null?(ue=V.x,Re=V.y,Ke=V.z):(ue=0,Re=0,Ke=0);let Xe=he.convert(N.format),xt=he.convert(N.type),Ee;N.isData3DTexture?(Fe.setTexture3D(N,0),Ee=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Fe.setTexture2DArray(N,0),Ee=O.TEXTURE_2D_ARRAY):(Fe.setTexture2D(N,0),Ee=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let kt=de.getParameter(O.UNPACK_ROW_LENGTH),et=de.getParameter(O.UNPACK_IMAGE_HEIGHT),$n=de.getParameter(O.UNPACK_SKIP_PIXELS),Dt=de.getParameter(O.UNPACK_SKIP_ROWS),es=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,Be.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Be.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,se),de.pixelStorei(O.UNPACK_SKIP_ROWS,le),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Me);let Qt=y.isDataArrayTexture||y.isData3DTexture,Kn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let Qe=Ne.get(y),At=Ne.get(N),dn=Ne.get(Qe.__renderTarget),lt=Ne.get(At.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,dn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Tt=0;Tt<Z;Tt++)Qt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(y).__webglTexture,H,Me+Tt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,T,Ke+Tt)),O.blitFramebuffer(se,le,se+D,le+Y,ue,Re,ue+D,Re+Y,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ne.has(y)){let Qe=Ne.get(y),At=Ne.get(N);de.bindFramebuffer(O.READ_FRAMEBUFFER,R),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let dn=0;dn<Z;dn++)Qt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,H,Me+dn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,H),Kn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,At.__webglTexture,T,Ke+dn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,At.__webglTexture,T),H!==0?O.blitFramebuffer(se,le,se+D,le+Y,ue,Re,ue+D,Re+Y,O.COLOR_BUFFER_BIT,O.NEAREST):Kn?O.copyTexSubImage3D(Ee,T,ue,Re,Ke+dn,se,le,D,Y):O.copyTexSubImage2D(Ee,T,ue,Re,se,le,D,Y);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Kn?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Ee,T,ue,Re,Ke,D,Y,Z,Xe,xt,Be.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,T,ue,Re,Ke,D,Y,Z,Xe,Be.data):O.texSubImage3D(Ee,T,ue,Re,Ke,D,Y,Z,Xe,xt,Be):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,T,ue,Re,D,Y,Xe,xt,Be.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,T,ue,Re,Be.width,Be.height,Xe,Be.data):O.texSubImage2D(O.TEXTURE_2D,T,ue,Re,D,Y,Xe,xt,Be);de.pixelStorei(O.UNPACK_ROW_LENGTH,kt),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,et),de.pixelStorei(O.UNPACK_SKIP_PIXELS,$n),de.pixelStorei(O.UNPACK_SKIP_ROWS,Dt),de.pixelStorei(O.UNPACK_SKIP_IMAGES,es),T===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ee),de.unbindTexture()},this.initRenderTarget=function(y){Ne.get(y).__webglFramebuffer===void 0&&Fe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Fe.setTextureCube(y,0):y.isData3DTexture?Fe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Fe.setTexture2DArray(y,0):Fe.setTexture2D(y,0),de.unbindTexture()},this.resetState=function(){K=0,X=0,ae=null,de.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var $={crimson:"#970a14",red:"#b3121c",maroon:"#5c0503",cream:"#f4f5ef",gold:"#e6bd62",green:"#2f4a26",leaf:"#4f7a3d",pine:"#1f3a1c",pink:"#f0cfc4",brown:"#6b3a1c",ink:"#2d0806",edge:"#cfd1cf"},Ou="Chonburi, Georgia, serif",Xi;function Bu(){if(Xi)return Xi;Xi=document.createElement("canvas"),Xi.width=Xi.height=200;let i=Xi.getContext("2d"),e=i.createImageData(200,200);for(let t=0;t<e.data.length;t+=4){let n=Math.random();e.data[t]=e.data[t+1]=e.data[t+2]=n>.5?255:0,e.data[t+3]=Math.abs(n-.5)*62}return i.putImageData(e,0,0),Xi}var Xr=(i,e)=>{let t=document.createElement("canvas");return t.width=Math.ceil(i),t.height=Math.ceil(e),t};function Ct(i,e,t,{px:n=150,edge:s=.055}={}){let r=Xr(i*n,e*n),a=r.getContext("2d");a.scale(n,n),a.lineCap=a.lineJoin="round",t(a);let o=Xr(r.width,r.height),l=o.getContext("2d");if(s){let c=Xr(r.width,r.height),h=c.getContext("2d");h.drawImage(r,0,0),h.globalCompositeOperation="source-in",h.fillStyle=$.edge,h.fillRect(0,0,c.width,c.height);for(let f=0;f<22;f++){let d=s*n*(.86+.14*Math.sin(f*7.3)),u=f/22*Math.PI*2;l.drawImage(c,Math.cos(u)*d,Math.sin(u)*d)}}return l.drawImage(r,0,0),l.globalCompositeOperation="source-atop",l.fillStyle=l.createPattern(Bu(),"repeat"),l.fillRect(0,0,o.width,o.height),o}function Yi(i,e,t,n=150){let s=Xr(i*n,e*n),r=s.getContext("2d");return r.scale(n,n),r.lineCap=r.lineJoin="round",t(r),r.setTransform(1,0,0,1,0,0),r.fillStyle=r.createPattern(Bu(),"repeat"),r.fillRect(0,0,s.width,s.height),s}var ct=(i,e,t,n,s=.03)=>{let r=new Path2D(e);t&&(i.fillStyle=t,i.fill(r)),n&&(i.strokeStyle=n,i.lineWidth=s,i.stroke(r))},We=(i,e,t,n,s,r,a=0)=>{i.fillStyle=r,i.beginPath(),i.roundRect(e,t,n,s,a),i.fill()},it=(i,e,t,n,s)=>{i.fillStyle=s,i.beginPath(),i.arc(e,t,n,0,7),i.fill()},rt=(i,e,t,n)=>{i.strokeStyle=n,i.lineWidth=t,i.beginPath(),e.forEach((s,r)=>r?i.lineTo(...s):i.moveTo(...s)),i.stroke()},wn=(i,e,t,n,s,r,a="center")=>{i.font=`${s}px ${Ou}`,i.fillStyle=r,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)},z0=["#8a5433","#6f4027","#a56a42","#c08a5e"];function qi(i,e,t,n,s={}){let r=z0[s.skin??0],a=s.shirt??$.red,o="#1f1311";i.save(),i.translate(e,t),i.scale(n*(s.flip?-1:1),n),rt(i,[[-.14,-.75],[-.17,-.06]],.19,s.legs??$.ink),rt(i,[[.14,-.75],[.17,-.06]],.19,s.legs??$.ink),We(i,-.34,-.12,.27,.12,o,.05),We(i,.08,-.12,.27,.12,o,.05);let l=h=>{rt(i,h,.165,a),rt(i,[h.at(-2),h.at(-1)].map((f,d)=>d?f:[(f[0]+h.at(-1)[0])/2,(f[1]+h.at(-1)[1])/2]),.13,r),it(i,...h.at(-1),.095,r)},c={up:[[[-.27,-1.32],[-.55,-1.62],[-.5,-2.12]],[[.27,-1.32],[.55,-1.62],[.5,-2.12]]],clap:[[[-.27,-1.3],[-.42,-1.02],[-.05,-1.24]],[[.27,-1.3],[.42,-1.02],[.05,-1.24]]],one:[[[-.27,-1.3],[-.42,-1],[-.33,-.72]],[[.27,-1.32],[.55,-1.62],[.52,-2.1]]],side:[[[-.27,-1.3],[-.4,-1],[-.34,-.7]],[[.27,-1.3],[.4,-1],[.34,-.7]]],mic:[[[-.27,-1.3],[-.4,-1],[-.34,-.7]],[[.27,-1.3],[.46,-1.12],[.24,-1.44]]]}[s.pose??"side"];if(s.pose!=="clap"&&s.pose!=="mic"&&c.forEach(l),s.hair==="long"&&ct(i,"M-.33-1.75C-.4-1.2-.36-1.02-.28-1L.28-1C.36-1.02.4-1.2.33-1.75Z",o),ct(i,"M-.3-1.4C-.2-1.47.2-1.47.3-1.4L.36-.68C.2-.6-.2-.6-.36-.68Z",a),ct(i,"M0-1.44C.2-1.46.26-1.44.3-1.4L.36-.68C.24-.63.1-.61 0-.61Z","rgb(0 0 0 / .13)"),s.stripe)for(let h=0;h<3;h++)rt(i,[[-.3,-1.22+h*.2],[.3,-1.22+h*.2]],.05,s.stripe);(s.pose==="clap"||s.pose==="mic")&&c.forEach(l),We(i,-.08,-1.55,.16,.2,r),it(i,0,-1.76,.265,r),s.hair!=="none"&&ct(i,s.hair==="bun"?"M-.28-1.74C-.3-2.02-.12-2.08 0-2.07.02-2.24.24-2.22.2-2.03.28-1.96.3-1.86.28-1.74.18-1.9-.1-1.94-.28-1.74Z":s.hair==="curl"?"M-.3-1.68C-.42-1.86-.3-1.98-.22-2-.16-2.14.02-2.12.06-2.07.2-2.13.3-2 .28-1.94.4-1.86.34-1.72.28-1.66.26-1.86.1-1.9 0-1.88-.12-1.9-.24-1.86-.3-1.68Z":"M-.28-1.72C-.32-2 -.14-2.07 0-2.07.16-2.07.32-1.98.28-1.72.22-1.88.08-1.92-.04-1.9-.16-1.9-.24-1.84-.28-1.72Z",o),i.strokeStyle=o,i.lineWidth=.028;for(let h of[-.1,.1])i.beginPath(),i.arc(h,-1.755,.043,Math.PI*1.1,Math.PI*1.9),i.stroke();i.beginPath(),i.arc(0,-1.7,.09,.25,Math.PI-.25),i.stroke(),s.beard&&ct(i,"M-.23-1.72C-.22-1.5-.08-1.47 0-1.47.08-1.47.22-1.5.23-1.72.16-1.62.1-1.64 0-1.64-.1-1.64-.16-1.62-.23-1.72Z",o),s.hat&&(ct(i,"M-.27-1.92C-.26-2.2-.06-2.38.08-2.36.3-2.34.4-2.2.42-2.04.3-2.14.24-2.1.27-1.92Z",$.red),We(i,-.33,-1.98,.66,.13,$.cream,.065),it(i,.43,-2.02,.075,$.cream)),i.restore()}var Js=[{skin:0,shirt:$.gold,hair:"bun",legs:$.maroon},{skin:1,shirt:$.leaf,beard:1,legs:"#3b2320"},{skin:2,shirt:$.red,stripe:$.cream,hair:"curl",legs:$.green},{skin:3,shirt:$.pink,hair:"long",legs:$.crimson},{skin:1,shirt:$.cream,hair:"short",legs:$.green},{skin:0,shirt:$.crimson,hair:"long",legs:$.ink}],Jn=(i,e,t=2.6,n=1)=>Ct(e,t,s=>i.forEach(([r,a,o,l])=>qi(s,a,t-.08,n,{...Js[r],pose:o,...l}))),wc=(i,e,t)=>Ct(i,e,n=>{let s=t?"#7a1a16":"#a8564a";if(t)for(let r=.1,a=0;r<i-.5;a++){let o=.55+a*37%5*.14,l=.5+a*53%7*.13;We(n,r,e-l,o,l,s),a%2&&ct(n,`M${r-.06} ${e-l}l${o/2+.06}-.26 ${o/2+.06} .26z`,"#5f1512");for(let c=0;c<2;c++)(a+c)%3&&We(n,r+.12+c*.24,e-l+.16,.13,.17,"#ffcf7d");r+=o+.02}else{let r=(a,o,l,c)=>{ct(n,`M${a-l} ${o}V${o-c}C${a-l*1.25} ${o-c-l*.9} ${a-l*.3} ${o-c-l*1.35} ${a} ${o-c-l*1.9}C${a+l*.3} ${o-c-l*1.35} ${a+l*1.25} ${o-c-l*.9} ${a+l} ${o-c}V${o}Z`,s),rt(n,[[a,o-c-l*1.8],[a,o-c-l*2.4]],.03,s)};We(n,i*.24,e-.85,i*.52,.85,s),r(i/2,e-.7,.34,.55);for(let a of[-1,1])r(i/2+a*i*.2,e-.6,.2,.3),r(i/2+a*i*.1,e-.8,.13,.12),We(n,i/2+a*i*.36-.5,e-.45,1,.45,s);for(let a=i*.27;a<i*.73;a+=.3)ct(n,`M${a} ${e-.1}v-.32a.08 .08 0 0 1 .16 0v.32z`,"#ffd48a")}}),zu=()=>Ct(4.7,3.3,i=>{We(i,.25,.75,4.2,2.5,"#e8c48b"),We(i,.25,.75,4.2,.22,$.green),We(i,.1,.6,4.5,.2,$.pine,.05),We(i,1.02,.1,2.66,.56,$.green,.1),i.strokeStyle=$.gold,i.lineWidth=.025,i.strokeRect(1.09,.17,2.52,.42),wn(i,"Tribal Brew Daily",2.35,.4,.25,$.cream);for(let e of[.5,3.15]){We(i,e,1.55,1.05,1.12,$.pine,.04),We(i,e+.07,1.62,.91,.98,"#ffd98a"),rt(i,[[e+.52,1.62],[e+.52,2.6]],.045,$.pine),We(i,e+.14,2.3,.28,.3,"#c98a3d"),it(i,e+.28,2.2,.1,"#b87530"),We(i,e+.62,2.36,.25,.24,"#c98a3d"),it(i,e+.74,2.27,.09,"#b87530"),We(i,e-.06,2.66,1.17,.16,$.brown,.03);for(let t=0;t<6;t++)it(i,e+.06+t*.19,2.64,.1,t%2?$.leaf:"#6a9a50")}We(i,1.85,1.5,1,1.75,$.crimson,.04),We(i,1.95,1.6,.8,.95,"#ffd98a",.03),rt(i,[[2.35,1.6],[2.35,2.55]],.04,$.crimson),it(i,2.02,2.72,.045,$.gold),it(i,2.35,2.03,.23,$.leaf),it(i,2.35,2.03,.12,"#ffd98a");for(let e=0;e<7;e++)it(i,2.35+Math.cos(e)*.18,2.03+Math.sin(e)*.18,.032,$.red);for(let e=0;e<12;e++)ct(i,`M${.3+e*.342} .97h.342v.42a.171 .171 0 0 1-.342 0z`,e%2?$.cream:$.red)}),jo=(i=0)=>Ct(1.7,2.7,e=>{rt(e,[[.85,2.65],[.85,1.5]],.16,$.brown),[["#2f5527",.85,.95,.74],[$.leaf,.55,1.15,.46],["#6a9a50",1.12,.82,.42],[$.leaf,.85,.55,.4]].forEach(([t,n,s,r])=>it(e,n,s,r,t));for(let t=0;t<9;t++)it(e,.4+t*41%90/100,.45+t*67%95/100,.05,i?$.gold:$.red)}),Ec=()=>Ct(.8,2.5,i=>{rt(i,[[.4,2.4],[.4,.8]],.09,$.pine),We(i,.2,2.32,.4,.13,$.pine,.04),ct(i,"M.2.76L.12.3H.68L.6.76Z","#ffe09a"),ct(i,"M.08.32L.4.06.72.32Z",$.pine),rt(i,[[.18,.78],[.62,.78]],.07,$.pine)}),Cc=i=>Ct(i,.8,e=>{e.strokeStyle=$.ink,e.lineWidth=.03,e.beginPath(),e.moveTo(.05,.08),e.quadraticCurveTo(i/2,.5,i-.05,.08),e.stroke();let t=Math.round(i/.5);for(let n=0;n<t;n++){let s=(n+.5)/t,r=.05+(i-.1)*s,a=.08+.84*s*(1-s);ct(e,`M${r-.19} ${a}h.38l-.19.36z`,[$.red,$.gold,$.leaf,$.cream][n%4])}},{edge:.035}),Gu=()=>Ct(7.4,3.9,i=>{for(let e of[0,1]){i.save(),e&&(i.translate(7.4,0),i.scale(-1,1));for(let t=5;t>=0;t--)ct(i,`M.1.2H${1.9-t*.3+.35}C${1.5-t*.25} 1.7 ${.9-t*.12} 2.5 ${.75-t*.1} 3.8H.1Z`,t%2?$.crimson:$.red);rt(i,[[.12,2.62],[.98,2.5]],.13,$.gold),i.restore()}for(let e=0;e<9;e++)ct(i,`M${.1+e*.8} .12h.8v.5a.4 .34 0 0 1-.8 0z`,e%2?$.crimson:$.red);We(i,.05,.08,7.3,.16,$.gold,.05);for(let e=0;e<36;e++)it(i,.2+e*.2,.27,.03,$.maroon)}),Rc=(i,e=$.cream,t=$.crimson)=>Ct(1.5,1.2,n=>{ct(n,"M.75.1C1.2.1 1.4.3 1.4.55S1.2.95.8.95L.45 1.12.5.92C.25.88.1.75.1.55.1.3.3.1.75.1Z",e),wn(n,i,.75,.54,.36,t)}),ku=i=>Ct(.8,1,e=>{let t=[$.gold,$.crimson,$.leaf][i];i===1?(it(e,.22,.78,.13,t),it(e,.62,.7,.13,t),rt(e,[[.32,.76],[.32,.2],[.72,.12],[.72,.68]],.075,t),rt(e,[[.32,.3],[.72,.22]],.1,t)):(it(e,.3,.76,.15,t),rt(e,[[.42,.74],[.42,.16]],.075,t),ct(e,"M.42.12C.5.3.7.32.62.6.6.42.5.4.42.4Z",t,t))}),Vu=()=>Ct(.8,2.3,i=>{rt(i,[[.4,2.15],[.4,.6]],.06,$.ink),rt(i,[[.14,2.2],[.66,2.2]],.08,$.ink),rt(i,[[.4,.62],[.24,.42]],.1,$.ink),it(i,.2,.3,.17,"#8f8d88"),rt(i,[[.1,.2],[.3,.4]],.02,"#5a5854"),rt(i,[[.28,.18],[.12,.42]],.02,"#5a5854")}),Hu=i=>Ct(i,1.25,e=>{for(let t=0,n=.4;n<i-.3;t++,n+=.52+t%3*.1){let s=.35+t*37%5*.07,r=[$.maroon,"#3a120e",$.pine][t%3];e.save(),e.translate(n,s),e.rotate((t*29%7-3)*.06),rt(e,[[0,.15],[0,1.2]],.2,r),it(e,0,.14,.14,r);for(let a=0;a<4;a++)rt(e,[[-.1+a*.066,.08],[-.13+a*.086,-.16+Math.abs(a-1.5)*.04]],.06,r);rt(e,[[.1,.16],[.2,.04]],.065,r),e.restore()}},{edge:.035}),Pc=(i=0,e=$.cream)=>Ct(1.6,1.6,t=>{t.translate(.8,.8);for(let n=0;n<6;n++)t.save(),t.rotate(n*Math.PI/3),rt(t,[[0,0],[0,-.68]],.075,e),rt(t,[[-.18,-.62],[0,-.44],[.18,-.62]],.06,e),i!==1&&rt(t,[[-.2,-.38],[0,-.22],[.2,-.38]],.06,e),i&&it(t,0,-.3,.075,e),t.restore();it(t,0,0,.13,e)},{px:120,edge:.02}),Wu=()=>Ct(2.9,3.8,i=>{We(i,1.3,3.2,.3,.5,$.brown),[[3.3,1.35,"#24431d"],[2.6,1.12,"#2f5527"],[1.95,.88,"#3d6b31"],[1.35,.62,$.leaf]].forEach(([t,n,s],r)=>{let a=`M1.45 ${t-1.25}L${1.45+n} ${t}`,o=5-(r>1);for(let l=0;l<o;l++)a+=`q${-n/o} ${.2} ${-2*n/o} 0`;ct(i,a+"Z",s);for(let l=0;l<4-r*.5;l++)it(i,1.45+(l-1.4)*n*.42,t-.2-l%2*.22,.085,[$.red,$.gold,$.cream][(l+r)%3])});let e="";for(let t=0;t<10;t++){let n=t%2?.13:.3,s=t*Math.PI/5-Math.PI/2;e+=`${t?"L":"M"}${1.45+Math.cos(s)*n} ${.36+Math.sin(s)*n}`}ct(i,e+"Z",$.gold)}),Xu=i=>Ct(.7,1.7,e=>{e.strokeStyle=i%2?"#e9e8df":$.cream,e.lineWidth=.16,e.beginPath(),e.moveTo(.35,1.6),e.bezierCurveTo(-.05,1.2,.75,.95,.35,.6),e.bezierCurveTo(.12,.4,.5,.3,.4,.14),e.stroke()},{edge:.025}),qu=()=>Ct(.36,.56,i=>{ct(i,"M.18.04C.34.24.32.5.18.52.04.5.02.24.18.04Z","#ffb22e"),ct(i,"M.18.24C.26.34.25.48.18.49.11.48.1.34.18.24Z","#fff1b8")},{px:120,edge:0}),Yu=()=>Ct(1.9,2.5,i=>{rt(i,[[.35,2.4],[.5,1.9]],.1,$.brown),rt(i,[[1.55,2.4],[1.4,1.9]],.1,$.brown),We(i,.1,.1,1.7,1.95,$.brown,.06),We(i,.19,.19,1.52,1.77,"#22301d",.03),wn(i,"Pick one",.95,.41,.23,$.gold),["Sakath Latte","Malnad Magic","Nutty Nirvana","Mocha Mystery","Bada-mee"].forEach((e,t)=>wn(i,e,.95,.73+t*.25,.155,$.cream))}),Ju=()=>Ct(1.2,1.2,i=>{it(i,.6,.6,.5,"#c98a45"),it(i,.6,.57,.45,"#dba35c"),[[.4,.4],[.7,.35],[.85,.62],[.5,.7],[.72,.85],[.3,.62]].forEach(([e,t])=>it(i,e,t,.065,$.brown))}),Zu=()=>Ct(1.6,1.25,i=>{ct(i,"M.34.98C.28.5.6.12.95.12 1.22.13 1.4.5 1.4.92Z",$.red),ct(i,"M.96.12C.7.02.32.14.2.5.28.58.34.56.38.52.44.4.6.34.76.4Z",$.crimson),ct(i,"M.2.98C.18.86.3.8.42.84.7.74 1.1.7 1.34.76 1.5.74 1.56.86 1.5.94 1.52 1.06 1.42 1.12 1.3 1.07 1 1.02.62 1.08.42 1.16.28 1.18.2 1.1.2.98Z",$.cream),it(i,.2,.6,.14,$.cream)}),Fn={x:2.86,base:3.18,s:1.02},qr=i=>Ct(4.6,4.3,e=>{We(e,.1,.1,4.4,4.1,$.cream,.05),We(e,.3,.3,4,3.1,$.green),e.save(),e.beginPath(),e.rect(.3,.3,4,3.1),e.clip();for(let t=0;t<7;t++)ct(e,`M${.3+t*.62} .3h.44l-.22.4z`,[$.red,$.gold,$.cream][t%3]);We(e,.3,2.95,4,.5,"#223a1b"),qi(e,.82,3.22,.98,{...Js[0],pose:"one",hat:1,flip:1}),qi(e,1.42,3.18,1.04,{...Js[1],pose:"side"}),qi(e,3.62,3.18,1,{...Js[3],pose:"side",hat:1}),qi(e,4.08,3.24,.96,{...Js[4],pose:"one"}),qi(e,2.06,3.26,.98,{...Js[2],pose:"clap"}),e.restore(),i||(e.setLineDash([.07,.08]),e.strokeStyle=$.cream,e.lineWidth=.035,e.save(),e.translate(Fn.x,Fn.base),e.scale(Fn.s,Fn.s),e.stroke(new Path2D("M-.32 0L-.3-.7C-.5-.9-.5-1.35-.28-1.46-.14-1.5-.1-1.5-.12-1.55-.34-1.7-.28-2.05 0-2.05S.34-1.7.12-1.55C.1-1.5.14-1.5.28-1.46.5-1.35.5-.9.3-.7L.32 0Z")),e.restore(),e.setLineDash([])),wn(e,"26 December",2.3,3.82,.3,$.crimson)}),el=i=>Ct(1.9,3.1,e=>{qi(e,.95,2.62,Fn.s,{skin:0,shirt:$.gold,hair:"curl",hat:1,legs:$.crimson,pose:"up"});let t=i.length;We(e,.06,2.62,1.78,.4,$.crimson,.08),wn(e,i,.95,2.83,Math.min(.27,2.5/Math.max(t,6)),$.cream)}),Qo=[4.2,5.4],Ic=(i,e,t,n)=>Yi(...Qo,s=>{let[r,a]=Qo;We(s,0,0,r,a,"#ecebe2"),s.save(),i<0&&(s.translate(r,0),s.scale(-1,1)),n?.(s,r,a),s.restore();let o=s.createLinearGradient(i<0?r:0,0,i<0?r-.7:.7,0);if(o.addColorStop(0,"rgb(60 20 10 / .34)"),o.addColorStop(1,"rgb(60 20 10 / 0)"),s.fillStyle=o,s.fillRect(0,0,r,a),i<0&&e&&wn(s,e,.35,a-.62,.74,$.crimson,"left"),i>0&&t){let l=.44;s.font=`${l}px ${Ou}`,l=Math.min(l,l*3.5/s.measureText(t).width),wn(s,t,r-.35,a-.58,l,$.crimson,"right")}},140),fi=(i,e,t,n,s)=>it(i,e,t,n,s),Lc=[(i,e,t)=>{We(i,0,2.6,e,1.35,"#cfc4b4");for(let n=0;n<5;n++)We(i,.1+n*.95,3.24,.5,.07,$.cream)},(i,e)=>{for(let t=0;t<9;t++){let n=t/9*Math.PI-Math.PI/2;ct(i,`M0 2.4L${Math.cos(n)*4.4} ${2.4+Math.sin(n)*4.4}L${Math.cos(n+.17)*4.4} ${2.4+Math.sin(n+.17)*4.4}Z`,"#e9cf9a")}},i=>{fi(i,0,2.3,2.7,"#d9a94e"),fi(i,0,2.3,2.45,"#e8c47a")},i=>{fi(i,0,2.3,3.2,"#dfe6e6"),fi(i,0,2.3,2.2,"#f2f4f2")},i=>{fi(i,0,2.35,2.75,"#d98f86"),fi(i,0,2.35,2.5,"#eab9ad")},i=>{fi(i,0,2.4,2.9,"#a9c094"),fi(i,0,2.4,2.62,"#bfd1ac")},i=>{fi(i,0,2.4,3.1,"#e6c98e")}],$u=i=>Yi(1,1,e=>{We(e,0,0,1,1,i%2?$.cream:$.red);let t=i%2?$.red:$.cream;({1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.27,.22],[.73,.22],[.27,.5],[.73,.5],[.27,.78],[.73,.78]]})[i].forEach(([s,r])=>it(e,s,r,.1,t))},160),Ku=(i,e)=>Yi(1,1,t=>{We(t,0,0,1,1,i);for(let n=0;n<16;n++)it(t,n%4*.27+.1,Math.floor(n/4)*.27+.1,.035,e);We(t,.42,0,.16,1,e),We(t,0,.42,1,.16,e)},160),Nc=(i,e,t)=>Yi(6,1,n=>{We(n,0,0,6,1,i);let s="M0 0";for(let r=0;r<20;r++){let a=.22+r*37%5*.06;s+=`V${a}a.15 .15 0 0 0 .3 0`}ct(n,s+"V0Z",e);for(let r=0;r<30;r++)it(n,.1+r*.2,.72+r%2*.12,.04,t)},120),Dc=i=>Yi(2,2,e=>{We(e,0,0,2,2,i?$.green:$.crimson),e.translate(1,1),e.strokeStyle=$.cream,e.lineWidth=.03,e.beginPath(),e.arc(0,0,.76,0,7),e.stroke();for(let t=0;t<44;t++)it(e,Math.cos(t/7)*.86,Math.sin(t/7)*.86,.022,$.cream);ct(e,"M-.32-.2h.58l-.05.42c-.02.1-.08.14-.16.14h-.18c-.08 0-.12-.04-.14-.14z",$.cream),e.strokeStyle=$.cream,e.lineWidth=.07,e.beginPath(),e.arc(.27,0,.14,-1.4,1.5),e.stroke(),wn(e,"1 coffee",0,.55,.2,$.cream)},128),tl=()=>Yi(4,4,i=>{We(i,0,0,4,4,"#6d0a08");for(let e of[0,1])i.save(),e&&(i.translate(4,0),i.rotate(Math.PI/2)),We(i,.8,0,1.05,4,"rgb(20 0 0 / .46)"),We(i,2.5,0,.25,4,"rgb(20 0 0 / .32)"),We(i,3.36,0,.035,4,"rgb(255 200 180 / .22)"),i.restore();i.strokeStyle="rgb(0 0 0 / .16)",i.lineWidth=.014;for(let e=-4;e<4;e+=.05)i.beginPath(),i.moveTo(e,0),i.lineTo(e+4,4),i.stroke()},200),Qu=()=>Yi(4.45,5.7,i=>{We(i,0,0,4.45,5.7,"#8d0b13");let e=4.45,t="#edc772";i.strokeStyle=t,i.lineWidth=.045,i.strokeRect(.28,.28,e-.56,5.14),i.lineWidth=.018,i.strokeRect(.38,.38,e-.76,4.94);for(let[n,s]of[[.7,.7],[e-.7,.7],[.7,5],[e-.7,5]])for(let r=0;r<6;r++){let a=r*Math.PI/3;rt(i,[[n,s],[n+Math.cos(a)*.19,s+Math.sin(a)*.19]],.035,t),it(i,n+Math.cos(a)*.19,s+Math.sin(a)*.19,.032,t)}wn(i,"Half",e/2,1.2,.98,t),wn(i,"a Song",e/2,2.05,.82,t),i.save(),i.translate(e/2,4.32),i.rotate(-.42),ct(i,"M-.36.2C-.52-.02-.36-.2-.2-.22-.12-.36.12-.36.2-.22.36-.2.52-.02.36.2.44.5.2.62 0 .62S-.44.5-.36.2Z",t),it(i,0,.02,.1,"#8d0b13"),rt(i,[[0,-.2],[0,-.92]],.085,t),We(i,-.09,-1.14,.18,.27,t,.03),rt(i,[[-.12,.34],[.12,.34]],.05,"#8d0b13"),i.restore(),wn(i,"a Christmasified story",e/2,5.13,.2,t)},170),ju=()=>{let i=Xr(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgb(255 224 150 / 1)"),t.addColorStop(.25,"rgb(255 186 80 / .5)"),t.addColorStop(1,"rgb(255 150 40 / 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),i};var td="data:image/webp;base64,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";var nd="data:image/webp;base64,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";var[cn,Ji]=Qo,Zs=7,nn=.2,Lt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),En=(i,e,t)=>i+(e-i)*t,$s=i=>i*i*(3-2*i),Ks=()=>new Promise(i=>setTimeout(i,0)),Ci=(i,e,t)=>new B(i,e,t);async function id(i,{onLit:e=()=>{},onTap:t=()=>{},small:n=!1}={}){await document.fonts.load("40px Chonburi");let s=new Hr({canvas:i,antialias:!n,powerPreference:"high-performance"});s.outputColorSpace=Vt,s.toneMapping=vn,s.shadowMap.enabled=!0,s.shadowMap.type=wi,s.shadowMap.autoUpdate=!1;let r=new Ts;r.background=new qe("#2a0404"),r.fog=new As("#2a0404",13,30);let a=new Ht(32,1,.1,60),o={value:40},l=T=>(T.onBeforeCompile=D=>{D.uniforms.uColour=o,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
vW = (modelMatrix * wq).xyz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
uniform float uColour;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
float far_ = distance(vW, vec3(-.7, 1.2, .6)) - uColour;
float g_ = dot(gl_FragColor.rgb, vec3(.3, .59, .11));
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(g_ * .92, g_ * .95, g_), smoothstep(-.25, .25, far_));
gl_FragColor.rgb += vec3(1., .72, .3) * .55 * smoothstep(.45, 0., abs(far_)) * step(.01, uColour);`)},T),c=T=>l(new Ns({roughness:1,metalness:0,...T})),h=Math.min(8,s.capabilities.getMaxAnisotropy()),f=T=>{let D=T.isTexture?T:new Cs(T);return D.colorSpace=Vt,D.anisotropy=h,D},d=new Fs("#ffe9d2","#5a1a14",1.7);r.add(d);let u=new Bs("#fff0dc",2.5);u.position.set(-4.5,9,6.5),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-7,right:7,top:7,bottom:-6,near:1,far:24}),u.shadow.mapSize.set(n?1024:1536,n?1024:1536),u.shadow.bias=-6e-4,u.shadow.normalBias=.03,u.shadow.radius=5,r.add(u);let _=new Os("#ffb765",0,14,1.6);_.position.set(0,3.6,1.2),r.add(_);let M=f(tl());M.wrapS=M.wrapT=Ui,M.repeat.set(9,9);let m=new $e(new en(44,44),c({map:M}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,r.add(m);let p=new yt;r.add(p);let b=c({color:"#8d0b13"}),C=c({color:"#d8d2c2"}),v=(T,D,Y,Z)=>{let se=new $e(new Ln(T,D,Y),Z);return se.castShadow=se.receiveShadow=!0,se},w=v(cn+.25,.06,Ji+.3,b);w.position.set((cn+.25)/2,.03,0),p.add(w);let A=v(cn,nn-.065,Ji,C);A.position.set(cn/2,.06+(nn-.065)/2,0),p.add(A);let g=v(cn,nn-.065,Ji,C);g.position.set(-cn/2,.06+(nn-.065)/2,0),p.add(g);let S=["","5:00 PM","5:45 PM","6:45 PM","7:15 PM","7:30 PM","7:45 PM"],F=["Before it started","Games and challenges","Jamming session","Christmas special games","Cake cutting","Snacks time","Group pictures"],I=S.map((T,D)=>f(Ic(-1,T||"Mysuru","",Lc[D]))),U=F.map((T,D)=>f(Ic(1,"",T,Lc[D]))),L=T=>{let D=new en(cn,Ji);D.rotateX(-Math.PI/2),D.translate(T*cn/2,nn,0);let Y=new $e(D,c({map:T<0?I[0]:U[0]}));return Y.receiveShadow=!0,p.add(Y),Y},z=L(-1),R=L(1),G=new yt;G.position.set(0,nn+.02,0),p.add(G);let K=v(cn+.25,.07,Ji+.3,b);K.position.set((cn+.25)/2,.035,0),G.add(K);let X=new $e(new en(cn+.25,Ji+.3),c({map:f(Qu()),roughness:.75}));X.rotation.x=-Math.PI/2,X.position.set((cn+.25)/2,.0712,0),X.receiveShadow=!0,G.add(X);let ae=f(await new zi().loadAsync(nd)),J=new $e(new en(9.6,2.87),c({map:ae,transparent:!0,alphaTest:.4,color:"#ffb0a4"}));J.rotation.x=-Math.PI/2,J.castShadow=!0,p.add(J);let ie=22,re=T=>{let D=new Ot,Y=(ie+1)*2,Z=new Float32Array(Y*2),se=[];for(let le=0;le<=ie;le++){let Me=le/ie,ue=T?1-Me:Me;if(Z.set([ue,1,ue,0],le*4),le<ie){let Re=le*2,Ke=Re+2,Be=Re+1,Xe=Re+3;T?se.push(Re,Ke,Be,Ke,Xe,Be):se.push(Re,Be,Ke,Ke,Be,Xe)}}return D.setAttribute("position",new Zt(new Float32Array(Y*3),3)),D.setAttribute("uv",new Zt(Z,2)),D.setIndex(se),D},Ce=new $e(re(!1),c({map:U[0]})),De=new $e(re(!0),c({map:I[0]}));for(let T of[Ce,De])T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,p.add(T);let ee=T=>{let D=Math.PI*$s(T),Y=Math.sin(Math.PI*T)*1.15,Z=Ce.geometry.attributes.position,se=De.geometry.attributes.position,le=0,Me=0;for(let ue=0;ue<=ie;ue++){let Re=Lt(D-Y*(ue/ie),0,Math.PI),Ke=-Math.sin(Re),Be=Math.cos(Re),Xe=.006;for(let xt of[0,1]){let Ee=(xt?1:-1)*Ji/2;Z.setXYZ(ue*2+xt,le+Ke*Xe,nn+.012+Me+Be*Xe,Ee),se.setXYZ(ue*2+xt,le-Ke*Xe,nn+.012+Me-Be*Xe,Ee)}le+=Math.cos(Re)*cn/ie,Me+=Math.sin(Re)*cn/ie}for(let ue of[Ce.geometry,De.geometry])ue.attributes.position.needsUpdate=!0,ue.computeVertexNormals()},Se=[],we={},xe=(T,D=1)=>{let Y=f(T),Z=T.width/(T.px??150)*D,se=T.height/(T.px??150)*D,le=new en(Z,se);le.translate(0,se/2,0);let Me=new yt,ue=new $e(le,c({map:Y,alphaTest:.5,side:Bt}));ue.castShadow=ue.receiveShadow=!0,Me.add(ue);for(let Re of[1,2]){let Ke=new $e(le,c({map:Y,alphaTest:.5,side:Bt,color:"#8f8a7e"}));Ke.position.z=-.014*Re,Me.add(Ke)}return Me.userData={w:Z,h:se,map:Y},Me},Ae=(T,D)=>(T.px=D,T),ve=(T,D,Y,Z,{ry:se=0,d:le=0,kind:Me="hinge",tap:ue,y:Re=0,sway:Ke=0}={})=>{let Be=new yt;Be.position.set(Y,nn+.015+Re,Z),Be.rotation.y=se,Be.add(D),Be.visible=!1,p.add(Be);let Xe={spread:T,g:Be,obj:D,kind:Me,d:le,tap:ue,y:Re,sway:Ke,r:0,v:0,fold:Z<0?1:-1,wob:0,wv:0,phase:Se.length*1.7};return Se.push(Xe),ue&&!we[T]&&(we[T]=Xe),Xe},Ge=(T,D)=>t(T,D);ve(0,xe(wc(8,2.2,0)),0,-2.45,{d:0}),ve(0,xe(wc(8,1.6,1)),0,-2.05,{d:.1}),ve(0,xe(zu()),.75,-1.35,{d:.2}),ve(0,xe(jo(0)),-2.9,-1,{d:.3}),ve(0,xe(jo(1),.8),3.5,-.75,{d:.38});let Ue=ve(0,xe(Ec()),-1.85,-.45,{d:.34,tap:()=>y.light(!un)});ve(0,xe(Ec()),3.05,.1,{d:.4,tap:()=>y.light(!un)});let st=f(await new zi().loadAsync(td)),at=[],Ye=T=>{let D=2.35*T,Y=D*1243/960,Z=new en(D,Y);Z.translate(0,Y/2,0);let se=new yt;for(let ue of[0,1,2]){let Re=new $e(Z,c({map:st,alphaTest:.5,side:Bt,color:ue?"#8f8a7e":"#ffffff"}));Re.position.z=-.014*ue,Re.castShadow=!ue,Re.receiveShadow=!ue,se.add(Re)}let le=xe(Zu(),.49*T),Me=new yt;return Me.position.set(-.085*T,Y*.892,.03),le.rotation.z=-.17,Me.add(le),se.add(Me),at.push(Me),se},Mt=T=>{T.wv+=5,Ge("guitar",T)};ve(0,Ye(1),-.75,.75,{d:.5,tap:Mt}),await Ks(),ve(1,xe(Cc(7.4)),0,-2.3,{kind:"hang",y:2.6,d:.1}),we[1]=null,ve(1,xe(Jn([[0,.85,"up"],[1,1.95,"one"],[3,3,"clap"]],3.7)),-2.05,-1.25,{d:.2,ry:.16,tap:T=>{T.wv+=6,Ge("clap",T)}}),ve(1,xe(Jn([[2,.75,"clap"],[5,1.8,"up",{flip:1}],[4,2.9,"one",{flip:1}]],3.7)),2.05,-1.25,{d:.3,ry:-.16,tap:T=>{T.wv+=6,Ge("clap",T)}});let _t=(T,D)=>{let Y=new $e(new Ln(D,D,D),T);Y.castShadow=Y.receiveShadow=!0;let Z=new yt;return Y.position.y=D/2,Z.add(Y),Z.userData.cube=Y,Z},zt=[1,6,2,5,3,4].map(T=>c({map:f($u(T))})),dt=T=>{let D=T.obj.userData.cube;T.roll={t:0,from:D.quaternion.clone(),to:new on().setFromEuler(new gn(Math.floor(Math.random()*4)*Math.PI/2,Math.floor(Math.random()*4)*Math.PI/2+T.phase%.5,Math.floor(Math.random()*4)*Math.PI/2)),ax:Ci(Math.random()-.5,0,1).normalize()},Ge("dice",T)};ve(1,_t(zt,1),-.75,.75,{kind:"grow",d:.4,ry:.5,tap:dt}),we[1]=Se.at(-1),ve(1,_t(zt,.72),.8,1.15,{kind:"grow",d:.5,ry:-.35,tap:dt});let hn=T=>{T.wv+=9,Ge("laugh",T)};ve(1,xe(Rc("Ha ha!")),-3.35,-.9,{y:2.55,d:.55,tap:hn,sway:1}),ve(1,xe(Rc("Again!",$.gold)),3.35,-.95,{y:2.55,d:.6,tap:hn,sway:1}),await Ks(),ve(2,xe(Gu(),1.06),0,-2.1,{d:0}),ve(2,Ye(1.12),-.95,-.35,{d:.28,tap:Mt}),ve(2,xe(Vu()),1.15,.15,{d:.4,tap:T=>{T.wv+=4,Ge("bell",T)}}),ve(2,xe(Jn([[3,.75,"mic"]],1.5),1.12),1.62,-.2,{d:.36,tap:T=>{T.wv+=5,Ge("voice",T)}}),ve(2,xe(Jn([[1,.75,"clap"]],1.5),1.05),2.75,-.8,{d:.42,ry:-.2,tap:T=>{T.wv+=6,Ge("clap",T)}}),[[-2.7,2.5,-.5,0],[.15,3,-.7,1],[2.55,2.75,-.4,2],[-1.9,3.15,-.9,2]].forEach(([T,D,Y,Z],se)=>ve(2,xe(ku(Z),.85),T,Y,{y:D,d:.5+se*.05,sway:1.6,tap:le=>{le.wv+=10,Ge("note"+se,le)}})),ve(2,xe(Hu(7)),0,1.4,{d:.6,sway:.7,tap:T=>{T.wv+=7,Ge("clap",T)}}),await Ks();let St=new yt,sn=Wu();[0,1,2].forEach(T=>{let D=xe(sn);D.rotation.y=T*Math.PI/3,St.add(D)}),ve(3,St,0,-.85,{kind:"grow",d:.2,tap:T=>{T.spin=(T.spin??0)+5,Ge("bell",T)}}),ve(3,xe(Jn([[0,.8,"one",{hat:1}],[4,1.95,"clap",{hat:1}]],2.8)),-2.5,-.55,{d:.35,ry:.2,tap:T=>{T.wv+=6,Ge("clap",T)}}),ve(3,xe(Jn([[2,.8,"up",{hat:1}],[5,1.95,"side",{hat:1}]],2.8)),2.5,-.55,{d:.4,ry:-.2,tap:T=>{T.wv+=6,Ge("laugh",T)}}),[[-1.25,.9,.75,$.green,$.gold],[1.3,1,.9,$.crimson,$.cream],[.55,1.45,.55,$.gold,$.crimson]].forEach(([T,D,Y,Z,se],le)=>ve(3,_t(Array(6).fill(c({map:f(Ku(Z,se))})),Y),T,D,{kind:"grow",d:.5+le*.06,ry:le-.8,tap:Me=>{Me.hop=1,Ge("bell",Me)}})),[[-3.2,2.5,-1.9,0],[3.2,2.7,-1.8,1],[-1.75,3.2,-2.1,2],[1.8,3.3,-2.1,0]].forEach(([T,D,Y,Z],se)=>ve(3,xe(Ae(Pc(Z),120),.8),T,Y,{kind:"hang",y:D,d:.3+se*.06,sway:1,tap:le=>{le.spin=(le.spin??0)+7,Ge("bell",le)}})),await Ks();let Nt=new yt,Xt=(T,D,Y,Z,se,le)=>{let Me=new $e(new _n(T,T,D,44),[c({map:f(Nc(Z,se,le))}),c({color:se}),c({color:Z})]);Me.position.y=Y+D/2,Me.castShadow=Me.receiveShadow=!0,Nt.add(Me)},O=new $e(new _n(1.85,1.6,.1,48),c({color:$.gold}));O.position.y=.05,O.castShadow=O.receiveShadow=!0,Nt.add(O),Xt(1.42,.78,.1,$.pink,$.cream,$.red),Xt(1.03,.66,.88,$.crimson,$.cream,$.gold),Xt(.66,.56,1.54,$.cream,$.pink,$.red);let wt=[],ft=f(qu());for(let T=0;T<5;T++){let D=T/5*Math.PI*2+.3,Y=T?.42:0,Z=new $e(new _n(.045,.045,.42,10),c({color:T%2?$.leaf:$.red}));Z.position.set(Math.cos(D)*Y,2.31,Math.sin(D)*Y),Z.castShadow=!0,Nt.add(Z);let se=new $e(new en(.26,.4),l(new Mi({map:ft,alphaTest:.3,side:Bt})));se.position.set(Z.position.x,2.72,Z.position.z),se.userData.on=1,Nt.add(se),wt.push(se)}let pt=()=>{if(wt.some(D=>D.userData.on)){let D=wt.filter(Y=>Y.userData.on);D[0].userData.on=0}else wt.forEach(D=>{D.userData.on=1});return wt.filter(D=>D.userData.on).length};ve(4,Nt,0,-.35,{kind:"grow",d:.2,tap:T=>{T.wv+=2;let D=pt();Ge(D===5?"bell":"blow",T)}}),ve(4,xe(Jn([[1,.8,"clap"],[3,1.85,"clap"]],2.7)),-2.65,-.75,{d:.35,ry:.3,tap:T=>{T.wv+=6,Ge("clap",T)}}),ve(4,xe(Jn([[2,.8,"clap"],[0,1.85,"clap",{flip:1}]],2.7)),2.65,-.75,{d:.4,ry:-.3,tap:T=>{T.wv+=6,Ge("clap",T)}}),ve(4,xe(Cc(7.4)),0,-2.3,{kind:"hang",y:3,d:.1}),await Ks();let de=new yt,bt=[[0,0],[.72,0],[.8,.06],[1.02,.9],[1.12,1.5],[1.17,1.52],[1.1,1.5],[1,.95],[0,.9]].map(([T,D])=>new Ie(T,D)),Ne=c({color:"#f4f5ef",side:Bt,roughness:.8}),Fe=new $e(new Rs(bt,48),Ne);Fe.position.y=.16,Fe.castShadow=Fe.receiveShadow=!0,de.add(Fe);let E=new $e(new _n(1.09,1.02,.34,48,1,!0),c({map:f(Nc($.crimson,$.crimson,$.gold))}));E.position.y=1.12,de.add(E);let x=new $e(new Is(.42,.1,12,28),Ne);x.position.set(1.28,.95,0),x.castShadow=!0,de.add(x);let k=new $e(new _n(1.75,1.3,.12,48),c({color:$.crimson}));k.position.y=.06,k.castShadow=k.receiveShadow=!0,de.add(k);let oe=c({color:"#5a2e14",roughness:.5}),ne=new $e(new _n(1.06,1.06,.02,48),oe);ne.position.y=1.5,ne.receiveShadow=!0,de.add(ne);let me=[0,1,2].map(T=>{let D=xe(Xu(T),.95);return D.position.set((T-1)*.55,1.55,T%2*.25-.1),de.add(D),D}),ye=[0,1,2,3].map(T=>{let D=new $e(new Ln(.42,.42,.42),c({color:"#dcebee",roughness:.3}));return D.position.set(Math.cos(T*1.7)*.5,1.6,Math.sin(T*1.7)*.45),D.rotation.set(T,T*2,T*.7),D.castShadow=!0,D.scale.setScalar(.001),de.add(D),D}),Q=0,j=0;ve(5,de,-.35,-.35,{kind:"grow",d:.2,tap:T=>{Q=1-Q,T.wv+=3,Ge(Q?"ice":"bell",T)}});let ge=[c({color:$.maroon}),c({map:f(Dc(0))}),c({map:f(Dc(0))})];[[-2.9,.5,.3],[2.35,1.35,-.4],[-2.2,1.55,.6]].forEach(([T,D,Y],Z)=>{let se=new yt,le=new $e(new _n(.56,.56,.1,40),ge);le.rotation.x=Math.PI/2,le.rotation.y=Math.PI/2,le.position.y=.56,le.castShadow=!0,se.add(le),ve(5,se,T,D,{kind:"grow",d:.4+Z*.07,ry:Y,tap:Me=>{Me.spin=(Me.spin??0)+14,Me.hop=1,Ge("coin",Me)}})}),ve(5,xe(Yu(),1.1),2.65,-.8,{d:.3,ry:-.22}),ve(5,xe(Ju(),.95),1.75,.55,{d:.5,ry:-.2,tap:T=>{T.wv+=9,Ge("bell",T)}}),ve(5,xe(Jn([[5,.75,"side"]],1.5)),-2.95,-1.05,{d:.34,ry:.25}),await Ks();let P=1.08,te=ve(6,xe(qr(),P),0,-1.25,{d:.1,tap:()=>pe()});ve(6,Ye(.72),-3.05,.35,{d:.35,ry:.25,tap:Mt}),ve(6,xe(jo(1),.9),3.45,-.6,{d:.4}),[[-1.5,1,0],[2.3,.75,1]].forEach(([T,D,Y])=>{let Z=new yt,se=new $e(new _n(.42,.42,.08,36),ge);se.position.y=.04,se.castShadow=!0,se.rotation.y=1,Z.add(se),ve(6,Z,T,D,{kind:"grow",d:.5,tap:le=>{le.hop=1,Ge("coin",le)}})});let q=null,fe=null,he=0,pe=()=>{he=1,Ge("camera",te)},Pe=new yt;r.add(Pe);let Ve=[];for(let[T,D,Y]of[[-3.1,5.3,1.1],[-1.2,6,.9]]){let Z=new Bi([Ci(-9,D+.6,T),Ci(-4.5,D-Y,T),Ci(0,D,T),Ci(4.5,D-Y,T),Ci(9,D+.6,T)]);Pe.add(new $e(new Ls(Z,60,.018,5),c({color:"#170202"})));for(let se=1;se<26;se++)Ve.push(Z.getPoint(se/26))}let ce=new Mi({color:"#ffe7ae"}),Le=new Fi(new Ps(.085,10,8),ce,Ve.length),He=new tt;Ve.forEach((T,D)=>Le.setMatrixAt(D,He.makeScale(1,1.4,1).setPosition(T.x,T.y-.13,T.z))),Pe.add(Le);let be=new Ot;be.setAttribute("position",new Zt(new Float32Array(Ve.flatMap(T=>[T.x,T.y-.13,T.z])),3));let nt=new Oi({map:f(ju()),size:1.5,transparent:!0,depthWrite:!1,blending:Hs,fog:!1});Pe.add(new Es(be,nt));let vt=n?70:130,rn=new Fi(new en(.3,.3),c({map:f(Pc(0)),alphaTest:.4,side:Bt}),vt),Jr=Array.from({length:vt},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);rn.frustumCulled=!1,r.add(rn);let Ri=new on,il=new gn,Qs=Ci(1,1,1),js=Ci(),On=[{a:-.42,e:1.02,d:11,x:1.25,y:.1,z:.1},{a:-.2,e:.3,d:11.6,x:0,y:1.3,z:0},{a:.3,e:.5,d:12,x:0,y:1.05,z:-.1},{a:-.26,e:.25,d:12,x:0,y:1.5,z:0},{a:.34,e:.36,d:12.2,x:0,y:1.45,z:0},{a:-.38,e:.5,d:11.6,x:0,y:1.1,z:0},{a:.36,e:.58,d:11.4,x:0,y:.85,z:0},{a:0,e:.26,d:11,x:0,y:1.6,z:0}],Pi=1,Qi=1,ji=!0,Bn=0,an=0,un=!1,Gt=40,er=0,tr=0,nr=0,Zr=0,ir=0,sr=0,qt=0,y={set(T){Bn=Lt(T,0,Zs+.999)},jump(T){Bn=an=Lt(T,0,Zs+.999)},light(T){un!==T&&(un=T,T&&(Gt=Math.max(Gt,.02),Ge("lights")),e(T))},get lit(){return un},get u(){return an},get cold(){return Q},get candlesLeft(){return wt.filter(T=>T.userData.on).length},act(T){let D=we[T];D?.g.visible&&D.tap(D)},redraw(){W=0},quality(T){V=[2,3,6,10][T]},pointer(T,D){nr=T,Zr=D},drag(T){tr=Lt(T,-.9,.9)},resize(T,D,Y,Z){Pi=T,Qi=D,ji=T/D>1.05,s.setPixelRatio(Y),s.setSize(T,D,!1),a.aspect=T/D,Z?a.clearViewOffset():ji?a.setViewOffset(T,D,-T*.185,0,T,D):a.setViewOffset(T,D,0,D*(T/D>.62?.22:.17),T,D),a.updateProjectionMatrix()},pick(T,D){let Y=new Gs;Y.setFromCamera(new Ie(T,D),a);let Z=Se.filter(Me=>Me.g.visible&&Me.tap&&Me.r>.6),se=Y.intersectObjects(Z.map(Me=>Me.g),!0)[0];if(!se)return null;let le=se.object;for(;le&&!Z.some(Me=>Me.g===le);)le=le.parent;return Z.find(Me=>Me.g===le)},tap(T,D){let Y=y.pick(T,D);return Y?.tap(Y),!!Y},join(T){q&&(Se.splice(Se.indexOf(q),1),p.remove(q.g)),q=ve(6,xe(el(T),P*.98),(Fn.x-2.3)*P,-1.08,{d:0,y:(4.3-Fn.base)*P-.44,tap:D=>{D.wv+=8,Ge("laugh",D)}}),q.r=0,fe||(fe=f(qr(!0)),te.obj.children.forEach(D=>{D.material.map=fe})),setTimeout(pe,700),N=1},frame:H,sim(T){H.dry=1,H(T),H.dry=0},dispose(){s.dispose()},info:()=>({u:an,calls:s.info.render.calls,tris:s.info.render.triangles})},N=0,W=0,V=2;function H(T){T=Math.min(T,.05),qt+=T,an+=(Bn-an)*(1-Math.exp(-T*6.5)),Math.abs(Bn-an)<4e-4&&(an=Bn);let D=Math.min(Zs,Math.floor(an)),Y=an-D,Z=D<Zs?Lt((Y-.42)/.5):0,se=D-1,le=D;an>=1.5&&!un&&y.light(!0);let Me=D===0&&Z<.02?40:D===0&&!un?En(12,0,Lt(Z*1.35)):un?40:0;D===0&&!un?Gt=Me:Me>Gt?Gt=Math.min(Me,Gt+T*(3+Gt*1.6)):Gt=Math.max(Me,Gt-T*26),o.value=Gt;let ue=Lt(Gt/6),Re=D===0&&Z<.02?1:ue;_.intensity=En(0,D===0?En(30,15,Z):15,Re)+Math.sin(qt*9)*.25*Re,nt.opacity=Re*(.85+Math.sin(qt*2.1)*.08),ce.color.setRGB(En(.16,1,Re),En(.13,.86,Re),En(.12,.56,Re)),d.intensity=En(1.2,1.35,Re)+he*5,u.intensity=En(1.7,2.2,Re),he=Math.max(0,he-T*2.2);for(let _e of at){let ht=_e.userData,zn=un?1:0;ht.y??=zn,ht.v??=0,ht.v+=((zn-ht.y)*90-ht.v*11)*T,ht.y+=ht.v*T,_e.position.y=(ht.base??=_e.position.y)+(1-ht.y)*3.2,_e.visible=ht.y>.08,_e.rotation.z=(1-ht.y)*.8}let Ke=D===0?$s(Z):1;G.rotation.z=Math.PI*Ke,G.position.y=En(nn+.02,.075,Ke),g.visible=z.visible=Ke>.985;let Be=Lt(Y/.4);J.visible=D===0&&Be<1,J.position.set(2.1+$s(Be)*1.4,nn+.16+Math.sin(Be*3.1)*.9,.95+Be*1.2),J.rotation.z=$s(Be)*.5,J.scale.setScalar(1-$s(Lt(Be*1.6-.6))*.999);let Xe=D>0&&Z>0&&Z<1;Ce.visible=De.visible=Xe;let xt=D===0?0:Z>=1?le:se,Ee=D===0?0:Z>0?le:se;z.material.map!==I[xt]&&(z.material.map=I[xt]),R.material.map!==U[Ee]&&(R.material.map=U[Ee]),Xe&&(Ce.material.map=U[se],De.material.map=I[le],ee(Z));for(let _e of Se){let ht=0,zn=_e.g.position.x;if(_e.spread===se&&D>0)ht=1-Lt((Z-_e.d*.12)/.3);else if(_e.spread===le&&D<Zs){let sl=zn<-.6?.8:zn<.6?.7:.58;ht=Lt((Z-sl-_e.d*.16)/.16)}_e===q&&_e.spread===se&&(ht=1);let $r=_e.kind==="hang"?60:95;if(_e.v+=((ht-_e.r)*$r-_e.v*11.5)*T,_e.r+=_e.v*T,ht===0&&_e.r<.02&&(_e.r=0,_e.v=0),_e.g.visible=_e.r>.012,!_e.g.visible)continue;_e.wv+=(-_e.wob*120-_e.wv*7)*T,_e.wob+=_e.wv*T;let Mn=_e.r,Gn=_e.obj,Fc=Math.sin(qt*1.3+_e.phase)*.012*(1+_e.sway*3);if(_e.kind==="hinge"?(Gn.rotation.x=_e===q?Math.max(0,1-Mn)*Math.PI/2+Math.abs(_e.wob)*.1:_e.fold*(1-Mn)*Math.PI/2+_e.wob*.12,Gn.rotation.z=Fc+_e.wob*.05,_e.y&&(_e.g.position.y=nn+.015+_e.y*Lt(Mn)+Math.sin(qt*1.1+_e.phase)*.05*_e.sway)):_e.kind==="grow"?(Gn.scale.set(En(.7,1,Lt(Mn)),Math.max(.001,Mn),En(.7,1,Lt(Mn))),Gn.rotation.z=_e.wob*.06):(_e.g.position.y=nn+_e.y+(1-Mn)*4,Gn.rotation.z=Fc),_e.spin&&(Gn.rotation.y+=_e.spin*T,_e.spin*=Math.exp(-T*1.7),Math.abs(_e.spin)<.05&&(_e.spin=0)),_e.hop&&(_e.hop=Math.max(0,_e.hop-T*1.8),_e.g.position.y=nn+.015+_e.y+Math.sin(_e.hop*Math.PI)*.75),_e.roll){let sl=Gn.userData.cube,Qn=_e.roll;Qn.t=Math.min(1,Qn.t+T*1.25);let Oc=1-(1-Qn.t)**3;sl.quaternion.copy(Qn.from).slerp(Qn.to,Oc).premultiply(Ri.setFromAxisAngle(Qn.ax,(1-Oc)*9)),_e.g.position.y=nn+.015+Math.abs(Math.sin(Qn.t*Math.PI*2))*(1-Qn.t)*1.5,Qn.t===1&&(_e.roll=null)}}wt.forEach((_e,ht)=>{let zn=_e.userData.on;_e.scale.y+=((zn?1+Math.sin(qt*13+ht*2)*.14:.001)-_e.scale.y)*.25,_e.scale.x=zn?1:_e.scale.y,_e.rotation.y=a.rotation.y}),j+=(Q-j)*(1-Math.exp(-T*6)),ye.forEach((_e,ht)=>{_e.scale.setScalar(Math.max(.001,j)),_e.position.y=1.66+Math.sin(qt*1.6+ht)*.03+(1-j)*1.6}),me.forEach((_e,ht)=>{_e.scale.set(1,Math.max(.001,1-j),1),_e.rotation.y=Math.sin(qt*.9+ht*2)*.5,_e.position.y=1.55+Math.sin(qt*1.2+ht)*.05}),oe.color.set(j>.5?"#a8794f":"#5a2e14"),N=Math.max(0,N-T*.16);let kt=Math.max(N,D===0?.22*(1-Z):0,1-Math.min(1,Math.abs(an-4.2)*1.5)),et=Math.round(vt*Lt(kt*1.3));rn.count=et;for(let _e=0;_e<et;_e++){let[ht,zn,$r,Mn]=Jr[_e],Gn=(zn+qt*(.055+$r*.05))%1;js.set((ht-.5)*13+Math.sin(qt*.7+Mn*9)*.4,7.2-Gn*7.1,($r-.5)*8),Ri.setFromEuler(il.set(qt*(Mn+.3),qt*(ht+.2),Mn*6)),Qs.setScalar((.6+Mn*.8)*Lt(Gn*9)),rn.setMatrixAt(_e,He.compose(js,Ri,Qs))}et&&(rn.instanceMatrix.needsUpdate=!0),ir+=(nr-ir)*(1-Math.exp(-T*4)),sr+=(Zr-sr)*(1-Math.exp(-T*4)),er+=(tr-er)*(1-Math.exp(-T*7));let $n=On[D],Dt=On[Math.min(D+1,Zs)],es=$s(Lt((Y-.3)/.66)),Qt=_e=>En($n[_e],Dt[_e],es),Kn=Math.sin(Math.PI*Z)*(D?.2:.05),Qe=Qt("a")+ir*.13+er,At=Lt(Qt("e")+Kn-sr*.05,.1,1.4),dn=ji?1.4*Math.max(1,1.55/(Pi/Qi)):Lt(.92/(Pi/Qi),1.7,2.4)*.98,lt=Qt("d")*dn,Tt=Qt("x"),yn=Qt("y"),rr=Qt("z");a.position.set(Tt+Math.sin(Qe)*Math.cos(At)*lt,yn+Math.sin(At)*lt,rr+Math.cos(Qe)*Math.cos(At)*lt),a.lookAt(Tt,yn,rr),r.fog.near=lt+3,r.fog.far=lt+17,H.dry||(W++%V===0&&(s.shadowMap.needsUpdate=!0),s.render(r,a))}return ee(0),y}var Zi=i=>440*2**((i-69)/12),Uc=[[43,59,62,67],[42,57,62,66],[40,59,64,67],[48,60,64,67],[43,59,62,67],[50,57,62,66],[48,60,64,67],[50,57,62,66]],V0=[0,2,3,1,2,3,1,2],H0=[[71,2,74,2,76,1,74,3],[69,2,71,2,69,4],[67,2,71,2,76,2,74,2],[72,2,71,2,67,4],[71,2,74,2,79,3,78,1],[76,2,74,2,69,4],[72,2,76,2,74,2,71,2],[69,3,71,1,69,4]],W0=[69,2,66,2,67,4],X0=[{half:1},{half:1},{drum:1},{drum:1,voice:1},{drum:1,voice:1,bell:1},{drum:1,voice:1,bell:1,pad:1},{soft:1,bell:1,pad:1},{drum:1,voice:1,bell:1,pad:1}];function sd(){let i,e,t,n=0,s=0,r,a=0,o=!1,l=!1,c={},h=(v,w,A,g,S)=>{v.gain.setValueAtTime(1e-4,w),v.gain.linearRampToValueAtTime(g,w+A),v.gain.exponentialRampToValueAtTime(1e-4,w+A+S)},f=(v,w,A,g,S,F,I)=>{let U=i.createOscillator(),L=i.createGain();U.type=v,U.frequency.setValueAtTime(w,A),I&&U.frequency.exponentialRampToValueAtTime(I,A+F),h(L,A,S,g,F),U.connect(L).connect(e),U.start(A),U.stop(A+S+F+.05)},d=(v,w,A,g,S=1)=>{let F=i.createBufferSource(),I=i.createBiquadFilter(),U=i.createGain();F.buffer=t,I.type="bandpass",I.frequency.value=g,I.Q.value=S,h(U,v,.004,w,A),F.connect(I).connect(U).connect(e),F.start(v,Math.random()),F.stop(v+A+.1)},u=(v,w,A)=>{let g=i.sampleRate;if(!c[v]){let I=Math.floor(g*1.7),U=i.createBuffer(1,I,g),L=U.getChannelData(0),z=Math.round(g/Zi(v)),R=0;for(let G=0;G<z;G++)R=R*.45+(Math.random()*2-1)*.55,L[G]=R;for(let G=z;G<I;G++)L[G]=(L[G-z]+L[G-z+1])*.498;for(let G=0;G<1500;G++)L[I-1-G]*=G/1500;c[v]=U}let S=i.createBufferSource(),F=i.createGain();S.buffer=c[v],F.gain.value=A,S.connect(F).connect(e),S.start(w)},_=(v,w,A)=>{f("sine",Zi(v),w,A,.003,1.1),f("sine",Zi(v)*2.76,w,A*.3,.003,.4)},M=(v,w)=>{d(v,w,.04,1500,.9),d(v+.018,w,.11,1300,.9)},m=60/100/2,p=(v,w)=>{let A=v>>3,g=v%8,S=X0[a],F=o&&a===7&&A===7;if(S.half&&A>=4)return;let I=F?Uc[0]:Uc[A],U=S.soft?.26:.36;S.half&&A===3&&g>4||(u(I[V0[g]],w,U*(g%4?.8:1)),g===0&&u(I[0]-(I[0]>47,0),w,U)),S.drum&&(g%4===0&&f("sine",120,w,.34,.003,.16,46),g%4===2&&M(w,.2),g%2&&d(w,.035,.04,6500,1.5)),S.pad&&g===0&&I.slice(1).forEach(R=>f("triangle",Zi(R),w,.028,.3,m*8));let L=F?W0:H0[A],z=0;for(let R=0;R<L.length;R+=2)z===g&&(S.voice&&f("triangle",Zi(L[R]),w,.11,.03,m*L[R+1]*.95),S.bell&&(g%4===0||S.soft)&&_(L[R]+12,w,.05)),z+=L[R+1];F&&g===4&&[67,71,74,79].forEach((R,G)=>_(R+12,w+G*.07,.06))},b=()=>{for(;s<i.currentTime+.14;)p(n,s),n=(n+1)%64,s+=m},C={guitar:v=>Uc[0].concat(71,79).forEach((w,A)=>u(w,v+A*.028,.4)),clap:v=>{M(v,.3),M(v+.16,.3),M(v+.32,.34)},laugh:v=>[0,.11,.22,.33].forEach((w,A)=>f("triangle",520-A*45,v+w,.14,.01,.08,380-A*30)),voice:v=>f("triangle",Zi(74),v,.16,.05,.5,Zi(79)),dice:v=>[0,.13,.25,.42,.55].forEach((w,A)=>d(v+w,.34-A*.05,.05,900+A*160,3)),bell:v=>{_(83,v,.12),_(86,v+.09,.1)},coin:v=>{_(90,v,.1),_(95,v+.07,.12)},ice:v=>[0,.07,.16].forEach((w,A)=>_(98+A*2,v+w,.06)),blow:v=>d(v,.3,.4,700,.6),camera:v=>{d(v,.3,.03,3200,2),d(v+.09,.3,.05,2200,2)},lights:v=>[71,74,79,83].forEach((w,A)=>_(w,v+A*.08,.09))};return{get on(){return l},page(v){a=v},finish(){o=!0,l&&(n=56)},async toggle(v){if(v&&!i){i=new(window.AudioContext||window.webkitAudioContext);let w=i.createDynamicsCompressor();e=i.createGain(),e.gain.value=.8,e.connect(w).connect(i.destination),t=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let A=t.getChannelData(0);for(let g=0;g<A.length;g++)A[g]=Math.random()*2-1}l=v,clearInterval(r),v?(await i.resume(),n=0,s=i.currentTime+.1,r=setInterval(b,40)):await i?.suspend()},pause(v){l&&(clearInterval(r),v?i.suspend():i.resume().then(()=>{s=i.currentTime+.1,clearInterval(r),r=setInterval(b,40)}))},fx(v){if(!l)return;let w=v.startsWith("note")?null:C[v],A=i.currentTime+.01;w?w(A):_([79,83,86,91][+v.slice(4)]??79,A,.13)}}}window.storyStarted=!0;var Yr=document.documentElement,Rt=(i,e=document)=>e.querySelector(i),Ki=Rt("#story"),$i=Rt("#stage"),pi=Rt("#book"),q0=[...Ki.querySelectorAll("[data-page]")],Y0=[...Ki.querySelectorAll(".bulbs button")],J0=7.5,Zn=sd(),nl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));async function Z0(){let i=Math.min(innerWidth,innerHeight)<600,e,t=0,n=Math.min(devicePixelRatio||1,i?1.6:1.25),s=Rt("[data-do='1']"),r=Rt("[data-do='6']"),a=Rt("[data-do='5']"),o=()=>{s.textContent=e.lit?"Switch off the lights":"Switch on the lights",r.textContent=e.cold?"Make it hot":"Make it iced";let L=e.candlesLeft;a.textContent=L===5?"Blow out a candle":L?`${L} left, blow again`:"Light them again"};e=await id(pi,{small:i,onLit:()=>e&&o(),onTap:L=>{Zn.fx(L),setTimeout(o,0)}});let l=()=>e.resize($i.clientWidth,$i.clientHeight,n);l(),addEventListener("resize",l),new ResizeObserver(l).observe($i);let c=()=>(Ki.offsetHeight-$i.clientHeight)/J0,h=()=>($i.getBoundingClientRect().top-Ki.getBoundingClientRect().top)/c(),f=L=>scrollTo({top:Ki.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle($i).top)+c()*(L?L+.16:0),behavior:"smooth"}),d=-1,u=L=>{q0.forEach((R,G)=>{let K=G===0?1:nl((L-G+.27)/.12),X=G===7?1:1-nl((L-G-.42)/.1),ae=Math.min(K,X);R.style.opacity=ae,R.style.transform=`translateY(${(1-K)*26-(1-X)*26}px)`,R.classList.toggle("live",ae>.5)});let z=nl(Math.floor(L+.27),0,7);z!==d&&(d=z,Zn.page(z),Y0.forEach((R,G)=>{R.classList.toggle("lit",G<=z),G===z?R.setAttribute("aria-current","step"):R.removeAttribute("aria-current")}))},_=!1,M=0,m=0,p=0,b=0,C=L=>{if(M=0,!Yr.classList.contains("book3d")){Zn.pause(!0);return}let z=m?(L-m)/1e3:.016;if(m=L,e.set(h()),e.frame(z),u(e.u),z<.2&&++b>12&&(p+=z,b===52)){let R=p/40;R>.024&&t<3&&(t<2||R>.04)&&(t++,n=Math.max(t>2?.75:1,n*.8),e.quality(t),l()),p=0,b=0}_&&!document.hidden&&(M=requestAnimationFrame(C))},v=()=>{!M&&_&&!document.hidden&&(m=0,M=requestAnimationFrame(C))};new IntersectionObserver(([L])=>{let z=_;_=L.isIntersecting,z!==_&&Zn.pause(!_||document.hidden),v()}).observe($i),document.addEventListener("visibilitychange",()=>{Zn.pause(document.hidden||!_),v()});let w;if(pi.addEventListener("webglcontextlost",L=>{L.preventDefault(),w=setTimeout(()=>Yr.classList.remove("book3d","book-ready"),3e3)}),pi.addEventListener("webglcontextrestored",()=>{clearTimeout(w),e.redraw()}),!Yr.classList.contains("book3d"))return;e.jump(h()),e.frame(.016),u(e.u),o(),Yr.classList.add("book-ready");let A=L=>{let z=pi.getBoundingClientRect();return[(L.clientX-z.left)/z.width*2-1,1-(L.clientY-z.top)/z.height*2]},g=null,S=0,F=0;pi.addEventListener("pointerdown",L=>{g={x:L.clientX,y:L.clientY,from:S,moved:!1}}),addEventListener("pointermove",L=>{if(L.pointerType==="mouse"&&e.pointer(L.clientX/innerWidth*2-1,1-L.clientY/innerHeight*2),g){let z=L.clientX-g.x;Math.hypot(z,L.clientY-g.y)>7&&(g.moved=!0),S=nl(g.from-z/innerWidth*2.6,-.9,.9),e.drag(S),pi.style.cursor="grabbing"}else L.target===pi&&L.pointerType==="mouse"&&L.timeStamp-F>90&&(F=L.timeStamp,pi.style.cursor=e.pick(...A(L))?"pointer":"grab")});let I=L=>{g&&(!g.moved&&L.type==="pointerup"&&(e.u<.4?f(1):e.tap(...A(L))),g=null,pi.style.cursor="",S=0,e.drag(0))};addEventListener("pointerup",I),addEventListener("pointercancel",I),Ki.addEventListener("click",L=>{let z=L.target.closest("[data-do],[data-go]");z&&(z.dataset.go?f(+z.dataset.go):z.dataset.do==="1"?e.light(!e.lit):e.act(+z.dataset.do-1),o())}),Ki.addEventListener("focusin",L=>{let z=L.target.closest("[data-page]");z&&!z.classList.contains("live")&&L.target.matches(":focus-visible")&&f(+z.dataset.page)});let U=Rt("#sound");U.hidden=!1,U.addEventListener("click",async()=>{await Zn.toggle(!Zn.on),U.setAttribute("aria-pressed",Zn.on),U.lastElementChild.textContent=Zn.on?"Sound is on":"Play the song"}),Rt("#gap").addEventListener("submit",L=>{L.preventDefault();let z=Rt("#first").value.trim().replace(/\s+/g," ").slice(0,14);if(!z){Rt("#first").focus();return}e.join(z),Zn.finish(),Rt("#joined b").textContent=z,Rt("#gap").hidden=!0,Rt("#joined").hidden=!1,Rt("#joined").focus({preventScroll:!0}),dispatchEvent(new CustomEvent("named",{detail:z})),Rt("#keep").onclick=()=>$0(z)}),Rt("#again").addEventListener("click",()=>{Rt("#joined").hidden=!0,Rt("#gap").hidden=!1,Rt("#first").focus(),Rt("#first").select()}),location.hostname==="localhost"&&new URLSearchParams(location.search).has("test")&&Object.assign(window,{book:e,tickOnce:(L=.05)=>{e.set(h()),e.sim(L),u(e.u)}})}async function $0(i){let e=document.createElement("canvas");e.width=1080,e.height=1350;let t=e.getContext("2d");t.fillStyle=t.createPattern(tl(),"repeat"),t.fillRect(0,0,1080,1350);let n=qr(!0),s=el(i),r=930/n.width,a=r*150;t.save(),t.translate(75,215),t.shadowColor="rgb(20 0 0 / .6)",t.shadowBlur=40,t.shadowOffsetY=18,t.drawImage(n,0,0,n.width*r,n.height*r),t.restore(),t.drawImage(s,75+(Fn.x-.95)*a,215+(Fn.base-2.62)*a,s.width*r,s.height*r),t.textAlign="center",t.fillStyle=$.gold,t.font="104px Chonburi, serif",t.fillText("Christmasified",540,145),t.fillStyle=$.cream,t.font="46px Chonburi, serif",t.fillText("Saturday 26 December, 5 to 8 PM",540,1190),t.fillText("Tribal Brew Daily, Mysuru",540,1258);let o=await new Promise(h=>e.toBlob(h,"image/jpeg",.92)),l=new File([o],"christmasified.jpg",{type:"image/jpeg"});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[l]}))try{await navigator.share({files:[l]});return}catch(h){if(h.name==="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(o),c.download="christmasified.jpg",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),5e3)}Z0().catch(i=>{console.warn("The 3D book could not start, showing the printed version.",i),Yr.classList.remove("book3d","book-ready")});})();
