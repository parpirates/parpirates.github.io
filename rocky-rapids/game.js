/* (c) 2026 Bluegrass Pixel Co. All rights reserved. */
(()=>{var Cm=0,Af=1,Pm=2;var Bd=1,ch=2,Vi=3,Ss=0,An=1,qt=2,Ei=0,Fr=1,ws=2,Rf=3,Cf=4,Im=5,qs=100,Lm=101,Dm=102,Um=103,Nm=104,Fm=200,Bm=201,Om=202,km=203,kc=204,zc=205,zm=206,Hm=207,Gm=208,Vm=209,Wm=210,Xm=211,Ym=212,qm=213,$m=214,Hc=0,Gc=1,Vc=2,zr=3,Wc=4,Xc=5,Yc=6,qc=7,uh=0,Zm=1,Jm=2,Ms=0,hh=1,fh=2,dh=3,qo=4,ph=5,mh=6,gh=7;var Od=300,Hr=301,Gr=302,$c=303,Zc=304,Tl=306,Vr=1e3,Js=1001,Jc=1002,Yn=1003,Km=1004;var Sa=1005;var Xn=1006,rc=1007;var Si=1008;var Yi=1009,kd=1010,zd=1011,No=1012,vh=1013,Ks=1014,wi=1015,Dn=1016,xh=1017,yh=1018,Wr=1020,Hd=35902,Gd=1021,Vd=1022,hi=1023,Wd=1024,Xd=1025,Br=1026,Xr=1027,_h=1028,bh=1029,Yd=1030,Mh=1031;var Sh=1033,Ka=33776,ja=33777,Qa=33778,el=33779,Kc=35840,jc=35841,Qc=35842,eu=35843,tu=36196,nu=37492,iu=37496,su=37808,ru=37809,ou=37810,au=37811,lu=37812,cu=37813,uu=37814,hu=37815,fu=37816,du=37817,pu=37818,mu=37819,gu=37820,vu=37821,tl=36492,xu=36494,yu=36495,qd=36283,_u=36284,bu=36285,Mu=36286;var nl=2300,Su=2301,oc=2302,Pf=2400,If=2401,Lf=2402;var jm=3200,Qm=3201;var wh=0,e0=1,bs="",bn="srgb",Qr="srgb-linear",Al="linear",Ct="srgb";var yr=7680;var Df=519,t0=512,n0=513,i0=514,$d=515,s0=516,r0=517,o0=518,a0=519,Uf=35044;var Nf="300 es",Wi=2e3,il=2001,Es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,wu=180/Math.PI;function eo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function mn(n,e,t){return Math.max(e,Math.min(t,n))}function l0(n,e){return(n%e+e)%e}function lc(n,e,t){return(1-t)*n+t*e}function Mo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class n{constructor(e,t,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,u)}set(e,t,i,s,r,o,a,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],c=i[7],f=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],y=s[1],_=s[4],x=s[7],L=s[2],A=s[5],P=s[8];return r[0]=o*v+a*y+l*L,r[3]=o*g+a*_+l*A,r[6]=o*m+a*x+l*P,r[1]=u*v+h*y+c*L,r[4]=u*g+h*_+c*A,r[7]=u*m+h*x+c*P,r[2]=f*v+d*y+p*L,r[5]=f*g+d*_+p*A,r[8]=f*m+d*x+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],c=h*o-a*u,f=a*l-h*r,d=u*r-o*l,p=t*c+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=c*v,e[1]=(s*u-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*l-u*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new ct;function Zd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c0(){let n=sl("canvas");return n.style.display="block",n}var Ff={};function Co(n){n in Ff||(Ff[n]=!0,console.warn(n))}function u0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function h0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function f0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vt={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(n.r=Or(n.r),n.g=Or(n.g),n.b=Or(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bs?Al:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bf=[.64,.33,.3,.6,.15,.06],Of=[.2126,.7152,.0722],kf=[.3127,.329],zf=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[Qr]:{primaries:Bf,whitePoint:kf,transfer:Al,toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:Of,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:Bf,whitePoint:kf,transfer:Ct,toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:Of,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}});var _r,Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_r===void 0&&(_r=sl("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,rl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,Bn=class n extends Es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Js,s=Js,r=Xn,o=Si,a=hi,l=Yi,u=n.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=eo(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vr:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vr:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Od;Bn.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],h=l[4],c=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(c-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(c+v)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(u+1)/2,x=(d+1)/2,L=(m+1)/2,A=(h+f)/4,P=(c+v)/4,C=(p+g)/4;return _>x&&_>L?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=P/i):x>L?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=C/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=P/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(c-v)*(c-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(c-v)/y,this.z=(f-h)/y,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends Es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new rl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ol=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Au=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],c=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=c;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(c!==v||l!==f||u!==d||h!==p){let g=1-a,m=l*f+u*d+h*p+c*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let L=Math.sqrt(_),A=Math.atan2(L,m*y);g=Math.sin(g*A)/L,a=Math.sin(a*A)/L}let x=a*y;if(l=l*g+f*x,u=u*g+d*x,h=h*g+p*x,c=c*g+v*x,g===1-a){let L=1/Math.sqrt(l*l+u*u+h*h+c*c);l*=L,u*=L,h*=L,c*=L}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],c=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*c+l*d-u*f,e[t+1]=l*p+h*f+u*c-a*d,e[t+2]=u*p+h*d+a*f-l*c,e[t+3]=h*p-a*c-l*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),c=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*c+u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c-f*d*p;break;case"YXZ":this._x=f*h*c+u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c+f*d*p;break;case"ZXY":this._x=f*h*c-u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c-f*d*p;break;case"ZYX":this._x=f*h*c-u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c+f*d*p;break;case"YZX":this._x=f*h*c+u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c-f*d*p;break;case"XZY":this._x=f*h*c-u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],u=t[2],h=t[6],c=t[10],f=i+a+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>c){let d=2*Math.sqrt(1+i-a-c);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>c){let d=2*Math.sqrt(1+a-i-c);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+c-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),c=Math.sin((1-t)*h)/u,f=Math.sin(t*h)/u;return this._w=o*c+this._w*f,this._x=i*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*i),h=2*(a*t-r*s),c=2*(r*i-o*t);return this.x=t+l*u+o*c-a*h,this.y=i+l*h+a*u-r*c,this.z=s+l*c+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new N,Gf=new fi,qi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ea.subVectors(this.max,So),br.subVectors(e.a,So),Mr.subVectors(e.b,So),Sr.subVectors(e.c,So),ms.subVectors(Mr,br),gs.subVectors(Sr,Mr),zs.subVectors(br,Sr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return!fc(t,br,Mr,Sr,Ea)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,br,Mr,Sr,Ea))?!1:(Ta.crossVectors(ms,gs),t=[Ta.x,Ta.y,Ta.z],fc(t,br,Mr,Sr,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Oi=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,wa=new qi,br=new N,Mr=new N,Sr=new N,ms=new N,gs=new N,zs=new N,So=new N,Ea=new N,Ta=new N,Hs=new N;function fc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hs.fromArray(n,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),u=t.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var m0=new qi,wo=new N,dc=new N,Ts=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(dc)),this.expandByPoint(wo.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new N,pc=new N,Aa=new N,vs=new N,mc=new N,Ra=new N,gc=new N,al=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=vs.dot(this.direction),l=-vs.dot(Aa),u=vs.lengthSq(),h=Math.abs(1-o*o),c,f,d,p;if(h>0)if(c=o*l-a,f=o*a-l,p=r*h,c>=0)if(f>=-p)if(f<=p){let v=1/h;c*=v,f*=v,d=c*(c+o*f+2*a)+f*(o*c+f+2*l)+u}else f=r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;else f=-r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;else f<=-p?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+u):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+u);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(pc).addScaledVector(Aa,f),d}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(a=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){mc.subVectors(t,e),Ra.subVectors(i,e),gc.crossVectors(mc,Ra);let o=this.direction.dot(gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);let l=a*this.direction.dot(Ra.crossVectors(vs,Ra));if(l<0)return null;let u=a*this.direction.dot(mc.cross(vs));if(u<0||l+u>o)return null;let h=-a*vs.dot(gc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class n{constructor(e,t,i,s,r,o,a,l,u,h,c,f,d,p,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,u,h,c,f,d,p,v,g)}set(e,t,i,s,r,o,a,l,u,h,c,f,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=u,m[6]=h,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*c,p=a*h,v=a*c;t[0]=l*h,t[4]=-l*c,t[8]=u,t[1]=d+p*u,t[5]=f-v*u,t[9]=-a*l,t[2]=v-f*u,t[6]=p+d*u,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*c,p=u*h,v=u*c;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*c,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*c,p=u*h,v=u*c;t[0]=f-v*a,t[4]=-o*c,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*c,p=a*h,v=a*c;t[0]=l*h,t[4]=p*u-d,t[8]=f*u+v,t[1]=l*c,t[5]=v*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*u,p=a*l,v=a*u;t[0]=l*h,t[4]=v-f*c,t[8]=p*c+d,t[1]=c,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=d*c+p,t[10]=f-v*c}else if(e.order==="XZY"){let f=o*l,d=o*u,p=a*l,v=a*u;t[0]=l*h,t[4]=-c,t[8]=u*h,t[1]=f*c+v,t[5]=o*h,t[9]=d*c-p,t[2]=p*c-d,t[6]=a*h,t[10]=v*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,v0)}lookAt(e,t,i){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),xs.crossVectors(i,Vn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),xs.crossVectors(i,Vn)),xs.normalize(),Ca.crossVectors(Vn,xs),s[0]=xs.x,s[4]=Ca.x,s[8]=Vn.x,s[1]=xs.y,s[5]=Ca.y,s[9]=Vn.y,s[2]=xs.z,s[6]=Ca.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],c=i[5],f=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],_=i[7],x=i[11],L=i[15],A=s[0],P=s[4],C=s[8],S=s[12],b=s[1],I=s[5],W=s[9],F=s[13],B=s[2],$=s[6],X=s[10],U=s[14],te=s[3],ce=s[7],ye=s[11],Fe=s[15];return r[0]=o*A+a*b+l*B+u*te,r[4]=o*P+a*I+l*$+u*ce,r[8]=o*C+a*W+l*X+u*ye,r[12]=o*S+a*F+l*U+u*Fe,r[1]=h*A+c*b+f*B+d*te,r[5]=h*P+c*I+f*$+d*ce,r[9]=h*C+c*W+f*X+d*ye,r[13]=h*S+c*F+f*U+d*Fe,r[2]=p*A+v*b+g*B+m*te,r[6]=p*P+v*I+g*$+m*ce,r[10]=p*C+v*W+g*X+m*ye,r[14]=p*S+v*F+g*U+m*Fe,r[3]=y*A+_*b+x*B+L*te,r[7]=y*P+_*I+x*$+L*ce,r[11]=y*C+_*W+x*X+L*ye,r[15]=y*S+_*F+x*U+L*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],h=e[2],c=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*l*c-s*u*c-r*a*f+i*u*f+s*a*d-i*l*d)+v*(+t*l*d-t*u*f+r*o*f-s*o*d+s*u*h-r*l*h)+g*(+t*u*c-t*a*d-r*o*c+i*o*d+r*a*h-i*u*h)+m*(-s*a*h-t*l*c+t*a*f+s*o*c-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],c=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=c*g*u-v*f*u+v*l*d-a*g*d-c*l*m+a*f*m,_=p*f*u-h*g*u-p*l*d+o*g*d+h*l*m-o*f*m,x=h*v*u-p*c*u+p*a*d-o*v*d-h*a*m+o*c*m,L=p*c*l-h*v*l-p*a*f+o*v*f+h*a*g-o*c*g,A=t*y+i*_+s*x+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=y*P,e[1]=(v*f*r-c*g*r-v*s*d+i*g*d+c*s*m-i*f*m)*P,e[2]=(a*g*r-v*l*r+v*s*u-i*g*u-a*s*m+i*l*m)*P,e[3]=(c*l*r-a*f*r-c*s*u+i*f*u+a*s*d-i*l*d)*P,e[4]=_*P,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*P,e[6]=(p*l*r-o*g*r-p*s*u+t*g*u+o*s*m-t*l*m)*P,e[7]=(o*f*r-h*l*r+h*s*u-t*f*u-o*s*d+t*l*d)*P,e[8]=x*P,e[9]=(p*c*r-h*v*r-p*i*d+t*v*d+h*i*m-t*c*m)*P,e[10]=(o*v*r-p*a*r+p*i*u-t*v*u-o*i*m+t*a*m)*P,e[11]=(h*a*r-o*c*r-h*i*u+t*c*u+o*i*d-t*a*d)*P,e[12]=L*P,e[13]=(h*v*s-p*c*s+p*i*f-t*v*f-h*i*g+t*c*g)*P,e[14]=(p*a*s-o*v*s-p*i*l+t*v*l+o*i*g-t*a*g)*P,e[15]=(o*c*s-h*a*s+h*i*l-t*c*l-o*i*f+t*a*f)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,u=r+r,h=o+o,c=a+a,f=r*u,d=r*h,p=r*c,v=o*h,g=o*c,m=a*c,y=l*u,_=l*h,x=l*c,L=i.x,A=i.y,P=i.z;return s[0]=(1-(v+m))*L,s[1]=(d+x)*L,s[2]=(p-_)*L,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+m))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(p+_)*P,s[9]=(g-y)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let u=1/r,h=1/o,c=1/a;return li.elements[0]*=u,li.elements[1]*=u,li.elements[2]*=u,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=c,li.elements[9]*=c,li.elements[10]*=c,t.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Wi){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),c=(t+e)/(t-e),f=(i+s)/(i-s),d,p;if(a===Wi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===il)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wi){let l=this.elements,u=1/(t-e),h=1/(i-s),c=1/(o-r),f=(t+e)*u,d=(i+s)*h,p,v;if(a===Wi)p=(o+r)*c,v=-2*c;else if(a===il)p=r*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new N,li=new xt,g0=new N(0,0,0),v0=new N(1,1,1),xs=new N,Ca=new N,Vn=new N,Vf=new xt,Wf=new fi,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],c=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ll=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Xf=new N,Er=new fi,zi=new xt,Pa=new N,Eo=new N,y0=new N,_0=new fi,Yf=new N(1,0,0),qf=new N(0,1,0),$f=new N(0,0,1),Zf={type:"added"},b0={type:"removed"},Tr={type:"childadded",child:null},vc={type:"childremoved",child:null},Rn=class n extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new On,i=new fi,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new ct}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pa.copy(e):Pa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Eo,Pa,this.up):zi.lookAt(Pa,Eo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(zi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),u=o(e.textures),h=o(e.images),c=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new N(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new N,Hi=new N,xc=new N,Gi=new N,Ar=new N,Rr=new N,Jf=new N,yc=new N,_c=new N,bc=new N,Mc=new Wt,Sc=new Wt,wc=new Wt,$s=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),Hi.subVectors(i,t),xc.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Hi),l=ci.dot(xc),u=Hi.dot(Hi),h=Hi.dot(xc),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(u*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),Hi.subVectors(e,t),ci.cross(Hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ci.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Rr.subVectors(r,i),yc.subVectors(e,i);let l=Ar.dot(yc),u=Rr.dot(yc);if(l<=0&&u<=0)return t.copy(i);_c.subVectors(e,s);let h=Ar.dot(_c),c=Rr.dot(_c);if(h>=0&&c<=h)return t.copy(s);let f=l*c-h*u;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ar,o);bc.subVectors(e,r);let d=Ar.dot(bc),p=Rr.dot(bc);if(p>=0&&d<=p)return t.copy(r);let v=d*u-l*p;if(v<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(i).addScaledVector(Rr,a);let g=h*p-d*c;if(g<=0&&c-h>=0&&d-p>=0)return Jf.subVectors(r,s),a=(c-h)/(c-h+(d-p)),t.copy(s).addScaledVector(Jf,a);let m=1/(g+v+f);return o=v*m,a=f*m,t.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Ec(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=l0(e,1),t=mn(t,0,1),i=mn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ec(o,r,e+1/3),this.g=Ec(o,r,e),this.b=Ec(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=bn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return vt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(mn(Tn.r*255,0,255))*65536+Math.round(mn(Tn.g*255,0,255))*256+Math.round(mn(Tn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let c=o-a;switch(u=h<=.5?c/(o+a):c/(2-o-a),o){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=bn){vt.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(Ia);let i=lc(ys.h,Ia.h,t),s=lc(ys.s,Ia.s,t),r=lc(ys.l,Ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new $e;$e.NAMES=Jd;var M0=0,$i=class extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=eo(),this.name="",this.blending=Fr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=zc,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kc&&(i.blendSrc=this.blendSrc),this.blendDst!==zc&&(i.blendDst=this.blendDst),this.blendEquation!==qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends $i{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new N,La=new fe,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uf,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),s=Fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uf&&(e.usage=this.usage),e}};var cl=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ul=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},S0=0,jn=new xt,Tc=new Rn,Cr=new N,Wn=new qi,To=new qi,pn=new N,St=class n extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?ul:cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Wn.min,To.min),Wn.expandByPoint(pn),pn.addVectors(Wn.max,To.max),Wn.expandByPoint(pn)):(Wn.expandByPoint(To.min),Wn.expandByPoint(To.max))}Wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)pn.fromBufferAttribute(a,u),l&&(Cr.fromBufferAttribute(e,u),pn.add(Cr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new N,l[C]=new N;let u=new N,h=new N,c=new N,f=new fe,d=new fe,p=new fe,v=new N,g=new N;function m(C,S,b){u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),c.fromBufferAttribute(i,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),h.sub(u),c.sub(u),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(c,-d.y).multiplyScalar(I),g.copy(c).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[C].add(v),a[S].add(v),a[b].add(v),l[C].add(g),l[S].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){let b=y[C],I=b.start,W=b.count;for(let F=I,B=I+W;F<B;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new N,x=new N,L=new N,A=new N;function P(C){L.fromBufferAttribute(s,C),A.copy(L);let S=a[C];_.copy(S),_.sub(L.multiplyScalar(L.dot(S))).normalize(),x.crossVectors(A,S);let I=x.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,S=y.length;C<S;++C){let b=y[C],I=b.start,W=b.count;for(let F=I,B=I+W;F<B;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,u=new N,h=new N,c=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,g),a.add(h),l.add(h),u.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let u=a.array,h=a.itemSize,c=a.normalized,f=new u.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=u[d++]}return new Pt(f,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=e(l,i);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,c=u.length;h<c;h++){let f=u[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,f=u.length;c<f;c++){let d=u[c];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],c=r[u];for(let f=0,d=c.length;f<d;f++)h.push(c[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kf=new xt,Gs=new al,Da=new Ts,jf=new N,Ua=new N,Na=new N,Fa=new N,Ac=new N,Ba=new N,Qf=new N,Oa=new N,Re=class extends Rn{constructor(e=new St,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ba.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],c=r[l];h!==0&&(Ac.fromBufferAttribute(c,e),o?Ba.addScaledVector(Ac,h):Ba.addScaledVector(Ac.sub(t),h))}t.add(Ba)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Da.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Da,jf)===null||Gs.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Kf.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Kf),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,L=_;x<L;x+=3){let A=a.getX(x),P=a.getX(x+1),C=a.getX(x+2);s=ka(this,m,e,i,u,h,c,A,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=ka(this,o,e,i,u,h,c,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,L=_;x<L;x+=3){let A=x,P=x+1,C=x+2;s=ka(this,m,e,i,u,h,c,A,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=g,_=g+1,x=g+2;s=ka(this,o,e,i,u,h,c,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function w0(n,e,t,i,s,r,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ss,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Oa);return u<t.near||u>t.far?null:{distance:u,point:Oa.clone(),object:n}}function ka(n,e,t,i,s,r,o,a,l,u){n.getVertexPosition(a,Ua),n.getVertexPosition(l,Na),n.getVertexPosition(u,Fa);let h=w0(n,e,t,i,Ua,Na,Fa,Qf);if(h){let c=new N;$s.getBarycoord(Qf,Ua,Na,Fa,c),s&&(h.uv=$s.getInterpolatedAttribute(s,a,l,u,c,new fe)),r&&(h.uv1=$s.getInterpolatedAttribute(r,a,l,u,c,new fe)),o&&(h.normal=$s.getInterpolatedAttribute(o,a,l,u,c,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new N,materialIndex:0};$s.getNormal(Ua,Na,Fa,f.normal),h.face=f,h.barycoord=c}return h}var vn=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],c=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(c,2));function p(v,g,m,y,_,x,L,A,P,C,S){let b=x/P,I=L/C,W=x/2,F=L/2,B=A/2,$=P+1,X=C+1,U=0,te=0,ce=new N;for(let ye=0;ye<X;ye++){let Fe=ye*I-F;for(let Ke=0;Ke<$;Ke++){let mt=Ke*b-W;ce[v]=mt*y,ce[g]=Fe*_,ce[m]=B,u.push(ce.x,ce.y,ce.z),ce[v]=0,ce[g]=0,ce[m]=A>0?1:-1,h.push(ce.x,ce.y,ce.z),c.push(Ke/P),c.push(1-ye/C),U+=1}}for(let ye=0;ye<C;ye++)for(let Fe=0;Fe<P;Fe++){let Ke=f+Fe+$*ye,mt=f+Fe+$*(ye+1),se=f+(Fe+1)+$*(ye+1),xe=f+(Fe+1)+$*ye;l.push(Ke,mt,xe),l.push(mt,se,xe),te+=6}a.addGroup(d,te,S),d+=te,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let s in i)e[s]=i[s]}return e}function E0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Ai={clone:Yr,merge:Ln},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends $i{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=E0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new N,ed=new fe,td=new fe,gn=class extends hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wu*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ac*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Ir=1,Ru=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new gn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new gn(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new gn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new gn(Pr,Ir,e,t);l.layers=this.layers,this.add(l);let u=new gn(Pr,Ir,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let u of t)this.remove(u);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,h]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(c,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fl=class extends Bn{constructor(e,t,i,s,r,o,a,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Hr,super(e,t,i,s,r,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ei});r.uniforms.tEquirect.value=t;let o=new Re(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Xn),new Ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Rc=new N,R0=new N,C0=new ct,ui=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rc.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||C0.getNormalMatrix(e),s=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Ts,za=new N,Fo=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],c=s[6],f=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],y=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,f-u,g-d,x-m).normalize(),i[1].setComponents(l+r,f+u,g+d,x+m).normalize(),i[2].setComponents(l+o,f+h,g+p,x+y).normalize(),i[3].setComponents(l-o,f-h,g-p,x-y).normalize(),i[4].setComponents(l-a,f-c,g-v,x-_).normalize(),t===Wi)i[5].setComponents(l+a,f+c,g+v,x+_).normalize();else if(t===il)i[5].setComponents(a,c,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function P0(n){let e=new WeakMap;function t(a,l){let u=a.array,h=a.usage,c=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function i(a,l,u){let h=l.array,c=l.updateRanges;if(n.bindBuffer(u,a),c.length===0)n.bufferSubData(u,0,h);else{c.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<c.length;d++){let p=c[f],v=c[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,c[f]=v)}c.length=f+1;for(let d=0,p=c.length;d<p;d++){let v=c[d];n.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var qn=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,h=l+1,c=e/a,f=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let _=0;_<u;_++){let x=_*c-r;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+u*m,x=y+u*(m+1),L=y+1+u*(m+1),A=y+1+u*m;d.push(_,x,A),d.push(x,L,A)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,eg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,m1=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`uniform float scale;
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define NORMAL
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
}`,K1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j1=`#define PHONG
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
}`,Q1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:I0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:N0,alphatest_pars_fragment:F0,aomap_fragment:B0,aomap_pars_fragment:O0,batching_pars_vertex:k0,batching_vertex:z0,begin_vertex:H0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:j0,color_vertex:Q0,common:eg,cube_uv_reflection_fragment:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:ug,envmap_pars_fragment:hg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:yg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:bg,lights_pars_begin:Mg,lights_toon_fragment:wg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:Bg,map_pars_fragment:Og,map_particle_fragment:kg,map_particle_pars_fragment:zg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Yg,morphtarget_vertex:qg,normal_fragment_begin:$g,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:o1,project_vertex:a1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:v1,skinning_vertex:x1,skinnormal_vertex:y1,specularmap_fragment:_1,specularmap_pars_fragment:b1,tonemapping_fragment:M1,tonemapping_pars_fragment:S1,transmission_fragment:w1,transmission_pars_fragment:E1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:R1,worldpos_vertex:C1,background_vert:P1,background_frag:I1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:U1,cube_frag:N1,depth_vert:F1,depth_frag:B1,distanceRGBA_vert:O1,distanceRGBA_frag:k1,equirect_vert:z1,equirect_frag:H1,linedashed_vert:G1,linedashed_frag:V1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:Y1,meshlambert_frag:q1,meshmatcap_vert:$1,meshmatcap_frag:Z1,meshnormal_vert:J1,meshnormal_frag:K1,meshphong_vert:j1,meshphong_frag:Q1,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:sv,points_frag:rv,shadow_vert:ov,shadow_frag:av,sprite_vert:lv,sprite_frag:cv},Ae={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Mi={basic:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Ln([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Ln([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Ln([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Ln([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Ln([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Ln([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Ln([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Ln([Ae.lights,Ae.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Mi.physical={uniforms:Ln([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ha={r:0,b:0,g:0},Ws=new On,uv=new xt;function hv(n,e,t,i,s,r,o){let a=new $e(0),l=r===!0?0:1,u,h,c=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,x=p(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),_=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let x=p(_);x&&(x.isCubeTexture||x.mapping===Tl)?(h===void 0&&(h=new Re(new vn(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Yr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ws.copy(_.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Ws)),h.material.toneMapped=vt.getTransfer(x.colorSpace)!==Ct,(c!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Re(new qn(2,2),new Et({name:"BackgroundMaterial",uniforms:Yr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=vt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||f!==x.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=x,f=x.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function m(y,_){y.getRGB(Ha,Kd(n)),i.buffers.color.setClear(Ha.r,Ha.g,Ha.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:g}}function fv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,I,W,F,B){let $=!1,X=c(F,W,I);r!==X&&(r=X,u(r.object)),$=d(b,F,W,B),$&&p(b,F,W,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(b,I,W,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function u(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function c(b,I,W){let F=W.wireframe===!0,B=i[b.id];B===void 0&&(B={},i[b.id]=B);let $=B[I.id];$===void 0&&($={},B[I.id]=$);let X=$[F];return X===void 0&&(X=f(l()),$[F]=X),X}function f(b){let I=[],W=[],F=[];for(let B=0;B<t;B++)I[B]=0,W[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,I,W,F){let B=r.attributes,$=I.attributes,X=0,U=W.getAttributes();for(let te in U)if(U[te].location>=0){let ye=B[te],Fe=$[te];if(Fe===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(Fe=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(Fe=b.instanceColor)),ye===void 0||ye.attribute!==Fe||Fe&&ye.data!==Fe.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function p(b,I,W,F){let B={},$=I.attributes,X=0,U=W.getAttributes();for(let te in U)if(U[te].location>=0){let ye=$[te];ye===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor));let Fe={};Fe.attribute=ye,ye&&ye.data&&(Fe.data=ye.data),B[te]=Fe,X++}r.attributes=B,r.attributesNum=X,r.index=F}function v(){let b=r.newAttributes;for(let I=0,W=b.length;I<W;I++)b[I]=0}function g(b){m(b,0)}function m(b,I){let W=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;W[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),B[b]!==I&&(n.vertexAttribDivisor(b,I),B[b]=I)}function y(){let b=r.newAttributes,I=r.enabledAttributes;for(let W=0,F=I.length;W<F;W++)I[W]!==b[W]&&(n.disableVertexAttribArray(W),I[W]=0)}function _(b,I,W,F,B,$,X){X===!0?n.vertexAttribIPointer(b,I,W,B,$):n.vertexAttribPointer(b,I,W,F,B,$)}function x(b,I,W,F){v();let B=F.attributes,$=W.getAttributes(),X=I.defaultAttributeValues;for(let U in $){let te=$[U];if(te.location>=0){let ce=B[U];if(ce===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ce!==void 0){let ye=ce.normalized,Fe=ce.itemSize,Ke=e.get(ce);if(Ke===void 0)continue;let mt=Ke.buffer,se=Ke.type,xe=Ke.bytesPerElement,Oe=se===n.INT||se===n.UNSIGNED_INT||ce.gpuType===vh;if(ce.isInterleavedBufferAttribute){let be=ce.data,E=be.stride,D=ce.offset;if(be.isInstancedInterleavedBuffer){for(let K=0;K<te.locationSize;K++)m(te.location+K,be.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let K=0;K<te.locationSize;K++)g(te.location+K);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let K=0;K<te.locationSize;K++)_(te.location+K,Fe/te.locationSize,se,ye,E*xe,(D+Fe/te.locationSize*K)*xe,Oe)}else{if(ce.isInstancedBufferAttribute){for(let be=0;be<te.locationSize;be++)m(te.location+be,ce.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let be=0;be<te.locationSize;be++)g(te.location+be);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let be=0;be<te.locationSize;be++)_(te.location+be,Fe/te.locationSize,se,ye,Fe*xe,Fe/te.locationSize*be*xe,Oe)}}else if(X!==void 0){let ye=X[U];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(te.location,ye);break;case 3:n.vertexAttrib3fv(te.location,ye);break;case 4:n.vertexAttrib4fv(te.location,ye);break;default:n.vertexAttrib1fv(te.location,ye)}}}}y()}function L(){C();for(let b in i){let I=i[b];for(let W in I){let F=I[W];for(let B in F)h(F[B].object),delete F[B];delete I[W]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let W in I){let F=I[W];for(let B in F)h(F[B].object),delete F[B];delete I[W]}delete i[b.id]}function P(b){for(let I in i){let W=i[I];if(W[b.id]===void 0)continue;let F=W[b.id];for(let B in F)h(F[B].object),delete F[B];delete W[b.id]}}function C(){S(),o=!0,r!==s&&(r=s,u(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function dv(n,e,t){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),t.update(h,i,1)}function o(u,h,c){c!==0&&(n.drawArraysInstanced(i,u,h,c),t.update(h,i,c))}function a(u,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=h[p];t.update(d,i,1)}function l(u,h,c,f){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,h,0,f,0,c);let p=0;for(let v=0;v<c;v++)p+=h[v]*f[v];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==hi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let C=P===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Yi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wi&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let c=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=p>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function mv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ui,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||i!==0||s;return s=f,i=c.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=h(c,f,0)},this.setState=function(c,f,d){let p=c.clippingPlanes,v=c.clipIntersection,g=c.clipShadows,m=n.get(c);if(!s||p===null||p.length===0||r&&!g)r?h(null):u();else{let y=r?0:i,_=y*4,x=m.clippingState||null;l.value=x,x=h(p,f,_,d);for(let L=0;L!==_;++L)x[L]=t[L];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(c,f,d,p){let v=c!==null?c.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(c[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function gv(n){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=Hr:a===Zc&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Zc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new Cu(l.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qr=class extends hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ur=4,nd=[.125,.215,.35,.446,.526,.582],Zs=20,Cc=new qr,id=new $e,Pc=null,Ic=0,Lc=0,Dc=!1,Ys=(1+Math.sqrt(5))/2,Lr=1/Ys,sd=[new N(-Ys,Lr,0),new N(Ys,Lr,0),new N(-Lr,0,Ys),new N(Lr,0,Ys),new N(0,Ys,-Lr),new N(0,Ys,Lr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],dl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Ic,Lc),this._renderer.xr.enabled=Dc,e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Dn,format:hi,colorSpace:Qr,depthBuffer:!1},s=rd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=xv(r,e,t)}return s}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,i,s){let a=new gn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,f=h.toneMapping;h.getClearColor(id),h.toneMapping=Ms,h.autoClear=!1;let d=new kn({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),p=new Re(new vn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(id),v=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(u[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,u[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,u[m]));let _=this._cubeSize;Ga(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Hr||e.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ga(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Cc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sd[(s-r-1)%sd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Re(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);let m=[],y=0;for(let P=0;P<Zs;++P){let C=P/v,S=Math.exp(-C*C/2);m.push(S),P===0?y+=S:P<g&&(y+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let x=this._sizeLods[s],L=3*x*(s>_-Ur?s-_+Ur:0),A=4*(this._cubeSize-x);Ga(t,L,A,3*x,2*x),l.setRenderTarget(t),l.render(c,Cc)}};function vv(n){let e=[],t=[],i=[],s=n,r=n-Ur+1+nd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ur?l=nd[o-n+Ur-1]:o===0&&(l=0),i.push(l);let u=1/(a-2),h=-u,c=1+u,f=[h,h,c,h,c,c,h,h,c,c,h,c],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let A=0;A<d;A++){let P=A%3*2/3-1,C=A>2?0:-1,S=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];y.set(S,v*p*A),_.set(f,g*p*A);let b=[A,A,A,A,A,A];x.set(b,m*p*A)}let L=new St;L.setAttribute("position",new Pt(y,v)),L.setAttribute("uv",new Pt(_,g)),L.setAttribute("faceIndex",new Pt(x,m)),e.push(L),s>Ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function rd(n,e,t){let i=new an(n,e,t);return i.texture.mapping=Tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ga(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function xv(n,e,t){let i=new Float32Array(Zs),s=new N(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function od(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ad(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function yv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,u=l===$c||l===Zc,h=l===Hr||l===Gr;if(u||h){let c=e.get(a),f=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new dl(n)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new dl(n)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let l=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _v(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bv(n,e,t,i){let s={},r=new WeakMap;function o(c){let f=c.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(c,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(c){let f=c.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let p in d){let v=d[p];for(let g=0,m=v.length;g<m;g++)e.update(v[g],n.ARRAY_BUFFER)}}function u(c){let f=[],d=c.index,p=c.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){let L=y[_+0],A=y[_+1],P=y[_+2];f.push(L,A,A,P,P,L)}}else if(p!==void 0){let y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let L=_+0,A=_+1,P=_+2;f.push(L,A,A,P,P,L)}}else return;let g=new(Zd(f)?ul:cl)(f,1);g.version=v;let m=r.get(c);m&&e.remove(m),r.set(c,g)}function h(c){let f=r.get(c);if(f){let d=c.index;d!==null&&f.version<d.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:l,getWireframeAttribute:h}}function Mv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function u(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function c(f,d,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=c}function Sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,e,t){let i=new WeakMap,s=new Wt;function r(o,a,l){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==c){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*L*4*c),P=new ol(A,x,L,c);P.type=wi,P.needsUpdate=!0;let C=_*4;for(let b=0;b<c;b++){let I=g[b],W=m[b],F=y[b],B=x*L*4*b;for(let $=0;$<I.count;$++){let X=$*C;d===!0&&(s.fromBufferAttribute(I,$),A[B+X+0]=s.x,A[B+X+1]=s.y,A[B+X+2]=s.z,A[B+X+3]=0),p===!0&&(s.fromBufferAttribute(W,$),A[B+X+4]=s.x,A[B+X+5]=s.y,A[B+X+6]=s.z,A[B+X+7]=0),v===!0&&(s.fromBufferAttribute(F,$),A[B+X+8]=s.x,A[B+X+9]=s.y,A[B+X+10]=s.z,A[B+X+11]=F.itemSize===4?s.w:1)}}f={count:c,texture:P,size:new fe(x,L)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<u.length;v++)d+=u[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(n,e,t,i){let s=new WeakMap;function r(l){let u=i.render.frame,h=l.geometry,c=e.get(l,h);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return c}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var pl=class extends Bn{constructor(e,t,i,s,r,o,a,l,u,h=Br){if(h!==Br&&h!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Br&&(i=Ks),i===void 0&&h===Xr&&(i=Wr),super(null,s,r,o,a,l,h,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yn,this.minFilter=l!==void 0?l:Yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qd=new Bn,ld=new pl(1,1),ep=new ol,tp=new Au,np=new fl,cd=[],ud=[],hd=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function to(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function Pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;dd.set(i),n.uniformMatrix2fv(this.addr,!1,dd),hn(t,i)}}function Iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;fd.set(i),n.uniformMatrix3fv(this.addr,!1,fd),hn(t,i)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;hd.set(i),n.uniformMatrix4fv(this.addr,!1,hd),hn(t,i)}}function Dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Hv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ld.compareFunction=$d,r=ld):r=Qd,t.setTexture2D(e||r,s)}function Gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tp,s)}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||np,s)}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ep,s)}function Xv(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Bv;case 36294:return Ov;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Yv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){let t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function $v(n,e){let t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function Zv(n,e){let t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function Jv(n,e){let t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kv(n,e){let t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jv(n,e){let t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qv(n,e){n.uniform1iv(this.addr,e)}function ex(n,e){n.uniform2iv(this.addr,e)}function tx(n,e){n.uniform3iv(this.addr,e)}function nx(n,e){n.uniform4iv(this.addr,e)}function ix(n,e){n.uniform1uiv(this.addr,e)}function sx(n,e){n.uniform2uiv(this.addr,e)}function rx(n,e){n.uniform3uiv(this.addr,e)}function ox(n,e){n.uniform4uiv(this.addr,e)}function ax(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qd,r[o])}function lx(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tp,r[o])}function cx(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||np,r[o])}function ux(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ep,r[o])}function hx(n){switch(n){case 5126:return Yv;case 35664:return qv;case 35665:return $v;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return ux}}var Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xv(t.type)}},Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hx(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function pd(n,e){n.seq.push(e),n.map[e.id]=e}function fx(n,e,t){let i=n.name,s=i.length;for(Uc.lastIndex=0;;){let r=Uc.exec(i),o=Uc.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){pd(t,u===void 0?new Pu(a,n,e):new Iu(a,n,e));break}else{let c=t.map[a];c===void 0&&(c=new Lu(a),pd(t,c)),t=c}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);fx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function md(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var dx=37297,px=0;function mx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var gd=new ct;function gx(n){vt._getMatrix(gd,vt.workingColorSpace,n);let e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Al:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mx(n.getShaderSource(e),o)}else return s}function vx(n,e){let t=gx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xx(n,e){let t;switch(e){case hh:t="Linear";break;case fh:t="Reinhard";break;case dh:t="Cineon";break;case qo:t="ACESFilmic";break;case mh:t="AgX";break;case gh:t="Neutral";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Va=new N;function yx(){vt.getLuminanceCoefficients(Va);let n=Va.x.toFixed(4),e=Va.y.toFixed(4),t=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function bx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Po(n){return n!==""}function xd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(Sx,Ex)}var wx=new Map;function Ex(n,e){let t=rt[e];if(t===void 0){let i=wx.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(n){return n.replace(Tx,Ax)}function Ax(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hr:case Gr:e="ENVMAP_TYPE_CUBE";break;case Tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Px(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ix(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case uh:e="ENVMAP_BLENDING_MULTIPLY";break;case Zm:e="ENVMAP_BLENDING_MIX";break;case Jm:e="ENVMAP_BLENDING_ADD";break}return e}function Lx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rx(t),u=Cx(t),h=Px(t),c=Ix(t),f=Lx(t),d=_x(t),p=bx(r),v=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Po).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(g=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),o=Du(o),o=xd(o,t),o=yd(o,t),a=Du(a),a=xd(a,t),a=yd(a,t),o=_d(o),a=_d(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,x=y+m+a,L=md(s,s.VERTEX_SHADER,_),A=md(s,s.FRAGMENT_SHADER,x);s.attachShader(v,L),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(I){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(L).trim(),B=s.getShaderInfoLog(A).trim(),$=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,A);else{let U=vd(s,L,"vertex"),te=vd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+U+`
`+te)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(F===""||B==="")&&(X=!1);X&&(I.diagnostics={runnable:$,programLog:W,vertexShader:{log:F,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(L),s.deleteShader(A),C=new kr(s,v),S=Mx(s,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,dx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=px++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}var Ux=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nu(e),t.set(e,i)),i}},Nu=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function Nx(n,e,t,i,s,r,o){let a=new ll,l=new Uu,u=new Set,h=[],c=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return u.add(S),S===0?"uv":`uv${S}`}function g(S,b,I,W,F){let B=W.fog,$=F.geometry,X=S.isMeshStandardMaterial?W.environment:null,U=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),te=U&&U.mapping===Tl?U.image.height:null,ce=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Fe=ye!==void 0?ye.length:0,Ke=0;$.morphAttributes.position!==void 0&&(Ke=1),$.morphAttributes.normal!==void 0&&(Ke=2),$.morphAttributes.color!==void 0&&(Ke=3);let mt,se,xe,Oe;if(ce){let Lt=Mi[ce];mt=Lt.vertexShader,se=Lt.fragmentShader}else mt=S.vertexShader,se=S.fragmentShader,l.update(S),xe=l.getVertexShaderID(S),Oe=l.getFragmentShaderID(S);let be=n.getRenderTarget(),E=n.state.buffers.depth.getReversed(),D=F.isInstancedMesh===!0,K=F.isBatchedMesh===!0,ie=!!S.map,O=!!S.matcap,H=!!U,T=!!S.aoMap,pe=!!S.lightMap,re=!!S.bumpMap,Ee=!!S.normalMap,me=!!S.displacementMap,Ye=!!S.emissiveMap,Te=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,J=S.clearcoat>0,ae=S.dispersion>0,he=S.iridescence>0,le=S.sheen>0,Ge=S.transmission>0,Ce=M&&!!S.anisotropyMap,Be=J&&!!S.clearcoatMap,gt=J&&!!S.clearcoatNormalMap,ve=J&&!!S.clearcoatRoughnessMap,ke=he&&!!S.iridescenceMap,et=he&&!!S.iridescenceThicknessMap,nt=le&&!!S.sheenColorMap,ze=le&&!!S.sheenRoughnessMap,_t=!!S.specularMap,ht=!!S.specularColorMap,Bt=!!S.specularIntensityMap,z=Ge&&!!S.transmissionMap,Pe=Ge&&!!S.thicknessMap,ne=!!S.gradientMap,ue=!!S.alphaMap,Ue=S.alphaTest>0,Le=!!S.alphaHash,at=!!S.extensions,Jt=Ms;S.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Jt=n.toneMapping);let wn={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:mt,fragmentShader:se,defines:S.defines,customVertexShaderID:xe,customFragmentShaderID:Oe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:K,batchingColor:K&&F._colorsTexture!==null,instancing:D,instancingColor:D&&F.instanceColor!==null,instancingMorph:D&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Qr,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:O,envMap:H,envMapMode:H&&U.mapping,envMapCubeUVHeight:te,aoMap:T,lightMap:pe,bumpMap:re,normalMap:Ee,displacementMap:f&&me,emissiveMap:Ye,normalMapObjectSpace:Ee&&S.normalMapType===e0,normalMapTangentSpace:Ee&&S.normalMapType===wh,metalnessMap:Te,roughnessMap:R,anisotropy:M,anisotropyMap:Ce,clearcoat:J,clearcoatMap:Be,clearcoatNormalMap:gt,clearcoatRoughnessMap:ve,dispersion:ae,iridescence:he,iridescenceMap:ke,iridescenceThicknessMap:et,sheen:le,sheenColorMap:nt,sheenRoughnessMap:ze,specularMap:_t,specularColorMap:ht,specularIntensityMap:Bt,transmission:Ge,transmissionMap:z,thicknessMap:Pe,gradientMap:ne,opaque:S.transparent===!1&&S.blending===Fr&&S.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ue,alphaHash:Le,combine:S.combine,mapUv:ie&&v(S.map.channel),aoMapUv:T&&v(S.aoMap.channel),lightMapUv:pe&&v(S.lightMap.channel),bumpMapUv:re&&v(S.bumpMap.channel),normalMapUv:Ee&&v(S.normalMap.channel),displacementMapUv:me&&v(S.displacementMap.channel),emissiveMapUv:Ye&&v(S.emissiveMap.channel),metalnessMapUv:Te&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:Ce&&v(S.anisotropyMap.channel),clearcoatMapUv:Be&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(S.sheenRoughnessMap.channel),specularMapUv:_t&&v(S.specularMap.channel),specularColorMapUv:ht&&v(S.specularColorMap.channel),specularIntensityMapUv:Bt&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:Pe&&v(S.thicknessMap.channel),alphaMapUv:ue&&v(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ee||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(ie||ue),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:E,skinning:F.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Ke,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jt,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&vt.getTransfer(S.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ye&&S.emissiveMap.isVideoTexture===!0&&vt.getTransfer(S.emissiveMap.colorSpace)===Ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qt,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:at&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&S.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wn.vertexUv1s=u.has(1),wn.vertexUv2s=u.has(2),wn.vertexUv3s=u.has(3),u.clear(),wn}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(b,S),_(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=p[S.type],I;if(b){let W=Mi[b];I=Ai.clone(W.uniforms)}else I=S.uniforms;return I}function L(S,b){let I;for(let W=0,F=h.length;W<F;W++){let B=h[W];if(B.cacheKey===b){I=B,++I.usedTimes;break}}return I===void 0&&(I=new Dx(n,b,S,r),h.push(I)),I}function A(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:C}}function Fx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Bx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Md(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(c,f,d,p,v,g){let m=n[e];return m===void 0?(m={id:c.id,object:c,geometry:f,material:d,groupOrder:p,renderOrder:c.renderOrder,z:v,group:g},n[e]=m):(m.id=c.id,m.object=c,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=c.renderOrder,m.z=v,m.group=g),e++,m}function a(c,f,d,p,v,g){let m=o(c,f,d,p,v,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(c,f,d,p,v,g){let m=o(c,f,d,p,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(c,f){t.length>1&&t.sort(c||Bx),i.length>1&&i.sort(f||Md),s.length>1&&s.sort(f||Md)}function h(){for(let c=e,f=n.length;c<f;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function Ox(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Sd,n.set(i,[o])):s>=r.length?(o=new Sd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function kx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hx=0;function Gx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vx(n){let e=new kx,t=zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);let s=new N,r=new xt,o=new xt;function a(u){let h=0,c=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,L=0,A=0,P=0;u.sort(Gx);for(let S=0,b=u.length;S<b;S++){let I=u[S],W=I.color,F=I.intensity,B=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*F,c+=W.g*F,f+=W.b*F;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],F);P++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,te=t.get(I);te.shadowIntensity=U.intensity,te.shadowBias=U.bias,te.shadowNormalBias=U.normalBias,te.shadowRadius=U.radius,te.shadowMapSize=U.mapSize,i.directionalShadow[d]=te,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=X,d++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(W).multiplyScalar(F),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[v]=X;let U=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,U.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=U.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=U.intensity,te.shadowBias=U.bias,te.shadowNormalBias=U.normalBias,te.shadowRadius=U.radius,te.shadowMapSize=U.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=$,x++}v++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(W).multiplyScalar(F),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=X,g++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let U=I.shadow,te=t.get(I);te.shadowIntensity=U.intensity,te.shadowBias=U.bias,te.shadowNormalBias=U.normalBias,te.shadowRadius=U.radius,te.shadowMapSize=U.mapSize,te.shadowCameraNear=U.camera.near,te.shadowCameraFar=U.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=$,i.pointShadowMatrix[p]=I.shadow.matrix,_++}i.point[p]=X,p++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(F),X.groundColor.copy(I.groundColor).multiplyScalar(F),i.hemi[m]=X,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=c,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==L||C.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=L,C.numLightProbes=P,i.version=Hx++)}function l(u,h){let c=0,f=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){let _=u[m];if(_.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),c++}else if(_.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function wd(n){let e=new Vx(n),t=[],i=[];function s(h){u.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wd(n),e.set(s,[a])):r>=o.length?(a=new wd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fu=class extends $i{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bu=class extends $i{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qx(n,e,t){let i=new Fo,s=new fe,r=new fe,o=new Wt,a=new Fu({depthPacking:Qm}),l=new Bu,u={},h=t.maxTextureSize,c={[Ss]:An,[An]:Ss,[qt]:qt},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Xx,fragmentShader:Yx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Re(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bd;let m=this.type;this.render=function(A,P,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Ei),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let F=m!==Vi&&this.type===Vi,B=m===Vi&&this.type!==Vi;for(let $=0,X=A.length;$<X;$++){let U=A[$],te=U.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ce=te.getFrameExtents();if(s.multiply(ce),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,te.mapSize.y=r.y)),te.map===null||F===!0||B===!0){let Fe=this.type!==Vi?{minFilter:Yn,magFilter:Yn}:{};te.map!==null&&te.map.dispose(),te.map=new an(s.x,s.y,Fe),te.map.texture.name=U.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();let ye=te.getViewportCount();for(let Fe=0;Fe<ye;Fe++){let Ke=te.getViewport(Fe);o.set(r.x*Ke.x,r.y*Ke.y,r.x*Ke.z,r.y*Ke.w),W.viewport(o),te.updateMatrices(U,Fe),i=te.getFrustum(),x(P,C,te.camera,U,this.type)}te.isPointLightShadow!==!0&&this.type===Vi&&y(te,C),te.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,I)};function y(A,P){let C=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new an(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,C,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,C,d,v,null)}function _(A,P,C,S){let b=null,I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let W=b.uuid,F=P.uuid,B=u[W];B===void 0&&(B={},u[W]=B);let $=B[F];$===void 0&&($=b.clone(),B[F]=$,P.addEventListener("dispose",L)),b=$}if(b.visible=P.visible,b.wireframe=P.wireframe,S===Vi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:c[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=n.properties.get(b);W.light=C}return b}function x(A,P,C,S,b){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Vi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let F=e.update(A),B=A.material;if(Array.isArray(B)){let $=F.groups;for(let X=0,U=$.length;X<U;X++){let te=$[X],ce=B[te.materialIndex];if(ce&&ce.visible){let ye=_(A,ce,S,b);A.onBeforeShadow(n,A,P,C,F,ye,te),n.renderBufferDirect(C,null,F,ye,A,te),A.onAfterShadow(n,A,P,C,F,ye,te)}}}else if(B.visible){let $=_(A,B,S,b);A.onBeforeShadow(n,A,P,C,F,$,null),n.renderBufferDirect(C,null,F,$,A,null),A.onAfterShadow(n,A,P,C,F,$,null)}}let W=A.children;for(let F=0,B=W.length;F<B;F++)x(W[F],P,C,S,b)}function L(A){A.target.removeEventListener("dispose",L);for(let C in u){let S=u[C],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var $x={[Hc]:Gc,[Vc]:Yc,[Wc]:qc,[zr]:Xc,[Gc]:Hc,[Yc]:Vc,[qc]:Wc,[Xc]:zr};function Zx(n,e){function t(){let z=!1,Pe=new Wt,ne=null,ue=new Wt(0,0,0,0);return{setMask:function(Ue){ne!==Ue&&!z&&(n.colorMask(Ue,Ue,Ue,Ue),ne=Ue)},setLocked:function(Ue){z=Ue},setClear:function(Ue,Le,at,Jt,wn){wn===!0&&(Ue*=Jt,Le*=Jt,at*=Jt),Pe.set(Ue,Le,at,Jt),ue.equals(Pe)===!1&&(n.clearColor(Ue,Le,at,Jt),ue.copy(Pe))},reset:function(){z=!1,ne=null,ue.set(-1,0,0,0)}}}function i(){let z=!1,Pe=!1,ne=null,ue=null,Ue=null;return{setReversed:function(Le){if(Pe!==Le){let at=e.get("EXT_clip_control");Pe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);let Jt=Ue;Ue=null,this.setClear(Jt)}Pe=Le},getReversed:function(){return Pe},setTest:function(Le){Le?be(n.DEPTH_TEST):E(n.DEPTH_TEST)},setMask:function(Le){ne!==Le&&!z&&(n.depthMask(Le),ne=Le)},setFunc:function(Le){if(Pe&&(Le=$x[Le]),ue!==Le){switch(Le){case Hc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Vc:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Le}},setLocked:function(Le){z=Le},setClear:function(Le){Ue!==Le&&(Pe&&(Le=1-Le),n.clearDepth(Le),Ue=Le)},reset:function(){z=!1,ne=null,ue=null,Ue=null,Pe=!1}}}function s(){let z=!1,Pe=null,ne=null,ue=null,Ue=null,Le=null,at=null,Jt=null,wn=null;return{setTest:function(Lt){z||(Lt?be(n.STENCIL_TEST):E(n.STENCIL_TEST))},setMask:function(Lt){Pe!==Lt&&!z&&(n.stencilMask(Lt),Pe=Lt)},setFunc:function(Lt,ri,Fi){(ne!==Lt||ue!==ri||Ue!==Fi)&&(n.stencilFunc(Lt,ri,Fi),ne=Lt,ue=ri,Ue=Fi)},setOp:function(Lt,ri,Fi){(Le!==Lt||at!==ri||Jt!==Fi)&&(n.stencilOp(Lt,ri,Fi),Le=Lt,at=ri,Jt=Fi)},setLocked:function(Lt){z=Lt},setClear:function(Lt){wn!==Lt&&(n.clearStencil(Lt),wn=Lt)},reset:function(){z=!1,Pe=null,ne=null,ue=null,Ue=null,Le=null,at=null,Jt=null,wn=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,u=new WeakMap,h={},c={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,L=null,A=null,P=new $e(0,0,0),C=0,S=!1,b=null,I=null,W=null,F=null,B=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,U=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(te)[1]),X=U>=1):te.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),X=U>=2);let ce=null,ye={},Fe=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),mt=new Wt().fromArray(Fe),se=new Wt().fromArray(Ke);function xe(z,Pe,ne,ue){let Ue=new Uint8Array(4),Le=n.createTexture();n.bindTexture(z,Le),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<ne;at++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Pe+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Le}let Oe={};Oe[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(n.DEPTH_TEST),o.setFunc(zr),re(!1),Ee(Af),be(n.CULL_FACE),T(Ei);function be(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function E(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function D(z,Pe){return c[z]!==Pe?(n.bindFramebuffer(z,Pe),c[z]=Pe,z===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=Pe),z===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function K(z,Pe){let ne=d,ue=!1;if(z){ne=f.get(Pe),ne===void 0&&(ne=[],f.set(Pe,ne));let Ue=z.textures;if(ne.length!==Ue.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,at=Ue.length;Le<at;Le++)ne[Le]=n.COLOR_ATTACHMENT0+Le;ne.length=Ue.length,ue=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ne)}function ie(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let O={[qs]:n.FUNC_ADD,[Lm]:n.FUNC_SUBTRACT,[Dm]:n.FUNC_REVERSE_SUBTRACT};O[Um]=n.MIN,O[Nm]=n.MAX;let H={[Fm]:n.ZERO,[Bm]:n.ONE,[Om]:n.SRC_COLOR,[kc]:n.SRC_ALPHA,[Wm]:n.SRC_ALPHA_SATURATE,[Gm]:n.DST_COLOR,[zm]:n.DST_ALPHA,[km]:n.ONE_MINUS_SRC_COLOR,[zc]:n.ONE_MINUS_SRC_ALPHA,[Vm]:n.ONE_MINUS_DST_COLOR,[Hm]:n.ONE_MINUS_DST_ALPHA,[Xm]:n.CONSTANT_COLOR,[Ym]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[$m]:n.ONE_MINUS_CONSTANT_ALPHA};function T(z,Pe,ne,ue,Ue,Le,at,Jt,wn,Lt){if(z===Ei){v===!0&&(E(n.BLEND),v=!1);return}if(v===!1&&(be(n.BLEND),v=!0),z!==Im){if(z!==g||Lt!==S){if((m!==qs||x!==qs)&&(n.blendEquation(n.FUNC_ADD),m=qs,x=qs),Lt)switch(z){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFunc(n.ONE,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,L=null,A=null,P.set(0,0,0),C=0,g=z,S=Lt}return}Ue=Ue||Pe,Le=Le||ne,at=at||ue,(Pe!==m||Ue!==x)&&(n.blendEquationSeparate(O[Pe],O[Ue]),m=Pe,x=Ue),(ne!==y||ue!==_||Le!==L||at!==A)&&(n.blendFuncSeparate(H[ne],H[ue],H[Le],H[at]),y=ne,_=ue,L=Le,A=at),(Jt.equals(P)===!1||wn!==C)&&(n.blendColor(Jt.r,Jt.g,Jt.b,wn),P.copy(Jt),C=wn),g=z,S=!1}function pe(z,Pe){z.side===qt?E(n.CULL_FACE):be(n.CULL_FACE);let ne=z.side===An;Pe&&(ne=!ne),re(ne),z.blending===Fr&&z.transparent===!1?T(Ei):T(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ue=z.stencilWrite;a.setTest(ue),ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):E(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function Ee(z){z!==Cm?(be(n.CULL_FACE),z!==I&&(z===Af?n.cullFace(n.BACK):z===Pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):E(n.CULL_FACE),I=z}function me(z){z!==W&&(X&&n.lineWidth(z),W=z)}function Ye(z,Pe,ne){z?(be(n.POLYGON_OFFSET_FILL),(F!==Pe||B!==ne)&&(n.polygonOffset(Pe,ne),F=Pe,B=ne)):E(n.POLYGON_OFFSET_FILL)}function Te(z){z?be(n.SCISSOR_TEST):E(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+$-1),ce!==z&&(n.activeTexture(z),ce=z)}function M(z,Pe,ne){ne===void 0&&(ce===null?ne=n.TEXTURE0+$-1:ne=ce);let ue=ye[ne];ue===void 0&&(ue={type:void 0,texture:void 0},ye[ne]=ue),(ue.type!==z||ue.texture!==Pe)&&(ce!==ne&&(n.activeTexture(ne),ce=ne),n.bindTexture(z,Pe||Oe[z]),ue.type=z,ue.texture=Pe)}function J(){let z=ye[ce];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ae(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(z){mt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),mt.copy(z))}function ze(z){se.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),se.copy(z))}function _t(z,Pe){let ne=u.get(Pe);ne===void 0&&(ne=new WeakMap,u.set(Pe,ne));let ue=ne.get(z);ue===void 0&&(ue=n.getUniformBlockIndex(Pe,z.name),ne.set(z,ue))}function ht(z,Pe){let ue=u.get(Pe).get(z);l.get(Pe)!==ue&&(n.uniformBlockBinding(Pe,ue,z.__bindingPointIndex),l.set(Pe,ue))}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ce=null,ye={},c={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,L=null,A=null,P=new $e(0,0,0),C=0,S=!1,b=null,I=null,W=null,F=null,B=null,mt.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:be,disable:E,bindFramebuffer:D,drawBuffers:K,useProgram:ie,setBlending:T,setMaterial:pe,setFlipSided:re,setCullFace:Ee,setLineWidth:me,setPolygonOffset:Ye,setScissorTest:Te,activeTexture:R,bindTexture:M,unbindTexture:J,compressedTexImage2D:ae,compressedTexImage3D:he,texImage2D:ke,texImage3D:et,updateUBOMapping:_t,uniformBlockBinding:ht,texStorage2D:gt,texStorage3D:ve,texSubImage2D:le,texSubImage3D:Ge,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Be,scissor:nt,viewport:ze,reset:Bt}}function Ed(n,e,t,i){let s=Jx(i);switch(t){case Gd:return n*e;case Wd:return n*e;case Xd:return n*e*2;case _h:return n*e/s.components*s.byteLength;case bh:return n*e/s.components*s.byteLength;case Yd:return n*e*2/s.components*s.byteLength;case Mh:return n*e*2/s.components*s.byteLength;case Vd:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case Sh:return n*e*4/s.components*s.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:case eu:return Math.max(n,16)*Math.max(e,8)/4;case Kc:case Qc:return Math.max(n,8)*Math.max(e,8)/2;case tu:case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tl:case xu:case yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qd:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bu:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(n){switch(n){case Yi:case kd:return{byteLength:1,components:1};case No:case zd:case Dn:return{byteLength:2,components:1};case xh:case yh:return{byteLength:2,components:4};case Ks:case vh:case wi:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Kx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,h=new WeakMap,c,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return d?new OffscreenCanvas(R,M):sl("canvas")}function v(R,M,J){let ae=1,he=Te(R);if((he.width>J||he.height>J)&&(ae=J/Math.max(he.width,he.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ae*he.width),Ge=Math.floor(ae*he.height);c===void 0&&(c=p(le,Ge));let Ce=M?p(le,Ge):c;return Ce.width=le,Ce.height=Ge,Ce.getContext("2d").drawImage(R,0,0,le,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+le+"x"+Ge+")."),Ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,M,J,ae,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le=M;if(M===n.RED&&(J===n.FLOAT&&(le=n.R32F),J===n.HALF_FLOAT&&(le=n.R16F),J===n.UNSIGNED_BYTE&&(le=n.R8)),M===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(le=n.R8UI),J===n.UNSIGNED_SHORT&&(le=n.R16UI),J===n.UNSIGNED_INT&&(le=n.R32UI),J===n.BYTE&&(le=n.R8I),J===n.SHORT&&(le=n.R16I),J===n.INT&&(le=n.R32I)),M===n.RG&&(J===n.FLOAT&&(le=n.RG32F),J===n.HALF_FLOAT&&(le=n.RG16F),J===n.UNSIGNED_BYTE&&(le=n.RG8)),M===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(le=n.RG8UI),J===n.UNSIGNED_SHORT&&(le=n.RG16UI),J===n.UNSIGNED_INT&&(le=n.RG32UI),J===n.BYTE&&(le=n.RG8I),J===n.SHORT&&(le=n.RG16I),J===n.INT&&(le=n.RG32I)),M===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(le=n.RGB8UI),J===n.UNSIGNED_SHORT&&(le=n.RGB16UI),J===n.UNSIGNED_INT&&(le=n.RGB32UI),J===n.BYTE&&(le=n.RGB8I),J===n.SHORT&&(le=n.RGB16I),J===n.INT&&(le=n.RGB32I)),M===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),J===n.UNSIGNED_INT&&(le=n.RGBA32UI),J===n.BYTE&&(le=n.RGBA8I),J===n.SHORT&&(le=n.RGBA16I),J===n.INT&&(le=n.RGBA32I)),M===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),M===n.RGBA){let Ge=he?Al:vt.getTransfer(ae);J===n.FLOAT&&(le=n.RGBA32F),J===n.HALF_FLOAT&&(le=n.RGBA16F),J===n.UNSIGNED_BYTE&&(le=Ge===Ct?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(R,M){let J;return R?M===null||M===Ks||M===Wr?J=n.DEPTH24_STENCIL8:M===wi?J=n.DEPTH32F_STENCIL8:M===No&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ks||M===Wr?J=n.DEPTH_COMPONENT24:M===wi?J=n.DEPTH_COMPONENT32F:M===No&&(J=n.DEPTH_COMPONENT16),J}function L(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yn&&R.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&h.delete(M)}function P(R){let M=R.target;M.removeEventListener("dispose",P),b(M)}function C(R){let M=i.get(R);if(M.__webglInit===void 0)return;let J=R.source,ae=f.get(J);if(ae){let he=ae[M.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(R),Object.keys(ae).length===0&&f.delete(J)}i.remove(R)}function S(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let J=R.source,ae=f.get(J);delete ae[M.__cacheKey],o.memory.textures--}function b(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let he=0;he<M.__webglFramebuffer[ae].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ae][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)n.deleteFramebuffer(M.__webglFramebuffer[ae]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let J=R.textures;for(let ae=0,he=J.length;ae<he;ae++){let le=i.get(J[ae]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(J[ae])}i.remove(R)}let I=0;function W(){I=0}function F(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function B(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function $(R,M){let J=i.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){let ae=R.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(J,R,M);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+M)}function X(R,M){let J=i.get(R);if(R.version>0&&J.__version!==R.version){se(J,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+M)}function U(R,M){let J=i.get(R);if(R.version>0&&J.__version!==R.version){se(J,R,M);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+M)}function te(R,M){let J=i.get(R);if(R.version>0&&J.__version!==R.version){xe(J,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+M)}let ce={[Vr]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},ye={[Yn]:n.NEAREST,[Km]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},Fe={[t0]:n.NEVER,[a0]:n.ALWAYS,[n0]:n.LESS,[$d]:n.LEQUAL,[i0]:n.EQUAL,[o0]:n.GEQUAL,[s0]:n.GREATER,[r0]:n.NOTEQUAL};function Ke(R,M){if(M.type===wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Xn||M.magFilter===rc||M.magFilter===Sa||M.magFilter===Si||M.minFilter===Xn||M.minFilter===rc||M.minFilter===Sa||M.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ce[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ce[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ce[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ye[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Yn||M.minFilter!==Sa&&M.minFilter!==Si||M.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function mt(R,M){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let ae=M.source,he=f.get(ae);he===void 0&&(he={},f.set(ae,he));let le=B(M);if(le!==R.__cacheKey){he[le]===void 0&&(he[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),he[le].usedTimes++;let Ge=he[R.__cacheKey];Ge!==void 0&&(he[R.__cacheKey].usedTimes--,Ge.usedTimes===0&&S(M)),R.__cacheKey=le,R.__webglTexture=he[le].texture}return J}function se(R,M,J){let ae=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=n.TEXTURE_3D);let he=mt(R,M),le=M.source;t.bindTexture(ae,R.__webglTexture,n.TEXTURE0+J);let Ge=i.get(le);if(le.version!==Ge.__version||he===!0){t.activeTexture(n.TEXTURE0+J);let Ce=vt.getPrimaries(vt.workingColorSpace),Be=M.colorSpace===bs?null:vt.getPrimaries(M.colorSpace),gt=M.colorSpace===bs||Ce===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ve=v(M.image,!1,s.maxTextureSize);ve=Ye(M,ve);let ke=r.convert(M.format,M.colorSpace),et=r.convert(M.type),nt=_(M.internalFormat,ke,et,M.colorSpace,M.isVideoTexture);Ke(ae,M);let ze,_t=M.mipmaps,ht=M.isVideoTexture!==!0,Bt=Ge.__version===void 0||he===!0,z=le.dataReady,Pe=L(M,ve);if(M.isDepthTexture)nt=x(M.format===Xr,M.type),Bt&&(ht?t.texStorage2D(n.TEXTURE_2D,1,nt,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,nt,ve.width,ve.height,0,ke,et,null));else if(M.isDataTexture)if(_t.length>0){ht&&Bt&&t.texStorage2D(n.TEXTURE_2D,Pe,nt,_t[0].width,_t[0].height);for(let ne=0,ue=_t.length;ne<ue;ne++)ze=_t[ne],ht?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ze.width,ze.height,ke,et,ze.data):t.texImage2D(n.TEXTURE_2D,ne,nt,ze.width,ze.height,0,ke,et,ze.data);M.generateMipmaps=!1}else ht?(Bt&&t.texStorage2D(n.TEXTURE_2D,Pe,nt,ve.width,ve.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve.width,ve.height,ke,et,ve.data)):t.texImage2D(n.TEXTURE_2D,0,nt,ve.width,ve.height,0,ke,et,ve.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&Bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,nt,_t[0].width,_t[0].height,ve.depth);for(let ne=0,ue=_t.length;ne<ue;ne++)if(ze=_t[ne],M.format!==hi)if(ke!==null)if(ht){if(z)if(M.layerUpdates.size>0){let Ue=Ed(ze.width,ze.height,M.format,M.type);for(let Le of M.layerUpdates){let at=ze.data.subarray(Le*Ue/ze.data.BYTES_PER_ELEMENT,(Le+1)*Ue/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Le,ze.width,ze.height,1,ke,at)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ze.width,ze.height,ve.depth,ke,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,nt,ze.width,ze.height,ve.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ze.width,ze.height,ve.depth,ke,et,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,nt,ze.width,ze.height,ve.depth,0,ke,et,ze.data)}else{ht&&Bt&&t.texStorage2D(n.TEXTURE_2D,Pe,nt,_t[0].width,_t[0].height);for(let ne=0,ue=_t.length;ne<ue;ne++)ze=_t[ne],M.format!==hi?ke!==null?ht?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,ze.width,ze.height,ke,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,nt,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ze.width,ze.height,ke,et,ze.data):t.texImage2D(n.TEXTURE_2D,ne,nt,ze.width,ze.height,0,ke,et,ze.data)}else if(M.isDataArrayTexture)if(ht){if(Bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,nt,ve.width,ve.height,ve.depth),z)if(M.layerUpdates.size>0){let ne=Ed(ve.width,ve.height,M.format,M.type);for(let ue of M.layerUpdates){let Ue=ve.data.subarray(ue*ne/ve.data.BYTES_PER_ELEMENT,(ue+1)*ne/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,ve.width,ve.height,1,ke,et,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,ke,et,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,ve.width,ve.height,ve.depth,0,ke,et,ve.data);else if(M.isData3DTexture)ht?(Bt&&t.texStorage3D(n.TEXTURE_3D,Pe,nt,ve.width,ve.height,ve.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,ke,et,ve.data)):t.texImage3D(n.TEXTURE_3D,0,nt,ve.width,ve.height,ve.depth,0,ke,et,ve.data);else if(M.isFramebufferTexture){if(Bt)if(ht)t.texStorage2D(n.TEXTURE_2D,Pe,nt,ve.width,ve.height);else{let ne=ve.width,ue=ve.height;for(let Ue=0;Ue<Pe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,nt,ne,ue,0,ke,et,null),ne>>=1,ue>>=1}}else if(_t.length>0){if(ht&&Bt){let ne=Te(_t[0]);t.texStorage2D(n.TEXTURE_2D,Pe,nt,ne.width,ne.height)}for(let ne=0,ue=_t.length;ne<ue;ne++)ze=_t[ne],ht?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ke,et,ze):t.texImage2D(n.TEXTURE_2D,ne,nt,ke,et,ze);M.generateMipmaps=!1}else if(ht){if(Bt){let ne=Te(ve);t.texStorage2D(n.TEXTURE_2D,Pe,nt,ne.width,ne.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,et,ve)}else t.texImage2D(n.TEXTURE_2D,0,nt,ke,et,ve);g(M)&&m(ae),Ge.__version=le.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xe(R,M,J){if(M.image.length!==6)return;let ae=mt(R,M),he=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let le=i.get(he);if(he.version!==le.__version||ae===!0){t.activeTexture(n.TEXTURE0+J);let Ge=vt.getPrimaries(vt.workingColorSpace),Ce=M.colorSpace===bs?null:vt.getPrimaries(M.colorSpace),Be=M.colorSpace===bs||Ge===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,ve=M.image[0]&&M.image[0].isDataTexture,ke=[];for(let ue=0;ue<6;ue++)!gt&&!ve?ke[ue]=v(M.image[ue],!0,s.maxCubemapSize):ke[ue]=ve?M.image[ue].image:M.image[ue],ke[ue]=Ye(M,ke[ue]);let et=ke[0],nt=r.convert(M.format,M.colorSpace),ze=r.convert(M.type),_t=_(M.internalFormat,nt,ze,M.colorSpace),ht=M.isVideoTexture!==!0,Bt=le.__version===void 0||ae===!0,z=he.dataReady,Pe=L(M,et);Ke(n.TEXTURE_CUBE_MAP,M);let ne;if(gt){ht&&Bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,_t,et.width,et.height);for(let ue=0;ue<6;ue++){ne=ke[ue].mipmaps;for(let Ue=0;Ue<ne.length;Ue++){let Le=ne[Ue];M.format!==hi?nt!==null?ht?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,0,0,Le.width,Le.height,nt,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,_t,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,0,0,Le.width,Le.height,nt,ze,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,_t,Le.width,Le.height,0,nt,ze,Le.data)}}}else{if(ne=M.mipmaps,ht&&Bt){ne.length>0&&Pe++;let ue=Te(ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,_t,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){ht?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ke[ue].width,ke[ue].height,nt,ze,ke[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,_t,ke[ue].width,ke[ue].height,0,nt,ze,ke[ue].data);for(let Ue=0;Ue<ne.length;Ue++){let at=ne[Ue].image[ue].image;ht?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,0,0,at.width,at.height,nt,ze,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,_t,at.width,at.height,0,nt,ze,at.data)}}else{ht?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,nt,ze,ke[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,_t,nt,ze,ke[ue]);for(let Ue=0;Ue<ne.length;Ue++){let Le=ne[Ue];ht?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,0,0,nt,ze,Le.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,_t,nt,ze,Le.image[ue])}}}g(M)&&m(n.TEXTURE_CUBE_MAP),le.__version=he.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Oe(R,M,J,ae,he,le){let Ge=r.convert(J.format,J.colorSpace),Ce=r.convert(J.type),Be=_(J.internalFormat,Ge,Ce,J.colorSpace),gt=i.get(M),ve=i.get(J);if(ve.__renderTarget=M,!gt.__hasExternalTextures){let ke=Math.max(1,M.width>>le),et=Math.max(1,M.height>>le);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,le,Be,ke,et,M.depth,0,Ge,Ce,null):t.texImage2D(he,le,Be,ke,et,0,Ge,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,he,ve.__webglTexture,0,re(M)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,he,ve.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,M,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ae=M.depthTexture,he=ae&&ae.isDepthTexture?ae.type:null,le=x(M.stencilBuffer,he),Ge=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=re(M);Ee(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,le,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,le,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,le,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,R)}else{let ae=M.textures;for(let he=0;he<ae.length;he++){let le=ae[he],Ge=r.convert(le.format,le.colorSpace),Ce=r.convert(le.type),Be=_(le.internalFormat,Ge,Ce,le.colorSpace),gt=re(M);J&&Ee(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Be,M.width,M.height):Ee(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Be,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Be,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function E(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(M.depthTexture);ae.__renderTarget=M,(!ae.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);let he=ae.__webglTexture,le=re(M);if(M.depthTexture.format===Br)Ee(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(M.depthTexture.format===Xr)Ee(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function D(R){let M=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let he=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",he)};ae.addEventListener("dispose",he),M.__depthDisposeCallback=he}M.__boundDepthTexture=ae}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");E(M.__webglFramebuffer,R)}else if(J){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=n.createRenderbuffer(),be(M.__webglDepthbuffer[ae],R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,le)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),be(M.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(R,M,J){let ae=i.get(R);M!==void 0&&Oe(ae.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&D(R)}function ie(R){let M=R.texture,J=i.get(R),ae=i.get(M);R.addEventListener("dispose",P);let he=R.textures,le=R.isWebGLCubeRenderTarget===!0,Ge=he.length>1;if(Ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=M.version,o.memory.textures++),le){J.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(M.mipmaps&&M.mipmaps.length>0){J.__webglFramebuffer[Ce]=[];for(let Be=0;Be<M.mipmaps.length;Be++)J.__webglFramebuffer[Ce][Be]=n.createFramebuffer()}else J.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ce=0;Ce<M.mipmaps.length;Ce++)J.__webglFramebuffer[Ce]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let Ce=0,Be=he.length;Ce<Be;Ce++){let gt=i.get(he[Ce]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ee(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ce=0;Ce<he.length;Ce++){let Be=he[Ce];J.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Ce]);let gt=r.convert(Be.format,Be.colorSpace),ve=r.convert(Be.type),ke=_(Be.internalFormat,gt,ve,Be.colorSpace,R.isXRRenderTarget===!0),et=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,ke,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,J.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),be(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,M);for(let Ce=0;Ce<6;Ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)Oe(J.__webglFramebuffer[Ce][Be],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be);else Oe(J.__webglFramebuffer[Ce],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);g(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Ce=0,Be=he.length;Ce<Be;Ce++){let gt=he[Ce],ve=i.get(gt);t.bindTexture(n.TEXTURE_2D,ve.__webglTexture),Ke(n.TEXTURE_2D,gt),Oe(J.__webglFramebuffer,R,gt,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),g(gt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ce=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ae.__webglTexture),Ke(Ce,M),M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)Oe(J.__webglFramebuffer[Be],R,M,n.COLOR_ATTACHMENT0,Ce,Be);else Oe(J.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Ce,0);g(M)&&m(Ce),t.unbindTexture()}R.depthBuffer&&D(R)}function O(R){let M=R.textures;for(let J=0,ae=M.length;J<ae;J++){let he=M[J];if(g(he)){let le=y(R),Ge=i.get(he).__webglTexture;t.bindTexture(le,Ge),m(le),t.unbindTexture()}}}let H=[],T=[];function pe(R){if(R.samples>0){if(Ee(R)===!1){let M=R.textures,J=R.width,ae=R.height,he=n.COLOR_BUFFER_BIT,le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(R),Ce=M.length>1;if(Ce)for(let Be=0;Be<M.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Be=0;Be<M.length;Be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Be]);let gt=i.get(M[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,J,ae,0,0,J,ae,he,n.NEAREST),l===!0&&(H.length=0,T.length=0,H.push(n.COLOR_ATTACHMENT0+Be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(H.push(le),T.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let Be=0;Be<M.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Be]);let gt=i.get(M[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,gt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ye(R,M){let J=R.colorSpace,ae=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Qr&&J!==bs&&(vt.getTransfer(J)===Ct?(ae!==hi||he!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),M}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=W,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=U,this.setTextureCube=te,this.rebindTextures=K,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=D,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ee}function jx(n,e){function t(i,s=bs){let r,o=vt.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===xh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.BYTE;if(i===zd)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===vh)return n.INT;if(i===Ks)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===hi)return n.RGBA;if(i===Wd)return n.LUMINANCE;if(i===Xd)return n.LUMINANCE_ALPHA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===_h)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Yd)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===Sh)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Qa||i===el)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===jc||i===Qc||i===eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tu||i===nu||i===iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tu||i===nu)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===iu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu||i===gu||i===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===su)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ru)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ou)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===au)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===du)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===xu||i===yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tl)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===_u||i===bu||i===Mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ou=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(u,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],f=h.position.distanceTo(c.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Es{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,h=null,c=null,f=null,d=null,p=null,v=new ku,g=t.getContextAttributes(),m=null,y=null,_=[],x=[],L=new fe,A=null,P=new gn;P.viewport=new Wt;let C=new gn;C.viewport=new Wt;let S=[P,C],b=new Ou,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let xe=_[se];return xe===void 0&&(xe=new Io,_[se]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(se){let xe=_[se];return xe===void 0&&(xe=new Io,_[se]=xe),xe.getGripSpace()},this.getHand=function(se){let xe=_[se];return xe===void 0&&(xe=new Io,_[se]=xe),xe.getHandSpace()};function F(se){let xe=x.indexOf(se.inputSource);if(xe===-1)return;let Oe=_[xe];Oe!==void 0&&(Oe.update(se.inputSource,se.frame,u||o),Oe.dispatchEvent({type:se.type,data:se.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let se=0;se<_.length;se++){let xe=x[se];xe!==null&&(x[se]=null,_[se].disconnect(xe))}I=null,W=null,v.reset(),e.setRenderTarget(m),d=null,f=null,c=null,s=null,y=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(se){u=se},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new an(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let xe=null,Oe=null,be=null;g.depth&&(be=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?Xr:Br,Oe=g.stencil?Wr:Ks);let E={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};c=new XRWebGLBinding(s,t),f=c.createProjectionLayer(E),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new an(f.textureWidth,f.textureHeight,{format:hi,type:Yi,depthTexture:new pl(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(se){for(let xe=0;xe<se.removed.length;xe++){let Oe=se.removed[xe],be=x.indexOf(Oe);be>=0&&(x[be]=null,_[be].disconnect(Oe))}for(let xe=0;xe<se.added.length;xe++){let Oe=se.added[xe],be=x.indexOf(Oe);if(be===-1){for(let D=0;D<_.length;D++)if(D>=x.length){x.push(Oe),be=D;break}else if(x[D]===null){x[D]=Oe,be=D;break}if(be===-1)break}let E=_[be];E&&E.connect(Oe)}}let X=new N,U=new N;function te(se,xe,Oe){X.setFromMatrixPosition(xe.matrixWorld),U.setFromMatrixPosition(Oe.matrixWorld);let be=X.distanceTo(U),E=xe.projectionMatrix.elements,D=Oe.projectionMatrix.elements,K=E[14]/(E[10]-1),ie=E[14]/(E[10]+1),O=(E[9]+1)/E[5],H=(E[9]-1)/E[5],T=(E[8]-1)/E[0],pe=(D[8]+1)/D[0],re=K*T,Ee=K*pe,me=be/(-T+pe),Ye=me*-T;if(xe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Ye),se.translateZ(me),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),E[10]===-1)se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{let Te=K+me,R=ie+me,M=re-Ye,J=Ee+(be-Ye),ae=O*ie/R*Te,he=H*ie/R*Te;se.projectionMatrix.makePerspective(M,J,ae,he,Te,R),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ce(se,xe){xe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(xe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let xe=se.near,Oe=se.far;v.texture!==null&&(v.depthNear>0&&(xe=v.depthNear),v.depthFar>0&&(Oe=v.depthFar)),b.near=C.near=P.near=xe,b.far=C.far=P.far=Oe,(I!==b.near||W!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,W=b.far),P.layers.mask=se.layers.mask|2,C.layers.mask=se.layers.mask|4,b.layers.mask=P.layers.mask|C.layers.mask;let be=se.parent,E=b.cameras;ce(b,be);for(let D=0;D<E.length;D++)ce(E[D],be);E.length===2?te(b,P,C):b.projectionMatrix.copy(P.projectionMatrix),ye(se,b,be)};function ye(se,xe,Oe){Oe===null?se.matrix.copy(xe.matrixWorld):(se.matrix.copy(Oe.matrixWorld),se.matrix.invert(),se.matrix.multiply(xe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=wu*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(se){l=se,f!==null&&(f.fixedFoveation=se),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Fe=null;function Ke(se,xe){if(h=xe.getViewerPose(u||o),p=xe,h!==null){let Oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let be=!1;Oe.length!==b.cameras.length&&(b.cameras.length=0,be=!0);for(let D=0;D<Oe.length;D++){let K=Oe[D],ie=null;if(d!==null)ie=d.getViewport(K);else{let H=c.getViewSubImage(f,K);ie=H.viewport,D===0&&(e.setRenderTargetTextures(y,H.colorTexture,f.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(y))}let O=S[D];O===void 0&&(O=new gn,O.layers.enable(D),O.viewport=new Wt,S[D]=O),O.matrix.fromArray(K.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(K.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ie.x,ie.y,ie.width,ie.height),D===0&&(b.matrix.copy(O.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),be===!0&&b.cameras.push(O)}let E=s.enabledFeatures;if(E&&E.includes("depth-sensing")){let D=c.getDepthInformation(Oe[0]);D&&D.isValid&&D.texture&&v.init(e,D,s.renderState)}}for(let Oe=0;Oe<_.length;Oe++){let be=x[Oe],E=_[Oe];be!==null&&E!==void 0&&E.update(be,xe,u||o)}Fe&&Fe(se,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let mt=new jd;mt.setAnimationLoop(Ke),this.setAnimationLoop=function(se){Fe=se},this.dispose=function(){}}},Xs=new On,ny=new xt;function iy(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Kd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),c(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Xs.copy(x),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),g.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Xs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;i.uniformBlockBinding(y,x)}function u(y,_){let x=s[y.id];x===void 0&&(p(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));let L=_.program;i.updateUBOMapping(y,L);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let _=c();y.__bindingPointIndex=_;let x=n.createBuffer(),L=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,L,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function c(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],x=y.uniforms,L=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,P=x.length;A<P;A++){let C=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,b=C.length;S<b;S++){let I=C[S];if(d(I,A,S,L)===!0){let W=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],B=0;for(let $=0;$<F.length;$++){let X=F[$],U=v(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,W+B,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,_,x,L){let A=y.value,P=_+"_"+x;if(L[P]===void 0)return typeof A=="number"||typeof A=="boolean"?L[P]=A:L[P]=A.clone(),!0;{let C=L[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return L[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function p(y){let _=y.uniforms,x=0,L=16;for(let P=0,C=_.length;P<C;P++){let S=Array.isArray(_[P])?_[P]:[_[P]];for(let b=0,I=S.length;b<I;b++){let W=S[b],F=Array.isArray(W.value)?W.value:[W.value];for(let B=0,$=F.length;B<$;B++){let X=F[B],U=v(X),te=x%L,ce=te%U.boundary,ye=te+ce;x+=ce,ye!==0&&L-ye<U.storage&&(x+=L-ye),W.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=U.storage}}}let A=x%L;return A>0&&(x+=L-A),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:u,dispose:m}}var ml=class{constructor(e={}){let{canvas:t=c0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this.toneMapping=Ms,this.toneMappingExposure=1;let x=this,L=!1,A=0,P=0,C=null,S=-1,b=null,I=new Wt,W=new Wt,F=null,B=new $e(0),$=0,X=t.width,U=t.height,te=1,ce=null,ye=null,Fe=new Wt(0,0,X,U),Ke=new Wt(0,0,X,U),mt=!1,se=new Fo,xe=!1,Oe=!1,be=new xt,E=new xt,D=new N,K=new Wt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function H(){return C===null?te:1}let T=i;function pe(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Le,!1),T===null){let G="webgl2";if(T=pe(G,w),T===null)throw pe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let re,Ee,me,Ye,Te,R,M,J,ae,he,le,Ge,Ce,Be,gt,ve,ke,et,nt,ze,_t,ht,Bt,z;function Pe(){re=new _v(T),re.init(),ht=new jx(T,re),Ee=new pv(T,re,e,ht),me=new Zx(T,re),Ee.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Ye=new Sv(T),Te=new Fx,R=new Kx(T,re,me,Te,Ee,ht,Ye),M=new gv(x),J=new yv(x),ae=new P0(T),Bt=new fv(T,ae),he=new bv(T,ae,Ye,Bt),le=new Ev(T,he,ae,Ye),nt=new wv(T,Ee,R),ve=new mv(Te),Ge=new Nx(x,M,J,re,Ee,Bt,ve),Ce=new iy(x,Te),Be=new Ox,gt=new Wx(re),et=new hv(x,M,J,me,le,d,l),ke=new qx(x,le,Ee),z=new sy(T,Ye,Ee,me),ze=new dv(T,re,Ye),_t=new Mv(T,re,Ye),Ye.programs=Ge.programs,x.capabilities=Ee,x.extensions=re,x.properties=Te,x.renderLists=Be,x.shadowMap=ke,x.state=me,x.info=Ye}Pe();let ne=new zu(x,T);this.xr=ne,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(X,U,!1))},this.getSize=function(w){return w.set(X,U)},this.setSize=function(w,G,j=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,U=G,t.width=Math.floor(w*te),t.height=Math.floor(G*te),j===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(X*te,U*te).floor()},this.setDrawingBufferSize=function(w,G,j){X=w,U=G,te=j,t.width=Math.floor(w*j),t.height=Math.floor(G*j),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,G,j,Q){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,G,j,Q),me.viewport(I.copy(Fe).multiplyScalar(te).round())},this.getScissor=function(w){return w.copy(Ke)},this.setScissor=function(w,G,j,Q){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,G,j,Q),me.scissor(W.copy(Ke).multiplyScalar(te).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){me.setScissorTest(mt=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){ye=w},this.getClearColor=function(w){return w.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(w=!0,G=!0,j=!0){let Q=0;if(w){let V=!1;if(C!==null){let _e=C.texture.format;V=_e===Sh||_e===Mh||_e===bh}if(V){let _e=C.texture.type,De=_e===Yi||_e===Ks||_e===No||_e===Wr||_e===xh||_e===yh,Ve=et.getClearColor(),We=et.getClearAlpha(),it=Ve.r,lt=Ve.g,Xe=Ve.b;De?(p[0]=it,p[1]=lt,p[2]=Xe,p[3]=We,T.clearBufferuiv(T.COLOR,0,p)):(v[0]=it,v[1]=lt,v[2]=Xe,v[3]=We,T.clearBufferiv(T.COLOR,0,v))}else Q|=T.COLOR_BUFFER_BIT}G&&(Q|=T.DEPTH_BUFFER_BIT),j&&(Q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Be.dispose(),gt.dispose(),Te.dispose(),M.dispose(),J.dispose(),le.dispose(),Bt.dispose(),z.dispose(),Ge.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",yf),ne.removeEventListener("sessionend",_f),ks.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=Ye.autoReset,G=ke.enabled,j=ke.autoUpdate,Q=ke.needsUpdate,V=ke.type;Pe(),Ye.autoReset=w,ke.enabled=G,ke.autoUpdate=j,ke.needsUpdate=Q,ke.type=V}function Le(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){let G=w.target;G.removeEventListener("dispose",at),Jt(G)}function Jt(w){wn(w),Te.remove(w)}function wn(w){let G=Te.get(w).programs;G!==void 0&&(G.forEach(function(j){Ge.releaseProgram(j)}),w.isShaderMaterial&&Ge.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,j,Q,V,_e){G===null&&(G=ie);let De=V.isMesh&&V.matrixWorld.determinant()<0,Ve=Tm(w,G,j,Q,V);me.setMaterial(Q,De);let We=j.index,it=1;if(Q.wireframe===!0){if(We=he.getWireframeAttribute(j),We===void 0)return;it=2}let lt=j.drawRange,Xe=j.attributes.position,Mt=lt.start*it,Ot=(lt.start+lt.count)*it;_e!==null&&(Mt=Math.max(Mt,_e.start*it),Ot=Math.min(Ot,(_e.start+_e.count)*it)),We!==null?(Mt=Math.max(Mt,0),Ot=Math.min(Ot,We.count)):Xe!=null&&(Mt=Math.max(Mt,0),Ot=Math.min(Ot,Xe.count));let Gt=Ot-Mt;if(Gt<0||Gt===1/0)return;Bt.setup(V,Q,Ve,j,We);let Nn,At=ze;if(We!==null&&(Nn=ae.get(We),At=_t,At.setIndex(Nn)),V.isMesh)Q.wireframe===!0?(me.setLineWidth(Q.wireframeLinewidth*H()),At.setMode(T.LINES)):At.setMode(T.TRIANGLES);else if(V.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),me.setLineWidth(qe*H()),V.isLineSegments?At.setMode(T.LINES):V.isLineLoop?At.setMode(T.LINE_LOOP):At.setMode(T.LINE_STRIP)}else V.isPoints?At.setMode(T.POINTS):V.isSprite&&At.setMode(T.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)At.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))At.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let qe=V._multiDrawStarts,Bi=V._multiDrawCounts,Rt=V._multiDrawCount,oi=We?ae.get(We).bytesPerElement:1,xr=Te.get(Q).currentProgram.getUniforms();for(let Gn=0;Gn<Rt;Gn++)xr.setValue(T,"_gl_DrawID",Gn),At.render(qe[Gn]/oi,Bi[Gn])}else if(V.isInstancedMesh)At.renderInstances(Mt,Gt,V.count);else if(j.isInstancedBufferGeometry){let qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Bi=Math.min(j.instanceCount,qe);At.renderInstances(Mt,Gt,Bi)}else At.render(Mt,Gt)};function Lt(w,G,j){w.transparent===!0&&w.side===qt&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,Ma(w,G,j),w.side=Ss,w.needsUpdate=!0,Ma(w,G,j),w.side=qt):Ma(w,G,j)}this.compile=function(w,G,j=null){j===null&&(j=w),m=gt.get(j),m.init(G),_.push(m),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),w!==j&&w.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let Q=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){let Ve=_e[De];Lt(Ve,j,V),Q.add(Ve)}else Lt(_e,j,V),Q.add(_e)}),_.pop(),m=null,Q},this.compileAsync=function(w,G,j=null){let Q=this.compile(w,G,j);return new Promise(V=>{function _e(){if(Q.forEach(function(De){Te.get(De).currentProgram.isReady()&&Q.delete(De)}),Q.size===0){V(w);return}setTimeout(_e,10)}re.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ri=null;function Fi(w){ri&&ri(w)}function yf(){ks.stop()}function _f(){ks.start()}let ks=new jd;ks.setAnimationLoop(Fi),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(w){ri=w,ne.setAnimationLoop(w),w===null?ks.stop():ks.start()},ne.addEventListener("sessionstart",yf),ne.addEventListener("sessionend",_f),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,G,C),m=gt.get(w,_.length),m.init(G),_.push(m),E.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),se.setFromProjectionMatrix(E),Oe=this.localClippingEnabled,xe=ve.init(this.clippingPlanes,Oe),g=Be.get(w,y.length),g.init(),y.push(g),ne.enabled===!0&&ne.isPresenting===!0){let _e=x.xr.getDepthSensingMesh();_e!==null&&sc(_e,G,-1/0,x.sortObjects)}sc(w,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ce,ye),O=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,O&&et.addToRenderList(g,w),this.info.render.frame++,xe===!0&&ve.beginShadows();let j=m.state.shadowsArray;ke.render(j,w,G),xe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,V=g.transmissive;if(m.setupLights(),G.isArrayCamera){let _e=G.cameras;if(V.length>0)for(let De=0,Ve=_e.length;De<Ve;De++){let We=_e[De];Mf(Q,V,w,We)}O&&et.render(w);for(let De=0,Ve=_e.length;De<Ve;De++){let We=_e[De];bf(g,w,We,We.viewport)}}else V.length>0&&Mf(Q,V,w,G),O&&et.render(w),bf(g,w,G);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(x,w,G),Bt.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],xe===!0&&ve.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function sc(w,G,j,Q){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||se.intersectsSprite(w)){Q&&K.setFromMatrixPosition(w.matrixWorld).applyMatrix4(E);let De=le.update(w),Ve=w.material;Ve.visible&&g.push(w,De,Ve,j,K.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||se.intersectsObject(w))){let De=le.update(w),Ve=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),K.copy(w.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),K.copy(De.boundingSphere.center)),K.applyMatrix4(w.matrixWorld).applyMatrix4(E)),Array.isArray(Ve)){let We=De.groups;for(let it=0,lt=We.length;it<lt;it++){let Xe=We[it],Mt=Ve[Xe.materialIndex];Mt&&Mt.visible&&g.push(w,De,Mt,j,K.z,Xe)}}else Ve.visible&&g.push(w,De,Ve,j,K.z,null)}}let _e=w.children;for(let De=0,Ve=_e.length;De<Ve;De++)sc(_e[De],G,j,Q)}function bf(w,G,j,Q){let V=w.opaque,_e=w.transmissive,De=w.transparent;m.setupLightsView(j),xe===!0&&ve.setGlobalState(x.clippingPlanes,j),Q&&me.viewport(I.copy(Q)),V.length>0&&ba(V,G,j),_e.length>0&&ba(_e,G,j),De.length>0&&ba(De,G,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Mf(w,G,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new an(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Dn:Yi,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let _e=m.state.transmissionRenderTarget[Q.id],De=Q.viewport||I;_e.setSize(De.z,De.w);let Ve=x.getRenderTarget();x.setRenderTarget(_e),x.getClearColor(B),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),O&&et.render(j);let We=x.toneMapping;x.toneMapping=Ms;let it=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),xe===!0&&ve.setGlobalState(x.clippingPlanes,Q),ba(w,j,Q),R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e),re.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Xe=0,Mt=G.length;Xe<Mt;Xe++){let Ot=G[Xe],Gt=Ot.object,Nn=Ot.geometry,At=Ot.material,qe=Ot.group;if(At.side===qt&&Gt.layers.test(Q.layers)){let Bi=At.side;At.side=An,At.needsUpdate=!0,Sf(Gt,j,Q,Nn,At,qe),At.side=Bi,At.needsUpdate=!0,lt=!0}}lt===!0&&(R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e))}x.setRenderTarget(Ve),x.setClearColor(B,$),it!==void 0&&(Q.viewport=it),x.toneMapping=We}function ba(w,G,j){let Q=G.isScene===!0?G.overrideMaterial:null;for(let V=0,_e=w.length;V<_e;V++){let De=w[V],Ve=De.object,We=De.geometry,it=Q===null?De.material:Q,lt=De.group;Ve.layers.test(j.layers)&&Sf(Ve,G,j,We,it,lt)}}function Sf(w,G,j,Q,V,_e){w.onBeforeRender(x,G,j,Q,V,_e),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(x,G,j,Q,w,_e),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=An,V.needsUpdate=!0,x.renderBufferDirect(j,G,Q,V,w,_e),V.side=Ss,V.needsUpdate=!0,x.renderBufferDirect(j,G,Q,V,w,_e),V.side=qt):x.renderBufferDirect(j,G,Q,V,w,_e),w.onAfterRender(x,G,j,Q,V,_e)}function Ma(w,G,j){G.isScene!==!0&&(G=ie);let Q=Te.get(w),V=m.state.lights,_e=m.state.shadowsArray,De=V.state.version,Ve=Ge.getParameters(w,V.state,_e,G,j),We=Ge.getProgramCacheKey(Ve),it=Q.programs;Q.environment=w.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(w.isMeshStandardMaterial?J:M).get(w.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,it===void 0&&(w.addEventListener("dispose",at),it=new Map,Q.programs=it);let lt=it.get(We);if(lt!==void 0){if(Q.currentProgram===lt&&Q.lightsStateVersion===De)return Ef(w,Ve),lt}else Ve.uniforms=Ge.getUniforms(w),w.onBeforeCompile(Ve,x),lt=Ge.acquireProgram(Ve,We),it.set(We,lt),Q.uniforms=Ve.uniforms;let Xe=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xe.clippingPlanes=ve.uniform),Ef(w,Ve),Q.needsLights=Rm(w),Q.lightsStateVersion=De,Q.needsLights&&(Xe.ambientLightColor.value=V.state.ambient,Xe.lightProbe.value=V.state.probe,Xe.directionalLights.value=V.state.directional,Xe.directionalLightShadows.value=V.state.directionalShadow,Xe.spotLights.value=V.state.spot,Xe.spotLightShadows.value=V.state.spotShadow,Xe.rectAreaLights.value=V.state.rectArea,Xe.ltc_1.value=V.state.rectAreaLTC1,Xe.ltc_2.value=V.state.rectAreaLTC2,Xe.pointLights.value=V.state.point,Xe.pointLightShadows.value=V.state.pointShadow,Xe.hemisphereLights.value=V.state.hemi,Xe.directionalShadowMap.value=V.state.directionalShadowMap,Xe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xe.spotShadowMap.value=V.state.spotShadowMap,Xe.spotLightMatrix.value=V.state.spotLightMatrix,Xe.spotLightMap.value=V.state.spotLightMap,Xe.pointShadowMap.value=V.state.pointShadowMap,Xe.pointShadowMatrix.value=V.state.pointShadowMatrix),Q.currentProgram=lt,Q.uniformsList=null,lt}function wf(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=kr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ef(w,G){let j=Te.get(w);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Tm(w,G,j,Q,V){G.isScene!==!0&&(G=ie),R.resetTextureUnits();let _e=G.fog,De=Q.isMeshStandardMaterial?G.environment:null,Ve=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qr,We=(Q.isMeshStandardMaterial?J:M).get(Q.envMap||De),it=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!j.morphAttributes.position,Mt=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color,Gt=Ms;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Gt=x.toneMapping);let Nn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,At=Nn!==void 0?Nn.length:0,qe=Te.get(Q),Bi=m.state.lights;if(xe===!0&&(Oe===!0||w!==b)){let Kn=w===b&&Q.id===S;ve.setState(Q,w,Kn)}let Rt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Bi.state.version||qe.outputColorSpace!==Ve||V.isBatchedMesh&&qe.batching===!1||!V.isBatchedMesh&&qe.batching===!0||V.isBatchedMesh&&qe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qe.instancing===!1||!V.isInstancedMesh&&qe.instancing===!0||V.isSkinnedMesh&&qe.skinning===!1||!V.isSkinnedMesh&&qe.skinning===!0||V.isInstancedMesh&&qe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qe.instancingMorph===!1&&V.morphTexture!==null||qe.envMap!==We||Q.fog===!0&&qe.fog!==_e||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ve.numPlanes||qe.numIntersection!==ve.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==lt||qe.morphTargets!==Xe||qe.morphNormals!==Mt||qe.morphColors!==Ot||qe.toneMapping!==Gt||qe.morphTargetsCount!==At)&&(Rt=!0):(Rt=!0,qe.__version=Q.version);let oi=qe.currentProgram;Rt===!0&&(oi=Ma(Q,G,V));let xr=!1,Gn=!1,_o=!1,Vt=oi.getUniforms(),bi=qe.uniforms;if(me.useProgram(oi.program)&&(xr=!0,Gn=!0,_o=!0),Q.id!==S&&(S=Q.id,Gn=!0),xr||b!==w){me.buffers.depth.getReversed()?(be.copy(w.projectionMatrix),h0(be),f0(be),Vt.setValue(T,"projectionMatrix",be)):Vt.setValue(T,"projectionMatrix",w.projectionMatrix),Vt.setValue(T,"viewMatrix",w.matrixWorldInverse);let ds=Vt.map.cameraPosition;ds!==void 0&&ds.setValue(T,D.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&Vt.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Vt.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Gn=!0,_o=!0)}if(V.isSkinnedMesh){Vt.setOptional(T,V,"bindMatrix"),Vt.setOptional(T,V,"bindMatrixInverse");let Kn=V.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Vt.setValue(T,"boneTexture",Kn.boneTexture,R))}V.isBatchedMesh&&(Vt.setOptional(T,V,"batchingTexture"),Vt.setValue(T,"batchingTexture",V._matricesTexture,R),Vt.setOptional(T,V,"batchingIdTexture"),Vt.setValue(T,"batchingIdTexture",V._indirectTexture,R),Vt.setOptional(T,V,"batchingColorTexture"),V._colorsTexture!==null&&Vt.setValue(T,"batchingColorTexture",V._colorsTexture,R));let bo=j.morphAttributes;if((bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0)&&nt.update(V,j,oi),(Gn||qe.receiveShadow!==V.receiveShadow)&&(qe.receiveShadow=V.receiveShadow,Vt.setValue(T,"receiveShadow",V.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(bi.envMap.value=We,bi.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(bi.envMapIntensity.value=G.environmentIntensity),Gn&&(Vt.setValue(T,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&Am(bi,_o),_e&&Q.fog===!0&&Ce.refreshFogUniforms(bi,_e),Ce.refreshMaterialUniforms(bi,Q,te,U,m.state.transmissionRenderTarget[w.id]),kr.upload(T,wf(qe),bi,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(kr.upload(T,wf(qe),bi,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Vt.setValue(T,"center",V.center),Vt.setValue(T,"modelViewMatrix",V.modelViewMatrix),Vt.setValue(T,"normalMatrix",V.normalMatrix),Vt.setValue(T,"modelMatrix",V.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Kn=Q.uniformsGroups;for(let ds=0,ps=Kn.length;ds<ps;ds++){let Tf=Kn[ds];z.update(Tf,oi),z.bind(Tf,oi)}}return oi}function Am(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Rm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,G,j){Te.get(w.texture).__webglTexture=G,Te.get(w.depthTexture).__webglTexture=j;let Q=Te.get(w);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){let j=Te.get(w);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,j=0){C=w,A=G,P=j;let Q=!0,V=null,_e=!1,De=!1;if(w){let We=Te.get(w);if(We.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(T.FRAMEBUFFER,null),Q=!1;else if(We.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(We.__hasExternalTextures)R.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xe=w.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&Te.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let it=w.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(De=!0);let lt=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(lt[G])?V=lt[G][j]:V=lt[G],_e=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?V=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(lt)?V=lt[j]:V=lt,I.copy(w.viewport),W.copy(w.scissor),F=w.scissorTest}else I.copy(Fe).multiplyScalar(te).floor(),W.copy(Ke).multiplyScalar(te).floor(),F=mt;if(me.bindFramebuffer(T.FRAMEBUFFER,V)&&Q&&me.drawBuffers(w,V),me.viewport(I),me.scissor(W),me.setScissorTest(F),_e){let We=Te.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+G,We.__webglTexture,j)}else if(De){let We=Te.get(w.texture),it=G||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,We.__webglTexture,j||0,it)}S=-1},this.readRenderTargetPixels=function(w,G,j,Q,V,_e,De){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ve=Ve[De]),Ve){me.bindFramebuffer(T.FRAMEBUFFER,Ve);try{let We=w.texture,it=We.format,lt=We.type;if(!Ee.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Q&&j>=0&&j<=w.height-V&&T.readPixels(G,j,Q,V,ht.convert(it),ht.convert(lt),_e)}finally{let We=C!==null?Te.get(C).__webglFramebuffer:null;me.bindFramebuffer(T.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,G,j,Q,V,_e,De){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ve=Ve[De]),Ve){let We=w.texture,it=We.format,lt=We.type;if(!Ee.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-Q&&j>=0&&j<=w.height-V){me.bindFramebuffer(T.FRAMEBUFFER,Ve);let Xe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Xe),T.bufferData(T.PIXEL_PACK_BUFFER,_e.byteLength,T.STREAM_READ),T.readPixels(G,j,Q,V,ht.convert(it),ht.convert(lt),0);let Mt=C!==null?Te.get(C).__webglFramebuffer:null;me.bindFramebuffer(T.FRAMEBUFFER,Mt);let Ot=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await u0(T,Ot,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Xe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,_e),T.deleteBuffer(Xe),T.deleteSync(Ot),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,j=0){w.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);let Q=Math.pow(2,-j),V=Math.floor(w.image.width*Q),_e=Math.floor(w.image.height*Q),De=G!==null?G.x:0,Ve=G!==null?G.y:0;R.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,j,0,0,De,Ve,V,_e),me.unbindTexture()},this.copyTextureToTexture=function(w,G,j=null,Q=null,V=0){w.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1],G=arguments[2],V=arguments[3]||0,j=null);let _e,De,Ve,We,it,lt,Xe,Mt,Ot,Gt=w.isCompressedTexture?w.mipmaps[V]:w.image;j!==null?(_e=j.max.x-j.min.x,De=j.max.y-j.min.y,Ve=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,it=j.min.y,lt=j.isBox3?j.min.z:0):(_e=Gt.width,De=Gt.height,Ve=Gt.depth||1,We=0,it=0,lt=0),Q!==null?(Xe=Q.x,Mt=Q.y,Ot=Q.z):(Xe=0,Mt=0,Ot=0);let Nn=ht.convert(G.format),At=ht.convert(G.type),qe;G.isData3DTexture?(R.setTexture3D(G,0),qe=T.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),qe=T.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),qe=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,G.unpackAlignment);let Bi=T.getParameter(T.UNPACK_ROW_LENGTH),Rt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),oi=T.getParameter(T.UNPACK_SKIP_PIXELS),xr=T.getParameter(T.UNPACK_SKIP_ROWS),Gn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Gt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Gt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,We),T.pixelStorei(T.UNPACK_SKIP_ROWS,it),T.pixelStorei(T.UNPACK_SKIP_IMAGES,lt);let _o=w.isDataArrayTexture||w.isData3DTexture,Vt=G.isDataArrayTexture||G.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let bi=Te.get(w),bo=Te.get(G),Kn=Te.get(bi.__renderTarget),ds=Te.get(bo.__renderTarget);me.bindFramebuffer(T.READ_FRAMEBUFFER,Kn.__webglFramebuffer),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let ps=0;ps<Ve;ps++)_o&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,V,lt+ps),w.isDepthTexture?(Vt&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(G).__webglTexture,V,Ot+ps),T.blitFramebuffer(We,it,_e,De,Xe,Mt,_e,De,T.DEPTH_BUFFER_BIT,T.NEAREST)):Vt?T.copyTexSubImage3D(qe,V,Xe,Mt,Ot+ps,We,it,_e,De):T.copyTexSubImage2D(qe,V,Xe,Mt,Ot+ps,We,it,_e,De);me.bindFramebuffer(T.READ_FRAMEBUFFER,null),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Vt?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(qe,V,Xe,Mt,Ot,_e,De,Ve,Nn,At,Gt.data):G.isCompressedArrayTexture?T.compressedTexSubImage3D(qe,V,Xe,Mt,Ot,_e,De,Ve,Nn,Gt.data):T.texSubImage3D(qe,V,Xe,Mt,Ot,_e,De,Ve,Nn,At,Gt):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,V,Xe,Mt,_e,De,Nn,At,Gt.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,V,Xe,Mt,Gt.width,Gt.height,Nn,Gt.data):T.texSubImage2D(T.TEXTURE_2D,V,Xe,Mt,_e,De,Nn,At,Gt);T.pixelStorei(T.UNPACK_ROW_LENGTH,Bi),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Rt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,oi),T.pixelStorei(T.UNPACK_SKIP_ROWS,xr),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Gn),V===0&&G.generateMipmaps&&T.generateMipmap(qe),me.unbindTexture()},this.copyTextureToTexture3D=function(w,G,j=null,Q=null,V=0){return w.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,w=arguments[2],G=arguments[3],V=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,j,Q,V)},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,me.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}},gl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bo=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $r=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,l,u=Yn,h=Yn,c,f){super(null,o,a,l,u,h,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=class extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new xt,Td=new xt,Wa=[],Ad=new qi,ry=new xt,Ao=new Re,Ro=new Ts,As=class extends Re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ry)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Ad.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Ro.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Td.multiplyMatrices(i,Dr),Ao.matrixWorld=Td,Ao.raycast(e,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,_h,wi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Hu=class extends $i{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rd=new xt,Gu=new al,Xa=new Ts,Ya=new N,ko=class extends Rn{constructor(e=new St,t=new Hu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Rd.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,c=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let g=u.getX(p);Ya.fromBufferAttribute(c,g),Cd(Ya,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Ya.fromBufferAttribute(c,p),Cd(Ya,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cd(n,e,t,i,s,r,o){let a=Gu.distanceSqToPoint(n);if(a<t){let l=new N;Gu.closestPointToPoint(n,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var js=class extends Bn{constructor(e,t,i,s,r,o,a,l,u){super(e,t,i,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,s=[],r=[],o=[],a=new N,l=new xt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),c<=u&&(u=c,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zo=class extends Qn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,d=u-this.aY;l=f*h-d*c+this.aX,u=f*c+d*h+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vu=class extends zo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,h,c){let f=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+c)+(l-a)/c;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var qa=new N,Nc=new Th,Fc=new Th,Bc=new Th,Zr=class extends Qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(qa.subVectors(s[0],s[1]).add(s[0]),u=qa);let c=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Nc.initNonuniformCatmullRom(u.x,c.x,f.x,h.x,p,v,g),Fc.initNonuniformCatmullRom(u.y,c.y,f.y,h.y,p,v,g),Bc.initNonuniformCatmullRom(u.z,c.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(u.x,c.x,f.x,h.x,this.tension),Fc.initCatmullRom(u.y,c.y,f.y,h.y,this.tension),Bc.initCatmullRom(u.z,c.z,f.z,h.z,this.tension));return i.set(Nc.calc(l),Fc.calc(l),Bc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function oy(n,e){let t=1-n;return t*t*e}function ay(n,e){return 2*(1-n)*n*e}function ly(n,e){return n*n*e}function Lo(n,e,t,i){return oy(n,e)+ay(n,t)+ly(n,i)}function cy(n,e){let t=1-n;return t*t*t*e}function uy(n,e){let t=1-n;return 3*t*t*n*e}function hy(n,e){return 3*(1-n)*n*n*e}function fy(n,e){return n*n*n*e}function Do(n,e,t,i,s){return cy(n,e)+uy(n,t)+hy(n,i)+fy(n,s)}var vl=class extends Qn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wu=class extends Qn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y),Do(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends Qn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xu=class extends Qn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Qn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yu=class extends Qn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y),Lo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return i.set(Pd(a,l.x,u.x,h.x,c.x),Pd(a,l.y,u.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},qu=Object.freeze({__proto__:null,ArcCurve:Vu,CatmullRomCurve3:Zr,CubicBezierCurve:vl,CubicBezierCurve3:Wu,EllipseCurve:zo,LineCurve:xl,LineCurve3:Xu,QuadraticBezierCurve:yl,QuadraticBezierCurve3:Yu,SplineCurve:_l}),$u=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){let h=l[u];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new qu[s.type]().fromJSON(s))}return this}},Ho=class extends $u{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xl(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new yl(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new vl(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _l(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let u=new zo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rs=class n extends St{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],u=[],h=1/t,c=new N,f=new fe,d=new N,p=new N,v=new N,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=t;y++){let _=i+y*h*s,x=Math.sin(_),L=Math.cos(_);for(let A=0;A<=e.length-1;A++){c.x=e[A].x*x,c.y=e[A].y,c.z=e[A].x*L,o.push(c.x,c.y,c.z),f.x=y/t,f.y=A/(e.length-1),a.push(f.x,f.y);let P=l[3*A+0]*x,C=l[3*A+1],S=l[3*A+0]*L;u.push(P,C,S)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,L=x,A=x+e.length,P=x+e.length+1,C=x+1;r.push(L,A,C),r.push(P,C,A)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},xn=class n extends Rs{constructor(e=1,t=1,i=4,s=8){let r=new Ho;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var fn=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],c=[],f=[],d=[],p=0,v=[],g=i/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function y(){let x=new N,L=new N,A=0,P=(t-e)/i;for(let C=0;C<=r;C++){let S=[],b=C/r,I=b*(t-e)+e;for(let W=0;W<=s;W++){let F=W/s,B=F*l+a,$=Math.sin(B),X=Math.cos(B);L.x=I*$,L.y=-b*i+g,L.z=I*X,c.push(L.x,L.y,L.z),x.set($,P,X).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-b),S.push(p++)}v.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let b=v[S][C],I=v[S+1][C],W=v[S+1][C+1],F=v[S][C+1];(e>0||S!==0)&&(h.push(b,I,F),A+=3),(t>0||S!==r-1)&&(h.push(I,W,F),A+=3)}u.addGroup(m,A,0),m+=A}function _(x){let L=p,A=new fe,P=new N,C=0,S=x===!0?e:t,b=x===!0?1:-1;for(let W=1;W<=s;W++)c.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let I=p;for(let W=0;W<=s;W++){let B=W/s*l+a,$=Math.cos(B),X=Math.sin(B);P.x=S*X,P.y=g*b,P.z=S*$,c.push(P.x,P.y,P.z),f.push(0,b,0),A.x=$*.5+.5,A.y=X*.5*b+.5,d.push(A.x,A.y),p++}for(let W=0;W<s;W++){let F=L+W,B=I+W;x===!0?h.push(B,B+1,F):h.push(B+1,B,F),C+=3}u.addGroup(m,C,x===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xt=class n extends fn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bl=class n extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),u(i),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new N,x=new N,L=new N;for(let A=0;A<t.length;A+=3)d(t[A+0],_),d(t[A+1],x),d(t[A+2],L),l(_,x,L,y)}function l(y,_,x,L){let A=L+1,P=[];for(let C=0;C<=A;C++){P[C]=[];let S=y.clone().lerp(x,C/A),b=_.clone().lerp(x,C/A),I=A-C;for(let W=0;W<=I;W++)W===0&&C===A?P[C][W]=S:P[C][W]=S.clone().lerp(b,W/I)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){let b=Math.floor(S/2);S%2===0?(f(P[C][b+1]),f(P[C+1][b]),f(P[C][b])):(f(P[C][b+1]),f(P[C+1][b+1]),f(P[C+1][b]))}}function u(y){let _=new N;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let y=new N;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let x=g(y)/2/Math.PI+.5,L=m(y)/Math.PI+.5;o.push(x,1-L)}p(),c()}function c(){for(let y=0;y<o.length;y+=6){let _=o[y+0],x=o[y+2],L=o[y+4],A=Math.max(_,x,L),P=Math.min(_,x,L);A>.9&&P<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function p(){let y=new N,_=new N,x=new N,L=new N,A=new fe,P=new fe,C=new fe;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),L.copy(y).add(_).add(x).divideScalar(3);let I=g(L);v(A,b+0,y,I),v(P,b+2,_,I),v(C,b+4,x,I)}}function v(y,_,x,L){L<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=L/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Qs=class extends Ho{constructor(e){super(e),this.uuid=eo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ho().fromJSON(s))}return this}},dy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ip(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,h,c,f,d;if(i&&(r=xy(n,e,r,t)),n.length>80*t){a=u=n[0],l=h=n[1];for(let p=t;p<s;p+=t)c=n[p],f=n[p+1],c<a&&(a=c),f<l&&(l=f),c>u&&(u=c),f>h&&(h=f);d=Math.max(u-a,h-l),d=d!==0?32767/d:0}return Go(r,o,t,a,l,d,0),o}};function ip(n,e,t,i,s){let r,o;if(s===Cy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Id(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Id(r,n[r],n[r+1],o);return o&&Cl(o,o.next)&&(Wo(o),o=o.next),o}function er(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Cl(t,t.next)||$t(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Go(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Sy(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?my(n,i,s,r):py(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),Wo(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=gy(er(n),e,t),Go(n,e,t,i,s,r,2)):o===2&&vy(n,e,t,i,s,r):Go(er(n),e,t,i,s,r,1);break}}}function py(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,u=i.y,h=s<r?s<o?s:o:r<o?r:o,c=a<l?a<u?a:u:l<u?l:u,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>u?a:u:l>u?l:u,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=c&&p.y<=d&&Nr(s,a,r,l,o,u,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function my(n,e,t,i){let s=n.prev,r=n,o=n.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,h=s.y,c=r.y,f=o.y,d=a<l?a<u?a:u:l<u?l:u,p=h<c?h<f?h:f:c<f?c:f,v=a>l?a>u?a:u:l>u?l:u,g=h>c?h>f?h:f:c>f?c:f,m=Zu(d,p,e,t,i),y=Zu(v,g,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Nr(a,h,l,c,u,f,_.x,_.y)&&$t(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Nr(a,h,l,c,u,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Nr(a,h,l,c,u,f,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Nr(a,h,l,c,u,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Cl(s,r)&&sp(s,i,i.next,r)&&Vo(s,r)&&Vo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Wo(i),Wo(i.next),i=n=r),i=i.next}while(i!==n);return er(i)}function vy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ty(o,a)){let l=rp(o,a);o=er(o,o.next),l=er(l,l.next),Go(o,e,t,i,s,r,0),Go(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xy(n,e,t,i){let s=[],r,o,a,l,u;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,u=ip(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(Ey(u));for(s.sort(yy),r=0;r<s.length;r++)t=_y(s[r],t);return t}function yy(n,e){return n.x-e.x}function _y(n,e){let t=by(n,e);if(!t)return e;let i=rp(t,n);return er(i,i.next),er(t,t.next)}function by(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,u=s.y,h=1/0,c;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Nr(o<u?r:i,o,l,u,o<u?i:r,o,t.x,t.y)&&(c=Math.abs(o-t.y)/(r-t.x),Vo(t,n)&&(c<h||c===h&&(t.x>s.x||t.x===s.x&&My(s,t)))&&(s=t,h=c)),t=t.next;while(t!==a);return s}function My(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function Sy(n,e,t,i){let s=n;do s.z===0&&(s.z=Zu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wy(s)}function wy(n){let e,t,i,s,r,o,a,l,u=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<u&&(a++,i=i.nextZ,!!i);e++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(o>1);return n}function Zu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ey(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Nr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ty(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ay(n,e)&&(Vo(n,e)&&Vo(e,n)&&Ry(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||Cl(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cl(n,e){return n.x===e.x&&n.y===e.y}function sp(n,e,t,i){let s=Za($t(n,e,t)),r=Za($t(n,e,i)),o=Za($t(t,i,n)),a=Za($t(t,i,e));return!!(s!==r&&o!==a||s===0&&$a(n,t,e)||r===0&&$a(n,i,e)||o===0&&$a(t,n,i)||a===0&&$a(t,e,i))}function $a(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Za(n){return n>0?1:n<0?-1:0}function Ay(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Vo(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Ry(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rp(n,e){let t=new Ju(n.i,n.x,n.y),i=new Ju(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Id(n,e,t,i){let s=new Ju(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ju(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Uo=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ld(e),Dd(i,e);let o=e.length;t.forEach(Ld);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Dd(i,t[l]);let a=dy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ld(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Jr=class n extends St{constructor(e=new Qs([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let u=e[a];o(u)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Py,_,x=!1,L,A,P,C;m&&(_=m.getSpacedPoints(h),x=!0,f=!1,L=m.computeFrenetFrames(h,!1),A=new N,P=new N,C=new N),f||(g=0,d=0,p=0,v=0);let S=a.extractPoints(u),b=S.shape,I=S.holes;if(!Uo.isClockWise(b)){b=b.reverse();for(let O=0,H=I.length;O<H;O++){let T=I[O];Uo.isClockWise(T)&&(I[O]=T.reverse())}}let F=Uo.triangulateShape(b,I),B=b;for(let O=0,H=I.length;O<H;O++){let T=I[O];b=b.concat(T)}function $(O,H,T){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(H,T)}let X=b.length,U=F.length;function te(O,H,T){let pe,re,Ee,me=O.x-H.x,Ye=O.y-H.y,Te=T.x-O.x,R=T.y-O.y,M=me*me+Ye*Ye,J=me*R-Ye*Te;if(Math.abs(J)>Number.EPSILON){let ae=Math.sqrt(M),he=Math.sqrt(Te*Te+R*R),le=H.x-Ye/ae,Ge=H.y+me/ae,Ce=T.x-R/he,Be=T.y+Te/he,gt=((Ce-le)*R-(Be-Ge)*Te)/(me*R-Ye*Te);pe=le+me*gt-O.x,re=Ge+Ye*gt-O.y;let ve=pe*pe+re*re;if(ve<=2)return new fe(pe,re);Ee=Math.sqrt(ve/2)}else{let ae=!1;me>Number.EPSILON?Te>Number.EPSILON&&(ae=!0):me<-Number.EPSILON?Te<-Number.EPSILON&&(ae=!0):Math.sign(Ye)===Math.sign(R)&&(ae=!0),ae?(pe=-Ye,re=me,Ee=Math.sqrt(M)):(pe=me,re=Ye,Ee=Math.sqrt(M/2))}return new fe(pe/Ee,re/Ee)}let ce=[];for(let O=0,H=B.length,T=H-1,pe=O+1;O<H;O++,T++,pe++)T===H&&(T=0),pe===H&&(pe=0),ce[O]=te(B[O],B[T],B[pe]);let ye=[],Fe,Ke=ce.concat();for(let O=0,H=I.length;O<H;O++){let T=I[O];Fe=[];for(let pe=0,re=T.length,Ee=re-1,me=pe+1;pe<re;pe++,Ee++,me++)Ee===re&&(Ee=0),me===re&&(me=0),Fe[pe]=te(T[pe],T[Ee],T[me]);ye.push(Fe),Ke=Ke.concat(Fe)}for(let O=0;O<g;O++){let H=O/g,T=d*Math.cos(H*Math.PI/2),pe=p*Math.sin(H*Math.PI/2)+v;for(let re=0,Ee=B.length;re<Ee;re++){let me=$(B[re],ce[re],pe);be(me.x,me.y,-T)}for(let re=0,Ee=I.length;re<Ee;re++){let me=I[re];Fe=ye[re];for(let Ye=0,Te=me.length;Ye<Te;Ye++){let R=$(me[Ye],Fe[Ye],pe);be(R.x,R.y,-T)}}}let mt=p+v;for(let O=0;O<X;O++){let H=f?$(b[O],Ke[O],mt):b[O];x?(P.copy(L.normals[0]).multiplyScalar(H.x),A.copy(L.binormals[0]).multiplyScalar(H.y),C.copy(_[0]).add(P).add(A),be(C.x,C.y,C.z)):be(H.x,H.y,0)}for(let O=1;O<=h;O++)for(let H=0;H<X;H++){let T=f?$(b[H],Ke[H],mt):b[H];x?(P.copy(L.normals[O]).multiplyScalar(T.x),A.copy(L.binormals[O]).multiplyScalar(T.y),C.copy(_[O]).add(P).add(A),be(C.x,C.y,C.z)):be(T.x,T.y,c/h*O)}for(let O=g-1;O>=0;O--){let H=O/g,T=d*Math.cos(H*Math.PI/2),pe=p*Math.sin(H*Math.PI/2)+v;for(let re=0,Ee=B.length;re<Ee;re++){let me=$(B[re],ce[re],pe);be(me.x,me.y,c+T)}for(let re=0,Ee=I.length;re<Ee;re++){let me=I[re];Fe=ye[re];for(let Ye=0,Te=me.length;Ye<Te;Ye++){let R=$(me[Ye],Fe[Ye],pe);x?be(R.x,R.y+_[h-1].y,_[h-1].x+T):be(R.x,R.y,c+T)}}}se(),xe();function se(){let O=s.length/3;if(f){let H=0,T=X*H;for(let pe=0;pe<U;pe++){let re=F[pe];E(re[2]+T,re[1]+T,re[0]+T)}H=h+g*2,T=X*H;for(let pe=0;pe<U;pe++){let re=F[pe];E(re[0]+T,re[1]+T,re[2]+T)}}else{for(let H=0;H<U;H++){let T=F[H];E(T[2],T[1],T[0])}for(let H=0;H<U;H++){let T=F[H];E(T[0]+X*h,T[1]+X*h,T[2]+X*h)}}i.addGroup(O,s.length/3-O,0)}function xe(){let O=s.length/3,H=0;Oe(B,H),H+=B.length;for(let T=0,pe=I.length;T<pe;T++){let re=I[T];Oe(re,H),H+=re.length}i.addGroup(O,s.length/3-O,1)}function Oe(O,H){let T=O.length;for(;--T>=0;){let pe=T,re=T-1;re<0&&(re=O.length-1);for(let Ee=0,me=h+g*2;Ee<me;Ee++){let Ye=X*Ee,Te=X*(Ee+1),R=H+pe+Ye,M=H+re+Ye,J=H+re+Te,ae=H+pe+Te;D(R,M,J,ae)}}}function be(O,H,T){l.push(O),l.push(H),l.push(T)}function E(O,H,T){K(O),K(H),K(T);let pe=s.length/3,re=y.generateTopUV(i,s,pe-3,pe-2,pe-1);ie(re[0]),ie(re[1]),ie(re[2])}function D(O,H,T,pe){K(O),K(H),K(pe),K(H),K(T),K(pe);let re=s.length/3,Ee=y.generateSideWallUV(i,s,re-6,re-3,re-2,re-1);ie(Ee[0]),ie(Ee[1]),ie(Ee[3]),ie(Ee[1]),ie(Ee[2]),ie(Ee[3])}function K(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function ie(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Iy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qu[s.type]().fromJSON(s)),new n(i,e.options)}},Py={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(u,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],h=e[i*3+1],c=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new fe(o,1-l),new fe(u,1-c),new fe(f,1-p),new fe(v,1-m)]:[new fe(a,1-l),new fe(h,1-c),new fe(d,1-p),new fe(g,1-m)]}};function Iy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tr=class n extends bl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xo=class n extends bl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Me=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),u=0,h=[],c=new N,f=new N,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,x=0;m===0&&o===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){let A=L/t;c.x=-e*Math.cos(s+A*r)*Math.sin(o+_*a),c.y=e*Math.cos(o+_*a),c.z=e*Math.sin(s+A*r)*Math.sin(o+_*a),p.push(c.x,c.y,c.z),f.copy(c).normalize(),v.push(f.x,f.y,f.z),g.push(A+x,1-_),y.push(u++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],L=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&d.push(_,x,A),(m!==i-1||l<Math.PI)&&d.push(x,L,A)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kt=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],u=[],h=new N,c=new N,f=new N;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let v=p/s*r,g=d/i*Math.PI*2;c.x=(e+t*Math.cos(g))*Math.cos(v),c.y=(e+t*Math.cos(g))*Math.sin(v),c.z=t*Math.sin(g),a.push(c.x,c.y,c.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(c,h).normalize(),l.push(f.x,f.y,f.z),u.push(p/s),u.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ml=class extends Et{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ti=class extends $i{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cs=class extends Ti{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zi=class extends $i{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ja(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ly(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Kr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ku=class extends Kr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pf,endingEnd:Pf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case If:r=e,a=2*t-i;break;case Lf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case If:o=e,l=2*i-t;break;case Lf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,h=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+y*o[u+L]+_*o[l+L]+x*o[c+L];return r}},ju=class extends Kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,h=(i-t)/(s-t),c=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*c+o[l+f]*h;return r}},Qu=class extends Kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ku(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nl:t=this.InterpolantFactoryMethodDiscrete;break;case Su:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return Su;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ly(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)l=!0;else{let c=a*i,f=c-i,d=c+i;for(let p=0;p!==i;++p){let v=t[c+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let c=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[c+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)t[l+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Su;var nr=class extends di{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=nl;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends di{};eh.prototype.ValueTypeName="color";var th=class extends di{};th.prototype.ValueTypeName="number";var nh=class extends Kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),u=e*a;for(let h=u+a;u!==h;u+=4)fi.slerpFlat(r,0,o,u-a,o,u,l);return r}},Sl=class extends di{InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends di{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=nl;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends di{};ih.prototype.ValueTypeName="vector";var sh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return u.push(h,c),this},this.removeHandler=function(h){let c=u.indexOf(h);return c!==-1&&u.splice(c,2),this},this.getHandler=function(h){for(let c=0,f=u.length;c<f;c+=2){let d=u[c],p=u[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Dy=new sh,rh=class{constructor(e){this.manager=e!==void 0?e:Dy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var wl=class extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yo=class extends wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oc=new xt,Ud=new N,Nd=new N,oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ah=class extends oh{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var El=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Fd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Fd(){return performance.now()}var Ah="\\[\\]\\.:\\/",Uy=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Ny="[^"+Ah.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",Rh),By=/(WCOD+)?/.source.replace("WCOD",Ny),Oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),zy=new RegExp("^"+Fy+By+Oy+ky+"$"),Hy=["material","materials","bones","map"],lh=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let t=zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=lh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $o=class n extends Re{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new gn;let i=this,s=t.color!==void 0?new $e(t.color):new $e(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,u=t.multisample!==void 0?t.multisample:4,h=new ui,c=new N,f=new N,d=new N,p=new xt,v=new N(0,0,-1),g=new Wt,m=new N,y=new N,_=new Wt,x=new xt,L=this.camera,A=new an(r,o,{samples:u,type:Dn}),P=new Et({name:l.name!==void 0?l.name:"unspecified",uniforms:Ai.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=A.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=x,this.material=P,this.onBeforeRender=function(C,S,b){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),p.extractRotation(i.matrixWorld),c.set(0,0,1),c.applyMatrix4(p),m.subVectors(f,d),m.dot(c)>0)return;m.reflect(c).negate(),m.add(f),p.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),y.subVectors(f,v),y.reflect(c).negate(),y.add(f),L.position.copy(m),L.up.set(0,1,0),L.up.applyMatrix4(p),L.up.reflect(c),L.lookAt(y),L.far=b.far,L.updateMatrixWorld(),L.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(L.projectionMatrix),x.multiply(L.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(c,f),h.applyMatrix4(L.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=L.projectionMatrix;_.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],_.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],_.z=-1,_.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(_)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-a,I.elements[14]=g.w,i.visible=!1;let W=C.getRenderTarget(),F=C.xr.enabled,B=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(A),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,L),C.xr.enabled=F,C.shadowMap.autoUpdate=B,C.setRenderTarget(W);let $=b.viewport;$!==void 0&&C.state.viewport($),i.visible=!0},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),i.material.dispose()}}};$o.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Pl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var $n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vy=new qr(-1,1,1,-1,0,1),Ch=class extends St{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},Wy=new Ch,Ps=class{constructor(e){this._mesh=new Re(Wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var no=class extends $n{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new Et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ps(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zo=class extends $n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Il=class extends $n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ll=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new fe);this._width=i.width,this._height=i.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new no(Pl),this.copyPass.material.blending=Ei,this.clock=new El}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zo!==void 0&&(o instanceof Zo?i=!0:o instanceof Il&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends $n{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var op={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var io=class n extends $n{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new $e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,o,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new an(r,o,{type:Dn});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new an(r,o,{type:Dn});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=op;this.highPassUniforms=Ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Et({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Pl;this.copyUniforms=Ai.clone(h.uniforms),this.blendMaterial=new Et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ws,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new $e,this.oldClearAlpha=1,this.basic=new kn,this.fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};io.BlurDirectionX=new fe(1,0);io.BlurDirectionY=new fe(0,1);var ap={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ul=class extends $n{constructor(){super();let e=ap;this.uniforms=Ai.clone(e.uniforms),this.material=new Ml({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function pi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new St,u=0;for(let h=0;h<n.length;++h){let c=n[h],f=0;if(t!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in c.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(c.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in c.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(c.morphAttributes[d])}if(e){let d;if(t)d=c.index.count;else if(c.attributes.position!==void 0)d=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,h),u+=d}}if(t){let h=0,c=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)c.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(c)}for(let h in r){let c=lp(r[h]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,c)}for(let h in o){let c=o[h][0].length;if(c===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<c;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=lp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function lp(n){let e,t,i,s=-1,r=0;for(let u=0;u<n.length;++u){let h=n[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Pt(o,t,i),l=0;for(let u=0;u<n.length;++u){let h=n[u];if(h.isInterleavedBufferAttribute){let c=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let v=h.getComponent(f,p);a.setComponent(f+c,p,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ie=n=>document.getElementById(n),{sin:k,cos:Ne,abs:He,min:ut,max:Qe,floor:ft,hypot:Vl,PI:Z,random:oe,exp:dn,sqrt:Ns}=Math,It=(n,e,t)=>ut(t,Qe(e,n)),ot=(n,e,t)=>n+(e-n)*t,cn=(n,e,t)=>(t=It((t-n)/(e-n),0,1),t*t*(3-2*t)),rn=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},je=n=>new $e(n),q=(n,e,t)=>new N(n,e,t),ha=matchMedia("(pointer:coarse)").matches,cr=matchMedia("(prefers-reduced-motion:reduce)").matches,dr=800,pt=[{n:"Amazon River",y:"Brazil",set:"jungle",len:900,falls:[.52],croc:.42,foes:["croc","fish"],top:"#7f97ab",hor:"#dfe6e4",sun:"#fff3dc",sd:[.35,.75,-.55],si:2.3,hi:1.55,fog:.0056,fc:"#b4c4bf",leaf:["#3f6a24","#8fb23f"],deep:"#3b2b1b",shal:"#7d5a36",mud:"#6d4a30",moss:"#5f7d2c",cloud:.75,prof:[1.35,.07,13,0,3]},{n:"Nile River",y:"Egypt",set:"desert",len:1100,falls:[],croc:.7,foes:["croc","croc","hippo"],top:"#4f86bd",hor:"#ffdca6",sun:"#ffd79a",sd:[.45,.36,-.85],si:3.6,hi:1.35,fog:.0034,fc:"#efcf9e",leaf:["#6d8a2c","#b9c052"],deep:"#1d3f3c",shal:"#5c8a6a",mud:"#d3a566",moss:"#8a9a3c",cloud:.12,prof:[.7,.05,9,0,3]},{n:"Kentucky River",y:"Kentucky, USA",set:"autumn",len:1250,falls:[.6],croc:.25,foes:["fish"],top:"#5f94cf",hor:"#ffe3b8",sun:"#ffe2ae",sd:[-.4,.42,-.8],si:3.2,hi:1.35,fog:.0042,fc:"#e6cfae",leaf:["#b9b39a","#fff0d8"],deep:"#22301f",shal:"#6d7044",mud:"#a49a84",moss:"#7d8f35",cloud:.4,prof:[1.2,.08,8,13,9]},{n:"Dinosaur Valley",y:"66 million years ago",set:"dino",len:1400,falls:[.86],croc:.4,foes:["croc","swoop"],boss:["rex","rex"],bat:[.2,.6],top:"#5a6d8e",hor:"#ffc08a",sun:"#ffbd78",sd:[.2,.24,-.95],si:3.2,hi:1.3,fog:.005,fc:"#dcae8b",leaf:["#55702a","#c2a83e"],deep:"#2a2517",shal:"#7f6636",mud:"#6a4b36",moss:"#75832c",cloud:.55,prof:[1.3,.07,15,0,3]},{n:"Fjord Country",y:"Norway",set:"fjord",len:1500,falls:[.4,.78],croc:0,boss:["kraken"],bat:[.48],whale:1,ice:1,top:"#4f83b8",hor:"#cfe0ee",sun:"#fff1de",sd:[-.4,.42,-.8],si:2.5,hi:1.35,fog:.0042,fc:"#b3cbdd",leaf:["#23453a","#4f7a62"],deep:"#0c2f3d",shal:"#3f8391",mud:"#6c665f",moss:"#dfe9f2",cloud:.5,snow:1,prof:[1.1,.1,20,0,3]},{n:"Grand Canyon",y:"Arizona, USA",set:"canyon",len:1650,falls:[.3,.68],croc:.5,foes:["bomb","swoop"],top:"#3f7fc4",hor:"#ffd2a0",sun:"#ffdba6",sd:[.5,.5,-.7],si:3.5,hi:1.3,fog:.0036,fc:"#e2b18a",leaf:["#7d8a45","#c7bd6a"],deep:"#23403a",shal:"#6d7d55",mud:"#c96d3c",moss:"#b5693a",cloud:.25,band:1,prof:[1,.06,6,30,3.2]},{n:"Cherry Blossom River",y:"Mount Fuji, Japan",set:"sakura",len:1750,falls:[.55],croc:.4,foes:["fish"],top:"#6fa6dd",hor:"#ffe1e6",sun:"#fff0dc",sd:[-.35,.55,-.75],si:2.7,hi:1.6,fog:.0042,fc:"#e6cfd8",leaf:["#d9d4d0","#ffffff"],deep:"#1b3a40",shal:"#5e8f86",mud:"#857a68",moss:"#7fa04a",cloud:.35,prof:[1.1,.06,9,0,3]},{n:"Li River",y:"Guilin, China",set:"karst",len:1900,falls:[.35,.8],croc:.35,foes:["fish","swoop"],top:"#8fb3b8",hor:"#e6efe2",sun:"#fff6da",sd:[.4,.6,-.7],si:2.1,hi:1.7,fog:.006,fc:"#bfd2c8",leaf:["#6f9a4a","#c4dc82"],deep:"#16382f",shal:"#5c9478",mud:"#7a6c52",moss:"#6d9440",cloud:.6,prof:[1.2,.06,10,0,3]},{n:"Grand Canal",y:"Venice, Italy",set:"venice",len:2e3,falls:[],croc:.25,foes:["swoop"],boats:1,top:"#5a92cf",hor:"#ffe2ba",sun:"#ffe0a8",sd:[-.5,.42,-.8],si:3.2,hi:1.45,fog:.0044,fc:"#ecd3b4",leaf:["#4f7a3a","#9ab85a"],deep:"#123f42",shal:"#3f8a80",mud:"#b9ab98",moss:"#8b8a72",cloud:.3,prof:[1.15,0,0,0,3]},{n:"Northern Lights",y:"Iceland",set:"aurora",len:2200,falls:[.3,.7],croc:.45,foes:["bomb","shark"],whale:1,ice:1,top:"#0a1836",hor:"#2f6a80",sun:"#bcd8ff",sd:[-.3,.5,-.85],si:1.25,hi:.95,fog:.0044,fc:"#27506a",leaf:["#1d4a4e","#4f8f86"],deep:"#04131c",shal:"#12485a",mud:"#4a5058",moss:"#c8dcea",cloud:.16,snow:.85,glow:.8,aur:1,prof:[1.1,.1,20,0,3]},{n:"Zambezi River",y:"Zambia, Africa",set:"savanna",len:1600,falls:[.28,.55,.82],croc:.6,foes:["hippo","hippo","croc"],top:"#4f8fcb",hor:"#ffd9a0",sun:"#ffd9a0",sd:[.5,.3,-.85],si:3.4,hi:1.35,fog:.0036,fc:"#eccb98",leaf:["#7b7a2c","#c9b455"],deep:"#2a2c1b",shal:"#7d7340",mud:"#b07a45",moss:"#a89a48",cloud:.12,prof:[1,.05,9,0,3]},{n:"Outback River",y:"Northern Territory, Australia",set:"outback",len:1700,falls:[.5],croc:.55,foes:["croc","fish","swoop"],top:"#2f7fd0",hor:"#ffc99a",sun:"#ffe0b0",sd:[-.5,.55,-.7],si:3.6,hi:1.3,fog:.0034,fc:"#e8b48c",leaf:["#7d8a4a","#b9c07a"],deep:"#243a34",shal:"#8a6a44",mud:"#c4562c",moss:"#b98a48",cloud:.12,prof:[1.1,.06,8,9,8]},{n:"Castle River",y:"The Rhine, Germany",set:"rhine",len:1750,falls:[.65],croc:.35,foes:["swoop","fish"],boss:["kraken"],bat:[.3],top:"#6fa3d6",hor:"#fbe6c4",sun:"#fff0cc",sd:[.4,.45,-.8],si:2.9,hi:1.5,fog:.0044,fc:"#dcd9c0",leaf:["#4d7f34","#a4c25a"],deep:"#18332e",shal:"#5d7d5c",mud:"#7b6a4e",moss:"#6d9440",cloud:.22,prof:[1.2,.12,24,0,3]},{n:"River Thames",y:"London, England",set:"london",len:1800,falls:[],croc:.4,foes:["swoop"],boats:2,top:"#8b9bb0",hor:"#e9e4dc",sun:"#fff0d8",sd:[-.4,.5,-.8],si:2.1,hi:1.75,fog:.006,fc:"#c9ccce",leaf:["#4f7a3a","#9ab85a"],deep:"#20302c",shal:"#5d6a55",mud:"#9a9488",moss:"#7d8468",cloud:.72,prof:[1.2,0,0,0,3]},{n:"Volcano Coast",y:"Hawaii, USA",set:"volcano",len:1900,falls:[.4],croc:.75,foes:["bomb","shark","bomb"],top:"#4a4f78",hor:"#ff9a5c",sun:"#ffb070",sd:[.25,.3,-.95],si:2.9,hi:1.25,fog:.0046,fc:"#d08a6a",leaf:["#3f7a34","#94c04a"],deep:"#0b3340",shal:"#2f8f8a",mud:"#3b3436",moss:"#557a34",cloud:.5,prof:[1.3,.08,16,0,3]},{n:"Yeti Gorge",y:"The Himalayas, Nepal",set:"himalaya",len:2e3,falls:[.33,.7],croc:.6,foes:["bomb"],boss:["yeti","yeti"],bat:[.12,.5],ice:1,top:"#2f6fc0",hor:"#dfeaf6",sun:"#fff4e0",sd:[.4,.5,-.8],si:2.9,hi:1.35,fog:.0038,fc:"#bcd0e4",leaf:["#2a4a3a","#587f62"],deep:"#0f3a4a",shal:"#4a9aa8",mud:"#77706c",moss:"#e6eff8",cloud:.3,snow:.95,prof:[1.2,.12,24,11,9]},{n:"Spooky Bayou",y:"Louisiana, USA",set:"bayou",len:2100,falls:[],croc:.65,foes:["swoop","croc","swoop"],top:"#12122e",hor:"#6a4f8a",sun:"#d8c8ff",sd:[.3,.45,-.85],si:2.7,hi:2.5,fog:.0055,fc:"#3f3a62",leaf:["#2f4a34","#5f7f4a"],deep:"#0c1512",shal:"#2f4a34",mud:"#3f352c",moss:"#4a6a34",cloud:.42,glow:.45,prof:[.7,.03,10,0,3]},{n:"Mars Rapids",y:"The year 2492",set:"mars",len:2200,falls:[.25,.5,.78],croc:.7,foes:["bomb"],boss:["ufo","ufo"],bat:[.1,.6],top:"#3a1c2c",hor:"#f0a070",sun:"#fff0e0",sd:[-.3,.4,-.88],si:2.9,hi:1.2,fog:.004,fc:"#c9805c",leaf:["#7d5a8a","#c79ad8"],deep:"#102a3c",shal:"#3f8a9a",mud:"#b5532e",moss:"#c9683c",cloud:.12,glow:.3,band:1,prof:[1.1,.08,10,20,5]}];for(let n of pt){for(let e of["top","hor","sun","fc","deep","shal","mud","moss"])n[e]=je(n[e]);n.leaf=n.leaf.map(je),n.sd=q(...n.sd).normalize(),n.snow=n.snow||0,n.glow=n.glow||0,n.aur=n.aur||0}var yt=0,ga=n=>yt>=0?yt:ft(Qe(0,n)/dr)%pt.length,fa=n=>{if(yt>=0)return[pt[yt],pt[yt],0];n=Qe(0,n);let e=ga(n);return[pt[e],pt[(e+1)%pt.length],cn(dr-110,dr,n%dr)]},Kl=[{n:"Amber Rush",y:n=>`Grab ${n} amber`,x:[40,55,65],r:1,len:1300,tw:{amber:1},goal:(n,e)=>n.gems>=e,now:(n,e)=>`${ut(n.gems,e)} / ${e} amber`,p:120},{n:"Speed Run",y:n=>`Finish in ${n} seconds`,x:[66,46,34],r:2,len:1100,tw:{boost:1,time:1},goal:(n,e)=>n.t<=e,now:(n,e)=>`${Qe(0,e-n.t).toFixed(1)} s left`,p:140},{n:"Sky High",y:n=>`Stay in the air for ${n} seconds`,x:[16,20,23],r:7,len:1200,tw:{ramp:1},goal:(n,e)=>n.st.air>=e,now:(n,e)=>`${ut(e,n.st.air).toFixed(1)} / ${e} s in the air`,p:140},{n:"Rock Storm",y:()=>"Dodge falling rocks to the finish",x:[0,0,0],r:5,len:1100,tw:{storm:1},goal:()=>!0,p:160},{n:"Croc Alley",y:()=>"Get past every snapping jaw",x:[0,0,0],r:0,len:1100,tw:{foe:["croc","croc","hippo"]},goal:()=>!0,p:160},{n:"One Heart",y:()=>"Finish without a single hit",x:[0,0,0],r:6,len:1e3,tw:{one:1},goal:n=>n.lost===0,now:n=>n.lost?"Hit!":"No hits yet",p:200},{n:"Shark Bay",y:()=>"Outswim the sharks",x:[0,0,0],r:14,len:1100,tw:{foe:["shark"]},goal:()=>!0,p:180},{n:"Boss Rush",y:()=>"T-rex, yeti, kraken and UFO in one ride",x:[0,0,0],r:3,len:1900,tw:{bosses:["rex","yeti","kraken","ufo"],at:[.08,.31,.54,.77]},goal:()=>!0,p:300}],Ze=null,da=()=>Ze?Ze.tw:{},ia=()=>Ze?Ze.x[ee.diff]:0,Ap=n=>{let e=new Date(n);try{let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(e),i=s=>t.find(r=>r.type===s).value;return`${i("year")}-${i("month")}-${i("day")}`}catch{return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`}},jl=()=>Ap(Date.now()),af=n=>yt<0&&!Ze?Qe(0,(n-1200)/[1e3,2500,2500][ee.diff]):0;function Rp(){let n=rn([...jl()].reduce((i,s)=>Math.imul(i,31)+s.charCodeAt(0)|0,11));n();let e=ft(n()*pt.length),t=Kl[ft(n()*7)];return{...t,n:"Daily ride",kind:t.n,r:e,len:1e3,daily:1,p:100,seed:ft(n()*1e8)}}var ts=[["gem",60,"Collect 60 amber",50],["ramp",8,"Hit 8 ramps",50],["m",2500,"Surf 2,500 metres",60],["air",30,"Fly for 30 seconds",60],["boost",15,"Ride 15 boosts",50],["win",2,"Finish 2 rivers",80],["fall",4,"Go over 4 waterfalls",60],["foe",12,"Get past 12 creatures",70],["heart",3,"Pick up 3 hearts",50],["perfect",3,"Get 3 perfect launches",60],["boss",2,"Outrun 2 bosses",90],["clean",1,"Finish a river without a hit",100],["gem",150,"Collect 150 amber",100],["m",6e3,"Surf 6,000 metres",120],["star3",1,"Earn 3 stars on a river",100],["air",70,"Fly for 70 seconds",110],["foe",35,"Get past 35 creatures",130],["chal",1,"Win a challenge ride",120]],Ql=[{n:"Easy",who:"Little kids. Steering help, and you always finish.",hp:6,cur:14,cap:30,mag:3.4,ob:.4,hit:.88,warn:1.8},{n:"Normal",who:"Everyone. 4 hearts.",hp:4,cur:15.5,cap:48,mag:2.1,ob:.8,hit:.72,warn:1.25},{n:"Wild",who:"Big challenge. 3 hearts, faster water.",hp:3,cur:20,cap:75,mag:1.6,ob:1.3,hit:.62,warn:.9}],Wl=["Cave kid","Mammoth hunter","Longship raider","Beach surfer","Future rider"],tt=n=>(13*k(n*.0112)+6*k(n*.026+1))*cn(10,120,n),Sn=n=>11.5+2*k(n*.019)+1.1*k(n*.053),Xy="float s3(float a,float b,float v){v=clamp((v-a)/(b-a),0.,1.);return v*v*(3.-2.*v);}float rcx(float d){return (13.*sin(d*.0112)+6.*sin(d*.026+1.))*s3(10.,120.,d);}float rhw(float d){return 11.5+2.*sin(d*.019)+1.1*sin(d*.053);}",Ko=(n,e)=>k(n*.31+e*2)*.55+k(n*.83+e)*.28+k(n*1.9)*.12,_i=7,ss=[],jt=n=>{let e=0;for(let t of ss){if(n<t)break;e-=_i}return e},kl=n=>{let e=0;for(let t of ss){if(n<t-1)break;e-=_i*cn(t-.8,t+1.8,n)}return e},Vh=(n,e,t)=>ss.some(i=>n>i-e&&n<i+t),jo=(n,e)=>{let[t,i,s]=fa(n),r=c=>ot(t.prof[c],i.prof[c],s),o=e<0?-1:1,a=He(e)-Sn(n)+Ko(n,o);if(a<0)return Qe(-2.4,a*.55-.12);let l=a+k(n*.13+o)*1.3+k(n*.37+o*2)*.7,u=r(3),h=r(4);return cn(0,1.9,a)*(r(0)*(1+.26*k(n*.21+o)))-.12+Qe(0,a-2)*r(1)+cn(16,60,a)*(r(2)+(r(2)?3:0)*k(n*.05+o*3))+(u?u*(.34*cn(h,h+1.5,l)+.3*cn(h+4,h+6,l)+.36*cn(h+10.5,h+14,l))*(1+.14*k(n*.06+o*4)):0)+k(n*.6+e*.7)*.12*ut(1,a)},ee={amber:0,best:0,up:[0,0,0,0],runs:0,mute:!1,seen:0,diff:0,lv:[],at:0,look:{w:0,f:-1,b:-1},own:{w:[],f:[],b:[]},news:0,ch:[],ms:[],mn:0,md:0,dy:{d:"",s:0,b:0}};{let n={};try{n=JSON.parse(localStorage.getItem("stone-wake"))||{}}catch{}let e=(t,i)=>i==null?t:typeof t=="number"?Number.isFinite(+i)?+i:t:typeof t=="boolean"?!!i:Array.isArray(t)?Array.isArray(i)?i:t:typeof t=="object"?typeof i=="object"?Object.fromEntries(Object.keys(t).map(s=>[s,e(t[s],i[s])])):t:String(i);for(let t in ee)ee[t]=e(ee[t],n[t]);ee.amber=Qe(0,ee.amber),ee.up=[0,1,2,3].map(t=>Qe(0,ft(+ee.up[t]||0))),ee.lv=Array.from({length:ut(ee.lv.length,pt.length)},(t,i)=>It(ft(+ee.lv[i]||0),0,3)),Ql[ee.diff]||(ee.diff=0),(!Number.isInteger(ee.at)||ee.at<-1||ee.at>=pt.length)&&(ee.at=0),ee.mn=Qe(0,ft(ee.mn)),ee.look.w=Qe(0,ee.look.w),ee.ms=ee.ms.filter(t=>t&&ts[t.i]&&Number.isFinite(t.p)).slice(0,3);for(let t=ee.mn;ee.ms.length<3;t++)ee.ms.some(i=>i.i===t%ts.length)||(ee.ms.push({i:t%ts.length,p:0}),ee.mn=(t+1)%ts.length)}var hs=()=>{try{let n=JSON.stringify(ee);window.NATIVE?.save(n),localStorage.setItem("stone-wake",n)}catch{}},Xl=n=>Math.round(20*1.5**ee.up[n]/5)*5,Wh=12,rs=()=>ut(4,ft(ee.up.reduce((n,e)=>n+e)/6)),Tt=1/60,ge,tn=[],kt,ln=[],cs=()=>Ql[ee.diff],ni=()=>Ze?Ze.len:yt<0?1e9:pt[yt].len;function Yy(n=Ze?Ze.seed||Ze.r*331+Ze.len:yt<0?ft(oe()*1e9):yt*977+5){let e=rn(n^77);if(ss=[],yt<0){let t=430;for(let i=0;i<160;i++)ss.push(ft(t)),t+=520+e()*380}else ss=da().bosses?[]:pt[yt].falls.map(t=>ft(t*ni()));for(ge={mode:"aim",d:0,u:0,y:0,w:0,pw:0,vy:0,v:0,uv:0,tu:0,t:0,pow:0,gems:0,tot:0,bonus:0,hp:da().one?1:cs().hp,st:{gem:0,ramp:0,m:0,air:0,boost:0,win:0,fall:0,foe:0,heart:0,perfect:0,boss:0,clean:0,star3:0,chal:0},lost:0,inv:0,air:!1,at:0,gl:ur(),wob:0,boost:0,lean:0,pd:0,pu:0,py:0,seen:0,open:0,scr:0,rex:null,rexN:0,win:0},kt={r:rn(n),d:40,ramp:0,heart:0,whale:-80,f:0,bomb:0},tn=[];kt.d<520;)Cp()}var ur=()=>1.6+ee.up[2]*.42;function Ri(n,e,t,i,s=0,r=0){for(let o=0;o<t;o++)tn.push({k:0,d:n+o*3,u:e+r*o,y:i+s*k((o+.5)/t*Z)});ge.tot+=t}var qy={croc:5,hippo:9,fish:10,shark:11,swoop:12,bomb:13};function cp(n,e,t,i,s){let r=qy[e[ft(n()*e.length)]],o={k:r,d:t,u:i,ph:n()*6,s:n()<.5?-1:1};return r===5&&(o.u=o.u0=i*.75),r===9&&(o.u=i*.7),r===10&&(o.u=0),r===11&&(o.u=i*.8),tn.push(o),r}function Cp(){let n=kt.r,e=kt.d;if(e>ni()-32){kt.d=1e9;return}let t=ss.find(i=>e>i-26&&e<i+44);if(t!==void 0){if(kt.f!==t){kt.f=t,tn.push({k:4,d:t-13,u:0});for(let i=0;i<8;i++){let s=.1+i*.16;tn.push({k:0,d:t+s*22,u:0,y:Qe(.75,_i+2.6*s-6.25*s*s+.4)})}ge.tot+=8}kt.d=t+46}else{let i=pt[ga(e)],s=da(),r=Sn(e)-2.8,o=(n()*2-1)*r,a=n(),l=af(e),u=ut(1,e/2600),h=Zy(e),c=cs().ob*(.75+u*.5)*(1+l*.3)*(s.amber||s.boost||s.ramp?.55:s.foe?1.35:1),f=s.foe||i.foes||["croc"],d=s.foe?.9:i.croc;if(!s.one&&e-kt.heart>330+l*260)kt.heart=e,tn.push({k:6,d:e+6,u:o*.7,y:.9}),kt.d+=18;else if(i.whale&&!h&&e-kt.whale>230)kt.whale=e,tn.push({k:8,d:e+34,u:0,s:n()<.5?-1:1}),Ri(e+6,0,8,.75),kt.d+=30;else if(s.storm&&e-kt.bomb>[34,24,17][ee.diff]&&e>60)kt.bomb=e,cp(n,["bomb"],e+6,o,r),Ri(e,It(o+(o>0?-6:6),-r,r),3,.75),kt.d+=12;else if(!h&&(e-kt.ramp>(s.ramp?64:95)&&a<(s.ramp?.9:.5)||e-kt.ramp>150)){kt.ramp=e;let p=o*.6;tn.push({k:4,d:e+3,u:p},{k:3,d:e+18,u:p}),Ri(e+30,p,8,3.2,3.4),kt.d+=s.ramp?66:78}else if(a<(s.boost?.6:.24))tn.push({k:4,d:e,u:o}),Ri(e+7,o,4,.75),kt.d+=20;else if(s.amber&&a<.8)Ri(e,o,10,.75,0,(n()-.5)*.7),kt.d+=30;else if(n()<c*(h?.12:.75)){let p=n();if(p<d&&e>95)cp(n,f,e,o,r),Ri(e-3,It(o+(o>0?-6:6),-r,r),3,.75);else if(p<.72+d*.2){let v=n()<c*.4,g=It(o+(o>0?-1:1)*(7+n()*3),-r,r);tn.push({k:1,d:e,u:o,r:.9+n()*.8,s:n()*9}),v?(tn.push({k:1,d:e+5+n()*3,u:g,r:.8+n()*.5,s:n()*9}),Ri(e-1,(o+g)/2,3,.75)):Ri(e-3,It(o+(o>0?-5:5),-r,r),4,.75)}else tn.push({k:2,d:e,u:o,a:(n()-.5)*.7,l:2.4+n()}),Ri(e-3,It(o+(o>0?-6.5:6.5),-r,r),4,.75);kt.d+=20+n()*9-u*4-ut(8,l*1.8)}else Ri(e,o,6,.75,0,(n()-.5)*.8),kt.d+=21}tn.sort((i,s)=>i.d-s.d)}var $y=()=>{let n=da();return n.bosses?n.bosses.map((e,t)=>[e,n.at[t]*ni()]):Ze?[]:yt>=0?(pt[yt].boss||[]).map((e,t)=>[e,pt[yt].bat[t]*pt[yt].len]):null},Pp=n=>{let e=$y();if(e)return e.map(([s,r],o)=>[s,r,o+1]);let t=ft(Qe(0,n)/dr),i=pt[t%pt.length];return i.boss?[[i.boss[0],t*dr+250,t+1]]:[]},Zy=n=>Pp(n).some(([,e])=>n>e+30&&n<e+330),Xh=(n,e)=>{let t=(ge.t*.4+n.ph+e*.17)%1.35;if(t>1)return null;let i=Sn(n.d)-1.5;return[n.s*ot(-i,i,t),k(t*Z)*3.3-.3]};function Jy(n){let e=n>.95?.85:n;ge.mode="ride",ge.v=Qe(cs().cur+2,(.55+.45*ut(1,e/.8))*(27+ee.up[0]*1.9)),ge.perfect=n>.72&&n<=.95,ge.perfect&&(ge.v*=1.08,ge.st.perfect++),ge.v=ut(ge.v,cs().cap),ge.vy=3.2,ge.air=!0,ge.y=1,ln.push(["launch",ge.perfect])}function Ji(n){let e=ge;e.inv>0||(e.v*=cs().hit,e.wob=1,e.inv=1.6,e.hp--,e.lost++,ee.diff===0&&yt>=0&&(e.hp=Qe(1,e.hp)),ln.push(["hit",n]),e.hp<=0&&(e.mode="over",e.why=n))}function Ky(n){if(ee.diff||ge.air)return n;let e=0;for(let i of tn){let s=i.d-ge.d;if(s<1||s>(i.k===13?30:19)||i.x)continue;let r=ge.u-i.u,o=i.k===1?i.r+1.4:i.k===2?i.l+1.2:{5:2.8,9:3,11:2.6,12:2.6,13:3.2}[i.k]||0;if(o&&He(r)<o){let a=r>=0?1:-1;He(i.u+a*o)>Sn(ge.d)-2&&(a=-a),e+=a*.85}i.k===3&&He(r)<4.5&&(e-=It(r/2,-.5,.5))}let t=ge.rex;return t&&t.tt>0&&He(ge.u-t.tu)<2.8&&(e+=(ge.u>=t.tu?1:-1)*.8),It(n+e*(1-ut(1,af(ge.d)*.12)),-1,1)}function jy(){let n=ge,e=n.rex;e.t+=Tt;let t=Sn(n.d);if(e.m==="wait"){e.dd=e.D-n.d,e.u=e.s*(t-1.2),e.dd<11&&(e.m="run",e.rest=1.1);return}if(e.m==="run"){e.dd=ot(e.dd,1.5,1-dn(-Tt*1.1));let i=e.s*(t-3.2);e.tt>0?(e.tt-=Tt,e.u=ot(e.u,e.tt<.35?e.tu+e.s*2.6:i,1-dn(-Tt*(e.tt<.35?9:3))),e.tt<=0&&(e.bite=.55,e.rest=.9+ee.diff*-.12+oe()*.5,e.n++,ln.push(["bite",e.tu]),He(n.u-e.tu)<2&&n.y<3.2&&(e.hit=1,Ji(e.k)))):(e.bite=Qe(0,e.bite-Tt),e.bite||(e.u=ot(e.u,i,1-dn(-Tt*3))),e.rest-=Tt,e.rest<=0&&(e.n>=4?(e.m="leave",ln.push(["rexlose",e.k]),n.bonus+=25,n.st.boss++):(e.tt=cs().warn,e.tu=It(n.u,-t+2.5,t-2.5),ln.push(["warn"]))));return}e.dd-=(6+e.t*.2)*Tt*1.6,e.u=ot(e.u,e.s*(t+1),Tt*2),e.bite=0,e.dd<-26&&(n.rex=null)}function Qy(n,e){let t=ge,i=cs();if(t.pd=t.d,t.pu=t.u,t.py=t.y,t.pw=t.w,t.t+=Tt,t.mode!=="ride")return;let s=It(Ky(n),-1,1),r=t.v;t.inv=Qe(0,t.inv-Tt),t.tu=s*(6.5+ut(r,40)*.24)*(t.air?.8:1)*ut(1,r/7),t.uv=ot(t.uv,t.tu,1-dn(-Tt*(t.air?4.5:7))),t.u+=t.uv*Tt,t.lean=ot(t.lean,t.uv/12,1-dn(-Tt*9));let o=Sn(t.d)-1.7+(t.air&&t.y>2?1:0);t.scr=0,He(t.u)>o&&(t.u=It(t.u,-o,o),t.air||(t.v-=t.v*.3*Tt,t.scr=1),t.uv*=.8),t.boost=Qe(0,t.boost-Tt),t.wob=Qe(0,t.wob-Tt*1.4);let a=af(t.d),l=ut(i.cap,i.cur+ee.up[1]*.75+(yt<0?ut(9,t.d/900):0))+ut(26,a*3);t.v<l?t.v+=(l-t.v)*1.1*Tt:t.boost<=0&&(t.v-=((t.v-l)*(t.air?.06:.2)/(1+ee.up[1]*.05)+.15)*Tt);let u=t.d;t.d+=t.v*Tt;for(let c of ss)u<c&&t.d>=c&&(t.y+=_i,t.py+=_i,t.air=!0,t.at=0,t.vy=2.6,t.gl=ut(ur(),t.gl+ur()*.5),t.st.fall++,ln.push(["fall"]));if(t.air){t.at+=Tt;let c=e&&t.gl>0&&t.at>.18&&t.vy<4.5;t.open=c,t.st.air+=Tt,c?(t.gl=Qe(0,t.gl-Tt),t.vy=Qe(t.vy-2.6*Tt,-1.15)):t.vy-=12.5*Tt,t.y+=t.vy*Tt,t.y<=0&&(t.y=0,t.air=!1,t.open=!1,ln.push(["splash",ut(1,-t.vy/12+.25),t.at]),t.at>2.2&&ln.push(["big",t.at]),t.vy=0,t.at=0)}for(let c of tn){if(c.d>t.d+16)break;if(c.d<t.d-14||c.x)continue;let f=c.d-t.d;c.k===5&&(c.u=c.u0+k(t.t*.75+c.ph)*2.1);let d=c.u-t.u;if(!c.past&&f<-2.5&&c.k in{5:1,9:1,10:1,11:1,12:1,13:1}&&(c.past=1,t.st.foe++),c.k===0||c.k===6){let p=i.mag;He(f)<Qe(1.5,p*.8)&&He(d)<p&&He(c.y-t.y-.8)<p+.4&&(c.x=1,c.k===0?(t.gems++,ln.push(["gem",c])):(t.st.heart++,t.hp=ut(i.hp+1,t.hp+1),ln.push(["heart",c])))}else if(c.k===1)He(f)<c.r*.9&&He(d)<c.r+.4&&t.y<c.r*.9&&!t.inv&&(c.x=1,Ji("rock"));else if(c.k===2){let p=d*Ne(c.a)-f*k(c.a),v=d*k(c.a)+f*Ne(c.a);He(v)<.75&&He(p)<c.l+.3&&t.y<.75&&!t.inv&&(c.x=1,Ji("log"))}else if(c.k===5)He(f)<2&&He(d)<1.15&&t.y<.8&&!t.inv&&(c.x=1,Ji("croc"));else if(c.k===9)He(f)<2.1&&He(d)<1.55&&t.y<1.5&&!t.inv&&(c.x=1,Ji("hippo"));else if(c.k===10){if(He(f)<1.1&&!t.inv)for(let p=0;p<3;p++){let v=Xh(c,p);if(v&&He(v[0]-t.u)<.95&&He(v[1]-t.y-.9)<1.05){c.x=1,Ji("fish");break}}}else c.k===11?He(f)<2.1&&He(d)<1.1&&t.y<1&&!t.inv&&(c.x=1,Ji("shark")):c.k===12?He(f)<1.3&&He(d)<1.25&&t.y<2.3&&!t.inv&&(c.x=1,Ji("swoop")):c.k===3?!t.air&&t.d>c.d-3&&He(d)<2.3?t.d<c.d+3?t.y=(t.d-c.d+3)/6*1.75:(c.x=1,t.air=!0,t.at=0,t.y=1.75,t.vy=4+t.v*.13,t.st.ramp++,t.gl=ut(ur(),t.gl+ur()*.75),ln.push(["jump"])):!t.air&&t.y>0&&t.d>c.d-3&&t.d<c.d+3&&He(d)<2.8&&(t.y=0):c.k===4&&!t.air&&He(f)<2.6&&He(d)<2.2&&(c.x=1,t.v=ut(i.cap,t.v+7+ee.up[0]*.4),t.boost=.9,t.st.boost++,ln.push(["boost"]))}!t.air&&t.y>0&&!tn.some(c=>c.k===3&&!c.x&&He(c.d-t.d)<3.4&&He(c.u-t.u)<2.4)&&(t.y=Qe(0,t.y-8*Tt));for(let c of tn){let f=c.d-t.d;if(f>110)break;c.x||f<-3||(c.k===8?!c.go&&f<58&&(c.go=t.t,ln.push(["whale"])):c.k===11?f>1&&f<46&&(c.u+=It(t.u-c.u,-1,1)*[1.5,2.7,3.8][ee.diff]*Tt):c.k===12?!c.go&&f<38&&(c.go=t.t,ln.push(["screech"])):c.k===13&&(!c.go&&f<=t.v*1.45?(c.go=t.t,ln.push(["drop"])):c.go&&!c.land&&t.t-c.go>=1.45&&(c.land=t.t,ln.push(["bomb",c]),He(f)<2.6&&He(c.u-t.u)<2.1&&t.y<2.6&&Ji("bomb"))))}if(t.mode==="ride"&&!t.rex)for(let[c,f,d]of Pp(t.d))t.d>f&&t.d<f+90&&t.rexN<d&&!Vh(t.d,330,0)&&(t.rexN=d,t.rex={k:c,m:"wait",D:t.d+58,dd:58,s:d%2?1:-1,u:0,t:0,n:0,tt:0,tu:0,bite:0,rest:1},ln.push(["rex",c]));t.rex&&jy(),t.w=jt(t.d)+t.y;let h=ft(t.d/dr);for(yt<0&&h>t.seen&&(t.seen=h,ln.push(["place",h%pt.length]));kt.d<t.d+480;)Cp();for(;tn.length&&tn[0].d<t.d-60;)tn.shift();t.d>=ni()&&t.mode==="ride"&&(t.win=1,t.mode="over")}var Yl=(()=>{try{let n=JSON.parse(localStorage.getItem("rr-q")||"{}");return Date.now()-(n.t||0)<3*864e5?n:{}}catch{return{}}})(),Ph=n=>{try{localStorage.setItem("rr-q",JSON.stringify({...n,t:Date.now()}))}catch{}},_n=/[?&]lite=0/.test(location.search)?!1:ha||!!Yl.lite||/[?&]lite/.test(location.search),lf=[{pr:1.5,w:320,h:448,every:1,far:5},{pr:1.25,w:256,h:320,every:1,far:4},{pr:1,w:192,h:256,every:2,far:3},{pr:.85,w:0,h:0,every:0,far:0}],os=It(Yl.l|0,0,3);_n&&(rt.tonemapping_pars_fragment=rt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { vec3 c=sqrt(ACESFilmicToneMapping(color));c=mix(c,c*c*(3.-2.*c),.24);c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.1),0.);return c*c; }"));var nn=new ml({canvas:Ie("c"),antialias:_n,powerPreference:"high-performance"});nn.toneMapping=_n?ph:qo;nn.toneMappingExposure=1.02;nn.shadowMap.enabled=!_n;nn.shadowMap.type=ch;var bt=new Bo,en=new gn(58,1,.3,1200);bt.fog=new gl(0,.008);en.layers.enable(1);var sa=new Yo(0,0,1),yn=new jr(16777215,2),lo=new jr(16777215,.55);bt.add(sa,yn,yn.target,lo,lo.target);sa.layers.enable(1);yn.layers.enable(1);yn.castShadow=!_n;yn.shadow.mapSize.set(ha?1024:2048,ha?1024:2048);Object.assign(yn.shadow.camera,{left:-34,right:34,top:46,bottom:-30,near:5,far:190});yn.shadow.bias=-.0012;yn.shadow.normalBias=.18;yn.shadow.radius=3;lo.layers.enable(1);var Ip=(()=>{let e=new Float32Array(262144),t=new Float32Array(512*512),i=new Uint8Array(512*512*4),s=(a,l,u,h)=>{let c=rn(h),f=Float32Array.from({length:l*l},c);for(let d=0;d<512;d++){let p=d/512*l,v=ft(p),g=cn(0,1,p-v),m=(v+1)%l;for(let y=0;y<512;y++){let _=y/512*l,x=ft(_),L=cn(0,1,_-x),A=(x+1)%l;a[d*512+y]+=u*ot(ot(f[v*l+x],f[v*l+A],L),ot(f[m*l+x],f[m*l+A],L),g)}}},r=.5;for(let a of[4,8,16,32,64,128])s(e,a,r,a),s(t,a,r,a+999),r*=.52;for(let a=0;a<512;a++)for(let l=0;l<512;l++){let u=a*512+l,h=(l+1)%512,c=(a+1)%512;i[u*4]=It(e[u],0,1)*255,i[u*4+1]=It(t[u],0,1)*255,i[u*4+2]=It(.5+(e[a*512+h]-e[u])*5,0,1)*255,i[u*4+3]=It(.5+(e[c*512+l]-e[u])*5,0,1)*255}let o=new $r(i,512,512);return o.wrapS=o.wrapT=Vr,o.minFilter=Si,o.magFilter=Xn,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o})(),we={t:{value:0},N:{value:Ip},moss:{value:je(0)},snow:{value:0},glow:{value:0},sd:{value:q(0,1,0)},sun:{value:je(0)},top:{value:je(0)},hor:{value:je(0)},cl:{value:.5},fc:{value:je(0)},fd:{value:.008},aur:{value:0},base:{value:0}},e_=`uniform sampler2D N;uniform vec3 top,hor,sun,sd;uniform float t,cl,glow,aur;vec3 skyC(vec3 n){float h=clamp(n.y,0.,1.);vec3 c=mix(hor,top,pow(smoothstep(-.05,.5,h),.75));float s=max(dot(n,sd),0.);c+=sun*(pow(s,6.)*.18+pow(s,60.)*.45+smoothstep(.9985,.9992,s)*5.);
 vec2 q=n.xz/(h+.28);float a=texture2D(N,q*.11+t*.0012).r*.62+texture2D(N,q*.27-t*.002).g*.38;float m=smoothstep(.66-cl*.32,.86-cl*.24,a)*smoothstep(.0,.16,h);float b=texture2D(N,q*.11+sd.xz*.03+t*.0012).r;vec3 cc=mix(hor*.34+top*.2,vec3(1.)*dot(hor,vec3(.36))+sun*.3,smoothstep(.36,.68,texture2D(N,q*.17+vec2(.3,t*.002)).r*.6+texture2D(N,q*.46+.1).g*.4+(a-b)*1.5));c=mix(c,cc,m*.93);
 vec2 g=floor(n.xy*170.);float st=step(.9965,fract(sin(dot(g,vec2(12.9,78.2)))*43758.5));c+=st*glow*smoothstep(.1,.5,h)*(1.-m);if(aur>.01){float x=n.x/(abs(n.z)+.35)*1.6;for(int i=0;i<3;i++){float k=float(i);float w=texture2D(N,vec2(x*.12+k*.31+t*.004,k*.2+t*.006)).r;float y0=.12+k*.13+(w-.5)*.75;float v=h-y0;float ray=.45+.9*texture2D(N,vec2(x*1.1+k*.4+t*.012,.3+k*.2)).g;float a=smoothstep(-.02,.03,v)*exp(-max(v,0.)*(7.-k))*ray*ray;c+=aur*a*mix(vec3(.12,1.15,.55),vec3(.55,.2,1.1),smoothstep(.02,.32,v))*(.95-k*.2);}}return c;}`,go=new Re(new Me(900,40,24),new Et({side:An,depthWrite:!1,uniforms:{N:we.N,top:we.top,hor:we.hor,sun:we.sun,sd:we.sd,t:we.t,cl:we.cl,glow:we.glow,aur:we.aur},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:e_+"varying vec3 d;void main(){gl_FragColor=vec4(skyC(normalize(d)),1.);}"}));go.frustumCulled=!1;go.renderOrder=-10;bt.add(go);var Ni=(n={})=>{let e=new Ti({vertexColors:!0,roughness:.95,...n.p});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{N:we.N,uMoss:we.moss,uSnow:we.snow,uT:we.t,uBase:we.base}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float ms;uniform float uT;varying float vMs;varying vec3 vW;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vMs=ms;${n.tail?`{float tz=max(0.,position.z-${n.tail[0]});transformed.x+=sin(uT*${n.tail[1]}-position.z*.55)*pow(tz,1.25)*${n.tail[2]};}`:""}
 vec4 ww=vec4(position,1.);vec3 wn=objectNormal;
 #ifdef USE_INSTANCING
 ww=instanceMatrix*ww;wn=mat3(instanceMatrix)*wn;
 #endif
 ww=modelMatrix*ww;vW=ww.xyz;vWN=normalize(mat3(modelMatrix)*wn);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 uniform sampler2D N;uniform vec3 uMoss;uniform float uSnow,uBase;varying float vMs;varying vec3 vW;varying vec3 vWN;float eh;`).replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q1=vec2(vW.x*.8+vW.z*.6,vW.y*${n.bark?".22":".9"}+vW.z*${n.bark?".1":".45"});
 float a1=texture2D(N,q1*.09).r,a2=texture2D(N,q1*.43).g,a3=texture2D(N,q1*1.7).r;eh=a1*.4+a2*.4+a3*.25;
 diffuseColor.rgb*=.42+1.1*pow(eh,1.4)*1.35;
 ${n.bark?"if(distance(vW,cameraPosition)<4.+7.*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5))discard;":""}
 float mm=smoothstep(.42,.72,vWN.y*.55+a2*.5+a1*.35-.22+vMs*.28)*step(.01,vMs);vec3 mc=uMoss*(.4+1.1*a3)*(.65+.7*a1);
 diffuseColor.rgb=mix(diffuseColor.rgb,mc,mm*.93);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.)*(.8+.3*a3),uSnow*smoothstep(.45,.75,vWN.y+a2*.25-.05));
 float wy=vW.y-uBase;float wet=(1.-smoothstep(.05,.75,wy+a2*.4-.2))*step(-2.6,wy);diffuseColor.rgb*=1.-.5*wet;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.35,wet);").replace("#include <normal_fragment_maps>",`{vec2 dh=vec2(dFdx(eh),dFdy(eh))*${n.bump||".55"};vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt)*normal-g);}`)},e.customProgramCacheKey=()=>"e"+(n.bark||0)+(n.bump||"")+(n.tail||""),e},cf=Ni(),pr=Ni({bark:1,bump:".4"}),yi=Ni({bump:".22",p:{roughness:.75}}),t_=Ni({bump:".2",tail:["1.2","7.",".05"],p:{roughness:.62}}),as=Ni({bump:".16",tail:[".6","4.",".12"],p:{roughness:.42}}),zt=Ni({bump:".12",p:{roughness:.9}}),ra=Ni({bump:".1",p:{roughness:.4,emissive:"#ffffff",emissiveIntensity:0}}),n_=new Ti({vertexColors:!0,transparent:!0,opacity:.72,emissive:"#8fa8ff",emissiveIntensity:.55,roughness:.6});{let n=ra.onBeforeCompile;ra.onBeforeCompile=e=>{n(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*.85;`)},ra.customProgramCacheKey=()=>"glow"}var i_=(()=>{let n=document.createElement("canvas");n.width=2048,n.height=1536;let e=n.getContext("2d",{willReadFrequently:!0}),t=rn(5),i=(h,c,f,d,p,v,g=95,m=42)=>{e.save(),e.translate(h,c),e.rotate(f);let y=e.createLinearGradient(0,-p,0,p);y.addColorStop(0,`hsl(${g-6},${m}%,${v*1.22}%)`),y.addColorStop(.48,`hsl(${g},${m}%,${v}%)`),y.addColorStop(.52,`hsl(${g+4},${m}%,${v*.72}%)`),y.addColorStop(1,`hsl(${g},${m}%,${v*.92}%)`),e.fillStyle=y,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(d*.25,-p,d*.7,-p*.8,d,0),e.bezierCurveTo(d*.7,p*.8,d*.25,p,0,0),e.fill(),e.strokeStyle=`hsla(${g-15},${m}%,${v*1.5}%,.55)`,e.lineWidth=Qe(.7,p*.09),e.beginPath(),e.moveTo(0,0),e.lineTo(d*.94,0),e.stroke(),e.restore()},s=(h,c)=>{e.save(),e.translate(h%4*512,ft(h/4)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),c(),e.restore()},r=(h,c,f)=>{let d=p=>.62+.2*k(p*3+c)+.13*k(p*7+1)+.09*k(p*13+c*2);for(let p=0;p<3;p++)for(let v=0;v<h;v++){let g=t()*6.283,m=Ns(t())*(236-p*14)*d(g),y=256+Ne(g)*m,_=256+k(g)*m*.86,x=[17,30,44][p]+t()*13-(_-256)*.03,L=f&&f(p,t());i(y,_,g+(t()-.5)*1.7+.25,c*(.7+t()*.7),c*((f?.34:.19)+t()*.1),L?L[2]:x,L?L[0]:80+t()*32,L?L[1]:36+t()*16)}};s(0,()=>r(210,54)),s(7,()=>r(420,34));let o=(h,c,f,d)=>{e.strokeStyle="#6d7a34",e.lineWidth=7,e.beginPath(),e.moveTo(4,256),e.lineTo(500,256),e.stroke();for(let p=0;p<2;p++)for(let v=0;v<h;v++){let g=v/h,m=18+g*478,y=f*k(Z*(.16+g*.8))**.7*(.86+t()*.24);for(let _ of[-1,1])i(m,256,_*(d-g*.62+(t()-.5)*.14),y,c*(.8+t()*.4),24+p*13+t()*9,86+t()*16,40)}};s(1,()=>o(46,9,238,1.22)),s(6,()=>o(30,19,200,1.36)),s(2,()=>{let h=c=>236*k(Z*ut(1,.05+c*.97))**.62;for(let c=0;c<150;c++){let f=c/150,d=6+f*492,p=h(f);if(!(t()<.05))for(let v of[-1,1])i(d,256,v*(1.28-f*.45),p,8,34+t()*9+(v<0?6:0),88+t()*8,44)}e.strokeStyle="#b9c878",e.lineWidth=11,e.beginPath(),e.moveTo(2,256),e.lineTo(496,256),e.stroke()}),s(3,()=>{for(let h=0;h<240;h++){let c=14+t()*484,f=(120+t()*380)*(.5+.5*k(c*.03)**2);e.strokeStyle=`hsl(${72+t()*24},${26+t()*18}%,${20+t()*26}%)`,e.lineWidth=1.6+t()*3.4,e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+t()*16-8,f*.4,c+t()*20-10,f*.7,c+t()*14-7,f),e.stroke();for(let d=0;d<f/22;d++)i(c+t()*8-4,d*22+t()*12,Z/2+(t()-.5)*2.2,11+t()*10,3.4,26+t()*20,78+t()*20,36)}}),s(4,()=>{e.strokeStyle="#54402f",e.lineWidth=9,e.beginPath(),e.moveTo(2,256),e.lineTo(498,256),e.stroke();for(let h=0;h<2;h++)for(let c=0;c<40;c++){let f=c/40,d=10+f*480,p=215*(1-f*.78);for(let v of[-1,1]){let g=v*(1.05-f*.3);for(let m=0;m<p;m+=6)for(let y of[-1,1])i(d+Ne(g)*m,256+k(g)*m,g+y*.75,25,5.2,20+h*13+t()*12,140+t()*14,26)}}}),s(5,()=>{for(let h=0;h<190;h++){let c=70+t()*372,f=170+t()*320,d=(c-256)*.55+(t()-.5)*150,p=18+t()*30;e.fillStyle=`hsl(${74+t()*26},${40+t()*14}%,${p}%)`,e.beginPath(),e.moveTo(c-5,512),e.quadraticCurveTo(c+d*.15-5,512-f*.6,c+d,512-f),e.quadraticCurveTo(c+d*.15+6,512-f*.55,c+6,512),e.fill()}}),s(8,()=>r(560,22,(h,c)=>[338+c*14,62-h*8,[52,68,84][h]+c*7])),s(9,()=>r(260,46,(h,c)=>[8+c*36,74,[19,33,45][h]+c*9])),s(10,()=>{for(let h=0;h<26;h++){let c=20+t()*470,f=t()*200;e.strokeStyle="#6f8a3a",e.lineWidth=3,e.beginPath(),e.moveTo(256,10),e.quadraticCurveTo(c,f,c+(c-256)*.25,f+230),e.stroke();for(let d=0;d<17;d++){let p=d/17,v=ot(256,c+(c-256)*.25,p),g=ot(10,f+230,p*p*.6+p*.4);i(v,g,Z/2+(t()-.5)*1.7,52+t()*46,6+t()*3,24+p*18+t()*12,78+t()*16,46)}}}),s(11,()=>{for(let h=0;h<150;h++){let c=120+t()*272,f=250+t()*240,d=(c-256)*.9+(t()-.5)*70;e.strokeStyle=`hsl(${72+t()*20},38%,${22+t()*20}%)`,e.lineWidth=3+t()*3,e.beginPath(),e.moveTo(256+(c-256)*.4,512),e.quadraticCurveTo(c,512-f*.5,c+d*.4,512-f),e.stroke();for(let p=0;p<11;p++)i(c+d*.4,512-f,-Z/2+(p-5)*.32,34+t()*18,2.4,34+t()*18,74+t()*14,42)}});let a=e.getImageData(0,0,2048,1536),l=a.data;for(let h=0;h<l.length;h+=4){let c=l[h+3];if(c<200){let f=c/255;l[h]=ot(58,l[h],f),l[h+1]=ot(78,l[h+1],f),l[h+2]=ot(34,l[h+2],f)}}let u=new $r(new Uint8Array(l.buffer),2048,1536);return u.colorSpace=bn,u.minFilter=Si,u.magFilter=Xn,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u})(),co=new Zi({map:i_,vertexColors:!0,side:qt,alphaTest:.42,alphaToCoverage:!0});co.onBeforeCompile=n=>{Object.assign(n.uniforms,{uT:we.t,uSnow:we.snow,uGlow:we.glow,uSd:we.sd,uSun:we.sun,N:we.N}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;varying vec3 vWN;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip=vec4(position,1.);vWN=objectNormal;
 #ifdef USE_INSTANCING
 ip=instanceMatrix*ip;vWN=mat3(instanceMatrix)*vWN;
 #endif
 vWN=normalize(vWN);float wf=min(length(position)*.05,.7);transformed.x+=sin(uT*1.3+ip.x*.4+ip.z*.3)*.14*wf+sin(uT*3.1+ip.y*2.+ip.x)*.035;transformed.y+=sin(uT*1.9+ip.z*.7)*.08*wf;vW=ip.xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow,uGlow;uniform vec3 uSd,uSun;uniform sampler2D N;varying vec3 vWN;varying vec3 vW;`).replace("#include <alphatest_fragment>",`diffuseColor.a=clamp((diffuseColor.a-.42)*1.5+.5,0.,1.);float cd=distance(vW,cameraPosition);diffuseColor.a*=smoothstep(5.,15.,cd+fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5)*4.);
 #include <alphatest_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.4,.5,.1))),.2);
 float cn=texture2D(N,vW.xz*.075+vW.y*.06).r;diffuseColor.rgb*=.34+1.25*smoothstep(.3,.72,cn);
 float sn=uSnow*smoothstep(.1,.6,vWN.y*.45+texture2D(N,vW.xz*.55+vW.y*.35).r*1.9-1.12);diffuseColor.rgb*=1.-.45*uSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.),sn*.62);`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`vec3 vd=normalize(vW-cameraPosition);float tl=pow(max(dot(vd,uSd),0.),3.);outgoingLight+=diffuseColor.rgb*uSun*tl*.9;outgoingLight+=uGlow*diffuseColor.rgb*vec3(.1,.9,.75)*smoothstep(.62,.8,texture2D(N,vW.xz*.05+vW.y*.04).g)*1.6;
 #include <opaque_fragment>`)};var ii=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(e,t,i,s,r,o){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push((r%4+It(i,.006,.994))/4,(ft(r/4)+It(s,.006,.994))/3),this.c.push(o,o,o),this.p.length/3-1}card(e,t,i,s,r,o=1){let a=[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,1,0,0]].map(([l,u,h,c])=>{let f=e.clone().addScaledVector(t,l).addScaledVector(i,u),d=f.clone().sub(r);return d.y+=d.length()*.3,this.v(f,d.normalize(),h,c,s,o*It(.62+(f.y-r.y)*.17,.2,1.4))});this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}frond(e,t,i,s,r,o,a,l=5,u=1){let h;for(let c=0;c<=l;c++){let f=c/l,d=i*f*(1-.12*f),p=r*f-o*f*f,v=q(e.x+Ne(t)*d,e.y+p,e.z+k(t)*d),g=q(-k(t),0,Ne(t)),m=q(Ne(t)*(o*f*2-r)/i*.6,1,k(t)*(o*f*2-r)/i*.6).normalize(),y=s*.5,_=this.v(v.clone().addScaledVector(g,-y).add(q(0,-y*.38,0)),m.clone().addScaledVector(g,-.55).normalize(),f,0,a,u*(.6+.5*f)),x=this.v(v,m,f,.5,a,u*(.55+.5*f)),L=this.v(v.clone().addScaledVector(g,y).add(q(0,-y*.38,0)),m.clone().addScaledVector(g,.55).normalize(),f,1,a,u*(.6+.5*f));h&&this.i.push(h[0],_,h[1],_,x,h[1],h[1],x,h[2],x,L,h[2]),h=[_,x,L]}}geo(){let e=new St;for(let[t,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])e.setAttribute(t,new st(i,s));return e.setIndex(this.i),e}},vo=(n,e,t)=>{let i=n.attributes.position.count,s=je(e),r=new Float32Array(i*3),o=new Float32Array(i).fill(t);for(let a=0;a<i;a++)r.set([s.r,s.g,s.b],a*3);return n.setAttribute("color",new Pt(r,3)),n.setAttribute("ms",new Pt(o,1)),n.attributes.uv&&n.deleteAttribute("uv"),n};function Qt(n,e,t=8,i=7,s="#6b5a45",r=.6){let o=new Zr(n),a=o.computeFrenetFrames(t),l=[],u=[],h=[];for(let f=0;f<=t;f++){let d=f/t,p=o.getPoint(d),v=e(d);for(let g=0;g<=i;g++){let m=g/i*2*Z,y=a.normals[f].clone().multiplyScalar(Ne(m)).addScaledVector(a.binormals[f],k(m));if(u.push(y.x,y.y,y.z),l.push(p.x+y.x*v,p.y+y.y*v,p.z+y.z*v),f<t&&g<i){let _=f*(i+1)+g,x=_+i+1;h.push(_,_+1,x,_+1,x+1,x)}}}let c=new St;return c.setAttribute("position",new st(l,3)),c.setAttribute("normal",new st(u,3)),c.setIndex(h),vo(c,s,r)}var sr=(n,e,t,i)=>{let s=rn(n),r=new ii,o=[],a=(s()-.5)*3,l=(s()-.5)*2,u=q(a,e,l);o.push(Qt([q(0,-1,0),q(a*.1,e*.25,0),q(a*.8,e*.6,l*.5),u],f=>.2+.42*(1-f)+.55*dn(-f*16),9,8,"#8c7c68",.55));for(let f=0;f<4;f++){let d=f*1.7+s();o.push(Qt([q(Ne(d)*1.5,-.4,k(d)*1.5),q(Ne(d)*.7,.5,k(d)*.7),q(Ne(d)*.2,2.3,k(d)*.2)],p=>.2-.1*p,4,5,"#7d6c58",.8))}let h=q(a,e*.93,l),c=9;for(let f=0;f<c;f++){let d=f*2.4+s()*.6,p=f?i*(.55+s()*.55):0,v=q(a+Ne(d)*p,e+(f?-1.6+s()*3.4:2.2),l+k(d)*p);f&&o.push(Qt([q(a*.9,e*.74+s()*1.5,l*.8),q((a+v.x)/2,(e*.8+v.y)/2+.6,(l+v.z)/2),v],g=>.17-.12*g,3,4,"#7a6a56",.4));for(let g=0;g<5;g++){let m=2+s()*1.15,y=s()*Z,_=(s()-.5)*1.4;r.card(v.clone().add(q((s()-.5)*2.2,(s()-.5)*1.5,(s()-.5)*2.2)),q(Ne(y)*m,k(_)*m*.25,k(y)*m),q(-k(y)*k(_)*m*.8,Ne(_)*m*.8,Ne(y)*k(_)*m*.8),t,h,.78+s()*.4)}}if(t===0||t===7)for(let f=0;f<5;f++){let d=s()*6.3,p=i*s()*.8,v=2+s()*2.5;r.card(q(a+Ne(d)*p,e*.93-v,l+k(d)*p),q(Ne(d+1.2)*1.1,0,k(d+1.2)*1.1),q(0,v,0),3,q(0,e*.4,0),.75)}return[pi(o),r.geo()]},up=n=>{let e=rn(n),t=new ii,i=1.6+e()*1.5,s=7+e()*2;for(let r=0;r<15;r++)t.frond(q(i,s,0),r*2.4+e()*.4,3.9+e()*1.2,2.1,2.3-r/15*2.4,3.2+e()*1.1,1,5,.8+e()*.35);return[Qt([q(0,-1,0),q(i*.2,s*.4,0),q(i,s,0)],r=>.27-.1*r+.18*dn(-r*14),9,7,"#9a8463",.25),t.geo()]},hp=(n,e,t,i,s)=>{let r=rn(n),o=new ii;for(let a=0;a<t;a++)o.frond(q((r()-.5)*.7,-.1,(r()-.5)*.7),a*2.4+r()*.5,i*(.7+r()*.5),s*(.8+r()*.4),i*(.85+r()*.7),i*(.6+r()*.55),e,4,.75+r()*.45);return[null,o.geo()]},s_=n=>{let e=rn(n),t=new ii,i=q(0,.4,0);for(let s=0;s<9;s++){let r=e()*6.3,o=1.05+e()*.7,a=e()*Z;t.card(q(Ne(r)*e()*1.3,.8+e()*1.1,k(r)*e()*1.3),q(Ne(a)*o,0,k(a)*o),q(-k(a)*.3*o,o*.85,Ne(a)*.3*o),s%2?0:7,i,.8+e()*.35)}return[null,t.geo()]},Yh=(n=5,e=1)=>{let t=new ii;for(let i=0;i<3;i++){let s=i*1.05;t.card(q(0,.42*e,0),q(Ne(s)*.6*e,0,k(s)*.6*e),q(0,.5*e,0),n,q(0,-.6,0),1)}return[null,t.geo()]},fp=n=>{let e=rn(n),t=new ii,i=12+e()*4;for(let s=0;s<15;s++){let r=s/15,o=1.8+r*(i-1.6),a=4.1*(1-r)**.85+.5;for(let l=0;l<6;l++)t.frond(q(0,o,0),l*1.047+s*.6+e()*.3,a*(.85+e()*.3),a*.8,.15,a*.36,4,3,.65+r*.5)}return[Qt([q(0,-1,0),q(.1,i*.5,0),q(0,i+.4,0)],s=>.34*(1-s)+.04,6,7,"#6d5444",.2),t.geo()]},ls=(n,e,t,i)=>{let s=new tr(1,4),r=s.attributes.position,o=rn(n),a=[o()*9,o()*9,o()*9];for(let c=0;c<r.count;c++){let f=r.getX(c),d=r.getY(c),p=r.getZ(c),v=1+.2*k(f*2.3+a[0])*k(p*2.1+a[1])+.12*k(d*4+a[2]+f*3)+.05*k(f*9+p*7);r.setXYZ(c,f*v,d*v*e,p*v)}s.computeVertexNormals();let l=new Map,u=s.attributes.normal,h=c=>[r.getX(c),r.getY(c),r.getZ(c)].map(f=>f.toFixed(3)).join();for(let c=0;c<r.count;c++){let f=h(c),d=l.get(f)||q(0,0,0);d.add(q(u.getX(c),u.getY(c),u.getZ(c))),l.set(f,d)}for(let c=0;c<r.count;c++){let f=l.get(h(c)).clone().normalize();u.setXYZ(c,f.x,f.y,f.z)}return vo(s,t,i)},dp=n=>{let e=rn(n),t=[];for(let i=0;i<5;i++){let s=(e()-.5)*1.4,r=[q(s,1.45,-1.5)];for(let o=1;o<5;o++)s+=(e()-.5)*1.3,r.push(q(s,1.6-o*o*.13+e()*.2,-1.5+o*.8));t.push(Qt(r,o=>.15*(1-o)+.035,9,5,"#8a6a4c",.1))}return[pi(t),null]},Ii={treeA:sr(3,17,0,5),treeB:sr(8,13,7,4.2),treeC:sr(21,23,0,6),palm:up(4),palm2:up(9),ban:hp(2,2,9,3,1.25),fern:hp(6,6,12,1.7,.75),shrub:s_(7),tuft:Yh(),pine:fp(5),pine2:fp(12),root:dp(3),root2:dp(8),rock:[ls(4,.7,"#8b8479",.5),null],fall:sr(31,9,9,3.4),fall2:sr(37,11,9,4),saku:sr(41,6.5,8,3.5),saku2:sr(47,7.5,8,4),papy:Yh(11,1.5),redrock:[ls(9,.8,"#b5602f",0),null]};Ii.tuft=Yh();{let n=(e,t,i,s,r,o,a)=>{let l=rn(e),u=new ii,h=[Qt([q(0,-1,0),q(.3,t*.35,.1),q(-.2,t*.62,0)],c=>.34-.12*c+.5*dn(-c*14)*(a?2.2:1),8,8,o,a?.5:.05)];for(let c=0;c<6;c++){let f=c*1.05+l()*.4,d=i*(.5+l()*.5),p=q(Ne(f)*d,t*(r?.94+l()*.08:.78+l()*.3),k(f)*d);h.push(Qt([q(-.2,t*.55,0),q(p.x*.45,(t*.55+p.y)/2+.5,p.z*.45),p],v=>.15-.1*v,4,5,o,.05));for(let v=0;v<5;v++){let g=(r?1.7:1.5)+l()*.8,m=l()*Z,y=(l()-.5)*(r?.5:1.3);u.card(p.clone().add(q((l()-.5)*2.4,(l()-.5)*(r?.5:1.4),(l()-.5)*2.4)),q(Ne(m)*g,0,k(m)*g),r?q(-k(m)*g*.9,.35*g,Ne(m)*g*.9):q(-k(m)*k(y)*g*.7,Ne(y)*g*.75,Ne(m)*k(y)*g*.7),s,q(0,t*.8,0),.85+l()*.35)}if(a)for(let v=0;v<3;v++){let g=1.6+l()*2.4,m=l()*6;u.card(q(p.x+Ne(m)*1.2,p.y-g,p.z+k(m)*1.2),q(Ne(m)*.9,0,k(m)*.9),q(0,g,0),3,q(0,t*.4,0),.8)}}return[pi(h),u.geo()]};Ii.aca=n(5,6.5,4.2,7,1,"#7d6248"),Ii.aca2=n(15,8,5,7,1,"#6d5540"),Ii.gum=n(25,10,3.4,7,0,"#d9cfc0"),Ii.gum2=n(35,12,4,7,0,"#cfc2b0"),Ii.cyp=n(45,11,3.6,0,0,"#6d6258",1),Ii.cyp2=n(55,14,4.2,7,0,"#5d544c",1)}{let n=rn(77),e=new ii,t=[];for(let i=0;i<9;i++){let s=i*2.4,r=.25+n()*.9,o=Ne(s)*r,a=k(s)*r,l=6.5+n()*3.5,u=o*1.6+(n()-.5),h=a*1.6;t.push(Qt([q(o,-.5,a),q(o*1.1,l*.55,a*1.1),q(u,l,h)],c=>.085+.012*(k(c*60)>.8?1:0)-.03*c,14,6,i%2?"#93a84c":"#7d9a45",0));for(let c=0;c<6;c++){let f=l*(.5+c*.1),d=n()*6.3,p=.95+n()*.5;e.card(q(ot(o,u,f/l)+Ne(d)*.7,f-.2,ot(a,h,f/l)+k(d)*.7),q(Ne(d+1.5)*p,0,k(d+1.5)*p),q(0,p,0),10,q(o,l*.6,a),1)}}Ii.bam=[pi(t),e.geo()]}var Y=(n,e,t=[0,0,0],i=[0,0,0],s=[1,1,1])=>(n.applyMatrix4(new xt().compose(q(...t),new fi().setFromEuler(new On(...i)),q(...s))),vo(n,e,0)),de=(n,e,t)=>new vn(n,e,t),Je=(n,e,t,i=12)=>new fn(n,e,t,i),Zn=(n,e)=>Array.from({length:n},(t,i)=>e(i)).flat(),va=n=>(n.userData.keep=1,n),Ft=n=>va(pi(n)),xo=(n,e,t,i,s,r=.5)=>{let o=Math.atan2(t,e/2),a=Vl(t,e/2)+r;return[-1,1].map(l=>Y(de(n+r*2,.16,a),i,[0,s+t/2-r*.12,l*(e/4+r*.2)],[l*o,0,0]))},r_=(n,e)=>{let t=rn(n),i=7+t()*3,s=3+ft(t()*2),r=s*3.2+.8,o=[Y(de(i,r,6),e,[0,r/2-1,-3]),Y(de(i+.5,.4,6.5),"#e6dcc8",[0,r-.9,-3]),Y(de(i+.2,.9,.3),"#d5cbb8",[0,-.2,.05]),...xo(i,6.4,1.6,"#b5613c",r-.8,.4).map(l=>l.translate(0,0,-3))],a=ft(i/1.75);for(let l=0;l<s;l++)for(let u=0;u<a;u++){let h=(u-(a-1)/2)*1.7,c=l*3.2+1.2,f=l===1&&He(h)<2;if(l===0&&u===ft(a/2)){o.push(Y(de(1.3,2.3,.14),"#4a2f1f",[h,.9,.03]),Y(Je(.65,.65,.14,18),"#4a2f1f",[h,2.05,.03],[Z/2,0,0]),Y(Je(.82,.82,.08,18),"#efe6d4",[h,2.05,.02],[Z/2,0,0]));continue}if(o.push(Y(de(1.02,1.75,.1),"#efe6d4",[h,c,.03]),Y(Je(.51,.51,.1,16),"#efe6d4",[h,c+.87,.03],[Z/2,0,0]),Y(de(.74,1.6,.12),"#25343f",[h,c,.05]),Y(Je(.37,.37,.12,16),"#25343f",[h,c+.8,.05],[Z/2,0,0]),Y(de(1.15,.12,.3),"#efe6d4",[h,c-.92,.12])),!f&&l)for(let d of[-1,1])o.push(Y(de(.4,1.55,.07),["#3f6b52","#4a6a7d","#7d4a3a"][n%3],[h+d*.76,c,.09]));f&&o.push(Y(de(1.7,.14,.85),"#e6dcc8",[h,c-1,.4]),...Zn(5,d=>Y(Je(.045,.045,.7,6),"#efe6d4",[h-.7+d*.35,c-.62,.76])),Y(de(1.7,.09,.12),"#efe6d4",[h,c-.25,.76]))}return Ft(o)},Lp=(n,e,t)=>{let i=[Y(Je(3,3.3,1,8),"#a69c8c",[0,0,0])];for(let s=0;s<n;s++){let r=2.3-s*.27,o=.5+s*2.5;i.push(Y(Je(r,r,1.9,8),e,[0,o+.95,0]),Y(Je(r*.75,r*1.75,.75,8),t,[0,o+2.2,0]),Y(Je(r*1.75,r*1.72,.1,8),"#d9b45a",[0,o+1.8,0]),...Zn(8,a=>Y(de(.55,1.1,.1),"#2a1f1a",[k(a*Z/4+Z/8)*r*.93,o+.85,Ne(a*Z/4+Z/8)*r*.93],[0,a*Z/4+Z/8,0])))}return i.push(Y(Je(.05,.22,2.2,8),"#d9b45a",[0,n*2.5+1.7,0])),Ft(i)},Dp=(n,e)=>Ft([-1,1].flatMap(t=>[Y(Je(.34,.42,e+3,14),"#d23f22",[t*n,e/2-1.5,0],[0,0,t*.03]),Y(Je(.5,.55,.8,14),"#2a2522",[t*n*1.03,.15,0])]).concat([Y(de(n*2+1.6,.42,.44),"#d23f22",[0,e*.8,0]),Y(de(n*2+3.4,.5,.7),"#d23f22",[0,e,0]),Y(de(n*2+4,.26,.95),"#2a2522",[0,e+.36,0]),Y(de(.7,e*.17,.2),"#e0b84a",[0,e*.9,0])],[-1,1].map(t=>Y(de(1.7,.26,.95),"#2a2522",[t*(n+2.6),e+.55,0],[0,0,t*.24])))),Up=(n,e,t,i)=>{let s=[],r=[];for(let c=0;c<=26;c++){let f=c/26*2-1,d=e*(1-He(f)**3.2),p=He(f)**5*t*1.7;for(let v=0;v<=10;v++){let g=(v/10-.5)*Z;s.push(f*n,p+t*.55-Ne(g)**.7*t,k(g)*d)}if(c<26)for(let v=0;v<10;v++){let g=c*11+v,m=g+10+1;r.push(g,m,g+1,g+1,m,m+1)}}let l=s.length/3;for(let c=0;c<=26;c++){let f=c/26*2-1,d=e*(1-He(f)**3.2)*.93,p=He(f)**5*t*1.7;if(s.push(f*n,p+t*.35,-d,f*n,p+t*.35,d),c<26){let v=l+c*2;r.push(v,v+1,v+2,v+1,v+3,v+2)}}let u=new St;u.setAttribute("position",new st(s,3)),u.setIndex(r.concat(r.slice().reverse()));let h=new St;return h.setAttribute("position",u.attributes.position),h.setIndex(r),h.computeVertexNormals(),vo(h,i,0)},o_=Ft([Up(1,.27,.5,"#15161c"),Y(de(.22,.2,.4),"#a32630",[-.05,.3,0]),Y(de(.06,.5,.4),"#a32630",[.07,.45,0]),Y(de(.02,.75,.07),"#cfd4dc",[-.985,.95,0],[0,0,.12]),Y(de(.05,.1,.3),"#d9b45a",[-.4,.33,0]),Y(de(.05,.1,.3),"#d9b45a",[.5,.33,0])]),a_=Ft([Y(de(5,2.8,4),"#a8322a",[0,1.2,0]),...xo(5,4,1.8,"#3d4248",2.55,.5),...[-1.4,1.4].flatMap(n=>[Y(de(1,1,.1),"#f4f1ea",[n,1.5,2.02]),Y(de(.78,.78,.12),"#ffd27a",[n,1.5,2.03])]),Y(de(.95,1.9,.1),"#f4f1ea",[0,.8,2.02]),Y(de(.75,1.7,.12),"#3c2a22",[0,.75,2.03]),...[-1,1].flatMap(n=>[-1,1].map(e=>Y(de(.16,2.8,.16),"#f4f1ea",[n*2.5,1.2,e*2]))),Y(de(.6,1.6,.6),"#6d6a66",[1.4,4.1,-.6]),...[-2,0,2].map(n=>Y(Je(.14,.14,2.4,7),"#5a4634",[n,-1,2.4])),Y(de(5.4,.14,1.4),"#7d6448",[0,-.1,2.6])]),l_=Ft(Zn(6,n=>[Y(de(.16,1.5,.16),"#f6f4ee",[n*2-5,.7,0])]).concat([.45,.85,1.25].map(n=>Y(de(10.2,.16,.06),"#f6f4ee",[0,n,.08])))),c_=Ft([Y(Je(.75,1.1,11,4),"#d6a86c",[0,5.3,0],[0,Z/4,0]),Y(Je(0,.75,1.5,4),"#f0cc72",[0,11.5,0],[0,Z/4,0]),Y(de(2.6,1,2.6),"#c4965c",[0,.1,0]),...Zn(9,n=>Y(de(.5-n%3*.12,.22,.06),"#8a6238",[(n%2-.5)*.35,2+n*.9,.98-n*.035]))]),u_=Ft([...Zn(6,n=>[Y(Je(.62,.72,6.2,16),"#d8b07a",[n*2.4-6,3.1,0]),Y(Je(1.05,.6,.9,16),"#c99a5c",[n*2.4-6,6.5,0]),Y(de(1.9,.35,1.9),"#d8b07a",[n*2.4-6,7.1,0])]),Y(de(14.6,1.1,2.1),"#d2a870",[0,7.8,0]),Y(de(15.4,.35,2.5),"#e2bd86",[0,8.5,0]),Y(de(15.4,.7,5),"#c4965c",[0,-.1,0]),...Zn(14,n=>Y(de(.45,.55,.08),n%2?"#4f7f9a":"#b5502e",[n-6.5,7.8,1.07]))]),h_=Ft([Y(Je(.42,.5,.3,6),"#8d8a80",[0,.05,0]),Y(Je(.17,.2,1.1,8),"#8d8a80",[0,.7,0]),Y(Je(.45,.3,.22,6),"#8d8a80",[0,1.32,0]),Y(Je(.28,.28,.42,6),"#ffd890",[0,1.62,0]),Y(Je(.08,.62,.4,6),"#77746a",[0,2,0])]),f_=(()=>{let n=[];for(let i=0;i<22;i++){let s=(i+.5)/22*2-1,r=s*17,o=1.2+6.4*(1-s*s),a=Math.atan(-12.8*s/17);n.push(Y(de(34/22+.25,.75,4.6),"#d9cdb8",[r,o,0],[0,0,a]));for(let u of[-1,1]){n.push(Y(de(34/22+.25,.16,.3),"#efe6d4",[r,o+1.45,u*2.15],[0,0,a]));for(let h of[-.4,.05])n.push(Y(Je(.09,.12,.95,7),"#efe6d4",[r+h,o+.88-12.8*s/17/17*h*17,u*2.15]))}let l=o+2;He(s)>.8&&n.push(Y(de(34/22+.05,l,4.4),"#c9bba4",[r,o-l/2,0]))}return Ft(n)})(),d_=Ft([Y(de(3.6,24,3.6),"#b5684a",[0,11,0]),Y(de(4.2,.6,4.2),"#efe6d4",[0,23.2,0]),Y(de(3.8,3.6,3.8),"#e6dcc8",[0,25.2,0]),...[0,1,2,3].flatMap(n=>[-1,0,1].map(e=>Y(de(.6,2.2,.1),"#3a332d",[n%2?(n-2)*1.92:e,25.2,n%2?e:(n-1)*1.92],[0,n%2?Z/2:0,0]))),Y(Je(0,2.8,6,4),"#6f9a86",[0,30,0],[0,Z/4,0]),Y(Je(.06,.06,1.6,6),"#e0b84a",[0,33.5,0])]),p_=["#d9a066","#c9705a","#e6cfa0","#b85a4a","#e0b884","#cfd0bd"].map((n,e)=>r_(e+3,n)),m_=Lp(5,"#b8432f","#3f4a4a"),g_=Lp(7,"#a8583a","#3f5a4a"),v_=Dp(2.2,4.6),x_=Dp(15,10.5),y_=(n,e)=>{let t=rn(n),i=8.6,s=3,r=10.4,o=[Y(de(i,r,6),e,[0,r/2-1,-3]),Y(de(i+.2,.5,6.2),"#e9e2d2",[0,2.5,-3]),Y(de(i+.4,.4,6.4),"#e9e2d2",[0,r-.95,-3]),...xo(i,6,1.9,"#4a4a52",r-.8,.2).map(a=>a.translate(0,0,-3))];for(let a of[-3,3])o.push(Y(de(.9,2.4,1.1),e,[a,r+1,-3]),...[-.2,.2].map(l=>Y(Je(.12,.15,.6,8),"#b5653c",[a+l,r+2.4,-3])));for(let a=0;a<s;a++)for(let l=0;l<4;l++){let u=(l-1.5)*2.05,h=a*3.1+1.15;if(!a&&l===n%4){o.push(Y(de(1.25,2.5,.12),"#efe9dc",[u,.9,.03]),Y(de(1,2.3,.14),["#1f3f6d","#7d1f26","#1f4a34","#17181d"][n%4],[u,.85,.05]));continue}o.push(Y(de(1.15,1.9,.1),"#f3eee2",[u,h,.03]),Y(de(.92,1.68,.12),t()<.35?"#ffd98a":"#2b3844",[u,h,.05]),Y(de(.06,1.68,.15),"#f3eee2",[u,h,.05]),Y(de(.92,.06,.15),"#f3eee2",[u,h,.05]))}return Ft(o)},__=["#9a4a3a","#b5653f","#d9c9a4","#8a3f38","#c9a478"].map((n,e)=>y_(e+2,n)),b_=Ft([Y(de(4.4,26,4.4),"#d9b880",[0,12,0]),...[-1,1].flatMap(n=>[-1,1].map(e=>Y(de(.6,27,.6),"#c9a468",[n*2.1,12.5,e*2.1]))),...Zn(9,n=>[Y(de(4.7,.18,4.7),"#c9a468",[0,1+n*2.4,0])]),Y(de(5.2,5,5.2),"#e0c48e",[0,27,0]),...[0,1,2,3].flatMap(n=>{let e=Ne(n*Z/2),t=k(n*Z/2),i=(r,o,a)=>(o.rotateX(Z/2),o.rotateY(n*Z/2),Y(o,a,[t*r,27,e*r])),s=(r,o)=>{let a=de(.16,r,.06);return a.translate(0,r/2,0),a.rotateZ(o),a.rotateY(n*Z/2),Y(a,"#1b1b20",[t*2.78,27,e*2.78])};return[i(2.62,Je(2.15,2.15,.1,30),"#2f3a4a"),i(2.68,Je(1.9,1.9,.1,30),"#fbf6e4"),s(1.5,-.5),s(1.05,1.7)]}),Y(Je(.2,3.6,5,4),"#4f6a5c",[0,32,0],[0,Z/4,0]),Y(Je(.05,.2,2.4,6),"#e0b84a",[0,35.6,0])]),M_=Ft([...[-1,1].flatMap(n=>[Y(de(3.6,20,5),"#cbbf9f",[n*15.6,8,0]),...[-1,1].flatMap(e=>[-1,1].map(t=>Y(Je(.5,.55,21,8),"#d9cdb0",[n*15.6+e*1.8,8.6,t*2.5]))),...[-1,1].flatMap(e=>[-1,1].map(t=>Y(Je(0,.7,2.6,8),"#5d7088",[n*15.6+e*1.8,20.3,t*2.5]))),Y(Je(0,2.7,5,4),"#5d7088",[n*15.6,20.4,0],[0,Z/4,0]),...[7,11,15].map(e=>Y(de(1.3,2,5.2),"#3a4552",[n*15.6,e,0]))]),Y(de(29,.9,4.4),"#6f9dc4",[0,8.6,0]),Y(de(29,.25,4.7),"#f3f0e6",[0,9.2,0]),...[-1,1].flatMap(n=>[Y(de(28,.5,.4),"#4f86b8",[0,15.6,n*1.4]),Y(de(28,.5,.4),"#4f86b8",[0,17.2,n*1.4]),...Zn(14,e=>Y(de(.16,2.1,.2),"#f3f0e6",[e*2-13,16.4,n*1.4],[0,0,e%2?.7:-.7]))])]),S_=Ft([Y(de(1.1,2.5,1.1),"#c8202a",[0,1.2,0]),Y(de(1.25,.3,1.25),"#a8161f",[0,2.6,0]),...[0,1,2,3].map(n=>Y(de(.78,1.75,.06),"#dfeaf0",[k(n*Z/2)*.56,1.25,Ne(n*Z/2)*.56],[0,n*Z/2,0])),...[0,1,2,3].flatMap(n=>[-.4,0,.4].map(e=>Y(de(.8,.06,.08),"#c8202a",[k(n*Z/2)*.57,1.25+e,Ne(n*Z/2)*.57],[0,n*Z/2,0])))]),w_=(()=>{let n=[],e="#b9b09c",t="#5a6f8f",i=(s,r,o,a)=>{n.push(Y(Je(o,o*1.06,a,14),e,[s,a/2-1,r]),Y(Je(o*1.18,o,.7,14),"#a89f8a",[s,a-1,r]),Y(Je(0,o*1.35,o*2.6,14),t,[s,a+o*1.3-.6,r]),Y(Je(.05,.05,1.8,5),"#6d5a3c",[s,a+o*2.6,r]),Y(de(1.1,.55,.05),"#d8322e",[s+.55,a+o*2.6+.6,r]));for(let l=0;l<4;l++)n.push(Y(de(.4,1,.2),"#2f3036",[s+k(l*1.57)*o*1.02,a*.6,r+Ne(l*1.57)*o*1.02],[0,l*1.57,0]))};n.push(Y(de(11,8,8),e,[0,3,0]),...xo(11,8,3.4,t,7,.4)),i(-6,3.6,1.7,12),i(6,3.6,1.7,12),i(-6,-3.6,1.7,14),i(6,-3.6,2.1,18),i(0,0,2.2,16);for(let s of[-3,-1,1,3])for(let r of[2,5])n.push(Y(de(.7,1.3,.12),"#ffd98a",[s,r,4.05]));return n.push(Y(de(2,3,.2),"#5a3a24",[0,.6,4.1])),Ft(n)})(),E_=Ft([Y(de(5.4,3.2,4.4),"#f3ead6",[0,1.2,0]),Y(de(5.8,2.6,4.8),"#f3ead6",[0,4.1,0]),...xo(5.8,4.8,3,"#a34b34",5.3,.5),...[-2.8,-.95,.95,2.8].map(n=>Y(de(.22,5.8,.1),"#5a3a26",[n,2.6,2.42])),...[-.3,2.75,5.3].map(n=>Y(de(5.9,.24,.1),"#5a3a26",[0,n,2.44])),...[-1.9,1.9].flatMap(n=>[Y(de(.2,3,.08),"#5a3a26",[n,4.05,2.43],[0,0,.55]),Y(de(1,1.1,.12),"#2b3844",[n,1.5,2.24]),Y(de(1.2,.3,.4),"#d8405a",[n,.75,2.4])]),Y(de(1.1,2.2,.14),"#6d3f24",[0,.8,2.24]),Y(de(.9,1,.14),"#ffd98a",[0,4.1,2.46])]),T_=Ft([Y(Je(3.4,3.8,.9,4),"#f2f0ea",[0,.2,0],[0,Z/4,0]),Y(new Me(2.4,24,14,0,6.3,0,1.6),"#f7f5ef",[0,.6,0]),Y(de(1.5,1.3,1.5),"#e8b43a",[0,3.4,0]),...Zn(9,n=>Y(Je(.62-n*.055,.68-n*.055,.24,14),"#e8b43a",[0,4.2+n*.26,0])),Y(Je(0,.3,.8,8),"#e8b43a",[0,6.9,0]),...[-1,1].map(n=>Y(de(.34,.14,.05),"#23304a",[n*.32,3.5,.77]))]),A_=(()=>{let n=[],e=["#2f6fd0","#f4f4f0","#d8322e","#2f9a4a","#f2c22e"];for(let t of[-1,1])n.push(Y(Je(.13,.17,12,7),"#6d5540",[t*15.5,3,0]));for(let t=0;t<2;t++)for(let i=0;i<34;i++){let s=(i+.5)/34*2-1,r=s*15.5,o=(t?7.4:8.9)-(1-s*s)*(t?1.7:1.4);n.push(Y(de(.7,.72,.04),e[i%5],[r,o-.4,t*.7],[.2*k(i*2),0,-s*.18]),Y(de(.95,.03,.03),"#efe9dc",[r,o,t*.7],[0,0,s*.16]))}return Ft(n)})(),R_=Ft([Y(de(4.6,2.8,3.6),"#5d5046",[0,2,0]),...xo(4.6,3.6,1.8,"#3a3634",3.4,.5),...[-1,1].flatMap(n=>[Y(de(.9,1.1,.1),"#ffb03a",[n*1.4,2.2,1.82]),Y(de(.08,1.1,.13),"#3a3028",[n*1.4,2.2,1.83])]),Y(de(.95,2,.1),"#33291f",[0,1.6,1.82]),...[-2,2].flatMap(n=>[-1.5,1.5].map(e=>Y(Je(.14,.14,3.4,7),"#4a3d32",[n,-.6,e]))),Y(de(5.6,.16,1.6),"#5a4c3e",[0,.55,2.4])]),C_=Ft([...Zn(8,n=>{let e=new Me(.42,12,10);return e.scale(.62,1,1),Y(e,"#ff7a1a",[k(n*Z/4)*.2,.38,Ne(n*Z/4)*.2],[0,n*Z/4,0])}),Y(Je(.05,.09,.3,6),"#4a6a2a",[0,.86,0],[0,0,.2]),...[-1,1].map(n=>Y(Je(.11,.11,.06,3),"#ffe36a",[n*.19,.48,.58],[Z/2,0,Z])),Y(de(.42,.1,.06),"#ffe36a",[0,.24,.58])]),P_=(()=>{let n=new Rs([[0,2.1],[.3,2.05],[.56,1.8],[.66,1.4],[.68,.8],[.78,.2],[.86,0]].map(t=>new fe(...t)).reverse(),28),e=n.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)<.3&&e.setY(t,e.getY(t)+.2*k(Math.atan2(e.getX(t),e.getZ(t))*6));return n.computeVertexNormals(),Ft([Y(n,"#eef2ff"),...[-1,1].map(t=>{let i=new Me(.1,12,10);return i.scale(1,1.5,.5),Y(i,"#1b1b2a",[t*.22,1.62,.53])}),Y(new Me(.1,12,10),"#1b1b2a",[0,1.28,.62])])})(),I_=Ft([Y(Je(4,4.3,1,28),"#cfd6de",[0,.2,0]),Y(new Me(3.7,28,14,0,6.3,0,1.57),"#8fd8ea",[0,.6,0]),...Zn(6,n=>{let e=new Kt(3.74,.09,6,22,Z);return e.rotateY(n*Z/6),Y(e,"#eef2f6",[0,.6,0])}),Y(Je(1.3,1.3,2.4,16),"#cfd6de",[0,.7,4.2],[Z/2,0,0]),Y(Je(1,1,.1,16),"#ffb45e",[0,.7,5.45],[Z/2,0,0]),Y(Je(.08,.08,3,6),"#eef2f6",[0,5.6,0]),Y(new Me(.22,10,8),"#ff4a3a",[0,7.1,0])]),L_=Ft(Zn(6,n=>Y(new Xt(.45-n*.03,2.8-n*.25,6),n%2?"#b48cff":"#6fe0ff",[k(n*1.1)*.75,1-n*.06,Ne(n*1.1)*.75],[Ne(n*1.1)*.45,0,-k(n*1.1)*.45]))),D_=Ft([Up(1,.27,.12,"#1f4a34"),Y(de(1.25,.5,.36),"#c8202a",[.05,.55,0]),Y(de(1.32,.06,.42),"#f3eee2",[.05,.82,0]),...[-1,1].flatMap(n=>[-.4,-.13,.14,.41].map(e=>Y(de(.13,.22,.02),"#ffd98a",[.05+e,.58,n*.185]))),Y(Je(.03,.035,.36,8),"#1b1c22",[-.35,.98,0])]),U_=Ft([Y(Je(.75,.6,.7,18),"#d8322e",[0,.1,0]),Y(Je(.5,.68,.9,18),"#f3f0e6",[0,.9,0]),Y(Je(.2,.45,.9,18),"#d8322e",[0,1.75,0]),Y(new Me(.2,12,10),"#ffd23f",[0,2.35,0])]),Jn=n=>{let e=window.MODELS[n],t=(o,a)=>new a(Uint8Array.from(atob(o),l=>l.charCodeAt(0)).buffer),i=new St,s=t(e.c,Uint8Array),r=new Float32Array(s.length);for(let o=0;o<s.length;o+=3)Nl.setRGB(s[o]/255,s[o+1]/255,s[o+2]/255,bn),r.set([Nl.r*1.25,Nl.g*1.25,Nl.b*1.25],o);return i.setAttribute("position",new Pt(Float32Array.from(t(e.p,Int16Array),o=>o/32767*e.s),3)),i.setAttribute("normal",new Pt(t(e.r,Int8Array),3,!0)),i.setAttribute("color",new Pt(r,3)),i.setAttribute("ms",new Pt(new Float32Array(e.n),1)),i.setIndex(new Pt(t(e.i,Uint16Array),1)),va(i)},Nl=new $e,N_=Jn("sauro"),F_=Jn("horse"),B_=Jn("panda"),O_=Jn("elephant"),k_=Jn("roo"),In=n=>(n.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),n),Un=(()=>{let n=new dt,e=(t,i,s)=>{let r=new Re(Jn(t),t==="rexBody"?t_:yi);return r.position.set(...i),s.add(r),r};return n.b=new dt,n.add(n.b),e("rexBody",[0,0,0],n.b),n.head=e("rexHead",[0,5.15,-3],n.b),n.jaw=e("rexJaw",[0,-.25,-.05],n.head),n.legs=[1,-1].map(t=>{let i=new dt;i.scale.x=t,n.b.add(i);let s=e("rexThigh",[.65,3.2,.6],i),r=e("rexShin",[.07,-1.35,-.95],s),o=e("rexFoot",[0,-1,.9],r);return{t:s,k:r,f:o}}),n.visible=!1,bt.add(In(n)),n})();function z_(n,e,t,i){let s=n*8.5;Un.legs.forEach((r,o)=>{let a=s+o*Z,l=k(a)*.75*e;r.t.rotation.x=l-.05,r.k.rotation.x=(-.35+.6*Ne(a))*e*.9,r.f.rotation.x=-r.t.rotation.x*.6-r.k.rotation.x*.7}),Un.b.position.y=He(k(s))*.22*e,Un.b.rotation.x=-.08*e-t*.42+i*.12,Un.b.rotation.z=k(s)*.03*e,Un.head.rotation.x=t*-.25+i*.4+k(s*2)*.04*e,Un.head.rotation.y=k(n*2)*.12*(1-t),Un.jaw.rotation.x=-Qe(i*.75,t>.5?.7:t*.2,.1+.06*k(n*9))}var Cn=(()=>{let n=new dt;return n.b=new dt,n.add(n.b),n.b.add(new Re(Jn("yeti"),yi)),n.a=[1,-1].map(e=>{let t=new dt;return t.position.set(e*1.05,3.5,-.05),t.scale.x=e,t.add(new Re(Jn("yetiArm"),yi)),n.b.add(t),t}),n.ball=new Re(va(vo(new tr(.85,3),"#f4f8ff",0)),yi),bt.add(n.ball),n.ball.castShadow=!0,n.ball.visible=!1,n.visible=!1,bt.add(In(n)),n})(),zn=(()=>{let n=new dt,e=new Ti({color:"#aab4c4",metalness:.85,roughness:.22}),t=new Cs({color:"#7dffd0",roughness:.08,transparent:!0,opacity:.55,emissive:"#1f9a70",emissiveIntensity:.5});n.add(new Re(new Rs([[0,-.7],[1.4,-.6],[3.1,0],[3.2,.12],[1.6,.62],[0,.7]].map(r=>new fe(...r)),40),e));let i=new Re(new Me(1.35,28,16,0,6.3,0,1.6),t);i.position.y=.5,n.add(i);let s=new Re(new Me(.55,18,14),new Ti({color:"#6fd84a",roughness:.5}));s.position.y=.9,s.scale.set(1,1.2,1),n.add(s);for(let r of[-1,1]){let o=new Re(new Me(.17,12,10),new Ti({color:"#101018",roughness:.1}));o.position.set(r*.22,1,.42),o.scale.set(1,1.4,.7),n.add(o)}return n.li=Array.from({length:10},(r,o)=>{let a=new Re(new Me(.17,10,8),new kn({color:"#fff"}));return a.position.set(k(o*.628)*2.75,-.12,Ne(o*.628)*2.75),n.add(a),a}),n.beam=new Re(new fn(.7,2.3,1,28,1,!0),new kn({color:"#7dffb0",transparent:!0,opacity:.45,side:qt,depthWrite:!1,blending:ws})),n.beam.layers.set(1),bt.add(n.beam),n.beam.visible=!1,n.visible=!1,bt.add(In(n)),n})(),pp=G_("#7a2f6a"),H_=(()=>{let n=Qt([q(0,-3,0),q(0,1,0),q(0,5,0),q(0,9.4,0)],i=>.95-.86*i,34,14,"#8a3a78",0),e=n.attributes.position,t=n.attributes.color;for(let i=0;i<e.count;i++)if(e.getZ(i)>.1*(1-e.getY(i)/10)){let s=He(k(e.getY(i)*3.4))>.55?1:.72;t.setXYZ(i,.86*s,.52*s,.66*s)}return va(n)})();function G_(){return Ni({bump:".2",p:{roughness:.35}})}var mp=[0,1,2].map(n=>{let e=pp.clone();e.onBeforeCompile=i=>{pp.onBeforeCompile(i),i.uniforms.cu=e.cu,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 cu;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float h=max(0.,position.y);float a=cu.x*h*.115+sin(uT*2.2+h*.45+cu.z)*.05*h*.4;float r=h;transformed.y=position.y<0.?position.y:sin(min(1.5,1.5708-min(a,1.45)))*r+position.z*sin(a)*.0;transformed.z=position.z*cos(a)+ (position.y<0.?0.:sin(a)*r)*cu.y;}`)},e.customProgramCacheKey=()=>"kr",e.cu={value:q(0,1,n*2)};let t=new Re(H_,e);return t.frustumCulled=!1,t.visible=!1,bt.add(In(t)),t}),ei=30,rr=[-6,-3.5,-1.6,-.6,-.15,.25,.7,1.2,1.9,3,3.8,4.7,6.2,7.4,8.6,10,12,13.8,15.6,17.4,19.5,23,28,35,46,62],Ls=new Map,mr=new xt,ql=new fi,Np=new On,Ih=q(0,0,0),qh=q(1,1,1),or=new $e,Lh=(n,e)=>q(tt(n)+e,jo(n,e)+kl(n),-n);function V_(n,e,t,i){if(!t.length)return;let[s,r]=Ii[e];for(let[o,a]of[[s,e==="rock"?cf:pr],[r,co]])if(o){let l=new As(o,a,t.length);t.forEach((u,h)=>{l.setMatrixAt(h,mr.compose(u.p,ql.setFromEuler(Np.set(u.tx||0,u.r,u.tz||0)),typeof u.s=="number"?qh.setScalar(u.s):u.s)),a===co&&l.setColorAt(h,u.c)}),l.computeBoundingSphere(),i||(l.castShadow=!0,l.receiveShadow=a!==co),i&&l.layers.set(1),n.add(l)}}function W_(n){let e=n*ei,t=rn(n*9973+7),i=new dt,s=ga(e+ei/2);for(let p of[-1,1]){let v=[],g=[],m=[],y=[],_=Vh(e+15,20,20)?60:24,x=rr.length;for(let C=0;C<=_;C++){let S=e+C*ei/_,b=Sn(S),[I,W,F]=fa(S),B=Ko(S,p);for(let $=0;$<x;$++){let X=p*(b-B+rr[$]),U=Lh(S,X);v.push(U.x,U.y,U.z),or.copy(I.mud).lerp(W.mud,F);let te=I.band&&F<.5?1:0;if(te){let ce=(U.y-kl(S))*.55+k(S*.05)*.6,ye=k(ce*2.1)*.5+k(ce*5.3+1)*.3;or.offsetHSL(ye*.018,ye*.1,ye*.09)}if(rr[$]>3&&!te&&!["desert","venice","autumn","london","savanna","outback","himalaya","mars"].includes(I.set)&&or.multiplyScalar(.72),g.push(or.r,or.g,or.b),m.push(rr[$]<.9?.02:(rr[$]<2?.55:1.3)*(I.set==="desert"?rr[$]<4?1:0:["canyon","venice","london","mars"].includes(I.set)?0:I.set==="outback"?.4:1)),C<_&&$<x-1){let ce=C*x+$,ye=ce+x;p>0?y.push(ce,ce+1,ye,ye,ce+1,ye+1):y.push(ce,ye,ce+1,ye,ye+1,ce+1)}}}let L=new St;L.setAttribute("position",new st(v,3)),L.setAttribute("color",new st(g,3)),L.setAttribute("ms",new st(m,1)),L.setIndex(y),L.computeVertexNormals();let A=L.attributes.normal;for(let C of[0,_])for(let S=0;S<x;S++){let b=e+C*ei/_,I=p*(Sn(b)-Ko(b,p)+rr[S]),W=.2,F=-(jo(b,I+W)-jo(b,I-W))/(2*W),B=(jo(b+W,I)+kl(b+W)-jo(b-W,I)-kl(b-W))/(2*W),$=Vl(F,1,B);A.setXYZ(C*x+S,F/$,1/$,B/$)}let P=new Re(L,cf);P.receiveShadow=!0,i.add(P)}let r=(p,v,g,m,y,_,x={})=>{let L=[];v=ft(v)+(t()<v%1?1:0);for(let A=0;A<v;A++){let P=e+t()*ei,C=t()<.5?-1:1,S=C*(Sn(P)-Ko(P,C)+ot(g,m,t()**(x.pw||1.4))),[b,I,W]=fa(P),F=Lh(P,S);F.y+=x.dy||0;let B=t();L.push({p:F,r:x.face?(C>0?-Z/2:Z/2)+(t()-.5)*.8:t()*6.28,s:ot(y,_,t()),tx:x.tilt?(t()-.5)*.14:0,tz:x.lean?C*x.lean*t():x.tilt?(t()-.5)*.14:0,c:or.copy(b.leaf[0]).lerp(b.leaf[1],B).lerp(go.tc.copy(I.leaf[0]).lerp(I.leaf[1],B),W).multiplyScalar(1.45+t()*.75).clone()})}V_(i,p,L,x.lay)},o=ha?.75:1,a=pt[s],l=a.set,u=!Vh(e+15,34,30),h=(p,v,g,m,y,_=1,x=0,L)=>{let A=new Re(p,v),P=Lh(g,m);return A.position.set(P.x,P.y+x,P.z),A.rotation.y=y,A.scale.setScalar(_),A.castShadow=A.receiveShadow=!0,L&&(A.userData.sway=[y,L]),i.add(A),A},c=p=>p[ft(t()*p.length)],f=n%2?-1:1,d=(p,v,g)=>v*(Sn(p)-Ko(p,v)+g);if(l==="himalaya")r("pine",4*o,4,22,.6,1,{tilt:1}),r("pine2",4*o,4,26,.6,1.1,{tilt:1}),r("rock",14,-1,14,.4,2.4),r("shrub",5*o,2,12,.5,.9),r("tuft",22*o,.9,8,.5,1,{lay:1});else if(a.snow>.5)r("pine",9*o,4,30,.7,1.25,{tilt:1}),r("pine2",9*o,3.5,34,.75,1.3,{tilt:1}),r("rock",9,-1,8,.4,1.8),r("tuft",26*o,.9,8,.6,1.2,{lay:1}),r("shrub",5*o,3,14,.6,1);else if(l==="desert")r("palm",4.5*o,2,13,.9,1.5,{lean:.15}),r("palm2",4.5*o,2,15,.9,1.4,{lean:.15}),r("papy",34*o,-.3,2.4,.8,1.5,{lay:1,pw:1}),r("tuft",30*o,.8,4,.5,1.1,{lay:1}),r("fern",5*o,1.5,6,.6,1),r("redrock",3,1,20,.3,1.2);else if(l==="autumn")r("fall",6*o,2.5,7.5,.75,1.1,{tilt:1}),r("fall2",9*o,24,44,.9,1.4,{tilt:1}),r("fall",5*o,13,17,.6,.9,{tilt:1}),r("shrub",9*o,1.6,8,.6,1.1),r("tuft",58*o,.75,8,.6,1.3,{lay:1}),r("rock",7,-.8,9,.3,1.3);else if(l==="canyon")r("shrub",5*o,1,7,.35,.75),r("papy",12*o,.6,3,.5,.9,{lay:1}),r("tuft",16*o,.7,6,.5,.9,{lay:1}),r("redrock",9,-1,8,.4,1.9);else if(l==="sakura")r("saku",9*o,2.2,14,.85,1.4,{tilt:1,lean:.14}),r("saku2",7*o,3,26,.9,1.5,{tilt:1}),r("pine2",3*o,16,40,.8,1.2),r("shrub",8*o,1.6,14,.6,1.1),r("tuft",56*o,.75,9,.6,1.2,{lay:1}),r("rock",5,-.8,5,.3,1.2);else if(l==="karst")r("bam",12*o,1.8,18,.8,1.4,{lean:.12}),r("treeB",4*o,8,34,.6,1),r("ban",5*o,1.6,9,.6,1.1),r("fern",14*o,1.1,9,.6,1.1),r("tuft",54*o,.75,9,.6,1.3,{lay:1}),r("rock",5,-.8,6,.4,1.5);else if(l==="savanna")r("aca",5*o,2.5,22,.8,1.4,{tilt:1}),r("aca2",4*o,8,40,.8,1.3,{tilt:1}),r("shrub",6*o,1.6,20,.5,1),r("tuft",90*o,.6,9,.7,1.6,{lay:1}),r("papy",16*o,-.3,1.8,.8,1.4,{lay:1,pw:1}),r("redrock",5,-.6,12,.4,1.5);else if(l==="outback")r("gum",5*o,2,18,.7,1.2,{tilt:1,lean:.1}),r("gum2",3*o,22,42,.8,1.3,{tilt:1}),r("shrub",8*o,1.4,7,.4,.85),r("papy",34*o,.6,7,.5,1,{lay:1}),r("tuft",36*o,.7,7,.5,1.1,{lay:1}),r("redrock",9,-.8,12,.4,2);else if(l==="rhine")r("treeB",5*o,5,34,.55,.9,{tilt:1}),r("pine2",5*o,8,40,.6,1),r("gum",3*o,3,20,.6,.9,{tilt:1}),r("shrub",11*o,1.6,16,.6,1.1),r("tuft",60*o,.75,9,.6,1.2,{lay:1}),r("rock",5,-.8,6,.3,1.3);else if(l==="volcano")r("palm",7*o,2,14,.8,1.4,{lean:.26}),r("palm2",6*o,1.8,18,.75,1.3,{lean:.28}),r("ban",9*o,1.6,10,.6,1.2),r("fern",22*o,1.1,12,.6,1.3),r("tuft",36*o,.75,8,.6,1.2,{lay:1}),r("rock",12,-1,9,.4,2);else if(l==="bayou")r("cyp",8*o,2.2,16,.8,1.25,{tilt:1}),r("cyp2",6*o,6,34,.8,1.3,{tilt:1}),r("fern",12*o,1.1,10,.6,1.2),r("shrub",9*o,1.8,20,.7,1.3),r("papy",34*o,-.6,3,.7,1.4,{lay:1,pw:1}),r("tuft",40*o,.7,8,.6,1.3,{lay:1});else if(l==="mars")r("redrock",15,-1,18,.4,2.4);else if(l!=="venice"&&l!=="london"){let p=l==="dino"?.72:1;r("treeA",5.2*p*o,4,30,.8,1.2,{tilt:1,lean:.12}),r("treeB",6*p*o,3,24,.75,1.25,{tilt:1,lean:.18}),r("treeC",4*p*o,9,40,.85,1.25,{tilt:1}),r("palm",(p<1?6:3.4)*o,2,16,.8,1.35,{lean:.2}),r("palm2",(p<1?6:3.4)*o,1.8,18,.75,1.3,{lean:.24}),r("ban",9*o,1.6,12,.7,1.35),r("fern",24*o,1.1,12,.6,1.3),r("shrub",15*o,1.8,22,.75,1.7),r("tuft",64*o,.75,9,.6,1.35,{lay:1}),r("rock",4,-.8,5,.3,1.1)}if(["jungle","dino","karst","bayou"].includes(l)&&(r("root",4,.2,.6,.8,1.3,{face:1,dy:-1.45}),r("root2",4,.2,.6,.8,1.4,{face:1,dy:-1.45})),l==="venice"){for(let p of[-1,1]){let v=e;for(;v<e+ei-3;){let m=v+4.7,y=(tt(m+4)-tt(m-4))/8;h(c(p_),zt,m,d(m,p,2.6+t()*.8),(p>0?-Z/2:Z/2)-Math.atan(y),1,.2,0),v+=9.4+.3}}n%4===2&&h(f_,zt,e+15,0,-Math.atan((tt(e+16)-tt(e+14))/2),1,2.4),n%5===1&&h(d_,zt,e+12,d(e+12,f,13),.2,1.1)}if(l==="desert"&&u&&(n%4===1&&h(u_,zt,e+14,d(e+14,f,9),f>0?-Z/2+.25:Z/2-.25,1.15,-.2),n%4===3))for(let p of[0,9])h(c_,zt,e+8+p,d(e+8+p,f,4.5),f*-1.2,1,-.3);if(l==="autumn"&&u&&n%2){for(let p of[0,10,20])h(l_,zt,e+5+p,d(e+5+p,f,4.2),Z/2-Math.atan((tt(e+6+p)-tt(e+4+p))/2),1,-.1);for(let p=0;p<2;p++){let v=e+4+t()*22;h(F_,yi,v,d(v,f,5.6+t()*1.6),t()*6.3,1.25,-.05,.05)}}if((l==="fjord"||l==="aurora")&&u&&n%3===1)for(let p of[0,9]){let v=e+8+p;h(a_,zt,v,d(v,f,3.4),f>0?-Z/2:Z/2,.95,.35)}if(l==="sakura"&&u){n%4===1&&h(x_,zt,e+15,0,-Math.atan((tt(e+16)-tt(e+14))/2),1,2.4),n%4===3&&h(m_,zt,e+15,d(e+15,f,10),.3,1.15,-.3),n%2===0&&h(v_,zt,e+6,d(e+6,f,2.6),f*-1.1,.95,-.2);for(let p=0;p<3;p++){let v=e+t()*ei;h(h_,zt,v,d(v,p%2?1:-1,1.9),t(),1.05,-.1)}}if(l==="karst"&&u&&(n%5===2&&h(g_,zt,e+15,d(e+15,f,12),.3,1.1,-.3),n%2)){let p=e+6+t()*16;h(B_,yi,p,d(p,f,2.4),f>0?-Z/2+.7:Z/2-.7,1.25,-.12,.08)}if(l==="dino"&&u&&n%4===2&&h(N_,yi,e+15,d(e+15,f,3.8),f>0?Z/2+.6:-Z/2-.6,1.1,.2,.07),l==="london"){for(let p of[-1,1]){let v=e;for(;v<e+ei-3;){let m=v+4.35;h(c(__),zt,m,d(m,p,3+t()*.4),(p>0?-Z/2:Z/2)-Math.atan((tt(m+4)-tt(m-4))/8),1,.2),v+=8.7+.15}}n%6===2&&h(M_,zt,e+15,0,-Math.atan((tt(e+16)-tt(e+14))/2),1,2.4),n%5===4&&h(b_,zt,e+12,d(e+12,f,11),f>0?-Z/2:Z/2,1.05),n%2&&h(S_,zt,e+20,d(e+20,-f,1.5),f>0?Z/2:-Z/2,1,.05)}if(l==="savanna"&&u&&n%2)for(let p=0;p<2;p++){let v=e+5+p*13+t()*5;h(O_,yi,v,d(v,f,5+p*2.5),f>0?-Z/2+t():Z/2-t(),p?.62:1.05,-.1,.05)}if(l==="outback"&&u)for(let p=0;p<2;p++){let v=e+3+p*14+t()*8,g=p?f:-f;h(k_,yi,v,d(v,g,2.4+t()*3),g>0?-Z/2+t()*1.6-.8:Z/2+t()*1.6-.8,1.05,0,.1)}if(l==="rhine"&&u&&(n%4===1&&h(w_,zt,e+15,d(e+15,f,25),f>0?-Z/2:Z/2,1.15,-.6),n%2===0))for(let p of[0,10]){let v=e+8+p;h(E_,zt,v,d(v,f,5),f>0?-Z/2:Z/2,.95,-.1)}if(l==="himalaya"&&u&&(n%3===1&&h(A_,zt,e+15,0,-Math.atan((tt(e+16)-tt(e+14))/2),1,2.4),n%4===3&&h(T_,zt,e+14,d(e+14,f,5.4),f>0?-Z/2:Z/2,1.1,-.2)),l==="bayou"){n%3===1&&h(R_,zt,e+14,d(e+14,f,2.6),f>0?-Z/2:Z/2,1.1,.2);for(let p=0;p<2;p++){let v=e+t()*ei,g=t()<.5?-1:1;h(C_,ra,v,d(v,g,1.6),g>0?-Z/2:Z/2,1.1,.05)}if(n%2){let p=e+4+t()*20,v=h(P_,n_,p,d(p,-f,2.4),f>0?Z/2:-Z/2,1.2,.6,.12);v.castShadow=!1,v.userData.bob=v.position.y}}if(l==="mars"){n%3===1&&u&&h(I_,zt,e+15,d(e+15,f,5.5),f>0?-Z/2:Z/2,1,-.1);for(let p=0;p<5;p++){let v=e+t()*ei,g=t()<.5?-1:1;h(L_,ra,v,d(v,g,1.4+t()*7),t()*6,.5+t()*.9,-.1)}}if(["jungle","dino","karst","autumn","fjord"].includes(l)&&u&&n>1&&(n===3||t()<.17)){let p=e+12,v=t()<.5?-1:1,g=Sn(p),m=jt(p),y=q(tt(p-5)-v*(g+7),10.5+m,-p+5),_=q(tt(p+7)+v*(g+4),3.1+m,-p-7),x=y.clone().lerp(_,.5).add(q(0,.5,0)),L=new Zr([y,x,_]),A=Qt([y,x,_],P=>.62-.16*P+.05*k(P*40),30,10,"#5f4c39",a.snow?.2:1);{let P=new Re(A,pr);P.castShadow=!0,i.add(P)}if(!a.snow&&l!=="autumn"){let P=new ii,C=rn(n+50);for(let b=0;b<54;b++){let I=L.getPoint(C()),W=.5+C()*1.35;P.card(I.clone().add(q(0,-W-.2,(C()-.5)*.7)),q(.55+C()*.5,0,(C()-.5)*.5),q(0,W,0),3,I.clone().add(q(0,-3,0)),.95)}for(let b=0;b<26;b++){let I=L.getPoint(C());for(let W=0;W<5;W++)P.frond(I.clone().add(q(0,.45,0)),W*1.26+C(),.75+C()*.5,.32,.6,.55,6,3,1)}let S=new As(P.geo(),co,1);S.setMatrixAt(0,mr.identity()),S.setColorAt(0,pt[s].leaf[1].clone().multiplyScalar(1.15)),i.add(S);for(let b=0;b<2;b++){let I=new ii,W=L.getPoint(.55+b*.28);for(let B=0;B<13;B++)I.frond(q(0,0,0),B*2.4,.95,.26,1.05,.8,6,3,1.2);let F=new As(I.geo(),co,1);F.setMatrixAt(0,mr.makeTranslation(W.x,W.y+.5,W.z)),F.setColorAt(0,je("#ff5a1f").multiplyScalar(2.6)),i.add(F)}}}return bt.add(i),i}go.tc=new $e;function Fp(n){bt.remove(n),n.traverse(e=>{e.isInstancedMesh?(e.dispose(),Object.values(Ii).some(t=>t.includes(e.geometry))||e.geometry.dispose()):e.isMesh&&!e.geometry.userData.keep&&e.geometry.dispose()})}var X_=n=>{n.updateMatrixWorld(!0);for(let e of n.children)e.userData.sway||(e.matrixAutoUpdate=!1);return n},gp=_n?7:8;function Bp(n){let e=ft(ge.d/ei);for(let t=-1;t<=gp&&!(!Ls.has(e+t)&&(Ls.set(e+t,X_(W_(e+t))),!n));t++);for(let[t,i]of Ls)(t<e-1||t>e+gp+1)&&(Fp(i),Ls.delete(t))}function Y_(){for(let n of Ls.values())Fp(n);Ls.clear()}var q_=new xt,Op,kp,Pn=new $o(new qn(260,420),{textureWidth:_n?320:640,textureHeight:_n?448:640,clipBias:.02,multisample:0,shader:{name:"river",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:Op="uniform mat4 textureMatrix;varying vec4 vU;varying vec3 w;void main(){vU=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:kp="uniform sampler2D tDiffuse,N;uniform vec2 clip;uniform float t,fd,snow,glow,aur;uniform vec3 deep,shal,sun,sd,fc,hor;varying vec4 vU;varying vec3 w;"+Xy+`
 void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;vec2 p=w.xz;float d=-w.z;if(d<clip.x||d>clip.y)discard;float ed=rhw(d)-abs(w.x-rcx(d));
 vec2 a=texture2D(N,p*vec2(.022,.06)+vec2(t*.008,t*.05)).ba,b=texture2D(N,p*vec2(.07,.17)+vec2(-t*.018,t*.12)).ba,c=texture2D(N,p*vec2(.21,.47)+vec2(t*.05,t*.27)).ba;
 vec2 n=((a-.5)*1.1+(b-.5)*1.+(c-.5)*.75);float fa=1./(1.+D*.018);n*=1.35;vec3 nn=normalize(vec3(n.x*fa,1.,n.y*fa*1.3));
 float co=max(dot(nn,V),0.);float F=clamp(.03+.97*pow(1.-co,4.2),0.,.93);
 vec2 uv=vU.xy/vU.w,o=vec2(n.x*.055,n.y*.10)*(.35+.65*fa);
 #ifdef NOREF
 vec3 rf=mix(mix(deep,hor,.22),hor*.85,smoothstep(1.,9.,ed+n.x*3.));
 #else
 vec3 rf=texture2D(tDiffuse,clamp(uv+o,.002,.998)).rgb*.4+texture2D(tDiffuse,clamp(uv+o*1.9+vec2(0.,.012),.002,.998)).rgb*.35+texture2D(tDiffuse,clamp(uv+o*.4-vec2(0.,.014),.002,.998)).rgb*.25;
 #endif
 float si=texture2D(N,p*.02+vec2(0.,t*.02)).r;vec3 bd=mix(shal,deep,smoothstep(-.3,4.2,ed+si*2.));bd*=.75+.6*si;bd+=shal*max(n.y,0.)*.35;
 vec3 col=mix(bd,rf,F);vec3 h=normalize(V+sd);float sp=pow(max(dot(normalize(vec3(n.x*.9,1.,n.y*.9)),h),0.),420.);col+=sun*sp*2.2;
 float fn=texture2D(N,p*.35+vec2(t*.03,t*.16)).g;float fo=smoothstep(.55,.0,ed+fn*1.1-.45)*smoothstep(.42,.6,fn);float ln=smoothstep(.71,.8,texture2D(N,p*vec2(.16,.035)+vec2(0.,t*.045)).r)*.16;float lip=smoothstep(9.,0.,clip.y-d)*smoothstep(.3,.62,fn+.12)+smoothstep(11.,1.,d-clip.x)*(.55+.6*fn);col=mix(col,(fc*.7+.25)*.95,clamp(fo*.6+ln+lip,0.,1.));
 col+=glow*vec3(.02,.5,.55)*smoothstep(.62,.9,fn)*smoothstep(3.,0.,ed)*.8;
 float f=1.-exp(-fd*fd*D*D);gl_FragColor=vec4(mix(col,fc,f),1.);}`}});Pn.rotation.x=-Z/2;Pn.frustumCulled=!1;bt.add(Pn);var Ds=Pn.material.uniforms;if(_n){let n=Pn.onBeforeRender,e=new xt,t=[],i=0;Pn.onBeforeRender=(...s)=>{let r=lf[os],o=Pn.material.uniforms.textureMatrix.value;if(!r.every)return;if(i++%r.every){o.copy(e).multiply(Pn.matrixWorld);return}let a=ft(ge.d/ei);t.length=0;for(let[l,u]of Ls)u.visible&&(l<a||l>a+r.far)&&(u.visible=!1,t.push(u));n(...s);for(let l of t)l.visible=!0;e.copy(o).multiply(q_.copy(Pn.matrixWorld).invert())}}Object.assign(Ds,{N:we.N,t:we.t,fd:we.fd,snow:we.snow,glow:we.glow,sun:we.sun,sd:we.sd,fc:we.fc,deep:{value:je(0)},shal:{value:je(0)},hor:we.hor,aur:we.aur,clip:{value:new fe(-1e6,1e6)}});var zp=()=>{let n=new Et({defines:{NOREF:1},uniforms:{...Ds,textureMatrix:{value:new xt},tDiffuse:{value:Ip},clip:{value:new fe(0,0)}},vertexShader:Op,fragmentShader:kp}),e=new Re(new qn(260,420),n);return e.rotation.x=-Z/2,e.frustumCulled=!1,e.layers.set(1),bt.add(e),e},Dh=zp(),Uh=zp(),vp=[0,1].map(()=>{let t=new St,i=[];for(let r=0;r<24;r++)for(let o=0;o<20;o++){let a=r*21+o,l=a+20+1;i.push(a,l,a+1,l,l+1,a+1)}t.setIndex(i),t.setAttribute("position",new Pt(new Float32Array(525*3),3)),t.setAttribute("uv",new Pt(new Float32Array(525*2),2));let s=new Re(t,new Et({side:qt,transparent:!0,uniforms:{N:we.N,t:we.t,fc:we.fc,fd:we.fd,sun:we.sun,shal:Ds.shal,glow:we.glow},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 w;uniform sampler2D N;uniform float t,fd,glow;uniform vec3 fc,sun,shal;void main(){float a=texture2D(N,vec2(u.x*.09,u.y*.055-t*.42)).r,b=texture2D(N,vec2(u.x*.31,u.y*.1-t*.8)).g;float f=smoothstep(.34,.72,a*.55+b*.5+u.y*.16);vec3 c=mix(shal*.9+vec3(.02,.1,.1),fc*.75+sun*.18+.12,f);c+=glow*vec3(0.,.25,.3)*f;float D=length(cameraPosition-w);gl_FragColor=vec4(mix(c,fc,1.-exp(-fd*fd*D*D)),mix(.94,.8,u.y));}"}));return s.frustumCulled=!1,s.set=r=>{if(s.f===r||(s.f=r,s.visible=r!==void 0,r===void 0))return;let o=t.attributes.position,a=t.attributes.uv,l=jt(r-1);for(let u=0;u<=24;u++)for(let h=0;h<=20;h++){let c=h/20,f=r-.6+3.1*c**.65,d=(u/24*2-1)*(Sn(r)+.9),p=u*21+h;o.setXYZ(p,tt(f)+d,l+.03-(_i+.2)*c*c,-f),a.setXY(p,d,c*_i)}o.needsUpdate=a.needsUpdate=!0},bt.add(s),s}),uo=150,fo=new St,Hp=new Float32Array(uo*5*3),Gp=new Float32Array(uo*5*3);{let n=[];for(let e=0;e<uo-1;e++)for(let t=0;t<4;t++){let i=e*5+t;n.push(i,i+1,i+5,i+1,i+6,i+5)}fo.setIndex(n)}fo.setAttribute("position",new Pt(Hp,3));fo.setAttribute("q",new Pt(Gp,3));var uf=new Et({transparent:!0,depthWrite:!1,side:qt,uniforms:{N:we.N,t:we.t,fc:we.fc,fd:we.fd,sun:we.sun,glow:we.glow,shal:Ds.shal,wc:{value:je("#fff")},wk:{value:0},rb:{value:0}},vertexShader:"attribute vec3 q;varying vec3 Q;varying vec3 w;void main(){Q=q;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 Q,w;uniform sampler2D N;uniform float t,fd,glow,wk,rb;uniform vec3 fc,sun,shal,wc;void main(){float x=abs(Q.x),s=Q.y;vec2 p=w.xz;
 float n1=texture2D(N,p*.16+vec2(0.,s*.05)).r,n2=texture2D(N,p*.55+vec2(t*.05,0.)).g,n3=texture2D(N,p*1.7).r;float n4=texture2D(N,p*vec2(.93,.37)+.3).g;float n=clamp((n1*.24+n2*.3+n4*.3+n3*.24-.33)*2.3,0.,1.);
 x+=(n1-.5)*.7+(n4-.5)*.45;float core=smoothstep(.72,.0,x),edge=exp(-pow((x-.62)/.2,2.));float den=(core*.95+edge*.45)*(1.-s*.72)*Q.z;
 float f=smoothstep(.98-den*.95,1.3-den*.72,n)*smoothstep(1.,.86,abs(Q.x));float air=smoothstep(.95,.1,x)*(1.-s)*Q.z;
 vec3 L=fc*.72+sun*.2+.12;vec3 c=mix(shal*1.6+vec3(.05,.16,.16),L*(.62+.55*n3),f);c=mix(c,vec3(.15,1.1,1.05)*(.5+n),glow*.75*(1.-wk));vec3 kc=rb>.5?clamp(.55+.6*cos(6.283*(Q.x*.55+s*2.-t*.25+vec3(0.,.33,.67))),0.,1.3):wc;c=mix(c,kc*(.45+.9*n)*(.55+L*.7),wk*.9);float D=length(cameraPosition-w);float fg=1.-exp(-fd*fd*D*D);
 gl_FragColor=vec4(mix(c,fc,fg),clamp(f*.95+air*.42,0.,1.));}`}),xa=new Re(fo,uf);xa.frustumCulled=!1;xa.layers.set(1);xa.renderOrder=2;bt.add(xa);var mi=[];function $_(n,e,t,i){(!mi.length||Vl(mi[0].x-n,mi[0].z-e)>.42)&&(mi.unshift({x:n,z:e,f:t,y:i}),mi.length>uo&&mi.pop());let s=mi.length;for(let r=0;r<uo;r++){let o=mi[ut(r,s-1)]||{x:n,z:e,f:0,y:i},a=r?mi[ut(r-1,s-1)]:{x:n,z:e},l=mi[ut(r+1,s-1)]||o,u=r/uo,h=l.x-a.x,c=l.z-a.z,f=Vl(h,c)||1;h/=f,c/=f;let d=r>=s-1?0:.42+3*u**.7,p=o.f*ut(1,ge.v/9),v=r?o.x:n,g=r?o.z:e;for(let m=0;m<5;m++){let y=(m-2)/2;Hp.set([v-c*y*d,(r?o.y:i)+.03+.05*dn(-u*9)*(He(y)<.9?1:0),g+h*y*d],(r*5+m)*3),Gp.set([y,u,p],(r*5+m)*3)}}fo.attributes.position.needsUpdate=fo.attributes.q.needsUpdate=!0}var Vp=n=>new Et({transparent:!0,depthWrite:!1,uniforms:uf.uniforms,vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 w;uniform sampler2D N;uniform float t,fd,glow;uniform vec3 fc,sun;void main(){float n=texture2D(N,w.xz*.5+vec2(0.,t*.25)).g*.6+texture2D(N,w.xz*1.4).r*.45;vec3 L=fc*.72+sun*.2+.14;float a;
 ${n?"float e=smoothstep(1.,.72,abs(u.x))*smoothstep(1.,.8,abs(u.y));float ch=fract(u.y*1.5-abs(u.x)*.75-t*1.7);float v=smoothstep(.0,.1,ch)*smoothstep(.52,.36,ch);a=e*(v*(.55+.6*n)+.16);vec3 c=mix(vec3(.25,.95,.85),vec3(1.),v*n);c*=1.1;":"float r=length(u);a=smoothstep(1.,.55,r)*smoothstep(.42,.72,n+.25*smoothstep(.95,.5,r));a*=.85;vec3 c=L;"}
 float D=length(cameraPosition-w);gl_FragColor=vec4(mix(c,fc,1.-exp(-fd*fd*D*D)),clamp(a,0.,1.));}`}),yo=Vp(0),Z_=Vp(1),Pi=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new js(i);return s.colorSpace=bn,s.anisotropy=4,s},Nh=["crocBody","crocHead","crocJaw"].map(Jn),si=(n,e)=>Array.from({length:n},()=>{let t=e();return t.visible=!1,bt.add(t),t}),fs=(n,e,t)=>{let i=new Re(new qn(n,e),t);return i.rotation.x=-Z/2,i.position.y=.045,i.layers.set(1),i.renderOrder=1,i},J_=[ls(11,.95,"#7f786d",.7),ls(17,1.05,"#8a8174",.7),ls(29,.85,"#756f66",.8)],Wp=ls(33,.62,"#dff2fb",0),Xp=new Cs({vertexColors:!0,roughness:.16,clearcoat:.6,color:"#d4effc",emissive:"#2a6f8c",emissiveIntensity:.22}),K_=Ft([[-.45,.2,.1],[.5,-.1,-.08],[.05,-.5,.04]].flatMap(([n,e,t])=>[...Zn(9,i=>Y(Je(.17,.17,.36,10),i%2?"#f4efe4":"#2f62a8",[n+t*i*.12,-.4+i*.36,e])),Y(new Me(.22,12,10),"#e0b84a",[n+t*1.1,2.95,e])])),j_=si(14,()=>{let n=new dt;return n.r=new Re(J_[ft(oe()*3)],cf),n.i=new Re(Wp,Xp),n.p=new Re(K_,zt),n.q=new Re(U_,zt),n.f=fs(4.4,5.4,yo),In(n.add(n.r,n.i,n.p,n.q)),n.add(n.f),n}),hf=Qt([q(-1,0,0),q(-.3,.03,0),q(.4,-.02,0),q(1,.02,0)],n=>n<.02||n>.98?.02:.36,24,10,"#7a5a3e",.75);{let n=hf.attributes.position;for(let e=0;e<n.count;e++)n.setX(e,n.getX(e)*3.2)}hf.computeVertexNormals();var Q_=si(10,()=>{let n=new dt;return n.l=new Re(hf,pr),n.b=new Re(o_,zt),n.b.scale.set(3.6,1.25,3),n.q=new Re(D_,zt),n.q.scale.set(3.6,1.25,3),n.i=new Re(Wp,Xp),n.i.scale.set(3.2,.75,1.1),In(n.add(n.l,n.b,n.i,n.q)),n.add(fs(8.6,3,yo)),n}),e2=pi(Array.from({length:7},(n,e)=>Qt([q(-1.8+e*.6,-.55,3.1),q(-1.8+e*.6,.55,0),q(-1.8+e*.6,1.62,-3.1)],()=>.3,8,8,e%2?"#a07a4c":"#8e6a42",.12)).concat([-1.6,1.4].map(n=>Qt([q(-2.2,.88-n*.36+.06,n),q(0,.96-n*.36,n),q(2.2,.88-n*.36+.06,n)],()=>.11,8,6,"#d9c08a",0))).concat([-2,2].map(n=>Qt([q(n,-1.5,-2.7),q(n,1.4,-2.8)],()=>.2,3,7,"#6e5236",.4)))),t2=si(4,()=>{let n=new dt;return n.add(In(new Re(e2,pr)),fs(6.4,8.4,yo)),n}),n2=si(5,()=>{let n=new dt;return n.k=new dt,n.add(n.k),n.k.add(new Re(Nh[0],as)),n.h=new Re(Nh[1],as),n.h.position.set(0,.05,-1.25),n.j=new Re(Nh[2],as),n.j.position.set(0,-.05,-1.25),n.k.add(n.h,n.j),n.k.rotation.y=Z,n.k.scale.setScalar(1.25),In(n),n.add(fs(3.4,9.5,yo)),n}),i2=(()=>{let n=new Qs;n.moveTo(0,-.55),n.bezierCurveTo(-.95,.1,-.6,.75,0,.32),n.bezierCurveTo(.6,.75,.95,.1,0,-.55);let e=new Jr(n,{depth:.2,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:4,curveSegments:16});return e.center(),e})(),s2=si(3,()=>new Re(i2,new Cs({color:"#ff2f4f",roughness:.15,clearcoat:1,emissive:"#ff1030",emissiveIntensity:.55}))),Yp=n=>{let e=new St;return e.setAttribute("position",new st([0,0,-.24,0,0,.2,n*.62,.04,-.1,n*.62,.04,.16,n*1.35,0,.14,n*1.05,0,-.03],3)),e.setIndex([0,1,2,1,3,2,2,3,4,2,4,5]),e.computeVertexNormals(),e},qp=Yp(-1),$p=Yp(1),ff=new Me(.15,10,8);ff.scale(.8,.75,2.7);var Zp="varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Jp="varying vec2 u;uniform float k,t;void main(){float r=length(u);float a=smoothstep(.96,.9,r)*smoothstep(.78,.84,r)+smoothstep(.05,.0,abs(r-(1.-k)*.9))*.9+smoothstep(.85,.0,r)*.28;gl_FragColor=vec4(1.6,.22,.1,a*(.7+.3*sin(t*22.)));}",Fh=["hippoBody","hippoHead","hippoJaw"].map(Jn),r2=si(5,()=>{let n=new dt;return n.k=new dt,n.add(n.k),n.k.add(new Re(Fh[0],as)),n.h=new Re(Fh[1],as),n.h.position.set(0,.2,-.95),n.j=new Re(Fh[2],as),n.j.position.set(0,-.1,-1.05),n.k.add(n.h,n.j),In(n),n.add(fs(5.4,8,yo)),n}),o2=Jn("fish"),a2=si(5,()=>{let n=new dt;return n.f=[0,1,2].map(()=>{let e=new Re(o2,as);return e.scale.setScalar(1.15),n.add(e),e}),In(n)}),l2=Jn("shark"),c2=si(4,()=>{let n=new dt;return n.m=new Re(l2,as),In(n.add(n.m)),n.add(fs(2.6,6.5,yo)),n}),u2=si(4,()=>{let n=new dt,e=new Zi({color:"#6d5a48",side:qt});return n.mt=e,n.l=new Re(qp,e),n.r=new Re($p,e),n.bd=new Re(ff,e),n.c=new Re(new Xt(.12,1,6).rotateX(-Z/2).translate(0,.08,-.8),e),n.ey=[-1,1].map(t=>{let i=new Re(new Me(.05,8,6),new kn({color:"#ffe04a"}));return i.position.set(t*.09,.07,-.36),i}),n.add(n.l,n.r,n.bd,n.c,...n.ey),n.scale.setScalar(1.7),In(n)}),Kp=[ls(51,1,"#4a3a38",0),ls(52,1,"#ffffff",0),ls(53,1,"#b5602f",0)].map(va),h2=Ni({p:{emissive:"#ff4a10",emissiveIntensity:.75}}),f2=si(6,()=>{let n=new dt;return n.m=new Re(Kp[0],yi),In(n.add(n.m)),n.w=fs(5,5,new Et({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:we.t},vertexShader:Zp,fragmentShader:Jp})),n.w.renderOrder=3,n.w.position.y=.1,n.add(n.w),n}),xp=si(2,()=>In(new Re(Jn("whale"),as))),Bh=(()=>{let n=fs(6,6,new Et({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:we.t},vertexShader:Zp,fragmentShader:Jp}));return n.renderOrder=3,n.visible=!1,bt.add(n),n})(),Fl=(()=>{let n=new dt,e=Pi(1024,160,i=>{i.fillStyle="#e2502e",i.fillRect(0,0,1024,160);for(let s=0;s<64;s++)i.fillStyle=s%2?"#fff":"#1d130c",i.fillRect(s*16,0,16,16),i.fillStyle=s%2?"#1d130c":"#fff",i.fillRect(s*16,144,16,16);i.fillStyle="#fff",i.font="900 100px Nunito,sans-serif",i.textAlign="center",i.fillText("FINISH",512,116)});for(let i of[-1,1])n.add(new Re(Qt([q(i*11.5,-3,0),q(i*11.2,4,0),q(i*10.6,9.5,0)],s=>.5-.15*s,10,10,"#8a6a45",.4),pr));n.add(new Re(Qt([q(-12,8.4,0),q(0,9.4,0),q(12,8.4,0)],()=>.26,16,8,"#8a6a45",.4),pr));let t=new Re(new qn(17,2.65,24,1),new Zi({map:e,side:qt}));return t.position.y=7.4,n.fl=t,n.add(t),In(n),n.visible=!1,bt.add(n),n})(),d2=si(7,()=>fs(4,5.6,Z_)),jp=new Xo(.42,0);jp.scale(.8,1.15,.8);var p2=new Cs({color:"#ff9a12",roughness:.08,metalness:.1,emissive:"#ff7a00",emissiveIntensity:.9,flatShading:!0,clearcoat:1}),oa=new As(jp,p2,90);oa.frustumCulled=!1;bt.add(oa);var df=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.4,"#fff9"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,64),new js(n)})(),ho=new As(new qn(2.1,2.1),new kn({map:df,color:"#ff9a20",transparent:!0,opacity:.24,depthWrite:!1,blending:ws}),90);ho.frustumCulled=!1;ho.layers.set(1);bt.add(ho);var xi=new dt;{let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d");e.fillStyle="#e2502e",e.fillRect(0,0,256,128),e.fillStyle="#fff",e.font="900 74px sans-serif",e.textAlign="center",e.fillText("BEST",128,90);let t=new js(n);t.colorSpace=bn,xi.add(new Re(Qt([q(0,-2,0),q(.1,3,0),q(0,6,0)],()=>.13,5,7,"#9a7a55",.2),pr)),xi.fl=new Re(new qn(2.6,1.3,10,1),new Zi({map:t,side:qt})),xi.fl.position.set(1.35,5.2,0),xi.add(xi.fl),bt.add(xi)}function m2(n){let e=Array(14).fill(0),t=we.t.value,i=0,s=[0,j_,Q_,t2,d2,n2,s2,0,xp,r2,a2,c2,u2,f2];for(let l of tn){let u=l.d-n;if(u<-14&&l.k!==8)continue;if(u>210)break;if(l.x&&(l.k===0||l.k===4||l.k===6))continue;let h=tt(l.d)+l.u,c=jt(l.d),f=pt[ga(l.d)];if(l.k===0){i<90&&(Ih.set(h,c+l.y+k(t*2.6+l.d)*.12+.1,-l.d),oa.setMatrixAt(i,mr.compose(Ih,ql.setFromEuler(Np.set(.15,t*2.4+l.d,0)),qh.setScalar(1))),ho.setMatrixAt(i++,mr.compose(Ih,en.quaternion,qh.setScalar(1))));continue}if(l.k===8){let v=l.go===void 0?-1:(ge.t-l.go)/2.6;if(v<0||v>1.05)continue;let g=xp[e[8]];if(!g)continue;e[8]++,g.visible=!0;let m=v*Z,y=l.s;if(g.position.set(tt(l.d)+y*ot(15,-15,v),c-3.4+k(m)*12.5,-l.d),g.rotation.set(0,0,0),g.rotation.order="YXZ",g.rotation.y=y*Z/2,g.rotation.x=Ne(m)*1.05,g.scale.setScalar(1.15),(v<.2||v>.82)&&oe()<.8)for(let _=0;_<5;_++)Hn(g.position.x+oe()*5-2.5,c+.3,-l.d+oe()*4-2,oe()*6-3,4+oe()*8,oe()*4-2,.9,.6+oe()*.7,.8);continue}let d=s[l.k][e[l.k]++];if(!d){e[l.k]--;continue}d.visible=!0,d.position.set(h,c+(l.k===4?.05:0),-l.d);let p=-Math.atan2(tt(l.d+1)-tt(l.d-1),2);if(l.k===1){let v=f.ice?1:f.boats===2?3:f.boats?2:0;d.q.visible=v===3,d.r.visible=!v,d.i.visible=v===1,d.p.visible=v===2,d.r.scale.set(l.r*1.05,l.r*1.1,l.r*1.05),d.i.scale.set(l.r*1.15,l.r*1.25,l.r*1.1),d.p.scale.setScalar(.75+l.r*.3),d.r.rotation.y=d.i.rotation.y=l.s,d.r.position.y=l.r*.12,d.i.position.y=l.r*.15+k(t+l.s)*.06,d.f.scale.setScalar(l.r*.72)}else if(l.k===2){let v=f.ice?1:f.boats===2?3:f.boats?2:0;d.q.visible=v===3,d.l.visible=!v,d.i.visible=v===1,d.b.visible=v===2,d.rotation.set(0,-l.a,k(t+l.d)*.03),d.scale.set(l.l/3.2,1,1),d.position.y=c+.08+k(t*1.4+l.d)*.05}else if(l.k===3)d.rotation.y=p;else if(l.k===4)d.rotation.set(-Z/2,0,p);else if(l.k===5){let v=It(1-(u-3)/15,0,1)*(.55+.45*k(t*9));d.h.rotation.x=v*.62,d.j.rotation.x=-v*.12,d.k.position.y=.16+k(t*2+l.d)*.05,d.k.rotation.set(0,Z+(l.u0>0?-.8:.8)+Ne(ge.t*.75+l.ph)*.25,0)}else if(l.k===6)d.position.y=c+l.y+.2+k(t*3)*.15,d.rotation.y=t*2,d.scale.setScalar(1.1);else if(l.k===9){let v=cn(34,20,u),g=It(1-(u-3)/13,0,1)*(.6+.4*k(t*7+l.ph));d.k.position.y=ot(-.95,-.05,v)+k(t*1.5+l.ph)*.05,d.k.rotation.y=Z+l.s*.2,d.h.rotation.x=g*.62,d.j.rotation.x=-g*.3}else if(l.k===10)d.position.set(tt(l.d),c,-l.d),d.f.forEach((v,g)=>{let m=l.x?null:Xh(l,g),y=Xh(l,g);if(v.visible=!!y,y){v.position.set(y[0],y[1],0);let _=(ge.t*.4+l.ph+g*.17)%1.35;v.rotation.set(0,l.s*-Z/2,0),v.rotateX(Ne(_*Z)*.95),(_<.06||_>.94)&&oe()<.5&&u<90&&Hn(tt(l.d)+y[0],c+.1,-l.d,oe()*3-1.5,2+oe()*3,oe()*2-1,.5,oe()<.4?.5:.12,.7)}});else if(l.k===11)d.m.position.y=u<10&&!l.x?-.2+.12*k(t*6):-.5+.05*k(t*3),d.m.rotation.set(u<10?.1:0,Z+k(t*5+l.ph)*.12+It((ge.u-l.u)*.12,-.5,.5),0),d.m.scale.setScalar(1.05);else if(l.k===12){let v=f.set,g=1.35+Qe(0,u-5)*.32,m=k(t*(u<20?9:13)+l.ph)*.6;d.position.y=c+(l.go?g:1.35+Qe(0,u-5)*.32)+(l.x?4:0),d.rotation.set(.32,Z,0),d.l.rotation.z=-m,d.r.rotation.z=m;let y=v==="bayou",_=v==="dino";d.mt.color.set(y?"#2f2440":_?"#8a6a45":v==="venice"||v==="london"?"#e6e6e2":"#5a4030"),d.c.visible=_,d.scale.setScalar(_?2.3:y?1.5:1.6),d.ey.forEach(x=>x.visible=y||_)}else if(l.k===13){let g=l.go?(ge.t-l.go)/1.45:0,m=f.snow>.5||f.ice,y=f.set==="volcano"||f.set==="mars"||f.set==="dino";d.visible=!!l.go&&(!l.land||ge.t-l.land<.25),d.m.geometry=Kp[m?1:y?0:2],d.m.material=y?h2:yi,d.m.position.set((1-g)*-l.s*7,Qe(-1,(1-g*g)*26),(1-g)*-6),d.m.rotation.set(t*4,t*3,0),d.m.scale.setScalar(1.15),d.m.visible=!l.land,d.w.visible=!l.land,d.w.material.uniforms.k.value=It(g,0,1),y&&l.go&&!l.land&&oe()<.7&&Hn(h+d.m.position.x,c+d.m.position.y,-l.d+d.m.position.z,oe()-.5,2,oe()-.5,.6,.9,.5)}}s.forEach((l,u)=>{if(l)for(let h=e[u];h<l.length;h++)l[h].visible=!1}),oa.count=ho.count=i,oa.instanceMatrix.needsUpdate=ho.instanceMatrix.needsUpdate=!0;let r=ge.rex,o=l=>!!r&&r.k===l;if(Un.visible=o("rex"),Cn.visible=o("yeti"),zn.visible=o("ufo"),zn.beam.visible=Cn.ball.visible=!1,mp.forEach(l=>l.visible=o("kraken")),Bh.visible=!!(r&&r.tt>0),r){let l=n+r.dd,u=r.m==="wait",h=u?0:1,c=jt(l),f=r.bite>0?k(r.bite/.55*Z):r.tt>0&&r.tt<.35?.3:0,d=n+5,p=cs().warn,v=r.tt>0?1-r.tt/p:0,g=jt(d),m=tt(d)+r.tu;if(r.k==="rex"){if(Un.position.set(tt(l)+r.u,-.55+c,-l),Un.ry=ot(Un.ry||0,u?r.s*2.2:r.tt>0||r.bite>0?r.s*.5:r.s*.1,.12),Un.rotation.y=Un.ry,Un.scale.setScalar(.95),z_(t,h,f,u?.5+.5*k(t*3):r.m==="leave"?.8:0),h)for(let y=0;y<3;y++)Hn(Un.position.x+oe()*2.4-1.2,c+.1,-l+oe()*2,oe()*5-2.5,2+oe()*5,-ge.v*.7,.5,oe()<.5?.6:.14,.75)}else if(r.k==="yeti"){let y=l+(u?0:9),_=r.s*(Sn(y)-(u?-.5:2)),x=h?He(k(t*7)):0;Cn.position.set(tt(y)+_,jt(y)-.5+x*.6,-y),Cn.rotation.y=r.s*(u?2.4:r.tt>0?1.9:.5)+(r.s<0,0),Cn.scale.setScalar(.95),Cn.b.rotation.z=h?k(t*7)*.09:0;let L=r.tt>0?v<.55?-2.7*cn(0,.4,v):-2.7+3.6*cn(.55,.75,v):u?-2.6+k(t*9)*.4:0;if(Cn.a[0].rotation.x=Cn.a[1].rotation.x=-L*-1,!r.tt&&h&&(Cn.a[0].rotation.x=k(t*7)*.8,Cn.a[1].rotation.x=-k(t*7)*.8),r.tt>0){Cn.ball.visible=!0;let A=cn(0,1,It((v-.6)/.4,0,1)),P=Cn.position.x,C=Cn.position.y+6.2,S=Cn.position.z;Cn.ball.position.set(ot(P,m,A),ot(C,g+.5,A)+k(A*Z)*3,ot(S,-d,A)),Cn.ball.rotation.set(t*5,t*4,0)}}else if(r.k==="ufo"){let y=r.tt>0||r.bite>0?m:tt(d)+r.s*5*k(t*1.3);if(zn.px=u?tt(l):ot(zn.px??y,y,.1),zn.position.set(zn.px,c+(u?11+k(t*2):r.m==="leave"?9+r.t%99*0+Qe(0,-r.dd)*1.2:8+k(t*2.4)*.5),u?-l:-d-1),zn.rotation.set(k(t*1.7)*.08,t*1.2,k(t*2.1)*.1),zn.li.forEach((_,x)=>_.material.color.set((ft(t*8)+x)%3?"#ff5ac0":"#8fffe0").multiplyScalar(2)),r.tt>0||r.bite>0){zn.beam.visible=!0;let _=zn.position.y-g,x=r.bite>0?1:.25+.2*v;zn.beam.position.set(zn.px,g+_/2,-d-.5),zn.beam.scale.set(r.bite>0?1.1:.55+.4*v,_,r.bite>0?1.1:.55+.4*v),zn.beam.material.opacity=r.bite>0?.85:.18+.3*v}}else mp.forEach((y,_)=>{let x=_===0&&(r.tt>0||r.bite>0),L=x?d+5.2:l+7+_*5,A=x?r.tu:(_===1?1:-1)*(Sn(L)-1.6),P=x?cn(0,.4,v||1):u?cn(60,30,r.dd):r.m==="leave"?cn(-20,-4,r.dd):1;y.visible=P>.02,y.position.set(tt(L)+A,jt(L)-9.5*(1-P),-L);let C=x?r.bite>0?1:cn(.8,1,v):.25+.12*k(t*1.6+_*2);y.material.cu.value.set(C*1.5,1,_*2),y.rotation.y=x?0:(_===1?-1:1)*1.1,y.scale.setScalar(x?1.05:.85),oe()<.4&&Hn(y.position.x+oe()*2-1,jt(L)+.1,-L,oe()*4-2,2+oe()*3,-ge.v*.4,.6,.5,.6)});r.tt>0&&(Bh.position.set(m,g+.12,-d),Bh.material.uniforms.k.value=v)}let a=ni();if(Fl.visible=a<1e8&&a-n<260,Fl.visible){Fl.position.set(tt(a),jt(a),-a);let l=Fl.fl.geometry.attributes.position;for(let u=0;u<l.count;u++)l.setZ(u,k(t*4+l.getX(u)*.9)*.2);l.needsUpdate=!0}if(xi.visible=yt<0&&!Ze&&ee.best>60,xi.visible){let l=ee.best%2<1?-1:1;xi.position.set(tt(ee.best)+l*(Sn(ee.best)-1.2),jt(ee.best),-ee.best),xi.fl.position.x=-l*1.35;let u=xi.fl.geometry.attributes.position;for(let h=0;h<u.count;h++)u.setZ(h,k(t*6+u.getX(h)*2.4)*.16);u.needsUpdate=!0}}var Qp=new Zi({vertexColors:!0,fog:!1}),em={value:.4};Qp.onBeforeCompile=n=>{Object.assign(n.uniforms,{uFc:we.fc,uHz:em,N:we.N}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform vec3 uFc;uniform float uHz;uniform sampler2D N;`).replace("#include <color_fragment>",`#include <color_fragment>
float fn=texture2D(N,vP.xz*.006+vP.y*.004).r*.6+texture2D(N,vP.xz*.03+vP.yx*.02).g*.5;diffuseColor.rgb*=.45+fn;`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,uFc,clamp(uHz+.45*exp(-max(vP.y,0.)*.022),0.,1.));
#include <opaque_fragment>`)};var Zt=(n,e,t,i,s,r,o,a=.16,l=1)=>{let c=[],f=[],d=[],p=rn(s),v=[p()*9,p()*9,p()*9];for(let m=0;m<=30;m++){let y=m/30;for(let _=0;_<=64;_++){let x=_/64*2*Z,L=1+a*(k(x*3+v[0])*.6+k(x*7+v[1]+y*3)*.4+k(x*13+v[2]+y*5)*.28)*(1-y*.55),A=t(y)*n*L,P=y*e*(1+a*.5*k(x*5+v[1])*(y>.75?(1-y)*4:1)*y);c.push(r+Ne(x)*A*l,P-4,o+k(x)*A);let C=i(y+a*.45*(k(x*9+v[0]+y*6)*.5+k(x*21+v[2])*.35),x);if(f.push(C.r,C.g,C.b),_<64&&m<30){let S=m*65+_,b=S+64+1;d.push(S,b,S+1,S+1,b,b+1)}}}let g=new St;return g.setAttribute("position",new st(c,3)),g.setAttribute("color",new st(f,3)),g.setIndex(d),g.computeVertexNormals(),g},$h=(n,e)=>t=>t>e?je("#f4f8ff"):je(n).lerp(je("#8d95a0"),t),$l=n=>(1-n)**1.7*.97+.03*(1-n),g2=n=>Ns(Qe(0,1-n**2.6))*(.86+.14*k(n*5)),tm=n=>n<.25?1-n*1.4:n<.3?.62:n<.92?.58-(n-.3)*.1:.5*Qe(0,(1-n)/.08),ti=n=>1-n,nm=(n,e,t)=>i=>je([n,e,t][ft((i*9%3+3)%3)]),Zh={desert:()=>[[-62,-330,95,62],[38,-420,120,78],[104,-330,60,38]].map(([n,e,t,i])=>{let s=new Xt(t*.72,i,4,24).toNonIndexed();return s.rotateY(Z/4+.25),s.translate(n,i/2-4,e),s.computeVertexNormals(),vo(s,"#dcae6c",0)}),autumn:()=>[[-150,-420],[-40,-500],[90,-460],[190,-420]].map(([n,e],t)=>Zt(150,46+t*5,i=>Ns(1-i),(i,s)=>je(["#b5652e","#c98f3a","#8a7a35","#a8452a"][ft(He(k(s*40+i*60))*4)%4]),t+2,n,e,.1)),dino:()=>[Zt(190,150,n=>n>.97?.1:$l(n)*.95+.09,(n,e)=>n>.86||He(k(e*4+n*3))<.05+n*.09&&n>.3?je("#ff5a1a").multiplyScalar(3.2):je("#4a3d38"),5,30,-480,.1),Zt(120,60,ti,()=>je("#55603a"),6,-150,-400),Zt(120,52,ti,()=>je("#5d6640"),8,190,-420)],fjord:()=>[[-130,-330,130,150],[120,-340,125,165],[10,-560,190,200],[-250,-420,150,170],[250,-420,150,150]].map(([n,e,t,i],s)=>Zt(t,i,ti,$h("#4a5a5a",.42),s+3,n,e,.3)),aurora:()=>[[-140,-350,130,105],[130,-360,130,120],[0,-600,200,140]].map(([n,e,t,i],s)=>Zt(t,i,ti,$h("#38424c",.3),s+13,n,e,.3)),canyon:()=>[[-95,-300,62,105],[85,-330,70,120],[0,-470,95,130],[-210,-380,90,140],[215,-390,95,125]].map(([n,e,t,i],s)=>Zt(t,i,tm,nm("#c9683a","#e0986a","#a34e2c"),s+3,n,e,.14,1.4)),sakura:()=>[Zt(330,190,$l,n=>n>.56?je("#fbfcff"):je("#4f6d94").lerp(je("#6d86a8"),n),4,18,-620,.05),...[[-190,-420],[210,-430]].map(([n,e],t)=>Zt(130,40,ti,()=>je("#5f8a5a"),t+8,n,e,.15))],karst:()=>[[-60,-210,34,92],[48,-260,38,120],[-12,-360,44,105],[-120,-280,46,135],[112,-230,36,88],[80,-400,56,150],[-90,-430,55,120],[20,-520,64,165],[165,-320,46,125],[-185,-340,48,110]].map(([n,e,t,i],s)=>Zt(t,i,g2,(r,o)=>je(k(o*9+r*13)+r*.6>.55?"#a3a394":"#557a48"),s+3,n,e,.2))};Object.assign(Zh,{savanna:()=>[Zt(330,120,n=>$l(n)*.8+.2*(1-n),n=>n>.62?je("#f6f8ff"):je("#6d7f9a").lerp(je("#8a93a8"),n),6,40,-620,.05),Zt(150,26,ti,()=>je("#a89a58"),8,-190,-380,.1),Zt(150,24,ti,()=>je("#b0a060"),9,210,-400,.1)],outback:()=>[Zt(150,52,n=>n<.75?1-n*.12:Ns(Qe(0,(1-n)/.25))*.91,(n,e)=>je(k(e*30)>.5?"#b5462a":"#cf5f38"),4,20,-430,.08,1.7),Zt(90,30,n=>n<.7?1-n*.15:Ns(Qe(0,(1-n)/.3))*.9,()=>je("#c4583a"),7,-240,-460,.1,1.4)],rhine:()=>[[-130,-300,120,66],[120,-320,130,74],[0,-520,180,90],[-240,-420,140,80],[250,-420,150,84]].map(([n,e,t,i],s)=>Zt(t,i,r=>Ns(1-r),(r,o)=>je(k(o*24+r*20)>.3?"#5f8a4a":"#7fa658"),s+3,n,e,.12)),volcano:()=>[Zt(230,150,n=>n>.96?.12:$l(n)*.92+.1,(n,e)=>n>.88||He(k(e*5+n*4))<.06+n*.1&&n>.25?je("#ff4a14").multiplyScalar(3.6):je("#3a3036"),5,-20,-500,.12),Zt(130,60,ti,()=>je("#3f5a3c"),6,-190,-420),Zt(130,64,ti,()=>je("#465f3c"),8,200,-430)],himalaya:()=>[[-150,-380,130,150],[150,-400,135,175],[-10,-600,220,270],[-290,-460,160,190],[300,-470,170,200]].map(([n,e,t,i],s)=>Zt(t,i,ti,$h("#3f4a5c",.4),s+3,n,e,.3)),mars:()=>[[-110,-320,70,95],[100,-340,80,120],[0,-520,120,150],[-230,-400,95,120],[230,-400,95,110]].map(([n,e,t,i],s)=>Zt(t,i,tm,nm("#a8472a","#c9683c","#8a3a2a"),s+13,n,e,.18,1.3)),bayou:()=>[Zt(260,30,ti,()=>je("#2a2f3c"),6,-120,-420,.2),Zt(260,28,ti,()=>je("#262b38"),7,170,-420,.2)]});var Ci={},yp=null;function v2(n,e){let[t,i,s]=fa(n),r=s<.5?t:i,o=r.set;if(yp!==o){for(let l in Ci)Ci[l].visible=!1;if(yp=o,Zh[o]&&!Ci[o]){let l=Zh[o]();Ci[o]=new Re(l.length>1?pi(l.map(u=>(u=u.index?u.toNonIndexed():u,u.attributes.ms&&u.deleteAttribute("ms"),u))):l[0],Qp),Ci[o].frustumCulled=!1,Ci[o].renderOrder=-5,bt.add(Ci[o])}Ci[o]&&(Ci[o].visible=!0)}let a=Ci[o];a&&(a.position.set(e*.92,jt(n)-130*(s<.5?cn(0,.5,s):1-cn(.5,1,s)),-n),em.value={desert:.16,karst:.24,sakura:.24,canyon:.16,fjord:.14,aurora:.3,dino:.14,savanna:.3,outback:.14,rhine:.26,volcano:.1,himalaya:.12,mars:.16,bayou:.5}[o]??.22)}var x2=Array.from({length:11},(n,e)=>{let t=new dt,i=e>8,s=new Zi({color:i?"#6d5a48":e%3?"#f3f3ee":"#3a332d",side:qt});if(t.l=new Re(qp,s),t.r=new Re($p,s),t.add(t.l,t.r,new Re(ff,s)),i){let r=new Xt(.12,1.1,6);r.rotateX(-Z/2),r.translate(0,.08,-.85),t.add(new Re(r,s))}return t.scale.setScalar(i?2.6:.75),t.o={u:oe()*36-18,y:i?17+oe()*7:3+oe()*9,d:30+oe()*150,v:i?7:5+oe()*4,x:oe()*3-1.5,p:oe()*9,f:i?4:11},bt.add(t),t});function y2(n,e){for(let t of x2){let i=t.o;i.d+=i.v*n,i.u+=i.x*n,(i.d<e-8||i.d>e+230||He(i.u)>32)&&(i.d=e+90+oe()*130,i.u=oe()*36-18,i.x=oe()*4-2);let s=we.t.value,r=k(s*i.f+i.p)*(.55+.35*k(s*.7+i.p));t.position.set(tt(i.d)+i.u,jt(e)+i.y+k(s*.8+i.p)*.8,-i.d),t.rotation.y=-i.x*.14,t.l.rotation.z=-r,t.r.rotation.z=r}}var ya=700,ro=new Float32Array(ya*3).fill(-99),zl=new Float32Array(ya*2),im=Array.from({length:ya},()=>({l:0})),_p=0,pa=new St;pa.setAttribute("position",new Pt(ro,3));pa.setAttribute("q",new Pt(zl,2));var sm={value:1},ec=new ko(pa,new Et({transparent:!0,depthWrite:!1,uniforms:{m:{value:df},N:we.N,fc:we.fc,sun:we.sun,glow:we.glow,pr:sm},vertexShader:"attribute vec2 q;varying float a;varying float s;uniform float pr;void main(){a=q.x;s=q.y;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(90.,q.y*pr*620./-m.z);}",fragmentShader:"uniform sampler2D m,N;uniform vec3 fc,sun;uniform float glow;varying float a,s;void main(){float d=texture2D(m,gl_PointCoord).a;float n=s>.2?texture2D(N,gl_PointCoord*.12+a).r*1.5:1.;vec3 c=fc*.72+sun*.22+.18;c=mix(c,vec3(.25,1.2,1.15),glow*.5);gl_FragColor=vec4(c,d*n*a);}"}));ec.frustumCulled=!1;ec.layers.set(1);ec.renderOrder=6;bt.add(ec);function Hn(n,e,t,i,s,r,o,a,l=.7){let u=_p=(_p+1)%ya;ro.set([n,e,t],u*3),Object.assign(im[u],{x:i,y:s,z:r,l:o,m:o,s:a,a:l})}var oo=n=>{let e=tt(ge.d)+ge.u,t=-ge.d;for(let i=0;i<70*n+14;i++){let s=oe()*6.28,r=(1+oe()*4.5)*(.5+n);Hn(e+Ne(s)*.4,.1+jt(ge.d),t+k(s)*.5,Ne(s)*r,1.5+oe()*6.5*n,k(s)*r-ge.v*.55,.45+oe()*.6,oe()<.3?.55:.08+oe()*.1,.75)}};function _2(n){let e=jt(ge.d)-_i+.03;for(let t=0;t<ya;t++){let i=im[t];if(i.l>0){i.l-=n,i.y-=(i.s>.2?6:10)*n,ro[t*3]+=i.x*n,ro[t*3+1]=Qe(e,ro[t*3+1]+i.y*n),ro[t*3+2]+=i.z*n;let s=Qe(0,i.l/i.m);zl[t*2]=s*i.a*(i.s>.2?.38:1),zl[t*2+1]=i.s*(i.s>.2?1.9-s:1)}else zl[t*2]=0}pa.attributes.position.needsUpdate=pa.attributes.q.needsUpdate=!0}var b2=ha?140:240,rm=new St;rm.setAttribute("position",new Pt(Float32Array.from({length:b2*3},()=>oe()),3));var Qo={t:we.t,c:{value:q(0,0,0)},col:{value:je("#fff")},f:{value:0},sz:{value:1},m:{value:df}},tc=new ko(rm,new Et({transparent:!0,depthWrite:!1,blending:ws,uniforms:Qo,vertexShader:"uniform float t,f,sz;uniform vec3 c;varying float a;void main(){vec3 s=vec3(40.,16.,60.);vec3 p=position*s;p.x+=sin(t*.5+position.z*40.)*1.4;p.y+=f*t*(.6+position.x*.8);p=mod(p-c,s)+c-vec3(20.,2.,55.);a=.25+.75*pow(.5+.5*sin(t*1.7+position.x*90.),3.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(26.,sz*(.5+position.y)*60./-m.z);}",fragmentShader:"uniform vec3 col;uniform sampler2D m;varying float a;void main(){gl_FragColor=vec4(col,texture2D(m,gl_PointCoord).a*a);}"}));tc.frustumCulled=!1;tc.layers.set(1);tc.renderOrder=7;bt.add(tc);var Se=(n,e=.7,t)=>new Ti({color:n,roughness:e,...t}),gi=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#999",e.fillRect(0,0,256,256);for(let i=0;i<900;i++){e.strokeStyle=oe()<.5?"#fff5":"#0005",e.lineWidth=.6+oe()*2;let s=oe()*256,r=oe()*256;e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(s+oe()*14-7,r+20,s+oe()*16-8,r+46),e.stroke()}let t=new js(n);return t.wrapS=t.wrapT=Vr,t})(),Jh=q(0,1,0),aa=q(0,0,0),Li=null,hr=new dt;bt.add(hr);var om=[{n:"Rocky",how:{},skin:"#d98f62",hair:"#7a3416",st:"wild"},{n:"Fern",how:{},skin:"#efb48c",hair:"#d2601f",st:"braid"},{n:"Zuri",how:{a:120},skin:"#7d4a2c",hair:"#2b1a14",st:"afro"},{n:"Kai",how:{a:180},skin:"#c08552",hair:"#1f1a18",st:"knot"},{n:"Luna",how:{a:300},skin:"#f0c3a0",hair:"#8f5bea",st:"buns"},{n:"Grandpa Flint",how:{s:6},skin:"#d9a07c",hair:"#eceae4",st:"beard"},{n:"Bao",how:{r:7},skin:"#f3efe6",hair:"#1c1b1e",st:"panda"},{n:"Bolt",how:{s:18},skin:"#aeb9c6",hair:"#3a4250",st:"robot"},{n:"Dallas",how:{a:250},skin:"#e0a478",hair:"#c98a3a",st:"cowboy"},{n:"Rosa",how:{a:450},skin:"#b87850",hair:"#2f1d17",st:"crown"},{n:"Mochi",how:{a:600},skin:"#f2a65a",hair:"#d97f33",st:"cat"},{n:"Hopper",how:{c:0},skin:"#6fc044",hair:"#4f9a34",st:"frog"},{n:"Freya",how:{r:12},skin:"#f2c9a8",hair:"#f0c85a",st:"twins"},{n:"Waddles",how:{r:9},skin:"#23262f",hair:"#f6f4ee",st:"penguin"},{n:"Frost",how:{r:15},skin:"#e6eef6",hair:"#7f97b5",st:"yeti"},{n:"Bones",how:{r:16},skin:"#f4f0e2",hair:"#1b1b22",st:"skull"},{n:"Zib",how:{r:17},skin:"#7fe05a",hair:"#4fae3a",st:"alien"},{n:"Little Rex",how:{c:7},skin:"#8a9a4a",hair:"#5d6a30",st:"rex"}],am=[{n:"Cave furs",how:{e:0},c:"#c79a5c",d:"#4b3322",sk:1,gl:["#5f9a37","#8cc24f"]},{n:"Hunter",how:{e:1},c:"#8f7560",d:"#4a3527",sk:1,boot:1,hat:1,gl:["#a37a55","#7d5a3d"]},{n:"Raider",how:{e:2},c:"#4a5a6b",d:"#6b3f25",sk:1,boot:1,hat:1,gl:["#f0e6cf","#b8432f"]},{n:"Wetsuit",how:{e:3},c:"#1f7fae",d:"#12202e",leg:1,gl:["#17a2a8","#ffd23f"]},{n:"Space suit",how:{e:4},c:"#e9edf5",d:"#2b2f48",leg:1,arm:1,full:1,gl:["#5b6cff","#7df3ff"]},{n:"Explorer",how:{a:150},c:"#c2a468",d:"#5a3d26",leg:.5,arm:1,boot:1,hat:1,gl:["#c2a468","#7d6a3c"]},{n:"Jockey",how:{r:2},c:"#1fa35c",d:"#1b1b22",leg:1,arm:1,boot:1,hat:1,lc:"#f6f4ee",gl:["#1fa35c","#ffd23f"]},{n:"Pirate",how:{a:350},c:"#a3262f",d:"#1d1a1c",leg:1,arm:1,boot:1,hat:1,sk:1,lc:"#2b2a30",gl:["#1d1a1c","#e8e2d2"]},{n:"Superhero",how:{s:10},c:"#2f55d8",d:"#e23a34",leg:1,arm:1,boot:1,gl:["#e23a34","#ffd23f"]},{n:"Dino suit",how:{r:3},c:"#5fae3c",d:"#3f7a2a",leg:1,arm:1,full:1,gl:["#5fae3c","#ffb02e"]},{n:"Firefighter",how:{r:14},c:"#2b2f3a",d:"#1b1c22",leg:1,arm:1,boot:1,hat:1,gl:["#d8322e","#ffd23f"]},{n:"Knight",how:{c:5},c:"#aab4c0",d:"#6d7684",leg:1,arm:1,boot:1,hat:1,sk:1,gl:["#2f55d8","#e8b63a"]}],lm=[{n:"Tree slice",how:{e:0}},{n:"Log board",how:{e:1}},{n:"Shield",how:{e:2}},{n:"Surfboard",how:{e:3}},{n:"Hover board",how:{e:4},w:"#5ff5ff"},{n:"Pizza",how:{a:200},w:"#ffb84a"},{n:"Shark",how:{a:300},w:"#6fc4ff"},{n:"Flame",how:{a:400},w:"#ff7a1f"},{n:"Ice board",how:{r:4},w:"#a8ecff"},{n:"Magic carpet",how:{s:14},w:"#d58cff"},{n:"Rainbow",how:{s:24},w:"#ffffff",rb:1},{n:"Lava rock",how:{r:14},w:"#ff5a1a"},{n:"Turtle shell",how:{a:500},w:"#7dff9a"},{n:"Flying saucer",how:{r:17},w:"#ff7ae0"}],gr={w:om,f:am,b:lm},cm=()=>ee.lv.reduce((n,e)=>n+(e||0),0),M2=n=>n.a===void 0&&(n.s===void 0||cm()>=n.s)&&(n.r===void 0||(ee.lv[n.r]||0)>0)&&(n.e===void 0||rs()>=n.e)&&(n.c===void 0||!!ee.ch[n.c]),vr=(n,e)=>e<0||!!gr[n][e]&&M2(gr[n][e].how)||ee.own[n].includes(e),Oh=n=>ee.look[n]>=0&&vr(n,ee.look[n])?ee.look[n]:n==="w"?0:-1,pf=(n={w:Oh("w"),f:Oh("f"),b:Oh("b")})=>{let e=[n.w,n.f<0?rs():n.f,n.b<0?rs():n.b];if(Li?.k===e.join())return;Li&&(hr.remove(Li.root),Kh(Li.root)),Li=um(...e),hr.add(Li.root);let t=lm[e[2]],i=uf.uniforms;i.wk.value=t.w?1:0,i.rb.value=t.rb||0,t.w&&i.wc.value.set(t.w)},Kh=n=>n.traverse(e=>{if(e.isMesh){e.geometry.dispose();let t=e.material;for(let i of Array.isArray(t)?t:[t])i.map&&i.map!==gi&&i.map.dispose(),i.dispose()}});function um(n,e,t){let i=om[n],s=am[e],r=new dt,o={root:r,k:[n,e,t].join()},a=(E,D,K,ie,O=r)=>{let H=new Re(E,D);return K&&H.position.set(...K),ie&&H.scale.set(...ie),O.add(H),H},l=i.st,u=l==="robot",h=l==="panda",c=["cat","frog","penguin","yeti","skull","alien","rex"].includes(l),f=u?Se(i.skin,.28,{metalness:.75}):Se(i.skin,.62),d=h?Se("#1c1b1e",.85):f,p=Se(i.hair,.8,{bumpMap:gi,bumpScale:3,map:gi}),v=e<3,g=Se(s.c,v?.95:e===4?.4:.72,{bumpMap:gi,bumpScale:v?4:.35}),m=Se(s.d,.75),y=s.lc?Se(s.lc,.7):g,_=new kn({color:je("#5ff5ff").multiplyScalar(2.2)}),x=Se("#e8b63a",.3,{metalness:.75}),L=Se("#f6f2e8",.6);e===0&&(g.map=Pi(256,256,E=>{E.fillStyle="#fff",E.fillRect(0,0,256,256);for(let D=0;D<34;D++)E.fillStyle="#5a3a22",E.beginPath(),E.ellipse(oe()*256,oe()*256,7+oe()*10,6+oe()*7,oe()*3,0,7),E.fill()})),e===6&&(g.map=Pi(256,128,E=>{E.fillStyle="#fff",E.fillRect(0,0,256,128),E.fillStyle="#ffe04a";for(let D=0;D<8;D++)for(let K=0;K<3;K++){let ie=D*32+16,O=K*43+21;E.beginPath(),E.moveTo(ie,O-19),E.lineTo(ie+13,O),E.lineTo(ie,O+19),E.lineTo(ie-13,O),E.fill()}}));let A=(E,D)=>a(new xn(E,1,6,14),D),P=s.leg?y:d,C=s.boot&&s.leg!==1?m:s.leg===1?s.boot?m:y:d,S=s.arm?g:d;o.t1=A(.135,P),o.c1=A(.115,C),o.t2=A(.135,P),o.c2=A(.115,C),o.u1=A(.1,S),o.u2=A(.1,S);let b=s.arm&&e!==5?g:d;o.f1=A(.09,b),o.f2=A(.09,b);let I=new Me(.14,16,12);I.scale(.85,.6,1.35);let W=s.boot?m:e===4||e===9?g:d;o.b1=a(I,W),o.b2=a(I,W);let F=new Me(.12,14,12),B=e===8?m:e===4?Se("#2b2f48",.5):d;o.h1=a(F,B),o.h2=a(F,B),o.body=new dt,r.add(o.body);let $=new Rs([[.02,.74],[.16,.72],[.27,.62],[.315,.4],[.32,.2],[.33,.05],[s.sk?.4:.27,s.sk?-.2:-.08],[s.sk?.4:.05,s.sk?-.24:-.14]].map(E=>new fe(...E)).reverse(),30);if(s.sk&&e!==7){let E=$.attributes.position;for(let D=0;D<E.count;D++)E.getY(D)<-.15&&E.setY(D,E.getY(D)+He(k(Math.atan2(E.getX(D),E.getZ(D))*6.5))*.13);$.computeVertexNormals()}a($,g,null,[1.05,1,.86],o.body);let X=(E,D,K=.33,ie=.035)=>a(new Kt(K,ie,8,28).rotateX(Z/2),D,[0,E,0],[1.05,1.3,.86],o.body);if((e<3||e===5||e===7)&&X(.13,m),(e===7||e===8)&&a(new vn(.13,.1,.04),x,[0,.13,-.3],null,o.body),e===8&&X(.08,x,.335,.04),e===3&&X(.4,Se("#ffd23f"),.3,.028),e===1||e===2)for(let E=0;E<22;E++){let D=E/22*6.28;a(new Xt(.12,.3,6),Se(e===1?"#6e4a30":"#a9a39a",1,{bumpMap:gi,bumpScale:5}),[Ne(D)*.27,.62,k(D)*.22],null,o.body).rotation.set(k(D)*2,0,-Ne(D)*2)}if(e===4)for(let E of[-.11,.11])a(new xn(.09,.28,6,12),_,[E,.42,.29],null,o.body);if(e===5&&(a(new xn(.17,.2,6,14),Se("#7d5230",.9),[0,.4,.33],[1.25,1,.75],o.body),a(new xn(.07,.36,5,10),Se("#c8543a",.9),[0,.68,.32],null,o.body).rotation.z=Z/2,X(.66,Se("#c8402f",.8),.2,.05)),e===7){for(let E of[.25,.4,.55])for(let D of[-.09,.09])a(new Me(.026,10,8),x,[D,E,-.285],null,o.body);X(.68,L,.19,.06)}if(e===8){let E=new qn(.95,1.35,8,12);o.cape=a(E,Se("#e23a34",.7,{side:qt}),[0,.66,.27],null,o.body);let D=a(new fn(.13,.13,.03,5),x,[0,.45,-.28],null,o.body);D.rotation.x=Z/2}if(e===9){let E=Qt([q(0,.05,.2),q(0,-.12,.62),q(0,-.02,1.02),q(0,.2,1.3)],D=>.21*(1-D)+.025,12,12,s.c,0);a(E,g,null,null,o.body),a(new Me(.27,20,16),Se("#e6dba0",.8),[0,.27,-.12],[.9,1.25,.8],o.body);for(let D=0;D<4;D++)a(new Xt(.07,.17,4),Se("#ff9a2e",.7),[0,.6-D*.17,.31+D*.03],[.5,1,1],o.body).rotation.x=1.35}o.head=new dt,r.add(o.head);let U=o.head;a(u?new xn(.33,.1,8,24):new Me(.36,28,22),f,null,[1,.96,.95],U);let te=u?_:Se("#fff",.3);for(let E of c?[]:[-1,1])h||a(new Me(.085,12,10),u?m:f,[E*.36,-.04,.02],[.6,1,.8],U),h&&a(new Me(.1,14,12),p,[E*.145,.03,-.285],[.95,1.15,.6],U),a(new Me(u?.085:.07,12,10),te,[E*.13,.04,-.32],null,U),u||a(new Me(.036,10,8),Se("#17110d",.2),[E*.135,.04,-.378],null,U);if(!u&&!c&&e!==4&&a(new Me(h?.055:.075,12,10),h?p:f,[0,-.06,-.37],h?[1.3,.9,1]:null,U),e!==4&&!c&&a(new Kt(.085,.016,6,14,Z),Se(u?"#2b3340":"#7a2f28",.5),[0,-.15,-.325],null,U).rotation.set(.25,0,Z),c){let E=Se("#17110d",.2),D=Se("#fdfdfa",.3),K=e!==4,ie=s.full,O=(H,T,pe,re=.14,Ee=.55)=>{for(let me of[-1,1])a(new Me(pe,16,12),D,[me*re,H,T],null,U),a(new Me(pe*Ee,12,10),E,[me*re*1.03,H,T-pe*.62],null,U)};if(K){if(l==="cat"){O(.05,-.29,.085,.145,.62),a(new Me(.1,14,12),D,[-.065,-.11,-.31],[1,.8,.8],U),a(new Me(.1,14,12),D,[.065,-.11,-.31],[1,.8,.8],U),a(new Me(.04,10,8),Se("#ff7a9a"),[0,-.05,-.385],[1.2,.8,.8],U);for(let H of[-1,1])for(let T of[-.18,.05,.28])a(new xn(.008,.24,3,5),D,[H*.26,-.1+T*.2,-.31],null,U).rotation.z=Z/2+H*T}if(l==="frog"){for(let T of[-1,1])a(new Me(.17,18,14),f,[T*.2,.3,-.13],null,U),a(new Me(.125,16,12),D,[T*.2,.33,-.21],null,U),a(new Me(.066,12,10),E,[T*.2,.34,-.315],null,U);a(new Kt(.23,.02,6,20,Z),Se("#2f5a20"),[0,-.04,-.27],null,U).rotation.set(.35,0,Z),a(new Me(.3,18,14),Se("#d8f0a0"),[0,-.16,-.1],[.95,.62,.86],U)}if(l==="penguin"&&(a(new Me(.3,20,16),D,[0,-.03,-.12],[1,1,.86],U),O(.06,-.35,.06,.13,.7),a(new Xt(.1,.24,10).rotateX(-Z/2),Se("#ff9a2e"),[0,-.05,-.47],[1.3,.75,1],U)),l==="yeti"){a(new Me(.27,20,16),Se("#7f97b5"),[0,-.04,-.16],[1,.95,.82],U),O(.05,-.34,.08,.12);let H=a(new xn(.03,.2,4,8),Se("#3a2530"),[0,-.16,-.375],null,U);H.rotation.z=Z/2;for(let T of[-1,1])a(new Xt(.026,.07,6),D,[T*.07,-.13,-.4],null,U)}if(l==="skull"){for(let H of[-1,1])a(new Me(.105,14,12),E,[H*.14,.04,-.285],[1,1.15,.6],U);a(new Xt(.045,.09,3),E,[0,-.08,-.35],null,U),a(new vn(.3,.15,.16),f,[0,-.25,-.22],null,U);for(let H=0;H<5;H++)a(new vn(.012,.12,.02),E,[(H-2)*.055,-.24,-.305],null,U)}if(l==="alien"){for(let T of[-1,1]){let pe=a(new Me(.15,18,14),Se("#0f0f18",.08),[T*.15,.04,-.27],[.8,1.15,.55],U);pe.rotation.z=T*-.45,a(new Me(.03,8,6),D,[T*.12,.1,-.36],null,U)}let H=a(new Kt(.06,.012,6,12,Z),Se("#2f6a24"),[0,-.17,-.32],null,U);H.rotation.z=Z}if(l==="rex"){a(new Me(.23,20,16),f,[0,-.08,-.3],[1,.72,1.15],U),O(.16,-.24,.09,.16);for(let H of[-1,1]){a(new Me(.025,8,6),E,[H*.07,0,-.55],null,U);for(let T=0;T<3;T++)a(new Xt(.024,.07,6),D,[H*(.06+T*.05),-.17,-.52+T*.05],null,U).rotation.x=Z}}}if(!ie){if(l==="cat")for(let H of[-1,1]){let T=a(new Xt(.13,.26,4),f,[H*.22,s.hat?.2:.36,0],[1,1,.6],U);T.rotation.z=H*-.25,a(new Xt(.08,.17,4),Se("#ff9ab0"),[H*.22,s.hat?.19:.35,-.035],[1,1,.6],U).rotation.z=H*-.25}if(l==="penguin"&&!s.hat)for(let H=0;H<3;H++)a(new Xt(.03,.18,6),f,[(H-1)*.05,.4,.02],null,U).rotation.z=(1-H)*.35;if(l==="yeti"){let H=rn(9),T=[];for(let re=0;re<70;re++){let Ee=H()*6.28,me=H()*2.3,Ye=q(k(me)*Ne(Ee),Ne(me),k(me)*k(Ee));if(Ye.z<-.35&&Ye.y<.6||s.hat&&Ye.y>.25)continue;let Te=new Xt(.085,.26,5);Te.applyMatrix4(mr.compose(Ye.clone().multiplyScalar(.36),ql.setFromUnitVectors(Jh,Ye.clone().add(q(0,-.5,.2)).normalize()),q(1,1,1))),T.push(Te)}let pe=pi(T);if(pe.computeVertexNormals(),a(pe,f,null,null,U),!s.hat)for(let re of[-1,1])a(new Xt(.05,.22,8),Se("#cdb98d"),[re*.2,.4,.02],null,U).rotation.z=re*-.35}if(l==="alien")for(let H of[-1,1]){let T=a(new xn(.014,.26,4,6),f,[H*.16,s.hat?.3:.44,.02],null,U);T.rotation.z=H*-.4,a(new Me(.05,12,10),_,[H*.22,s.hat?.45:.59,.02],null,U)}if(l==="rex"&&!s.hat)for(let H=0;H<4;H++){let T=-.1+H*.5;a(new Xt(.07,.17,4),Se("#ff9a2e"),[0,Ne(T)*.38,.02+k(T)*.38],[.45,1,1],U).rotation.x=T}}}if(!s.full){let E=s.hat,D=(K=.4)=>a(new Me(K,28,18),p,[0,.07,.055],[1.02,.98,1],U);if(["wild","braid","knot","cowboy","crown","twins"].includes(l)){D();let K=rn(3),ie=[];for(let O=0;O<(l==="knot"||l==="crown"?34:64);O++){let H=K()*6.28,T=K()*1.75,pe=q(k(T)*Ne(H),Ne(T),k(T)*k(H));if(pe.z<-.45&&pe.y<.75||E&&pe.y>.25)continue;let re=(l==="wild"?.36:.24)*(.7+K()*.6),Ee=new Xt(.1,re,6,3),me=Ee.attributes.position;for(let Te=0;Te<me.count;Te++){let R=me.getY(Te)/re+.5;me.setZ(Te,me.getZ(Te)+R*R*.12)}Ee.translate(0,re*.36,0);let Ye=pe.clone().add(q(0,l==="wild"?.1:-.9,.35)).normalize();Ee.applyMatrix4(mr.compose(q(pe.x*.37,.07+pe.y*.36,.055+pe.z*.37),ql.setFromUnitVectors(Jh,Ye),q(1,1,1))),ie.push(Ee)}if(ie.length){let O=pi(ie);O.computeVertexNormals(),a(O,p,null,null,U)}if(l==="wild"&&e===0){let O=Se("#f4ecd8",.5);a(new xn(.035,.5,5,10),O,[0,.42,.1],null,U).rotation.z=Z/2-.25;for(let H of[-1,1])for(let T of[-1,1])a(new Me(.055,10,8),O,[H*.28,.42+H*.07+T*.04,.1],null,U)}if((l==="wild"&&e===0||l==="knot")&&!E&&a(new Me(l==="knot"?.15:.2,14,12),p,[0,.52,.1],[1,1.15,1],U),l==="cowboy"&&!E){let O=Se("#8a5a34",.85);a(new Me(.4,26,14,0,6.3,0,1.5),O,[0,.2,.03],[.95,1.15,1.02],U);let H=new fn(.72,.7,.04,36,1),T=H.attributes.position;for(let pe=0;pe<T.count;pe++)T.setY(pe,T.getY(pe)+(T.getX(pe)/.72)**2*.2);H.computeVertexNormals(),a(H,O,[0,.2,.03],[.9,1,1.12],U),a(new fn(.405,.41,.08,28),Se("#d8322e"),[0,.27,.03],null,U)}if(l==="crown"&&!E){a(new fn(.27,.25,.12,24,1,!0),Se("#ffd23f",.25,{metalness:.7,side:qt}),[0,.48,.02],null,U);for(let O=0;O<7;O++){let H=O*.8976;a(new Xt(.055,.15,6),x,[k(H)*.26,.6,Ne(H)*.26+.02],null,U),a(new Me(.03,10,8),Se(O%2?"#ff4a7a":"#4ac8ff",.15),[k(H)*.275,.48,Ne(H)*.275+.02],null,U)}}if(l==="crown")for(let O=0;O<9;O++)a(new Me(.15-.006*O,12,10),p,[(O%3-1)*.17,-.08-ft(O/3)*.16,.36+ft(O/3)*.02],null,U);if(l==="twins")for(let O of[-1,1]){for(let H=0;H<6;H++)a(new Me(.1-.008*H,12,10),p,[O*(.37+H%2*.025),-.14-.12*H,.06],[1,.85,1],U);a(new Kt(.055,.025,8,14).rotateX(Z/2),Se("#d8405a"),[O*.38,-.84,.06],null,U)}if(l==="braid"){o.braid=new dt,U.add(o.braid),o.braid.position.set(0,.02,.4);for(let O=0;O<7;O++)a(new Me(.125-.009*O,12,10),p,[O%2?.035:-.035,-.13*O,.05+.012*O*O],[1.1,.85,1],o.braid);a(new Kt(.07,.03,8,14).rotateX(Z/2),Se("#4fd1c5"),[0,-.86,.62],null,o.braid)}}if(l==="afro"){let K=new tr(E?.44:.58,5),ie=K.attributes.position;for(let O=0;O<ie.count;O++){let H=ie.getX(O),T=ie.getY(O),pe=ie.getZ(O),re=1+.045*k(H*31)*k(T*29)*k(pe*33)+.03*k(H*17+pe*13);ie.setXYZ(O,H*re,T*re,pe*re)}K.computeVertexNormals(),a(K,p,[0,E?.04:.2,.21],[1.04,.95,.8],U),E||a(new Kt(.4,.045,8,30).rotateX(Z/2-.25),Se("#ffb52e",.7),[0,.24,0],[.95,1,.95],U)}if(l==="buns"){D(.405);for(let K of[-1,1])a(new Me(.17,16,14),p,[K*(E?.36:.29),E?-.05:.42,.12],null,U),a(new Kt(.12,.035,8,16),Se("#ff7ac0"),[K*(E?.32:.24),E?-.02:.33,.11],null,U).rotation.set(1.1,0,K*.5);for(let K=0;K<5;K++)a(new Me(.1,12,10),p,[(K-2)*.12,.27-He(K-2)*.03,-.27],[1,.7,.7],U)}if(l==="beard")for(let K=0;K<15;K++){let ie=-1.15+K/14*2.3+Z;a(new Me(.12,12,10),p,[k(ie)*-.38,0-.02*(K%2),Ne(ie)*-.34+.04],[1,1.2,1],U)}if(h)for(let K of[-1,1])a(new Me(.13,16,12),p,[K*.28,E?.2:.31,.04],[1,1,.6],U);if(u&&!E&&(a(new fn(.02,.02,.3,8),m,[0,.5,0],null,U),a(new Me(.07,12,10),_,[0,.67,0],null,U)),u)for(let K of[-1,1])a(new fn(.1,.1,.08,18).rotateZ(Z/2),_,[K*.37,-.02,.02],null,U)}if(l==="beard"&&e!==4){for(let E=0;E<13;E++){let D=(E%5-2)*.1,K=-.2-ft(E/5)*.13;a(new Me(.105-ft(E/5)*.016,12,10),p,[D*(1-ft(E/5)*.25),K,-.27-.02*(E%2)],null,U)}for(let E of[-1,1])a(new Me(.07,12,10),p,[E*.075,-.1,-.37],[1.4,.7,.8],U)}if(e===1){a(new Me(.47,24,16,0,6.3,0,1.9),Se("#7c5a40",1,{bumpMap:gi,bumpScale:7}),[0,.06,.1],null,U);for(let E of[-1,1])a(new Kt(.22,.045,8,14,2),Se("#f1e6cf",.4),[E*.4,.24,0],null,U).rotation.set(0,E>0?0:Z,.2)}if(e===2){let E=Se("#a9b3bd",.28,{metalness:.85});a(new Me(.44,28,16,0,6.3,0,1.45),E,[0,.09,.04],[1,1.05,1],U),a(new Kt(.435,.045,8,30).rotateX(Z/2),Se("#c08a3a",.35,{metalness:.8}),[0,.13,.04],null,U),a(new Xt(.06,.16,10),E,[0,.6,.04],null,U)}if(e===4&&(a(new Me(.45,32,24),Se("#eef2fa",.18,{metalness:.15}),[0,.03,.02],null,U),a(new Me(.462,30,16,Z*1.12,Z*.76,1.05,.72),_,[0,.03,.02],null,U),a(new Kt(.455,.018,8,36),_,[0,.03,.02],null,U)),e===5){let E=Se("#cdb27a",.9,{bumpMap:gi,bumpScale:2});a(new Me(.42,28,14,0,6.3,0,1.5),E,[0,.17,.03],[1,.95,1.05],U),a(new fn(.66,.72,.045,34),E,[0,.19,.03],[1,1,1.1],U),a(new fn(.432,.435,.09,30),m,[0,.25,.03],[1,1,1.05],U)}if(e===6){a(new Me(.435,28,16,0,6.3,0,1.5),g,[0,.09,.04],[1,1.02,1.05],U);let E=a(new fn(.3,.3,.035,24,1,!1,Z/2,Z),m,[0,.12,-.32],[1.1,1,1],U);E.rotation.x=.12,a(new Me(.05,10,8),Se("#ffe04a"),[0,.54,.04],null,U),a(new Kt(.42,.035,8,30).rotateX(Z/2-.2),m,[0,.2,-.02],null,U)}if(e===7){let E=new fn(.47,.42,.34,48,4,!0),D=E.attributes.position;for(let ie=0;ie<D.count;ie++){let O=Math.atan2(D.getX(ie),D.getZ(ie)),H=D.getY(ie)/.34+.5,T=1+.5*H*(.35+.65*He(Ne(O*1.5)));D.setX(ie,D.getX(ie)*T),D.setZ(ie,D.getZ(ie)*T*.85),D.setY(ie,D.getY(ie)+.16*H*He(k(O*1.5)))}E.computeVertexNormals();let K=Se("#1d1a1c",.85,{side:qt});a(E,K,[0,.3,.03],null,U),a(new Me(.41,24,12,0,6.3,0,1.6),K,[0,.18,.03],null,U),a(new Me(.085,14,12),L,[0,.36,-.52],[1,.95,.45],U);for(let ie of[-1,1])a(new xn(.018,.24,4,8),L,[0,.33,-.5],null,U).rotation.z=ie*.9,a(new Me(.02,8,6),K,[ie*.03,.37,-.56],null,U);a(new Me(.085,14,10),K,[.13,.05,-.335],[1.1,1,.5],U),a(new Kt(.365,.014,6,30),K,[0,.06,0],null,U).rotation.set(Z/2,.18,0)}if(e===8&&a(new Kt(.345,.085,10,36,Z).rotateX(Z/2),Se("#e23a34",.6),[0,.05,-.02],[1.02,.85,1],U),e===9){a(new Me(.47,30,22,0,6.3,0,2.25).rotateX(.62),g,[0,.05,.06],null,U);for(let E of[-1,1])a(new Me(.11,14,12),g,[E*.2,.47,-.1],null,U),a(new Me(.082,14,12),L,[E*.2,.49,-.16],null,U),a(new Me(.042,10,8),Se("#17110d",.2),[E*.2,.5,-.228],null,U);for(let E=0;E<7;E++){let D=-2.1+E*.52;a(new Xt(.035,.09,6),L,[(E-3)*.095,.3-He(E-3)*.03,-.4+He(E-3)*.04],null,U).rotation.x=Z}for(let E=0;E<4;E++){let D=.15+E*.5;a(new Xt(.09,.2,4),Se("#ff9a2e",.7),[0,.05+Ne(D)*.52,.06+k(D)*.52],[.45,1,1],U).rotation.x=D}}if(e===10){let E=Se("#d8322e",.45);X(.36,Se("#e8f04a",.5),.325,.03),X(.1,Se("#e8f04a",.5),.335,.03),a(new Me(.43,28,16,0,6.3,0,1.5),E,[0,.1,.04],[1,1.05,1.05],U),a(new fn(.52,.56,.04,32),E,[0,.13,.07],[1,1,1.2],U),a(new vn(.2,.24,.04),x,[0,.3,-.37],null,U).rotation.x=-.3;for(let D=0;D<5;D++)a(new vn(.03,.02,.7),E,[0,.52,.04],null,U)}if(e===11){let E=Se("#b4bec9",.22,{metalness:.9});a(new Me(.435,28,18,0,6.3,0,1.75),E,[0,.07,.04],[1,1.06,1],U),a(new Kt(.43,.03,8,32).rotateX(Z/2),x,[0,.05,.04],null,U);for(let D=0;D<7;D++)a(new Me(.09,12,10),Se("#d8322e",.8),[0,.55-.03*D*D*.35,0+D*.075],[.6,1,1],U);a(new vn(.36,.42,.03),Se("#2f55d8",.7),[0,.38,-.29],null,o.body),a(new vn(.07,.34,.04),x,[0,.38,-.295],null,o.body),a(new vn(.28,.07,.04),x,[0,.42,-.295],null,o.body)}o.board=new dt,r.add(o.board);let ce=o.board,ye=Se("#5b3d28",1,{bumpMap:gi,bumpScale:6}),Fe=(E,D,K=.82,ie=.15)=>a(new fn(K,K*.94,ie,44),[D,Se("#fff",.55,{map:E}),D],null,[1,1,1.13],ce),Ke=(E,D=1,K=.5)=>{let ie=new Qs;ie.moveTo(0,1.35),ie.bezierCurveTo(.52*D,.9,.52*D,-.7,.24*D,-1.15),ie.lineTo(-.24*D,-1.15),ie.bezierCurveTo(-.52*D,-.7,-.52*D,.9,0,1.35);let O=new Jr(ie,{depth:.07,bevelEnabled:!0,bevelSize:.05,bevelThickness:.04,bevelSegments:4,curveSegments:20,steps:1});O.rotateX(-Z/2);let H=O.attributes.position,T=O.attributes.uv;for(let pe=0;pe<H.count;pe++){let re=H.getZ(pe);H.setY(pe,H.getY(pe)+(re<-.7?(re+.7)**2*K:0)),T.setXY(pe,H.getX(pe)/1.1+.5,.5-re/2.7)}return O.computeVertexNormals(),a(O,E,null,null,ce)};if(t===0&&Fe(Pi(512,512,E=>{E.fillStyle="#d8a263",E.fillRect(0,0,512,512);for(let D=250;D>6;D-=9+oe()*7){E.strokeStyle=`rgba(120,68,30,${.3+oe()*.4})`,E.lineWidth=2+oe()*3,E.beginPath();for(let K=0;K<=60;K++){let ie=K/60*6.283,O=D+k(ie*3+1)*5+k(ie*7)*2;E.lineTo(256+Ne(ie)*O,256+k(ie)*O)}E.stroke()}E.strokeStyle="#6b3e1e",E.lineWidth=4,E.beginPath(),E.moveTo(256,256),E.lineTo(420,190),E.stroke()}),ye),t===1){Ke(Se("#8a5f3b",.9,{bumpMap:gi,bumpScale:6}));for(let E of[-.6,.5])a(new Kt(.4,.05,8,20),Se("#d9c08a",.9),[0,.03,E],[1.05,.22,1],ce)}if(t===2&&Fe(Pi(512,512,E=>{E.fillStyle="#b8432f",E.fillRect(0,0,512,512),E.fillStyle="#efe0bb";for(let D=0;D<4;D++)E.beginPath(),E.moveTo(256,256),E.arc(256,256,256,D*Z/2,D*Z/2+Z/4),E.fill();E.fillStyle="#b9bec5",E.beginPath(),E.arc(256,256,60,0,7),E.fill()}),Se("#9aa2ab",.3,{metalness:.8}),.85,.1),t===3){Ke(Se("#ffe9b8",.18)),a(new vn(.12,.02,2.2),Se("#ff5d3a",.25),[0,.115,.03],null,ce);for(let E of[-.2,.2])a(new vn(.05,.02,1.7),Se("#17a2a8",.25),[E,.115,.1],null,ce)}if(t===4){Ke(Se("#dfe6f2",.2,{metalness:.4}));for(let E of[-.3,.3])a(new vn(.05,.05,1.6),_,[E,.1,0],null,ce)}if(t===5&&(Fe(Pi(512,512,E=>{E.fillStyle="#c98338",E.fillRect(0,0,512,512),E.fillStyle="#c43a1d",E.beginPath(),E.arc(256,256,226,0,7),E.fill(),E.fillStyle="#ffcf55",E.beginPath();for(let D=0;D<=80;D++){let K=D/80*6.283,ie=212+k(K*9)*8+k(K*5)*7;E.lineTo(256+Ne(K)*ie,256+k(K)*ie)}E.fill();for(let D=0;D<80;D++)E.fillStyle=oe()<.5?"#ffe28a":"#f2a93a",E.beginPath(),E.ellipse(70+oe()*370,70+oe()*370,10+oe()*16,7+oe()*9,oe()*3,0,7),E.fill();for(let[D,K]of[[.3,140],[1.35,150],[2.4,135],[3.4,150],[4.5,140],[5.5,150],[.9,55],[3.6,50]])E.fillStyle="#a8281a",E.beginPath(),E.arc(256+Ne(D)*K,256+k(D)*K,36,0,7),E.fill(),E.fillStyle="#d2492f",E.beginPath(),E.arc(253+Ne(D)*K,253+k(D)*K,29,0,7),E.fill();E.fillStyle="#3f8f35";for(let D=0;D<12;D++)E.beginPath(),E.ellipse(110+oe()*290,110+oe()*290,15,7,oe()*3,0,7),E.fill()}),Se("#c98338",.8),.84,.12),a(new Kt(.8,.09,12,40).rotateX(Z/2),Se("#d08d42",.8,{bumpMap:gi,bumpScale:1.5}),[0,.05,0],[1,1,1.13],ce)),t===6){let E=Se("#5f7f99",.35);Ke(E,1.15,.35);let D=(ie,O,H,T,pe,re,Ee)=>{let me=new Jr(ie,{depth:.05,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});me.translate(0,0,-.025),a(me,E,[O,H,T],null,ce).rotation.set(pe,re,Ee)},K=new Qs;K.moveTo(-.25,0),K.quadraticCurveTo(0,.28,.3,.5),K.quadraticCurveTo(.16,.2,.25,0),D(K,0,.05,1.12,0,-Z/2,0);for(let ie of[-1,1])D(K,ie*.42,.03,.1,Z/2,ie>0?.5:Z-.5,0),a(new Me(.055,12,10),L,[ie*.2,.24,-1],null,ce),a(new Me(.03,10,8),Se("#111",.2),[ie*.225,.255,-1.035],null,ce);for(let ie=0;ie<9;ie++)a(new Xt(.032,.1,5),L,[(ie-4)*.055,.1,-1.2+He(ie-4)*.035],null,ce).rotation.x=Z}if(t===7&&Ke(Se("#fff",.22,{map:Pi(256,512,E=>{let D=E.createLinearGradient(0,512,0,0);D.addColorStop(0,"#17131a"),D.addColorStop(1,"#2b1a20"),E.fillStyle=D,E.fillRect(0,0,256,512);for(let[K,ie]of[["#d92a12",430],["#ff7a14",330],["#ffd23a",215]]){E.fillStyle=K,E.beginPath(),E.moveTo(0,0);for(let O=0;O<=8;O++){let H=O*32;E.quadraticCurveTo(H-8,ie*(.45+.2*(O%2)),H,ie*(O%2?1:.55)),E.quadraticCurveTo(H+8,ie*.5,H+16,ie*.42)}E.lineTo(256,0),E.fill()}})})),t===8){let E=new Cs({color:"#bfeaff",roughness:.08,clearcoat:1,emissive:"#2f8fbb",emissiveIntensity:.35,transparent:!0,opacity:.9});Ke(E,1.1);for(let D=0;D<9;D++)a(new Xo(.11),E,[(D%2?1:-1)*(.3-.02*D),.03,-.95+D*.24],[.7,1.5,.8],ce).rotation.z=(D%2?-1:1)*.7}if(t===9){let E=new qn(1.15,2.3,10,26).rotateX(-Z/2);o.carpet=a(E,Se("#fff",.9,{side:qt,map:Pi(256,512,D=>{D.fillStyle="#6a1f7a",D.fillRect(0,0,256,512),D.strokeStyle="#ffce54",D.lineWidth=9,D.strokeRect(14,14,228,484),D.lineWidth=4,D.strokeRect(32,32,192,448);for(let K=0;K<4;K++){let ie=92+K*110;for(let[O,H]of[["#ffce54",48],["#d8364f",35],["#38b3b0",20]])D.fillStyle=O,D.beginPath(),D.moveTo(128,ie-H),D.lineTo(128+H*1.3,ie),D.lineTo(128,ie+H),D.lineTo(128-H*1.3,ie),D.fill()}})}),[0,.1,0],null,ce);for(let D=0;D<9;D++)for(let K of[-1,1])a(new xn(.018,.12,4,6),x,[(D-4)*.135,.1,K*1.22],null,ce).rotation.x=Z/2}if(t===10&&Ke(Se("#fff",.16,{map:Pi(256,512,E=>{["#ff3b4e","#ff9a2e","#ffe14a","#43d266","#2fa8ff","#8a5bff"].forEach((D,K)=>{E.fillStyle=D,E.fillRect(K*43,0,44,512)}),E.fillStyle="#fff";for(let D of[110,256,402]){E.beginPath();for(let K=0;K<10;K++){let ie=K*Z/5-Z/2,O=K%2?17:40;E.lineTo(128+Ne(ie)*O,D+k(ie)*O)}E.fill()}})})),t===11){let E=new tr(.85,4),D=E.attributes.position,K=[];for(let ie=0;ie<D.count;ie++){let O=D.getX(ie),H=D.getY(ie),T=D.getZ(ie),pe=1+.09*k(O*7+T*4)*k(T*8);D.setXYZ(ie,O*pe,H*.15+(H>0?.02:0),T*pe*1.18);let re=He(k(O*5.5+k(T*6)*1.4)*k(T*5+k(O*5)*1.3))<.13?1:0;K.push(re?5:.1,re?1.1:.08,re?.15:.08)}E.setAttribute("color",new st(K,3)),E.computeVertexNormals(),a(E,new kn({vertexColors:!0}),null,null,ce)}if(t===12){let E=new Me(.86,32,14,0,6.3,0,1.45);a(E,Se("#3f8a4a",.45),[0,-.03,0],[1,.2,1.15],ce);for(let D=0;D<7;D++){let K=D*1.047,ie=D<6?.46:0;a(new fn(.19,.24,.05,6),Se(D%2?"#5fae5a":"#79c46a",.5),[k(K)*ie,.115+(D<6?0:.02),Ne(K)*ie*1.12],null,ce)}a(new Kt(.83,.06,10,40).rotateX(Z/2),Se("#d9c47a",.6),[0,-0,0],[1,1,1.15],ce),a(new Me(.17,14,12),Se("#8fc46a",.6),[0,.05,-1.08],[1,.8,1.2],ce)}if(t===13){a(new Rs([[0,-.09],[.5,-.08],[.92,.02],[.94,.05],[.6,.11],[0,.12]].map(E=>new fe(...E)),40),Se("#b4bed0",.18,{metalness:.9}),null,[1,1,1.12],ce);for(let E=0;E<10;E++){let D=E*.628;a(new Me(.05,10,8),new kn({color:je(E%2?"#ff5ac0":"#6fffe0").multiplyScalar(1.8)}),[k(D)*.8,.07,Ne(D)*.9],null,ce)}}o.gl=new dt,r.add(o.gl);let mt=new St,se=12,xe=[],Oe=[],be=[];for(let E=0;E<=se;E++){let D=E/se*2-1,K=D*2.7;xe.push(K,.16-.34*D*D+.06*He(k(D*9)),-1.15+He(D)*1.35,K,.02-.3*D*D,.95+.2*Ne(D*Z*3)-He(D)*.1),be.push(E/se,0,E/se,1),E<se&&Oe.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2)}mt.setAttribute("position",new st(xe,3)),mt.setAttribute("uv",new st(be,2)),mt.setIndex(Oe),mt.computeVertexNormals(),a(mt,Se("#fff",.7,{side:qt,map:Pi(256,64,E=>{for(let D=0;D<8;D++)E.fillStyle=s.gl[D%2],E.fillRect(D*32,0,32,64);E.strokeStyle="#0004";for(let D=0;D<9;D++)E.lineWidth=3,E.beginPath(),E.moveTo(D*32,0),E.lineTo(D*32,64),E.stroke()})}),[0,1.15,0],null,o.gl);for(let E of[-1,1])vi(a(new xn(.03,1,4,8),m,null,null,o.gl),q(0,1.27,-1.05),q(E*2.6,.95,.15)),vi(a(new xn(.024,1,4,8),m,null,null,o.gl),q(0,1.2,-.1),q(E*.5,.12,-.15));return a(new xn(.032,1.05,4,8),m,[0,.12,-.15],null,o.gl).rotation.z=Z/2,o.gl.position.y=1.62,o.gl.visible=!1,In(r),o}function vi(n,e,t){aa.subVectors(t,e);let i=aa.length();n.position.addVectors(e,t).multiplyScalar(.5),n.quaternion.setFromUnitVectors(Jh,aa.normalize()),n.scale.set(1,i,1)}var Ut={air:0,gl:0,cr:0,ln:0,pit:0};function hm(n,e,t,i,s){let r=ge,o=1-dn(-n*9),a=we.t.value,l=Li;Ut.air=ot(Ut.air,r.air?1:0,o),Ut.gl=ot(Ut.gl,r.open?1:0,1-dn(-n*14)),Ut.cr=ot(Ut.cr,r.mode==="aim"?r.pow*.8:r.boost>0?.9:r.air?.1:.42,o),Ut.ln=ot(Ut.ln,r.lean,o),Ut.pit=ot(Ut.pit,r.air?It(r.vy*.05,-.35,.4):r.y>0?.28:0,o),hr.visible=!(r.inv>0&&r.mode==="ride"&&k(a*34)>.55);let u=r.wob*k(a*22)*.35;hr.position.set(e,t+.1+(r.air||r.mode==="aim"?0:k(a*9)*.025),i),hr.rotation.set(Ut.pit+(r.boost>0?.1:0),s-r.uv*.022,-Ut.ln*.55-u,"YXZ"),hr.scale.setScalar(1.15),l.board.rotation.set(0,0,-Ut.ln*.18);let h=Ut.cr,c=Ut.gl,f=q(Ut.ln*.18,.98-h*.26,.08+h*.14),d=q(.03,.17,-.42),p=q(-.05,.17,.46),v=(B,$,X,U,te)=>{aa.subVectors($,B);let ce=aa.length(),ye=Ns(Qe(0,X*X-ce*ce/4));return B.clone().add($).multiplyScalar(.5).add(q(U*ye,ye*.2,te*ye))},g=f.clone().add(q(-.13,0,-.06)),m=f.clone().add(q(.13,0,.07)),y=v(m,d,.52,.75,-.5),_=v(g,p,.52,-.85,.3);vi(l.t1,m,y),vi(l.c1,y,d),vi(l.t2,g,_),vi(l.c2,_,p),l.b1.position.copy(d).add(q(.05,0,-.03)),l.b1.rotation.y=-.6,l.b2.position.copy(p).add(q(-.05,0,.02)),l.b2.rotation.y=.9,l.body.position.copy(f).add(q(0,.04,0)),l.body.rotation.set(-.14-h*.36,.3*(1-c),Ut.ln*.35+u*.5);let x=q(0,.6,0).applyEuler(l.body.rotation).add(l.body.position),L=k(a*5.2)*.07,A=x.clone().add(q(-.29,0,.03)),P=x.clone().add(q(.29,0,-.03)),C=r.mode==="aim"&&!r.show,S=C?q(-.34,1.28,-.75):q(-.92,1.38+L-Ut.ln*.3+Ut.air*.32,.18).lerp(q(-.34,1.76,-.17),c),b=C?q(.34,1.28,-.75):q(.88,1.22-L+Ut.ln*.3+Ut.air*.42,-.22).lerp(q(.34,1.76,-.17),c),I=A.clone().add(S).multiplyScalar(.5).add(q(-.06,-.13,.08)),W=P.clone().add(b).multiplyScalar(.5).add(q(.06,-.13,.08));vi(l.u1,A,I),vi(l.f1,I,S),vi(l.u2,P,W),vi(l.f2,W,b),l.h1.position.copy(S),l.h2.position.copy(b),l.head.position.copy(x).add(q(0,.43,-.05-h*.08)),l.head.rotation.set(-.02+k(a*9)*.025,-r.uv*.03+.08,Ut.ln*.3),l.gl.visible=c>.03,l.gl.scale.setScalar(Qe(.01,c)),l.gl.rotation.z=-Ut.ln*.25;let F=ut(1,.25+r.v/26);if(l.cape){let B=l.cape.geometry.attributes.position;for(let $=0;$<B.count;$++){let X=($/9|0)/12,U=$%9/8-.5;B.setXYZ($,U*(.55+X*.55),-X*1.3*(1-.55*F),X*1.15*F+k(a*9-X*6+U*2)*.09*X)}B.needsUpdate=!0,l.cape.geometry.computeVertexNormals()}if(l.braid&&l.braid.rotation.set(-.75*F+k(a*8)*.09,0,-Ut.ln*.7+k(a*5)*.06),l.carpet){let B=l.carpet.geometry.attributes.position;for(let $=0;$<B.count;$++)B.setY($,k(a*7+B.getZ($)*3.4)*.045*(1+He(B.getZ($))));B.needsUpdate=!0}}var la=new Bo,ar=new gn(30,1,.1,50),bp=new an(176,176,{samples:4}),kh={};la.background=je("#4a3a2c");{let n=new Yo(16777215,10126440,2.1),e=new jr(16773852,2.6);e.position.set(-3,5,-5),la.add(n,e)}function S2(n,e){let t=n+e;if(kh[t])return kh[t];let i=Li,s=[n==="w"?e:0,n==="f"?e:n==="w"?0:3,n==="b"?e:0],r=um(...s),o={...Ut},a=ge.show;Li=r,ge.show=1,hm(.5,0,0,0,0),Object.assign(Ut,o),ge.show=a,Li=i;let l=n==="b"?r.board:r.root;n==="b"?(l.rotation.set(-.95,.5,0),ar.position.set(0,.2,-5.6),ar.lookAt(0,0,0)):(l.rotation.y=.35,n==="w"?(r.board.visible=!1,ar.position.set(-.2,2.15,-3.5),ar.lookAt(0,1.72,0)):(ar.position.set(-.3,1.7,-6.1),ar.lookAt(0,1.18,0))),la.add(l);let u=nn.getRenderTarget(),h=nn.shadowMap.autoUpdate;nn.shadowMap.autoUpdate=!1,nn.setRenderTarget(bp),nn.clear(),nn.render(la,ar);let c=176,f=new Uint8Array(c*c*4);nn.readRenderTargetPixels(bp,0,0,c,c,f),nn.setRenderTarget(u),nn.shadowMap.autoUpdate=h,la.remove(l),Kh(r.root),n==="b"&&Kh(l);let d=document.createElement("canvas");d.width=d.height=c;let p=d.getContext("2d"),v=p.createImageData(c,c);for(let g=0;g<c;g++)for(let m=0;m<c;m++){let y=((c-1-g)*c+m)*4,_=(g*c+m)*4;for(let x=0;x<3;x++)v.data[_+x]=255*ut(1,(f[y+x]/255*1.05)**.4545);v.data[_+3]=255}return p.putImageData(v,0,0),kh[t]=d.toDataURL("image/jpeg",.86)}var po=new dt,w2=Ni({bark:1,bump:".3"}),E2=[0,1].map(()=>{let n=new Re(new xn(.07,1,4,8),Se("#6f8f3a",.8,{bumpMap:gi,bumpScale:4}));return po.add(n),n});{let n=[];for(let e of[-1,1])n.push(Qt([q(e*3.3,-2,0),q(e*3.1,1.5,0),q(e*2.9,3.6,.1)],t=>.32-.1*t,8,9,"#7e6046",1)),n.push(Qt([q(e*3,3.2,0),q(e*2.6,3.9,0),q(e*2.5,4.5,0)],t=>.17-.05*t,4,7,"#7e6046",.6)),n.push(Qt([q(e*3,3.2,0),q(e*3.4,3.9,0),q(e*3.7,4.4,0)],t=>.16-.05*t,4,7,"#7e6046",.6));po.add(new Re(pi(n),w2))}po.position.z=-4.2;bt.add(po);var Qi=_n?null:new Ll(nn,new an(4,4,{type:Dn,samples:4})),fm=_n?null:new io(new fe(4,4),.2,.6,.95),jh=new no({uniforms:{tDiffuse:{value:null},t:we.t,sp:{value:0},hit:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,sp,hit;void main(){vec2 q=u-vec2(.5,.52);float r=dot(q,q);vec3 c=texture2D(tDiffuse,u).rgb;if(sp>.01){vec3 b=c;for(int i=1;i<5;i++)b+=texture2D(tDiffuse,u-q*r*sp*float(i)*.075).rgb;c=mix(c,b*.2,smoothstep(.04,.2,r));}
 c=mix(c,c*c*(3.-2.*c),.24);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.1);c*=1.-r*.62;c+=hit*vec3(.18,.02,0.)*r*3.;c+=(fract(sin(dot(u*900.+t,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}`});Qi&&(Qi.addPass(new Dl(bt,en)),Qi.addPass(fm),Qi.addPass(new Ul),Qi.addPass(jh));var T2=_n&&[["radial-gradient(farthest-corner at 50% 48%,#0000 30%,#00000014 50%,#0000002b 75%,#0000004f)",1],["radial-gradient(farthest-corner at 50% 48%,#ff200000 35%,#ff2000a0)",0]].map(([n,e])=>{let t=document.createElement("div");return t.style.cssText=`position:fixed;inset:0;pointer-events:none;background:${n};opacity:${e}`,Ie("c").after(t),t})[1],zh=0,Ui=ut(devicePixelRatio||1,1.75);function ma(){let n=innerWidth,e=innerHeight;_n&&(Ui=ut(devicePixelRatio||1,lf[os].pr,Ns(125e4/(n*e)))),nn.setPixelRatio(Ui),nn.setSize(n,e,!1),Qi&&(Qi.setPixelRatio(Ui),Qi.setSize(n,e),fm.resolution.set(n/2,e/2)),en.aspect=n/e,en.updateProjectionMatrix(),sm.value=Ui*e/900}addEventListener("resize",ma);var ea=0,so=0,ta=0,Di=0,ca=0,Bl=0,Mp=q(0,0,0);function Sp(n,e=1){let t=ge,i=ot(t.pd,t.d,e),s=ot(t.pu,t.u,e),r=ot(t.py,t.y,e),o=ot(t.pw,t.w,e),a=jt(t.d),l=tt(i)+s,u=t.mode==="aim"?t.pow*3.2:0,h=-i+u;we.t.value+=n;let[c,f,d]=fa(i),p=(F,B)=>B.copy(c[F]).lerp(f[F],d),v=F=>ot(c[F],f[F],d);p("top",we.top.value),p("hor",we.hor.value),p("sun",we.sun.value),p("fc",we.fc.value),p("moss",we.moss.value),p("deep",Ds.deep.value),p("shal",Ds.shal.value),we.cl.value=v("cloud"),we.snow.value=v("snow"),we.glow.value=v("glow"),we.aur.value=v("aur"),we.base.value=a,we.fd.value=bt.fog.density=v("fog"),we.sd.value.copy(c.sd).lerp(f.sd,d).normalize(),bt.fog.color.copy(we.fc.value),yn.color.copy(we.sun.value),yn.intensity=v("si"),yn.target.position.set(Math.round(l),a,Math.round(h)-14),yn.position.copy(we.sd.value),yn.position.y=Qe(.42,yn.position.y),yn.position.z+=.25,yn.position.normalize().multiplyScalar(95).add(yn.target.position),lo.position.set(l-6,a+9,h+14),lo.target.position.set(l,a+1,h),lo.color.copy(we.hor.value),sa.color.copy(we.top.value).lerp(we.hor.value,.6),sa.groundColor.copy(we.moss.value).lerp(Ds.deep.value,.6).multiplyScalar(1.1),sa.intensity=v("hi");let g=innerWidth<innerHeight,m=It(t.v/60,0,1),y=Qe(n,0),_=1-dn(-y*8),x=t.mode==="aim";ta=ot(ta,m,1-dn(-y*2.5)),ea=ot(ea,s*.92,_),so=ot(so,a+r*.82,1-dn(-y*6.5)),Bl=ot(Bl,t.pow*(x?1:0),_),Di*=dn(-y*8),en.fov=(g?64:48)+ta*15;let L=(g?12.2:10.2)+ta*1.2+Bl*1.2,A=i-L,P=Qe((g?5.9:4.4)+so+Bl*.5,jt(A)+3.2);en.position.set(ot(tt(A),tt(i),.25)+ea+(oe()-.5)*Di,P+(oe()-.5)*Di,-A);let C=i+(g?15:14);Mp.set(tt(C)*.75+tt(i)*.25+ea*.8,(g?1.4:1.3)+so,-C),en.up.set(k(Ut.ln*.07),1,0),en.lookAt(Mp),Nt==="locker"&&(en.fov=g?46:40,en.up.set(0,1,0),g?(en.position.set(l,a+2.7,h+8.6),en.lookAt(l,a+.12,h)):(en.position.set(l+1.7,a+2.3,h+6.6),en.lookAt(l+1.7,a+1,h))),en.updateProjectionMatrix(),go.position.copy(en.position),Pn.position.set(l,a,-i-150);{let F=-1e6,B=1e6,$=1e6;for(let X of ss)if(X<=t.d)F=X;else if(B>9e5)B=X;else{$=X;break}if(Ds.clip.value.set(F,B),Dh.visible=B-i<270,Dh.position.set(l,a-_i,-i-150),Dh.material.uniforms.clip.value.set(B,$),Uh.visible=i-F<60,Uh.position.set(l,a+_i,-i-150),Uh.material.uniforms.clip.value.set(-1e6,F),vp[0].set(B-i<270?B:void 0),vp[1].set(i-F<40?F:void 0),y&&B-i<120)for(let X=0;X<3;X++)Hn(tt(B)+(oe()*2-1)*Sn(B),a-_i+.5,-B-3-oe()*4,oe()*3-1.5,2.5+oe()*6,-2-oe()*3,1.3,1.6+oe()*2,.5);if(y&&i-F<25)for(let X=0;X<3;X++)Hn(tt(F)+(oe()*2-1)*Sn(F),a+.4,-F-2-oe()*3,oe()*3-1.5,2+oe()*4,-2,1,1.2+oe()*1.4,.45)}v2(i,en.position.x),Qo.c.value.set(l,so*.5+a*.5,h);let S=-Math.atan2(tt(i+1)-tt(i-1),2);hm(y||.016,l,o+(x?.02:0),h,t.show?S+Z*.86+we.t.value*.55:S);let b=!t.air&&t.mode==="ride"&&r<.2;if(y&&$_(l,h+.7,b?1:0,a),xa.visible=t.mode!=="aim",b&&y&&t.v>4){let F=ut(9,2+ft(t.v/6)),B=ut(1.35,t.v/26);for(let $=0;$<F;$++){let X=oe()<.5-Ut.ln*.6?-1:1;Hn(l+X*(.35+oe()*.25),a+.08,h-.35+oe()*.7,X*(1.4+oe()*3.4)*B,(1.2+oe()*3)*B,-t.v*(.55+oe()*.25),.3+oe()*.5,oe()<.4?.45+oe()*.4:.07+oe()*.13,.85)}t.scr&&Hn(l,a+.4,h,oe()*4-2,3,-t.v*.4,.5,.4)}_2(y),y2(y,i),m2(i);for(let F of Ls.values())for(let B of F.children)if(B.userData.sway){let[$,X]=B.userData.sway;B.rotation.y=$+k(we.t.value*.5+$)*X,B.rotation.z=k(we.t.value*.9+$)*X*.3,B.userData.bob&&(B.position.y=B.userData.bob+k(we.t.value*1.4+$)*.35)}if(po.visible=i<40&&!t.show,po.visible)for(let F of[0,1]){let B=F?1:-1,$=x?q(B*.4,1.5,h-.85+4.2):q(B*.3,2.6+k(we.t.value*24)*.25*dn(-t.t*2),-.5*dn(-t.t*3));vi(E2[F],q(B*2.9,3.5,.1),$)}let I=F=>F.aur?je("#cfe8ff").multiplyScalar(.5):F.snow?je("#ffffff").multiplyScalar(.8):F.set==="sakura"?je("#ff9fc0").multiplyScalar(1.1):F.set==="autumn"?je("#ff9a3c").multiplyScalar(.9):je("#fff2b0").multiplyScalar(.5);Qo.col.value.copy(I(c)).lerp(I(f),d);let W=c.snow||c.set==="sakura"||c.set==="autumn";if(Qo.f.value=W?-1.5:.12,Qo.sz.value=Ui*(W?2.1:1.2),ca*=dn(-y*4),jh.uniforms.hit.value=ca,jh.uniforms.sp.value=cr?0:It((t.v-20)/45,0,1),Bp(!1),_n){let F=cr?0:ut(1,ca*.8);(He(F-zh)>.02||!F&&zh)&&(zh=F,T2.style.opacity=F),nn.render(bt,en)}else Qi.render()}var Dt,es,ao,fr,Ki=0,Jo=0,Os=()=>{if(Dt){Dt.resume();return}try{Dt=new(window.AudioContext||webkitAudioContext),es=Dt.createGain(),es.gain.value=ee.mute?0:.6,es.connect(Dt.destination);let n=Dt.createBuffer(1,Dt.sampleRate*3,Dt.sampleRate),e=n.getChannelData(0),t=0;for(let r=0;r<e.length;r++)t=t*.97+(oe()*2-1)*.03,e[r]=t*4+(oe()*2-1)*.12;let i=Dt.createBufferSource();i.buffer=n,i.loop=!0;let s=Dt.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=.4,ao=Dt.createGain(),ao.gain.value=.12,ao.f=s,i.connect(s).connect(ao).connect(es),i.start(),fr=Dt.createGain(),fr.gain.value=.55,fr.connect(es),Ki=Dt.currentTime+.1}catch{}},Ht=(n,e,t,i,s="sine",r,o)=>{let a=Dt.createOscillator(),l=Dt.createGain();a.type=s,a.frequency.setValueAtTime(n,e),r&&a.frequency.exponentialRampToValueAtTime(r,e+t),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.008),l.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(l).connect(o||es),a.start(e),a.stop(e+t+.05)},Is=(n,e,t)=>{let i=Dt.createBufferSource(),s=Dt.createBuffer(1,Dt.sampleRate*n,Dt.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(oe()*2-1)*(1-l/r.length)**2;i.buffer=s;let o=Dt.createBiquadFilter(),a=Dt.createGain();o.type="lowpass",o.frequency.value=t,a.gain.value=e,i.connect(o).connect(a).connect(es),i.start()},lr=n=>196*2**(n/12),dm=[0,3,5,7,10,12,15,17],A2={desert:[0,1,4,5,7,8,11,12],autumn:[0,2,4,7,9,12,14,16],canyon:[0,2,4,7,9,12,14,16],sakura:[0,1,5,7,8,12,13,17],karst:[0,2,4,7,9,12,14,16],venice:[0,4,5,7,11,12,16,17],fjord:[0,2,3,7,9,12,14,15],aurora:[0,2,3,7,9,12,14,15]},R2=0;function C2(){if(!Dt||ee.mute||Dt.state!=="running")return;let n=ge,e=Dt.currentTime,t=Nt==="play"&&!n.air;if(ao.gain.setTargetAtTime(Nt==="play"?t?.12+ut(.5,n.v*.011):.07:.1,e,.08),ao.f.frequency.setTargetAtTime(500+n.v*38,e,.1),oe()<.008){let s=1900+oe()*1700;for(let r=0;r<2+oe()*3;r++)Ht(s*(1+oe()*.1),e+r*.11,.08,.018,"sine",s*1.3)}Ki<e-.3&&(Ki=e+.05);let i=Nt==="play";for(;Ki<e+.13;){let s=Jo%16,r=[0,0,-4,-2][(Jo>>4)%4];if((i||s%4===0)&&(s%8===0&&Ht(84,Ki,.24,.34,"sine",44,fr),(s===6||s===11||s===14)&&Ht(150,Ki,.13,.2,"sine",95,fr),[0,3,6,8,11,14].includes(s))){let o=lr(r+(A2[pt[ga(n.d)].set]||dm)[(Jo*5+(Jo>>4)*3)%8]);Ht(o,Ki,.32,.1,"sine",0,fr),Ht(o*4,Ki,.07,.025,"sine",0,fr)}Ki+=i?.125:.16,Jo++}}var Fs=(n,e)=>{if(!Dt||ee.mute)return;let t=Dt.currentTime;n==="gem"&&Ht(lr(24+dm[R2++%6]),t,.18,.09,"triangle"),n==="splash"&&Is(.6,.5*e+.1,2600),n==="launch"&&(Ht(130,t,.4,.3,"triangle",520),Is(.4,.3,1800)),n==="heart"&&[0,4,7,12].forEach((i,s)=>Ht(lr(19+i),t+s*.06,.3,.1,"triangle")),(n==="rex"||n==="rexlose")&&(Ht(150,t,1.1,.5,"sawtooth",45),Ht(98,t+.05,1.2,.4,"square",38),Is(1.1,.5,700)),n==="screech"&&Ht(1500,t,.35,.09,"sawtooth",820),n==="drop"&&Ht(1250,t,1.35,.07,"sine",240),n==="bomb"&&(Is(.5,.55,900),Ht(95,t,.4,.4,"sine",38)),n==="mission"&&[0,4,7,12].forEach((i,s)=>Ht(lr(24+i),t+s*.08,.35,.08,"triangle")),n==="bite"&&(Is(.3,.7,1600),Ht(90,t,.25,.5,"square",40)),n==="warn"&&(Ht(880,t,.09,.12,"square"),Ht(880,t+.16,.09,.12,"square")),n==="whale"&&(Ht(210,t,1.5,.16,"sine",420),Ht(330,t+.5,1.3,.1,"sine",190)),n==="fall"&&(Is(1.6,.6,1500),Ht(700,t,1.1,.07,"sine",180)),n==="win"&&[0,4,7,12,16,19,24].forEach((i,s)=>Ht(lr(12+i),t+s*.1,.6,.1,"triangle")),n==="jump"&&Ht(260,t,.3,.13,"triangle",620),n==="boost"&&(Is(.7,.35,4200),Ht(300,t,.4,.1,"sawtooth",900)),n==="hit"&&(Ht(150,t,.25,.4,"square",55),Is(.25,.5,900)),(n==="buy"||n==="place")&&[0,5,7,12].forEach((i,s)=>Ht(lr(12+i),t+s*.07,.4,.09,"triangle")),n==="evolve"&&[0,3,7,12,15,19].forEach((i,s)=>Ht(lr(7+i),t+s*.09,.7,.1,"triangle"))},Nt="home",mo=null,Qh=0,_a=0,nc=!1;var ef=0,us=!1,ns=new Set,P2=Ie("c");P2.addEventListener("pointerdown",n=>{n.preventDefault(),mo===null&&(mo=n.pointerId,Qh=n.clientX,_a=0,nc=!0,Os(),Nt==="home"&&ym())});addEventListener("pointermove",n=>{if(n.pointerId!==mo||Nt!=="play")return;let e=ut(64,innerWidth*.15),t=n.clientX-Qh;_a=It(t/e,-1,1),He(t)>e&&(Qh=n.clientX-Math.sign(t)*e)});var pm=n=>{n.pointerId===mo&&(mo=null,nc=!1,_a=0,us&&_m())};addEventListener("pointerup",pm);addEventListener("pointercancel",pm);addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",n=>{if(!(n.target.tagName==="BUTTON"&&(n.code==="Space"||n.code==="Enter"))&&(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault(),!n.repeat)){if(n.code==="Escape"||n.code==="KeyP"){Nt!=="over"&&RR.back();return}n.code==="Space"&&(Os(),Nt==="home"?ym():Nt==="over"&&Ie("next").click()),ns.add(n.code)}});addEventListener("keyup",n=>{ns.delete(n.code),n.code==="Space"&&us&&_m()});var mm=()=>{ns.clear(),mo=null,nc=!1,_a=0,us&&(us=!1,ge.pow=0,Ie("meter").hidden=!0,Ie("pull").hidden=Ie("nav").hidden=!1),Nt==="play"&&vf()};addEventListener("blur",mm);document.addEventListener("visibilitychange",()=>{document.hidden?(mm(),Dt?.suspend()):Dt&&Nt!=="paused"&&Dt.resume()});var I2=()=>_a||(ns.has("ArrowRight")||ns.has("KeyD")?1:0)-(ns.has("ArrowLeft")||ns.has("KeyA")?1:0),sn=n=>ft(n).toLocaleString(),wt=(n,e)=>{Ie(n).hidden=!e},L2=['<path d="M7 5v8a9 9 0 0 0 18 0V5M16 22v7" fill="none" stroke="#e0a86a" stroke-width="5" stroke-linecap="round"/><path d="M7 6q9 8 18 0" fill="none" stroke="#8cc24f" stroke-width="3"/>','<ellipse cx="16" cy="16" rx="13" ry="10" fill="#7a5232"/><ellipse cx="16" cy="14" rx="13" ry="9" fill="#e0aa6b"/><ellipse cx="16" cy="14" rx="7" ry="4.6" fill="none" stroke="#a8713d" stroke-width="2"/>','<path d="M2 18L16 5l14 13q-7-4-14-1Q9 14 2 18z" fill="#7ed04b"/><path d="M16 17v11M10 28h12" stroke="#e6d3bb" stroke-width="3" stroke-linecap="round"/>','<path d="M16 2l11 10-11 18L5 12z" fill="#ffb52e"/><path d="M16 2l5 10-5 18z" fill="#ffe09a"/>'],D2=["Launch","Board","Glider","Amber"],ua=Ie("toast"),Zl=0;function ji(n,e,t=1.6){if(ua.textContent=n,e){let i=document.createElement("small");i.textContent=e,ua.append(i)}ua.classList.add("on"),Zl=t}function mf(){Ie("bank").textContent=sn(ee.amber),Ie("ups").innerHTML=D2.map((e,t)=>`<button data-i="${t}" ${ee.up[t]>=Wh||ee.amber<Xl(t)?"disabled":""}><svg viewBox="0 0 32 32">${L2[t]}</svg><span>${e}</span><small>Level ${ee.up[t]+1}</small><em>${ee.up[t]>=Wh?"Max":sn(Xl(t))}</em></button>`).join("");let n=ee.up.reduce((e,t)=>e+t);Ie("sub").textContent=rs()<4?`${Wl[rs()]}: evolves in ${6-n%6} upgrade${6-n%6>1?"s":""}`:Wl[4]}Ie("ups").onclick=n=>{let e=n.target.closest("button");if(!e||e.disabled)return;let t=+e.dataset.i,i=rs();Os(),ee.amber-=Xl(t),ee.up[t]++,hs(),ge.gl=ur(),rs()>i?(pf(),Fs("evolve"),ji(Wl[rs()],"You evolved. New outfit and board in your Locker.",2.6),oo(.8)):Fs("buy"),mf()};var gm=()=>{Ie("snd").innerHTML=`<svg width="24" height="22" viewBox="0 0 24 22"><path d="M2 7h5l6-5v18l-6-5H2z" fill="#fff"/>${ee.mute?'<path d="M16 8l6 6M22 8l-6 6" stroke="#fff" stroke-width="2.4"/>':'<path d="M16 7q3 4 0 8M19 4q6 7 0 14" fill="none" stroke="#fff" stroke-width="2.4"/>'}</svg>`};Ie("snd").onclick=()=>{ee.mute=!ee.mute,hs(),Os(),es&&(es.gain.value=ee.mute?0:.6),gm()};var Hl=n=>n<3||ee.diff===0&&n<5||(ee.lv[n-1]||0)>0||(ee.lv[n]||0)>0,vm=n=>"\u2605".repeat(n)+"\u2606".repeat(3-n),gf=()=>ee.dy.d===jl();function xm(){Ie("wn").textContent=Ze?Ze.daily?"Daily ride":Ze.n:yt<0?"Whole world":pt[yt].n,Ie("upb").classList.toggle("new",ee.up.some((n,e)=>n<Wh&&ee.amber>=Xl(e))),Ie("lock").classList.toggle("new",ee.news>0),Ie("where").classList.toggle("new",!gf()&&ee.runs>2),wt("goal",!!Ze),Ze&&(Ie("goal").textContent=Ze.y(ia()))}var U2=n=>n.c!==void 0?`Win the ${Kl[n.c].n} challenge`:n.a!==void 0?`${sn(n.a)} amber`:n.s!==void 0?`${n.s} stars (you have ${cm()})`:n.r!==void 0?`Finish ${pt[n.r].n}`:n.e?`Evolve to ${Wl[n.e]}`:"Yours from the start",wp=()=>Object.keys(gr).flatMap(n=>gr[n].map((e,t)=>vr(n,t)?n+t:0).filter(Boolean)),Mn="w",is=null;function N2(){Nt="locker",Os(),ee.news=0,hs(),ge.show=1,is={...ee.look};for(let n in is)vr(n,is[n])||(is[n]=n==="w"?0:-1);wt("home",!1),wt("locker",!0),ic(!0)}function ic(n){let e=gr[Mn];Ie("lb").textContent=sn(ee.amber);for(let u of document.querySelectorAll("#locker .tabs button"))u.setAttribute("aria-selected",u.dataset.k===Mn);let t=n?0:Ie("cards").scrollLeft,i=n?0:Ie("cards").scrollTop,s=[...Mn==="w"?[]:[-1],...e.keys()];Ie("cards").innerHTML=s.map(u=>{let h=u<0?{n:"Evolving"}:e[u],c=vr(Mn,u);return`<button data-i="${u}" class="${is[Mn]===u?"on":""} ${c?"":"no"}"><img alt="" src="${S2(Mn,u<0?rs():u)}"><span>${h.n}</span><small>${c?ee.look[Mn]===u?"Wearing":"":h.how.a?sn(h.how.a):h.how.s?`\u2605 ${h.how.s}`:"Locked"}</small></button>`}).join(""),Ie("cards").scrollLeft=t,Ie("cards").scrollTop=i;let r=is[Mn],o=r<0?{n:"Evolving",how:{}}:e[r],a=vr(Mn,r),l=ee.look[Mn]===r;Ie("ln").innerHTML=`${o.n}<small>${r<0?"Changes every time you evolve":a?o.w?"Leaves a colored wake":"Yours":U2(o.how)}</small>`,Ie("get").textContent=l&&a?"Wearing":a?"Wear it":o.how.a?"Buy":"Locked",Ie("get").disabled=l&&a||!a&&(!o.how.a||ee.amber<o.how.a),pf(is)}Ie("cards").onclick=n=>{let e=n.target.closest("button");e&&(is[Mn]=+e.dataset.i,Fs("gem"),ic())};for(let n of document.querySelectorAll("#locker .tabs button"))n.onclick=()=>{Mn=n.dataset.k,ic(!0)};Ie("get").onclick=()=>{let n=is[Mn];if(vr(Mn,n))Fs("buy");else{let e=gr[Mn][n].how.a;if(!e||ee.amber<e)return;ee.amber-=e,ee.own[Mn].push(n),Fs("evolve"),oo(.8)}ee.look[Mn]=n,hs(),ic()};Ie("lx").onclick=()=>Bs();function F2(n){Ze=null,yt=ee.at=n,hs(),Bs()}function Bs(){Nt="home",us=!1;for(let n in ee.look)vr(n,ee.look[n])||(ee.look[n]=n==="w"?0:-1);(ee.at>=pt.length||ee.at>=0&&!Hl(ee.at))&&(ee.at=0),yt=Ze?Ze.r:ee.at,xm(),wt("world",!1),wt("shop",!1),wt("locker",!1),Yy(),mi=[],ca=Di=0,Zl=0,ua.classList.remove("on"),ea=so=ta=0,Y_(),Bp(!0),pf(),mf(),gm(),wt("home",!0),wt("hud",!1),wt("over",!1),wt("paused",!1),wt("meter",!1),wt("pull",!0),wt("nav",!0)}function ym(){us=!0,ef=0,wt("meter",!0),wt("pull",!1),wt("nav",!1)}function _m(){us=!1;let n=ge.pow;Jy(Qe(.08,n)),Nt="play",ee.runs++,hs(),wt("home",!1),wt("hud",!0)}function vf(){Nt="paused",wt("paused",!0)}function bm(){Os(),Nt="play",wt("paused",!1)}var Us="r",B2=()=>{Ie("dl").innerHTML=Ql.map((n,e)=>`<button data-i="${e}" aria-selected="${e===ee.diff}">${n.n}</button>`).join("")};function xf(n){Nt="menu",B2(),wt("world",!0);for(let i of document.querySelectorAll("#wt button"))i.setAttribute("aria-selected",i.dataset.k===Us);let e=Ie("wl"),t=n?0:e.scrollTop;if(Ie("wt").classList.toggle("three",nf()),Ie("wt").lastElementChild.hidden=!nf(),wt("dl",Us!=="l"),Us==="l"){H2(e),e.scrollTop=0;return}if(Us==="r")e.innerHTML=`<button class="all" data-i="-1">Ride the whole world<small>Endless, all ${pt.length} rivers. Best ${sn(ee.best)} m</small></button>`+pt.map((i,s)=>`<button data-i="${s}" ${Hl(s)?"":"disabled"} style="background:linear-gradient(120deg,#${i.top.getHexString()},#${i.shal.getHexString()})">${i.n}<small>${Hl(s)?i.y:"Finish the river before it"}</small><span class="st">${Hl(s)?vm(ee.lv[s]||0):""}</span></button>`).join("");else{let i=Rp(),s=gf();e.innerHTML=`<button class="all" data-c="d">Daily ride: ${i.kind}<small>${pt[i.r].n}. ${i.y(i.x[ee.diff])}. ${s?`Done today, ${ee.dy.s} day${ee.dy.s>1?"s":""} in a row`:`Win ${i.p+ut(5,tf())*20} amber`}</small><span class="st">${s?"\u2713":""}</span></button>`+Kl.map((r,o)=>`<button data-c="${o}" style="background:linear-gradient(120deg,#${pt[r.r].top.getHexString()},#${pt[r.r].shal.getHexString()})">${r.n}<small>${r.y(r.x[ee.diff])}. ${ee.ch[o]?"Won":`Win ${r.p} amber`}</small><span class="st">${ee.ch[o]?"\u2713":""}</span></button>`).join("")+"<h3>Missions</h3>"+ee.ms.map(r=>{let o=ts[r.i];return`<div class="ms">${o[2]}<small>${o[3]} amber</small><i><b style="transform:scaleX(${ut(1,r.p/o[1])})"></b></i></div>`}).join("")}e.scrollTop=t}var tf=()=>ee.dy.d===jl()||ee.dy.d===Ap(Date.now()-864e5)?ee.dy.s:0;Ie("where").onclick=()=>{Os(),Us=Ze?"c":"r",xf(!0)};for(let n of document.querySelectorAll("#wt button"))n.onclick=()=>{Us=n.dataset.k,xf(!0)};Ie("wl").onclick=n=>{let e=n.target.closest("button");!e||e.disabled||(e.dataset.c!==void 0?(Ze=e.dataset.c==="d"?Rp():{...Kl[+e.dataset.c],i:+e.dataset.c},Bs()):F2(+e.dataset.i))};Ie("wx").onclick=Bs;Ie("dl").onclick=n=>{let e=n.target.closest("button");e&&(ee.diff=+e.dataset.i,hs(),xf())};Ie("lock").onclick=N2;Ie("upb").onclick=()=>{Os(),Nt="menu",mf(),wt("home",!1),wt("shop",!0)};Ie("sx").onclick=()=>{wt("shop",!1),wt("home",!0),xm(),Nt="home"};Ie("redo").onclick=Bs;Ie("pause").onclick=vf;Ie("resume").onclick=bm;Ie("quit").onclick=()=>{wt("paused",!1),Sm()};Ie("next").onclick=()=>{Ze?ge.ok&&(Ze=null):ge.win&&(ee.at=yt<pt.length-1?yt+1:-1),hs(),Bs()};var nf=()=>!!window.BP&&!!BP.submit,O2=[1,1.5,2],k2=(n,e)=>Math.round((e+n.gems*5+(Ze&&n.ok?500:0))*O2[ee.diff]),Jl={world:"rockyrapids",daily:"rockyrapidsday"},sf=n=>BP.load().then(e=>n?e.rpc("leaderboard_today",{g:Jl.daily,lim:10}):e.rpc("leaderboard",{g:Jl.world,lim:10})).then(e=>{if(e.error)throw e.error;return e.data}),z2=n=>String(n).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Mm=()=>BP.hasSession()?BP.load().then(n=>n.auth.getSession()).then(n=>n.data?.session?.user?.user_metadata?.username||""):Promise.resolve(""),Ep=(n,e)=>n.length?`<ol class="lb">${n.map(t=>`<li${e&&t.username.toLowerCase()===e.toLowerCase()?' class="me"':""}><span>${+t.rank}</span><b>${z2(t.username)}</b><i>${sn(+t.score)}</i></li>`).join("")}</ol>`:"<p>No scores yet. Be the first!</p>";function H2(n){n.innerHTML="<p>Loading the leaderboards</p>",Promise.all([sf(1),sf(0),Mm()]).then(([e,t,i])=>{Us==="l"&&(n.innerHTML=`<h3>Today's daily ride</h3>${Ep(e,i)}<h3>Ride the whole world</h3>${Ep(t,i)}<p>1 point a metre and 5 for each amber. Normal scores 1.5 times as much and Wild scores double. The daily board starts fresh at midnight Eastern.${i?"":' <a href="/#games">Sign in on the home page</a> to get on the board.'}</p>`)}).catch(()=>{Us==="l"&&(n.innerHTML="<p>The leaderboards did not load. Check your connection and try again.</p>")})}function G2(n,e){let t=!!(Ze&&Ze.daily);if(!nf()||!t&&(Ze||yt>=0)||e<50)return;let i=k2(n,e),s=Ie("olb");s.hidden=!1,s.textContent=`${sn(i)} points. Saving your score`,BP.submit(t?Jl.daily:Jl.world,i).then(async r=>{if(ge!==n)return;if(r==="guest"){s.innerHTML=`${sn(i)} points. <a href="/#games">Sign in on the home page</a> to get on the leaderboard.`;return}if(r!=="saved"){s.textContent=`${sn(i)} points. This score could not be saved.`;return}let o="";try{let[a,l]=await Promise.all([sf(t),Mm()]),u=a.find(h=>h.username.toLowerCase()===l.toLowerCase());u&&(o=` You're number ${+u.rank} ${t?"today":"in the world ride"}!`)}catch{}ge===n&&(s.textContent=`${sn(i)} points saved.${o}`)})}function Sm(){Nt="over",Ie("olb").hidden=!0;let n=ge,e=ut(ft(n.d),ni()),t=1+ee.up[3]*.25,i=wp(),s=n.st,r=(e*.04+n.gems*1.5+n.bonus+(n.win?25:0))*t,o=!1;n.ok=!!(n.win&&(!Ze||Ze.goal(n,ia()))),s.gem=n.gems,s.m=e,s.win=n.win&&!Ze?1:0,s.clean=n.win&&!n.lost?1:0,s.chal=Ze&&n.ok?1:0;let a=n.gems/Qe(1,n.tot),l=a>=.35,u=n.lost<=1,h=1+l+u;s.star3=n.win&&!Ze&&h===3?1:0,wt("hud",!1),wt("over",!0);let c=(p,v,g,m,y,_,x)=>{Ie("ot").textContent=p,Ie("stars").textContent=v,Ie("od").textContent=g,Ie("op").innerHTML=m,Ie("on").textContent=y,Ie("next").textContent=_,wt("redo",x)},f="";if(Ze&&n.ok){let p=0;Ze.daily?gf()||(p=Ze.p+ut(5,tf())*20,ee.dy={d:jl(),s:tf()+1}):ee.ch[Ze.i]||(p=Ze.p,ee.ch[Ze.i]=1),r+=p,c(Ze.daily?"Daily ride won!":`${Ze.n} won!`,"",`+${sn(r)} amber`,p?`<p>That includes a ${sn(p)} amber prize</p>`:"<p>You already have this prize</p>","","Keep going",!0)}else if(Ze)c(n.win?"So close!":"Try that again","",`+${sn(r)} amber`,`<p>${Ze.y(ia())}${Ze.now&&n.win?`. You got ${Ze===null?"":Ze.tw.time?n.t.toFixed(1)+" s":Ze.now(n,ia())}`:""}</p>`,"","Try again",!1);else if(n.win)ee.lv[yt]=Qe(ee.lv[yt]||0,h),c(`${pt[yt].n} complete!`,vm(h),`+${sn(r)} amber`,`<ul><li>\u2605 Reached the finish</li><li>${l?"\u2605":"\u2606"} Grab 35% of the amber (${ft(a*100)}%)</li><li>${u?"\u2605":"\u2606"} Lose 1 heart or fewer (lost ${n.lost})</li></ul>`,"",yt<pt.length-1?"Next river":"Ride the world",!0);else{yt<0&&(o=e>ee.best,o&&(ee.best=e));let p=ni()-e;c(o?"New best!":{croc:"Chomp!",hippo:"Chomp!",shark:"Chomp!",fish:"Fish slap!",swoop:"Swooped!",bomb:"Splash down!",rex:"The T-rex got you!",yeti:"Snowballed!",ufo:"Beamed up!",kraken:"The kraken got you!",rock:"Bonk!",log:"Bonk!"}[n.why]||"Run over","",`${sn(e)} m`,`+${sn(r)} amber`,yt<0?o?"":`Best ${sn(ee.best)} m`:`${sn(p)} m from the finish.${p<ni()*.2?" So close!":""}`,"Try again",!1)}ee.amber+=Math.round(r),ee.ms=ee.ms.map(p=>{let v=ts[p.i];if(p.p+=s[v[0]]||0,p.p<v[1])return p;ee.amber+=v[3],ee.md++,f+=`${v[2]}: done! +${v[3]} amber. `;let g=ee.ms.map(y=>y.i),m=ee.mn;for(;g.includes(m%ts.length);)m++;return ee.mn=(m+1)%ts.length,{i:m%ts.length,p:0}}),f&&Fs("mission");let d=wp().filter(p=>!i.includes(p)).map(p=>gr[p[0]][+p.slice(1)].n);d.length&&(ee.news+=d.length,f+=`Unlocked in your Locker: ${d.join(", ")}!`),f&&(Ie("on").textContent=f),G2(n,e),n.ok&&(Fs("win"),V2()),hs()}var V2=()=>{for(let n=0;n<150;n++){let e=tt(ge.d)+oe()*18-9;Hn(e,jt(ge.d)+7+oe()*3,-ge.d-oe()*14,oe()*6-3,oe()*7,oe()*4-2,1.8,.12+oe()*.16,1)}},W2='<path d="M12 21C-6 9 4-3 12 4c8-7 18 5 0 17z" fill="F" stroke="#fff" stroke-width="1.6"/>',Tp="",Hh=0;function X2(n){if(Hh-=n,Hh>0)return;Hh=.06;let e=ge;Ie("hd").textContent=`${sn(ni()>1e8?e.d:Qe(0,ni()-e.d))} m`;{let t=da().one?1:cs().hp,i=e.hp+"/"+t;i!==Tp&&(Tp=i,Ie("hp").innerHTML=Array.from({length:Qe(e.hp,t)},(s,r)=>`<svg viewBox="0 0 24 22">${W2.replace("F",r<e.hp?"#ff2f4f":"#0006")}</svg>`).join("")),wt("prog",ni()<1e8),Ie("pb").style.transform=`scaleX(${ut(1,e.d/ni())})`}Ie("hs").textContent=Ze&&Ze.now?Ze.now(e,ia()):"",Ie("hg").textContent=sn(e.gems),Ie("gb").style.transform=`scaleX(${e.gl/ur()})`;{let t=ee.runs<4&&e.t<9;wt("glide",e.air&&e.at>.15&&e.t>1||t),Ie("gl").textContent=ee.runs<4?e.air&&e.t>1?"Hold to glide":"Drag to steer":"",Ie("gb").parentNode.hidden=!e.air}}function Y2(){for(let[n,e,t]of ln){if(Fs(n==="big"?"":n,e),n==="launch"&&(cr||(Di=.5),oo(.8),e&&ji("Perfect!","",.8)),n==="splash"&&(oo(e),cr||(Di=e*.5)),n==="big"&&ji(`${e.toFixed(1)} s in the air`,"",1.2),n==="hit"&&(ca=1,cr||(Di=.9),oo(.7)),n==="hit"&&window.NATIVE?.buzz("Heavy"),(n==="bite"||n==="jump"||n==="heart")&&window.NATIVE?.buzz("Medium"),n==="boost"&&oo(.35),n==="rex"&&ji({rex:"T-rex!",yeti:"Yeti!",ufo:"UFO!",kraken:"Kraken!"}[e],"Get out of the red rings",2.4),n==="rexlose"&&ji("You got away!","+25 amber",1.8),n==="bomb"){let i=tt(e.d)+e.u;cr||(Di=Qe(Di,.45));for(let s=0;s<34;s++)Hn(i+oe()*2-1,jt(e.d)+.2,-e.d+oe()*2-1,oe()*7-3.5,3+oe()*8,oe()*4-2-ge.v*.4,.8,oe()<.4?.8:.15,.8)}if(n==="bite"){cr||(Di=.8);for(let i=0;i<50;i++)Hn(tt(ge.d+5)+e+oe()*3-1.5,jt(ge.d)+.2,-ge.d-5+oe()*3-1.5,oe()*8-4,3+oe()*8,-ge.v*.7,.8,oe()<.4?.8:.16,.8)}if(n==="fall"&&ji("Waterfall!","Hold to glide",1.3),n==="whale"&&ji("Whale!","",1.2),n==="heart"&&ji("+1 heart","",.9),n==="place"&&ji(pt[e].n,pt[e].y,2.6),n==="gem"){let i=tt(e.d)+e.u;for(let s=0;s<5;s++)Hn(i,e.y,-e.d,oe()*4-2,oe()*4,-ge.v*.8,.35,.07,1)}}ln=[]}var rf=0,Ol=0;function q2(n,e,t){for(let i=0;i<n;i++)if(Qy(e??I2(),t??(nc||ns.has("Space")||ns.has("ArrowUp"))),Y2(),ge.mode==="over"&&Nt==="play"){Sm();return}}function wm(n){window.HALT||requestAnimationFrame(wm);let e=(n-rf)/1e3;rf=n;let t=ut(e||.016,.05);if(!document.hidden){if(us?(ef+=t,ge.pow=.5-.5*Ne(ef*2.5),Ie("nd").style.left=`calc(${ge.pow*100}% - 4px)`):Nt==="home"&&(ge.pow=ot(ge.pow,0,.1)),Nt==="play"){Ol+=t;let i=ft(Ol/Tt);Ol-=i*Tt,i&&q2(i),Sp(t,Ol/Tt),X2(t)}else{if(Nt==="over"&&ge.win){ge.v*=dn(-t*.7);let i=jt(ge.d);ge.d+=ge.v*t,ge.y=Qe(0,ge.y-6*t),ge.w=jt(ge.d)+ge.y}ge.pd=ge.d,ge.pu=ge.u,ge.py=ge.y,ge.pw=ge.w,Sp(Nt==="paused"?0:t,1)}Zl-=t,Zl<0&&ua.classList.remove("on"),C2(),$2(e*1e3)}}var na=[],Gl=50,Gh=!1,Em=0;function of(n){os=n;let e=lf[n];e.w&&Pn.getRenderTarget().setSize(e.w,e.h),!e.every!=!!Pn.material.defines.NOREF&&(e.every?delete Pn.material.defines.NOREF:Pn.material.defines.NOREF=1,Pn.material.needsUpdate=!0),ma(),Gl=20,na=[]}function $2(n){if(Gh||n>300||n<=0||Gl-- >0||(na.push(n),na.length<45))return;let e=na.sort((t,i)=>t-i)[22];Em=Math.round(1e3/e),na=[],!(e<=20)&&(_n?os<3?(of(os+1),Ph({lite:Yl.lite,l:os})):(Gh=!0,e>31&&e<35.5&&(of(1),Ph({lite:Yl.lite,l:1}))):Ui>1?(Ui=Qe(1,Ui*.8),ma(),Gl=20):(Ph({lite:!0,l:0}),Ui>.75?(Ui=.75,ma(),Gl=20):Gh=!0))}if(_n){let n=new Set;bt.traverse(e=>{let t=e.material;if(t&&t.isShaderMaterial&&!n.has(t)){n.add(t);let i=t.fragmentShader,s=i.lastIndexOf("}");t.fragmentShader=i.slice(0,s)+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}})}try{ma(),Bs(),_n&&(os&&of(os),nn.compile(bt,en),nn.setRenderTarget(Pn.getRenderTarget()),nn.compile(bt,en),nn.setRenderTarget(null)),window.READY=!0,Ie("lbar").classList.add("full"),Ie("lt").textContent="Let\u2019s surf!",setTimeout(()=>{Ie("load").classList.add("out"),setTimeout(()=>Ie("load").remove(),650)},Qe(350,2200-performance.now())),Ie("c").addEventListener("webglcontextrestored",()=>location.reload()),window.RR={back(){return Nt==="play"?(us||vf(),!1):Nt==="paused"?(bm(),!1):Nt==="home"?!0:(Bs(),!1)}},requestAnimationFrame(n=>{rf=n,wm(n)})}catch(n){console.error(n),Ie("lt").textContent="This game needs 3D graphics, which are turned off or unavailable in this browser."}window.bpBugGame=()=>`Rocky Rapids (${Ze?Ze.n:yt<0?"whole world":pt[yt].n}, ${Ql[ee.diff].n}, ${ft(ge.d)} m, ${Em||"?"} fps, picture ${_n?os+1:"full"})`;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
