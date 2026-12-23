(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ch=0,Ul=1,hh=2;var Si=1,uh=2,Vs=3,ri=0,jt=1,Xt=2,Gi=0,Hs=1,Ws=2,Dl=3,Fl=4,dh=5;var ki=100,fh=101,ph=102,mh=103,gh=104,_h=200,xh=201,vh=202,yh=203,Ol=204,Bl=205,Mh=206,Sh=207,bh=208,Th=209,Ah=210,wh=211,Eh=212,Rh=213,Ch=214,xa=0,va=1,ya=2,xs=3,Ma=4,Sa=5,ba=6,Ta=7,zl=0,Ph=1,Ih=2,_n=0,Gl=1,kl=2,Vl=3,ja=4,Hl=5,Wl=6,Xl=7;var ql=300,Vi=301,Xs=302,eo=303,to=304,Ui=1e3,zn=1001,Aa=1002,Ot=1003,Lh=1004;var Er=1005;var Qt=1006,no=1007;var ai=1008;var ln=1009,Yl=1010,Jl=1011,qs=1012,io=1013,Ln=1014,Mn=1015,Nn=1016,so=1017,ro=1018,Hi=1020,Zl=35902,$l=35899,Kl=1021,Ql=1022,Un=1023,ti=1026,oi=1027,ao=1028,oo=1029,bi=1030,lo=1031;var co=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,_o=37496,xo=37488,vo=37489,Lr=37490,yo=37491,Mo=37808,So=37809,bo=37810,To=37811,Ao=37812,wo=37813,Eo=37814,Ro=37815,Co=37816,Po=37817,Io=37818,Lo=37819,No=37820,Uo=37821,Do=36492,Fo=36494,Oo=36495,Bo=36283,zo=36284,Nr=36285,Go=36286;var hr=2300,wa=2301,ma=2302,Tl=2303,Al=2400,wl=2401,El=2402;var Nh=3200;var ko=0,Uh=1,li="",Vt="srgb",ur="srgb-linear",dr="linear",ot="srgb";var ga=7680;var Dh=519,Fh=512,Oh=513,Bh=514,jl=515,zh=516,Gh=517,ec=518,tc=519,kh=35044;var nc="300 es",vn=2e3,vs=2001;function Qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=ys("canvas");return i.style.display="block",i}var Pc={},Ms=null;function ic(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Hh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Hh(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){i=Hh(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function or(...i){let e=i.join(" ");e in Pc||(Pc[e]=!0,De(...i))}function Wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xh={[xa]:xa,[ya]:ba,[Ma]:Ma,[xs]:Sa,[va]:va,[ba]:ya,[Ta]:Ta,[Sa]:xs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Ea=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function ed(i,e){return(i%e+e)%e}function el(i,e,t){return(1-t)*i+t*e}function qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(i,e){if(e.constructor===Float32Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nd(i,e){if(e.constructor===Float32Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],x=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==u||h!==x){let g=l*d+c*u+h*x+f*M;g<0&&(d=-d,u=-u,x=-x,M=-M,g=-g);let m=1-o;if(g<.9995){let T=Math.acos(g),E=Math.sin(T);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E,l=l*m+d*o,c=c*m+u*o,h=h*m+x*o,f=f*m+M*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+x*o,f=f*m+M*o;let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],x=r[a+3];return e[t]=o*x+h*f+l*u-c*d,e[t+1]=l*x+h*d+c*f-o*u,e[t+2]=c*x+h*u+o*d-l*f,e[t+3]=h*x-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f-d*u*x;break;case"YXZ":this._x=d*h*f+c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f+d*u*x;break;case"ZXY":this._x=d*h*f-c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f-d*u*x;break;case"ZYX":this._x=d*h*f-c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f+d*u*x;break;case"YZX":this._x=d*h*f+c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f-d*u*x;break;case"XZY":this._x=d*h*f-c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f+d*u*x;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new G,Ic=new an,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],x=n[8],M=s[0],g=s[3],m=s[6],T=s[1],E=s[4],y=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*M+o*T+l*A,r[3]=a*g+o*E+l*b,r[6]=a*m+o*y+l*_,r[1]=c*M+h*T+f*A,r[4]=c*g+h*E+f*b,r[7]=c*m+h*y+f*_,r[2]=d*M+u*T+x*A,r[5]=d*g+u*E+x*b,r[8]=d*m+u*y+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,x=t*f+n*d+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=f*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=u*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new Be,Lc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:Lc,fromXYZ:Nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Lc,fromXYZ:Nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var Ke=id();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=ys("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sd=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var rd=0,sl=new G,Zt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Qt,a=ai,o=Un,l=ln,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Ur(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=ql;Zt.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],x=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(u+1)/2,A=(m+1)/2,b=(h+d)/4,_=(f+M)/4,S=(x+g)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=S/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(f-M)/T,this.z=(d-h)/T,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,x,M,g)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,x,M,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=x,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,x=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+x*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=x+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,x=c*h,M=c*f;t[0]=d+M*o,t[4]=x*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-x,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,x=c*h,M=c*f;t[0]=d-M*o,t[4]=-a*f,t[8]=x+u*o,t[1]=u+x*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,x=o*h,M=o*f;t[0]=l*h,t[4]=x*c-u,t[8]=d*c+M,t[1]=l*f,t[5]=M*c+d,t[9]=u*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,x=o*l,M=o*c;t[0]=l*h,t[4]=M-d*f,t[8]=x*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+x,t[10]=d-M*f}else if(e.order==="XZY"){let d=a*l,u=a*c,x=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+M,t[5]=a*h,t[9]=u*f-x,t[2]=x*f-u,t[6]=o*h,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ad,e,od)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),di.crossVectors(n,dn),di.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),di.crossVectors(n,dn)),di.normalize(),qr.crossVectors(dn,di),s[0]=di.x,s[4]=qr.x,s[8]=dn.x,s[1]=di.y,s[5]=qr.y,s[9]=dn.y,s[2]=di.z,s[6]=qr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],x=n[2],M=n[6],g=n[10],m=n[14],T=n[3],E=n[7],y=n[11],A=n[15],b=s[0],_=s[4],S=s[8],O=s[12],L=s[1],C=s[5],N=s[9],H=s[13],P=s[2],V=s[6],Y=s[10],W=s[14],oe=s[3],X=s[7],te=s[11],ie=s[15];return r[0]=a*b+o*L+l*P+c*oe,r[4]=a*_+o*C+l*V+c*X,r[8]=a*S+o*N+l*Y+c*te,r[12]=a*O+o*H+l*W+c*ie,r[1]=h*b+f*L+d*P+u*oe,r[5]=h*_+f*C+d*V+u*X,r[9]=h*S+f*N+d*Y+u*te,r[13]=h*O+f*H+d*W+u*ie,r[2]=x*b+M*L+g*P+m*oe,r[6]=x*_+M*C+g*V+m*X,r[10]=x*S+M*N+g*Y+m*te,r[14]=x*O+M*H+g*W+m*ie,r[3]=T*b+E*L+y*P+A*oe,r[7]=T*_+E*C+y*V+A*X,r[11]=T*S+E*N+y*Y+A*te,r[15]=T*O+E*H+y*W+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],x=e[3],M=e[7],g=e[11],m=e[15],T=l*u-c*d,E=o*u-c*f,y=o*d-l*f,A=a*u-c*h,b=a*d-l*h,_=a*f-o*h;return t*(M*T-g*E+m*y)-n*(x*T-g*A+m*b)+s*(x*E-M*A+m*_)-r*(x*y-M*b+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],x=e[12],M=e[13],g=e[14],m=e[15],T=t*o-n*a,E=t*l-s*a,y=t*c-r*a,A=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*M-f*x,O=h*g-d*x,L=h*m-u*x,C=f*g-d*M,N=f*m-u*M,H=d*m-u*g,P=T*H-E*N+y*C+A*L-b*O+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(o*H-l*N+c*C)*V,e[1]=(s*N-n*H-r*C)*V,e[2]=(M*_-g*b+m*A)*V,e[3]=(d*b-f*_-u*A)*V,e[4]=(l*L-a*H-c*O)*V,e[5]=(t*H-s*L+r*O)*V,e[6]=(g*y-x*_-m*E)*V,e[7]=(h*_-d*y+u*E)*V,e[8]=(a*N-o*L+c*S)*V,e[9]=(n*L-t*N-r*S)*V,e[10]=(x*b-M*y+m*T)*V,e[11]=(f*y-h*b-u*T)*V,e[12]=(o*O-a*C-l*S)*V,e[13]=(t*C-n*O+s*S)*V,e[14]=(M*E-x*A-g*T)*V,e[15]=(h*A-f*E+d*T)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,x=r*f,M=a*h,g=a*f,m=o*f,T=l*c,E=l*h,y=l*f,A=n.x,b=n.y,_=n.z;return s[0]=(1-(M+m))*A,s[1]=(u+y)*A,s[2]=(x-E)*A,s[3]=0,s[4]=(u-y)*b,s[5]=(1-(d+m))*b,s[6]=(g+T)*b,s[7]=0,s[8]=(x+E)*_,s[9]=(g-T)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,f=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===vn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===vs)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===vn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===vs)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new G,En=new et,ad=new G(0,0,0),od=new G(1,1,1),di=new G,qr=new G,dn=new G,Uc=new et,Dc=new an,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ld=0,Fc=new G,ss=new an,Zn=new et,Yr=new G,tr=new G,cd=new G,hd=new an,Oc=new G(1,0,0),Bc=new G(0,1,0),zc=new G(0,0,1),Gc={type:"added"},ud={type:"removed"},rs={type:"childadded",child:null},rl={type:"childremoved",child:null},Wt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new mn,n=new an,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Be}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(Bc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Fc.copy(e).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(Bc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(tr,Yr,this.up):Zn.lookAt(Yr,tr,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Zn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),rs.child=e,this.dispatchEvent(rs),rs.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ud),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wt.DEFAULT_UP=new G(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,x=.005;c.inputState.pinching&&d>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=ed(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ke.workingToColorSpace(Yt.copy(this),e),Math.round(Je(Yt.r*255,0,255))*65536+Math.round(Je(Yt.g*255,0,255))*256+Math.round(Je(Yt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Vt){Ke.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Jr);let n=el(fi.h,Jr.h,t),s=el(fi.s,Jr.s,t),r=el(fi.l,Jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new We;We.NAMES=Yh;var As=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new G,$n=new G,ol=new G,Kn=new G,as=new G,os=new G,kc=new G,ll=new G,cl=new G,hl=new G,ul=new _t,dl=new _t,fl=new _t,_i=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),$n.subVectors(n,t),ol.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot($n),l=Rn.dot(ol),c=$n.dot($n),h=$n.dot(ol),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-u-x,x,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),$n.subVectors(e,t),Rn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),ll.subVectors(e,n);let l=as.dot(ll),c=os.dot(ll);if(l<=0&&c<=0)return t.copy(n);cl.subVectors(e,s);let h=as.dot(cl),f=os.dot(cl);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);hl.subVectors(e,r);let u=as.dot(hl),x=os.dot(hl);if(x>=0&&u<=x)return t.copy(r);let M=u*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(os,o);let g=h*x-u*f;if(g<=0&&f-h>=0&&u-x>=0)return kc.subVectors(r,s),o=(f-h)/(f-h+(u-x)),t.copy(s).addScaledVector(kc,o);let m=1/(g+M+d);return a=M*m,o=d*m,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),$r.subVectors(this.max,nr),ls.subVectors(e.a,nr),cs.subVectors(e.b,nr),hs.subVectors(e.c,nr),pi.subVectors(cs,ls),mi.subVectors(hs,cs),Pi.subVectors(ls,hs);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Pi.z,Pi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Pi.z,0,-Pi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Pi.y,Pi.x,0];return!pl(t,ls,cs,hs,$r)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,ls,cs,hs,$r))?!1:(Kr.crossVectors(pi,mi),t=[Kr.x,Kr.y,Kr.z],pl(t,ls,cs,hs,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new G,new G,new G,new G,new G,new G,new G,new G],Cn=new G,Zr=new kn,ls=new G,cs=new G,hs=new G,pi=new G,mi=new G,Pi=new G,nr=new G,$r=new G,Kr=new G,Ii=new G;function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Et=new G,Qr=new Re,fd=0,Jt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.array)}};var pr=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mr=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pd=new kn,ir=new G,ml=new G,ni=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ml)),this.expandByPoint(ir.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},md=0,xn=new et,gl=new Wt,us=new G,fn=new kn,sr=new kn,Ft=new G,Bt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?mr:pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(fn.min,sr.min),fn.expandByPoint(Ft),Ft.addVectors(fn.max,sr.max),fn.expandByPoint(Ft)):(fn.expandByPoint(sr.min),fn.expandByPoint(sr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ft.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Ft.add(us)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new G,l[O]=new G;let h=new G,f=new G,d=new G,u=new Re,x=new Re,M=new Re,g=new G,m=new G;function T(O,L,C){c[O]=c[L]=c[C]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),u.fromBufferAttribute(r,O),x.fromBufferAttribute(r,L),M.fromBufferAttribute(r,C),f.sub(h),d.sub(h),x.sub(u),M.sub(u);let N=1/(x.x*M.y-M.x*x.y);isFinite(N)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(d,-x.y).multiplyScalar(N),m.copy(d).multiplyScalar(x.x).addScaledVector(f,-M.x).multiplyScalar(N),o[O].add(g),o[L].add(g),o[C].add(g),l[O].add(m),l[L].add(m),l[C].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,L=E.length;O<L;++O){let C=E[O],N=C.start,H=C.count;for(let P=N,V=N+H;P<V;P+=3)T(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new G,A=new G,b=new G,_=new G;function S(O){b.fromBufferAttribute(s,O),_.copy(b);let L=o[O];y.copy(L),y.sub(b.multiplyScalar(b.dot(L))).normalize(),A.crossVectors(_,L);let N=A.dot(l[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,N)}for(let O=0,L=n.count;O<L;++O)c[O]&&S(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let d=0,u=e.count;d<u;d+=3){let x=e.getX(d+0),M=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,x=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*h;for(let m=0;m<h;m++)d[x++]=c[u++]}return new Jt(d,h,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new G,gd=new G,_d=new Be,Pn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_l.subVectors(n,t).cross(gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_d.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xd=0,ii=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Hs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Bl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new G,xl=new G,jr=new G,ea=new G,Es=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xl.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=ea.dot(this.direction),l=-ea.dot(jr),c=ea.lengthSq(),h=Math.abs(1-a*a),f,d,u,x;if(h>0)if(f=a*l-o,d=a*o-l,x=r*h,f>=0)if(d>=-x)if(d<=x){let M=1/h;f*=M,d*=M,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xl).addScaledVector(jr,d),u}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,x=t.x-a.x,M=t.y-a.y,g=t.z-a.z,m=n.x-a.x,T=n.y-a.y,E=n.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,S,O,L,C,N,H,P,V,Y,W,oe;if(y>=A&&y>=b?(O=l,N=f,V=x,oe=m,l>=0?(_=c,S=h,L=d,C=u,H=M,P=g,Y=T,W=E):(_=h,S=c,L=u,C=d,H=g,P=M,Y=E,W=T)):A>=b?(O=c,N=d,V=M,oe=T,c>=0?(_=h,S=l,L=u,C=f,H=g,P=x,Y=E,W=m):(_=l,S=h,L=f,C=u,H=x,P=g,Y=m,W=E)):(O=h,N=u,V=g,oe=E,h>=0?(_=l,S=c,L=f,C=d,H=x,P=M,Y=m,W=T):(_=c,S=l,L=d,C=f,H=M,P=x,Y=T,W=m)),O===0)return null;let X=_/O,te=S/O,ie=1/O,Ee=L-X*N,Ne=C-te*N,K=H-X*V,_e=P-te*V,Ae=Y-X*oe,xe=W-te*oe,Se=Ae*_e-xe*K,ye=Ee*xe-Ne*Ae,ke=K*Ne-_e*Ee;if(s){if(Se<0||ye<0||ke<0)return null}else if((Se<0||ye<0||ke<0)&&(Se>0||ye>0||ke>0))return null;let Ue=Se+ye+ke;if(Ue===0)return null;let it=ie*(Se*N+ye*V+ke*oe);return(Ue>0?it<0:it>0)?null:this.at(it/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vc=new et,Li=new Es,ta=new ni,Hc=new G,na=new G,ia=new G,sa=new G,vl=new G,ra=new G,Wc=new G,aa=new G,je=class extends Wt{constructor(e=new Bt,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(vl.fromBufferAttribute(f,e),a?ra.addScaledVector(vl,h):ra.addScaledVector(vl.sub(t),h))}t.add(ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(ta.containsPoint(Li.origin)===!1&&(Li.intersectSphere(ta,Hc)===null||Li.origin.distanceToSquared(Hc)>(e.far-e.near)**2))&&(Vc.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=d.length;x<M;x++){let g=d[x],m=a[g.materialIndex],T=Math.max(g.start,u.start),E=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=T,A=E;y<A;y+=3){let b=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=oa(this,m,e,n,c,h,f,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let g=x,m=M;g<m;g+=3){let T=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);s=oa(this,a,e,n,c,h,f,T,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=d.length;x<M;x++){let g=d[x],m=a[g.materialIndex],T=Math.max(g.start,u.start),E=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=T,A=E;y<A;y+=3){let b=y,_=y+1,S=y+2;s=oa(this,m,e,n,c,h,f,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let g=x,m=M;g<m;g+=3){let T=g,E=g+1,y=g+2;s=oa(this,a,e,n,c,h,f,T,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function vd(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ri,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(aa);return c<t.near||c>t.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let h=vd(i,e,t,n,na,ia,sa,Wc);if(h){let f=new G;_i.getBarycoord(Wc,na,ia,sa,f),s&&(h.uv=_i.getInterpolatedAttribute(s,o,l,c,f,new Re)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,l,c,f,new Re)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,l,c,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};_i.getNormal(na,ia,sa,d.normal),h.face=d,h.barycoord=f}return h}var gr=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,h=Ot,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new et,Xc=new et,la=[],qc=new kn,yd=new et,rr=new je,ar=new ni,Fi=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),qc.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),ar.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Xc.multiplyMatrices(n,ds),rr.matrixWorld=Xc,rr.raycast(e,la);for(let a=0,o=la.length;a<o;a++){let l=la[a];l.instanceId=r,l.object=this,t.push(l)}la.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,ao,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ni=new ni,Md=new Re(.5,.5),ca=new G,xi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],x=r[8],M=r[9],g=r[10],m=r[11],T=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,m-x,A-T).normalize(),s[1].setComponents(c+a,u+h,m+x,A+T).normalize(),s[2].setComponents(c+o,u+f,m+M,A+E).normalize(),s[3].setComponents(c-o,u-f,m-M,A-E).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,u-d,m-g,A-y).normalize();else if(s[4].setComponents(c-l,u-d,m-g,A-y).normalize(),t===vn)s[5].setComponents(c+l,u+d,m+g,A+y).normalize();else if(t===vs)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=Md.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yc=new et,Ia=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Oi=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jc=new et,Rl=new Es,ha=new ni,ua=new G,Rs=class extends Wt{constructor(e=new Bt,t=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Jc.copy(s).invert(),Rl.copy(e.ray).applyMatrix4(Jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let x=d,M=u;x<M;x++){let g=c.getX(x);ua.fromBufferAttribute(f,g),Zc(ua,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let x=d,M=u;x<M;x++)ua.fromBufferAttribute(f,x),Zc(ua,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zc(i,e,t,n,s,r,a){let o=Rl.distanceSqToPoint(i);if(o<t){let l=new G;Rl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xr=class extends Zt{constructor(e=[],t=Vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Zt{constructor(e,t,n=Ln,s,r,a,o=Ot,l=Ot,c,h=ti,f=1){if(h!==ti&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends si{constructor(e,t=Ln,n=Vi,s,r,a=Ot,o=Ot,l,c=ti){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},In=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function x(M,g,m,T,E,y,A,b,_,S,O){let L=y/_,C=A/S,N=y/2,H=A/2,P=b/2,V=_+1,Y=S+1,W=0,oe=0,X=new G;for(let te=0;te<Y;te++){let ie=te*C-H;for(let Ee=0;Ee<V;Ee++){let Ne=Ee*L-N;X[M]=Ne*T,X[g]=ie*E,X[m]=P,c.push(X.x,X.y,X.z),X[M]=0,X[g]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),f.push(Ee/_),f.push(1-te/S),W+=1}}for(let te=0;te<S;te++)for(let ie=0;ie<_;ie++){let Ee=d+ie+V*te,Ne=d+ie+V*(te+1),K=d+(ie+1)+V*(te+1),_e=d+(ie+1)+V*te;l.push(Ee,Ne,_e),l.push(Ne,K,_e),oe+=6}o.addGroup(u,oe,O),u+=oe,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vn=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],x=0,M=[],g=n/2,m=0;T(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(u,2));function T(){let y=new G,A=new G,b=0,_=(t-e)/n;for(let S=0;S<=r;S++){let O=[],L=S/r,C=L*(t-e)+e;for(let N=0;N<=s;N++){let H=N/s,P=H*l+o,V=Math.sin(P),Y=Math.cos(P);A.x=C*V,A.y=-L*n+g,A.z=C*Y,f.push(A.x,A.y,A.z),y.set(V,_,Y).normalize(),d.push(y.x,y.y,y.z),u.push(H,1-L),O.push(x++)}M.push(O)}for(let S=0;S<s;S++)for(let O=0;O<r;O++){let L=M[O][S],C=M[O+1][S],N=M[O+1][S+1],H=M[O][S+1];(e>0||O!==0)&&(h.push(L,C,H),b+=3),(t>0||O!==r-1)&&(h.push(C,N,H),b+=3)}c.addGroup(m,b,0),m+=b}function E(y){let A=x,b=new Re,_=new G,S=0,O=y===!0?e:t,L=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*L,0),d.push(0,L,0),u.push(.5,.5),x++;let C=x;for(let N=0;N<=s;N++){let P=N/s*l+o,V=Math.cos(P),Y=Math.sin(P);_.x=O*Y,_.y=g*L,_.z=O*V,f.push(_.x,_.y,_.z),d.push(0,L,0),b.x=V*.5+.5,b.y=Y*.5*L+.5,u.push(b.x,b.y),x++}for(let N=0;N<s;N++){let H=A+N,P=C+N;y===!0?h.push(P,P+1,H):h.push(P+1,P,H),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new et;for(let u=0;u<=e;u++){let x=u/e;s[u]=this.getTangentAt(x,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Je(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Je(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},La=class extends Mr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var $c=new G,Kc=new G,yl=new rc,Ml=new rc,Sl=new rc,Bi=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),c=Kc);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$c),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),u),M=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),yl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,x,M,g),Ml.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,x,M,g),Sl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,x,M,g)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ml.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Sl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(yl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sd(i,e){let t=1-i;return t*t*e}function bd(i,e){return 2*(1-i)*i*e}function Td(i,e){return i*i*e}function lr(i,e,t,n){return Sd(i,e)+bd(i,t)+Td(i,n)}function Ad(i,e){let t=1-i;return t*t*t*e}function wd(i,e){let t=1-i;return 3*t*t*i*e}function Ed(i,e){return 3*(1-i)*i*i*e}function Rd(i,e){return i*i*i*e}function cr(i,e,t,n,s){return Ad(i,e)+wd(i,t)+Ed(i,n)+Rd(i,s)}var Na=class extends yn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends yn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y),cr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends yn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends yn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends yn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends yn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y),lr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Qc(o,l.x,c.x,h.x,f.x),Qc(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Cd=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Bi,CubicBezierCurve:Na,CubicBezierCurve3:Ua,EllipseCurve:Mr,LineCurve:Da,LineCurve3:Fa,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Sr,SplineCurve:Ba});var Ps=class i extends Bt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new G,d=new Re,u=new G,x=new G,M=new G,g=0,m=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,u.x=m*1,u.y=-g,u.z=m*0,M.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:g=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),l.push(u.x,u.y,u.z),M.copy(x)}for(let T=0;T<=t;T++){let E=n+T*h*s,y=Math.sin(E),A=Math.cos(E);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*y,f.y=e[b].y,f.z=e[b].x*A,a.push(f.x,f.y,f.z),d.x=T/t,d.y=b/(e.length-1),o.push(d.x,d.y);let _=l[3*b+0]*y,S=l[3*b+1],O=l[3*b+0]*A;c.push(_,S,O)}}for(let T=0;T<t;T++)for(let E=0;E<e.length-1;E++){let y=E+T*e.length,A=y,b=y+e.length,_=y+e.length+1,S=y+1;r.push(A,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var on=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],x=[],M=[],g=[];for(let m=0;m<h;m++){let T=m*d-a;for(let E=0;E<c;E++){let y=E*f-r;x.push(y,-T,0),M.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let E=T+c*m,y=T+c*(m+1),A=T+1+c*(m+1),b=T+1+c*m;u.push(E,y,b),u.push(y,A,b)}this.setIndex(u),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(M,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new G,d=new G,u=[],x=[],M=[],g=[];for(let m=0;m<=n;m++){let T=[],E=m/n,y=a+E*o,A=e*Math.cos(y),b=Math.sqrt(e*e-A*A),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let O=S/t,L=s+O*r;f.x=-b*Math.cos(L),f.y=A,f.z=b*Math.sin(L),x.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),g.push(O+_,1-E),T.push(c++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let E=h[m][T+1],y=h[m][T],A=h[m+1][T],b=h[m+1][T+1];(m!==0||a>0)&&u.push(E,y,b),(m!==n-1||l<Math.PI)&&u.push(y,A,b)}this.setIndex(u),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(M,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ls=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new G,u=new G,x=new G;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let m=0;m<=s;m++){let T=m/s*r;u.x=(e+t*Math.cos(g))*Math.cos(T),u.y=(e+t*Math.cos(g))*Math.sin(T),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),d.x=e*Math.cos(T),d.y=e*Math.sin(T),x.subVectors(u,d).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let m=(s+1)*M+g-1,T=(s+1)*(M-1)+g-1,E=(s+1)*(M-1)+g,y=(s+1)*M+g;l.push(m,T,y),l.push(T,E,y)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ns=class i extends Bt{constructor(e=new Sr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Re,h=new G,f=[],d=[],u=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(u,2));function M(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),T(),m()}function g(E){h=e.getPointAt(E/t,h);let y=a.normals[E],A=a.binormals[E];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,S=Math.sin(_),O=-Math.cos(_);l.x=O*y.x+S*A.x,l.y=O*y.y+S*A.y,l.z=O*y.z+S*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let A=(s+1)*(E-1)+(y-1),b=(s+1)*E+(y-1),_=(s+1)*E+y,S=(s+1)*(E-1)+y;x.push(A,b,S),x.push(b,_,S)}}function T(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Cd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(jc(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function jc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Jh={clone:Wi,merge:$t},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},za=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Us=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:r=e,o=2*t-n;break;case El:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wl:a=e,l=2*n-t;break;case El:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,x=(n-t)/(s-t),M=x*x,g=M*x,m=-d*g+2*d*M-d*x,T=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*x+1,E=(-1-u)*g+(1.5+u)*M+.5*x,y=u*g-u*M;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+T*a[c+A]+E*a[l+A]+y*a[f+A];return r}},Ha=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Wa=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xa=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-t)/(s-t),M=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*x;return r}let d=o*2,u=e-1;for(let x=0;x!==o;++x){let M=a[c+x],g=a[l+x],m=u*d+x*2,T=f[m],E=f[m+1],y=e*d+x*2,A=h[y],b=h[y+1],_=Ud(n,t,T,A,s);r[x]=Zh(_,M,E,b,g)}return r}};function Zh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Nd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ud(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Zh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Nd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),da(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;da(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;da(this.settings)&&(th(this.settings.inTangents,e),th(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ju(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let x=0;x!==n;++x){let M=t[f+x];if(M!==t[d+x]||M!==t[u+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function th(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=wa;var yi=class extends gn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=hr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="number";var Ja=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},br=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends gn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=hr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="vector";var _a={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(nh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!nh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $a=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],x=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$h=new $a,Ds=class{constructor(e){this.manager=e!==void 0?e:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,Ka=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_a.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ps.get(a);f===void 0&&(f=[],ps.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ys("img");function l(){h(),t&&t(this);let f=ps.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),_a.remove(`image:${e}`);let d=ps.get(this)||[];for(let u=0;u<d.length;u++){let x=d[u];x.onError&&x.onError(f)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var zi=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new Ka(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fs=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Os=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bl=new et,ih=new G,sh=new G,Tr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fa=new G,pa=new an,Bn=new G,Ar=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fa,pa,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fa,pa,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gi=new G,rh=new Re,ah=new Re,Ht=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cl=class extends Tr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},Bs=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wr=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends Tr{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Pl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ms=-90,gs=1,Gs=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Ht(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Ht(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Qa=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",Dd=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",Fd="[^"+oc.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",lc),Bd=/(WCOD+)?/.source.replace("WCOD",Fd),zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),kd=new RegExp("^"+Od+Bd+zd+Gd+"$"),Vd=["material","materials","bones","map"],Il=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dd,"")}static parseTrackName(e){let t=kd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Il;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W0=new Float32Array(1);var oh=new et,ks=class{constructor(e,t,n=0,s=1/0){this.ray=new Es(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(e,t=!0,n=[]){return Ll(e,this,n,t),n.sort(lh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ll(e[s],this,n,t);return n.sort(lh),n}};function lh(i,e){return i.distance-e.distance}function Ll(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ll(r[a],e,t,!0)}}var Nl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function cc(i,e,t,n){let s=Hd(n);switch(t){case Kl:return i*e;case ao:return i*e/s.components*s.byteLength;case oo:return i*e/s.components*s.byteLength;case bi:return i*e*2/s.components*s.byteLength;case lo:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case co:return i*e*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:case po:return Math.max(i,16)*Math.max(e,8)/4;case ho:case fo:return Math.max(i,8)*Math.max(e,8)/2;case mo:case go:case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case Lr:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nr:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(i){switch(i){case ln:case Yl:return{byteLength:1,components:1};case qs:case Jl:case Nn:return{byteLength:2,components:1};case so:case ro:return{byteLength:2,components:4};case Ln:case io:case Mn:return{byteLength:4,components:1};case Zl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,x)=>u.start-x.start);let d=0;for(let u=1;u<f.length;u++){let x=f[d],M=f[u];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,f[d]=M)}f.length=d+1;for(let u=0,x=f.length;u<x;u++){let M=f[u];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gf=`#define PI 3.141592653589793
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
} // validated`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Wf=`uniform sampler2D dfgLUT;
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform float backgroundBlurriness;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,pm=`#define PHONG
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
}`,mm=`#define PHONG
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
}`,gm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,vm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:qd,alphahash_pars_fragment:Yd,alphamap_fragment:Jd,alphamap_pars_fragment:Zd,alphatest_fragment:$d,alphatest_pars_fragment:Kd,aomap_fragment:Qd,aomap_pars_fragment:jd,batching_pars_vertex:ef,batching_vertex:tf,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,defaultnormal_vertex:_f,displacementmap_pars_vertex:xf,displacementmap_vertex:vf,emissivemap_fragment:yf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:Tf,envmap_common_pars_fragment:Af,envmap_pars_fragment:wf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:Cf,fog_pars_vertex:Pf,fog_fragment:If,fog_pars_fragment:Lf,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Uf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:Gf,lights_phong_fragment:kf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,lightprobes_pars_fragment:Jf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:Qf,map_fragment:jf,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:yp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:bp,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Ip,skinbase_vertex:Lp,skinning_pars_vertex:Np,skinning_vertex:Up,skinnormal_vertex:Dp,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Gp,transmission_pars_fragment:kp,uv_pars_fragment:Vp,uv_pars_vertex:Hp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:qp,background_frag:Yp,backgroundCube_vert:Jp,backgroundCube_frag:Zp,cube_vert:$p,cube_frag:Kp,depth_vert:Qp,depth_frag:jp,distance_vert:em,distance_frag:tm,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:hm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:vm,points_vert:ym,points_frag:Mm,shadow_vert:Sm,shadow_frag:bm,sprite_vert:Tm,sprite_frag:Am},be={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Xn={basic:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:$t([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:$t([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new We(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:$t([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:$t([be.points,be.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:$t([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:$t([be.common,be.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:$t([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:$t([be.sprite,be.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:$t([be.common,be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:$t([be.lights,be.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Xn.physical={uniforms:$t([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Vo={r:0,b:0,g:0},wm=new et,vu=new Be;vu.set(-1,0,0,0,1,0,0,0,1);function Em(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let y=T.backgroundBlurriness>0;E=e.get(E,y)}return E}function x(T){let E=!1,y=u(T);y===null?g(a,o):y&&y.isColor&&(g(y,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,E){let y=u(E);y&&y.isCubeTexture?(c===void 0&&(c=new je(new In(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Wi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vu),c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,(h!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new je(new on(2,2),new Hn({name:"BackgroundMaterial",uniforms:Wi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function g(T,E){T.getRGB(Vo,ac(i)),t.buffers.color.setClear(Vo.r,Vo.g,Vo.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,g(a,o)},render:x,addToRenderList:M,dispose:m}}function Rm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(C,N,H,P,V){let Y=!1,W=f(C,P,H,N);r!==W&&(r=W,c(r.object)),Y=u(C,P,H,V),Y&&x(C,P,H,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(C,N,H,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,N,H,P){let V=P.wireframe===!0,Y=n[N.id];Y===void 0&&(Y={},n[N.id]=Y);let W=C.isInstancedMesh===!0?C.id:0,oe=Y[W];oe===void 0&&(oe={},Y[W]=oe);let X=oe[H.id];X===void 0&&(X={},oe[H.id]=X);let te=X[V];return te===void 0&&(te=d(l()),X[V]=te),te}function d(C){let N=[],H=[],P=[];for(let V=0;V<t;V++)N[V]=0,H[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:P,object:C,attributes:{},index:null}}function u(C,N,H,P){let V=r.attributes,Y=N.attributes,W=0,oe=H.getAttributes();for(let X in oe)if(oe[X].location>=0){let ie=V[X],Ee=Y[X];if(Ee===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),ie===void 0||ie.attribute!==Ee||Ee&&ie.data!==Ee.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function x(C,N,H,P){let V={},Y=N.attributes,W=0,oe=H.getAttributes();for(let X in oe)if(oe[X].location>=0){let ie=Y[X];ie===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));let Ee={};Ee.attribute=ie,ie&&ie.data&&(Ee.data=ie.data),V[X]=Ee,W++}r.attributes=V,r.attributesNum=W,r.index=P}function M(){let C=r.newAttributes;for(let N=0,H=C.length;N<H;N++)C[N]=0}function g(C){m(C,0)}function m(C,N){let H=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;H[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),V[C]!==N&&(i.vertexAttribDivisor(C,N),V[C]=N)}function T(){let C=r.newAttributes,N=r.enabledAttributes;for(let H=0,P=N.length;H<P;H++)N[H]!==C[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function E(C,N,H,P,V,Y,W){W===!0?i.vertexAttribIPointer(C,N,H,V,Y):i.vertexAttribPointer(C,N,H,P,V,Y)}function y(C,N,H,P){M();let V=P.attributes,Y=H.getAttributes(),W=N.defaultAttributeValues;for(let oe in Y){let X=Y[oe];if(X.location>=0){let te=V[oe];if(te===void 0&&(oe==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),oe==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),te!==void 0){let ie=te.normalized,Ee=te.itemSize,Ne=e.get(te);if(Ne===void 0)continue;let K=Ne.buffer,_e=Ne.type,Ae=Ne.bytesPerElement,xe=_e===i.INT||_e===i.UNSIGNED_INT||te.gpuType===io;if(te.isInterleavedBufferAttribute){let Se=te.data,ye=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ke=te.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue,Se.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ue=0;Ue<X.locationSize;Ue++)E(X.location+Ue,Ee/X.locationSize,_e,ie,ye*Ae,(ke+Ee/X.locationSize*Ue)*Ae,xe)}else{if(te.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)m(X.location+Se,te.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<X.locationSize;Se++)g(X.location+Se);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Se=0;Se<X.locationSize;Se++)E(X.location+Se,Ee/X.locationSize,_e,ie,Ee*Ae,Ee/X.locationSize*Se*Ae,xe)}}else if(W!==void 0){let ie=W[oe];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(X.location,ie);break;case 3:i.vertexAttrib3fv(X.location,ie);break;case 4:i.vertexAttrib4fv(X.location,ie);break;default:i.vertexAttrib1fv(X.location,ie)}}}}T()}function A(){O();for(let C in n){let N=n[C];for(let H in N){let P=N[H];for(let V in P){let Y=P[V];for(let W in Y)h(Y[W].object),delete Y[W];delete P[V]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let H in N){let P=N[H];for(let V in P){let Y=P[V];for(let W in Y)h(Y[W].object),delete Y[W];delete P[V]}}delete n[C.id]}function _(C){for(let N in n){let H=n[N];for(let P in H){let V=H[P];if(V[C.id]===void 0)continue;let Y=V[C.id];for(let W in Y)h(Y[W].object),delete Y[W];delete V[C.id]}}}function S(C){for(let N in n){let H=n[N],P=C.isInstancedMesh===!0?C.id:0,V=H[P];if(V!==void 0){for(let Y in V){let W=V[Y];for(let oe in W)h(W[oe].object),delete W[oe];delete V[Y]}delete H[P],Object.keys(H).length===0&&delete n[N]}}}function O(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:T}}function Cm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Un&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ln&&_!==Mn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:b}}function Im(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let T=r?0:n,E=T*4,y=m.clippingState||null;l.value=y,y=h(x,d,E,u);for(let A=0;A!==E;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,x){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,x!==!0||g===null){let m=u+M*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,y=u;E!==M;++E,y+=4)a.copy(f[E]).applyMatrix4(T,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var Or=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Gi});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Qt),new Gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kh=256,Lm=3,Nm=20,yu=256,Mu=16,Um=3,Dm=new G,Fm=new We,Wo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new je(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,x=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Fm));let g=new Gs(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=x,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kh,qh(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===Xs?this._setSize(e.image.length===0?Kh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qh(e,!1,!1),n=Math.log2(e)-Lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vi||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Om(),this._integrationMaterial=Bm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Um)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Qh(i,e,t){return new Or(i,{minFilter:ai,generateMipmaps:e,type:Nn,colorSpace:ur,depthBuffer:t})}function zr(i,e,t){return new Hn({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:jt,blending:Gi,depthTest:!1,depthWrite:!1})}function Om(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yu}u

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
	`)}function Bm(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mu}},`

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
	`)}function zm(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nm}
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
	`)}function jh(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===eo||u===to)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let M=new Or(x.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,x=u===eo||u===to,M=u===Vi||u===Xs;if(x||M){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Wo(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return x&&T&&T.height>0||M&&T&&l(T)?(n===null&&(n=new Wo(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,u){return u===eo?d.mapping=Vi:u===to&&(d.mapping=Xs),d}function l(d){let u=0,x=6;for(let M=0;M<x;M++)d[M]!==void 0&&u++;return u===x}function c(d){let u=d.target;u.removeEventListener("dispose",c);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function Vm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(x){let M=x.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function f(x){let M=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let T=M!==null?M.array.length:g.array.length/3-1,E=g.count>=65535?mr:pr,y=new E(Math.ceil(T/3)*6,1),A=y.array;if(M!==null){let _=M.array;m=M.version;for(let S=0,O=0;S<T;S+=3){let L=_[S+0],C=_[S+1],N=_[S+2];A[O++]=L,A[O++]=C,A[O++]=C,A[O++]=N,A[O++]=N,A[O++]=L}}else{m=g.version;for(let _=0,S=0;_<T;_+=3){let O=_+0,L=_+1,C=_+2;A[S++]=O,A[S++]=L,A[S++]=L,A[S++]=C,A[S++]=C,A[S++]=O}}y.version=m;let b=r.get(x);b&&e.remove(b),r.set(x,y)}function d(x){let M=r.get(x);if(M){let g=x.index;g!==null&&M.version<g.version&&f(x)}else f(x);return r.get(x)}function u(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Hm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let M=0;for(let g=0;g<u;g++)M+=d[g];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let O=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;u===!0&&(E=1),x===!0&&(E=2),M===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*A*4*f),_=new fr(b,y,A,f);_.type=Mn,_.needsUpdate=!0;let S=E*4;for(let L=0;L<f;L++){let C=g[L],N=m[L],H=T[L],P=y*A*4*L;for(let V=0;V<C.count;V++){let Y=V*S;u===!0&&(s.fromBufferAttribute(C,V),b[P+Y+0]=s.x,b[P+Y+1]=s.y,b[P+Y+2]=s.z,b[P+Y+3]=0),x===!0&&(s.fromBufferAttribute(N,V),b[P+Y+4]=s.x,b[P+Y+5]=s.y,b[P+Y+6]=s.z,b[P+Y+7]=0),M===!0&&(s.fromBufferAttribute(H,V),b[P+Y+8]=s.x,b[P+Y+9]=s.y,b[P+Y+10]=s.z,b[P+Y+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Re(y,A)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let x=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function qm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ym={[Gl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function Jm(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Bt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let f=new za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,f),u=new wr(-1,1,1,-1,0,1),x=null,M=null,g=!1,m,T=null,E=[],y=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),l!==null&&l.setSize(A,b);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(A,b)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let b=a.width,_=a.height;E.length>0&&o===null&&(o=new pn(b,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(b,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(O=>O.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new si(b,_),r===!0&&(c.format=oi,c.type=Hi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let O=0;O<E.length;O++){let L=E[O];L.setSize&&L.setSize(b,_),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,b){if(g||A.toneMapping===_n&&E.length===0)return!1;if(T=b,b!==null){let _=b.width,S=b.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=_n,!0},this.hasRenderPass=function(){return y},this.end=function(A,b){A.toneMapping=m,g=!0;let _=a,S=o;for(let O=0;O<E.length;O++){let L=E[O];L.enabled!==!1&&(L.render(A,S,_,b),L.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(x!==A.outputColorSpace||M!==A.toneMapping){x=A.outputColorSpace,M=A.toneMapping,f.defines={},Ke.getTransfer(x)===ot&&(f.defines.SRGB_TRANSFER="");let O=Ym[M];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(T),A.render(d,u),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Su=new Zt,bu=new si(1,1),Tu=new vr(1),Au=new fr,wu=new Pa,Eu=new xr,tu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),Ct(t,n)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;su.set(n),i.uniformMatrix3fv(this.addr,!1,su),Ct(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),Ct(t,n)}}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function qo(i){return i.version===0&&(i.compareFunction=tc,i.needsUpdate=!0),i}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qo(bu):r=Su,t.setTexture2D(e||r,s)}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qo(Tu):r=Eu,t.setTextureCube(e||r,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Au,s)}function pg(i){switch(i){case 5126:return Zm;case 35664:return $m;case 35665:return Km;case 35666:return Qm;case 35674:return jm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(i,e){i.uniform1fv(this.addr,e)}function gg(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function _g(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function xg(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function vg(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yg(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mg(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function bg(i,e){i.uniform2iv(this.addr,e)}function Tg(i,e){i.uniform3iv(this.addr,e)}function Ag(i,e){i.uniform4iv(this.addr,e)}function wg(i,e){i.uniform1uiv(this.addr,e)}function Eg(i,e){i.uniform2uiv(this.addr,e)}function Rg(i,e){i.uniform3uiv(this.addr,e)}function Cg(i,e){i.uniform4uiv(this.addr,e)}function Pg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qo(bu):a=Su;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ig(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wu,r[a])}function Lg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qo(Tu):a=Eu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Au,r[a])}function Ug(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return vg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return wg;case 36294:return Eg;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ng}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}},fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function au(i,e){i.seq.push(e),i.map[e.id]=e}function Dg(i,e,t){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),a=hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){au(t,c===void 0?new dc(o,i,e):new fc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new pc(o),au(t,f)),t=f}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Dg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ou(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fg=37297,Og=0;function Bg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lu=new Be;function zg(i){Ke._getMatrix(lu,Ke.workingColorSpace,i);let e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case dr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bg(i.getShaderSource(e),o)}else return r}function Gg(i,e){let t=zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kg={[Gl]:"Linear",[kl]:"Reinhard",[Vl]:"Cineon",[ja]:"ACESFilmic",[Wl]:"AgX",[Xl]:"Neutral",[Hl]:"Custom"};function Vg(i,e){let t=kg[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new G;function Hg(){Ke.getLuminanceCoefficients(Ho);let i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Xg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fr(i){return i!==""}function hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(Yg,Jg)}function Jg(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mc(t)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(Zg,$g)}function $g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Kg={[Si]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return Kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jg={[Xs]:"ENVMAP_MODE_REFRACTION"};function e0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t0={[zl]:"ENVMAP_BLENDING_MULTIPLY",[Ph]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function n0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t0[i.combine]||"ENVMAP_BLENDING_NONE"}function i0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e0(t),f=n0(t),d=Wg(t),u=Xg(r),x=s.createProgram(),M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Fr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(M=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),g=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?qe.tonemapping_pars_fragment:"",t.toneMapping!==_n?Vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Gg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=mc(a),a=hu(a,t),a=uu(a,t),o=mc(o),o=hu(o,t),o=uu(o,t),a=du(a),o=du(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=m+M+a,E=m+g+o,y=ou(s,s.VERTEX_SHADER,T),A=ou(s,s.FRAGMENT_SHADER,E);s.attachShader(x,y),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(L){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(A)||"",P=C.trim(),V=N.trim(),Y=H.trim(),W=!0,oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,A);else{let X=cu(s,y,"vertex"),te=cu(s,A,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+X+`
`+te)}else P!==""?De("WebGLProgram: Program Info Log:",P):(V===""||Y==="")&&(oe=!1);oe&&(L.diagnostics={runnable:W,programLog:P,vertexShader:{log:V,prefix:M},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(y),s.deleteShader(A),_=new Ys(s,x),S=qg(s,x)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,Fg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=A,this}var s0=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _c(e),t.set(e,n)),n}},_c=class{constructor(e){this.id=s0++,this.code=e,this.usedTimes=0}};function r0(i){return i===bi||i===Lr||i===Nr}function a0(i,e,t,n,s,r){let a=new bs,o=new gc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,O,L,C,N){let H=L.fog,P=C.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||V,Y),oe=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ie=te!==void 0?te.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Ne,K,_e,Ae;if(oe){let Me=Xn[oe];Ne=Me.vertexShader,K=Me.fragmentShader}else{Ne=_.vertexShader,K=_.fragmentShader;let Me=o.getVertexShaderStage(_),tt=o.getFragmentShaderStage(_);o.update(_,Me,tt),_e=Me.id,Ae=tt.id}let xe=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),ye=C.isInstancedMesh===!0,ke=C.isBatchedMesh===!0,Ue=!!_.map,it=!!_.matcap,at=!!W,Xe=at&&W.isPMREMTexture===!0,St=!!_.aoMap,xt=!!_.lightMap,zt=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,hn=!!_.displacementMap,bt=!!_.emissiveMap,tn=!!_.metalnessMap,Tt=!!_.roughnessMap,nn=_.anisotropy>0,z=_.clearcoat>0,Gt=_.diffuseRoughness>0,ut=_.dispersion>0,ct=_.retroreflectivity>0,ge=_.iridescence>0,yt=_.sheen>0,Le=_.transmission>0,Oe=nn&&!!_.anisotropyMap,w=z&&!!_.clearcoatMap,v=z&&!!_.clearcoatNormalMap,k=z&&!!_.clearcoatRoughnessMap,se=Gt&&!!_.diffuseRoughnessMap,ee=ge&&!!_.iridescenceMap,de=ge&&!!_.iridescenceThicknessMap,ue=yt&&!!_.sheenColorMap,J=yt&&!!_.sheenRoughnessMap,Z=!!_.specularMap,pe=!!_.specularColorMap,I=!!_.specularIntensityMap,$=Le&&!!_.transmissionMap,q=Le&&!!_.thicknessMap,me=!!_.gradientMap,le=!!_.alphaMap,fe=_.alphaTest>0,Ce=!!_.alphaHash,Ge=!!_.extensions,re=_n;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ie=Xe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ze={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:K,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:Ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:ke,batchingColor:ke&&C._colorsTexture!==null,instancing:ye,instancingColor:ye&&C.instanceColor!==null,instancingMorph:ye&&C.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:it,envMap:at,envMapMode:at&&W.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ie.length-1:null,envMapSize:Xe?Ie[0].width:null,aoMap:St,lightMap:xt,bumpMap:zt,normalMap:pt,displacementMap:hn,emissiveMap:bt,normalMapObjectSpace:pt&&_.normalMapType===Uh,normalMapTangentSpace:pt&&_.normalMapType===ko,packedNormalMap:pt&&_.normalMapType===ko&&r0(_.normalMap.format),metalnessMap:tn,roughnessMap:Tt,anisotropy:nn,anisotropyMap:Oe,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Gt,diffuseRoughnessMap:se,dispersion:ut,retroreflection:ct,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:yt,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:Z,specularColorMap:pe,specularIntensityMap:I,transmission:Le,transmissionMap:$,thicknessMap:q,gradientMap:me,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Ce,combine:_.combine,mapUv:Ue&&u(_.map.channel),aoMapUv:St&&u(_.aoMap.channel),lightMapUv:xt&&u(_.lightMap.channel),bumpMapUv:zt&&u(_.bumpMap.channel),normalMapUv:pt&&u(_.normalMap.channel),displacementMapUv:hn&&u(_.displacementMap.channel),emissiveMapUv:bt&&u(_.emissiveMap.channel),metalnessMapUv:tn&&u(_.metalnessMap.channel),roughnessMapUv:Tt&&u(_.roughnessMap.channel),anisotropyMapUv:Oe&&u(_.anisotropyMap.channel),clearcoatMapUv:w&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(_.sheenRoughnessMap.channel),specularMapUv:Z&&u(_.specularMap.channel),specularColorMapUv:pe&&u(_.specularColorMap.channel),specularIntensityMapUv:I&&u(_.specularIntensityMap.channel),transmissionMapUv:$&&u(_.transmissionMap.channel),thicknessMapUv:q&&u(_.thicknessMap.channel),alphaMapUv:le&&u(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pt||nn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ue||le),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:bt&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&_.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)S.push(O),S.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function T(_){let S=d[_.type],O;if(S){let L=Xn[S];O=Jh.clone(L.uniforms)}else O=_.uniforms;return O}function E(_,S){let O=h.get(S);return O!==void 0?++O.usedTimes:(O=new i0(i,S,_,s),c.push(O),h.set(S,O)),O}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:T,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function o0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,x,M,g,m){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:u,material:x,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:m},i[e]=T):(T.id=d.id,T.object=d,T.geometry=u,T.material=x,T.materialVariant=a(d),T.groupOrder=M,T.renderOrder=d.renderOrder,T.z=g,T.group=m),e++,T}function l(d,u,x,M,g,m,T){T.reversedDepth===!0&&(g=-g);let E=o(d,u,x,M,g,m);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(d,u,x,M,g,m){let T=o(d,u,x,M,g,m);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):t.unshift(T)}function h(d,u){t.length>1&&t.sort(d||l0),n.length>1&&n.sort(u||pu),s.length>1&&s.sort(u||pu)}function f(){for(let d=e,u=i.length;d<u;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function c0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new mu,i.set(n,[a])):s>=r.length?(a=new mu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function h0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new We};break;case"SpotLight":t={position:new G,direction:new G,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function u0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var d0=0;function f0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p0(i){let e=new h0,t=u0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new et,a=new et;function o(c){let h=0,f=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,x=0,M=0,g=0,m=0,T=0,E=0,y=0,A=0,b=0,_=0,S=0,O=0,L=0;c.sort(f0);for(let N=0,H=c.length;N<H;N++){let P=c[N],V=P.color,Y=P.intensity,W=P.distance,oe=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bi?oe=P.shadow.map.texture:oe=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*Y,f+=V.g*Y,d+=V.b*Y;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],Y);L++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[x]=ie,n.sunShadowMap[x]=oe;let Ee=te.getViewportCount();for(let Ne=0;Ne<Ee;Ne++)n.sunShadowMatrix[M+Ne]=te.getMatrix(Ne),n.sunShadowCascade[M+Ne]=te._cascadeData[Ne];M+=Ee,x++}n.sun[u]=X,u++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=oe,n.directionalShadowMatrix[g]=P.shadow.matrix,A++}n.directional[g]=X,g++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(V).multiplyScalar(Y),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[T]=X;let te=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,te.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[T]=te.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.spotShadow[T]=ie,n.spotShadowMap[T]=oe,_++}T++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(V).multiplyScalar(Y),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=X,E++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=oe,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=X,m++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(Y),X.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[y]=X,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==T||C.rectAreaLength!==E||C.hemiLength!==y||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==L)&&(n.sun.length=u,n.directional.length=g,n.spot.length=T,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,C.sunLength=u,C.directionalLength=g,C.pointLength=m,C.spotLength=T,C.rectAreaLength=E,C.hemiLength=y,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=L,n.version=d0++)}function l(c,h){let f=0,d=0,u=0,x=0,M=0,g=0,m=h.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let y=c[T];if(y.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(y.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function gu(i){let e=new p0(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gu(i),e.set(s,[o])):r>=a.length?(o=new gu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`,x0=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],v0=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],_u=new et,Dr=new G,uc=new G;function y0(i,e,t){let n=new xi,s=new Re,r=new Re,a=new _t,o=new Ga,l=new ka,c={},h=t.maxTextureSize,f={[ri]:jt,[jt]:ri,[Xt]:Xt},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new je(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Si;let m=this.type;this.render=function(b,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===uh&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Si);let O=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=m!==this.type;H&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=b.length;P<V;P++){let Y=b[P],W=Y.shadow;if(W===void 0){De("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let oe=W.getFrameExtents();s.multiply(oe),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||H===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Vs){if(Y.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pn(s.x,s.y,{format:bi,type:Nn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new si(s.x,s.y,Mn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=ti,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ot,W.map.depthTexture.magFilter=Ot}else Y.isPointLight?(W.map=new Or(s.x),W.map.depthTexture=new vr(s.x,Ln)):(W.map=new pn(s.x,s.y),W.map.depthTexture=new si(s.x,s.y,Ln)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=ti,this.type===Si?(W.map.depthTexture.compareFunction=X?ec:jl,W.map.depthTexture.minFilter=Qt,W.map.depthTexture.magFilter=Qt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ot,W.map.depthTexture.magFilter=Ot);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,S);let ie=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Ee=0;Ee<te;Ee++){let Ne=W.getCamera(Ee);if(Y.isPointLight){let K=W.camera,_e=W.matrix,Ae=Y.distance||K.far;Ae!==K.far&&(K.far=Ae,K.updateProjectionMatrix()),Dr.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Dr),uc.copy(K.position),uc.add(x0[Ee]),K.up.copy(v0[Ee]),K.lookAt(uc),K.updateMatrixWorld(),_e.makeTranslation(-Dr.x,-Dr.y,-Dr.z),_u.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(_u,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(W.map),i.clear());let K=W.getViewport(Ee);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=W.getFrustum(Ee),y(_,S,Ne,Y,ie,this.type)}W.isPointLightShadow!==!0&&this.type===Vs&&T(W,S),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(O,L,C)};function T(b,_){let S=e.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:bi,type:Nn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,M,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,u,M,null)}function E(b,_,S,O){let L=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)L=C;else if(L=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=L.uuid,H=_.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let V=P[H];V===void 0&&(V=L.clone(),P[H]=V,_.addEventListener("dispose",A)),L=V}if(L.visible=_.visible,L.wireframe=_.wireframe,O===Vs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:f[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=i.properties.get(L);N.light=S}return L}function y(b,_,S,O,L,C){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Vs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=e.update(b),V=b.material;if(Array.isArray(V)){let Y=P.groups;for(let W=0,oe=Y.length;W<oe;W++){let X=Y[W],te=V[X.materialIndex];if(te&&te.visible){let ie=E(b,te,O,C);b.onBeforeShadow(i,b,_,S,P,ie,X),i.renderBufferDirect(S,null,P,ie,b,X),b.onAfterShadow(i,b,_,S,P,ie,X)}}}else if(V.visible){let Y=E(b,V,O,C);b.onBeforeShadow(i,b,_,S,P,Y,null),i.renderBufferDirect(S,null,P,Y,b,null),b.onAfterShadow(i,b,_,S,P,Y,null)}}let H=b.children;for(let P=0,V=H.length;P<V;P++)y(H[P],_,S,O,L,C)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let O=c[S],L=b.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function M0(i,e){function t(){let I=!1,$=new _t,q=null,me=new _t(0,0,0,0);return{setMask:function(le){q!==le&&!I&&(i.colorMask(le,le,le,le),q=le)},setLocked:function(le){I=le},setClear:function(le,fe,Ce,Ge,re){re===!0&&(le*=Ge,fe*=Ge,Ce*=Ge),$.set(le,fe,Ce,Ge),me.equals($)===!1&&(i.clearColor(le,fe,Ce,Ge),me.copy($))},reset:function(){I=!1,q=null,me.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,q=null,me=null,le=null;return{setReversed:function(fe){if($!==fe){let Ce=e.get("EXT_clip_control");fe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),$=fe;let Ge=le;le=null,this.setClear(Ge)}},getReversed:function(){return $},setTest:function(fe){fe?Se(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(fe){q!==fe&&!I&&(i.depthMask(fe),q=fe)},setFunc:function(fe){if($&&(fe=Xh[fe]),me!==fe){switch(fe){case xa:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=fe}},setLocked:function(fe){I=fe},setClear:function(fe){le!==fe&&(le=fe,$&&(fe=1-fe),i.clearDepth(fe))},reset:function(){I=!1,q=null,me=null,le=null,$=!1}}}function s(){let I=!1,$=null,q=null,me=null,le=null,fe=null,Ce=null,Ge=null,re=null;return{setTest:function(Ie){I||(Ie?Se(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ie){$!==Ie&&!I&&(i.stencilMask(Ie),$=Ie)},setFunc:function(Ie,ze,Me){(q!==Ie||me!==ze||le!==Me)&&(i.stencilFunc(Ie,ze,Me),q=Ie,me=ze,le=Me)},setOp:function(Ie,ze,Me){(fe!==Ie||Ce!==ze||Ge!==Me)&&(i.stencilOp(Ie,ze,Me),fe=Ie,Ce=ze,Ge=Me)},setLocked:function(Ie){I=Ie},setClear:function(Ie){re!==Ie&&(i.clearStencil(Ie),re=Ie)},reset:function(){I=!1,$=null,q=null,me=null,le=null,fe=null,Ce=null,Ge=null,re=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,x=[],M=null,g=!1,m=null,T=null,E=null,y=null,A=null,b=null,_=null,S=new We(0,0,0),O=0,L=!1,C=null,N=null,H=null,P=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,oe=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=oe>=1):X.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=oe>=2);let te=null,ie={},Ee=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),K=new _t().fromArray(Ee),_e=new _t().fromArray(Ne);function Ae(I,$,q,me){let le=new Uint8Array(4),fe=i.createTexture();i.bindTexture(I,fe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<q;Ce++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D($+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return fe}let xe={};xe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(xs),zt(!1),pt(Ul),Se(i.CULL_FACE),St(Gi);function Se(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ye(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ke(I,$){return d[I]!==$?(i.bindFramebuffer(I,$),d[I]=$,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ue(I,$){let q=x,me=!1;if(I){q=u.get($),q===void 0&&(q=[],u.set($,q));let le=I.textures;if(q.length!==le.length||q[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ce=le.length;fe<Ce;fe++)q[fe]=i.COLOR_ATTACHMENT0+fe;q.length=le.length,me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,me=!0);me&&i.drawBuffers(q)}function it(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let at={[ki]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};at[mh]=i.MIN,at[gh]=i.MAX;let Xe={[_h]:i.ZERO,[xh]:i.ONE,[vh]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[Mh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[Sh]:i.ONE_MINUS_DST_ALPHA,[wh]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function St(I,$,q,me,le,fe,Ce,Ge,re,Ie){if(I===Gi){g===!0&&(ye(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),I!==dh){if(I!==m||Ie!==L){if((T!==ki||A!==ki)&&(i.blendEquation(i.FUNC_ADD),T=ki,A=ki),Ie)switch(I){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",I);break}else switch(I){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I);break}E=null,y=null,b=null,_=null,S.set(0,0,0),O=0,m=I,L=Ie}return}le=le||$,fe=fe||q,Ce=Ce||me,($!==T||le!==A)&&(i.blendEquationSeparate(at[$],at[le]),T=$,A=le),(q!==E||me!==y||fe!==b||Ce!==_)&&(i.blendFuncSeparate(Xe[q],Xe[me],Xe[fe],Xe[Ce]),E=q,y=me,b=fe,_=Ce),(Ge.equals(S)===!1||re!==O)&&(i.blendColor(Ge.r,Ge.g,Ge.b,re),S.copy(Ge),O=re),m=I,L=!1}function xt(I,$){I.side===Xt?ye(i.CULL_FACE):Se(i.CULL_FACE);let q=I.side===jt;$&&(q=!q),zt(q),I.blending===Hs&&I.transparent===!1?St(Gi):St(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function pt(I){I!==ch?(Se(i.CULL_FACE),I!==N&&(I===Ul?i.cullFace(i.BACK):I===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),N=I}function hn(I){I!==H&&(W&&i.lineWidth(I),H=I)}function bt(I,$,q){I?(Se(i.POLYGON_OFFSET_FILL),(P!==$||V!==q)&&(P=$,V=q,a.getReversed()&&($=-$,q=-q),i.polygonOffset($,q))):ye(i.POLYGON_OFFSET_FILL)}function tn(I){I?Se(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Tt(I){I===void 0&&(I=i.TEXTURE0+Y-1),te!==I&&(i.activeTexture(I),te=I)}function nn(I,$,q){q===void 0&&(te===null?q=i.TEXTURE0+Y-1:q=te);let me=ie[q];me===void 0&&(me={type:void 0,texture:void 0},ie[q]=me),(me.type!==I||me.texture!==$)&&(te!==q&&(i.activeTexture(q),te=q),i.bindTexture(I,$||xe[I]),me.type=I,me.texture=$)}function z(){let I=ie[te];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ct(){try{i.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ge(){try{i.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Oe(){try{i.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function k(){try{i.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function se(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ee(I,$){f[I]!==$&&(i.pixelStorei(I,$),f[I]=$)}function de(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function ue(I){_e.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),_e.copy(I))}function J(I,$){let q=c.get($);q===void 0&&(q=new WeakMap,c.set($,q));let me=q.get(I);me===void 0&&(me=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,me,me),q.set(I,me))}function Z(I,$,q){let le=c.get($).get(I);l[le]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,q),l[le]=q)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,ie={},d={},l={},u=new WeakMap,x=[],M=null,g=!1,m=null,T=null,E=null,y=null,A=null,b=null,_=null,S=new We(0,0,0),O=0,L=!1,C=null,N=null,H=null,P=null,V=null,K.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:ye,bindFramebuffer:ke,drawBuffers:Ue,useProgram:it,setBlending:St,setMaterial:xt,setFlipSided:zt,setCullFace:pt,setLineWidth:hn,setPolygonOffset:bt,setScissorTest:tn,activeTexture:Tt,bindTexture:nn,unbindTexture:z,compressedTexImage2D:Gt,compressedTexImage3D:ut,texImage2D:v,texImage3D:k,pixelStorei:ee,getParameter:se,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Oe,texStorage3D:w,texSubImage2D:ct,texSubImage3D:ge,compressedTexSubImage2D:yt,compressedTexSubImage3D:Le,scissor:de,viewport:ue,reset:pe}}function S0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f=new Set,d,u=new WeakMap,x=new Set,M=new FinalizationRegistry(w=>x.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return g?new OffscreenCanvas(w,v):ys("canvas")}function T(w,v,k){let se=1,ee=Oe(w);if((ee.width>k||ee.height>k)&&(se=k/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(se*ee.width),ue=Math.floor(se*ee.height);d===void 0&&(d=m(de,ue));let J=v?m(de,ue):d;return J.width=de,J.height=ue,J.getContext("2d").drawImage(w,0,0,de,ue),De("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+ue+")."),J}else return"data"in w&&De("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function E(w){return w.generateMipmaps}function y(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,v,k,se,ee,de=!1){if(w!==null){if(i[w]!==void 0)return i[w];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;se&&(ue=e.get("EXT_texture_norm16"),ue||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),k===i.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),v===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),k===i.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),k===i.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let Z=de?dr:Ke.getTransfer(ee);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Z===ot?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),k===i.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(w,v){let k;return w?v===null||v===Ln||v===Hi?k=i.DEPTH24_STENCIL8:v===Mn?k=i.DEPTH32F_STENCIL8:v===qs&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ln||v===Hi?k=i.DEPTH_COMPONENT24:v===Mn?k=i.DEPTH_COMPONENT32F:v===qs&&(k=i.DEPTH_COMPONENT16),k}function S(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ot&&w.minFilter!==Qt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function O(w){let v=new WeakRef(w);n.get(w).__ref=v,x.add(v),M.register(w,v,v)}function L(w){let v=n.get(w).__ref;v!==void 0&&(x.delete(v),M.unregister(v))}function C(w){H(w.target)}function N(w){P(w.target)}function H(w){w.removeEventListener("dispose",C),L(w),Y(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function P(w){w.removeEventListener("dispose",N),L(w),oe(w)}function V(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):H(v))}x.clear(),f.clear()}function Y(w){let v=n.get(w);if(v.__webglInit===void 0)return;let k=w.source,se=u.get(k);if(se){let ee=se[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(w),Object.keys(se).length===0&&u.delete(k)}n.remove(w)}function W(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let k=w.source,se=u.get(k);delete se[v.__cacheKey],a.memory.textures--}function oe(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&H(k),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let de=0;de<v.__webglFramebuffer[ee].length;de++)i.deleteFramebuffer(v.__webglFramebuffer[ee][de]);else i.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[ee]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=w.textures;for(let ee=0,de=se.length;ee<de;ee++){let ue=n.get(se[ee]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(se[ee])}n.remove(w)}let X=0;function te(){X=0}function ie(){return X}function Ee(w){X=w}function Ne(){let w=X;return w>=s.maxTextures&&De("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function K(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function _e(w,v){let k=n.get(w);if(w.isVideoTexture&&yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let se=w.image;if(se===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(k,w,v);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function Ae(w,v){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){xt(k,w,v);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function xe(w,v){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){xt(k,w,v);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function Se(w,v){let k=n.get(w);if(w.version>0&&k.__version!==w.version){zt(k,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let ye={[Ui]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Aa]:i.MIRRORED_REPEAT},ke={[Ot]:i.NEAREST,[Lh]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Ue={[Fh]:i.NEVER,[tc]:i.ALWAYS,[Oh]:i.LESS,[jl]:i.LEQUAL,[Bh]:i.EQUAL,[ec]:i.GEQUAL,[zh]:i.GREATER,[Gh]:i.NOTEQUAL};function it(w,v){if(v.type===Mn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Qt||v.magFilter===no||v.magFilter===Er||v.magFilter===ai||v.minFilter===Qt||v.minFilter===no||v.minFilter===Er||v.minFilter===ai)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ye[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ye[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ye[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ke[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ke[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ot||v.minFilter!==Er&&v.minFilter!==ai||v.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function at(w,v){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C),O(v));let se=v.source,ee=u.get(se);ee===void 0&&(ee={},u.set(se,ee));let de=K(v);if(de!==w.__cacheKey){ee[de]===void 0&&(ee[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[de].usedTimes++;let ue=ee[w.__cacheKey];ue!==void 0&&(ee[w.__cacheKey].usedTimes--,ue.usedTimes===0&&W(v)),w.__cacheKey=de,w.__webglTexture=ee[de].texture}return k}function Xe(w,v,k){return Math.floor(Math.floor(w/k)/v)}function St(w,v,k,se){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,se,v.data);else{de.sort((I,$)=>I.start-$.start);let ue=0;for(let I=1;I<de.length;I++){let $=de[ue],q=de[I],me=$.start+$.count,le=Xe(q.start,v.width,4),fe=Xe($.start,v.width,4);q.start<=me+1&&le===fe&&Xe(q.start+q.count-1,v.width,4)===le?$.count=Math.max($.count,q.start+q.count-$.start):(++ue,de[ue]=q)}de.length=ue+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,$=de.length;I<$;I++){let q=de[I],me=Math.floor(q.start/4),le=Math.ceil(q.count/4),fe=me%v.width,Ce=Math.floor(me/v.width),Ge=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,fe,Ce,Ge,re,k,se,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function xt(w,v,k){let se=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=i.TEXTURE_3D);let ee=at(w,v),de=v.source;t.bindTexture(se,w.__webglTexture,i.TEXTURE0+k);let ue=n.get(de);if(de.version!==ue.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let re=Ke.getPrimaries(Ke.workingColorSpace),Ie=v.colorSpace===li?null:Ke.getPrimaries(v.colorSpace),ze=v.colorSpace===li||re===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=T(v.image,!1,s.maxTextureSize);Z=Le(v,Z);let pe=r.convert(v.format,v.colorSpace),I=r.convert(v.type),$=b(v.internalFormat,pe,I,v.normalized,v.colorSpace,v.isVideoTexture);it(se,v);let q,me=v.mipmaps,le=v.isVideoTexture!==!0,fe=ue.__version===void 0||ee===!0,Ce=de.dataReady,Ge=S(v,Z);if(v.isDepthTexture)$=_(v.format===oi,v.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,pe,I,null));else if(v.isDataTexture)if(me.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,Ge,$,me[0].width,me[0].height);for(let re=0,Ie=me.length;re<Ie;re++)q=me[re],le?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,pe,I,q.data):t.texImage2D(i.TEXTURE_2D,re,$,q.width,q.height,0,pe,I,q.data);v.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,Ge,$,Z.width,Z.height),Ce&&St(v,Z,pe,I)):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,pe,I,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,$,me[0].width,me[0].height,Z.depth);for(let re=0,Ie=me.length;re<Ie;re++)if(q=me[re],v.format!==Un)if(pe!==null)if(le){if(Ce)if(v.layerUpdates.size>0){let ze=cc(q.width,q.height,v.format,v.type);for(let Me of v.layerUpdates){let tt=q.data.subarray(Me*ze/q.data.BYTES_PER_ELEMENT,(Me+1)*ze/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Me,q.width,q.height,1,pe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,Z.depth,pe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,$,q.width,q.height,Z.depth,0,q.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,Z.depth,pe,I,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,$,q.width,q.height,Z.depth,0,pe,I,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,Ge,$,me[0].width,me[0].height);for(let re=0,Ie=me.length;re<Ie;re++)q=me[re],v.format!==Un?pe!==null?le?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,pe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,re,$,q.width,q.height,0,q.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,pe,I,q.data):t.texImage2D(i.TEXTURE_2D,re,$,q.width,q.height,0,pe,I,q.data)}else if(v.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,$,Z.width,Z.height,Z.depth),Ce)if(v.layerUpdates.size>0){let re=cc(Z.width,Z.height,v.format,v.type);for(let Ie of v.layerUpdates){let ze=Z.data.subarray(Ie*re/Z.data.BYTES_PER_ELEMENT,(Ie+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,Z.width,Z.height,1,pe,I,ze)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,pe,I,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,pe,I,Z.data);else if(v.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,Ge,$,Z.width,Z.height,Z.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,pe,I,Z.data)):t.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,pe,I,Z.data);else if(v.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,Ge,$,Z.width,Z.height);else{let re=Z.width,Ie=Z.height;for(let ze=0;ze<Ge;ze++)t.texImage2D(i.TEXTURE_2D,ze,$,re,Ie,0,pe,I,null),re>>=1,Ie>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),f.add(v),re.onpaint=Ie=>{let ze=Ie.changedElements;for(let Me of f)ze.includes(Me.image)&&(Me.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let ze=i.RGBA,Me=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ze,Me,tt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&fe){let re=Oe(me[0]);t.texStorage2D(i.TEXTURE_2D,Ge,$,re.width,re.height)}for(let re=0,Ie=me.length;re<Ie;re++)q=me[re],le?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,pe,I,q):t.texImage2D(i.TEXTURE_2D,re,$,pe,I,q);v.generateMipmaps=!1}else if(le){if(fe){let re=Oe(Z);t.texStorage2D(i.TEXTURE_2D,Ge,$,re.width,re.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,I,Z)}else t.texImage2D(i.TEXTURE_2D,0,$,pe,I,Z);E(v)&&v.mipmapsAutoUpdate===!0&&y(se),ue.__version=de.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function zt(w,v,k){if(v.image.length!==6)return;let se=at(w,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let de=n.get(ee);if(ee.version!==de.__version||se===!0){t.activeTexture(i.TEXTURE0+k);let ue=Ke.getPrimaries(Ke.workingColorSpace),J=v.colorSpace===li?null:Ke.getPrimaries(v.colorSpace),Z=v.colorSpace===li||ue===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let pe=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,$=[];for(let Me=0;Me<6;Me++)!pe&&!I?$[Me]=T(v.image[Me],!0,s.maxCubemapSize):$[Me]=I?v.image[Me].image:v.image[Me],$[Me]=Le(v,$[Me]);let q=$[0],me=r.convert(v.format,v.colorSpace),le=r.convert(v.type),fe=b(v.internalFormat,me,le,v.normalized,v.colorSpace),Ce=v.isVideoTexture!==!0,Ge=de.__version===void 0||se===!0,re=ee.dataReady,Ie=S(v,q);it(i.TEXTURE_CUBE_MAP,v);let ze;if(v.isDepthTexture){if(fe=_(v.format===oi,v.type),Ge)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,q.width,q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,q.width,q.height,0,me,le,null)}else if(pe){Ce&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,fe,q.width,q.height);for(let Me=0;Me<6;Me++){ze=$[Me].mipmaps;for(let tt=0;tt<ze.length;tt++){let At=ze[tt];v.format!==Un?me!==null?Ce?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,At.width,At.height,me,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,fe,At.width,At.height,0,At.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,At.width,At.height,me,le,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,fe,At.width,At.height,0,me,le,At.data)}}}else{if(ze=v.mipmaps,Ce&&Ge){ze.length>0&&Ie++;let Me=Oe($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,fe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,$[Me].width,$[Me].height,me,le,$[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,$[Me].width,$[Me].height,0,me,le,$[Me].data);for(let tt=0;tt<ze.length;tt++){let Tn=ze[tt].image[Me].image;Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,Tn.width,Tn.height,me,le,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,fe,Tn.width,Tn.height,0,me,le,Tn.data)}}else{Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me,le,$[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,me,le,$[Me]);for(let tt=0;tt<ze.length;tt++){let At=ze[tt];Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,me,le,At.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,fe,me,le,At.image[Me])}}}E(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),de.__version=ee.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function pt(w,v,k,se,ee,de){let ue=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Z=b(k.internalFormat,ue,J,k.normalized,k.colorSpace),pe=n.get(v),I=n.get(k);if(I.__renderTarget=v,!pe.__hasExternalTextures){let $=Math.max(1,v.width>>de),q=Math.max(1,v.height>>de);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,Z,$,q,v.depth,0,ue,J,null):t.texImage2D(ee,de,Z,$,q,0,ue,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,I.__webglTexture,0,ct(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,I.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(w,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let se=v.depthTexture,ee=se&&se.isDepthTexture?se.type:null,de=_(v.stencilBuffer,ee),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(v),de,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(v),de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{let se=v.textures;for(let ee=0;ee<se.length;ee++){let de=se[ee],ue=r.convert(de.format,de.colorSpace),J=r.convert(de.type),Z=b(de.internalFormat,ue,J,de.normalized,de.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(v),Z,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(w,v,k){let se=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(v.depthTexture);ee.__renderTarget=v;let de=se?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),se?Se(v.depthTexture,0):_e(v.depthTexture,0);let ue=ee.__webglTexture,J=ct(v),Z=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,pe=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ti)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Z,ue,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Z,ue,0);else if(v.depthTexture.format===oi)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Z,ue,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(w){let v=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let se=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=se}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)bt(v.__webglFramebuffer[se],w,se);else w.texture.mipmaps.length>0?bt(v.__webglFramebuffer[0],w,0):bt(v.__webglFramebuffer,w,0);else if(k){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=i.createRenderbuffer(),hn(v.__webglDepthbuffer[se],w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),hn(v.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(w,v,k){let se=n.get(w);v!==void 0&&pt(se.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&tn(w)}function nn(w){let v=w.texture,k=n.get(w),se=n.get(v);w.addEventListener("dispose",N),O(w);let ee=w.textures,de=w.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=v.version,a.memory.textures++),de){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[J][Z]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ue)for(let J=0,Z=ee.length;J<Z;J++){let pe=n.get(ee[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ge(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Z=ee[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let pe=r.convert(Z.format,Z.colorSpace),I=r.convert(Z.type),$=b(Z.internalFormat,pe,I,Z.normalized,Z.colorSpace,w.isXRRenderTarget===!0),q=ct(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),it(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)pt(k.__webglFramebuffer[J][Z],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else pt(k.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,Z=ee.length;J<Z;J++){let pe=ee[J],I=n.get(pe),$=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,I.__webglTexture),it($,pe),pt(k.__webglFramebuffer,w,pe,i.COLOR_ATTACHMENT0+J,$,0),E(pe)&&y($)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),it(J,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)pt(k.__webglFramebuffer[Z],w,v,i.COLOR_ATTACHMENT0,J,Z);else pt(k.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,J,0);E(v)?y(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&tn(w)}function z(w){let v=w.textures;for(let k=0,se=v.length;k<se;k++){let ee=v[k];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let de=A(w),ue=n.get(ee).__webglTexture;t.bindTexture(de,ue),y(de),t.unbindTexture()}}}let Gt=[];function ut(w){if(w.samples>0){if(ge(w)===!1){let v=w.textures,k=w.width,se=w.height,ee=i.COLOR_BUFFER_BIT,de=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),J=v.length>1;if(J)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let I=n.get(v[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,k,se,0,0,k,se,ee,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Gt.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let I=n.get(v[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ct(w){return Math.min(s.maxSamples,w.samples)}function ge(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function yt(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Le(w,v){let k=w.colorSpace,se=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==ur&&k!==li&&(Ke.getTransfer(k)===ot?(se!==Un||ee!==ln)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",k)),v}function Oe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Ae,this.setTexture3D=xe,this.setTextureCube=Se,this.rebindTextures=Tt,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ge,this.dispose=V}function b0(i,e){function t(n,s=li){let r,a=Ke.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===so)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===Un)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===ao)return i.RED;if(n===oo)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===lo)return i.RG_INTEGER;if(n===co)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Ir)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===_o||n===xo||n===vo||n===Lr||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mo||n===go)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xo)return r.COMPRESSED_R11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mo||n===So||n===bo||n===To||n===Ao||n===wo||n===Eo||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===No||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Fo||n===Oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===zo||n===Nr||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:T0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,x=null,M=typeof XRWebGLBinding<"u",g=new xc,m={},T=t.getContextAttributes(),E=null,y=null,A=[],b=[],_=new Re,S=null,O=null,L=new Ht;L.viewport=new _t;let C=new Ht;C.viewport=new _t;let N=[L,C],H=new Qa,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _e=A[K];return _e===void 0&&(_e=new Ts,A[K]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(K){let _e=A[K];return _e===void 0&&(_e=new Ts,A[K]=_e),_e.getGripSpace()},this.getHand=function(K){let _e=A[K];return _e===void 0&&(_e=new Ts,A[K]=_e),_e.getHandSpace()};function Y(K){let _e=b.indexOf(K.inputSource);if(_e===-1)return;let Ae=A[_e];Ae!==void 0&&(Ae.update(K.inputSource,K.frame,c||a),Ae.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",oe);for(let K=0;K<A.length;K++){let _e=b[K];_e!==null&&(b[K]=null,A[K].disconnect(_e))}P=null,V=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(E),u=null,d=null,f=null,s=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),O!==null){let K=O.camera;K.fov=O.fov,K.zoom=O.zoom,K.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",oe),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,xe=null,Se=null;T.depth&&(Se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=T.stencil?oi:ti,xe=T.stencil?Hi:Ln);let ye={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pn(d.textureWidth,d.textureHeight,{format:Un,type:ln,depthTexture:new si(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new pn(u.framebufferWidth,u.framebufferHeight,{format:Un,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(K){for(let _e=0;_e<K.removed.length;_e++){let Ae=K.removed[_e],xe=b.indexOf(Ae);xe>=0&&(b[xe]=null,A[xe].disconnect(Ae))}for(let _e=0;_e<K.added.length;_e++){let Ae=K.added[_e],xe=b.indexOf(Ae);if(xe===-1){for(let ye=0;ye<A.length;ye++)if(ye>=b.length){b.push(Ae),xe=ye;break}else if(b[ye]===null){b[ye]=Ae,xe=ye;break}if(xe===-1)break}let Se=A[xe];Se&&Se.connect(Ae)}}function X(K,_e){_e===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_e.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _e=K.near,Ae=K.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),H.near=C.near=L.near=_e,H.far=C.far=L.far=Ae,(P!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,V=H.far),H.layers.mask=K.layers.mask|6,L.layers.mask=H.layers.mask&-5,C.layers.mask=H.layers.mask&-3;let xe=K.parent,Se=H.cameras;X(H,xe);for(let ye=0;ye<Se.length;ye++)X(Se[ye],xe);H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&K.isPerspectiveCamera&&(O={camera:K,fov:K.fov,zoom:K.zoom}),te(K,H,xe)};function te(K,_e,Ae){Ae===null?K.matrix.copy(_e.matrixWorld):(K.matrix.copy(Ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(_e.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_e.projectionMatrix),K.projectionMatrixInverse.copy(_e.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ea*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let ie=null;function Ee(K,_e){if(h=_e.getViewerPose(c||a),x=_e,h!==null){let Ae=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let xe=!1;Ae.length!==H.cameras.length&&(H.cameras.length=0,xe=!0);for(let Ue=0;Ue<Ae.length;Ue++){let it=Ae[Ue],at=null;if(u!==null)at=u.getViewport(it);else{let St=f.getViewSubImage(d,it);at=St.viewport,Ue===0&&(e.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(y))}let Xe=N[Ue];Xe===void 0&&(Xe=new Ht,Xe.layers.enable(Ue),Xe.viewport=new _t,N[Ue]=Xe),Xe.matrix.fromArray(it.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(it.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(at.x,at.y,at.width,at.height),Ue===0&&(H.matrix.copy(Xe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),xe===!0&&H.cameras.push(Xe)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ue=f.getDepthInformation(Ae[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<Ae.length;Ue++){let it=Ae[Ue].camera;if(it){let at=m[it];at||(at=new yr,m[it]=at);let Xe=f.getCameraImage(it);at.sourceTexture=Xe}}}}for(let Ae=0;Ae<A.length;Ae++){let xe=b[Ae],Se=A[Ae];xe!==null&&Se!==void 0&&Se.update(xe,_e,c||a)}ie&&ie(K,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),x=null}let Ne=new xu;Ne.setAnimationLoop(Ee),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},w0=new et,Ru=new Be;Ru.set(-1,0,0,0,1,0,0,0,1);function E0(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ac(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),E=T.envMap,y=T.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ru),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,T){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R0(i,e,t,n){let s={},r={};function a(T,E){let y=E.program;n.uniformBlockBinding(T,y,s[T.id])}function o(T,E){let y=s[T.id];y===void 0&&(x(T),y=l(T),s[T.id]=y,T.addEventListener("dispose",g));let A=E.program;n.updateUBOMapping(T,A);let b=e.render.frame;r[T.id]!==b&&(c(T),r[T.id]=b)}function l(T){let E=i.createBuffer(),y=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(T){let E=s[T.id],y=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let O=0,L=S.length;O<L;O++)h(S[O],b,O,A);else h(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,E,y,A){if(d(T,E,y,A)===!0){let b=T.__offset,_=T.value;if(Array.isArray(_)){let S=0;for(let O=0;O<_.length;O++){let L=_[O],C=M(L,!0);f(L,T.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,T.__data)}}function f(T,E,y){typeof T=="number"||typeof T=="boolean"?E[y]=T:T.isMatrix3?(E[y]=T.elements[0],E[y+1]=T.elements[1],E[y+2]=T.elements[2],E[y+3]=0,E[y+4]=T.elements[3],E[y+5]=T.elements[4],E[y+6]=T.elements[5],E[y+7]=0,E[y+8]=T.elements[6],E[y+9]=T.elements[7],E[y+10]=T.elements[8],E[y+11]=0):ArrayBuffer.isView(T)?E.set(T.subarray(0,E.length-y),y):T.toArray(E,y)}function d(T,E,y,A){let b=T.value,_=E+"_"+y;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let S=A[_],O=!1;for(let L=0;L<b.length;L++)u(b[L],S,L)===!0&&(O=!0);return O}return u(b,A,_)}function u(T,E,y){if(E[y]===void 0)return typeof T=="number"||typeof T=="boolean"?E[y]=T:ArrayBuffer.isView(T)?E[y]=T.slice():E[y]=T.clone(),!0;{let A=E[y];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[y]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function x(T){let E=T.uniforms,y=0,A=16;for(let _=0,S=E.length;_<S;_++){let O=Array.isArray(E[_])?E[_]:[E[_]];for(let L=0,C=O.length;L<C;L++){let N=O[L],H=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(E[_])||Array.isArray(N.value),V=y;for(let W=0,oe=H.length;W<oe;W++){let X=H[W],te=M(X,P),ie=y%A,Ee=ie%te.boundary,Ne=ie+Ee;y+=Ee,Ne!==0&&A-Ne<te.storage&&(y+=A-Ne),W===0&&(V=y),y+=te.storage}let Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((y-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let b=y%A;return b>0&&(y+=A-b),T.__size=y,T.__cache={},this}function M(T,E){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=16,y.storage=48):T.isMatrix4?(y.boundary=16,y.storage=64):T.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(y.boundary=16,y.storage=T.byteLength):De("WebGLRenderer: Unsupported uniform value type.",T),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(T){let E=T.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:m}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function P0(){return Wn===null&&(Wn=new gr(C0,16,16,bi,Nn),Wn.name="DFG_LUT",Wn.minFilter=Qt,Wn.magFilter=Qt,Wn.wrapS=zn,Wn.wrapT=zn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var Br=class{constructor(e={}){let{canvas:t=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ln}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=u,g=new Set([co,lo,oo]),m=new Set([ln,Ln,qs,Hi,so,ro]),T=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,b=null,_=[],S=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,C=!1,N=null,H=null,P=null,V=null;this._outputColorSpace=Vt;let Y=0,W=0,oe=null,X=-1,te=null,ie=new _t,Ee=new _t,Ne=null,K=new We(0),_e=0,Ae=t.width,xe=t.height,Se=1,ye=null,ke=null,Ue=new _t(0,0,Ae,xe),it=new _t(0,0,Ae,xe),at=!1,Xe=new xi,St=new Ia,xt=!1,zt=!1,pt=new et,hn=new G,bt=new _t,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function nn(){return oe===null?Se:1}let z=n;function Gt(p,R){return t.getContext(p,R)}let ut,ct,ge,yt,Le,Oe,w,v,k,se,ee,de,ue,J,Z,pe,I,$,q,me,le,fe,Ce;try{let p={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){let R="webgl2";if(z=Gt(R,p),z===null)throw Gt(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(p){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Fe("WebGLRenderer: "+p.message),p}function Ge(){ut=new km(z),ut.init(),le=new b0(z,ut),ct=new Pm(z,ut,e,le),ge=new M0(z,ut),ct.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),H=z.createFramebuffer(),P=z.createFramebuffer(),V=z.createFramebuffer(),yt=new Wm(z),Le=new o0,Oe=new S0(z,ut,ge,Le,ct,le,yt),w=new Gm(L),v=new Xd(z),fe=new Rm(z,v),k=new Vm(z,v,yt,fe),se=new qm(z,k,v,fe,yt),$=new Xm(z,ct,Oe),Z=new Im(Le),ee=new a0(L,w,ut,ct,fe,Z),de=new E0(L,Le),ue=new c0,J=new m0(ut),I=new Em(L,w,ge,se,x,l),pe=new y0(L,se,ct),Ce=new R0(z,yt,ct,ge),q=new Cm(z,ut,yt),me=new Hm(z,ut,yt),yt.programs=ee.programs,L.capabilities=ct,L.extensions=ut,L.properties=Le,L.renderLists=ue,L.shadowMap=pe,L.state=ge,L.info=yt}M!==ln&&(O=new Jm(M,t.width,t.height,o,s,r));let re=new vc(L,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let p=ut.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=ut.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(p){p!==void 0&&(Se=p,this.setSize(Ae,xe,!1))},this.getSize=function(p){return p.set(Ae,xe)},this.setSize=function(p,R,F=!0){if(re.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=p,xe=R,t.width=Math.floor(p*Se),t.height=Math.floor(R*Se),F===!0&&(t.style.width=p+"px",t.style.height=R+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,p,R)},this.getDrawingBufferSize=function(p){return p.set(Ae*Se,xe*Se).floor()},this.setDrawingBufferSize=function(p,R,F){Ae=p,xe=R,Se=F,t.width=Math.floor(p*F),t.height=Math.floor(R*F),this.setViewport(0,0,p,R)},this.setEffects=function(p){if(M===ln){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let R=0;R<p.length;R++)if(p[R].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(ie)},this.getViewport=function(p){return p.copy(Ue)},this.setViewport=function(p,R,F,U){p.isVector4?Ue.set(p.x,p.y,p.z,p.w):Ue.set(p,R,F,U),ge.viewport(ie.copy(Ue).multiplyScalar(nn()).round())},this.getScissor=function(p){return p.copy(it)},this.setScissor=function(p,R,F,U){p.isVector4?it.set(p.x,p.y,p.z,p.w):it.set(p,R,F,U),ge.scissor(Ee.copy(it).multiplyScalar(nn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(p){ge.setScissorTest(at=p)},this.setOpaqueSort=function(p){ye=p},this.setTransparentSort=function(p){ke=p},this.getClearColor=function(p){return p.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(p=!0,R=!0,F=!0){let U=0;if(p){let D=!1;if(oe!==null){let j=oe.texture.format;D=g.has(j)}if(D){let j=oe.texture.type,ce=m.has(j),ne=I.getClearColor(),he=I.getClearAlpha(),ve=ne.r,Pe=ne.g,Ve=ne.b;ce?(T[0]=ve,T[1]=Pe,T[2]=Ve,T[3]=he,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=ve,E[1]=Pe,E[2]=Ve,E[3]=he,z.clearBufferiv(z.COLOR,0,E))}else U|=z.COLOR_BUFFER_BIT}R&&(U|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(U|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&z.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),N=p},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),ue.dispose(),J.dispose(),Oe.dispose(),Le.dispose(),w.dispose(),se.dispose(),k.dispose(),fe.dispose(),Ce.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",hi),re.removeEventListener("sessionend",sn),Nt.stop()};function Ie(p){p.preventDefault(),ic("WebGLRenderer: Context Lost."),C=!0}function ze(){ic("WebGLRenderer: Context Restored."),C=!1;let p=yt.autoReset,R=pe.enabled,F=pe.autoUpdate,U=pe.needsUpdate,D=pe.type;Ge(),yt.autoReset=p,pe.enabled=R,pe.autoUpdate=F,pe.needsUpdate=U,pe.type=D}function Me(p){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function tt(p){let R=p.target;R.removeEventListener("dispose",tt),At(R)}function At(p){Tn(p),Le.remove(p)}function Tn(p){let R=Le.get(p).programs;R!==void 0&&(R.forEach(function(F){ee.releaseProgram(F)}),p.isShaderMaterial&&ee.releaseShaderCache(p))}this.renderBufferDirect=function(p,R,F,U,D,j){R===null&&(R=tn);let ce=D.isMesh&&D.matrixWorld.determinantAffine()<0,ne=Wr(p,R,F,U,D);ge.setMaterial(U,ce);let he=F.index,ve=1;if(U.wireframe===!0){if(he=k.getWireframeAttribute(F),he===void 0)return;ve=2}let Pe=F.drawRange,Ve=F.attributes.position,we=Pe.start*ve,Ye=(Pe.start+Pe.count)*ve;j!==null&&(we=Math.max(we,j.start*ve),Ye=Math.min(Ye,(j.start+j.count)*ve)),he!==null?(we=Math.max(we,0),Ye=Math.min(Ye,he.count)):Ve!=null&&(we=Math.max(we,0),Ye=Math.min(Ye,Ve.count));let gt=Ye-we;if(gt<0||gt===1/0)return;fe.setup(D,U,ne,F,he);let ht,lt=q;if(he!==null&&(ht=v.get(he),lt=me,lt.setIndex(ht)),D.isMesh)U.wireframe===!0?(ge.setLineWidth(U.wireframeLinewidth*nn()),lt.setMode(z.LINES)):lt.setMode(z.TRIANGLES);else if(D.isLine){let Ut=U.linewidth;Ut===void 0&&(Ut=1),ge.setLineWidth(Ut*nn()),D.isLineSegments?lt.setMode(z.LINES):D.isLineLoop?lt.setMode(z.LINE_LOOP):lt.setMode(z.LINE_STRIP)}else D.isPoints?lt.setMode(z.POINTS):D.isSprite&&lt.setMode(z.TRIANGLES);if(D.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))lt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ut=D._multiDrawStarts,Te=D._multiDrawCounts,kt=D._multiDrawCount,Qe=he?v.get(he).bytesPerElement:1,An=Le.get(U).currentProgram.getUniforms();for(let Dt=0;Dt<kt;Dt++)An.setValue(z,"_gl_DrawID",Dt),lt.render(Ut[Dt]/Qe,Te[Dt])}else if(D.isInstancedMesh)lt.renderInstances(we,gt,D.count);else if(F.isInstancedBufferGeometry){let Ut=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Te=Math.min(F.instanceCount,Ut);lt.renderInstances(we,gt,Te)}else lt.render(we,gt)};function ji(p,R,F,U){N!==null&&p.isNodeMaterial&&N.setObject(U,p),xt===!0&&Z.setState(p,F,!1),p.transparent===!0&&p.side===Xt&&p.forceSinglePass===!1?(p.side=jt,p.needsUpdate=!0,Yn(p,R,U),p.side=ri,p.needsUpdate=!0,Yn(p,R,U),p.side=Xt):Yn(p,R,U)}this.compile=function(p,R,F=null){F===null&&(F=p),N!==null&&N.renderStart(p,R,F),b=J.get(F),b.init(R),S.push(b),F.traverseVisible(function(D){D.isLight&&D.layers.test(R.layers)&&(b.pushLight(D),D.castShadow&&b.pushShadow(D))}),p!==F&&p.traverseVisible(function(D){D.isLight&&D.layers.test(R.layers)&&(b.pushLight(D),D.castShadow&&b.pushShadow(D))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),zt=this.localClippingEnabled,xt=Z.init(this.clippingPlanes,zt),xt===!0&&Z.setGlobalState(this.clippingPlanes,R),N!==null&&pe.render(b.state.shadowsArray,F,R);let U=new Set;return p.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let j=D.material;if(j)if(Array.isArray(j))for(let ce=0;ce<j.length;ce++){let ne=j[ce];ji(ne,F,R,D),U.add(ne)}else ji(j,F,R,D),U.add(j)}),b=S.pop(),N!==null&&N.renderEnd(),U},this.compileAsync=function(p,R,F=null){let U=this.compile(p,R,F);return new Promise(D=>{function j(){if(U.forEach(function(ce){let he=Le.get(ce).currentProgram;(he===void 0||he.isReady())&&U.delete(ce)}),U.size===0){D(p);return}setTimeout(j,10)}ut.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let wi=null;function Qs(p){wi&&wi(p)}function hi(){Nt.stop()}function sn(){Nt.start()}let Nt=new xu;Nt.setAnimationLoop(Qs),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(p){wi=p,re.setAnimationLoop(p),p===null?Nt.stop():Nt.start()},re.addEventListener("sessionstart",hi),re.addEventListener("sessionend",sn),this.render=function(p,R){if(R!==void 0&&R.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(p,R);let F=re.enabled===!0&&re.isPresenting===!0,U=O!==null&&(oe===null||F)&&O.begin(L,oe);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(R),R=re.getCamera()),p.isScene===!0&&p.onBeforeRender(L,p,R,oe),b=J.get(p,S.length),b.init(R),b.state.textureUnits=Oe.getTextureUnits(),S.push(b),pt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?St.setFromArrayCamera(R):Xe.setFromProjectionMatrix(pt,vn,R.reversedDepth),zt=this.localClippingEnabled,xt=Z.init(this.clippingPlanes,zt),A=ue.get(p,_.length),A.init(),_.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let ce=L.xr.getDepthSensingMesh();ce!==null&&Kt(ce,R,-1/0,L.sortObjects)}Kt(p,R,0,L.sortObjects),A.finish(),N!==null&&N.updateLights(b.state.lightsArray),L.sortObjects===!0&&A.sort(ye,ke),Tt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Tt&&I.addToRenderList(A,p),this.info.autoReset===!0&&this.info.reset(),xt===!0&&Z.beginShadows();let D=b.state.shadowsArray;if(pe.render(D,p,R),xt===!0&&Z.endShadows(),(U&&O.hasRenderPass())===!1){let ce=A.opaque,ne=A.transmissive;if(b.setupLights(),R.isArrayCamera){let he=R.cameras;if(ne.length>0)for(let ve=0,Pe=he.length;ve<Pe;ve++){let Ve=he[ve];js(ce,ne,p,Ve)}Tt&&I.render(p);for(let ve=0,Pe=he.length;ve<Pe;ve++){let Ve=he[ve];es(A,p,Ve,Ve.viewport)}}else ne.length>0&&js(ce,ne,p,R),Tt&&I.render(p),es(A,p,R)}oe!==null&&W===0&&(Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe)),U&&O.end(L),p.isScene===!0&&p.onAfterRender(L,p,R),fe.resetDefaultState(),X=-1,te=null,S.pop(),S.length>0?(b=S[S.length-1],Oe.setTextureUnits(b.state.textureUnits),xt===!0&&Z.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,N!==null&&N.renderEnd()};function Kt(p,R,F,U){if(p.visible===!1)return;if(p.layers.test(R.layers)){if(p.isGroup)F=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(R);else if(p.isLight)b.pushLight(p),p.castShadow&&b.pushShadow(p);else if(p.isSprite){let ce=R.isArrayCamera?St:Xe;if(!p.frustumCulled||p.intersectsFrustum(ce)){U&&bt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(pt);let ne=se.update(p),he=p.material;he.visible&&A.push(p,ne,he,F,bt.z,null,R)}}else if(p.isMesh||p.isLine||p.isPoints){let ce=R.isArrayCamera?St:Xe;if(!p.frustumCulled||p.intersectsFrustum(ce)){let ne=se.update(p),he=p.material;if(U&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),bt.copy(p.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),bt.copy(ne.boundingSphere.center)),bt.applyMatrix4(p.matrixWorld).applyMatrix4(pt)),Array.isArray(he)){let ve=ne.groups;for(let Pe=0,Ve=ve.length;Pe<Ve;Pe++){let we=ve[Pe],Ye=he[we.materialIndex];Ye&&Ye.visible&&A.push(p,ne,Ye,F,bt.z,we,R)}}else he.visible&&A.push(p,ne,he,F,bt.z,null,R)}}}let j=p.children;for(let ce=0,ne=j.length;ce<ne;ce++)Kt(j[ce],R,F,U)}function es(p,R,F,U){let{opaque:D,transmissive:j,transparent:ce}=p;b.setupLightsView(F),xt===!0&&Z.setGlobalState(L.clippingPlanes,F),U&&ge.viewport(ie.copy(U)),D.length>0&&Ei(D,R,F),j.length>0&&Ei(j,R,F),ce.length>0&&Ei(ce,R,F),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function js(p,R,F,U){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[U.id]===void 0){let we=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[U.id]=new pn(1,1,{generateMipmaps:!0,type:we?Nn:ln,minFilter:ai,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let j=b.state.transmissionRenderTarget[U.id],ce=U.viewport||ie;j.setSize(ce.z*L.transmissionResolutionScale,ce.w*L.transmissionResolutionScale);let ne=L.getRenderTarget(),he=L.getActiveCubeFace(),ve=L.getActiveMipmapLevel();L.setRenderTarget(j),L.getClearColor(K),_e=L.getClearAlpha(),_e<1&&L.setClearColor(16777215,.5),L.clear(),Tt&&I.render(F);let Pe=L.toneMapping;L.toneMapping=_n;let Ve=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),b.setupLightsView(U),xt===!0&&Z.setGlobalState(L.clippingPlanes,U),Ei(p,F,U),Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j),ut.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Ye=0,gt=R.length;Ye<gt;Ye++){let ht=R[Ye],{object:lt,geometry:Ut,material:Te,group:kt}=ht;if(Te.side===Xt&&lt.layers.test(U.layers)){let Qe=Te.side;Te.side=jt,Te.needsUpdate=!0,er(lt,F,U,Ut,Te,kt),Te.side=Qe,Te.needsUpdate=!0,we=!0}}we===!0&&(Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j))}L.setRenderTarget(ne,he,ve),L.setClearColor(K,_e),Ve!==void 0&&(U.viewport=Ve),L.toneMapping=Pe}function Ei(p,R,F){let U=R.isScene===!0?R.overrideMaterial:null;for(let D=0,j=p.length;D<j;D++){let ce=p[D],{object:ne,geometry:he,group:ve}=ce,Pe=ce.material;Pe.allowOverride===!0&&U!==null&&(Pe=U),ne.layers.test(F.layers)&&er(ne,R,F,he,Pe,ve)}}function er(p,R,F,U,D,j){N!==null&&D.isNodeMaterial&&N.setObject(p,D),p.onBeforeRender(L,R,F,U,D,j),p.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),D.onBeforeRender(L,R,F,U,p,j),D.transparent===!0&&D.side===Xt&&D.forceSinglePass===!1?(D.side=jt,D.needsUpdate=!0,L.renderBufferDirect(F,R,U,D,p,j),D.side=ri,D.needsUpdate=!0,L.renderBufferDirect(F,R,U,D,p,j),D.side=Xt):L.renderBufferDirect(F,R,U,D,p,j),p.onAfterRender(L,R,F,U,D,j)}function ts(p){let R=0;for(let F of p)F.texture!==null&&R++;return R}function Yn(p,R,F){R.isScene!==!0&&(R=tn);let U=Le.get(p),D=b.state.lights,j=b.state.shadowsArray,ce=D.state.version,ne=ee.getParameters(p,D.state,j,R,F,b.state.lightProbeGridArray),he=ee.getProgramCacheKey(ne),ve=U.programs;U.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,U.fog=R.fog;let Pe=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;U.envMap=w.get(p.envMap||U.environment,Pe),U.envMapRotation=U.environment!==null&&p.envMap===null?R.environmentRotation:p.envMapRotation,ve===void 0&&(p.addEventListener("dispose",tt),ve=new Map,U.programs=ve,U.programVariants=new Map);let Ve=ve.get(he);if(Ve!==void 0){if(U.currentProgram===Ve&&U.lightsStateVersion===ce)return Ri(p,ne),Ve}else ne.uniforms=ee.getUniforms(p),N!==null&&p.isNodeMaterial&&N.build(p,F,ne),p.onBeforeCompile(ne,L),Ve=ee.acquireProgram(ne,he),ve.set(he,Ve),U.uniforms=ne.uniforms;let we=U.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(we.clippingPlanes=Z.uniform),Ri(p,ne),U.needsLights=Ci(p),U.lightsStateVersion=ce,U.needsLights&&(we.ambientLightColor.value=D.state.ambient,we.lightProbe.value=D.state.probe,we.sunLights.value=D.state.sun,we.sunLightShadows.value=D.state.sunShadow,we.directionalLights.value=D.state.directional,we.directionalLightShadows.value=D.state.directionalShadow,we.spotLights.value=D.state.spot,we.spotLightShadows.value=D.state.spotShadow,we.rectAreaLights.value=D.state.rectArea,we.ltc_1.value=D.state.rectAreaLTC1,we.ltc_2.value=D.state.rectAreaLTC2,we.pointLights.value=D.state.point,we.pointLightShadows.value=D.state.pointShadow,we.hemisphereLights.value=D.state.hemi,we.sunShadowMatrix.value=D.state.sunShadowMatrix,we.sunShadowCascade.value=D.state.sunShadowCascade,we.directionalShadowMatrix.value=D.state.directionalShadowMatrix,we.spotLightMatrix.value=D.state.spotLightMatrix,we.spotLightMap.value=D.state.spotLightMap,we.pointShadowMatrix.value=D.state.pointShadowMatrix),U.numLightProbeGrids=ts(b.state.lightProbeGridArray),U.currentProgram=Ve,U.uniformsList=null,Ve}function rn(p,R,F,U,D){let j=Le.get(p),ce=j.currentProgram.id+","+U+","+D,ne=j.programVariants.get(ce);return ne===void 0?(ne=Yn(p,R,F),j.programVariants.set(ce,ne)):(j.currentProgram=ne,j.uniformsList=null,j.outputColorSpace=U,j.toneMapping=D),ne}function ui(p){if(p.uniformsList===null){let R=p.currentProgram.getUniforms();p.uniformsList=Ys.seqWithValue(R.seq,p.uniforms)}return p.uniformsList}function Ri(p,R){let F=Le.get(p);F.outputColorSpace=R.outputColorSpace,F.batching=R.batching,F.batchingColor=R.batchingColor,F.instancing=R.instancing,F.instancingColor=R.instancingColor,F.instancingMorph=R.instancingMorph,F.skinning=R.skinning,F.morphTargets=R.morphTargets,F.morphNormals=R.morphNormals,F.morphColors=R.morphColors,F.morphTargetsCount=R.morphTargetsCount,F.numClippingPlanes=R.numClippingPlanes,F.numIntersection=R.numClipIntersection,F.vertexAlphas=R.vertexAlphas,F.vertexTangents=R.vertexTangents,F.toneMapping=R.toneMapping}function Wr(p,R,F,U,D){R.isScene!==!0&&(R=tn),Oe.resetTextureUnits();let j=R.fog,ce=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?R.environment:null,ne=oe===null?L.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ke.workingColorSpace,he=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,ve=w.get(U.envMap||ce,he),Pe=U.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ve=!!F.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),we=!!F.morphAttributes.position,Ye=!!F.morphAttributes.normal,gt=!!F.morphAttributes.color,ht=_n;U.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ht=L.toneMapping);let lt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ut=lt!==void 0?lt.length:0,Te=Le.get(U),kt=b.state.lights;if(xt===!0&&(zt===!0||p!==te)){let st=p===te&&U.id===X;Z.setState(U,p,st)}let Qe=!1,An=!1;U.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==kt.state.version||D.isBatchedMesh&&Te.batching===!1||!D.isBatchedMesh&&Te.batching===!0||D.isBatchedMesh&&Te.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&Te.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&Te.instancing===!1||!D.isInstancedMesh&&Te.instancing===!0||D.isSkinnedMesh&&Te.skinning===!1||!D.isSkinnedMesh&&Te.skinning===!0||D.isInstancedMesh&&Te.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Te.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Te.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Te.instancingMorph===!1&&D.morphTexture!==null||Te.envMap!==ve||U.fog===!0&&Te.fog!==j||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Z.numPlanes||Te.numIntersection!==Z.numIntersection)||Te.vertexAlphas!==Pe||Te.vertexTangents!==Ve||Te.morphTargets!==we||Te.morphNormals!==Ye||Te.morphColors!==gt||Te.morphTargetsCount!==Ut||Te.numLightProbeGrids!==ts(b.state.lightProbeGridArray)?Qe=!0:(Te.outputColorSpace!==ne||Te.toneMapping!==ht)&&(An=!0):(Qe=!0,Te.__version=U.version);let Dt=Te.currentProgram;(Qe===!0||An===!0)&&(Dt=An===!0?rn(U,R,D,ne,ht):Yn(U,R,D),N&&U.isNodeMaterial&&N.onUpdateProgram(U,Dt,Te));let Fn=!1,wn=!1,On=!1,$e=Dt.getUniforms(),ae=Te.uniforms;if(ge.useProgram(Dt.program)&&(Fn=!0,wn=!0,On=!0),U.id!==X&&(X=U.id,wn=!0),Fn||te!==p){ge.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),$e.setValue(z,"projectionMatrix",p.projectionMatrix),$e.setValue(z,"viewMatrix",p.matrixWorldInverse);let vt=$e.map.cameraPosition;vt!==void 0&&vt.setValue(z,hn.setFromMatrixPosition(p.matrixWorld)),ct.logarithmicDepthBuffer&&$e.setValue(z,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&$e.setValue(z,"isOrthographic",p.isOrthographicCamera===!0),te!==p&&(te=p,wn=!0,On=!0)}if(Te.needsLights&&(kt.state.sunShadowMap.length>0&&$e.setValue(z,"sunShadowMap",kt.state.sunShadowMap,Oe),kt.state.directionalShadowMap.length>0&&$e.setValue(z,"directionalShadowMap",kt.state.directionalShadowMap,Oe),kt.state.spotShadowMap.length>0&&$e.setValue(z,"spotShadowMap",kt.state.spotShadowMap,Oe),kt.state.pointShadowMap.length>0&&$e.setValue(z,"pointShadowMap",kt.state.pointShadowMap,Oe)),D.isSkinnedMesh){$e.setOptional(z,D,"bindMatrix"),$e.setOptional(z,D,"bindMatrixInverse");let st=D.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),$e.setValue(z,"boneTexture",st.boneTexture,Oe))}D.isBatchedMesh&&($e.setOptional(z,D,"batchingTexture"),$e.setValue(z,"batchingTexture",D._matricesTexture,Oe),$e.setOptional(z,D,"batchingIdTexture"),$e.setValue(z,"batchingIdTexture",D._indirectTexture,Oe),$e.setOptional(z,D,"batchingColorTexture"),D._colorsTexture!==null&&$e.setValue(z,"batchingColorTexture",D._colorsTexture,Oe));let Ze=F.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&$.update(D,F,Dt),(wn||Te.receiveShadow!==D.receiveShadow)&&(Te.receiveShadow=D.receiveShadow,$e.setValue(z,"receiveShadow",D.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&R.environment!==null&&(ae.envMapIntensity.value=R.environmentIntensity),ae.dfgLUT!==void 0&&(ae.dfgLUT.value=P0()),wn){if($e.setValue(z,"toneMappingExposure",L.toneMappingExposure),Te.needsLights&&Xr(ae,On),j&&U.fog===!0&&de.refreshFogUniforms(ae,j),de.refreshMaterialUniforms(ae,U,Se,xe,b.state.transmissionRenderTarget[p.id]),Te.needsLights&&Te.numLightProbeGrids>0){let st=y,vt=0;for(let Mt of b.state.lightProbeGridArray)Mt.texture!==null&&(st.textures[vt]=Mt.texture,st.min[vt]=Mt.boundingBox.min,st.max[vt]=Mt.boundingBox.max,st.resolution[vt]=Mt.resolution,vt++);for(let Mt in st)st[Mt].length=vt;ae.probesSH.value=st.textures,ae.probesMin.value=st.min,ae.probesMax.value=st.max,ae.probesResolution.value=st.resolution}Ys.upload(z,ui(Te),ae,Oe)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ys.upload(z,ui(Te),ae,Oe),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&$e.setValue(z,"center",D.center),$e.setValue(z,"modelViewMatrix",D.modelViewMatrix),$e.setValue(z,"normalMatrix",D.normalMatrix),$e.setValue(z,"modelMatrix",D.matrixWorld),U.uniformsGroups!==void 0){let st=U.uniformsGroups;for(let vt=0,Mt=st.length;vt<Mt;vt++){let un=st[vt];Ce.update(un,Dt),Ce.bind(un,Dt)}}return Dt}function Xr(p,R){p.ambientLightColor.needsUpdate=R,p.lightProbe.needsUpdate=R,p.sunLights.needsUpdate=R,p.sunLightShadows.needsUpdate=R,p.directionalLights.needsUpdate=R,p.directionalLightShadows.needsUpdate=R,p.pointLights.needsUpdate=R,p.pointLightShadows.needsUpdate=R,p.spotLights.needsUpdate=R,p.spotLightShadows.needsUpdate=R,p.rectAreaLights.needsUpdate=R,p.hemisphereLights.needsUpdate=R}function Ci(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(p,R,F){let U=Le.get(p);U.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Le.get(p.texture).__webglTexture=R,Le.get(p.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:F,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,R){let F=Le.get(p);F.__webglFramebuffer=R,F.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(p,R=0,F=0){oe=p,Y=R,W=F;let U=null,D=!1,j=!1;if(p){let ne=Le.get(p);if(ne.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,ne.__webglFramebuffer),ie.copy(p.viewport),Ee.copy(p.scissor),Ne=p.scissorTest,ge.viewport(ie),ge.scissor(Ee),ge.setScissorTest(Ne),X=-1;return}else if(ne.__webglFramebuffer===void 0)Oe.setupRenderTarget(p);else if(ne.__hasExternalTextures)Oe.rebindTextures(p,Le.get(p.texture).__webglTexture,Le.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let Pe=p.depthTexture;if(ne.__boundDepthTexture!==Pe){if(Pe!==null&&Le.has(Pe)&&(p.width!==Pe.image.width||p.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(p)}}let he=p.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(j=!0);let ve=Le.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(ve[R])?U=ve[R][F]:U=ve[R],D=!0):p.samples>0&&Oe.useMultisampledRTT(p)===!1?U=Le.get(p).__webglMultisampledFramebuffer:Array.isArray(ve)?U=ve[F]:U=ve,ie.copy(p.viewport),Ee.copy(p.scissor),Ne=p.scissorTest}else ie.copy(Ue).multiplyScalar(Se).floor(),Ee.copy(it).multiplyScalar(Se).floor(),Ne=at;if(F!==0&&(U=H),ge.bindFramebuffer(z.FRAMEBUFFER,U)&&ge.drawBuffers(p,U),ge.viewport(ie),ge.scissor(Ee),ge.setScissorTest(Ne),D){let ne=Le.get(p.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+R,ne.__webglTexture,F)}else if(j){let ne=R;for(let he=0;he<p.textures.length;he++){let ve=Le.get(p.textures[he]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+he,ve.__webglTexture,F,ne)}}else if(p!==null&&F!==0){let ne=Le.get(p.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ne.__webglTexture,F)}X=-1};function B(p){let R=Le.get(p);return(R.__readFormat!==p.format||R.__readType!==p.type)&&(R.__readFormat=p.format,R.__readType=p.type,R.__formatReadable=ct.textureFormatReadable(p.format),R.__typeReadable=ct.textureTypeReadable(p.type)),R}this.readRenderTargetPixels=function(p,R,F,U,D,j,ce,ne=0){if(!(p&&p.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Le.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce],Array.isArray(he)&&(he=he[0])),he){ge.bindFramebuffer(z.FRAMEBUFFER,he);try{let ve=p.textures[ne],Pe=ve.format,Ve=ve.type;p.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ne);let we=B(ve);if(we.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=p.width-U&&F>=0&&F<=p.height-D&&z.readPixels(R,F,U,D,le.convert(Pe),le.convert(Ve),j)}finally{let ve=oe!==null?Le.get(oe).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(p,R,F,U,D,j,ce,ne=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Le.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce],Array.isArray(he)&&(he=he[0])),he)if(R>=0&&R<=p.width-U&&F>=0&&F<=p.height-D){ge.bindFramebuffer(z.FRAMEBUFFER,he);let ve=p.textures[ne],Pe=ve.format,Ve=ve.type;p.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ne);let we=B(ve);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.bufferData(z.PIXEL_PACK_BUFFER,j.byteLength,z.STREAM_READ),z.readPixels(R,F,U,D,le.convert(Pe),le.convert(Ve),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let gt=oe!==null?Le.get(oe).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,gt);let ht=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wh(z,ht,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,j),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ye),z.deleteSync(ht),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,R=null,F=0){let U=Math.pow(2,-F),D=Math.floor(p.image.width*U),j=Math.floor(p.image.height*U),ce=R!==null?R.x:0,ne=R!==null?R.y:0;Oe.setTexture2D(p,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,ce,ne,D,j),ge.unbindTexture()},this.copyTextureToTexture=function(p,R,F=null,U=null,D=0,j=0){let ce,ne,he,ve,Pe,Ve,we,Ye,gt,ht=p.isCompressedTexture?p.mipmaps[j]:p.image;if(F!==null)ce=F.max.x-F.min.x,ne=F.max.y-F.min.y,he=F.isBox3?F.max.z-F.min.z:1,ve=F.min.x,Pe=F.min.y,Ve=F.isBox3?F.min.z:0;else{let $e=Math.pow(2,-D);ce=Math.floor(ht.width*$e),ne=Math.floor(ht.height*$e),p.isDataArrayTexture?he=ht.depth:p.isData3DTexture?he=Math.floor(ht.depth*$e):he=1,ve=0,Pe=0,Ve=0}U!==null?(we=U.x,Ye=U.y,gt=U.z):(we=0,Ye=0,gt=0);let lt=le.convert(R.format),Ut=le.convert(R.type),Te;R.isData3DTexture?(Oe.setTexture3D(R,0),Te=z.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Oe.setTexture2DArray(R,0),Te=z.TEXTURE_2D_ARRAY):(Oe.setTexture2D(R,0),Te=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,R.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,R.unpackAlignment);let kt=ge.getParameter(z.UNPACK_ROW_LENGTH),Qe=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),An=ge.getParameter(z.UNPACK_SKIP_PIXELS),Dt=ge.getParameter(z.UNPACK_SKIP_ROWS),Fn=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,ht.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ht.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,ve),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Pe),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);let wn=p.isDataArrayTexture||p.isData3DTexture,On=R.isDataArrayTexture||R.isData3DTexture;if(p.isDepthTexture){let $e=Le.get(p),ae=Le.get(R),Ze=Le.get($e.__renderTarget),st=Le.get(ae.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ze.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let vt=0;vt<he;vt++)wn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(p).__webglTexture,D,Ve+vt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,j,gt+vt)),z.blitFramebuffer(ve,Pe,ve+ce,Pe+ne,we,Ye,we+ce,Ye+ne,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(D!==0||p.isRenderTargetTexture||Le.has(p)){let $e=Le.get(p),ae=Le.get(R);ge.bindFramebuffer(z.READ_FRAMEBUFFER,P),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let Ze=0;Ze<he;Ze++)wn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.__webglTexture,D,Ve+Ze):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$e.__webglTexture,D),On?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.__webglTexture,j,gt+Ze):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ae.__webglTexture,j),D!==0?z.blitFramebuffer(ve,Pe,ve+ce,Pe+ne,we,Ye,we+ce,Ye+ne,z.COLOR_BUFFER_BIT,z.NEAREST):On?z.copyTexSubImage3D(Te,j,we,Ye,gt+Ze,ve,Pe,ce,ne):z.copyTexSubImage2D(Te,j,we,Ye,ve,Pe,ce,ne);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else On?p.isDataTexture||p.isData3DTexture?z.texSubImage3D(Te,j,we,Ye,gt,ce,ne,he,lt,Ut,ht.data):R.isCompressedArrayTexture?z.compressedTexSubImage3D(Te,j,we,Ye,gt,ce,ne,he,lt,ht.data):z.texSubImage3D(Te,j,we,Ye,gt,ce,ne,he,lt,Ut,ht):p.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,j,we,Ye,ce,ne,lt,Ut,ht.data):p.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,j,we,Ye,ht.width,ht.height,lt,ht.data):z.texSubImage2D(z.TEXTURE_2D,j,we,Ye,ce,ne,lt,Ut,ht);ge.pixelStorei(z.UNPACK_ROW_LENGTH,kt),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qe),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,An),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Dt),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,Fn),j===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&z.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(p){Le.get(p).__webglFramebuffer===void 0&&Oe.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?Oe.setTextureCube(p,0):p.isData3DTexture?Oe.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?Oe.setTexture2DArray(p,0):Oe.setTexture2D(p,0),ge.unbindTexture()},this.resetState=function(){Y=0,W=0,oe=null,ge.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Q={crimson:"#970a14",red:"#b3121c",maroon:"#5c0503",cream:"#f4f5ef",gold:"#e6bd62",green:"#2f4a26",leaf:"#4f7a3d",pine:"#1f3a1c",pink:"#f0cfc4",brown:"#6b3a1c",ink:"#2d0806",edge:"#cfd1cf"},Cu="Chonburi, Georgia, serif",Xi;function Pu(){if(Xi)return Xi;Xi=document.createElement("canvas"),Xi.width=Xi.height=200;let i=Xi.getContext("2d"),e=i.createImageData(200,200);for(let t=0;t<e.data.length;t+=4){let n=Math.random();e.data[t]=e.data[t+1]=e.data[t+2]=n>.5?255:0,e.data[t+3]=Math.abs(n-.5)*62}return i.putImageData(e,0,0),Xi}var Gr=(i,e)=>{let t=document.createElement("canvas");return t.width=Math.ceil(i),t.height=Math.ceil(e),t};function Pt(i,e,t,{px:n=150,edge:s=.055}={}){let r=Gr(i*n,e*n),a=r.getContext("2d");a.scale(n,n),a.lineCap=a.lineJoin="round",t(a);let o=Gr(r.width,r.height),l=o.getContext("2d");if(s){let c=Gr(r.width,r.height),h=c.getContext("2d");h.drawImage(r,0,0),h.globalCompositeOperation="source-in",h.fillStyle=Q.edge,h.fillRect(0,0,c.width,c.height);for(let f=0;f<22;f++){let d=s*n*(.86+.14*Math.sin(f*7.3)),u=f/22*Math.PI*2;l.drawImage(c,Math.cos(u)*d,Math.sin(u)*d)}}return l.drawImage(r,0,0),l.globalCompositeOperation="source-atop",l.fillStyle=l.createPattern(Pu(),"repeat"),l.fillRect(0,0,o.width,o.height),o}function Ji(i,e,t,n=150){let s=Gr(i*n,e*n),r=s.getContext("2d");return r.scale(n,n),r.lineCap=r.lineJoin="round",t(r),r.setTransform(1,0,0,1,0,0),r.fillStyle=r.createPattern(Pu(),"repeat"),r.fillRect(0,0,s.width,s.height),s}var ft=(i,e,t,n,s=.03)=>{let r=new Path2D(e);t&&(i.fillStyle=t,i.fill(r)),n&&(i.strokeStyle=n,i.lineWidth=s,i.stroke(r))},He=(i,e,t,n,s,r,a=0)=>{i.fillStyle=r,i.beginPath(),i.roundRect(e,t,n,s,a),i.fill()},nt=(i,e,t,n,s)=>{i.fillStyle=s,i.beginPath(),i.arc(e,t,n,0,7),i.fill()},rt=(i,e,t,n)=>{i.strokeStyle=n,i.lineWidth=t,i.beginPath(),e.forEach((s,r)=>r?i.lineTo(...s):i.moveTo(...s)),i.stroke()},Sn=(i,e,t,n,s,r,a="center")=>{i.font=`${s}px ${Cu}`,i.fillStyle=r,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)},L0=["#8a5433","#6f4027","#a56a42","#c08a5e"];function Yi(i,e,t,n,s={}){let r=L0[s.skin??0],a=s.shirt??Q.red,o="#1f1311";i.save(),i.translate(e,t),i.scale(n*(s.flip?-1:1),n),rt(i,[[-.14,-.75],[-.17,-.06]],.19,s.legs??Q.ink),rt(i,[[.14,-.75],[.17,-.06]],.19,s.legs??Q.ink),He(i,-.34,-.12,.27,.12,o,.05),He(i,.08,-.12,.27,.12,o,.05);let l=h=>{rt(i,h,.165,a),rt(i,[h.at(-2),h.at(-1)].map((f,d)=>d?f:[(f[0]+h.at(-1)[0])/2,(f[1]+h.at(-1)[1])/2]),.13,r),nt(i,...h.at(-1),.095,r)},c={up:[[[-.27,-1.32],[-.55,-1.62],[-.5,-2.12]],[[.27,-1.32],[.55,-1.62],[.5,-2.12]]],clap:[[[-.27,-1.3],[-.42,-1.02],[-.05,-1.24]],[[.27,-1.3],[.42,-1.02],[.05,-1.24]]],one:[[[-.27,-1.3],[-.42,-1],[-.33,-.72]],[[.27,-1.32],[.55,-1.62],[.52,-2.1]]],side:[[[-.27,-1.3],[-.4,-1],[-.34,-.7]],[[.27,-1.3],[.4,-1],[.34,-.7]]],mic:[[[-.27,-1.3],[-.4,-1],[-.34,-.7]],[[.27,-1.3],[.46,-1.12],[.24,-1.44]]]}[s.pose??"side"];if(s.pose!=="clap"&&s.pose!=="mic"&&c.forEach(l),s.hair==="long"&&ft(i,"M-.33-1.75C-.4-1.2-.36-1.02-.28-1L.28-1C.36-1.02.4-1.2.33-1.75Z",o),ft(i,"M-.3-1.4C-.2-1.47.2-1.47.3-1.4L.36-.68C.2-.6-.2-.6-.36-.68Z",a),ft(i,"M0-1.44C.2-1.46.26-1.44.3-1.4L.36-.68C.24-.63.1-.61 0-.61Z","rgb(0 0 0 / .13)"),s.stripe)for(let h=0;h<3;h++)rt(i,[[-.3,-1.22+h*.2],[.3,-1.22+h*.2]],.05,s.stripe);(s.pose==="clap"||s.pose==="mic")&&c.forEach(l),He(i,-.08,-1.55,.16,.2,r),nt(i,0,-1.76,.265,r),s.hair!=="none"&&ft(i,s.hair==="bun"?"M-.28-1.74C-.3-2.02-.12-2.08 0-2.07.02-2.24.24-2.22.2-2.03.28-1.96.3-1.86.28-1.74.18-1.9-.1-1.94-.28-1.74Z":s.hair==="curl"?"M-.3-1.68C-.42-1.86-.3-1.98-.22-2-.16-2.14.02-2.12.06-2.07.2-2.13.3-2 .28-1.94.4-1.86.34-1.72.28-1.66.26-1.86.1-1.9 0-1.88-.12-1.9-.24-1.86-.3-1.68Z":"M-.28-1.72C-.32-2 -.14-2.07 0-2.07.16-2.07.32-1.98.28-1.72.22-1.88.08-1.92-.04-1.9-.16-1.9-.24-1.84-.28-1.72Z",o),i.strokeStyle=o,i.lineWidth=.028;for(let h of[-.1,.1])i.beginPath(),i.arc(h,-1.755,.043,Math.PI*1.1,Math.PI*1.9),i.stroke();i.beginPath(),i.arc(0,-1.7,.09,.25,Math.PI-.25),i.stroke(),s.beard&&ft(i,"M-.23-1.72C-.22-1.5-.08-1.47 0-1.47.08-1.47.22-1.5.23-1.72.16-1.62.1-1.64 0-1.64-.1-1.64-.16-1.62-.23-1.72Z",o),s.hat&&(ft(i,"M-.27-1.92C-.26-2.2-.06-2.38.08-2.36.3-2.34.4-2.2.42-2.04.3-2.14.24-2.1.27-1.92Z",Q.red),He(i,-.33,-1.98,.66,.13,Q.cream,.065),nt(i,.43,-2.02,.075,Q.cream)),i.restore()}var Zs=[{skin:0,shirt:Q.gold,hair:"bun",legs:Q.maroon},{skin:1,shirt:Q.leaf,beard:1,legs:"#3b2320"},{skin:2,shirt:Q.red,stripe:Q.cream,hair:"curl",legs:Q.green},{skin:3,shirt:Q.pink,hair:"long",legs:Q.crimson},{skin:1,shirt:Q.cream,hair:"short",legs:Q.green},{skin:0,shirt:Q.crimson,hair:"long",legs:Q.ink}],Ti=(i,e,t=2.6,n=1)=>Pt(e,t,s=>i.forEach(([r,a,o,l])=>Yi(s,a,t-.08,n,{...Zs[r],pose:o,...l}))),yc=(i,e,t)=>Pt(i,e,n=>{let s=t?"#7a1a16":"#a8564a";if(t)for(let r=.1,a=0;r<i-.5;a++){let o=.55+a*37%5*.14,l=.5+a*53%7*.13;He(n,r,e-l,o,l,s),a%2&&ft(n,`M${r-.06} ${e-l}l${o/2+.06}-.26 ${o/2+.06} .26z`,"#5f1512");for(let c=0;c<2;c++)(a+c)%3&&He(n,r+.12+c*.24,e-l+.16,.13,.17,"#ffcf7d");r+=o+.02}else{let r=(a,o,l,c)=>{ft(n,`M${a-l} ${o}V${o-c}C${a-l*1.25} ${o-c-l*.9} ${a-l*.3} ${o-c-l*1.35} ${a} ${o-c-l*1.9}C${a+l*.3} ${o-c-l*1.35} ${a+l*1.25} ${o-c-l*.9} ${a+l} ${o-c}V${o}Z`,s),rt(n,[[a,o-c-l*1.8],[a,o-c-l*2.4]],.03,s)};He(n,i*.24,e-.85,i*.52,.85,s),r(i/2,e-.7,.34,.55);for(let a of[-1,1])r(i/2+a*i*.2,e-.6,.2,.3),r(i/2+a*i*.1,e-.8,.13,.12),He(n,i/2+a*i*.36-.5,e-.45,1,.45,s);for(let a=i*.27;a<i*.73;a+=.3)ft(n,`M${a} ${e-.1}v-.32a.08 .08 0 0 1 .16 0v.32z`,"#ffd48a")}}),Iu=()=>Pt(4.7,3.3,i=>{He(i,.25,.75,4.2,2.5,"#e8c48b"),He(i,.25,.75,4.2,.22,Q.green),He(i,.1,.6,4.5,.2,Q.pine,.05),He(i,1.02,.1,2.66,.56,Q.green,.1),i.strokeStyle=Q.gold,i.lineWidth=.025,i.strokeRect(1.09,.17,2.52,.42),Sn(i,"Tribal Brew Daily",2.35,.4,.25,Q.cream);for(let e of[.5,3.15]){He(i,e,1.55,1.05,1.12,Q.pine,.04),He(i,e+.07,1.62,.91,.98,"#ffd98a"),rt(i,[[e+.52,1.62],[e+.52,2.6]],.045,Q.pine),He(i,e+.14,2.3,.28,.3,"#c98a3d"),nt(i,e+.28,2.2,.1,"#b87530"),He(i,e+.62,2.36,.25,.24,"#c98a3d"),nt(i,e+.74,2.27,.09,"#b87530"),He(i,e-.06,2.66,1.17,.16,Q.brown,.03);for(let t=0;t<6;t++)nt(i,e+.06+t*.19,2.64,.1,t%2?Q.leaf:"#6a9a50")}He(i,1.85,1.5,1,1.75,Q.crimson,.04),He(i,1.95,1.6,.8,.95,"#ffd98a",.03),rt(i,[[2.35,1.6],[2.35,2.55]],.04,Q.crimson),nt(i,2.02,2.72,.045,Q.gold),nt(i,2.35,2.03,.23,Q.leaf),nt(i,2.35,2.03,.12,"#ffd98a");for(let e=0;e<7;e++)nt(i,2.35+Math.cos(e)*.18,2.03+Math.sin(e)*.18,.032,Q.red);for(let e=0;e<12;e++)ft(i,`M${.3+e*.342} .97h.342v.42a.171 .171 0 0 1-.342 0z`,e%2?Q.cream:Q.red)}),Jo=(i=0)=>Pt(1.7,2.7,e=>{rt(e,[[.85,2.65],[.85,1.5]],.16,Q.brown),[["#2f5527",.85,.95,.74],[Q.leaf,.55,1.15,.46],["#6a9a50",1.12,.82,.42],[Q.leaf,.85,.55,.4]].forEach(([t,n,s,r])=>nt(e,n,s,r,t));for(let t=0;t<9;t++)nt(e,.4+t*41%90/100,.45+t*67%95/100,.05,i?Q.gold:Q.red)}),Mc=()=>Pt(.8,2.5,i=>{rt(i,[[.4,2.4],[.4,.8]],.09,Q.pine),He(i,.2,2.32,.4,.13,Q.pine,.04),ft(i,"M.2.76L.12.3H.68L.6.76Z","#ffe09a"),ft(i,"M.08.32L.4.06.72.32Z",Q.pine),rt(i,[[.18,.78],[.62,.78]],.07,Q.pine)}),Lu=i=>Pt(i,.8,e=>{e.strokeStyle=Q.ink,e.lineWidth=.03,e.beginPath(),e.moveTo(.05,.08),e.quadraticCurveTo(i/2,.5,i-.05,.08),e.stroke();let t=Math.round(i/.5);for(let n=0;n<t;n++){let s=(n+.5)/t,r=.05+(i-.1)*s,a=.08+.84*s*(1-s);ft(e,`M${r-.19} ${a}h.38l-.19.36z`,[Q.red,Q.gold,Q.leaf,Q.cream][n%4])}},{edge:.035}),Nu=()=>Pt(7.4,3.9,i=>{for(let e of[0,1]){i.save(),e&&(i.translate(7.4,0),i.scale(-1,1));for(let t=5;t>=0;t--)ft(i,`M.1.2H${1.9-t*.3+.35}C${1.5-t*.25} 1.7 ${.9-t*.12} 2.5 ${.75-t*.1} 3.8H.1Z`,t%2?Q.crimson:Q.red);rt(i,[[.12,2.62],[.98,2.5]],.13,Q.gold),i.restore()}for(let e=0;e<9;e++)ft(i,`M${.1+e*.8} .12h.8v.5a.4 .34 0 0 1-.8 0z`,e%2?Q.crimson:Q.red);He(i,.05,.08,7.3,.16,Q.gold,.05);for(let e=0;e<36;e++)nt(i,.2+e*.2,.27,.03,Q.maroon)}),Sc=(i,e=Q.cream,t=Q.crimson)=>Pt(1.5,1.2,n=>{ft(n,"M.75.1C1.2.1 1.4.3 1.4.55S1.2.95.8.95L.45 1.12.5.92C.25.88.1.75.1.55.1.3.3.1.75.1Z",e),Sn(n,i,.75,.54,.36,t)}),Uu=i=>Pt(.8,1,e=>{let t=[Q.gold,Q.crimson,Q.leaf][i];i===1?(nt(e,.22,.78,.13,t),nt(e,.62,.7,.13,t),rt(e,[[.32,.76],[.32,.2],[.72,.12],[.72,.68]],.075,t),rt(e,[[.32,.3],[.72,.22]],.1,t)):(nt(e,.3,.76,.15,t),rt(e,[[.42,.74],[.42,.16]],.075,t),ft(e,"M.42.12C.5.3.7.32.62.6.6.42.5.4.42.4Z",t,t))}),Du=()=>Pt(.8,2.3,i=>{rt(i,[[.4,2.15],[.4,.6]],.06,Q.ink),rt(i,[[.14,2.2],[.66,2.2]],.08,Q.ink),rt(i,[[.4,.62],[.24,.42]],.1,Q.ink),nt(i,.2,.3,.17,"#8f8d88"),rt(i,[[.1,.2],[.3,.4]],.02,"#5a5854"),rt(i,[[.28,.18],[.12,.42]],.02,"#5a5854")}),Fu=i=>Pt(i,1.25,e=>{for(let t=0,n=.4;n<i-.3;t++,n+=.52+t%3*.1){let s=.35+t*37%5*.07,r=[Q.maroon,"#3a120e",Q.pine][t%3];e.save(),e.translate(n,s),e.rotate((t*29%7-3)*.06),rt(e,[[0,.15],[0,1.2]],.2,r),nt(e,0,.14,.14,r);for(let a=0;a<4;a++)rt(e,[[-.1+a*.066,.08],[-.13+a*.086,-.16+Math.abs(a-1.5)*.04]],.06,r);rt(e,[[.1,.16],[.2,.04]],.065,r),e.restore()}},{edge:.035}),bc=(i=0,e=Q.cream)=>Pt(1.6,1.6,t=>{t.translate(.8,.8);for(let n=0;n<6;n++)t.save(),t.rotate(n*Math.PI/3),rt(t,[[0,0],[0,-.68]],.075,e),rt(t,[[-.18,-.62],[0,-.44],[.18,-.62]],.06,e),i!==1&&rt(t,[[-.2,-.38],[0,-.22],[.2,-.38]],.06,e),i&&nt(t,0,-.3,.075,e),t.restore();nt(t,0,0,.13,e)},{px:120,edge:.02}),Ou=()=>Pt(2.9,3.8,i=>{He(i,1.3,3.2,.3,.5,Q.brown),[[3.3,1.35,"#24431d"],[2.6,1.12,"#2f5527"],[1.95,.88,"#3d6b31"],[1.35,.62,Q.leaf]].forEach(([t,n,s],r)=>{let a=`M1.45 ${t-1.25}L${1.45+n} ${t}`,o=5-(r>1);for(let l=0;l<o;l++)a+=`q${-n/o} ${.2} ${-2*n/o} 0`;ft(i,a+"Z",s);for(let l=0;l<4-r*.5;l++)nt(i,1.45+(l-1.4)*n*.42,t-.2-l%2*.22,.085,[Q.red,Q.gold,Q.cream][(l+r)%3])});let e="";for(let t=0;t<10;t++){let n=t%2?.13:.3,s=t*Math.PI/5-Math.PI/2;e+=`${t?"L":"M"}${1.45+Math.cos(s)*n} ${.36+Math.sin(s)*n}`}ft(i,e+"Z",Q.gold)}),Bu=i=>Pt(.7,1.7,e=>{e.strokeStyle=i%2?"#e9e8df":Q.cream,e.lineWidth=.16,e.beginPath(),e.moveTo(.35,1.6),e.bezierCurveTo(-.05,1.2,.75,.95,.35,.6),e.bezierCurveTo(.12,.4,.5,.3,.4,.14),e.stroke()},{edge:.025}),zu=()=>Pt(1.9,2.5,i=>{rt(i,[[.35,2.4],[.5,1.9]],.1,Q.brown),rt(i,[[1.55,2.4],[1.4,1.9]],.1,Q.brown),He(i,.1,.1,1.7,1.95,Q.brown,.06),He(i,.19,.19,1.52,1.77,"#22301d",.03),Sn(i,"Pick one",.95,.41,.23,Q.gold),["Sakath Latte","Malnad Magic","Nutty Nirvana","Mocha Mystery","Bada-mee"].forEach((e,t)=>Sn(i,e,.95,.73+t*.25,.155,Q.cream))}),Gu=()=>Pt(1.2,1.2,i=>{nt(i,.6,.6,.5,"#c98a45"),nt(i,.6,.57,.45,"#dba35c"),[[.4,.4],[.7,.35],[.85,.62],[.5,.7],[.72,.85],[.3,.62]].forEach(([e,t])=>nt(i,e,t,.065,Q.brown))}),ku=()=>Pt(1.6,1.25,i=>{ft(i,"M.34.98C.28.5.6.12.95.12 1.22.13 1.4.5 1.4.92Z",Q.red),ft(i,"M.96.12C.7.02.32.14.2.5.28.58.34.56.38.52.44.4.6.34.76.4Z",Q.crimson),ft(i,"M.2.98C.18.86.3.8.42.84.7.74 1.1.7 1.34.76 1.5.74 1.56.86 1.5.94 1.52 1.06 1.42 1.12 1.3 1.07 1 1.02.62 1.08.42 1.16.28 1.18.2 1.1.2.98Z",Q.cream),nt(i,.2,.6,.14,Q.cream)}),Dn={x:2.86,base:3.18,s:1.02},kr=i=>Pt(4.6,4.3,e=>{He(e,.1,.1,4.4,4.1,Q.cream,.05),He(e,.3,.3,4,3.1,Q.green),e.save(),e.beginPath(),e.rect(.3,.3,4,3.1),e.clip();for(let t=0;t<7;t++)ft(e,`M${.3+t*.62} .3h.44l-.22.4z`,[Q.red,Q.gold,Q.cream][t%3]);He(e,.3,2.95,4,.5,"#223a1b"),Yi(e,.82,3.22,.98,{...Zs[0],pose:"one",hat:1,flip:1}),Yi(e,1.42,3.18,1.04,{...Zs[1],pose:"side"}),Yi(e,3.62,3.18,1,{...Zs[3],pose:"side",hat:1}),Yi(e,4.08,3.24,.96,{...Zs[4],pose:"one"}),Yi(e,2.06,3.26,.98,{...Zs[2],pose:"clap"}),e.restore(),i||(e.setLineDash([.07,.08]),e.strokeStyle=Q.cream,e.lineWidth=.035,e.save(),e.translate(Dn.x,Dn.base),e.scale(Dn.s,Dn.s),e.stroke(new Path2D("M-.32 0L-.3-.7C-.5-.9-.5-1.35-.28-1.46-.14-1.5-.1-1.5-.12-1.55-.34-1.7-.28-2.05 0-2.05S.34-1.7.12-1.55C.1-1.5.14-1.5.28-1.46.5-1.35.5-.9.3-.7L.32 0Z")),e.restore(),e.setLineDash([])),Sn(e,"26 December",2.3,3.82,.3,Q.crimson)}),Zo=i=>Pt(1.9,3.1,e=>{Yi(e,.95,2.62,Dn.s,{skin:0,shirt:Q.gold,hair:"curl",hat:1,legs:Q.crimson,pose:"up"});let t=i.length;He(e,.06,2.62,1.78,.4,Q.crimson,.08),Sn(e,i,.95,2.83,Math.min(.27,2.5/Math.max(t,6)),Q.cream)}),Yo=[4.2,5.4],Tc=(i,e,t,n)=>Ji(...Yo,s=>{let[r,a]=Yo;He(s,0,0,r,a,"#ecebe2"),s.save(),i<0&&(s.translate(r,0),s.scale(-1,1)),n?.(s,r,a),s.restore();let o=s.createLinearGradient(i<0?r:0,0,i<0?r-.7:.7,0);if(o.addColorStop(0,"rgb(60 20 10 / .34)"),o.addColorStop(1,"rgb(60 20 10 / 0)"),s.fillStyle=o,s.fillRect(0,0,r,a),i<0&&e&&Sn(s,e,.35,a-.62,.74,Q.crimson,"left"),i>0&&t){let l=.44;s.font=`${l}px ${Cu}`,l=Math.min(l,l*3.5/s.measureText(t).width),Sn(s,t,r-.35,a-.58,l,Q.crimson,"right")}},140),qi=(i,e,t,n,s)=>nt(i,e,t,n,s),Ac=[(i,e,t)=>{He(i,0,2.6,e,1.35,"#cfc4b4");for(let n=0;n<5;n++)He(i,.1+n*.95,3.24,.5,.07,Q.cream)},(i,e)=>{for(let t=0;t<9;t++){let n=t/9*Math.PI-Math.PI/2;ft(i,`M0 2.4L${Math.cos(n)*4.4} ${2.4+Math.sin(n)*4.4}L${Math.cos(n+.17)*4.4} ${2.4+Math.sin(n+.17)*4.4}Z`,"#e9cf9a")}},i=>{qi(i,0,2.3,2.7,"#d9a94e"),qi(i,0,2.3,2.45,"#e8c47a")},i=>{qi(i,0,2.3,3.2,"#dfe6e6"),qi(i,0,2.3,2.2,"#f2f4f2")},i=>{qi(i,0,2.4,2.9,"#a9c094"),qi(i,0,2.4,2.62,"#bfd1ac")},i=>{qi(i,0,2.4,3.1,"#e6c98e")}],Vu=i=>Ji(1,1,e=>{He(e,0,0,1,1,i%2?Q.cream:Q.red);let t=i%2?Q.red:Q.cream;({1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.27,.22],[.73,.22],[.27,.5],[.73,.5],[.27,.78],[.73,.78]]})[i].forEach(([s,r])=>nt(e,s,r,.1,t))},160),Hu=(i,e)=>Ji(1,1,t=>{He(t,0,0,1,1,i);for(let n=0;n<16;n++)nt(t,n%4*.27+.1,Math.floor(n/4)*.27+.1,.035,e);He(t,.42,0,.16,1,e),He(t,0,.42,1,.16,e)},160),Wu=(i,e,t)=>Ji(6,1,n=>{He(n,0,0,6,1,i);let s="M0 0";for(let r=0;r<20;r++){let a=.22+r*37%5*.06;s+=`V${a}a.15 .15 0 0 0 .3 0`}ft(n,s+"V0Z",e);for(let r=0;r<30;r++)nt(n,.1+r*.2,.72+r%2*.12,.04,t)},120),wc=i=>Ji(2,2,e=>{He(e,0,0,2,2,i?Q.green:Q.crimson),e.translate(1,1),e.strokeStyle=Q.cream,e.lineWidth=.03,e.beginPath(),e.arc(0,0,.76,0,7),e.stroke();for(let t=0;t<44;t++)nt(e,Math.cos(t/7)*.86,Math.sin(t/7)*.86,.022,Q.cream);ft(e,"M-.32-.2h.58l-.05.42c-.02.1-.08.14-.16.14h-.18c-.08 0-.12-.04-.14-.14z",Q.cream),e.strokeStyle=Q.cream,e.lineWidth=.07,e.beginPath(),e.arc(.27,0,.14,-1.4,1.5),e.stroke(),Sn(e,"1 coffee",0,.55,.2,Q.cream)},128),$o=()=>Ji(4,4,i=>{He(i,0,0,4,4,"#6d0a08");for(let e of[0,1])i.save(),e&&(i.translate(4,0),i.rotate(Math.PI/2)),He(i,.8,0,1.05,4,"rgb(20 0 0 / .46)"),He(i,2.5,0,.25,4,"rgb(20 0 0 / .32)"),He(i,3.36,0,.035,4,"rgb(255 200 180 / .22)"),i.restore();i.strokeStyle="rgb(0 0 0 / .16)",i.lineWidth=.014;for(let e=-4;e<4;e+=.05)i.beginPath(),i.moveTo(e,0),i.lineTo(e+4,4),i.stroke()},200),Xu=()=>Ji(4.45,5.7,i=>{He(i,0,0,4.45,5.7,"#8d0b13");let e=4.45,t="#edc772";i.strokeStyle=t,i.lineWidth=.045,i.strokeRect(.28,.28,e-.56,5.14),i.lineWidth=.018,i.strokeRect(.38,.38,e-.76,4.94);for(let[n,s]of[[.7,.7],[e-.7,.7],[.7,5],[e-.7,5]])for(let r=0;r<6;r++){let a=r*Math.PI/3;rt(i,[[n,s],[n+Math.cos(a)*.19,s+Math.sin(a)*.19]],.035,t),nt(i,n+Math.cos(a)*.19,s+Math.sin(a)*.19,.032,t)}Sn(i,"Half",e/2,1.2,.98,t),Sn(i,"a Song",e/2,2.05,.82,t),i.save(),i.translate(e/2,4.32),i.rotate(-.42),ft(i,"M-.36.2C-.52-.02-.36-.2-.2-.22-.12-.36.12-.36.2-.22.36-.2.52-.02.36.2.44.5.2.62 0 .62S-.44.5-.36.2Z",t),nt(i,0,.02,.1,"#8d0b13"),rt(i,[[0,-.2],[0,-.92]],.085,t),He(i,-.09,-1.14,.18,.27,t,.03),rt(i,[[-.12,.34],[.12,.34]],.05,"#8d0b13"),i.restore(),Sn(i,"a Christmasified story",e/2,5.13,.2,t)},170),qu=()=>{let i=Gr(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgb(255 224 150 / 1)"),t.addColorStop(.25,"rgb(255 186 80 / .5)"),t.addColorStop(1,"rgb(255 150 40 / 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),i};var Ju="data:image/webp;base64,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";var Zu="data:image/webp;base64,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";var[cn,Zi]=Yo,$s=6,en=.2,It=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bn=(i,e,t)=>i+(e-i)*t,Ks=i=>i*i*(3-2*i),Vr=()=>new Promise(i=>setTimeout(i,0)),Ai=(i,e,t)=>new G(i,e,t);async function $u(i,{onLit:e=()=>{},onTap:t=()=>{},small:n=!1}={}){await document.fonts.load("40px Chonburi");let s=new Br({canvas:i,antialias:!n,powerPreference:"high-performance"});s.outputColorSpace=Vt,s.toneMapping=_n,s.shadowMap.enabled=!0,s.shadowMap.type=Si,s.shadowMap.autoUpdate=!1;let r=new ws;r.background=new We("#2a0404"),r.fog=new As("#2a0404",13,30);let a=new Ht(32,1,.1,60),o={value:40},l=B=>(B.onBeforeCompile=p=>{p.uniforms.uColour=o,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
vW = (modelMatrix * wq).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
uniform float uColour;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
float far_ = distance(vW, vec3(-.7, 1.2, .6)) - uColour;
float g_ = dot(gl_FragColor.rgb, vec3(.3, .59, .11));
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(g_ * .92, g_ * .95, g_), smoothstep(-.25, .25, far_));
gl_FragColor.rgb += vec3(1., .72, .3) * .55 * smoothstep(.45, 0., abs(far_)) * step(.01, uColour);`)},B),c=B=>l(new Us({roughness:1,metalness:0,...B})),h=Math.min(8,s.capabilities.getMaxAnisotropy()),f=B=>{let p=B.isTexture?B:new Cs(B);return p.colorSpace=Vt,p.anisotropy=h,p},d=new Os("#ffe9d2","#5a1a14",1.7);r.add(d);let u=new zs("#fff0dc",2.5);u.position.set(-4.5,9,6.5),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-7,right:7,top:7,bottom:-6,near:1,far:24}),u.shadow.mapSize.set(n?1024:1536,n?1024:1536),u.shadow.bias=-6e-4,u.shadow.normalBias=.03,u.shadow.radius=5,r.add(u);let x=new Bs("#ffb765",0,14,1.6);x.position.set(0,3.6,1.2),r.add(x);let M=f($o());M.wrapS=M.wrapT=Ui,M.repeat.set(9,9);let g=new je(new on(44,44),c({map:M}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,r.add(g);let m=new wt;r.add(m);let T=c({color:"#8d0b13"}),E=c({color:"#d8d2c2"}),y=(B,p,R,F)=>{let U=new je(new In(B,p,R),F);return U.castShadow=U.receiveShadow=!0,U},A=y(cn+.25,.06,Zi+.3,T);A.position.set((cn+.25)/2,.03,0),m.add(A);let b=y(cn,en-.065,Zi,E);b.position.set(cn/2,.06+(en-.065)/2,0),m.add(b);let _=y(cn,en-.065,Zi,E);_.position.set(-cn/2,.06+(en-.065)/2,0),m.add(_);let S=["","5:00 PM","5:45 PM","6:45 PM","7:30 PM","7:45 PM"],O=["Before it started","Games and challenges","Jamming session","Christmas special games","Snacks time","Group pictures"],L=S.map((B,p)=>f(Tc(-1,B||"Mysuru","",Ac[p]))),C=O.map((B,p)=>f(Tc(1,"",B,Ac[p]))),N=B=>{let p=new on(cn,Zi);p.rotateX(-Math.PI/2),p.translate(B*cn/2,en,0);let R=new je(p,c({map:B<0?L[0]:C[0]}));return R.receiveShadow=!0,m.add(R),R},H=N(-1),P=N(1),V=new wt;V.position.set(0,en+.02,0),m.add(V);let Y=y(cn+.25,.07,Zi+.3,T);Y.position.set((cn+.25)/2,.035,0),V.add(Y);let W=new je(new on(cn+.25,Zi+.3),c({map:f(Xu()),roughness:.75}));W.rotation.x=-Math.PI/2,W.position.set((cn+.25)/2,.0712,0),W.receiveShadow=!0,V.add(W);let oe=f(await new zi().loadAsync(Zu)),X=new je(new on(9.6,2.87),c({map:oe,transparent:!0,alphaTest:.4,color:"#ffb0a4"}));X.rotation.x=-Math.PI/2,X.castShadow=!0,m.add(X);let te=22,ie=B=>{let p=new Bt,R=(te+1)*2,F=new Float32Array(R*2),U=[];for(let D=0;D<=te;D++){let j=D/te,ce=B?1-j:j;if(F.set([ce,1,ce,0],D*4),D<te){let ne=D*2,he=ne+2,ve=ne+1,Pe=ne+3;B?U.push(ne,he,ve,he,Pe,ve):U.push(ne,ve,he,he,ve,Pe)}}return p.setAttribute("position",new Jt(new Float32Array(R*3),3)),p.setAttribute("uv",new Jt(F,2)),p.setIndex(U),p},Ee=new je(ie(!1),c({map:C[0]})),Ne=new je(ie(!0),c({map:L[0]}));for(let B of[Ee,Ne])B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1,m.add(B);let K=B=>{let p=Math.PI*Ks(B),R=Math.sin(Math.PI*B)*1.15,F=Ee.geometry.attributes.position,U=Ne.geometry.attributes.position,D=0,j=0;for(let ce=0;ce<=te;ce++){let ne=It(p-R*(ce/te),0,Math.PI),he=-Math.sin(ne),ve=Math.cos(ne),Pe=.006;for(let Ve of[0,1]){let we=(Ve?1:-1)*Zi/2;F.setXYZ(ce*2+Ve,D+he*Pe,en+.012+j+ve*Pe,we),U.setXYZ(ce*2+Ve,D-he*Pe,en+.012+j-ve*Pe,we)}D+=Math.cos(ne)*cn/te,j+=Math.sin(ne)*cn/te}for(let ce of[Ee.geometry,Ne.geometry])ce.attributes.position.needsUpdate=!0,ce.computeVertexNormals()},_e=[],Ae={},xe=(B,p=1)=>{let R=f(B),F=B.width/(B.px??150)*p,U=B.height/(B.px??150)*p,D=new on(F,U);D.translate(0,U/2,0);let j=new wt,ce=new je(D,c({map:R,alphaTest:.5,side:Xt}));ce.castShadow=ce.receiveShadow=!0,j.add(ce);for(let ne of[1,2]){let he=new je(D,c({map:R,alphaTest:.5,side:Xt,color:"#8f8a7e"}));he.position.z=-.014*ne,j.add(he)}return j.userData={w:F,h:U,map:R},j},Se=(B,p)=>(B.px=p,B),ye=(B,p,R,F,{ry:U=0,d:D=0,kind:j="hinge",tap:ce,y:ne=0,sway:he=0}={})=>{let ve=new wt;ve.position.set(R,en+.015+ne,F),ve.rotation.y=U,ve.add(p),ve.visible=!1,m.add(ve);let Pe={spread:B,g:ve,obj:p,kind:j,d:D,tap:ce,y:ne,sway:he,r:0,v:0,fold:F<0?1:-1,wob:0,wv:0,phase:_e.length*1.7};return _e.push(Pe),ce&&!Ae[B]&&(Ae[B]=Pe),Pe},ke=(B,p)=>t(B,p);ye(0,xe(yc(8,2.2,0)),0,-2.45,{d:0}),ye(0,xe(yc(8,1.6,1)),0,-2.05,{d:.1}),ye(0,xe(Iu()),.75,-1.35,{d:.2}),ye(0,xe(Jo(0)),-2.9,-1,{d:.3}),ye(0,xe(Jo(1),.8),3.5,-.75,{d:.38});let Ue=ye(0,xe(Mc()),-1.85,-.45,{d:.34,tap:()=>ui.light(!Nt)});ye(0,xe(Mc()),3.05,.1,{d:.4,tap:()=>ui.light(!Nt)});let it=f(await new zi().loadAsync(Ju)),at=[],Xe=B=>{let p=2.35*B,R=p*1243/960,F=new on(p,R);F.translate(0,R/2,0);let U=new wt;for(let ce of[0,1,2]){let ne=new je(F,c({map:it,alphaTest:.5,side:Xt,color:ce?"#8f8a7e":"#ffffff"}));ne.position.z=-.014*ce,ne.castShadow=!ce,ne.receiveShadow=!ce,U.add(ne)}let D=xe(ku(),.49*B),j=new wt;return j.position.set(-.085*B,R*.892,.03),D.rotation.z=-.17,j.add(D),U.add(j),at.push(j),U},St=B=>{B.wv+=5,ke("guitar",B)};ye(0,Xe(1),-.75,.75,{d:.5,tap:St}),await Vr(),ye(1,xe(Lu(7.4)),0,-2.3,{kind:"hang",y:2.6,d:.1}),Ae[1]=null,ye(1,xe(Ti([[0,.85,"up"],[1,1.95,"one"],[3,3,"clap"]],3.7)),-2.05,-1.25,{d:.2,ry:.16,tap:B=>{B.wv+=6,ke("clap",B)}}),ye(1,xe(Ti([[2,.75,"clap"],[5,1.8,"up",{flip:1}],[4,2.9,"one",{flip:1}]],3.7)),2.05,-1.25,{d:.3,ry:-.16,tap:B=>{B.wv+=6,ke("clap",B)}});let xt=(B,p)=>{let R=new je(new In(p,p,p),B);R.castShadow=R.receiveShadow=!0;let F=new wt;return R.position.y=p/2,F.add(R),F.userData.cube=R,F},zt=[1,6,2,5,3,4].map(B=>c({map:f(Vu(B))})),pt=B=>{let p=B.obj.userData.cube;B.roll={t:0,from:p.quaternion.clone(),to:new an().setFromEuler(new mn(Math.floor(Math.random()*4)*Math.PI/2,Math.floor(Math.random()*4)*Math.PI/2+B.phase%.5,Math.floor(Math.random()*4)*Math.PI/2)),ax:Ai(Math.random()-.5,0,1).normalize()},ke("dice",B)};ye(1,xt(zt,1),-.75,.75,{kind:"grow",d:.4,ry:.5,tap:pt}),Ae[1]=_e.at(-1),ye(1,xt(zt,.72),.8,1.15,{kind:"grow",d:.5,ry:-.35,tap:pt});let hn=B=>{B.wv+=9,ke("laugh",B)};ye(1,xe(Sc("Ha ha!")),-3.35,-.9,{y:2.55,d:.55,tap:hn,sway:1}),ye(1,xe(Sc("Again!",Q.gold)),3.35,-.95,{y:2.55,d:.6,tap:hn,sway:1}),await Vr(),ye(2,xe(Nu(),1.06),0,-2.1,{d:0}),ye(2,Xe(1.12),-.95,-.35,{d:.28,tap:St}),ye(2,xe(Du()),1.15,.15,{d:.4,tap:B=>{B.wv+=4,ke("bell",B)}}),ye(2,xe(Ti([[3,.75,"mic"]],1.5),1.12),1.62,-.2,{d:.36,tap:B=>{B.wv+=5,ke("voice",B)}}),ye(2,xe(Ti([[1,.75,"clap"]],1.5),1.05),2.75,-.8,{d:.42,ry:-.2,tap:B=>{B.wv+=6,ke("clap",B)}}),[[-2.7,2.5,-.5,0],[.15,3,-.7,1],[2.55,2.75,-.4,2],[-1.9,3.15,-.9,2]].forEach(([B,p,R,F],U)=>ye(2,xe(Uu(F),.85),B,R,{y:p,d:.5+U*.05,sway:1.6,tap:D=>{D.wv+=10,ke("note"+U,D)}})),ye(2,xe(Fu(7)),0,1.4,{d:.6,sway:.7,tap:B=>{B.wv+=7,ke("clap",B)}}),await Vr();let bt=new wt,tn=Ou();[0,1,2].forEach(B=>{let p=xe(tn);p.rotation.y=B*Math.PI/3,bt.add(p)}),ye(3,bt,0,-.85,{kind:"grow",d:.2,tap:B=>{B.spin=(B.spin??0)+5,ke("bell",B)}}),ye(3,xe(Ti([[0,.8,"one",{hat:1}],[4,1.95,"clap",{hat:1}]],2.8)),-2.5,-.55,{d:.35,ry:.2,tap:B=>{B.wv+=6,ke("clap",B)}}),ye(3,xe(Ti([[2,.8,"up",{hat:1}],[5,1.95,"side",{hat:1}]],2.8)),2.5,-.55,{d:.4,ry:-.2,tap:B=>{B.wv+=6,ke("laugh",B)}}),[[-1.25,.9,.75,Q.green,Q.gold],[1.3,1,.9,Q.crimson,Q.cream],[.55,1.45,.55,Q.gold,Q.crimson]].forEach(([B,p,R,F,U],D)=>ye(3,xt(Array(6).fill(c({map:f(Hu(F,U))})),R),B,p,{kind:"grow",d:.5+D*.06,ry:D-.8,tap:j=>{j.hop=1,ke("bell",j)}})),[[-3.2,2.5,-1.9,0],[3.2,2.7,-1.8,1],[-1.75,3.2,-2.1,2],[1.8,3.3,-2.1,0]].forEach(([B,p,R,F],U)=>ye(3,xe(Se(bc(F),120),.8),B,R,{kind:"hang",y:p,d:.3+U*.06,sway:1,tap:D=>{D.spin=(D.spin??0)+7,ke("bell",D)}})),await Vr();let Tt=new wt,nn=[[0,0],[.72,0],[.8,.06],[1.02,.9],[1.12,1.5],[1.17,1.52],[1.1,1.5],[1,.95],[0,.9]].map(([B,p])=>new Re(B,p)),z=c({color:"#f4f5ef",side:Xt,roughness:.8}),Gt=new je(new Ps(nn,48),z);Gt.position.y=.16,Gt.castShadow=Gt.receiveShadow=!0,Tt.add(Gt);let ut=new je(new Vn(1.09,1.02,.34,48,1,!0),c({map:f(Wu(Q.crimson,Q.crimson,Q.gold))}));ut.position.y=1.12,Tt.add(ut);let ct=new je(new Ls(.42,.1,12,28),z);ct.position.set(1.28,.95,0),ct.castShadow=!0,Tt.add(ct);let ge=new je(new Vn(1.75,1.3,.12,48),c({color:Q.crimson}));ge.position.y=.06,ge.castShadow=ge.receiveShadow=!0,Tt.add(ge);let yt=c({color:"#5a2e14",roughness:.5}),Le=new je(new Vn(1.06,1.06,.02,48),yt);Le.position.y=1.5,Le.receiveShadow=!0,Tt.add(Le);let Oe=[0,1,2].map(B=>{let p=xe(Bu(B),.95);return p.position.set((B-1)*.55,1.55,B%2*.25-.1),Tt.add(p),p}),w=[0,1,2,3].map(B=>{let p=new je(new In(.42,.42,.42),c({color:"#dcebee",roughness:.3}));return p.position.set(Math.cos(B*1.7)*.5,1.6,Math.sin(B*1.7)*.45),p.rotation.set(B,B*2,B*.7),p.castShadow=!0,p.scale.setScalar(.001),Tt.add(p),p}),v=0,k=0;ye(4,Tt,-.35,-.35,{kind:"grow",d:.2,tap:B=>{v=1-v,B.wv+=3,ke(v?"ice":"bell",B)}});let se=[c({color:Q.maroon}),c({map:f(wc(0))}),c({map:f(wc(0))})];[[-2.9,.5,.3],[2.35,1.35,-.4],[-2.2,1.55,.6]].forEach(([B,p,R],F)=>{let U=new wt,D=new je(new Vn(.56,.56,.1,40),se);D.rotation.x=Math.PI/2,D.rotation.y=Math.PI/2,D.position.y=.56,D.castShadow=!0,U.add(D),ye(4,U,B,p,{kind:"grow",d:.4+F*.07,ry:R,tap:j=>{j.spin=(j.spin??0)+14,j.hop=1,ke("coin",j)}})}),ye(4,xe(zu(),1.1),2.65,-.8,{d:.3,ry:-.22}),ye(4,xe(Gu(),.95),1.75,.55,{d:.5,ry:-.2,tap:B=>{B.wv+=9,ke("bell",B)}}),ye(4,xe(Ti([[5,.75,"side"]],1.5)),-2.95,-1.05,{d:.34,ry:.25}),await Vr();let ee=1.08,de=ye(5,xe(kr(),ee),0,-1.25,{d:.1,tap:()=>pe()});ye(5,Xe(.72),-3.05,.35,{d:.35,ry:.25,tap:St}),ye(5,xe(Jo(1),.9),3.45,-.6,{d:.4}),[[-1.5,1,0],[2.3,.75,1]].forEach(([B,p,R])=>{let F=new wt,U=new je(new Vn(.42,.42,.08,36),se);U.position.y=.04,U.castShadow=!0,U.rotation.y=1,F.add(U),ye(5,F,B,p,{kind:"grow",d:.5,tap:D=>{D.hop=1,ke("coin",D)}})});let ue=null,J=null,Z=0,pe=()=>{Z=1,ke("camera",de)},I=new wt;r.add(I);let $=[];for(let[B,p,R]of[[-3.1,5.3,1.1],[-1.2,6,.9]]){let F=new Bi([Ai(-9,p+.6,B),Ai(-4.5,p-R,B),Ai(0,p,B),Ai(4.5,p-R,B),Ai(9,p+.6,B)]);I.add(new je(new Ns(F,60,.018,5),c({color:"#170202"})));for(let U=1;U<26;U++)$.push(F.getPoint(U/26))}let q=new Di({color:"#ffe7ae"}),me=new Fi(new Is(.085,10,8),q,$.length),le=new et;$.forEach((B,p)=>me.setMatrixAt(p,le.makeScale(1,1.4,1).setPosition(B.x,B.y-.13,B.z))),I.add(me);let fe=new Bt;fe.setAttribute("position",new Jt(new Float32Array($.flatMap(B=>[B.x,B.y-.13,B.z])),3));let Ce=new Oi({map:f(qu()),size:1.5,transparent:!0,depthWrite:!1,blending:Ws,fog:!1});I.add(new Rs(fe,Ce));let Ge=n?70:130,re=new Fi(new on(.3,.3),c({map:f(bc(0)),alphaTest:.4,side:Xt}),Ge),Ie=Array.from({length:Ge},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);re.frustumCulled=!1,r.add(re);let ze=new an,Me=new mn,tt=Ai(1,1,1),At=Ai(),Tn=[{a:-.42,e:1.02,d:11,x:1.25,y:.1,z:.1},{a:-.2,e:.3,d:11.6,x:0,y:1.3,z:0},{a:.3,e:.5,d:12,x:0,y:1.05,z:-.1},{a:-.26,e:.25,d:12,x:0,y:1.5,z:0},{a:.34,e:.36,d:12.2,x:0,y:1.45,z:0},{a:.36,e:.58,d:11.4,x:0,y:.85,z:0},{a:0,e:.26,d:11,x:0,y:1.6,z:0}],ji=1,wi=1,Qs=!0,hi=0,sn=0,Nt=!1,Kt=40,es=0,js=0,Ei=0,er=0,ts=0,Yn=0,rn=0,ui={set(B){hi=It(B,0,$s+.999)},jump(B){hi=sn=It(B,0,$s+.999)},light(B){Nt!==B&&(Nt=B,B&&(Kt=Math.max(Kt,.02),ke("lights")),e(B))},get lit(){return Nt},get u(){return sn},get cold(){return v},act(B){let p=Ae[B];p?.g.visible&&p.tap(p)},redraw(){Wr=0},quality(B){Xr=[2,3,6,10][B]},pointer(B,p){Ei=B,er=p},drag(B){js=It(B,-.9,.9)},resize(B,p,R,F){ji=B,wi=p,Qs=B/p>1.05,s.setPixelRatio(R),s.setSize(B,p,!1),a.aspect=B/p,F?a.clearViewOffset():Qs?a.setViewOffset(B,p,-B*.185,0,B,p):a.setViewOffset(B,p,0,p*(B/p>.62?.22:.17),B,p),a.updateProjectionMatrix()},pick(B,p){let R=new ks;R.setFromCamera(new Re(B,p),a);let F=_e.filter(j=>j.g.visible&&j.tap&&j.r>.6),U=R.intersectObjects(F.map(j=>j.g),!0)[0];if(!U)return null;let D=U.object;for(;D&&!F.some(j=>j.g===D);)D=D.parent;return F.find(j=>j.g===D)},tap(B,p){let R=ui.pick(B,p);return R?.tap(R),!!R},join(B){ue&&(_e.splice(_e.indexOf(ue),1),m.remove(ue.g)),ue=ye(5,xe(Zo(B),ee*.98),(Dn.x-2.3)*ee,-1.08,{d:0,y:(4.3-Dn.base)*ee-.44,tap:p=>{p.wv+=8,ke("laugh",p)}}),ue.r=0,J||(J=f(kr(!0)),de.obj.children.forEach(p=>{p.material.map=J})),setTimeout(pe,700),Ri=1},frame:Ci,sim(B){Ci.dry=1,Ci(B),Ci.dry=0},dispose(){s.dispose()},info:()=>({u:sn,calls:s.info.render.calls,tris:s.info.render.triangles})},Ri=0,Wr=0,Xr=2;function Ci(B){B=Math.min(B,.05),rn+=B,sn+=(hi-sn)*(1-Math.exp(-B*6.5)),Math.abs(hi-sn)<4e-4&&(sn=hi);let p=Math.min($s,Math.floor(sn)),R=sn-p,F=p<$s?It((R-.42)/.5):0,U=p-1,D=p;sn>=1.5&&!Nt&&ui.light(!0);let j=p===0&&F<.02?40:p===0&&!Nt?bn(12,0,It(F*1.35)):Nt?40:0;p===0&&!Nt?Kt=j:j>Kt?Kt=Math.min(j,Kt+B*(3+Kt*1.6)):Kt=Math.max(j,Kt-B*26),o.value=Kt;let ce=It(Kt/6),ne=p===0&&F<.02?1:ce;x.intensity=bn(0,p===0?bn(30,15,F):15,ne)+Math.sin(rn*9)*.25*ne,Ce.opacity=ne*(.85+Math.sin(rn*2.1)*.08),q.color.setRGB(bn(.16,1,ne),bn(.13,.86,ne),bn(.12,.56,ne)),d.intensity=bn(1.2,1.35,ne)+Z*5,u.intensity=bn(1.7,2.2,ne),Z=Math.max(0,Z-B*2.2);for(let ae of at){let Ze=ae.userData,st=Nt?1:0;Ze.y??=st,Ze.v??=0,Ze.v+=((st-Ze.y)*90-Ze.v*11)*B,Ze.y+=Ze.v*B,ae.position.y=(Ze.base??=ae.position.y)+(1-Ze.y)*3.2,ae.visible=Ze.y>.08,ae.rotation.z=(1-Ze.y)*.8}let he=p===0?Ks(F):1;V.rotation.z=Math.PI*he,V.position.y=bn(en+.02,.075,he),_.visible=H.visible=he>.985;let ve=It(R/.4);X.visible=p===0&&ve<1,X.position.set(2.1+Ks(ve)*1.4,en+.16+Math.sin(ve*3.1)*.9,.95+ve*1.2),X.rotation.z=Ks(ve)*.5,X.scale.setScalar(1-Ks(It(ve*1.6-.6))*.999);let Pe=p>0&&F>0&&F<1;Ee.visible=Ne.visible=Pe;let Ve=p===0?0:F>=1?D:U,we=p===0?0:F>0?D:U;H.material.map!==L[Ve]&&(H.material.map=L[Ve]),P.material.map!==C[we]&&(P.material.map=C[we]),Pe&&(Ee.material.map=C[U],Ne.material.map=L[D],K(F));for(let ae of _e){let Ze=0,st=ae.g.position.x;if(ae.spread===U&&p>0)Ze=1-It((F-ae.d*.12)/.3);else if(ae.spread===D&&p<$s){let Qo=st<-.6?.8:st<.6?.7:.58;Ze=It((F-Qo-ae.d*.16)/.16)}ae===ue&&ae.spread===U&&(Ze=1);let vt=ae.kind==="hang"?60:95;if(ae.v+=((Ze-ae.r)*vt-ae.v*11.5)*B,ae.r+=ae.v*B,Ze===0&&ae.r<.02&&(ae.r=0,ae.v=0),ae.g.visible=ae.r>.012,!ae.g.visible)continue;ae.wv+=(-ae.wob*120-ae.wv*7)*B,ae.wob+=ae.wv*B;let Mt=ae.r,un=ae.obj,Rc=Math.sin(rn*1.3+ae.phase)*.012*(1+ae.sway*3);if(ae.kind==="hinge"?(un.rotation.x=ae===ue?Math.max(0,1-Mt)*Math.PI/2+Math.abs(ae.wob)*.1:ae.fold*(1-Mt)*Math.PI/2+ae.wob*.12,un.rotation.z=Rc+ae.wob*.05,ae.y&&(ae.g.position.y=en+.015+ae.y*It(Mt)+Math.sin(rn*1.1+ae.phase)*.05*ae.sway)):ae.kind==="grow"?(un.scale.set(bn(.7,1,It(Mt)),Math.max(.001,Mt),bn(.7,1,It(Mt))),un.rotation.z=ae.wob*.06):(ae.g.position.y=en+ae.y+(1-Mt)*4,un.rotation.z=Rc),ae.spin&&(un.rotation.y+=ae.spin*B,ae.spin*=Math.exp(-B*1.7),Math.abs(ae.spin)<.05&&(ae.spin=0)),ae.hop&&(ae.hop=Math.max(0,ae.hop-B*1.8),ae.g.position.y=en+.015+ae.y+Math.sin(ae.hop*Math.PI)*.75),ae.roll){let Qo=un.userData.cube,Jn=ae.roll;Jn.t=Math.min(1,Jn.t+B*1.25);let Cc=1-(1-Jn.t)**3;Qo.quaternion.copy(Jn.from).slerp(Jn.to,Cc).premultiply(ze.setFromAxisAngle(Jn.ax,(1-Cc)*9)),ae.g.position.y=en+.015+Math.abs(Math.sin(Jn.t*Math.PI*2))*(1-Jn.t)*1.5,Jn.t===1&&(ae.roll=null)}}k+=(v-k)*(1-Math.exp(-B*6)),w.forEach((ae,Ze)=>{ae.scale.setScalar(Math.max(.001,k)),ae.position.y=1.66+Math.sin(rn*1.6+Ze)*.03+(1-k)*1.6}),Oe.forEach((ae,Ze)=>{ae.scale.set(1,Math.max(.001,1-k),1),ae.rotation.y=Math.sin(rn*.9+Ze*2)*.5,ae.position.y=1.55+Math.sin(rn*1.2+Ze)*.05}),yt.color.set(k>.5?"#a8794f":"#5a2e14"),Ri=Math.max(0,Ri-B*.16);let Ye=Math.max(Ri,p===0?.22*(1-F):0,1-Math.min(1,Math.abs(sn-4.2)*1.5)),gt=Math.round(Ge*It(Ye*1.3));re.count=gt;for(let ae=0;ae<gt;ae++){let[Ze,st,vt,Mt]=Ie[ae],un=(st+rn*(.055+vt*.05))%1;At.set((Ze-.5)*13+Math.sin(rn*.7+Mt*9)*.4,7.2-un*7.1,(vt-.5)*8),ze.setFromEuler(Me.set(rn*(Mt+.3),rn*(Ze+.2),Mt*6)),tt.setScalar((.6+Mt*.8)*It(un*9)),re.setMatrixAt(ae,le.compose(At,ze,tt))}gt&&(re.instanceMatrix.needsUpdate=!0),ts+=(Ei-ts)*(1-Math.exp(-B*4)),Yn+=(er-Yn)*(1-Math.exp(-B*4)),es+=(js-es)*(1-Math.exp(-B*7));let ht=Tn[p],lt=Tn[Math.min(p+1,$s)],Ut=Ks(It((R-.3)/.66)),Te=ae=>bn(ht[ae],lt[ae],Ut),kt=Math.sin(Math.PI*F)*(p?.2:.05),Qe=Te("a")+ts*.13+es,An=It(Te("e")+kt-Yn*.05,.1,1.4),Dt=Qs?1.4*Math.max(1,1.55/(ji/wi)):It(.92/(ji/wi),1.7,2.4)*.98,Fn=Te("d")*Dt,wn=Te("x"),On=Te("y"),$e=Te("z");a.position.set(wn+Math.sin(Qe)*Math.cos(An)*Fn,On+Math.sin(An)*Fn,$e+Math.cos(Qe)*Math.cos(An)*Fn),a.lookAt(wn,On,$e),r.fog.near=Fn+3,r.fog.far=Fn+17,Ci.dry||(Wr++%Xr===0&&(s.shadowMap.needsUpdate=!0),s.render(r,a))}return K(0),ui}var $i=i=>440*2**((i-69)/12),Ec=[[43,59,62,67],[42,57,62,66],[40,59,64,67],[48,60,64,67],[43,59,62,67],[50,57,62,66],[48,60,64,67],[50,57,62,66]],D0=[0,2,3,1,2,3,1,2],F0=[[71,2,74,2,76,1,74,3],[69,2,71,2,69,4],[67,2,71,2,76,2,74,2],[72,2,71,2,67,4],[71,2,74,2,79,3,78,1],[76,2,74,2,69,4],[72,2,76,2,74,2,71,2],[69,3,71,1,69,4]],O0=[69,2,66,2,67,4],B0=[{half:1},{half:1},{drum:1},{drum:1,voice:1},{drum:1,voice:1,bell:1},{soft:1,bell:1,pad:1},{drum:1,voice:1,bell:1,pad:1}];function Ku(){let i,e,t,n=0,s=0,r,a=0,o=!1,l=!1,c={},h=(y,A,b,_,S)=>{y.gain.setValueAtTime(1e-4,A),y.gain.linearRampToValueAtTime(_,A+b),y.gain.exponentialRampToValueAtTime(1e-4,A+b+S)},f=(y,A,b,_,S,O,L)=>{let C=i.createOscillator(),N=i.createGain();C.type=y,C.frequency.setValueAtTime(A,b),L&&C.frequency.exponentialRampToValueAtTime(L,b+O),h(N,b,S,_,O),C.connect(N).connect(e),C.start(b),C.stop(b+S+O+.05)},d=(y,A,b,_,S=1)=>{let O=i.createBufferSource(),L=i.createBiquadFilter(),C=i.createGain();O.buffer=t,L.type="bandpass",L.frequency.value=_,L.Q.value=S,h(C,y,.004,A,b),O.connect(L).connect(C).connect(e),O.start(y,Math.random()),O.stop(y+b+.1)},u=(y,A,b)=>{let _=i.sampleRate;if(!c[y]){let L=Math.floor(_*1.7),C=i.createBuffer(1,L,_),N=C.getChannelData(0),H=Math.round(_/$i(y)),P=0;for(let V=0;V<H;V++)P=P*.45+(Math.random()*2-1)*.55,N[V]=P;for(let V=H;V<L;V++)N[V]=(N[V-H]+N[V-H+1])*.498;for(let V=0;V<1500;V++)N[L-1-V]*=V/1500;c[y]=C}let S=i.createBufferSource(),O=i.createGain();S.buffer=c[y],O.gain.value=b,S.connect(O).connect(e),S.start(A)},x=(y,A,b)=>{f("sine",$i(y),A,b,.003,1.1),f("sine",$i(y)*2.76,A,b*.3,.003,.4)},M=(y,A)=>{d(y,A,.04,1500,.9),d(y+.018,A,.11,1300,.9)},g=60/100/2,m=(y,A)=>{let b=y>>3,_=y%8,S=B0[a],O=o&&a===7&&b===7;if(S.half&&b>=4)return;let L=O?Ec[0]:Ec[b],C=S.soft?.26:.36;S.half&&b===3&&_>4||(u(L[D0[_]],A,C*(_%4?.8:1)),_===0&&u(L[0]-(L[0]>47,0),A,C)),S.drum&&(_%4===0&&f("sine",120,A,.34,.003,.16,46),_%4===2&&M(A,.2),_%2&&d(A,.035,.04,6500,1.5)),S.pad&&_===0&&L.slice(1).forEach(P=>f("triangle",$i(P),A,.028,.3,g*8));let N=O?O0:F0[b],H=0;for(let P=0;P<N.length;P+=2)H===_&&(S.voice&&f("triangle",$i(N[P]),A,.11,.03,g*N[P+1]*.95),S.bell&&(_%4===0||S.soft)&&x(N[P]+12,A,.05)),H+=N[P+1];O&&_===4&&[67,71,74,79].forEach((P,V)=>x(P+12,A+V*.07,.06))},T=()=>{for(;s<i.currentTime+.14;)m(n,s),n=(n+1)%64,s+=g},E={guitar:y=>Ec[0].concat(71,79).forEach((A,b)=>u(A,y+b*.028,.4)),clap:y=>{M(y,.3),M(y+.16,.3),M(y+.32,.34)},laugh:y=>[0,.11,.22,.33].forEach((A,b)=>f("triangle",520-b*45,y+A,.14,.01,.08,380-b*30)),voice:y=>f("triangle",$i(74),y,.16,.05,.5,$i(79)),dice:y=>[0,.13,.25,.42,.55].forEach((A,b)=>d(y+A,.34-b*.05,.05,900+b*160,3)),bell:y=>{x(83,y,.12),x(86,y+.09,.1)},coin:y=>{x(90,y,.1),x(95,y+.07,.12)},ice:y=>[0,.07,.16].forEach((A,b)=>x(98+b*2,y+A,.06)),blow:y=>d(y,.3,.4,700,.6),camera:y=>{d(y,.3,.03,3200,2),d(y+.09,.3,.05,2200,2)},lights:y=>[71,74,79,83].forEach((A,b)=>x(A,y+b*.08,.09))};return{get on(){return l},page(y){a=y},finish(){o=!0,l&&(n=56)},async toggle(y){if(y&&!i){i=new(window.AudioContext||window.webkitAudioContext);let A=i.createDynamicsCompressor();e=i.createGain(),e.gain.value=.8,e.connect(A).connect(i.destination),t=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let b=t.getChannelData(0);for(let _=0;_<b.length;_++)b[_]=Math.random()*2-1}l=y,clearInterval(r),y?(await i.resume(),n=0,s=i.currentTime+.1,r=setInterval(T,40)):await i?.suspend()},pause(y){l&&(clearInterval(r),y?i.suspend():i.resume().then(()=>{s=i.currentTime+.1,clearInterval(r),r=setInterval(T,40)}))},fx(y){if(!l)return;let A=y.startsWith("note")?null:E[y],b=i.currentTime+.01;A?A(b):x([79,83,86,91][+y.slice(4)]??79,b,.13)}}}window.storyStarted=!0;var Hr=document.documentElement,Lt=(i,e=document)=>e.querySelector(i),Qi=Lt("#story"),Ki=Lt("#stage"),ci=Lt("#book"),z0=[...Qi.querySelectorAll("[data-page]")],G0=[...Qi.querySelectorAll(".bulbs button")],k0=6.5,qn=Ku(),Ko=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));async function V0(){let i=Math.min(innerWidth,innerHeight)<600,e,t=0,n=Math.min(devicePixelRatio||1,i?1.6:1.25),s=Lt("[data-do='1']"),r=Lt("[data-do='5']"),a=()=>{s.textContent=e.lit?"Switch off the lights":"Switch on the lights",r.textContent=e.cold?"Make it hot":"Make it iced"};e=await $u(ci,{small:i,onLit:()=>e&&a(),onTap:C=>{qn.fx(C),setTimeout(a,0)}});let o=()=>e.resize(Ki.clientWidth,Ki.clientHeight,n);o(),addEventListener("resize",o),new ResizeObserver(o).observe(Ki);let l=()=>(Qi.offsetHeight-Ki.clientHeight)/k0,c=()=>(Ki.getBoundingClientRect().top-Qi.getBoundingClientRect().top)/l(),h=C=>scrollTo({top:Qi.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(Ki).top)+l()*(C?C+.16:0),behavior:"smooth"}),f=-1,d=C=>{z0.forEach((H,P)=>{let V=P===0?1:Ko((C-P+.27)/.12),Y=P===6?1:1-Ko((C-P-.42)/.1),W=Math.min(V,Y);H.style.opacity=W,H.style.transform=`translateY(${(1-V)*26-(1-Y)*26}px)`,H.classList.toggle("live",W>.5)});let N=Ko(Math.floor(C+.27),0,6);N!==f&&(f=N,qn.page(N),G0.forEach((H,P)=>{H.classList.toggle("lit",P<=N),P===N?H.setAttribute("aria-current","step"):H.removeAttribute("aria-current")}))},u=!1,x=0,M=0,g=0,m=0,T=C=>{if(x=0,!Hr.classList.contains("book3d")){qn.pause(!0);return}let N=M?(C-M)/1e3:.016;if(M=C,e.set(c()),e.frame(N),d(e.u),N<.2&&++m>12&&(g+=N,m===52)){let H=g/40;H>.024&&t<3&&(t<2||H>.04)&&(t++,n=Math.max(t>2?.75:1,n*.8),e.quality(t),o()),g=0,m=0}u&&!document.hidden&&(x=requestAnimationFrame(T))},E=()=>{!x&&u&&!document.hidden&&(M=0,x=requestAnimationFrame(T))};new IntersectionObserver(([C])=>{let N=u;u=C.isIntersecting,N!==u&&qn.pause(!u||document.hidden),E()}).observe(Ki),document.addEventListener("visibilitychange",()=>{qn.pause(document.hidden||!u),E()});let y;if(ci.addEventListener("webglcontextlost",C=>{C.preventDefault(),y=setTimeout(()=>Hr.classList.remove("book3d","book-ready"),3e3)}),ci.addEventListener("webglcontextrestored",()=>{clearTimeout(y),e.redraw()}),!Hr.classList.contains("book3d"))return;e.jump(c()),e.frame(.016),d(e.u),a(),Hr.classList.add("book-ready");let A=C=>{let N=ci.getBoundingClientRect();return[(C.clientX-N.left)/N.width*2-1,1-(C.clientY-N.top)/N.height*2]},b=null,_=0,S=0;ci.addEventListener("pointerdown",C=>{b={x:C.clientX,y:C.clientY,from:_,moved:!1}}),addEventListener("pointermove",C=>{if(C.pointerType==="mouse"&&e.pointer(C.clientX/innerWidth*2-1,1-C.clientY/innerHeight*2),b){let N=C.clientX-b.x;Math.hypot(N,C.clientY-b.y)>7&&(b.moved=!0),_=Ko(b.from-N/innerWidth*2.6,-.9,.9),e.drag(_),ci.style.cursor="grabbing"}else C.target===ci&&C.pointerType==="mouse"&&C.timeStamp-S>90&&(S=C.timeStamp,ci.style.cursor=e.pick(...A(C))?"pointer":"grab")});let O=C=>{b&&(!b.moved&&C.type==="pointerup"&&(e.u<.4?h(1):e.tap(...A(C))),b=null,ci.style.cursor="",_=0,e.drag(0))};addEventListener("pointerup",O),addEventListener("pointercancel",O),Qi.addEventListener("click",C=>{let N=C.target.closest("[data-do],[data-go]");N&&(N.dataset.go?h(+N.dataset.go):N.dataset.do==="1"?e.light(!e.lit):e.act(+N.dataset.do-1),a())}),Qi.addEventListener("focusin",C=>{let N=C.target.closest("[data-page]");N&&!N.classList.contains("live")&&C.target.matches(":focus-visible")&&h(+N.dataset.page)});let L=Lt("#sound");L.hidden=!1,L.addEventListener("click",async()=>{await qn.toggle(!qn.on),L.setAttribute("aria-pressed",qn.on),L.lastElementChild.textContent=qn.on?"Sound is on":"Play the song"}),Lt("#gap").addEventListener("submit",C=>{C.preventDefault();let N=Lt("#first").value.trim().replace(/\s+/g," ").slice(0,14);if(!N){Lt("#first").focus();return}e.join(N),qn.finish(),Lt("#joined b").textContent=N,Lt("#gap").hidden=!0,Lt("#joined").hidden=!1,Lt("#joined").focus({preventScroll:!0}),dispatchEvent(new CustomEvent("named",{detail:N})),Lt("#keep").onclick=()=>H0(N)}),Lt("#again").addEventListener("click",()=>{Lt("#joined").hidden=!0,Lt("#gap").hidden=!1,Lt("#first").focus(),Lt("#first").select()}),location.hostname==="localhost"&&new URLSearchParams(location.search).has("test")&&Object.assign(window,{book:e,tickOnce:(C=.05)=>{e.set(c()),e.sim(C),d(e.u)}})}async function H0(i){let e=document.createElement("canvas");e.width=1080,e.height=1350;let t=e.getContext("2d");t.fillStyle=t.createPattern($o(),"repeat"),t.fillRect(0,0,1080,1350);let n=kr(!0),s=Zo(i),r=930/n.width,a=r*150;t.save(),t.translate(75,215),t.shadowColor="rgb(20 0 0 / .6)",t.shadowBlur=40,t.shadowOffsetY=18,t.drawImage(n,0,0,n.width*r,n.height*r),t.restore(),t.drawImage(s,75+(Dn.x-.95)*a,215+(Dn.base-2.62)*a,s.width*r,s.height*r),t.textAlign="center",t.fillStyle=Q.gold,t.font="104px Chonburi, serif",t.fillText("Christmasified",540,145),t.fillStyle=Q.cream,t.font="46px Chonburi, serif",t.fillText("Saturday 26 December, 5 to 8 PM",540,1190),t.fillText("Tribal Brew Daily, Mysuru",540,1258);let o=await new Promise(h=>e.toBlob(h,"image/jpeg",.92)),l=new File([o],"christmasified.jpg",{type:"image/jpeg"});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[l]}))try{await navigator.share({files:[l]});return}catch(h){if(h.name==="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(o),c.download="christmasified.jpg",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),5e3)}V0().catch(i=>{console.warn("The 3D book could not start, showing the printed version.",i),Hr.classList.remove("book3d","book-ready")});})();
