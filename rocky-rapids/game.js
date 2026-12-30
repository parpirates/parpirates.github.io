/* (c) 2026 Bluegrass Pixel Co. All rights reserved. */
(()=>{var w0=0,nd=1,S0=2;var yp=1,Th=2,Ki=3,Di=0,Mn=1,$t=2,Li=0,Wr=1,Is=2,id=3,sd=4,E0=5,er=100,T0=101,A0=102,R0=103,C0=104,P0=200,I0=201,L0=202,D0=203,nu=204,iu=205,U0=206,N0=207,F0=208,B0=209,O0=210,k0=211,z0=212,H0=213,G0=214,su=0,ru=1,ou=2,$r=3,au=4,lu=5,cu=6,uu=7,Ah=0,V0=1,W0=2,Ps=0,Rh=1,Ch=2,Ph=3,ia=4,Ih=5,Lh=6,Dh=7,rd="attached",X0="detached",_p=300,Zr=301,Jr=302,hu=303,fu=304,kl=306,sr=1e3,ir=1001,du=1002,Kn=1003,q0=1004;var Na=1005;var Gn=1006,_c=1007;var bi=1008;var es=1009,bp=1010,Mp=1011,Wo=1012,Uh=1013,rr=1014,Mi=1015,On=1016,Nh=1017,Fh=1018,Kr=1020,wp=35902,Sp=1021,Ep=1022,ai=1023,Tp=1024,Ap=1025,Xr=1026,jr=1027,Bh=1028,Oh=1029,Rp=1030,kh=1031;var zh=1033,ul=33776,hl=33777,fl=33778,dl=33779,pu=35840,mu=35841,gu=35842,xu=35843,vu=36196,yu=37492,_u=37496,bu=37808,Mu=37809,wu=37810,Su=37811,Eu=37812,Tu=37813,Au=37814,Ru=37815,Cu=37816,Pu=37817,Iu=37818,Lu=37819,Du=37820,Uu=37821,pl=36492,Nu=36494,Fu=36495,Cp=36283,Bu=36284,Ou=36285,ku=36286;var ml=2300,zu=2301,bc=2302,od=2400,ad=2401,ld=2402;var Y0=3200,$0=3201;var Hh=0,Z0=1,Cs="",bn="srgb",lo="srgb-linear",zl="linear",Lt="srgb";var Ar=7680;var cd=519,J0=512,K0=513,j0=514,Pp=515,Q0=516,eg=517,tg=518,ng=519,ud=35044;var hd="300 es",ji=2e3,gl=2001,Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Hu=180/Math.PI;function hr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function mn(n,e,t){return Math.max(e,Math.min(t,n))}function ig(n,e){return(n%e+e)%e}function wc(n,e,t){return(1-t)*n+t*e}function Io(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],L=s[2],R=s[5],I=s[8];return r[0]=o*x+a*v+l*L,r[3]=o*g+a*_+l*R,r[6]=o*m+a*y+l*I,r[1]=c*x+h*v+u*L,r[4]=c*g+h*_+u*R,r[7]=c*m+h*y+u*I,r[2]=f*x+d*v+p*L,r[5]=f*g+d*_+p*R,r[8]=f*m+d*y+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new ht;function Ip(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sg(){let n=xl("canvas");return n.style.display="block",n}var fd={};function Oo(n){n in fd||(fd[n]=!0,console.warn(n))}function rg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function og(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ag(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _t={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(n.r=qr(n.r),n.g=qr(n.g),n.b=qr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cs?zl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dd=[.64,.33,.3,.6,.15,.06],pd=[.2126,.7152,.0722],md=[.3127,.329],gd=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[lo]:{primaries:dd,whitePoint:md,transfer:zl,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:pd,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:dd,whitePoint:md,transfer:Lt,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:pd,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}});var Rr,Gu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rr===void 0&&(Rr=xl("canvas")),Rr.width=e.width,Rr.height=e.height;let i=Rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lg=0,vl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ec(s[o].image)):r.push(Ec(s[o]))}else r=Ec(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cg=0,Vn=class n extends Ls{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ir,s=ir,r=Gn,o=bi,a=ai,l=es,c=n.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=hr(),this.name="",this.source=new vl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=_p;Vn.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,L=(m+1)/2,R=(h+f)/4,I=(u+x)/4,C=(p+g)/4;return _>y&&_>L?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=R/i,r=I/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=C/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vu=class extends Ls{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Vu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yl=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wu=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let L=Math.sqrt(_),R=Math.atan2(L,m*v);g=Math.sin(g*R)/L,a=Math.sin(a*R)/L}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new F,vd=new Fn,Ui=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Ba.subVectors(this.max,Lo),Cr.subVectors(e.a,Lo),Pr.subVectors(e.b,Lo),Ir.subVectors(e.c,Lo),ws.subVectors(Pr,Cr),Ss.subVectors(Ir,Pr),Ys.subVectors(Cr,Ir);let t=[0,-ws.z,ws.y,0,-Ss.z,Ss.y,0,-Ys.z,Ys.y,ws.z,0,-ws.x,Ss.z,0,-Ss.x,Ys.z,0,-Ys.x,-ws.y,ws.x,0,-Ss.y,Ss.x,0,-Ys.y,Ys.x,0];return!Ac(t,Cr,Pr,Ir,Ba)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Cr,Pr,Ir,Ba))?!1:(Oa.crossVectors(ws,Ss),t=[Oa.x,Oa.y,Oa.z],Ac(t,Cr,Pr,Ir,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qi=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,Fa=new Ui,Cr=new F,Pr=new F,Ir=new F,ws=new F,Ss=new F,Ys=new F,Lo=new F,Ba=new F,Oa=new F,$s=new F;function Ac(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ug=new Ui,Do=new F,Rc=new F,Ni=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ug.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Rc)),this.expandByPoint(Do.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new F,Cc=new F,ka=new F,Es=new F,Pc=new F,za=new F,Ic=new F,Xo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cc.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Es.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=Es.dot(this.direction),l=-Es.dot(ka),c=Es.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cc).addScaledVector(ka,f),d}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,s,r){Pc.subVectors(t,e),za.subVectors(i,e),Ic.crossVectors(Pc,za);let o=this.direction.dot(Ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,e);let l=a*this.direction.dot(za.crossVectors(Es,za));if(l<0)return null;let c=a*this.direction.dot(Pc.cross(Es));if(c<0||l+c>o)return null;let h=-a*Es.dot(Ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,fg)}lookAt(e,t,i){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ts.crossVectors(i,Zn),Ts.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ts.crossVectors(i,Zn)),Ts.normalize(),Ha.crossVectors(Zn,Ts),s[0]=Ts.x,s[4]=Ha.x,s[8]=Zn.x,s[1]=Ts.y,s[5]=Ha.y,s[9]=Zn.y,s[2]=Ts.z,s[6]=Ha.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],L=i[15],R=s[0],I=s[4],C=s[8],w=s[12],b=s[1],P=s[5],V=s[9],B=s[13],k=s[2],J=s[6],U=s[10],X=s[14],q=s[3],re=s[7],ce=s[11],we=s[15];return r[0]=o*R+a*b+l*k+c*q,r[4]=o*I+a*P+l*J+c*re,r[8]=o*C+a*V+l*U+c*ce,r[12]=o*w+a*B+l*X+c*we,r[1]=h*R+u*b+f*k+d*q,r[5]=h*I+u*P+f*J+d*re,r[9]=h*C+u*V+f*U+d*ce,r[13]=h*w+u*B+f*X+d*we,r[2]=p*R+x*b+g*k+m*q,r[6]=p*I+x*P+g*J+m*re,r[10]=p*C+x*V+g*U+m*ce,r[14]=p*w+x*B+g*X+m*we,r[3]=v*R+_*b+y*k+L*q,r[7]=v*I+_*P+y*J+L*re,r[11]=v*C+_*V+y*U+L*ce,r[15]=v*w+_*B+y*X+L*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,L=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,R=t*v+i*_+s*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=v*I,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*I,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*I,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*I,e[4]=_*I,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*I,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*I,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*I,e[8]=y*I,e[9]=(p*u*r-h*x*r-p*i*d+t*x*d+h*i*m-t*u*m)*I,e[10]=(o*x*r-p*a*r+p*i*c-t*x*c-o*i*m+t*a*m)*I,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*I,e[12]=L*I,e[13]=(h*x*s-p*u*s+p*i*f-t*x*f-h*i*g+t*u*g)*I,e[14]=(p*a*s-o*x*s-p*i*l+t*x*l+o*i*g-t*a*g)*I,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,_=l*h,y=l*u,L=i.x,R=i.y,I=i.z;return s[0]=(1-(x+m))*L,s[1]=(d+y)*L,s[2]=(p-_)*L,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(f+m))*R,s[6]=(g+v)*R,s[7]=0,s[8]=(p+_)*I,s[9]=(g-v)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vi.copy(this);let c=1/r,h=1/o,u=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ji){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,p;if(a===ji)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===gl)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ji){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,d=(i+s)*h,p,x;if(a===ji)p=(o+r)*u,x=-2*u;else if(a===gl)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Lr=new F,vi=new it,hg=new F(0,0,0),fg=new F(1,1,1),Ts=new F,Ha=new F,Zn=new F,yd=new it,_d=new Fn,Bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var _l=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dg=0,bd=new F,Dr=new Fn,$i=new it,Ga=new F,Uo=new F,pg=new F,mg=new Fn,Md=new F(1,0,0),wd=new F(0,1,0),Sd=new F(0,0,1),Ed={type:"added"},gg={type:"removed"},Ur={type:"childadded",child:null},Lc={type:"childremoved",child:null},wn=class n extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Bn,i=new Fn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ht}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ga.copy(e):Ga.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Uo,Ga,this.up):$i.lookAt(Ga,Uo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix($i),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};wn.DEFAULT_UP=new F(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new F,Zi=new F,Dc=new F,Ji=new F,Nr=new F,Fr=new F,Td=new F,Uc=new F,Nc=new F,Fc=new F,Bc=new Dt,Oc=new Dt,kc=new Dt,tr=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yi.subVectors(s,t),Zi.subVectors(i,t),Dc.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Zi),l=yi.dot(Dc),c=Zi.dot(Zi),h=Zi.dot(Dc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Bc.setScalar(0),Oc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,i),kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),Zi.subVectors(e,t),yi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,i),Fr.subVectors(r,i),Uc.subVectors(e,i);let l=Nr.dot(Uc),c=Fr.dot(Uc);if(l<=0&&c<=0)return t.copy(i);Nc.subVectors(e,s);let h=Nr.dot(Nc),u=Fr.dot(Nc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Nr,o);Fc.subVectors(e,r);let d=Nr.dot(Fc),p=Fr.dot(Fc);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Fr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Td.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Td,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Va={h:0,s:0,l:0};function zc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=ig(e,1),t=mn(t,0,1),i=mn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=zc(o,r,e+1/3),this.g=zc(o,r,e),this.b=zc(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=bn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let i=Lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return _t.fromWorkingColorSpace(Cn.copy(this),e),Math.round(mn(Cn.r*255,0,255))*65536+Math.round(mn(Cn.g*255,0,255))*256+Math.round(mn(Cn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(Cn.copy(this),t);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=bn){_t.fromWorkingColorSpace(Cn.copy(this),e);let t=Cn.r,i=Cn.g,s=Cn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(Va);let i=wc(As.h,Va.h,t),s=wc(As.s,Va.s,t),r=wc(As.l,Va.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Xe;Xe.NAMES=Lp;var xg=0,ts=class extends Ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=hr(),this.name="",this.blending=Wr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nu&&(i.blendSrc=this.blendSrc),this.blendDst!==iu&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wn=class extends ts{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new F,Wa=new fe,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ud,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Io(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Io(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Io(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Io(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array),s=Hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ud&&(e.usage=this.usage),e}};var bl=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ml=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},vg=0,oi=new it,Hc=new wn,Br=new F,Jn=new Ui,No=new Ui,pn=new F,wt=class n extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?Ml:bl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Jn.min,No.min),Jn.expandByPoint(pn),pn.addVectors(Jn.max,No.max),Jn.expandByPoint(pn)):(Jn.expandByPoint(No.min),Jn.expandByPoint(No.max))}Jn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Br.fromBufferAttribute(e,c),pn.add(Br)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;let c=new F,h=new F,u=new F,f=new fe,d=new fe,p=new fe,x=new F,g=new F;function m(C,w,b){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(x),a[w].add(x),a[b].add(x),l[C].add(g),l[w].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,w=v.length;C<w;++C){let b=v[C],P=b.start,V=b.count;for(let B=P,k=P+V;B<k;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new F,y=new F,L=new F,R=new F;function I(C){L.fromBufferAttribute(s,C),R.copy(L);let w=a[C];_.copy(w),_.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(R,w);let P=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,w=v.length;C<w;++C){let b=v[C],P=b.start,V=b.count;for(let B=P,k=P+V;B<k;B+=3)I(e.getX(B+0)),I(e.getX(B+1)),I(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new it,Zs=new Xo,Xa=new Ni,Rd=new F,qa=new F,Ya=new F,$a=new F,Gc=new F,Za=new F,Cd=new F,Ja=new F,Se=class extends wn{constructor(e=new wt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Gc.fromBufferAttribute(u,e),o?Za.addScaledVector(Gc,h):Za.addScaledVector(Gc.sub(t),h))}t.add(Za)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(Xa.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Xa,Rd)===null||Zs.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,L=_;y<L;y+=3){let R=a.getX(y),I=a.getX(y+1),C=a.getX(y+2);s=Ka(this,m,e,i,c,h,u,R,I,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Ka(this,o,e,i,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,L=_;y<L;y+=3){let R=y,I=y+1,C=y+2;s=Ka(this,m,e,i,c,h,u,R,I,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=Ka(this,o,e,i,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function yg(n,e,t,i,s,r,o,a){let l;if(e.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Di,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:n}}function Ka(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,$a);let h=yg(n,e,t,i,qa,Ya,$a,Cd);if(h){let u=new F;tr.getBarycoord(Cd,qa,Ya,$a,u),s&&(h.uv=tr.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=tr.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=tr.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};tr.getNormal(qa,Ya,$a,f.normal),h.face=f,h.barycoord=u}return h}var xn=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function p(x,g,m,v,_,y,L,R,I,C,w){let b=y/I,P=L/C,V=y/2,B=L/2,k=R/2,J=I+1,U=C+1,X=0,q=0,re=new F;for(let ce=0;ce<U;ce++){let we=ce*P-B;for(let Ne=0;Ne<J;Ne++){let mt=Ne*b-V;re[x]=mt*v,re[g]=we*_,re[m]=k,c.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[m]=R>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ne/I),u.push(1-ce/C),X+=1}}for(let ce=0;ce<C;ce++)for(let we=0;we<I;we++){let Ne=f+we+J*ce,mt=f+we+J*(ce+1),ne=f+(we+1)+J*(ce+1),me=f+(we+1)+J*ce;l.push(Ne,mt,me),l.push(mt,ne,me),q+=6}a.addGroup(d,q,w),d+=q,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Qr(n[t]);for(let s in i)e[s]=i[s]}return e}function _g(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Fi={clone:Qr,merge:Nn},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends ts{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wl=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new F,Pd=new fe,Id=new fe,gn=class extends wl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hu*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Id),t.subVectors(Id,Pd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Or=-90,kr=1,Xu=class extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Or,kr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Or,kr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Or,kr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Or,kr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Or,kr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Or,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Sl=class extends Vn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Zr,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qu=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Sl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Li});r.uniforms.tEquirect.value=t;let o=new Se(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Gn),new Xu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Vc=new F,wg=new F,Sg=new ht,_i=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vc.subVectors(i,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Vc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Ni,ja=new F,qo=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,g-d,y-m).normalize(),i[1].setComponents(l+r,f+c,g+d,y+m).normalize(),i[2].setComponents(l+o,f+h,g+p,y+v).normalize(),i[3].setComponents(l-o,f-h,g-p,y-v).normalize(),i[4].setComponents(l-a,f-u,g-x,y-_).normalize(),t===ji)i[5].setComponents(l+a,f+u,g+x,y+_).normalize();else if(t===gl)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Up(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Eg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var jn=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),L=v+1+c*(m+1),R=v+1+c*m;d.push(_,y,R),d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,Jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w1=`PhysicalMaterial material;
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
#endif`,S1=`struct PhysicalMaterial {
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
}`,E1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,Z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ug,batching_vertex:Ng,begin_vertex:Fg,beginnormal_vertex:Bg,bsdfs:Og,iridescence_fragment:kg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:$g,common:Zg,cube_uv_reflection_fragment:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:e1,emissivemap_pars_fragment:t1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:v1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:u1,fog_fragment:h1,fog_pars_fragment:f1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:x1,lights_toon_fragment:y1,lights_toon_pars_fragment:_1,lights_phong_fragment:b1,lights_phong_pars_fragment:M1,lights_physical_fragment:w1,lights_physical_pars_fragment:S1,lights_fragment_begin:E1,lights_fragment_maps:T1,lights_fragment_end:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:I1,map_fragment:L1,map_pars_fragment:D1,map_particle_fragment:U1,map_particle_pars_fragment:N1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:B1,morphinstance_vertex:O1,morphcolor_vertex:k1,morphnormal_vertex:z1,morphtarget_pars_vertex:H1,morphtarget_vertex:G1,normal_fragment_begin:V1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:q1,normal_vertex:Y1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:Z1,clearcoat_normal_fragment_maps:J1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:j1,opaque_fragment:Q1,packing:ex,premultiplied_alpha_fragment:tx,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:ux,skinbase_vertex:hx,skinning_pars_vertex:fx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:xx,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:_x,uv_pars_fragment:bx,uv_pars_vertex:Mx,uv_vertex:wx,worldpos_vertex:Sx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Ix,depth_frag:Lx,distanceRGBA_vert:Dx,distanceRGBA_frag:Ux,equirect_vert:Nx,equirect_frag:Fx,linedashed_vert:Bx,linedashed_frag:Ox,meshbasic_vert:kx,meshbasic_frag:zx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Wx,meshnormal_vert:Xx,meshnormal_frag:qx,meshphong_vert:Yx,meshphong_frag:$x,meshphysical_vert:Zx,meshphysical_frag:Jx,meshtoon_vert:Kx,meshtoon_frag:jx,points_vert:Qx,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ii={basic:{uniforms:Nn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Nn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Nn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Nn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Nn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Nn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Nn([Te.points,Te.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Nn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Nn([Te.common,Te.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Nn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Nn([Te.sprite,Te.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Nn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Nn([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ii.physical={uniforms:Nn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Qa={r:0,b:0,g:0},Ks=new Bn,rv=new it;function ov(n,e,t,i,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,y=p(v);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let y=p(_);y&&(y.isCubeTexture||y.mapping===kl)?(h===void 0&&(h=new Se(new xn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Qr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(Ks)),h.material.toneMapped=_t.getTransfer(y.colorSpace)!==Lt,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Se(new jn(2,2),new At({name:"BackgroundMaterial",uniforms:Qr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=_t.getTransfer(y.colorSpace)!==Lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(Qa,Dp(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:g}}function av(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,V,B,k){let J=!1,U=u(B,V,P);r!==U&&(r=U,c(r.object)),J=d(b,B,V,k),J&&p(b,B,V,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(b,P,V,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,V){let B=V.wireframe===!0,k=i[b.id];k===void 0&&(k={},i[b.id]=k);let J=k[P.id];J===void 0&&(J={},k[P.id]=J);let U=J[B];return U===void 0&&(U=f(l()),J[B]=U),U}function f(b){let P=[],V=[],B=[];for(let k=0;k<t;k++)P[k]=0,V[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,P,V,B){let k=r.attributes,J=P.attributes,U=0,X=V.getAttributes();for(let q in X)if(X[q].location>=0){let ce=k[q],we=J[q];if(we===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(we=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(we=b.instanceColor)),ce===void 0||ce.attribute!==we||we&&ce.data!==we.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function p(b,P,V,B){let k={},J=P.attributes,U=0,X=V.getAttributes();for(let q in X)if(X[q].location>=0){let ce=J[q];ce===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));let we={};we.attribute=ce,ce&&ce.data&&(we.data=ce.data),k[q]=we,U++}r.attributes=k,r.attributesNum=U,r.index=B}function x(){let b=r.newAttributes;for(let P=0,V=b.length;P<V;P++)b[P]=0}function g(b){m(b,0)}function m(b,P){let V=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;V[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),k[b]!==P&&(n.vertexAttribDivisor(b,P),k[b]=P)}function v(){let b=r.newAttributes,P=r.enabledAttributes;for(let V=0,B=P.length;V<B;V++)P[V]!==b[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function _(b,P,V,B,k,J,U){U===!0?n.vertexAttribIPointer(b,P,V,k,J):n.vertexAttribPointer(b,P,V,B,k,J)}function y(b,P,V,B){x();let k=B.attributes,J=V.getAttributes(),U=P.defaultAttributeValues;for(let X in J){let q=J[X];if(q.location>=0){let re=k[X];if(re===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){let ce=re.normalized,we=re.itemSize,Ne=e.get(re);if(Ne===void 0)continue;let mt=Ne.buffer,ne=Ne.type,me=Ne.bytesPerElement,Fe=ne===n.INT||ne===n.UNSIGNED_INT||re.gpuType===Uh;if(re.isInterleavedBufferAttribute){let _e=re.data,qe=_e.stride,tt=re.offset;if(_e.isInstancedInterleavedBuffer){for(let je=0;je<q.locationSize;je++)m(q.location+je,_e.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let je=0;je<q.locationSize;je++)g(q.location+je);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let je=0;je<q.locationSize;je++)_(q.location+je,we/q.locationSize,ne,ce,qe*me,(tt+we/q.locationSize*je)*me,Fe)}else{if(re.isInstancedBufferAttribute){for(let _e=0;_e<q.locationSize;_e++)m(q.location+_e,re.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let _e=0;_e<q.locationSize;_e++)g(q.location+_e);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let _e=0;_e<q.locationSize;_e++)_(q.location+_e,we/q.locationSize,ne,ce,we*me,we/q.locationSize*_e*me,Fe)}}else if(U!==void 0){let ce=U[X];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(q.location,ce);break;case 3:n.vertexAttrib3fv(q.location,ce);break;case 4:n.vertexAttrib4fv(q.location,ce);break;default:n.vertexAttrib1fv(q.location,ce)}}}}v()}function L(){C();for(let b in i){let P=i[b];for(let V in P){let B=P[V];for(let k in B)h(B[k].object),delete B[k];delete P[V]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let V in P){let B=P[V];for(let k in B)h(B[k].object),delete B[k];delete P[V]}delete i[b.id]}function I(b){for(let P in i){let V=i[P];if(V[b.id]===void 0)continue;let B=V[b.id];for(let k in B)h(B[k].object),delete B[k];delete V[b.id]}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function lv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==ai&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==es&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Mi&&!C)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=p>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function uv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new _i,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,_,d);for(let L=0;L!==_;++L)y[L]=t[L];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function hv(n){let e=new WeakMap;function t(o,a){return a===hu?o.mapping=Zr:a===fu&&(o.mapping=Jr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hu||a===fu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var eo=class extends wl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gr=4,Ld=[.125,.215,.35,.446,.526,.582],nr=20,Wc=new eo,Dd=new Xe,Xc=null,qc=0,Yc=0,$c=!1,Qs=(1+Math.sqrt(5))/2,zr=1/Qs,Ud=[new F(-Qs,zr,0),new F(Qs,zr,0),new F(-zr,0,Qs),new F(zr,0,Qs),new F(0,Qs,-zr),new F(0,Qs,zr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,qc,Yc),this._renderer.xr.enabled=$c,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:On,format:ai,colorSpace:lo,depthBuffer:!1},s=Nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,e,t)}return s}_compileMaterial(e){let t=new Se(this._lodPlanes[0],e);this._renderer.compile(t,Wc)}_sceneToCubeUV(e,t,i,s){let a=new gn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Dd),h.toneMapping=Ps,h.autoClear=!1;let d=new Wn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),p=new Se(new xn,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Dd),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;el(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zr||e.mapping===Jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Wc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ud[(s-r-1)%Ud.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Se(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*nr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let m=[],v=0;for(let I=0;I<nr;++I){let C=I/x,w=Math.exp(-C*C/2);m.push(w),I===0?v+=w:I<g&&(v+=2*w)}for(let I=0;I<m.length;I++)m[I]=m[I]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let y=this._sizeLods[s],L=3*y*(s>_-Gr?s-_+Gr:0),R=4*(this._cubeSize-y);el(t,L,R,3*y,2*y),l.setRenderTarget(t),l.render(u,Wc)}};function fv(n){let e=[],t=[],i=[],s=n,r=n-Gr+1+Ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Gr?l=Ld[o-n+Gr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let R=0;R<d;R++){let I=R%3*2/3-1,C=R>2?0:-1,w=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];v.set(w,x*p*R),_.set(f,g*p*R);let b=[R,R,R,R,R,R];y.set(b,m*p*R)}let L=new wt;L.setAttribute("position",new yt(v,x)),L.setAttribute("uv",new yt(_,g)),L.setAttribute("faceIndex",new yt(y,m)),e.push(L),s>Gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nd(n,e,t){let i=new ln(n,e,t);return i.texture.mapping=kl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function el(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function dv(n,e,t){let i=new Float32Array(nr),s=new F(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Fd(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Bd(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function pv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===hu||l===fu,h=l===Zr||l===Jr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new to(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new to(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gv(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let L=v[_+0],R=v[_+1],I=v[_+2];f.push(L,R,R,I,I,L)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let L=_+0,R=_+1,I=_+2;f.push(L,R,R,I,I,L)}}else return;let g=new(Ip(f)?Ml:bl)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yv(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*L*4*u),I=new yl(R,y,L,u);I.type=Mi,I.needsUpdate=!0;let C=_*4;for(let b=0;b<u;b++){let P=g[b],V=m[b],B=v[b],k=y*L*4*b;for(let J=0;J<P.count;J++){let U=J*C;d===!0&&(s.fromBufferAttribute(P,J),R[k+U+0]=s.x,R[k+U+1]=s.y,R[k+U+2]=s.z,R[k+U+3]=0),p===!0&&(s.fromBufferAttribute(V,J),R[k+U+4]=s.x,R[k+U+5]=s.y,R[k+U+6]=s.z,R[k+U+7]=0),x===!0&&(s.fromBufferAttribute(B,J),R[k+U+8]=s.x,R[k+U+9]=s.y,R[k+U+10]=s.z,R[k+U+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new fe(y,L)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function _v(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var El=class extends Vn{constructor(e,t,i,s,r,o,a,l,c,h=Xr){if(h!==Xr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xr&&(i=rr),i===void 0&&h===jr&&(i=Kr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Kn,this.minFilter=l!==void 0?l:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Np=new Vn,Od=new El(1,1),Fp=new yl,Bp=new Wu,Op=new Sl,kd=[],zd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),dn(t,i)}}function Tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Gd.set(i),n.uniformMatrix3fv(this.addr,!1,Gd),dn(t,i)}}function Av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Hd.set(i),n.uniformMatrix4fv(this.addr,!1,Hd),dn(t,i)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function Lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Od.compareFunction=Pp,r=Od):r=Np,t.setTexture2D(e||r,s)}function Bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Bp,s)}function Ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Op,s)}function kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fp,s)}function zv(n){switch(n){case 5126:return bv;case 35664:return Mv;case 35665:return wv;case 35666:return Sv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function Hv(n,e){n.uniform1fv(this.addr,e)}function Gv(n,e){let t=co(e,this.size,2);n.uniform2fv(this.addr,t)}function Vv(n,e){let t=co(e,this.size,3);n.uniform3fv(this.addr,t)}function Wv(n,e){let t=co(e,this.size,4);n.uniform4fv(this.addr,t)}function Xv(n,e){let t=co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qv(n,e){let t=co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yv(n,e){let t=co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $v(n,e){n.uniform1iv(this.addr,e)}function Zv(n,e){n.uniform2iv(this.addr,e)}function Jv(n,e){n.uniform3iv(this.addr,e)}function Kv(n,e){n.uniform4iv(this.addr,e)}function jv(n,e){n.uniform1uiv(this.addr,e)}function Qv(n,e){n.uniform2uiv(this.addr,e)}function ey(n,e){n.uniform3uiv(this.addr,e)}function ty(n,e){n.uniform4uiv(this.addr,e)}function ny(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Np,r[o])}function iy(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bp,r[o])}function sy(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Op,r[o])}function ry(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fp,r[o])}function oy(n){switch(n){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return $v;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return jv;case 36294:return Qv;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}var Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},$u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oy(t.type)}},Zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function ay(n,e,t){let i=n.name,s=i.length;for(Zc.lastIndex=0;;){let r=Zc.exec(i),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wd(t,c===void 0?new Yu(a,n,e):new $u(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Zu(a),Wd(t,u)),t=u}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ay(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Xd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ly=37297,cy=0;function uy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var qd=new ht;function hy(n){_t._getMatrix(qd,_t.workingColorSpace,n);let e=`mat3( ${qd.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case zl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+uy(n.getShaderSource(e),o)}else return s}function fy(n,e){let t=hy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dy(n,e){let t;switch(e){case Rh:t="Linear";break;case Ch:t="Reinhard";break;case Ph:t="Cineon";break;case ia:t="ACESFilmic";break;case Lh:t="AgX";break;case Dh:t="Neutral";break;case Ih:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new F;function py(){_t.getLuminanceCoefficients(tl);let n=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function gy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ko(n){return n!==""}function $d(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(n){return n.replace(vy,_y)}var yy=new Map;function _y(n,e){let t=lt[e];if(t===void 0){let i=yy.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ju(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(n){return n.replace(by,My)}function My(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function wy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function Sy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zr:case Jr:e="ENVMAP_TYPE_CUBE";break;case kl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ey(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Jr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ty(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ah:e="ENVMAP_BLENDING_MULTIPLY";break;case V0:e="ENVMAP_BLENDING_MIX";break;case W0:e="ENVMAP_BLENDING_ADD";break}return e}function Ay(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ry(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wy(t),c=Sy(t),h=Ey(t),u=Ty(t),f=Ay(t),d=my(t),p=gy(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(g=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ps?dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,fy("linearToOutputTexel",t.outputColorSpace),py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=Ju(o),o=$d(o,t),o=Zd(o,t),a=Ju(a),a=$d(a,t),a=Zd(a,t),o=Jd(o),a=Jd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,L=Xd(s,s.VERTEX_SHADER,_),R=Xd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(P){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(L).trim(),k=s.getShaderInfoLog(R).trim(),J=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,L,R);else{let X=Yd(s,L,"vertex"),q=Yd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+X+`
`+q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||k==="")&&(U=!1);U&&(P.diagnostics={runnable:J,programLog:V,vertexShader:{log:B,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(L),s.deleteShader(R),C=new Yr(s,x),w=xy(s,x)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,ly)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=R,this}var Cy=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ju(e),t.set(e,i)),i}},ju=class{constructor(e){this.id=Cy++,this.code=e,this.usedTimes=0}};function Py(n,e,t,i,s,r,o){let a=new _l,l=new Ku,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,P,V,B){let k=V.fog,J=B.geometry,U=w.isMeshStandardMaterial?V.environment:null,X=(w.isMeshStandardMaterial?t:e).get(w.envMap||U),q=X&&X.mapping===kl?X.image.height:null,re=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,we=ce!==void 0?ce.length:0,Ne=0;J.morphAttributes.position!==void 0&&(Ne=1),J.morphAttributes.normal!==void 0&&(Ne=2),J.morphAttributes.color!==void 0&&(Ne=3);let mt,ne,me,Fe;if(re){let Ut=Ii[re];mt=Ut.vertexShader,ne=Ut.fragmentShader}else mt=w.vertexShader,ne=w.fragmentShader,l.update(w),me=l.getVertexShaderID(w),Fe=l.getFragmentShaderID(w);let _e=n.getRenderTarget(),qe=n.state.buffers.depth.getReversed(),tt=B.isInstancedMesh===!0,je=B.isBatchedMesh===!0,D=!!w.map,A=!!w.matcap,W=!!X,S=!!w.aoMap,ae=!!w.lightMap,ee=!!w.bumpMap,ge=!!w.normalMap,he=!!w.displacementMap,ve=!!w.emissiveMap,xe=!!w.metalnessMap,T=!!w.roughnessMap,M=w.anisotropy>0,$=w.clearcoat>0,ie=w.dispersion>0,ue=w.iridescence>0,se=w.sheen>0,ze=w.transmission>0,Ae=M&&!!w.anisotropyMap,Be=$&&!!w.clearcoatMap,vt=$&&!!w.clearcoatNormalMap,ye=$&&!!w.clearcoatRoughnessMap,Oe=ue&&!!w.iridescenceMap,et=ue&&!!w.iridescenceThicknessMap,st=se&&!!w.sheenColorMap,ke=se&&!!w.sheenRoughnessMap,Mt=!!w.specularMap,dt=!!w.specularColorMap,kt=!!w.specularIntensityMap,z=ze&&!!w.transmissionMap,Re=ze&&!!w.thicknessMap,te=!!w.gradientMap,le=!!w.alphaMap,Ue=w.alphaTest>0,Le=!!w.alphaHash,ct=!!w.extensions,Kt=Ps;w.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let An={shaderID:re,shaderType:w.type,shaderName:w.name,vertexShader:mt,fragmentShader:ne,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:Fe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:je,batchingColor:je&&B._colorsTexture!==null,instancing:tt,instancingColor:tt&&B.instanceColor!==null,instancingMorph:tt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:lo,alphaToCoverage:!!w.alphaToCoverage,map:D,matcap:A,envMap:W,envMapMode:W&&X.mapping,envMapCubeUVHeight:q,aoMap:S,lightMap:ae,bumpMap:ee,normalMap:ge,displacementMap:f&&he,emissiveMap:ve,normalMapObjectSpace:ge&&w.normalMapType===Z0,normalMapTangentSpace:ge&&w.normalMapType===Hh,metalnessMap:xe,roughnessMap:T,anisotropy:M,anisotropyMap:Ae,clearcoat:$,clearcoatMap:Be,clearcoatNormalMap:vt,clearcoatRoughnessMap:ye,dispersion:ie,iridescence:ue,iridescenceMap:Oe,iridescenceThicknessMap:et,sheen:se,sheenColorMap:st,sheenRoughnessMap:ke,specularMap:Mt,specularColorMap:dt,specularIntensityMap:kt,transmission:ze,transmissionMap:z,thicknessMap:Re,gradientMap:te,opaque:w.transparent===!1&&w.blending===Wr&&w.alphaToCoverage===!1,alphaMap:le,alphaTest:Ue,alphaHash:Le,combine:w.combine,mapUv:D&&x(w.map.channel),aoMapUv:S&&x(w.aoMap.channel),lightMapUv:ae&&x(w.lightMap.channel),bumpMapUv:ee&&x(w.bumpMap.channel),normalMapUv:ge&&x(w.normalMap.channel),displacementMapUv:he&&x(w.displacementMap.channel),emissiveMapUv:ve&&x(w.emissiveMap.channel),metalnessMapUv:xe&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:Ae&&x(w.anisotropyMap.channel),clearcoatMapUv:Be&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:st&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(w.sheenRoughnessMap.channel),specularMapUv:Mt&&x(w.specularMap.channel),specularColorMapUv:dt&&x(w.specularColorMap.channel),specularIntensityMapUv:kt&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:Re&&x(w.thicknessMap.channel),alphaMapUv:le&&x(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ge||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(D||le),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:qe,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:D&&w.map.isVideoTexture===!0&&_t.getTransfer(w.map.colorSpace)===Lt,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&_t.getTransfer(w.emissiveMap.colorSpace)===Lt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===$t,flipSided:w.side===Mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ct&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&w.extensions.multiDraw===!0||je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return An.vertexUv1s=c.has(1),An.vertexUv2s=c.has(2),An.vertexUv3s=c.has(3),c.clear(),An}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(b,w),_(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=p[w.type],P;if(b){let V=Ii[b];P=Fi.clone(V.uniforms)}else P=w.uniforms;return P}function L(w,b){let P;for(let V=0,B=h.length;V<B;V++){let k=h[V];if(k.cacheKey===b){P=k,++P.usedTimes;break}}return P===void 0&&(P=new Ry(n,b,w,r),h.push(P)),P}function R(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function I(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:C}}function Iy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ly(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||Ly),i.length>1&&i.sort(f||jd),s.length>1&&s.sort(f||jd)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Dy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Qd,n.set(i,[o])):s>=r.length?(o=new Qd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Uy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Ny(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fy=0;function By(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Oy(n){let e=new Uy,t=Ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,L=0,R=0,I=0;c.sort(By);for(let w=0,b=c.length;w<b;w++){let P=c[w],V=P.color,B=P.intensity,k=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*B,u+=V.g*B,f+=V.b*B;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],B);I++}else if(P.isDirectionalLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=J,i.directionalShadowMatrix[d]=P.shadow.matrix,v++}i.directional[d]=U,d++}else if(P.isSpotLight){let U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(V).multiplyScalar(B),U.distance=k,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[x]=U;let X=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,X.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=X.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=J,y++}x++}else if(P.isRectAreaLight){let U=e.get(P);U.color.copy(V).multiplyScalar(B),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=U,g++}else if(P.isPointLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let X=P.shadow,q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=P.shadow.matrix,_++}i.point[p]=U,p++}else if(P.isHemisphereLight){let U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(B),U.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[m]=U,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==L||C.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-R,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=L,C.numLightProbes=I,i.version=Fy++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function ep(n){let e=new Oy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ky(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ep(n),e.set(s,[a])):r>=o.length?(a=new ep(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qu=class extends ts{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends ts{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`;function Gy(n,e,t){let i=new qo,s=new fe,r=new fe,o=new Dt,a=new Qu({depthPacking:$0}),l=new eh,c={},h=t.maxTextureSize,u={[Di]:Mn,[Mn]:Di,[$t]:$t},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:zy,fragmentShader:Hy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let m=this.type;this.render=function(R,I,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=m!==Ki&&this.type===Ki,k=m===Ki&&this.type!==Ki;for(let J=0,U=R.length;J<U;J++){let X=R[J],q=X.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let re=q.getFrameExtents();if(s.multiply(re),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,q.mapSize.y=r.y)),q.map===null||B===!0||k===!0){let we=this.type!==Ki?{minFilter:Kn,magFilter:Kn}:{};q.map!==null&&q.map.dispose(),q.map=new ln(s.x,s.y,we),q.map.texture.name=X.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ce=q.getViewportCount();for(let we=0;we<ce;we++){let Ne=q.getViewport(we);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),V.viewport(o),q.updateMatrices(X,we),i=q.getFrustum(),y(I,C,q.camera,X,this.type)}q.isPointLightShadow!==!0&&this.type===Ki&&v(q,C),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,b,P)};function v(R,I){let C=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ln(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,C,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,C,d,x,null)}function _(R,I,C,w){let b=null,P=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let V=b.uuid,B=I.uuid,k=c[V];k===void 0&&(k={},c[V]=k);let J=k[B];J===void 0&&(J=b.clone(),k[B]=J,I.addEventListener("dispose",L)),b=J}if(b.visible=I.visible,b.wireframe=I.wireframe,w===Ki?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=n.properties.get(b);V.light=C}return b}function y(R,I,C,w,b){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Ki)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let B=e.update(R),k=R.material;if(Array.isArray(k)){let J=B.groups;for(let U=0,X=J.length;U<X;U++){let q=J[U],re=k[q.materialIndex];if(re&&re.visible){let ce=_(R,re,w,b);R.onBeforeShadow(n,R,I,C,B,ce,q),n.renderBufferDirect(C,null,B,ce,R,q),R.onAfterShadow(n,R,I,C,B,ce,q)}}}else if(k.visible){let J=_(R,k,w,b);R.onBeforeShadow(n,R,I,C,B,J,null),n.renderBufferDirect(C,null,B,J,R,null),R.onAfterShadow(n,R,I,C,B,J,null)}}let V=R.children;for(let B=0,k=V.length;B<k;B++)y(V[B],I,C,w,b)}function L(R){R.target.removeEventListener("dispose",L);for(let C in c){let w=c[C],b=R.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Vy={[su]:ru,[ou]:cu,[au]:uu,[$r]:lu,[ru]:su,[cu]:ou,[uu]:au,[lu]:$r};function Wy(n,e){function t(){let z=!1,Re=new Dt,te=null,le=new Dt(0,0,0,0);return{setMask:function(Ue){te!==Ue&&!z&&(n.colorMask(Ue,Ue,Ue,Ue),te=Ue)},setLocked:function(Ue){z=Ue},setClear:function(Ue,Le,ct,Kt,An){An===!0&&(Ue*=Kt,Le*=Kt,ct*=Kt),Re.set(Ue,Le,ct,Kt),le.equals(Re)===!1&&(n.clearColor(Ue,Le,ct,Kt),le.copy(Re))},reset:function(){z=!1,te=null,le.set(-1,0,0,0)}}}function i(){let z=!1,Re=!1,te=null,le=null,Ue=null;return{setReversed:function(Le){if(Re!==Le){let ct=e.get("EXT_clip_control");Re?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let Kt=Ue;Ue=null,this.setClear(Kt)}Re=Le},getReversed:function(){return Re},setTest:function(Le){Le?_e(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(Le){te!==Le&&!z&&(n.depthMask(Le),te=Le)},setFunc:function(Le){if(Re&&(Le=Vy[Le]),le!==Le){switch(Le){case su:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case ou:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case au:n.depthFunc(n.EQUAL);break;case lu:n.depthFunc(n.GEQUAL);break;case cu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Le}},setLocked:function(Le){z=Le},setClear:function(Le){Ue!==Le&&(Re&&(Le=1-Le),n.clearDepth(Le),Ue=Le)},reset:function(){z=!1,te=null,le=null,Ue=null,Re=!1}}}function s(){let z=!1,Re=null,te=null,le=null,Ue=null,Le=null,ct=null,Kt=null,An=null;return{setTest:function(Ut){z||(Ut?_e(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ut){Re!==Ut&&!z&&(n.stencilMask(Ut),Re=Ut)},setFunc:function(Ut,mi,Wi){(te!==Ut||le!==mi||Ue!==Wi)&&(n.stencilFunc(Ut,mi,Wi),te=Ut,le=mi,Ue=Wi)},setOp:function(Ut,mi,Wi){(Le!==Ut||ct!==mi||Kt!==Wi)&&(n.stencilOp(Ut,mi,Wi),Le=Ut,ct=mi,Kt=Wi)},setLocked:function(Ut){z=Ut},setClear:function(Ut){An!==Ut&&(n.clearStencil(Ut),An=Ut)},reset:function(){z=!1,Re=null,te=null,le=null,Ue=null,Le=null,ct=null,Kt=null,An=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,L=null,R=null,I=new Xe(0,0,0),C=0,w=!1,b=null,P=null,V=null,B=null,k=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=X>=2);let re=null,ce={},we=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),mt=new Dt().fromArray(we),ne=new Dt().fromArray(Ne);function me(z,Re,te,le){let Ue=new Uint8Array(4),Le=n.createTexture();n.bindTexture(z,Le),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<te;ct++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Re+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Le}let Fe={};Fe[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc($r),ee(!1),ge(nd),_e(n.CULL_FACE),S(Li);function _e(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function qe(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function tt(z,Re){return u[z]!==Re?(n.bindFramebuffer(z,Re),u[z]=Re,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function je(z,Re){let te=d,le=!1;if(z){te=f.get(Re),te===void 0&&(te=[],f.set(Re,te));let Ue=z.textures;if(te.length!==Ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,ct=Ue.length;Le<ct;Le++)te[Le]=n.COLOR_ATTACHMENT0+Le;te.length=Ue.length,le=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,le=!0);le&&n.drawBuffers(te)}function D(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let A={[er]:n.FUNC_ADD,[T0]:n.FUNC_SUBTRACT,[A0]:n.FUNC_REVERSE_SUBTRACT};A[R0]=n.MIN,A[C0]=n.MAX;let W={[P0]:n.ZERO,[I0]:n.ONE,[L0]:n.SRC_COLOR,[nu]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[F0]:n.DST_COLOR,[U0]:n.DST_ALPHA,[D0]:n.ONE_MINUS_SRC_COLOR,[iu]:n.ONE_MINUS_SRC_ALPHA,[B0]:n.ONE_MINUS_DST_COLOR,[N0]:n.ONE_MINUS_DST_ALPHA,[k0]:n.CONSTANT_COLOR,[z0]:n.ONE_MINUS_CONSTANT_COLOR,[H0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function S(z,Re,te,le,Ue,Le,ct,Kt,An,Ut){if(z===Li){x===!0&&(qe(n.BLEND),x=!1);return}if(x===!1&&(_e(n.BLEND),x=!0),z!==E0){if(z!==g||Ut!==w){if((m!==er||y!==er)&&(n.blendEquation(n.FUNC_ADD),m=er,y=er),Ut)switch(z){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,_=null,L=null,R=null,I.set(0,0,0),C=0,g=z,w=Ut}return}Ue=Ue||Re,Le=Le||te,ct=ct||le,(Re!==m||Ue!==y)&&(n.blendEquationSeparate(A[Re],A[Ue]),m=Re,y=Ue),(te!==v||le!==_||Le!==L||ct!==R)&&(n.blendFuncSeparate(W[te],W[le],W[Le],W[ct]),v=te,_=le,L=Le,R=ct),(Kt.equals(I)===!1||An!==C)&&(n.blendColor(Kt.r,Kt.g,Kt.b,An),I.copy(Kt),C=An),g=z,w=!1}function ae(z,Re){z.side===$t?qe(n.CULL_FACE):_e(n.CULL_FACE);let te=z.side===Mn;Re&&(te=!te),ee(te),z.blending===Wr&&z.transparent===!1?S(Li):S(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let le=z.stencilWrite;a.setTest(le),le&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ve(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function ge(z){z!==w0?(_e(n.CULL_FACE),z!==P&&(z===nd?n.cullFace(n.BACK):z===S0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),P=z}function he(z){z!==V&&(U&&n.lineWidth(z),V=z)}function ve(z,Re,te){z?(_e(n.POLYGON_OFFSET_FILL),(B!==Re||k!==te)&&(n.polygonOffset(Re,te),B=Re,k=te)):qe(n.POLYGON_OFFSET_FILL)}function xe(z){z?_e(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function T(z){z===void 0&&(z=n.TEXTURE0+J-1),re!==z&&(n.activeTexture(z),re=z)}function M(z,Re,te){te===void 0&&(re===null?te=n.TEXTURE0+J-1:te=re);let le=ce[te];le===void 0&&(le={type:void 0,texture:void 0},ce[te]=le),(le.type!==z||le.texture!==Re)&&(re!==te&&(n.activeTexture(te),re=te),n.bindTexture(z,Re||Fe[z]),le.type=z,le.texture=Re)}function $(){let z=ce[re];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(z){mt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),mt.copy(z))}function ke(z){ne.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ne.copy(z))}function Mt(z,Re){let te=c.get(Re);te===void 0&&(te=new WeakMap,c.set(Re,te));let le=te.get(z);le===void 0&&(le=n.getUniformBlockIndex(Re,z.name),te.set(z,le))}function dt(z,Re){let le=c.get(Re).get(z);l.get(Re)!==le&&(n.uniformBlockBinding(Re,le,z.__bindingPointIndex),l.set(Re,le))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,ce={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,L=null,R=null,I=new Xe(0,0,0),C=0,w=!1,b=null,P=null,V=null,B=null,k=null,mt.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:qe,bindFramebuffer:tt,drawBuffers:je,useProgram:D,setBlending:S,setMaterial:ae,setFlipSided:ee,setCullFace:ge,setLineWidth:he,setPolygonOffset:ve,setScissorTest:xe,activeTexture:T,bindTexture:M,unbindTexture:$,compressedTexImage2D:ie,compressedTexImage3D:ue,texImage2D:Oe,texImage3D:et,updateUBOMapping:Mt,uniformBlockBinding:dt,texStorage2D:vt,texStorage3D:ye,texSubImage2D:se,texSubImage3D:ze,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Be,scissor:st,viewport:ke,reset:kt}}function tp(n,e,t,i){let s=Xy(i);switch(t){case Sp:return n*e;case Tp:return n*e;case Ap:return n*e*2;case Bh:return n*e/s.components*s.byteLength;case Oh:return n*e/s.components*s.byteLength;case Rp:return n*e*2/s.components*s.byteLength;case kh:return n*e*2/s.components*s.byteLength;case Ep:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case zh:return n*e*4/s.components*s.byteLength;case ul:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:case xu:return Math.max(n,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pl:case Nu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cp:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ou:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(n){switch(n){case es:case bp:return{byteLength:1,components:1};case Wo:case Mp:case On:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case rr:case Uh:case Mi:return{byteLength:4,components:1};case wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,M){return d?new OffscreenCanvas(T,M):xl("canvas")}function x(T,M,$){let ie=1,ue=xe(T);if((ue.width>$||ue.height>$)&&(ie=$/Math.max(ue.width,ue.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let se=Math.floor(ie*ue.width),ze=Math.floor(ie*ue.height);u===void 0&&(u=p(se,ze));let Ae=M?p(se,ze):u;return Ae.width=se,Ae.height=ze,Ae.getContext("2d").drawImage(T,0,0,se,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+se+"x"+ze+")."),Ae}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,M,$,ie,ue=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se=M;if(M===n.RED&&($===n.FLOAT&&(se=n.R32F),$===n.HALF_FLOAT&&(se=n.R16F),$===n.UNSIGNED_BYTE&&(se=n.R8)),M===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.R8UI),$===n.UNSIGNED_SHORT&&(se=n.R16UI),$===n.UNSIGNED_INT&&(se=n.R32UI),$===n.BYTE&&(se=n.R8I),$===n.SHORT&&(se=n.R16I),$===n.INT&&(se=n.R32I)),M===n.RG&&($===n.FLOAT&&(se=n.RG32F),$===n.HALF_FLOAT&&(se=n.RG16F),$===n.UNSIGNED_BYTE&&(se=n.RG8)),M===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RG8UI),$===n.UNSIGNED_SHORT&&(se=n.RG16UI),$===n.UNSIGNED_INT&&(se=n.RG32UI),$===n.BYTE&&(se=n.RG8I),$===n.SHORT&&(se=n.RG16I),$===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGB8UI),$===n.UNSIGNED_SHORT&&(se=n.RGB16UI),$===n.UNSIGNED_INT&&(se=n.RGB32UI),$===n.BYTE&&(se=n.RGB8I),$===n.SHORT&&(se=n.RGB16I),$===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),$===n.UNSIGNED_INT&&(se=n.RGBA32UI),$===n.BYTE&&(se=n.RGBA8I),$===n.SHORT&&(se=n.RGBA16I),$===n.INT&&(se=n.RGBA32I)),M===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),M===n.RGBA){let ze=ue?zl:_t.getTransfer(ie);$===n.FLOAT&&(se=n.RGBA32F),$===n.HALF_FLOAT&&(se=n.RGBA16F),$===n.UNSIGNED_BYTE&&(se=ze===Lt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(T,M){let $;return T?M===null||M===rr||M===Kr?$=n.DEPTH24_STENCIL8:M===Mi?$=n.DEPTH32F_STENCIL8:M===Wo&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===rr||M===Kr?$=n.DEPTH_COMPONENT24:M===Mi?$=n.DEPTH_COMPONENT32F:M===Wo&&($=n.DEPTH_COMPONENT16),$}function L(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Kn&&T.minFilter!==Gn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function R(T){let M=T.target;M.removeEventListener("dispose",R),C(M),M.isVideoTexture&&h.delete(M)}function I(T){let M=T.target;M.removeEventListener("dispose",I),b(M)}function C(T){let M=i.get(T);if(M.__webglInit===void 0)return;let $=T.source,ie=f.get($);if(ie){let ue=ie[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(T),Object.keys(ie).length===0&&f.delete($)}i.remove(T)}function w(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let $=T.source,ie=f.get($);delete ie[M.__cacheKey],o.memory.textures--}function b(T){let M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let ue=0;ue<M.__webglFramebuffer[ie].length;ue++)n.deleteFramebuffer(M.__webglFramebuffer[ie][ue]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=T.textures;for(let ie=0,ue=$.length;ie<ue;ie++){let se=i.get($[ie]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove($[ie])}i.remove(T)}let P=0;function V(){P=0}function B(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function k(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function J(T,M){let $=i.get(T);if(T.isVideoTexture&&he(T),T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){let ie=T.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne($,T,M);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+M)}function U(T,M){let $=i.get(T);if(T.version>0&&$.__version!==T.version){ne($,T,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+M)}function X(T,M){let $=i.get(T);if(T.version>0&&$.__version!==T.version){ne($,T,M);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+M)}function q(T,M){let $=i.get(T);if(T.version>0&&$.__version!==T.version){me($,T,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+M)}let re={[sr]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[du]:n.MIRRORED_REPEAT},ce={[Kn]:n.NEAREST,[q0]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},we={[J0]:n.NEVER,[ng]:n.ALWAYS,[K0]:n.LESS,[Pp]:n.LEQUAL,[j0]:n.EQUAL,[tg]:n.GEQUAL,[Q0]:n.GREATER,[eg]:n.NOTEQUAL};function Ne(T,M){if(M.type===Mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gn||M.magFilter===_c||M.magFilter===Na||M.magFilter===bi||M.minFilter===Gn||M.minFilter===_c||M.minFilter===Na||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,re[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,re[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,re[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ce[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kn||M.minFilter!==Na&&M.minFilter!==bi||M.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function mt(T,M){let $=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",R));let ie=M.source,ue=f.get(ie);ue===void 0&&(ue={},f.set(ie,ue));let se=k(M);if(se!==T.__cacheKey){ue[se]===void 0&&(ue[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[se].usedTimes++;let ze=ue[T.__cacheKey];ze!==void 0&&(ue[T.__cacheKey].usedTimes--,ze.usedTimes===0&&w(M)),T.__cacheKey=se,T.__webglTexture=ue[se].texture}return $}function ne(T,M,$){let ie=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=n.TEXTURE_3D);let ue=mt(T,M),se=M.source;t.bindTexture(ie,T.__webglTexture,n.TEXTURE0+$);let ze=i.get(se);if(se.version!==ze.__version||ue===!0){t.activeTexture(n.TEXTURE0+$);let Ae=_t.getPrimaries(_t.workingColorSpace),Be=M.colorSpace===Cs?null:_t.getPrimaries(M.colorSpace),vt=M.colorSpace===Cs||Ae===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ye=x(M.image,!1,s.maxTextureSize);ye=ve(M,ye);let Oe=r.convert(M.format,M.colorSpace),et=r.convert(M.type),st=_(M.internalFormat,Oe,et,M.colorSpace,M.isVideoTexture);Ne(ie,M);let ke,Mt=M.mipmaps,dt=M.isVideoTexture!==!0,kt=ze.__version===void 0||ue===!0,z=se.dataReady,Re=L(M,ye);if(M.isDepthTexture)st=y(M.format===jr,M.type),kt&&(dt?t.texStorage2D(n.TEXTURE_2D,1,st,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,st,ye.width,ye.height,0,Oe,et,null));else if(M.isDataTexture)if(Mt.length>0){dt&&kt&&t.texStorage2D(n.TEXTURE_2D,Re,st,Mt[0].width,Mt[0].height);for(let te=0,le=Mt.length;te<le;te++)ke=Mt[te],dt?z&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ke.width,ke.height,Oe,et,ke.data):t.texImage2D(n.TEXTURE_2D,te,st,ke.width,ke.height,0,Oe,et,ke.data);M.generateMipmaps=!1}else dt?(kt&&t.texStorage2D(n.TEXTURE_2D,Re,st,ye.width,ye.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye.width,ye.height,Oe,et,ye.data)):t.texImage2D(n.TEXTURE_2D,0,st,ye.width,ye.height,0,Oe,et,ye.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&kt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,st,Mt[0].width,Mt[0].height,ye.depth);for(let te=0,le=Mt.length;te<le;te++)if(ke=Mt[te],M.format!==ai)if(Oe!==null)if(dt){if(z)if(M.layerUpdates.size>0){let Ue=tp(ke.width,ke.height,M.format,M.type);for(let Le of M.layerUpdates){let ct=ke.data.subarray(Le*Ue/ke.data.BYTES_PER_ELEMENT,(Le+1)*Ue/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Le,ke.width,ke.height,1,Oe,ct)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ke.width,ke.height,ye.depth,Oe,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,st,ke.width,ke.height,ye.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ke.width,ke.height,ye.depth,Oe,et,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,st,ke.width,ke.height,ye.depth,0,Oe,et,ke.data)}else{dt&&kt&&t.texStorage2D(n.TEXTURE_2D,Re,st,Mt[0].width,Mt[0].height);for(let te=0,le=Mt.length;te<le;te++)ke=Mt[te],M.format!==ai?Oe!==null?dt?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ke.width,ke.height,Oe,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,te,st,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?z&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ke.width,ke.height,Oe,et,ke.data):t.texImage2D(n.TEXTURE_2D,te,st,ke.width,ke.height,0,Oe,et,ke.data)}else if(M.isDataArrayTexture)if(dt){if(kt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,st,ye.width,ye.height,ye.depth),z)if(M.layerUpdates.size>0){let te=tp(ye.width,ye.height,M.format,M.type);for(let le of M.layerUpdates){let Ue=ye.data.subarray(le*te/ye.data.BYTES_PER_ELEMENT,(le+1)*te/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ye.width,ye.height,1,Oe,et,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Oe,et,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,st,ye.width,ye.height,ye.depth,0,Oe,et,ye.data);else if(M.isData3DTexture)dt?(kt&&t.texStorage3D(n.TEXTURE_3D,Re,st,ye.width,ye.height,ye.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Oe,et,ye.data)):t.texImage3D(n.TEXTURE_3D,0,st,ye.width,ye.height,ye.depth,0,Oe,et,ye.data);else if(M.isFramebufferTexture){if(kt)if(dt)t.texStorage2D(n.TEXTURE_2D,Re,st,ye.width,ye.height);else{let te=ye.width,le=ye.height;for(let Ue=0;Ue<Re;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,st,te,le,0,Oe,et,null),te>>=1,le>>=1}}else if(Mt.length>0){if(dt&&kt){let te=xe(Mt[0]);t.texStorage2D(n.TEXTURE_2D,Re,st,te.width,te.height)}for(let te=0,le=Mt.length;te<le;te++)ke=Mt[te],dt?z&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Oe,et,ke):t.texImage2D(n.TEXTURE_2D,te,st,Oe,et,ke);M.generateMipmaps=!1}else if(dt){if(kt){let te=xe(ye);t.texStorage2D(n.TEXTURE_2D,Re,st,te.width,te.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,et,ye)}else t.texImage2D(n.TEXTURE_2D,0,st,Oe,et,ye);g(M)&&m(ie),ze.__version=se.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function me(T,M,$){if(M.image.length!==6)return;let ie=mt(T,M),ue=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+$);let se=i.get(ue);if(ue.version!==se.__version||ie===!0){t.activeTexture(n.TEXTURE0+$);let ze=_t.getPrimaries(_t.workingColorSpace),Ae=M.colorSpace===Cs?null:_t.getPrimaries(M.colorSpace),Be=M.colorSpace===Cs||ze===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,ye=M.image[0]&&M.image[0].isDataTexture,Oe=[];for(let le=0;le<6;le++)!vt&&!ye?Oe[le]=x(M.image[le],!0,s.maxCubemapSize):Oe[le]=ye?M.image[le].image:M.image[le],Oe[le]=ve(M,Oe[le]);let et=Oe[0],st=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),Mt=_(M.internalFormat,st,ke,M.colorSpace),dt=M.isVideoTexture!==!0,kt=se.__version===void 0||ie===!0,z=ue.dataReady,Re=L(M,et);Ne(n.TEXTURE_CUBE_MAP,M);let te;if(vt){dt&&kt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Mt,et.width,et.height);for(let le=0;le<6;le++){te=Oe[le].mipmaps;for(let Ue=0;Ue<te.length;Ue++){let Le=te[Ue];M.format!==ai?st!==null?dt?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,0,0,Le.width,Le.height,st,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,Mt,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,0,0,Le.width,Le.height,st,ke,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,Mt,Le.width,Le.height,0,st,ke,Le.data)}}}else{if(te=M.mipmaps,dt&&kt){te.length>0&&Re++;let le=xe(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Mt,le.width,le.height)}for(let le=0;le<6;le++)if(ye){dt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe[le].width,Oe[le].height,st,ke,Oe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Mt,Oe[le].width,Oe[le].height,0,st,ke,Oe[le].data);for(let Ue=0;Ue<te.length;Ue++){let ct=te[Ue].image[le].image;dt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,0,0,ct.width,ct.height,st,ke,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,Mt,ct.width,ct.height,0,st,ke,ct.data)}}else{dt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,st,ke,Oe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Mt,st,ke,Oe[le]);for(let Ue=0;Ue<te.length;Ue++){let Le=te[Ue];dt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,0,0,st,ke,Le.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,Mt,st,ke,Le.image[le])}}}g(M)&&m(n.TEXTURE_CUBE_MAP),se.__version=ue.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Fe(T,M,$,ie,ue,se){let ze=r.convert($.format,$.colorSpace),Ae=r.convert($.type),Be=_($.internalFormat,ze,Ae,$.colorSpace),vt=i.get(M),ye=i.get($);if(ye.__renderTarget=M,!vt.__hasExternalTextures){let Oe=Math.max(1,M.width>>se),et=Math.max(1,M.height>>se);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,se,Be,Oe,et,M.depth,0,ze,Ae,null):t.texImage2D(ue,se,Be,Oe,et,0,ze,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ue,ye.__webglTexture,0,ee(M)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ue,ye.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(T,M,$){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let ie=M.depthTexture,ue=ie&&ie.isDepthTexture?ie.type:null,se=y(M.stencilBuffer,ue),ze=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=ee(M);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,se,M.width,M.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,T)}else{let ie=M.textures;for(let ue=0;ue<ie.length;ue++){let se=ie[ue],ze=r.convert(se.format,se.colorSpace),Ae=r.convert(se.type),Be=_(se.internalFormat,ze,Ae,se.colorSpace),vt=ee(M);$&&ge(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Be,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,Be,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Be,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(M.depthTexture);ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let ue=ie.__webglTexture,se=ee(M);if(M.depthTexture.format===Xr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(M.depthTexture.format===jr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function tt(T){let M=i.get(T),$=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ue)};ie.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=ie}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");qe(M.__webglFramebuffer,T)}else if($){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=n.createRenderbuffer(),_e(M.__webglDepthbuffer[ie],T,!1);else{let ue=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,se)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),_e(M.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(T,M,$){let ie=i.get(T);M!==void 0&&Fe(ie.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&tt(T)}function D(T){let M=T.texture,$=i.get(T),ie=i.get(M);T.addEventListener("dispose",I);let ue=T.textures,se=T.isWebGLCubeRenderTarget===!0,ze=ue.length>1;if(ze||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=M.version,o.memory.textures++),se){$.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[Ae]=[];for(let Be=0;Be<M.mipmaps.length;Be++)$.__webglFramebuffer[Ae][Be]=n.createFramebuffer()}else $.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)$.__webglFramebuffer[Ae]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ze)for(let Ae=0,Be=ue.length;Ae<Be;Ae++){let vt=i.get(ue[Ae]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&ge(T)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ue.length;Ae++){let Be=ue[Ae];$.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Ae]);let vt=r.convert(Be.format,Be.colorSpace),ye=r.convert(Be.type),Oe=_(Be.internalFormat,vt,ye,Be.colorSpace,T.isXRRenderTarget===!0),et=ee(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,$.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),_e($.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,M);for(let Ae=0;Ae<6;Ae++)if(M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)Fe($.__webglFramebuffer[Ae][Be],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be);else Fe($.__webglFramebuffer[Ae],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Ae=0,Be=ue.length;Ae<Be;Ae++){let vt=ue[Ae],ye=i.get(vt);t.bindTexture(n.TEXTURE_2D,ye.__webglTexture),Ne(n.TEXTURE_2D,vt),Fe($.__webglFramebuffer,T,vt,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),g(vt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ae=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ie.__webglTexture),Ne(Ae,M),M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)Fe($.__webglFramebuffer[Be],T,M,n.COLOR_ATTACHMENT0,Ae,Be);else Fe($.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,Ae,0);g(M)&&m(Ae),t.unbindTexture()}T.depthBuffer&&tt(T)}function A(T){let M=T.textures;for(let $=0,ie=M.length;$<ie;$++){let ue=M[$];if(g(ue)){let se=v(T),ze=i.get(ue).__webglTexture;t.bindTexture(se,ze),m(se),t.unbindTexture()}}}let W=[],S=[];function ae(T){if(T.samples>0){if(ge(T)===!1){let M=T.textures,$=T.width,ie=T.height,ue=n.COLOR_BUFFER_BIT,se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(T),Ae=M.length>1;if(Ae)for(let Be=0;Be<M.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Be=0;Be<M.length;Be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let vt=i.get(M[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,$,ie,0,0,$,ie,ue,n.NEAREST),l===!0&&(W.length=0,S.length=0,W.push(n.COLOR_ATTACHMENT0+Be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(W.push(se),S.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,S)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Be=0;Be<M.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let vt=i.get(M[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,vt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ee(T){return Math.min(s.maxSamples,T.samples)}function ge(T){let M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function he(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function ve(T,M){let $=T.colorSpace,ie=T.format,ue=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||$!==lo&&$!==Cs&&(_t.getTransfer($)===Lt?(ie!==ai||ue!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),M}function xe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=J,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=ge}function Yy(n,e){function t(i,s=Cs){let r,o=_t.getTransfer(s);if(i===es)return n.UNSIGNED_BYTE;if(i===Nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bp)return n.BYTE;if(i===Mp)return n.SHORT;if(i===Wo)return n.UNSIGNED_SHORT;if(i===Uh)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Sp)return n.ALPHA;if(i===Ep)return n.RGB;if(i===ai)return n.RGBA;if(i===Tp)return n.LUMINANCE;if(i===Ap)return n.LUMINANCE_ALPHA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===Bh)return n.RED;if(i===Oh)return n.RED_INTEGER;if(i===Rp)return n.RG;if(i===kh)return n.RG_INTEGER;if(i===zh)return n.RGBA_INTEGER;if(i===ul||i===hl||i===fl||i===dl)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pu||i===mu||i===gu||i===xu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===yu||i===_u)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vu||i===yu)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_u)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bu||i===Mu||i===wu||i===Su||i===Eu||i===Tu||i===Au||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Du||i===Uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ru)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Du)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===Nu||i===Fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===pl)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cp||i===Bu||i===Ou||i===ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ou)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var th=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$y={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($y)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new At({vertexShader:Zy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Ls{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=new nh,g=t.getContextAttributes(),m=null,v=null,_=[],y=[],L=new fe,R=null,I=new gn;I.viewport=new Dt;let C=new gn;C.viewport=new Dt;let w=[I,C],b=new th,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let me=_[ne];return me===void 0&&(me=new zo,_[ne]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ne){let me=_[ne];return me===void 0&&(me=new zo,_[ne]=me),me.getGripSpace()},this.getHand=function(ne){let me=_[ne];return me===void 0&&(me=new zo,_[ne]=me),me.getHandSpace()};function B(ne){let me=y.indexOf(ne.inputSource);if(me===-1)return;let Fe=_[me];Fe!==void 0&&(Fe.update(ne.inputSource,ne.frame,c||o),Fe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let ne=0;ne<_.length;ne++){let me=y[ne];me!==null&&(y[ne]=null,_[ne].disconnect(me))}P=null,V=null,x.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ln(d.framebufferWidth,d.framebufferHeight,{format:ai,type:es,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let me=null,Fe=null,_e=null;g.depth&&(_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=g.stencil?jr:Xr,Fe=g.stencil?Kr:rr);let qe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ln(f.textureWidth,f.textureHeight,{format:ai,type:es,depthTexture:new El(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(ne){for(let me=0;me<ne.removed.length;me++){let Fe=ne.removed[me],_e=y.indexOf(Fe);_e>=0&&(y[_e]=null,_[_e].disconnect(Fe))}for(let me=0;me<ne.added.length;me++){let Fe=ne.added[me],_e=y.indexOf(Fe);if(_e===-1){for(let tt=0;tt<_.length;tt++)if(tt>=y.length){y.push(Fe),_e=tt;break}else if(y[tt]===null){y[tt]=Fe,_e=tt;break}if(_e===-1)break}let qe=_[_e];qe&&qe.connect(Fe)}}let U=new F,X=new F;function q(ne,me,Fe){U.setFromMatrixPosition(me.matrixWorld),X.setFromMatrixPosition(Fe.matrixWorld);let _e=U.distanceTo(X),qe=me.projectionMatrix.elements,tt=Fe.projectionMatrix.elements,je=qe[14]/(qe[10]-1),D=qe[14]/(qe[10]+1),A=(qe[9]+1)/qe[5],W=(qe[9]-1)/qe[5],S=(qe[8]-1)/qe[0],ae=(tt[8]+1)/tt[0],ee=je*S,ge=je*ae,he=_e/(-S+ae),ve=he*-S;if(me.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ve),ne.translateZ(he),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),qe[10]===-1)ne.projectionMatrix.copy(me.projectionMatrix),ne.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{let xe=je+he,T=D+he,M=ee-ve,$=ge+(_e-ve),ie=A*D/T*xe,ue=W*D/T*xe;ne.projectionMatrix.makePerspective(M,$,ie,ue,xe,T),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function re(ne,me){me===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(me.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let me=ne.near,Fe=ne.far;x.texture!==null&&(x.depthNear>0&&(me=x.depthNear),x.depthFar>0&&(Fe=x.depthFar)),b.near=C.near=I.near=me,b.far=C.far=I.far=Fe,(P!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,V=b.far),I.layers.mask=ne.layers.mask|2,C.layers.mask=ne.layers.mask|4,b.layers.mask=I.layers.mask|C.layers.mask;let _e=ne.parent,qe=b.cameras;re(b,_e);for(let tt=0;tt<qe.length;tt++)re(qe[tt],_e);qe.length===2?q(b,I,C):b.projectionMatrix.copy(I.projectionMatrix),ce(ne,b,_e)};function ce(ne,me,Fe){Fe===null?ne.matrix.copy(me.matrixWorld):(ne.matrix.copy(Fe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(me.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(me.projectionMatrix),ne.projectionMatrixInverse.copy(me.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Hu*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let we=null;function Ne(ne,me){if(h=me.getViewerPose(c||o),p=me,h!==null){let Fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let _e=!1;Fe.length!==b.cameras.length&&(b.cameras.length=0,_e=!0);for(let tt=0;tt<Fe.length;tt++){let je=Fe[tt],D=null;if(d!==null)D=d.getViewport(je);else{let W=u.getViewSubImage(f,je);D=W.viewport,tt===0&&(e.setRenderTargetTextures(v,W.colorTexture,f.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(v))}let A=w[tt];A===void 0&&(A=new gn,A.layers.enable(tt),A.viewport=new Dt,w[tt]=A),A.matrix.fromArray(je.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(je.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(D.x,D.y,D.width,D.height),tt===0&&(b.matrix.copy(A.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_e===!0&&b.cameras.push(A)}let qe=s.enabledFeatures;if(qe&&qe.includes("depth-sensing")){let tt=u.getDepthInformation(Fe[0]);tt&&tt.isValid&&tt.texture&&x.init(e,tt,s.renderState)}}for(let Fe=0;Fe<_.length;Fe++){let _e=y[Fe],qe=_[Fe];_e!==null&&qe!==void 0&&qe.update(_e,me,c||o)}we&&we(ne,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),p=null}let mt=new Up;mt.setAnimationLoop(Ne),this.setAnimationLoop=function(ne){we=ne},this.dispose=function(){}}},js=new Bn,Ky=new it;function jy(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Dp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,js.copy(y),js.x*=-1,js.y*=-1,js.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(js)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let L=_.program;i.updateUBOMapping(v,L);let R=e.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function h(v){let _=u();v.__bindingPointIndex=_;let y=n.createBuffer(),L=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let R=0,I=y.length;R<I;R++){let C=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,b=C.length;w<b;w++){let P=C[w];if(d(P,R,w,L)===!0){let V=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],k=0;for(let J=0;J<B.length;J++){let U=B[J],X=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,V+k,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,_,y,L){let R=v.value,I=_+"_"+y;if(L[I]===void 0)return typeof R=="number"||typeof R=="boolean"?L[I]=R:L[I]=R.clone(),!0;{let C=L[I];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return L[I]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function p(v){let _=v.uniforms,y=0,L=16;for(let I=0,C=_.length;I<C;I++){let w=Array.isArray(_[I])?_[I]:[_[I]];for(let b=0,P=w.length;b<P;b++){let V=w[b],B=Array.isArray(V.value)?V.value:[V.value];for(let k=0,J=B.length;k<J;k++){let U=B[k],X=x(U),q=y%L,re=q%X.boundary,ce=q+re;y+=re,ce!==0&&L-ce<X.storage&&(y+=L-ce),V.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=X.storage}}}let R=y%L;return R>0&&(y+=L-R),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Tl=class{constructor(e={}){let{canvas:t=sg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this.toneMapping=Ps,this.toneMappingExposure=1;let y=this,L=!1,R=0,I=0,C=null,w=-1,b=null,P=new Dt,V=new Dt,B=null,k=new Xe(0),J=0,U=t.width,X=t.height,q=1,re=null,ce=null,we=new Dt(0,0,U,X),Ne=new Dt(0,0,U,X),mt=!1,ne=new qo,me=!1,Fe=!1,_e=new it,qe=new it,tt=new F,je=new Dt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function W(){return C===null?q:1}let S=i;function ae(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Le,!1),S===null){let H="webgl2";if(S=ae(H,E),S===null)throw ae(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ee,ge,he,ve,xe,T,M,$,ie,ue,se,ze,Ae,Be,vt,ye,Oe,et,st,ke,Mt,dt,kt,z;function Re(){ee=new mv(S),ee.init(),dt=new Yy(S,ee),ge=new cv(S,ee,e,dt),he=new Wy(S,ee),ge.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),ve=new vv(S),xe=new Iy,T=new qy(S,ee,he,xe,ge,dt,ve),M=new hv(y),$=new pv(y),ie=new Eg(S),kt=new av(S,ie),ue=new gv(S,ie,ve,kt),se=new _v(S,ue,ie,ve),st=new yv(S,ge,T),ye=new uv(xe),ze=new Py(y,M,$,ee,ge,kt,ye),Ae=new jy(y,xe),Be=new Dy,vt=new ky(ee),et=new ov(y,M,$,he,se,d,l),Oe=new Gy(y,se,ge),z=new Qy(S,ve,ge,he),ke=new lv(S,ee,ve),Mt=new xv(S,ee,ve),ve.programs=ze.programs,y.capabilities=ge,y.extensions=ee,y.properties=xe,y.renderLists=Be,y.shadowMap=Oe,y.state=he,y.info=ve}Re();let te=new ih(y,S);this.xr=te,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(U,X,!1))},this.getSize=function(E){return E.set(U,X)},this.setSize=function(E,H,K=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,X=H,t.width=Math.floor(E*q),t.height=Math.floor(H*q),K===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(U*q,X*q).floor()},this.setDrawingBufferSize=function(E,H,K){U=E,X=H,q=K,t.width=Math.floor(E*K),t.height=Math.floor(H*K),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,H,K,j){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,H,K,j),he.viewport(P.copy(we).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Ne)},this.setScissor=function(E,H,K,j){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,H,K,j),he.scissor(V.copy(Ne).multiplyScalar(q).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){he.setScissorTest(mt=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(E=!0,H=!0,K=!0){let j=0;if(E){let G=!1;if(C!==null){let be=C.texture.format;G=be===zh||be===kh||be===Oh}if(G){let be=C.texture.type,De=be===es||be===rr||be===Wo||be===Kr||be===Nh||be===Fh,He=et.getClearColor(),Ge=et.getClearAlpha(),at=He.r,ut=He.g,Ve=He.b;De?(p[0]=at,p[1]=ut,p[2]=Ve,p[3]=Ge,S.clearBufferuiv(S.COLOR,0,p)):(x[0]=at,x[1]=ut,x[2]=Ve,x[3]=Ge,S.clearBufferiv(S.COLOR,0,x))}else j|=S.COLOR_BUFFER_BIT}H&&(j|=S.DEPTH_BUFFER_BIT),K&&(j|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Be.dispose(),vt.dispose(),xe.dispose(),M.dispose(),$.dispose(),se.dispose(),kt.dispose(),z.dispose(),ze.dispose(),te.dispose(),te.removeEventListener("sessionstart",$f),te.removeEventListener("sessionend",Zf),qs.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=ve.autoReset,H=Oe.enabled,K=Oe.autoUpdate,j=Oe.needsUpdate,G=Oe.type;Re(),ve.autoReset=E,Oe.enabled=H,Oe.autoUpdate=K,Oe.needsUpdate=j,Oe.type=G}function Le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let H=E.target;H.removeEventListener("dispose",ct),Kt(H)}function Kt(E){An(E),xe.remove(E)}function An(E){let H=xe.get(E).programs;H!==void 0&&(H.forEach(function(K){ze.releaseProgram(K)}),E.isShaderMaterial&&ze.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,K,j,G,be){H===null&&(H=D);let De=G.isMesh&&G.matrixWorld.determinant()<0,He=_0(E,H,K,j,G);he.setMaterial(j,De);let Ge=K.index,at=1;if(j.wireframe===!0){if(Ge=ue.getWireframeAttribute(K),Ge===void 0)return;at=2}let ut=K.drawRange,Ve=K.attributes.position,Tt=ut.start*at,zt=(ut.start+ut.count)*at;be!==null&&(Tt=Math.max(Tt,be.start*at),zt=Math.min(zt,(be.start+be.count)*at)),Ge!==null?(Tt=Math.max(Tt,0),zt=Math.min(zt,Ge.count)):Ve!=null&&(Tt=Math.max(Tt,0),zt=Math.min(zt,Ve.count));let Xt=zt-Tt;if(Xt<0||Xt===1/0)return;kt.setup(G,j,He,K,Ge);let zn,Pt=ke;if(Ge!==null&&(zn=ie.get(Ge),Pt=Mt,Pt.setIndex(zn)),G.isMesh)j.wireframe===!0?(he.setLineWidth(j.wireframeLinewidth*W()),Pt.setMode(S.LINES)):Pt.setMode(S.TRIANGLES);else if(G.isLine){let We=j.linewidth;We===void 0&&(We=1),he.setLineWidth(We*W()),G.isLineSegments?Pt.setMode(S.LINES):G.isLineLoop?Pt.setMode(S.LINE_LOOP):Pt.setMode(S.LINE_STRIP)}else G.isPoints?Pt.setMode(S.POINTS):G.isSprite&&Pt.setMode(S.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Pt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let We=G._multiDrawStarts,Xi=G._multiDrawCounts,It=G._multiDrawCount,gi=Ge?ie.get(Ge).bytesPerElement:1,Tr=xe.get(j).currentProgram.getUniforms();for(let $n=0;$n<It;$n++)Tr.setValue(S,"_gl_DrawID",$n),Pt.render(We[$n]/gi,Xi[$n])}else if(G.isInstancedMesh)Pt.renderInstances(Tt,Xt,G.count);else if(K.isInstancedBufferGeometry){let We=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Xi=Math.min(K.instanceCount,We);Pt.renderInstances(Tt,Xt,Xi)}else Pt.render(Tt,Xt)};function Ut(E,H,K){E.transparent===!0&&E.side===$t&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,Ua(E,H,K),E.side=Di,E.needsUpdate=!0,Ua(E,H,K),E.side=$t):Ua(E,H,K)}this.compile=function(E,H,K=null){K===null&&(K=E),m=vt.get(K),m.init(H),_.push(m),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),E!==K&&E.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let j=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let be=G.material;if(be)if(Array.isArray(be))for(let De=0;De<be.length;De++){let He=be[De];Ut(He,K,G),j.add(He)}else Ut(be,K,G),j.add(be)}),_.pop(),m=null,j},this.compileAsync=function(E,H,K=null){let j=this.compile(E,H,K);return new Promise(G=>{function be(){if(j.forEach(function(De){xe.get(De).currentProgram.isReady()&&j.delete(De)}),j.size===0){G(E);return}setTimeout(be,10)}ee.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let mi=null;function Wi(E){mi&&mi(E)}function $f(){qs.stop()}function Zf(){qs.start()}let qs=new Up;qs.setAnimationLoop(Wi),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(E){mi=E,te.setAnimationLoop(E),E===null?qs.stop():qs.start()},te.addEventListener("sessionstart",$f),te.addEventListener("sessionend",Zf),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,C),m=vt.get(E,_.length),m.init(H),_.push(m),qe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ne.setFromProjectionMatrix(qe),Fe=this.localClippingEnabled,me=ye.init(this.clippingPlanes,Fe),g=Be.get(E,v.length),g.init(),v.push(g),te.enabled===!0&&te.isPresenting===!0){let be=y.xr.getDepthSensingMesh();be!==null&&yc(be,H,-1/0,y.sortObjects)}yc(E,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(re,ce),A=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,A&&et.addToRenderList(g,E),this.info.render.frame++,me===!0&&ye.beginShadows();let K=m.state.shadowsArray;Oe.render(K,E,H),me===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let be=H.cameras;if(G.length>0)for(let De=0,He=be.length;De<He;De++){let Ge=be[De];Kf(j,G,E,Ge)}A&&et.render(E);for(let De=0,He=be.length;De<He;De++){let Ge=be[De];Jf(g,E,Ge,Ge.viewport)}}else G.length>0&&Kf(j,G,E,H),A&&et.render(E),Jf(g,E,H);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,H),kt.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],me===!0&&ye.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function yc(E,H,K,j){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ne.intersectsSprite(E)){j&&je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qe);let De=se.update(E),He=E.material;He.visible&&g.push(E,De,He,K,je.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ne.intersectsObject(E))){let De=se.update(E),He=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),je.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),je.copy(De.boundingSphere.center)),je.applyMatrix4(E.matrixWorld).applyMatrix4(qe)),Array.isArray(He)){let Ge=De.groups;for(let at=0,ut=Ge.length;at<ut;at++){let Ve=Ge[at],Tt=He[Ve.materialIndex];Tt&&Tt.visible&&g.push(E,De,Tt,K,je.z,Ve)}}else He.visible&&g.push(E,De,He,K,je.z,null)}}let be=E.children;for(let De=0,He=be.length;De<He;De++)yc(be[De],H,K,j)}function Jf(E,H,K,j){let G=E.opaque,be=E.transmissive,De=E.transparent;m.setupLightsView(K),me===!0&&ye.setGlobalState(y.clippingPlanes,K),j&&he.viewport(P.copy(j)),G.length>0&&Da(G,H,K),be.length>0&&Da(be,H,K),De.length>0&&Da(De,H,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Kf(E,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new ln(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?On:es,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let be=m.state.transmissionRenderTarget[j.id],De=j.viewport||P;be.setSize(De.z,De.w);let He=y.getRenderTarget();y.setRenderTarget(be),y.getClearColor(k),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),A&&et.render(K);let Ge=y.toneMapping;y.toneMapping=Ps;let at=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),me===!0&&ye.setGlobalState(y.clippingPlanes,j),Da(E,K,j),T.updateMultisampleRenderTarget(be),T.updateRenderTargetMipmap(be),ee.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ve=0,Tt=H.length;Ve<Tt;Ve++){let zt=H[Ve],Xt=zt.object,zn=zt.geometry,Pt=zt.material,We=zt.group;if(Pt.side===$t&&Xt.layers.test(j.layers)){let Xi=Pt.side;Pt.side=Mn,Pt.needsUpdate=!0,jf(Xt,K,j,zn,Pt,We),Pt.side=Xi,Pt.needsUpdate=!0,ut=!0}}ut===!0&&(T.updateMultisampleRenderTarget(be),T.updateRenderTargetMipmap(be))}y.setRenderTarget(He),y.setClearColor(k,J),at!==void 0&&(j.viewport=at),y.toneMapping=Ge}function Da(E,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,be=E.length;G<be;G++){let De=E[G],He=De.object,Ge=De.geometry,at=j===null?De.material:j,ut=De.group;He.layers.test(K.layers)&&jf(He,H,K,Ge,at,ut)}}function jf(E,H,K,j,G,be){E.onBeforeRender(y,H,K,j,G,be),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(y,H,K,j,E,be),G.transparent===!0&&G.side===$t&&G.forceSinglePass===!1?(G.side=Mn,G.needsUpdate=!0,y.renderBufferDirect(K,H,j,G,E,be),G.side=Di,G.needsUpdate=!0,y.renderBufferDirect(K,H,j,G,E,be),G.side=$t):y.renderBufferDirect(K,H,j,G,E,be),E.onAfterRender(y,H,K,j,G,be)}function Ua(E,H,K){H.isScene!==!0&&(H=D);let j=xe.get(E),G=m.state.lights,be=m.state.shadowsArray,De=G.state.version,He=ze.getParameters(E,G.state,be,H,K),Ge=ze.getProgramCacheKey(He),at=j.programs;j.environment=E.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(E.isMeshStandardMaterial?$:M).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,at===void 0&&(E.addEventListener("dispose",ct),at=new Map,j.programs=at);let ut=at.get(Ge);if(ut!==void 0){if(j.currentProgram===ut&&j.lightsStateVersion===De)return ed(E,He),ut}else He.uniforms=ze.getUniforms(E),E.onBeforeCompile(He,y),ut=ze.acquireProgram(He,Ge),at.set(Ge,ut),j.uniforms=He.uniforms;let Ve=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ye.uniform),ed(E,He),j.needsLights=M0(E),j.lightsStateVersion=De,j.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=ut,j.uniformsList=null,ut}function Qf(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Yr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function ed(E,H){let K=xe.get(E);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function _0(E,H,K,j,G){H.isScene!==!0&&(H=D),T.resetTextureUnits();let be=H.fog,De=j.isMeshStandardMaterial?H.environment:null,He=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:lo,Ge=(j.isMeshStandardMaterial?$:M).get(j.envMap||De),at=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ut=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!K.morphAttributes.position,Tt=!!K.morphAttributes.normal,zt=!!K.morphAttributes.color,Xt=Ps;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let zn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Pt=zn!==void 0?zn.length:0,We=xe.get(j),Xi=m.state.lights;if(me===!0&&(Fe===!0||E!==b)){let ri=E===b&&j.id===w;ye.setState(j,E,ri)}let It=!1;j.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Xi.state.version||We.outputColorSpace!==He||G.isBatchedMesh&&We.batching===!1||!G.isBatchedMesh&&We.batching===!0||G.isBatchedMesh&&We.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&We.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&We.instancing===!1||!G.isInstancedMesh&&We.instancing===!0||G.isSkinnedMesh&&We.skinning===!1||!G.isSkinnedMesh&&We.skinning===!0||G.isInstancedMesh&&We.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&We.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&We.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&We.instancingMorph===!1&&G.morphTexture!==null||We.envMap!==Ge||j.fog===!0&&We.fog!==be||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ye.numPlanes||We.numIntersection!==ye.numIntersection)||We.vertexAlphas!==at||We.vertexTangents!==ut||We.morphTargets!==Ve||We.morphNormals!==Tt||We.morphColors!==zt||We.toneMapping!==Xt||We.morphTargetsCount!==Pt)&&(It=!0):(It=!0,We.__version=j.version);let gi=We.currentProgram;It===!0&&(gi=Ua(j,H,G));let Tr=!1,$n=!1,Co=!1,qt=gi.getUniforms(),Pi=We.uniforms;if(he.useProgram(gi.program)&&(Tr=!0,$n=!0,Co=!0),j.id!==w&&(w=j.id,$n=!0),Tr||b!==E){he.buffers.depth.getReversed()?(_e.copy(E.projectionMatrix),og(_e),ag(_e),qt.setValue(S,"projectionMatrix",_e)):qt.setValue(S,"projectionMatrix",E.projectionMatrix),qt.setValue(S,"viewMatrix",E.matrixWorldInverse);let bs=qt.map.cameraPosition;bs!==void 0&&bs.setValue(S,tt.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&qt.setValue(S,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&qt.setValue(S,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,$n=!0,Co=!0)}if(G.isSkinnedMesh){qt.setOptional(S,G,"bindMatrix"),qt.setOptional(S,G,"bindMatrixInverse");let ri=G.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),qt.setValue(S,"boneTexture",ri.boneTexture,T))}G.isBatchedMesh&&(qt.setOptional(S,G,"batchingTexture"),qt.setValue(S,"batchingTexture",G._matricesTexture,T),qt.setOptional(S,G,"batchingIdTexture"),qt.setValue(S,"batchingIdTexture",G._indirectTexture,T),qt.setOptional(S,G,"batchingColorTexture"),G._colorsTexture!==null&&qt.setValue(S,"batchingColorTexture",G._colorsTexture,T));let Po=K.morphAttributes;if((Po.position!==void 0||Po.normal!==void 0||Po.color!==void 0)&&st.update(G,K,gi),($n||We.receiveShadow!==G.receiveShadow)&&(We.receiveShadow=G.receiveShadow,qt.setValue(S,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Pi.envMap.value=Ge,Pi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Pi.envMapIntensity.value=H.environmentIntensity),$n&&(qt.setValue(S,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&b0(Pi,Co),be&&j.fog===!0&&Ae.refreshFogUniforms(Pi,be),Ae.refreshMaterialUniforms(Pi,j,q,X,m.state.transmissionRenderTarget[E.id]),Yr.upload(S,Qf(We),Pi,T)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Yr.upload(S,Qf(We),Pi,T),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&qt.setValue(S,"center",G.center),qt.setValue(S,"modelViewMatrix",G.modelViewMatrix),qt.setValue(S,"normalMatrix",G.normalMatrix),qt.setValue(S,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ri=j.uniformsGroups;for(let bs=0,Ms=ri.length;bs<Ms;bs++){let td=ri[bs];z.update(td,gi),z.bind(td,gi)}}return gi}function b0(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function M0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,H,K){xe.get(E.texture).__webglTexture=H,xe.get(E.depthTexture).__webglTexture=K;let j=xe.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let K=xe.get(E);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,K=0){C=E,R=H,I=K;let j=!0,G=null,be=!1,De=!1;if(E){let Ge=xe.get(E);if(Ge.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(S.FRAMEBUFFER,null),j=!1;else if(Ge.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Ge.__hasExternalTextures)T.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(Ge.__boundDepthTexture!==Ve){if(Ve!==null&&xe.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}let at=E.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(De=!0);let ut=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ut[H])?G=ut[H][K]:G=ut[H],be=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?G=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(ut)?G=ut[K]:G=ut,P.copy(E.viewport),V.copy(E.scissor),B=E.scissorTest}else P.copy(we).multiplyScalar(q).floor(),V.copy(Ne).multiplyScalar(q).floor(),B=mt;if(he.bindFramebuffer(S.FRAMEBUFFER,G)&&j&&he.drawBuffers(E,G),he.viewport(P),he.scissor(V),he.setScissorTest(B),be){let Ge=xe.get(E.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ge.__webglTexture,K)}else if(De){let Ge=xe.get(E.texture),at=H||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Ge.__webglTexture,K||0,at)}w=-1},this.readRenderTargetPixels=function(E,H,K,j,G,be,De){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(He=He[De]),He){he.bindFramebuffer(S.FRAMEBUFFER,He);try{let Ge=E.texture,at=Ge.format,ut=Ge.type;if(!ge.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-j&&K>=0&&K<=E.height-G&&S.readPixels(H,K,j,G,dt.convert(at),dt.convert(ut),be)}finally{let Ge=C!==null?xe.get(C).__webglFramebuffer:null;he.bindFramebuffer(S.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,H,K,j,G,be,De){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(He=He[De]),He){let Ge=E.texture,at=Ge.format,ut=Ge.type;if(!ge.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-j&&K>=0&&K<=E.height-G){he.bindFramebuffer(S.FRAMEBUFFER,He);let Ve=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Ve),S.bufferData(S.PIXEL_PACK_BUFFER,be.byteLength,S.STREAM_READ),S.readPixels(H,K,j,G,dt.convert(at),dt.convert(ut),0);let Tt=C!==null?xe.get(C).__webglFramebuffer:null;he.bindFramebuffer(S.FRAMEBUFFER,Tt);let zt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await rg(S,zt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Ve),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,be),S.deleteBuffer(Ve),S.deleteSync(zt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,K=0){E.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-K),G=Math.floor(E.image.width*j),be=Math.floor(E.image.height*j),De=H!==null?H.x:0,He=H!==null?H.y:0;T.setTexture2D(E,0),S.copyTexSubImage2D(S.TEXTURE_2D,K,0,0,De,He,G,be),he.unbindTexture()},this.copyTextureToTexture=function(E,H,K=null,j=null,G=0){E.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],H=arguments[2],G=arguments[3]||0,K=null);let be,De,He,Ge,at,ut,Ve,Tt,zt,Xt=E.isCompressedTexture?E.mipmaps[G]:E.image;K!==null?(be=K.max.x-K.min.x,De=K.max.y-K.min.y,He=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,at=K.min.y,ut=K.isBox3?K.min.z:0):(be=Xt.width,De=Xt.height,He=Xt.depth||1,Ge=0,at=0,ut=0),j!==null?(Ve=j.x,Tt=j.y,zt=j.z):(Ve=0,Tt=0,zt=0);let zn=dt.convert(H.format),Pt=dt.convert(H.type),We;H.isData3DTexture?(T.setTexture3D(H,0),We=S.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(T.setTexture2DArray(H,0),We=S.TEXTURE_2D_ARRAY):(T.setTexture2D(H,0),We=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,H.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,H.unpackAlignment);let Xi=S.getParameter(S.UNPACK_ROW_LENGTH),It=S.getParameter(S.UNPACK_IMAGE_HEIGHT),gi=S.getParameter(S.UNPACK_SKIP_PIXELS),Tr=S.getParameter(S.UNPACK_SKIP_ROWS),$n=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Xt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Xt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ge),S.pixelStorei(S.UNPACK_SKIP_ROWS,at),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ut);let Co=E.isDataArrayTexture||E.isData3DTexture,qt=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Pi=xe.get(E),Po=xe.get(H),ri=xe.get(Pi.__renderTarget),bs=xe.get(Po.__renderTarget);he.bindFramebuffer(S.READ_FRAMEBUFFER,ri.__webglFramebuffer),he.bindFramebuffer(S.DRAW_FRAMEBUFFER,bs.__webglFramebuffer);for(let Ms=0;Ms<He;Ms++)Co&&S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,G,ut+Ms),E.isDepthTexture?(qt&&S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,xe.get(H).__webglTexture,G,zt+Ms),S.blitFramebuffer(Ge,at,be,De,Ve,Tt,be,De,S.DEPTH_BUFFER_BIT,S.NEAREST)):qt?S.copyTexSubImage3D(We,G,Ve,Tt,zt+Ms,Ge,at,be,De):S.copyTexSubImage2D(We,G,Ve,Tt,zt+Ms,Ge,at,be,De);he.bindFramebuffer(S.READ_FRAMEBUFFER,null),he.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else qt?E.isDataTexture||E.isData3DTexture?S.texSubImage3D(We,G,Ve,Tt,zt,be,De,He,zn,Pt,Xt.data):H.isCompressedArrayTexture?S.compressedTexSubImage3D(We,G,Ve,Tt,zt,be,De,He,zn,Xt.data):S.texSubImage3D(We,G,Ve,Tt,zt,be,De,He,zn,Pt,Xt):E.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,G,Ve,Tt,be,De,zn,Pt,Xt.data):E.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,G,Ve,Tt,Xt.width,Xt.height,zn,Xt.data):S.texSubImage2D(S.TEXTURE_2D,G,Ve,Tt,be,De,zn,Pt,Xt);S.pixelStorei(S.UNPACK_ROW_LENGTH,Xi),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,It),S.pixelStorei(S.UNPACK_SKIP_PIXELS,gi),S.pixelStorei(S.UNPACK_SKIP_ROWS,Tr),S.pixelStorei(S.UNPACK_SKIP_IMAGES,$n),G===0&&H.generateMipmaps&&S.generateMipmap(We),he.unbindTexture()},this.copyTextureToTexture3D=function(E,H,K=null,j=null,G=0){return E.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,E=arguments[2],H=arguments[3],G=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,K,j,G)},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){R=0,I=0,C=null,he.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},Al=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var no=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var np=new F,ip=new Dt,sp=new Dt,e_=new F,rp=new it,nl=new F,Jc=new Ni,op=new it,Kc=new Xo,Rl=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rd,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jc.copy(this.boundingSphere),Jc.applyMatrix4(s),e.ray.intersectsSphere(Jc)!==!1&&(op.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(op),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===X0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,e),sp.fromBufferAttribute(s.attributes.skinWeight,e),np.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sp.getComponent(r);if(o!==0){let a=ip.getComponent(r);rp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(e_.copy(np).applyMatrix4(rp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yo=class extends wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends Vn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Kn,h=Kn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ap=new it,t_=new it,Cl=class n{constructor(e=[],t=[]){this.uuid=hr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new it;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:t_;ap.multiplyMatrices(a,t[r]),ap.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ds(t,e,e,ai,Mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Yo),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},$o=class extends yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new it,lp=new it,il=[],cp=new Ui,n_=new it,Fo=new Se,Bo=new Ni,Us=class extends Se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),cp.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Bo.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),lp.multiplyMatrices(i,Hr),Fo.matrixWorld=lp,Fo.raycast(e,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,Bh,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var sh=class extends ts{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new it,rh=new Xo,sl=new Ni,rl=new F,Zo=class extends wn{constructor(e=new wt,t=new sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;up.copy(s).invert(),rh.copy(e.ray).applyMatrix4(up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);rl.fromBufferAttribute(u,g),hp(rl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)rl.fromBufferAttribute(u,p),hp(rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hp(n,e,t,i,s,r,o){let a=rh.distanceSqToPoint(n);if(a<t){let l=new F;rh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var or=class extends Vn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new F,s=[],r=[],o=[],a=new F,l=new it;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Jo=class extends li{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oh=class extends Jo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ol=new F,jc=new Vh,Qc=new Vh,eu=new Vh,io=class extends li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ol.subVectors(s[0],s[1]).add(s[0]),c=ol);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),jc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),eu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(jc.calc(l),Qc.calc(l),eu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function i_(n,e){let t=1-n;return t*t*e}function s_(n,e){return 2*(1-n)*n*e}function r_(n,e){return n*n*e}function Ho(n,e,t,i){return i_(n,e)+s_(n,t)+r_(n,i)}function o_(n,e){let t=1-n;return t*t*t*e}function a_(n,e){let t=1-n;return 3*t*t*n*e}function l_(n,e){return 3*(1-n)*n*n*e}function c_(n,e){return n*n*n*e}function Go(n,e,t,i,s){return o_(n,e)+a_(n,t)+l_(n,i)+c_(n,s)}var Pl=class extends li{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ah=class extends li{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y),Go(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends li{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends li{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends li{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ho(e,s.x,r.x,o.x),Ho(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ch=class extends li{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ho(e,s.x,r.x,o.x),Ho(e,s.y,r.y,o.y),Ho(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fp(a,l.x,c.x,h.x,u.x),fp(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:io,CubicBezierCurve:Pl,CubicBezierCurve3:ah,EllipseCurve:Jo,LineCurve:Il,LineCurve3:lh,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:ch,SplineCurve:Dl}),hh=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this}},Ko=class extends hh{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Il(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ll(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Pl(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Dl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Jo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class n extends wt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,f=new fe,d=new F,p=new F,x=new F,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let _=i+v*h*s,y=Math.sin(_),L=Math.cos(_);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*y,u.y=e[R].y,u.z=e[R].x*L,o.push(u.x,u.y,u.z),f.x=v/t,f.y=R/(e.length-1),a.push(f.x,f.y);let I=l[3*R+0]*y,C=l[3*R+1],w=l[3*R+0]*L;c.push(I,C,w)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,L=y,R=y+e.length,I=y+e.length+1,C=y+1;r.push(L,R,C),r.push(I,C,R)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Xn=class n extends Ns{constructor(e=1,t=1,i=4,s=8){let r=new Ko;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var jt=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function v(){let y=new F,L=new F,R=0,I=(t-e)/i;for(let C=0;C<=r;C++){let w=[],b=C/r,P=b*(t-e)+e;for(let V=0;V<=s;V++){let B=V/s,k=B*l+a,J=Math.sin(k),U=Math.cos(k);L.x=P*J,L.y=-b*i+g,L.z=P*U,u.push(L.x,L.y,L.z),y.set(J,I,U).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-b),w.push(p++)}x.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let b=x[w][C],P=x[w+1][C],V=x[w+1][C+1],B=x[w][C+1];(e>0||w!==0)&&(h.push(b,P,B),R+=3),(t>0||w!==r-1)&&(h.push(P,V,B),R+=3)}c.addGroup(m,R,0),m+=R}function _(y){let L=p,R=new fe,I=new F,C=0,w=y===!0?e:t,b=y===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let P=p;for(let V=0;V<=s;V++){let k=V/s*l+a,J=Math.cos(k),U=Math.sin(k);I.x=w*U,I.y=g*b,I.z=w*J,u.push(I.x,I.y,I.z),f.push(0,b,0),R.x=J*.5+.5,R.y=U*.5*b+.5,d.push(R.x,R.y),p++}for(let V=0;V<s;V++){let B=L+V,k=P+V;y===!0?h.push(k,k+1,B):h.push(k+1,k,B),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qn=class n extends jt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ul=class n extends wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new F,y=new F,L=new F;for(let R=0;R<t.length;R+=3)d(t[R+0],_),d(t[R+1],y),d(t[R+2],L),l(_,y,L,v)}function l(v,_,y,L){let R=L+1,I=[];for(let C=0;C<=R;C++){I[C]=[];let w=v.clone().lerp(y,C/R),b=_.clone().lerp(y,C/R),P=R-C;for(let V=0;V<=P;V++)V===0&&C===R?I[C][V]=w:I[C][V]=w.clone().lerp(b,V/P)}for(let C=0;C<R;C++)for(let w=0;w<2*(R-C)-1;w++){let b=Math.floor(w/2);w%2===0?(f(I[C][b+1]),f(I[C+1][b]),f(I[C][b])):(f(I[C][b+1]),f(I[C+1][b+1]),f(I[C+1][b]))}}function c(v){let _=new F;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new F;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,L=m(v)/Math.PI+.5;o.push(y,1-L)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],L=o[v+4],R=Math.max(_,y,L),I=Math.min(_,y,L);R>.9&&I<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),L<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let v=new F,_=new F,y=new F,L=new F,R=new fe,I=new fe,C=new fe;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),R.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),L.copy(v).add(_).add(y).divideScalar(3);let P=g(L);x(R,b+0,v,P),x(I,b+2,_,P),x(C,b+4,y,P)}}function x(v,_,y,L){L<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=L/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ar=class extends Ko{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ko().fromJSON(s))}return this}},u_={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=kp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=m_(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let p=t;p<s;p+=t)u=n[p],f=n[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return jo(r,o,t,a,l,d,0),o}};function kp(n,e,t,i,s){let r,o;if(s===T_(n,e,t,i)>0)for(r=e;r<t;r+=i)o=dp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=dp(r,n[r],n[r+1],o);return o&&Gl(o,o.next)&&(ea(o),o=o.next),o}function lr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Gl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function jo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&__(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?f_(n,i,s,r):h_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ea(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=d_(lr(n),e,t),jo(n,e,t,i,s,r,2)):o===2&&p_(n,e,t,i,s,r):jo(lr(n),e,t,i,s,r,1);break}}}function h_(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Vr(s,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function f_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=fh(d,p,e,t,i),v=fh(x,g,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Vr(a,h,l,u,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Vr(a,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Vr(a,h,l,u,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Vr(a,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function d_(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Gl(s,r)&&zp(s,i,i.next,r)&&Qo(s,r)&&Qo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ea(i),ea(i.next),i=n=r),i=i.next}while(i!==n);return lr(i)}function p_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w_(o,a)){let l=Hp(o,a);o=lr(o,o.next),l=lr(l,l.next),jo(o,e,t,i,s,r,0),jo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function m_(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=kp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(M_(c));for(s.sort(g_),r=0;r<s.length;r++)t=x_(s[r],t);return t}function g_(n,e){return n.x-e.x}function x_(n,e){let t=v_(n,e);if(!t)return e;let i=Hp(t,n);return lr(i,i.next),lr(t,t.next)}function v_(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Vr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Qo(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&y_(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function y_(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function __(n,e,t,i){let s=n;do s.z===0&&(s.z=fh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,b_(s)}function b_(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function fh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function M_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Vr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function w_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!S_(n,e)&&(Qo(n,e)&&Qo(e,n)&&E_(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Gl(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Gl(n,e){return n.x===e.x&&n.y===e.y}function zp(n,e,t,i){let s=ll(Zt(n,e,t)),r=ll(Zt(n,e,i)),o=ll(Zt(t,i,n)),a=ll(Zt(t,i,e));return!!(s!==r&&o!==a||s===0&&al(n,t,e)||r===0&&al(n,i,e)||o===0&&al(t,n,i)||a===0&&al(t,e,i))}function al(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ll(n){return n>0?1:n<0?-1:0}function S_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&zp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Qo(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function E_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hp(n,e){let t=new dh(n.i,n.x,n.y),i=new dh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function dp(n,e,t,i){let s=new dh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function T_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vo=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];pp(e),mp(i,e);let o=e.length;t.forEach(pp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,mp(i,t[l]);let a=u_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var so=class n extends wt{constructor(e=new ar([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:A_,_,y=!1,L,R,I,C;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,L=m.computeFrenetFrames(h,!1),R=new F,I=new F,C=new F),f||(g=0,d=0,p=0,x=0);let w=a.extractPoints(c),b=w.shape,P=w.holes;if(!Vo.isClockWise(b)){b=b.reverse();for(let A=0,W=P.length;A<W;A++){let S=P[A];Vo.isClockWise(S)&&(P[A]=S.reverse())}}let B=Vo.triangulateShape(b,P),k=b;for(let A=0,W=P.length;A<W;A++){let S=P[A];b=b.concat(S)}function J(A,W,S){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(W,S)}let U=b.length,X=B.length;function q(A,W,S){let ae,ee,ge,he=A.x-W.x,ve=A.y-W.y,xe=S.x-A.x,T=S.y-A.y,M=he*he+ve*ve,$=he*T-ve*xe;if(Math.abs($)>Number.EPSILON){let ie=Math.sqrt(M),ue=Math.sqrt(xe*xe+T*T),se=W.x-ve/ie,ze=W.y+he/ie,Ae=S.x-T/ue,Be=S.y+xe/ue,vt=((Ae-se)*T-(Be-ze)*xe)/(he*T-ve*xe);ae=se+he*vt-A.x,ee=ze+ve*vt-A.y;let ye=ae*ae+ee*ee;if(ye<=2)return new fe(ae,ee);ge=Math.sqrt(ye/2)}else{let ie=!1;he>Number.EPSILON?xe>Number.EPSILON&&(ie=!0):he<-Number.EPSILON?xe<-Number.EPSILON&&(ie=!0):Math.sign(ve)===Math.sign(T)&&(ie=!0),ie?(ae=-ve,ee=he,ge=Math.sqrt(M)):(ae=he,ee=ve,ge=Math.sqrt(M/2))}return new fe(ae/ge,ee/ge)}let re=[];for(let A=0,W=k.length,S=W-1,ae=A+1;A<W;A++,S++,ae++)S===W&&(S=0),ae===W&&(ae=0),re[A]=q(k[A],k[S],k[ae]);let ce=[],we,Ne=re.concat();for(let A=0,W=P.length;A<W;A++){let S=P[A];we=[];for(let ae=0,ee=S.length,ge=ee-1,he=ae+1;ae<ee;ae++,ge++,he++)ge===ee&&(ge=0),he===ee&&(he=0),we[ae]=q(S[ae],S[ge],S[he]);ce.push(we),Ne=Ne.concat(we)}for(let A=0;A<g;A++){let W=A/g,S=d*Math.cos(W*Math.PI/2),ae=p*Math.sin(W*Math.PI/2)+x;for(let ee=0,ge=k.length;ee<ge;ee++){let he=J(k[ee],re[ee],ae);_e(he.x,he.y,-S)}for(let ee=0,ge=P.length;ee<ge;ee++){let he=P[ee];we=ce[ee];for(let ve=0,xe=he.length;ve<xe;ve++){let T=J(he[ve],we[ve],ae);_e(T.x,T.y,-S)}}}let mt=p+x;for(let A=0;A<U;A++){let W=f?J(b[A],Ne[A],mt):b[A];y?(I.copy(L.normals[0]).multiplyScalar(W.x),R.copy(L.binormals[0]).multiplyScalar(W.y),C.copy(_[0]).add(I).add(R),_e(C.x,C.y,C.z)):_e(W.x,W.y,0)}for(let A=1;A<=h;A++)for(let W=0;W<U;W++){let S=f?J(b[W],Ne[W],mt):b[W];y?(I.copy(L.normals[A]).multiplyScalar(S.x),R.copy(L.binormals[A]).multiplyScalar(S.y),C.copy(_[A]).add(I).add(R),_e(C.x,C.y,C.z)):_e(S.x,S.y,u/h*A)}for(let A=g-1;A>=0;A--){let W=A/g,S=d*Math.cos(W*Math.PI/2),ae=p*Math.sin(W*Math.PI/2)+x;for(let ee=0,ge=k.length;ee<ge;ee++){let he=J(k[ee],re[ee],ae);_e(he.x,he.y,u+S)}for(let ee=0,ge=P.length;ee<ge;ee++){let he=P[ee];we=ce[ee];for(let ve=0,xe=he.length;ve<xe;ve++){let T=J(he[ve],we[ve],ae);y?_e(T.x,T.y+_[h-1].y,_[h-1].x+S):_e(T.x,T.y,u+S)}}}ne(),me();function ne(){let A=s.length/3;if(f){let W=0,S=U*W;for(let ae=0;ae<X;ae++){let ee=B[ae];qe(ee[2]+S,ee[1]+S,ee[0]+S)}W=h+g*2,S=U*W;for(let ae=0;ae<X;ae++){let ee=B[ae];qe(ee[0]+S,ee[1]+S,ee[2]+S)}}else{for(let W=0;W<X;W++){let S=B[W];qe(S[2],S[1],S[0])}for(let W=0;W<X;W++){let S=B[W];qe(S[0]+U*h,S[1]+U*h,S[2]+U*h)}}i.addGroup(A,s.length/3-A,0)}function me(){let A=s.length/3,W=0;Fe(k,W),W+=k.length;for(let S=0,ae=P.length;S<ae;S++){let ee=P[S];Fe(ee,W),W+=ee.length}i.addGroup(A,s.length/3-A,1)}function Fe(A,W){let S=A.length;for(;--S>=0;){let ae=S,ee=S-1;ee<0&&(ee=A.length-1);for(let ge=0,he=h+g*2;ge<he;ge++){let ve=U*ge,xe=U*(ge+1),T=W+ae+ve,M=W+ee+ve,$=W+ee+xe,ie=W+ae+xe;tt(T,M,$,ie)}}}function _e(A,W,S){l.push(A),l.push(W),l.push(S)}function qe(A,W,S){je(A),je(W),je(S);let ae=s.length/3,ee=v.generateTopUV(i,s,ae-3,ae-2,ae-1);D(ee[0]),D(ee[1]),D(ee[2])}function tt(A,W,S,ae){je(A),je(W),je(ae),je(W),je(S),je(ae);let ee=s.length/3,ge=v.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);D(ge[0]),D(ge[1]),D(ge[3]),D(ge[1]),D(ge[2]),D(ge[3])}function je(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function D(A){r.push(A.x),r.push(A.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return R_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uh[s.type]().fromJSON(s)),new n(i,e.options)}},A_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(f,1-p),new fe(x,1-m)]:[new fe(a,1-l),new fe(h,1-u),new fe(d,1-p),new fe(g,1-m)]}};function R_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ro=class n extends Ul{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ta=class n extends Ul{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ke=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let R=L/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(R+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let _=h[m][v+1],y=h[m][v],L=h[m+1][v],R=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,R),(m!==i-1||l<Math.PI)&&d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nl=class extends At{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},wi=class extends ts{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fs=class extends wi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ns=class extends ts{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function cl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function C_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var oo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends oo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ad:r=e,a=2*t-i;break;case ld:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:o=e,l=2*i-t;break;case ld:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+v*o[c+L]+_*o[l+L]+y*o[u+L];return r}},mh=class extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},gh=class extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cl(t,this.TimeBufferType),this.values=cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cl(e.times,Array),values:cl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ml:t=this.InterpolantFactoryMethodDiscrete;break;case zu:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return zu;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&C_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=zu;var cr=class extends Si{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=ml;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Si{};xh.prototype.ValueTypeName="color";var vh=class extends Si{};vh.prototype.ValueTypeName="number";var yh=class extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fl=class extends Si{InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}};Fl.prototype.ValueTypeName="quaternion";Fl.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Si{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=ml;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Si{};_h.prototype.ValueTypeName="vector";var bh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},P_=new bh,Mh=class{constructor(e){this.manager=e!==void 0?e:P_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bl=class extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},na=class extends Bl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tu=new it,gp=new F,xp=new F,wh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qo,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sh=class extends wh{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Bl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ol=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=vp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function vp(){return performance.now()}var Wh="\\[\\]\\.:\\/",I_=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",L_="[^"+Wh.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",Xh),U_=/(WCOD+)?/.source.replace("WCOD",L_),N_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),B_=new RegExp("^"+D_+U_+N_+F_+"$"),O_=["material","materials","bones","map"],Eh=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I_,"")}static parseTrackName(e){let t=B_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);O_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Eh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var sa=class n extends Se{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new gn;let i=this,s=t.color!==void 0?new Xe(t.color):new Xe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new _i,u=new F,f=new F,d=new F,p=new it,x=new F(0,0,-1),g=new Dt,m=new F,v=new F,_=new Dt,y=new it,L=this.camera,R=new ln(r,o,{samples:c,type:On}),I=new At({name:l.name!==void 0?l.name:"unspecified",uniforms:Fi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=R.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(C,w,b){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0)return;m.reflect(u).negate(),m.add(f),p.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),L.position.copy(m),L.up.set(0,1,0),L.up.applyMatrix4(p),L.up.reflect(u),L.lookAt(v),L.far=b.far,L.updateMatrixWorld(),L.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(L.projectionMatrix),y.multiply(L.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(L.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let P=L.projectionMatrix;_.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],_.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],_.z=-1,_.w=(1+P.elements[10])/P.elements[14],g.multiplyScalar(2/g.dot(_)),P.elements[2]=g.x,P.elements[6]=g.y,P.elements[10]=g.z+1-a,P.elements[14]=g.w,i.visible=!1;let V=C.getRenderTarget(),B=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(R),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,L),C.xr.enabled=B,C.shadowMap.autoUpdate=k,C.setRenderTarget(V);let J=b.viewport;J!==void 0&&C.state.viewport(J),i.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),i.material.dispose()}}};sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Vl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},z_=new eo(-1,1,1,-1,0,1),qh=class extends wt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},H_=new qh,Bs=class{constructor(e){this._mesh=new Se(H_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,z_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var uo=class extends ei{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fi.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ra=class extends ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wl=class extends ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Xl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new fe);this._width=i.width,this._height=i.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uo(Vl),this.copyPass.material.blending=Li,this.clock=new Ol}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(o instanceof ra?i=!0:o instanceof Wl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ql=class extends ei{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Gp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ho=class n extends ei{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,o,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new ln(r,o,{type:On});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new ln(r,o,{type:On});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Gp;this.highPassUniforms=Fi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Vl;this.copyUniforms=Fi.clone(h.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Is,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Xe,this.oldClearAlpha=1,this.basic=new Wn,this.fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new At({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ho.BlurDirectionX=new fe(1,0);ho.BlurDirectionY=new fe(0,1);var Vp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Yl=class extends ei{constructor(){super();let e=Vp;this.uniforms=Fi.clone(e.uniforms),this.material=new Nl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function ti(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new wt,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Wp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Wp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Wp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ce=n=>document.getElementById(n),{sin:O,cos:Ee,abs:Ie,min:rt,max:Ye,floor:ft,hypot:ic,PI:Z,random:oe,exp:tn,sqrt:ni}=Math,Et=(n,e,t)=>rt(t,Ye(e,n)),ot=(n,e,t)=>n+(e-n)*t,hn=(n,e,t)=>(t=Et((t-n)/(e-n),0,1),t*t*(3-2*t)),nn=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Ze=n=>new Xe(n),N=(n,e,t)=>new F(n,e,t),ba=matchMedia("(pointer:coarse)").matches,vr=matchMedia("(prefers-reduced-motion:reduce)").matches,Mr=800,xt=[{n:"Amazon River",y:"Brazil",set:"jungle",len:900,falls:[.52],croc:.42,foes:["croc","fish"],top:"#7f97ab",hor:"#dfe6e4",sun:"#fff3dc",sd:[.35,.75,-.55],si:2.3,hi:1.55,fog:.0056,fc:"#b4c4bf",leaf:["#3f6a24","#8fb23f"],deep:"#3b2b1b",shal:"#7d5a36",mud:"#6d4a30",moss:"#5f7d2c",cloud:.75,prof:[1.35,.07,13,0,3]},{n:"Nile River",y:"Egypt",set:"desert",len:1100,falls:[],croc:.7,foes:["croc","croc","hippo"],top:"#4f86bd",hor:"#ffdca6",sun:"#ffd79a",sd:[.45,.36,-.85],si:3.6,hi:1.35,fog:.0034,fc:"#efcf9e",leaf:["#6d8a2c","#b9c052"],deep:"#1d3f3c",shal:"#5c8a6a",mud:"#d3a566",moss:"#8a9a3c",cloud:.12,prof:[.7,.05,9,0,3]},{n:"Kentucky River",y:"Kentucky, USA",set:"autumn",len:1250,falls:[.6],croc:.25,foes:["fish"],top:"#5f94cf",hor:"#ffe3b8",sun:"#ffe2ae",sd:[-.4,.42,-.8],si:3.2,hi:1.35,fog:.0042,fc:"#e6cfae",leaf:["#b9b39a","#fff0d8"],deep:"#22301f",shal:"#6d7044",mud:"#a49a84",moss:"#7d8f35",cloud:.4,prof:[1.2,.08,8,13,9]},{n:"Dinosaur Valley",y:"66 million years ago",set:"dino",len:1400,falls:[.86],croc:.4,foes:["croc","swoop"],boss:["rex","rex"],bat:[.2,.6],top:"#5a6d8e",hor:"#ffc08a",sun:"#ffbd78",sd:[.2,.24,-.95],si:3.2,hi:1.3,fog:.005,fc:"#dcae8b",leaf:["#55702a","#c2a83e"],deep:"#2a2517",shal:"#7f6636",mud:"#6a4b36",moss:"#75832c",cloud:.55,prof:[1.3,.07,15,0,3]},{n:"Fjord Country",y:"Norway",set:"fjord",len:1500,falls:[.4,.78],croc:0,boss:["kraken"],bat:[.48],whale:1,ice:1,top:"#4f83b8",hor:"#cfe0ee",sun:"#fff1de",sd:[-.4,.42,-.8],si:2.5,hi:1.35,fog:.0042,fc:"#b3cbdd",leaf:["#23453a","#4f7a62"],deep:"#0c2f3d",shal:"#3f8391",mud:"#6c665f",moss:"#dfe9f2",cloud:.5,snow:1,prof:[1.1,.1,20,0,3]},{n:"Grand Canyon",y:"Arizona, USA",set:"canyon",len:1650,falls:[.3,.68],croc:.5,foes:["bomb","swoop"],top:"#3f7fc4",hor:"#ffd2a0",sun:"#ffdba6",sd:[.5,.5,-.7],si:3.5,hi:1.3,fog:.0036,fc:"#e2b18a",leaf:["#7d8a45","#c7bd6a"],deep:"#23403a",shal:"#6d7d55",mud:"#c96d3c",moss:"#b5693a",cloud:.25,band:1,prof:[1,.06,6,30,3.2]},{n:"Cherry Blossom River",y:"Mount Fuji, Japan",set:"sakura",len:1750,falls:[.55],croc:.4,foes:["fish"],top:"#6fa6dd",hor:"#ffe1e6",sun:"#fff0dc",sd:[-.35,.55,-.75],si:2.7,hi:1.6,fog:.0042,fc:"#e6cfd8",leaf:["#d9d4d0","#ffffff"],deep:"#1b3a40",shal:"#5e8f86",mud:"#857a68",moss:"#7fa04a",cloud:.35,prof:[1.1,.06,9,0,3]},{n:"Li River",y:"Guilin, China",set:"karst",len:1900,falls:[.35,.8],croc:.35,foes:["fish","swoop"],top:"#8fb3b8",hor:"#e6efe2",sun:"#fff6da",sd:[.4,.6,-.7],si:2.1,hi:1.7,fog:.006,fc:"#bfd2c8",leaf:["#6f9a4a","#c4dc82"],deep:"#16382f",shal:"#5c9478",mud:"#7a6c52",moss:"#6d9440",cloud:.6,prof:[1.2,.06,10,0,3]},{n:"Grand Canal",y:"Venice, Italy",set:"venice",len:2e3,falls:[],croc:.25,foes:["swoop"],boats:1,top:"#5a92cf",hor:"#ffe2ba",sun:"#ffe0a8",sd:[-.5,.42,-.8],si:3.2,hi:1.45,fog:.0044,fc:"#ecd3b4",leaf:["#4f7a3a","#9ab85a"],deep:"#123f42",shal:"#3f8a80",mud:"#b9ab98",moss:"#8b8a72",cloud:.3,prof:[1.15,0,0,0,3]},{n:"Northern Lights",y:"Iceland",set:"aurora",len:2200,falls:[.3,.7],croc:.45,foes:["bomb","shark"],whale:1,ice:1,top:"#0a1836",hor:"#2f6a80",sun:"#bcd8ff",sd:[-.3,.5,-.85],si:1.25,hi:.95,fog:.0044,fc:"#27506a",leaf:["#1d4a4e","#4f8f86"],deep:"#04131c",shal:"#12485a",mud:"#4a5058",moss:"#c8dcea",cloud:.16,snow:.85,glow:.8,aur:1,prof:[1.1,.1,20,0,3]},{n:"Zambezi River",y:"Zambia, Africa",set:"savanna",len:1600,falls:[.28,.55,.82],croc:.6,foes:["hippo","hippo","croc"],top:"#4f8fcb",hor:"#ffd9a0",sun:"#ffd9a0",sd:[.5,.3,-.85],si:3.4,hi:1.35,fog:.0036,fc:"#eccb98",leaf:["#7b7a2c","#c9b455"],deep:"#2a2c1b",shal:"#7d7340",mud:"#b07a45",moss:"#a89a48",cloud:.12,prof:[1,.05,9,0,3]},{n:"Outback River",y:"Northern Territory, Australia",set:"outback",len:1700,falls:[.5],croc:.55,foes:["croc","fish","swoop"],top:"#2f7fd0",hor:"#ffc99a",sun:"#ffe0b0",sd:[-.5,.55,-.7],si:3.6,hi:1.3,fog:.0034,fc:"#e8b48c",leaf:["#7d8a4a","#b9c07a"],deep:"#243a34",shal:"#8a6a44",mud:"#c4562c",moss:"#b98a48",cloud:.12,prof:[1.1,.06,8,9,8]},{n:"Castle River",y:"The Rhine, Germany",set:"rhine",len:1750,falls:[.65],croc:.35,foes:["swoop","fish"],boss:["kraken"],bat:[.3],top:"#6fa3d6",hor:"#fbe6c4",sun:"#fff0cc",sd:[.4,.45,-.8],si:2.9,hi:1.5,fog:.0044,fc:"#dcd9c0",leaf:["#4d7f34","#a4c25a"],deep:"#18332e",shal:"#5d7d5c",mud:"#7b6a4e",moss:"#6d9440",cloud:.22,prof:[1.2,.12,24,0,3]},{n:"River Thames",y:"London, England",set:"london",len:1800,falls:[],croc:.4,foes:["swoop"],boats:2,top:"#8b9bb0",hor:"#e9e4dc",sun:"#fff0d8",sd:[-.4,.5,-.8],si:2.1,hi:1.75,fog:.006,fc:"#c9ccce",leaf:["#4f7a3a","#9ab85a"],deep:"#20302c",shal:"#5d6a55",mud:"#9a9488",moss:"#7d8468",cloud:.72,prof:[1.2,0,0,0,3]},{n:"Volcano Coast",y:"Hawaii, USA",set:"volcano",len:1900,falls:[.4],croc:.75,foes:["bomb","shark","bomb"],top:"#4a4f78",hor:"#ff9a5c",sun:"#ffb070",sd:[.25,.3,-.95],si:2.9,hi:1.25,fog:.0046,fc:"#d08a6a",leaf:["#3f7a34","#94c04a"],deep:"#0b3340",shal:"#2f8f8a",mud:"#3b3436",moss:"#557a34",cloud:.5,prof:[1.3,.08,16,0,3]},{n:"Yeti Gorge",y:"The Himalayas, Nepal",set:"himalaya",len:2e3,falls:[.33,.7],croc:.6,foes:["bomb"],boss:["yeti","yeti"],bat:[.12,.5],ice:1,top:"#2f6fc0",hor:"#dfeaf6",sun:"#fff4e0",sd:[.4,.5,-.8],si:2.9,hi:1.35,fog:.0038,fc:"#bcd0e4",leaf:["#2a4a3a","#587f62"],deep:"#0f3a4a",shal:"#4a9aa8",mud:"#77706c",moss:"#e6eff8",cloud:.3,snow:.95,prof:[1.2,.12,24,11,9]},{n:"Spooky Bayou",y:"Louisiana, USA",set:"bayou",len:2100,falls:[],croc:.65,foes:["swoop","croc","swoop"],top:"#12122e",hor:"#6a4f8a",sun:"#d8c8ff",sd:[.3,.45,-.85],si:2.7,hi:2.5,fog:.0055,fc:"#3f3a62",leaf:["#2f4a34","#5f7f4a"],deep:"#0c1512",shal:"#2f4a34",mud:"#3f352c",moss:"#4a6a34",cloud:.42,glow:.45,prof:[.7,.03,10,0,3]},{n:"Mars Rapids",y:"The year 2492",set:"mars",len:2200,falls:[.25,.5,.78],croc:.7,foes:["bomb"],boss:["ufo","ufo"],bat:[.1,.6],top:"#3a1c2c",hor:"#f0a070",sun:"#fff0e0",sd:[-.3,.4,-.88],si:2.9,hi:1.2,fog:.004,fc:"#c9805c",leaf:["#7d5a8a","#c79ad8"],deep:"#102a3c",shal:"#3f8a9a",mud:"#b5532e",moss:"#c9683c",cloud:.12,glow:.3,band:1,prof:[1.1,.08,10,20,5]}];for(let n of xt){for(let e of["top","hor","sun","fc","deep","shal","mud","moss"])n[e]=Ze(n[e]);n.leaf=n.leaf.map(Ze),n.sd=N(...n.sd).normalize(),n.snow=n.snow||0,n.glow=n.glow||0,n.aur=n.aur||0}var bt=0,Aa=n=>bt>=0?bt:ft(Ye(0,n)/Mr)%xt.length,Ma=n=>{if(bt>=0)return[xt[bt],xt[bt],0];n=Ye(0,n);let e=Aa(n);return[xt[e],xt[(e+1)%xt.length],hn(Mr-110,Mr,n%Mr)]},hc=[{n:"Amber Rush",y:n=>`Grab ${n} amber`,x:[40,55,65],r:1,len:1300,tw:{amber:1},goal:(n,e)=>n.gems>=e,now:(n,e)=>`${rt(n.gems,e)} / ${e} amber`,p:120},{n:"Speed Run",y:n=>`Finish in ${n} seconds`,x:[66,46,34],r:2,len:1100,tw:{boost:1,time:1},goal:(n,e)=>n.t<=e,now:(n,e)=>`${Ye(0,e-n.t).toFixed(1)} s left`,p:140},{n:"Sky High",y:n=>`Stay in the air for ${n} seconds`,x:[16,20,23],r:7,len:1200,tw:{ramp:1},goal:(n,e)=>n.st.air>=e,now:(n,e)=>`${rt(e,n.st.air).toFixed(1)} / ${e} s in the air`,p:140},{n:"Rock Storm",y:()=>"Dodge falling rocks to the finish",x:[0,0,0],r:5,len:1100,tw:{storm:1},goal:()=>!0,p:160},{n:"Croc Alley",y:()=>"Get past every snapping jaw",x:[0,0,0],r:0,len:1100,tw:{foe:["croc","croc","hippo"]},goal:()=>!0,p:160},{n:"One Heart",y:()=>"Finish without a single hit",x:[0,0,0],r:6,len:1e3,tw:{one:1},goal:n=>n.lost===0,now:n=>n.lost?"Hit!":"No hits yet",p:200},{n:"Shark Bay",y:()=>"Outswim the sharks",x:[0,0,0],r:14,len:1100,tw:{foe:["shark"]},goal:()=>!0,p:180},{n:"Boss Rush",y:()=>"T-rex, yeti, kraken and UFO in one ride",x:[0,0,0],r:3,len:1900,tw:{bosses:["rex","yeti","kraken","ufo"],at:[.08,.31,.54,.77]},goal:()=>!0,p:300}],$e=null,wa=()=>$e?$e.tw:{},pa=()=>$e?$e.x[Q.diff]:0,bm=n=>{let e=new Date(n);try{let t=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(e),i=s=>t.find(r=>r.type===s).value;return`${i("year")}-${i("month")}-${i("day")}`}catch{return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`}},fc=()=>bm(Date.now()),Uf=n=>bt<0&&!$e?Ye(0,(n-1200)/[1e3,2500,2500][Q.diff]):0;function Mm(){let n=nn([...fc()].reduce((i,s)=>Math.imul(i,31)+s.charCodeAt(0)|0,11));n();let e=ft(n()*xt.length),t=hc[ft(n()*7)];return{...t,n:"Daily ride",kind:t.n,r:e,len:1e3,daily:1,p:100,seed:ft(n()*1e8)}}var cs=[["gem",60,"Collect 60 amber",50],["ramp",8,"Hit 8 ramps",50],["m",2500,"Surf 2,500 metres",60],["air",30,"Fly for 30 seconds",60],["boost",15,"Ride 15 boosts",50],["win",2,"Finish 2 rivers",80],["fall",4,"Go over 4 waterfalls",60],["foe",12,"Get past 12 creatures",70],["heart",3,"Pick up 3 hearts",50],["perfect",3,"Get 3 perfect launches",60],["boss",2,"Outrun 2 bosses",90],["clean",1,"Finish a river without a hit",100],["gem",150,"Collect 150 amber",100],["m",6e3,"Surf 6,000 metres",120],["star3",1,"Earn 3 stars on a river",100],["air",70,"Fly for 70 seconds",110],["foe",35,"Get past 35 creatures",130],["chal",1,"Win a challenge ride",120]],dc=[{n:"Easy",who:"Little kids. Steering help, and you always finish.",hp:6,cur:14,cap:30,mag:3.4,ob:.4,hit:.88,warn:1.8},{n:"Normal",who:"Everyone. 4 hearts.",hp:4,cur:15.5,cap:48,mag:2.1,ob:.8,hit:.72,warn:1.25},{n:"Wild",who:"Big challenge. 3 hearts, faster water.",hp:3,cur:20,cap:75,mag:1.6,ob:1.3,hit:.62,warn:.9}],sc=["Cave kid","Mammoth hunter","Longship raider","Beach surfer","Future rider"],nt=n=>(13*O(n*.0112)+6*O(n*.026+1))*hn(10,120,n),Tn=n=>11.5+2*O(n*.019)+1.1*O(n*.053),G_="float s3(float a,float b,float v){v=clamp((v-a)/(b-a),0.,1.);return v*v*(3.-2.*v);}float rcx(float d){return (13.*sin(d*.0112)+6.*sin(d*.026+1.))*s3(10.,120.,d);}float rhw(float d){return 11.5+2.*sin(d*.019)+1.1*sin(d*.053);}",la=(n,e)=>O(n*.31+e*2)*.55+O(n*.83+e)*.28+O(n*1.9)*.12,Ci=7,fs=[],en=n=>{let e=0;for(let t of fs){if(n<t)break;e-=Ci}return e},Ql=n=>{let e=0;for(let t of fs){if(n<t-1)break;e-=Ci*hn(t-.8,t+1.8,n)}return e},mf=(n,e,t)=>fs.some(i=>n>i-e&&n<i+t),ca=(n,e)=>{let[t,i,s]=Ma(n),r=u=>ot(t.prof[u],i.prof[u],s),o=e<0?-1:1,a=Ie(e)-Tn(n)+la(n,o);if(a<0)return Ye(-2.4,a*.55-.12);let l=a+O(n*.13+o)*1.3+O(n*.37+o*2)*.7,c=r(3),h=r(4);return hn(0,1.9,a)*(r(0)*(1+.26*O(n*.21+o)))-.12+Ye(0,a-2)*r(1)+hn(16,60,a)*(r(2)+(r(2)?3:0)*O(n*.05+o*3))+(c?c*(.34*hn(h,h+1.5,l)+.3*hn(h+4,h+6,l)+.36*hn(h+10.5,h+14,l))*(1+.14*O(n*.06+o*4)):0)+O(n*.6+e*.7)*.12*rt(1,a)},Q={amber:0,best:0,up:[0,0,0,0],runs:0,mute:!1,seen:0,diff:0,lv:[],at:0,look:{w:0,f:-1,b:-1},own:{w:[],f:[],b:[]},news:0,ch:[],ms:[],mn:0,md:0,dy:{d:"",s:0,b:0}};{let n={};try{n=JSON.parse(localStorage.getItem("stone-wake"))||{}}catch{}let e=(t,i)=>i==null?t:typeof t=="number"?Number.isFinite(+i)?+i:t:typeof t=="boolean"?!!i:Array.isArray(t)?Array.isArray(i)?i:t:typeof t=="object"?typeof i=="object"?Object.fromEntries(Object.keys(t).map(s=>[s,e(t[s],i[s])])):t:String(i);for(let t in Q)Q[t]=e(Q[t],n[t]);Q.amber=Ye(0,Q.amber),Q.up=[0,1,2,3].map(t=>Ye(0,ft(+Q.up[t]||0))),Q.lv=Array.from({length:rt(Q.lv.length,xt.length)},(t,i)=>Et(ft(+Q.lv[i]||0),0,3)),dc[Q.diff]||(Q.diff=0),(!Number.isInteger(Q.at)||Q.at<-1||Q.at>=xt.length)&&(Q.at=0),Q.mn=Ye(0,ft(Q.mn)),Q.look.w=Ye(0,Q.look.w),Q.ms=Q.ms.filter(t=>t&&cs[t.i]&&Number.isFinite(t.p)).slice(0,3);for(let t=Q.mn;Q.ms.length<3;t++)Q.ms.some(i=>i.i===t%cs.length)||(Q.ms.push({i:t%cs.length,p:0}),Q.mn=(t+1)%cs.length)}var ys=()=>{try{let n=JSON.stringify(Q);window.NATIVE?.save(n),localStorage.setItem("stone-wake",n)}catch{}},rc=n=>Math.round(20*1.5**Q.up[n]/5)*5,gf=12,ds=()=>rt(4,ft(Q.up.reduce((n,e)=>n+e)/6)),Ct=1/60,pe,rn=[],Ht,cn=[],xs=()=>dc[Q.diff],fi=()=>$e?$e.len:bt<0?1e9:xt[bt].len;function V_(n=$e?$e.seed||$e.r*331+$e.len:bt<0?ft(oe()*1e9):bt*977+5){let e=nn(n^77);if(fs=[],bt<0){let t=430;for(let i=0;i<160;i++)fs.push(ft(t)),t+=520+e()*380}else fs=wa().bosses?[]:xt[bt].falls.map(t=>ft(t*fi()));for(pe={mode:"aim",d:0,u:0,y:0,w:0,pw:0,vy:0,v:0,uv:0,tu:0,t:0,pow:0,gems:0,tot:0,bonus:0,hp:wa().one?1:xs().hp,st:{gem:0,ramp:0,m:0,air:0,boost:0,win:0,fall:0,foe:0,heart:0,perfect:0,boss:0,clean:0,star3:0,chal:0},lost:0,inv:0,air:!1,at:0,gl:yr(),wob:0,boost:0,lean:0,pd:0,pu:0,py:0,seen:0,open:0,scr:0,rex:null,rexN:0,win:0},Ht={r:nn(n),d:40,ramp:0,heart:0,whale:-80,f:0,bomb:0},rn=[];Ht.d<520;)wm()}var yr=()=>1.6+Q.up[2]*.42;function Bi(n,e,t,i,s=0,r=0){for(let o=0;o<t;o++)rn.push({k:0,d:n+o*3,u:e+r*o,y:i+s*O((o+.5)/t*Z)});pe.tot+=t}var W_={croc:5,hippo:9,fish:10,shark:11,swoop:12,bomb:13};function Xp(n,e,t,i,s){let r=W_[e[ft(n()*e.length)]],o={k:r,d:t,u:i,ph:n()*6,s:n()<.5?-1:1};return r===5&&(o.u=o.u0=i*.75),r===9&&(o.u=i*.7),r===10&&(o.u=0),r===11&&(o.u=i*.8),rn.push(o),r}function wm(){let n=Ht.r,e=Ht.d;if(e>fi()-32){Ht.d=1e9;return}let t=fs.find(i=>e>i-26&&e<i+44);if(t!==void 0){if(Ht.f!==t){Ht.f=t,rn.push({k:4,d:t-13,u:0});for(let i=0;i<8;i++){let s=.1+i*.16;rn.push({k:0,d:t+s*22,u:0,y:Ye(.75,Ci+2.6*s-6.25*s*s+.4)})}pe.tot+=8}Ht.d=t+46}else{let i=xt[Aa(e)],s=wa(),r=Tn(e)-2.8,o=(n()*2-1)*r,a=n(),l=Uf(e),c=rt(1,e/2600),h=q_(e),u=xs().ob*(.75+c*.5)*(1+l*.3)*(s.amber||s.boost||s.ramp?.55:s.foe?1.35:1),f=s.foe||i.foes||["croc"],d=s.foe?.9:i.croc;if(!s.one&&e-Ht.heart>330+l*260)Ht.heart=e,rn.push({k:6,d:e+6,u:o*.7,y:.9}),Ht.d+=18;else if(i.whale&&!h&&e-Ht.whale>230)Ht.whale=e,rn.push({k:8,d:e+34,u:0,s:n()<.5?-1:1}),Bi(e+6,0,8,.75),Ht.d+=30;else if(s.storm&&e-Ht.bomb>[34,24,17][Q.diff]&&e>60)Ht.bomb=e,Xp(n,["bomb"],e+6,o,r),Bi(e,Et(o+(o>0?-6:6),-r,r),3,.75),Ht.d+=12;else if(!h&&(e-Ht.ramp>(s.ramp?64:95)&&a<(s.ramp?.9:.5)||e-Ht.ramp>150)){Ht.ramp=e;let p=o*.6;rn.push({k:4,d:e+3,u:p},{k:3,d:e+18,u:p}),Bi(e+30,p,8,3.2,3.4),Ht.d+=s.ramp?66:78}else if(a<(s.boost?.6:.24))rn.push({k:4,d:e,u:o}),Bi(e+7,o,4,.75),Ht.d+=20;else if(s.amber&&a<.8)Bi(e,o,10,.75,0,(n()-.5)*.7),Ht.d+=30;else if(n()<u*(h?.12:.75)){let p=n();if(p<d&&e>95)Xp(n,f,e,o,r),Bi(e-3,Et(o+(o>0?-6:6),-r,r),3,.75);else if(p<.72+d*.2){let x=n()<u*.4,g=Et(o+(o>0?-1:1)*(7+n()*3),-r,r);rn.push({k:1,d:e,u:o,r:.9+n()*.8,s:n()*9}),x?(rn.push({k:1,d:e+5+n()*3,u:g,r:.8+n()*.5,s:n()*9}),Bi(e-1,(o+g)/2,3,.75)):Bi(e-3,Et(o+(o>0?-5:5),-r,r),4,.75)}else rn.push({k:2,d:e,u:o,a:(n()-.5)*.7,l:2.4+n()}),Bi(e-3,Et(o+(o>0?-6.5:6.5),-r,r),4,.75);Ht.d+=20+n()*9-c*4-rt(8,l*1.8)}else Bi(e,o,6,.75,0,(n()-.5)*.8),Ht.d+=21}rn.sort((i,s)=>i.d-s.d)}var X_=()=>{let n=wa();return n.bosses?n.bosses.map((e,t)=>[e,n.at[t]*fi()]):$e?[]:bt>=0?(xt[bt].boss||[]).map((e,t)=>[e,xt[bt].bat[t]*xt[bt].len]):null},Sm=n=>{let e=X_();if(e)return e.map(([s,r],o)=>[s,r,o+1]);let t=ft(Ye(0,n)/Mr),i=xt[t%xt.length];return i.boss?[[i.boss[0],t*Mr+250,t+1]]:[]},q_=n=>Sm(n).some(([,e])=>n>e+30&&n<e+330),xf=(n,e)=>{let t=(pe.t*.4+n.ph+e*.17)%1.35;if(t>1)return null;let i=Tn(n.d)-1.5;return[n.s*ot(-i,i,t),O(t*Z)*3.3-.3]};function Y_(n){let e=n>.95?.85:n;pe.mode="ride",pe.v=Ye(xs().cur+2,(.55+.45*rt(1,e/.8))*(27+Q.up[0]*1.9)),pe.perfect=n>.72&&n<=.95,pe.perfect&&(pe.v*=1.08,pe.st.perfect++),pe.v=rt(pe.v,xs().cap),pe.vy=3.2,pe.air=!0,pe.y=1,cn.push(["launch",pe.perfect])}function is(n){let e=pe;e.inv>0||(e.v*=xs().hit,e.wob=1,e.inv=1.6,e.hp--,e.lost++,Q.diff===0&&bt>=0&&(e.hp=Ye(1,e.hp)),cn.push(["hit",n]),e.hp<=0&&(e.mode="over",e.why=n))}function $_(n){if(Q.diff||pe.air)return n;let e=0;for(let i of rn){let s=i.d-pe.d;if(s<1||s>(i.k===13?30:19)||i.x)continue;let r=pe.u-i.u,o=i.k===1?i.r+1.4:i.k===2?i.l+1.2:{5:2.8,9:3,11:2.6,12:2.6,13:3.2}[i.k]||0;if(o&&Ie(r)<o){let a=r>=0?1:-1;Ie(i.u+a*o)>Tn(pe.d)-2&&(a=-a),e+=a*.85}i.k===3&&Ie(r)<4.5&&(e-=Et(r/2,-.5,.5))}let t=pe.rex;return t&&t.tt>0&&Ie(pe.u-t.tu)<2.8&&(e+=(pe.u>=t.tu?1:-1)*.8),Et(n+e*(1-rt(1,Uf(pe.d)*.12)),-1,1)}function Z_(){let n=pe,e=n.rex;e.t+=Ct;let t=Tn(n.d);if(e.m==="wait"){e.dd=e.D-n.d,e.u=e.s*(t-1.2),e.dd<11&&(e.m="run",e.rest=1.1);return}if(e.m==="run"){e.dd=ot(e.dd,1.5,1-tn(-Ct*1.1));let i=e.s*(t-3.2);e.tt>0?(e.tt-=Ct,e.u=ot(e.u,e.tt<.35?e.tu+e.s*2.6:i,1-tn(-Ct*(e.tt<.35?9:3))),e.tt<=0&&(e.bite=.55,e.rest=.9+Q.diff*-.12+oe()*.5,e.n++,cn.push(["bite",e.tu]),Ie(n.u-e.tu)<2&&n.y<3.2&&(e.hit=1,is(e.k)))):(e.bite=Ye(0,e.bite-Ct),e.bite||(e.u=ot(e.u,i,1-tn(-Ct*3))),e.rest-=Ct,e.rest<=0&&(e.n>=4?(e.m="leave",cn.push(["rexlose",e.k]),n.bonus+=25,n.st.boss++):(e.tt=xs().warn,e.tu=Et(n.u,-t+2.5,t-2.5),cn.push(["warn"]))));return}e.dd-=(6+e.t*.2)*Ct*1.6,e.u=ot(e.u,e.s*(t+1),Ct*2),e.bite=0,e.dd<-26&&(n.rex=null)}function J_(n,e){let t=pe,i=xs();if(t.pd=t.d,t.pu=t.u,t.py=t.y,t.pw=t.w,t.t+=Ct,t.mode!=="ride")return;let s=Et($_(n),-1,1),r=t.v;t.inv=Ye(0,t.inv-Ct),t.tu=s*(6.5+rt(r,40)*.24)*(t.air?.8:1)*rt(1,r/7),t.uv=ot(t.uv,t.tu,1-tn(-Ct*(t.air?4.5:7))),t.u+=t.uv*Ct,t.lean=ot(t.lean,t.uv/12,1-tn(-Ct*9));let o=Tn(t.d)-1.7+(t.air&&t.y>2?1:0);t.scr=0,Ie(t.u)>o&&(t.u=Et(t.u,-o,o),t.air||(t.v-=t.v*.3*Ct,t.scr=1),t.uv*=.8),t.boost=Ye(0,t.boost-Ct),t.wob=Ye(0,t.wob-Ct*1.4);let a=Uf(t.d),l=rt(i.cap,i.cur+Q.up[1]*.75+(bt<0?rt(9,t.d/900):0))+rt(26,a*3);t.v<l?t.v+=(l-t.v)*1.1*Ct:t.boost<=0&&(t.v-=((t.v-l)*(t.air?.06:.2)/(1+Q.up[1]*.05)+.15)*Ct);let c=t.d;t.d+=t.v*Ct;for(let u of fs)c<u&&t.d>=u&&(t.y+=Ci,t.py+=Ci,t.air=!0,t.at=0,t.vy=2.6,t.gl=rt(yr(),t.gl+yr()*.5),t.st.fall++,cn.push(["fall"]));if(t.air){t.at+=Ct;let u=e&&t.gl>0&&t.at>.18&&t.vy<4.5;t.open=u,t.st.air+=Ct,u?(t.gl=Ye(0,t.gl-Ct),t.vy=Ye(t.vy-2.6*Ct,-1.15)):t.vy-=12.5*Ct,t.y+=t.vy*Ct,t.y<=0&&(t.y=0,t.air=!1,t.open=!1,cn.push(["splash",rt(1,-t.vy/12+.25),t.at]),t.at>2.2&&cn.push(["big",t.at]),t.vy=0,t.at=0)}for(let u of rn){if(u.d>t.d+16)break;if(u.d<t.d-14||u.x)continue;let f=u.d-t.d;u.k===5&&(u.u=u.u0+O(t.t*.75+u.ph)*2.1);let d=u.u-t.u;if(!u.past&&f<-2.5&&u.k in{5:1,9:1,10:1,11:1,12:1,13:1}&&(u.past=1,t.st.foe++),u.k===0||u.k===6){let p=i.mag;Ie(f)<Ye(1.5,p*.8)&&Ie(d)<p&&Ie(u.y-t.y-.8)<p+.4&&(u.x=1,u.k===0?(t.gems++,cn.push(["gem",u])):(t.st.heart++,t.hp=rt(i.hp+1,t.hp+1),cn.push(["heart",u])))}else if(u.k===1)Ie(f)<u.r*.9&&Ie(d)<u.r+.4&&t.y<u.r*.9&&!t.inv&&(u.x=1,is("rock"));else if(u.k===2){let p=d*Ee(u.a)-f*O(u.a),x=d*O(u.a)+f*Ee(u.a);Ie(x)<.75&&Ie(p)<u.l+.3&&t.y<.75&&!t.inv&&(u.x=1,is("log"))}else if(u.k===5)Ie(f)<2&&Ie(d)<1.15&&t.y<.8&&!t.inv&&(u.x=1,is("croc"));else if(u.k===9)Ie(f)<2.1&&Ie(d)<1.55&&t.y<1.5&&!t.inv&&(u.x=1,is("hippo"));else if(u.k===10){if(Ie(f)<1.1&&!t.inv)for(let p=0;p<3;p++){let x=xf(u,p);if(x&&Ie(x[0]-t.u)<.95&&Ie(x[1]-t.y-.9)<1.05){u.x=1,is("fish");break}}}else u.k===11?Ie(f)<2.1&&Ie(d)<1.1&&t.y<1&&!t.inv&&(u.x=1,is("shark")):u.k===12?Ie(f)<1.3&&Ie(d)<1.25&&t.y<2.3&&!t.inv&&(u.x=1,is("swoop")):u.k===3?!t.air&&t.d>u.d-3&&Ie(d)<2.3?t.d<u.d+3?t.y=(t.d-u.d+3)/6*1.75:(u.x=1,t.air=!0,t.at=0,t.y=1.75,t.vy=4+t.v*.13,t.st.ramp++,t.gl=rt(yr(),t.gl+yr()*.75),cn.push(["jump"])):!t.air&&t.y>0&&t.d>u.d-3&&t.d<u.d+3&&Ie(d)<2.8&&(t.y=0):u.k===4&&!t.air&&Ie(f)<2.6&&Ie(d)<2.2&&(u.x=1,t.v=rt(i.cap,t.v+7+Q.up[0]*.4),t.boost=.9,t.st.boost++,cn.push(["boost"]))}!t.air&&t.y>0&&!rn.some(u=>u.k===3&&!u.x&&Ie(u.d-t.d)<3.4&&Ie(u.u-t.u)<2.4)&&(t.y=Ye(0,t.y-8*Ct));for(let u of rn){let f=u.d-t.d;if(f>110)break;u.x||f<-3||(u.k===8?!u.go&&f<58&&(u.go=t.t,cn.push(["whale"])):u.k===11?f>1&&f<46&&(u.u+=Et(t.u-u.u,-1,1)*[1.5,2.7,3.8][Q.diff]*Ct):u.k===12?!u.go&&f<38&&(u.go=t.t,cn.push(["screech"])):u.k===13&&(!u.go&&f<=t.v*1.45?(u.go=t.t,cn.push(["drop"])):u.go&&!u.land&&t.t-u.go>=1.45&&(u.land=t.t,cn.push(["bomb",u]),Ie(f)<2.6&&Ie(u.u-t.u)<2.1&&t.y<2.6&&is("bomb"))))}if(t.mode==="ride"&&!t.rex)for(let[u,f,d]of Sm(t.d))t.d>f&&t.d<f+90&&t.rexN<d&&!mf(t.d,330,0)&&(t.rexN=d,t.rex={k:u,m:"wait",D:t.d+58,dd:58,s:d%2?1:-1,u:0,t:0,n:0,tt:0,tu:0,bite:0,rest:1},cn.push(["rex",u]));t.rex&&Z_(),t.w=en(t.d)+t.y;let h=ft(t.d/Mr);for(bt<0&&h>t.seen&&(t.seen=h,cn.push(["place",h%xt.length]));Ht.d<t.d+480;)wm();for(;rn.length&&rn[0].d<t.d-60;)rn.shift();t.d>=fi()&&t.mode==="ride"&&(t.win=1,t.mode="over")}var oc=(()=>{try{let n=JSON.parse(localStorage.getItem("rr-q")||"{}");return Date.now()-(n.t||0)<3*864e5?n:{}}catch{return{}}})(),Yh=n=>{try{localStorage.setItem("rr-q",JSON.stringify({...n,t:Date.now()}))}catch{}},Wt=/[?&]lite=0/.test(location.search)?!1:ba||!!oc.lite||/[?&]lite/.test(location.search),Nf=[{pr:1.5,w:320,h:448,every:1,far:5},{pr:1.25,w:256,h:320,every:1,far:4},{pr:1,w:192,h:256,every:2,far:3},{pr:.85,w:0,h:0,every:0,far:0}],ps=Et(oc.l|0,0,3);Wt&&(lt.tonemapping_pars_fragment=lt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { vec3 c=sqrt(ACESFilmicToneMapping(color));c=mix(c,c*c*(3.-2.*c),.24);c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.03),0.);return c*c; }"));var Qt=new Tl({canvas:Ce("c"),antialias:Wt,powerPreference:"high-performance"});Qt.toneMapping=Wt?Ih:ia;Qt.toneMappingExposure=1.02;Qt.shadowMap.enabled=!Wt;Qt.shadowMap.type=Th;var St=new no,sn=new gn(58,1,.3,1200);St.fog=new Al(0,.008);sn.layers.enable(1);var ma=new na(0,0,1),_n=new ao(16777215,2),vo=new ao(16777215,.55);St.add(ma,_n,_n.target,vo,vo.target);ma.layers.enable(1);_n.layers.enable(1);_n.castShadow=!Wt;_n.shadow.mapSize.set(ba?1024:2048,ba?1024:2048);Object.assign(_n.shadow.camera,{left:-34,right:34,top:46,bottom:-30,near:5,far:190});_n.shadow.bias=-.0012;_n.shadow.normalBias=.18;_n.shadow.radius=3;vo.layers.enable(1);var Ff=(()=>{let e=new Float32Array(262144),t=new Float32Array(512*512),i=new Uint8Array(512*512*4),s=(a,l,c,h)=>{let u=nn(h),f=Float32Array.from({length:l*l},u);for(let d=0;d<512;d++){let p=d/512*l,x=ft(p),g=hn(0,1,p-x),m=(x+1)%l;for(let v=0;v<512;v++){let _=v/512*l,y=ft(_),L=hn(0,1,_-y),R=(y+1)%l;a[d*512+v]+=c*ot(ot(f[x*l+y],f[x*l+R],L),ot(f[m*l+y],f[m*l+R],L),g)}}},r=.5;for(let a of[4,8,16,32,64,128])s(e,a,r,a),s(t,a,r,a+999),r*=.52;for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=a*512+l,h=(l+1)%512,u=(a+1)%512;i[c*4]=Et(e[c],0,1)*255,i[c*4+1]=Et(t[c],0,1)*255,i[c*4+2]=Et(.5+(e[a*512+h]-e[c])*5,0,1)*255,i[c*4+3]=Et(.5+(e[u*512+l]-e[c])*5,0,1)*255}let o=new Ds(i,512,512);return o.wrapS=o.wrapT=sr,o.minFilter=bi,o.magFilter=Gn,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o})(),Me={t:{value:0},N:{value:Ff},moss:{value:Ze(0)},snow:{value:0},glow:{value:0},sd:{value:N(0,1,0)},sun:{value:Ze(0)},top:{value:Ze(0)},hor:{value:Ze(0)},cl:{value:.5},fc:{value:Ze(0)},fd:{value:.008},aur:{value:0},base:{value:0}},K_=`uniform sampler2D N;uniform vec3 top,hor,sun,sd;uniform float t,cl,glow,aur;vec3 skyC(vec3 n){float h=clamp(n.y,0.,1.);vec3 c=mix(hor,top,pow(smoothstep(-.05,.5,h),.75));float s=max(dot(n,sd),0.);c+=sun*(pow(s,6.)*.18+pow(s,60.)*.45+smoothstep(.9985,.9992,s)*5.);
 vec2 q=n.xz/(h+.28);float a=texture2D(N,q*.11+t*.0012).r*.62+texture2D(N,q*.27-t*.002).g*.38;float m=smoothstep(.66-cl*.32,.86-cl*.24,a)*smoothstep(.0,.16,h);float b=texture2D(N,q*.11+sd.xz*.03+t*.0012).r;vec3 cc=mix(hor*.34+top*.2,vec3(1.)*dot(hor,vec3(.36))+sun*.3,smoothstep(.36,.68,texture2D(N,q*.17+vec2(.3,t*.002)).r*.6+texture2D(N,q*.46+.1).g*.4+(a-b)*1.5));c=mix(c,cc,m*.93);
 vec2 g=floor(n.xy*170.);float st=step(.9965,fract(sin(dot(g,vec2(12.9,78.2)))*43758.5));c+=st*glow*smoothstep(.1,.5,h)*(1.-m);if(aur>.01){float x=n.x/(abs(n.z)+.35)*1.6;for(int i=0;i<3;i++){float k=float(i);float w=texture2D(N,vec2(x*.12+k*.31+t*.004,k*.2+t*.006)).r;float y0=.12+k*.13+(w-.5)*.75;float v=h-y0;float ray=.45+.9*texture2D(N,vec2(x*1.1+k*.4+t*.012,.3+k*.2)).g;float a=smoothstep(-.02,.03,v)*exp(-max(v,0.)*(7.-k))*ray*ray;c+=aur*a*mix(vec3(.12,1.15,.55),vec3(.55,.2,1.1),smoothstep(.02,.32,v))*(.95-k*.2);}}return c;}`,Eo=new Se(new Ke(900,40,24),new At({side:Mn,depthWrite:!1,uniforms:{N:Me.N,top:Me.top,hor:Me.hor,sun:Me.sun,sd:Me.sd,t:Me.t,cl:Me.cl,glow:Me.glow,aur:Me.aur},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:K_+"varying vec3 d;void main(){gl_FragColor=vec4(skyC(normalize(d)),1.);}"}));Eo.frustumCulled=!1;Eo.renderOrder=-10;St.add(Eo);var j_=(()=>{let e=new Uint8Array(1048576),t=(c,h)=>{let u=nn(h),f=Array.from({length:c*c},()=>[u(),u(),u()]);return(d,p)=>{let x=d/512*c,g=p/512*c,m=ft(x),v=ft(g),_=9,y=9,L=0;for(let R=-1;R<2;R++)for(let I=-1;I<2;I++){let C=f[(v+R+c)%c*c+(m+I+c)%c],w=m+I+C[0]-x,b=v+R+C[1]-g,P=w*w+b*b;P<_?(y=_,_=P,L=C[2]):P<y&&(y=P)}return[ni(_),ni(y),L]}},i=t(26,3),s=t(9,8),r=t(22,5),o=Ff.image.data,a=new Float32Array(512*512);{let c=nn(12);for(let h=0;h<5200;h++){let u=c()*512,f=c()*512,d=-Z/2+(c()-.5)*1.5,p=14+c()*26,x=.35+c()*.65;for(let g=0;g<p;g++){d+=(c()-.5)*.09,u+=Ee(d),f+=O(d);let m=(ft(f)%512+512)%512*512+(ft(u)%512+512)%512;a[m]=Ye(a[m],x*(1-g/p*.55));let v=(ft(f)%512+512)%512*512+(ft(u+1)%512+512)%512;a[v]=Ye(a[v],x*(1-g/p*.55)*.55)}}}for(let c=0;c<512;c++)for(let h=0;h<512;h++){let u=c*512+h,f=i(h,c),d=s(h+o[u*4]*.16,c+o[u*4+1]*.16),p=r(h+o[u*4+1]*.12,c),x=f[1]-f[0];e[u*4]=255*Et(rt(1,x*2.6)*(.55+.45*f[2])*(1-f[0]*.35),0,1),e[u*4+1]=255*Et((.35+.65*rt(1,(d[1]-d[0])*5))*(.62+.38*rt(1,(p[1]-p[0])*4))*(.75+.25*d[2])*(.7+.45*o[u*4]/255),0,1),e[u*4+2]=255*Et(a[u]*.85+o[u*4]/255*.2,0,1),e[u*4+3]=o[(c*3%512*512+h*3%512)*4+1]}let l=new Ds(e,512,512);return l.wrapS=l.wrapT=sr,l.minFilter=bi,l.magFilter=Gn,l.generateMipmaps=!0,l.anisotropy=Wt?4:8,l.needsUpdate=!0,l})(),Vi=(n={})=>{let e=new wi({vertexColors:!0,roughness:.95,...n.p});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{N:Me.N,uMoss:Me.moss,uSnow:Me.snow,uT:Me.t,uBase:Me.base,GDT:{value:j_}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float ms;uniform float uT;varying float vMs;varying vec3 vW;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vMs=ms;${n.tail?`{float tz=max(0.,position.z-${n.tail[0]});transformed.x+=sin(uT*${n.tail[1]}-position.z*.55)*pow(tz,1.25)*${n.tail[2]};}`:""}
 vec4 ww=vec4(position,1.);vec3 wn=objectNormal;
 #ifdef USE_INSTANCING
 ww=instanceMatrix*ww;wn=mat3(instanceMatrix)*wn;
 #endif
 ww=modelMatrix*ww;vW=ww.xyz;vWN=normalize(mat3(modelMatrix)*wn);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 uniform sampler2D N,GDT;uniform vec3 uMoss;uniform float uSnow,uBase;varying float vMs;varying vec3 vW;varying vec3 vWN;float eh;`).replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q1=vec2(vW.x*.8+vW.z*.6,vW.y*${n.bark?".22":".9"}+vW.z*${n.bark?".1":".45"});
 float a1=texture2D(N,q1*.09).r,a2=texture2D(N,q1*.43).g,a3=${n.gr&&Wt?"a2":"texture2D(N,q1*1.7).r"};eh=a1*.4+a2*.4+a3*.25;
 ${n.gr?`float up=smoothstep(.5,.78,vWN.y);${Wt?"vec4 dA=texture2D(GDT,vWN.y>.64?vW.xz*.31:vec2(vW.x+vW.z*.8,vW.y*1.05)*.17),dB=dA,dC=dA;":"vec4 dA=texture2D(GDT,vW.xz*.23),dB=texture2D(GDT,vec2(vW.x+vW.z*.8,vW.y*1.05)*.17),dC=texture2D(GDT,vW.xz*.71+.3);"}
 float wy0=vW.y-uBase,sho=(1.-smoothstep(.25,1.25,wy0+a2*.6-.3))*up;
 float rk=dB.g*.46+dB.a*.36+.16,so=mix(dA.a*.55+dC.r*.45,dA.r*.75+dC.r*.35,sho);float dt=mix(rk,so,up);
 eh=eh*.45+dt*.75;diffuseColor.rgb*=.36+1.12*dt+.35*a1;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.12,.98,.86),vec3(.86,.95,1.06),dC.a),.6);`:"diffuseColor.rgb*=.42+1.1*pow(eh,1.4)*1.35;"}
 ${n.bark?"if(distance(vW,cameraPosition)<4.+7.*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5))discard;":""}
 float mm=smoothstep(.42,.72,vWN.y*.55+a2*.5+a1*.35-.22+vMs*.28)*step(.01,vMs);vec3 mc=uMoss*(.4+1.1*a3)*(.65+.7*a1);${n.gr?`float gb=mix(dB.b,${Wt?"dA.b*1.1":"texture2D(GDT,vW.xz*.42).b*.6+dC.b*.5"},up);mc=uMoss*vec3(1.02,.94,.80)*(.22+1.35*gb)*(.62+.75*a1);mc=mix(mc,vec3(dot(mc,vec3(.33)))*vec3(1.25,1.02,.62),smoothstep(.45,.75,a2)*.45);mm*=1.-.85*sho;eh=mix(eh,gb*.8+.2,mm);`:""}
 diffuseColor.rgb=mix(diffuseColor.rgb,mc,mm*.93);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.)*(.8+.3*a3),uSnow*smoothstep(.45,.75,vWN.y+a2*.25-.05));
 float wy=vW.y-uBase;float wet=(1.-smoothstep(.05,.75,wy+a2*.4-.2))*step(-2.6,wy);diffuseColor.rgb*=1.-.5*wet;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.35,wet);").replace("#include <normal_fragment_maps>",`{vec2 dh=vec2(dFdx(eh),dFdy(eh))*${n.bump||".55"};vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt)*normal-g);}`)},e.customProgramCacheKey=()=>"e"+(n.gr||0)+(n.bark||0)+(n.bump||"")+(n.tail||""),e},Bf=Vi({gr:1,bump:".42"}),wr=Vi({bark:1,bump:".4"}),Ri=Vi({bump:".22",p:{roughness:.75}}),Q_=Vi({bump:".2",tail:["1.2","7.",".05"],p:{roughness:.62}}),ms=Vi({bump:".16",tail:[".6","4.",".12"],p:{roughness:.42}}),Gt=Vi({bump:".12",p:{roughness:.9}}),ga=Vi({bump:".1",p:{roughness:.4,emissive:"#ffffff",emissiveIntensity:0}}),e2=new wi({vertexColors:!0,transparent:!0,opacity:.72,emissive:"#8fa8ff",emissiveIntensity:.55,roughness:.6});{let n=ga.onBeforeCompile;ga.onBeforeCompile=e=>{n(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*.85;`)},ga.customProgramCacheKey=()=>"glow"}var t2=(()=>{let n=document.createElement("canvas");n.width=2048,n.height=1536;let e=n.getContext("2d",{willReadFrequently:!0}),t=nn(5),i=(h,u,f,d,p,x,g=95,m=42)=>{e.save(),e.translate(h,u),e.rotate(f);let v=e.createLinearGradient(0,-p,0,p);v.addColorStop(0,`hsl(${g-6},${m}%,${x*1.22}%)`),v.addColorStop(.48,`hsl(${g},${m}%,${x}%)`),v.addColorStop(.52,`hsl(${g+4},${m}%,${x*.72}%)`),v.addColorStop(1,`hsl(${g},${m}%,${x*.92}%)`),e.fillStyle=v,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(d*.25,-p,d*.7,-p*.8,d,0),e.bezierCurveTo(d*.7,p*.8,d*.25,p,0,0),e.fill(),e.strokeStyle=`hsla(${g-15},${m}%,${x*1.5}%,.55)`,e.lineWidth=Ye(.7,p*.09),e.beginPath(),e.moveTo(0,0),e.lineTo(d*.94,0),e.stroke(),e.restore()},s=(h,u)=>{e.save(),e.translate(h%4*512,ft(h/4)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),u(),e.restore()},r=(h,u,f)=>{let d=p=>.62+.2*O(p*3+u)+.13*O(p*7+1)+.09*O(p*13+u*2);for(let p=0;p<3;p++)for(let x=0;x<h;x++){let g=t()*6.283,m=ni(t())*(236-p*14)*d(g),v=256+Ee(g)*m,_=256+O(g)*m*.86,y=[17,30,44][p]+t()*13-(_-256)*.03,L=f&&f(p,t());i(v,_,g+(t()-.5)*1.7+.25,u*(.7+t()*.7),u*((f?.34:.19)+t()*.1),L?L[2]:y,L?L[0]:80+t()*32,L?L[1]:36+t()*16)}};s(0,()=>r(210,54)),s(7,()=>r(420,34));let o=(h,u,f,d)=>{e.strokeStyle="#6d7a34",e.lineWidth=7,e.beginPath(),e.moveTo(4,256),e.lineTo(500,256),e.stroke();for(let p=0;p<2;p++)for(let x=0;x<h;x++){let g=x/h,m=18+g*478,v=f*O(Z*(.16+g*.8))**.7*(.86+t()*.24);for(let _ of[-1,1])i(m,256,_*(d-g*.62+(t()-.5)*.14),v,u*(.8+t()*.4),24+p*13+t()*9,86+t()*16,40)}};s(1,()=>o(46,9,238,1.22)),s(6,()=>o(30,19,200,1.36)),s(2,()=>{let h=u=>236*O(Z*rt(1,.05+u*.97))**.62;for(let u=0;u<150;u++){let f=u/150,d=6+f*492,p=h(f);if(!(t()<.05))for(let x of[-1,1])i(d,256,x*(1.28-f*.45),p,8,34+t()*9+(x<0?6:0),88+t()*8,44)}e.strokeStyle="#b9c878",e.lineWidth=11,e.beginPath(),e.moveTo(2,256),e.lineTo(496,256),e.stroke()}),s(3,()=>{for(let h=0;h<240;h++){let u=14+t()*484,f=(120+t()*380)*(.5+.5*O(u*.03)**2);e.strokeStyle=`hsl(${72+t()*24},${26+t()*18}%,${20+t()*26}%)`,e.lineWidth=1.6+t()*3.4,e.beginPath(),e.moveTo(u,0),e.bezierCurveTo(u+t()*16-8,f*.4,u+t()*20-10,f*.7,u+t()*14-7,f),e.stroke();for(let d=0;d<f/22;d++)i(u+t()*8-4,d*22+t()*12,Z/2+(t()-.5)*2.2,11+t()*10,3.4,26+t()*20,78+t()*20,36)}}),s(4,()=>{e.strokeStyle="#54402f",e.lineWidth=9,e.beginPath(),e.moveTo(2,256),e.lineTo(498,256),e.stroke();for(let h=0;h<2;h++)for(let u=0;u<40;u++){let f=u/40,d=10+f*480,p=215*(1-f*.78);for(let x of[-1,1]){let g=x*(1.05-f*.3);for(let m=0;m<p;m+=6)for(let v of[-1,1])i(d+Ee(g)*m,256+O(g)*m,g+v*.75,25,5.2,20+h*13+t()*12,140+t()*14,26)}}}),s(5,()=>{for(let h=0;h<190;h++){let u=70+t()*372,f=170+t()*320,d=(u-256)*.55+(t()-.5)*150,p=18+t()*30;e.fillStyle=`hsl(${74+t()*26},${40+t()*14}%,${p}%)`,e.beginPath(),e.moveTo(u-5,512),e.quadraticCurveTo(u+d*.15-5,512-f*.6,u+d,512-f),e.quadraticCurveTo(u+d*.15+6,512-f*.55,u+6,512),e.fill()}}),s(8,()=>r(560,22,(h,u)=>[338+u*14,62-h*8,[52,68,84][h]+u*7])),s(9,()=>r(260,46,(h,u)=>[8+u*36,74,[19,33,45][h]+u*9])),s(10,()=>{for(let h=0;h<26;h++){let u=20+t()*470,f=t()*200;e.strokeStyle="#6f8a3a",e.lineWidth=3,e.beginPath(),e.moveTo(256,10),e.quadraticCurveTo(u,f,u+(u-256)*.25,f+230),e.stroke();for(let d=0;d<17;d++){let p=d/17,x=ot(256,u+(u-256)*.25,p),g=ot(10,f+230,p*p*.6+p*.4);i(x,g,Z/2+(t()-.5)*1.7,52+t()*46,6+t()*3,24+p*18+t()*12,78+t()*16,46)}}}),s(11,()=>{for(let h=0;h<150;h++){let u=120+t()*272,f=250+t()*240,d=(u-256)*.9+(t()-.5)*70;e.strokeStyle=`hsl(${72+t()*20},38%,${22+t()*20}%)`,e.lineWidth=3+t()*3,e.beginPath(),e.moveTo(256+(u-256)*.4,512),e.quadraticCurveTo(u,512-f*.5,u+d*.4,512-f),e.stroke();for(let p=0;p<11;p++)i(u+d*.4,512-f,-Z/2+(p-5)*.32,34+t()*18,2.4,34+t()*18,74+t()*14,42)}});let a=e.getImageData(0,0,2048,1536),l=a.data;for(let h=0;h<l.length;h+=4){let u=l[h+3];if(u<200){let f=u/255;l[h]=ot(58,l[h],f),l[h+1]=ot(78,l[h+1],f),l[h+2]=ot(34,l[h+2],f)}}let c=new Ds(new Uint8Array(l.buffer),2048,1536);return c.colorSpace=bn,c.minFilter=bi,c.magFilter=Gn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c})(),yo=new ns({map:t2,vertexColors:!0,side:$t,alphaTest:.42,alphaToCoverage:!0});yo.onBeforeCompile=n=>{Object.assign(n.uniforms,{uT:Me.t,uSnow:Me.snow,uGlow:Me.glow,uSd:Me.sd,uSun:Me.sun,N:Me.N}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;varying vec3 vWN;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip=vec4(position,1.);vWN=objectNormal;
 #ifdef USE_INSTANCING
 ip=instanceMatrix*ip;vWN=mat3(instanceMatrix)*vWN;
 #endif
 vWN=normalize(vWN);float wf=min(length(position)*.05,.7);transformed.x+=sin(uT*1.3+ip.x*.4+ip.z*.3)*.14*wf+sin(uT*3.1+ip.y*2.+ip.x)*.035;transformed.y+=sin(uT*1.9+ip.z*.7)*.08*wf;vW=ip.xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow,uGlow;uniform vec3 uSd,uSun;uniform sampler2D N;varying vec3 vWN;varying vec3 vW;`).replace("#include <alphatest_fragment>",`{float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11)),v1=${Wt?".5+.22*sin(vW.x*.33)*sin(vW.z*.27+1.)":"texture2D(N,vW.xz*.031).r"},v2=${Wt?".5":"texture2D(N,vW.xy*.21+vW.z*.13).g"};diffuseColor.rgb=mix(vec3(lu),diffuseColor.rgb,.74)*mix(vec3(1.20,.98,.62),vec3(.78,.96,.88),smoothstep(.3,.68,v1))*(.62+.72*v2);}
 diffuseColor.a=clamp((diffuseColor.a-.42)*1.5+.5,0.,1.);float cd=distance(vW,cameraPosition);diffuseColor.a*=smoothstep(5.,15.,cd+fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5)*4.);
 #include <alphatest_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.4,.5,.1))),.2);
 float cn=texture2D(N,vW.xz*.075+vW.y*.06).r;diffuseColor.rgb*=.34+1.25*smoothstep(.3,.72,cn);
 float sn=uSnow*smoothstep(.1,.6,vWN.y*.45+texture2D(N,vW.xz*.55+vW.y*.35).r*1.9-1.12);diffuseColor.rgb*=1.-.45*uSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.),sn*.62);`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`vec3 vd=normalize(vW-cameraPosition);float tl=pow(max(dot(vd,uSd),0.),3.);outgoingLight+=diffuseColor.rgb*uSun*tl*.9;outgoingLight+=uGlow*diffuseColor.rgb*vec3(.1,.9,.75)*smoothstep(.62,.8,texture2D(N,vW.xz*.05+vW.y*.04).g)*1.6;
 #include <opaque_fragment>`)};var di=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(e,t,i,s,r,o){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push((r%4+Et(i,.006,.994))/4,(ft(r/4)+Et(s,.006,.994))/3),this.c.push(o,o,o),this.p.length/3-1}card(e,t,i,s,r,o=1){let a=[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,1,0,0]].map(([l,c,h,u])=>{let f=e.clone().addScaledVector(t,l).addScaledVector(i,c),d=f.clone().sub(r);return d.y+=d.length()*.3,this.v(f,d.normalize(),h,u,s,o*Et(.62+(f.y-r.y)*.17,.2,1.4))});this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}frond(e,t,i,s,r,o,a,l=5,c=1){let h;for(let u=0;u<=l;u++){let f=u/l,d=i*f*(1-.12*f),p=r*f-o*f*f,x=N(e.x+Ee(t)*d,e.y+p,e.z+O(t)*d),g=N(-O(t),0,Ee(t)),m=N(Ee(t)*(o*f*2-r)/i*.6,1,O(t)*(o*f*2-r)/i*.6).normalize(),v=s*.5,_=this.v(x.clone().addScaledVector(g,-v).add(N(0,-v*.38,0)),m.clone().addScaledVector(g,-.55).normalize(),f,0,a,c*(.6+.5*f)),y=this.v(x,m,f,.5,a,c*(.55+.5*f)),L=this.v(x.clone().addScaledVector(g,v).add(N(0,-v*.38,0)),m.clone().addScaledVector(g,.55).normalize(),f,1,a,c*(.6+.5*f));h&&this.i.push(h[0],_,h[1],_,y,h[1],h[1],y,h[2],y,L,h[2]),h=[_,y,L]}}geo(){let e=new wt;for(let[t,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])e.setAttribute(t,new Qe(i,s));return e.setIndex(this.i),e}},To=(n,e,t)=>{let i=n.attributes.position.count,s=Ze(e),r=new Float32Array(i*3),o=new Float32Array(i).fill(t);for(let a=0;a<i;a++)r.set([s.r,s.g,s.b],a*3);return n.setAttribute("color",new yt(r,3)),n.setAttribute("ms",new yt(o,1)),n.attributes.uv&&n.deleteAttribute("uv"),n};function Bt(n,e,t=8,i=7,s="#6b5a45",r=.6){let o=new io(n),a=o.computeFrenetFrames(t),l=[],c=[],h=[];for(let f=0;f<=t;f++){let d=f/t,p=o.getPoint(d),x=e(d);for(let g=0;g<=i;g++){let m=g/i*2*Z,v=a.normals[f].clone().multiplyScalar(Ee(m)).addScaledVector(a.binormals[f],O(m));if(c.push(v.x,v.y,v.z),l.push(p.x+v.x*x,p.y+v.y*x,p.z+v.z*x),f<t&&g<i){let _=f*(i+1)+g,y=_+i+1;h.push(_,_+1,y,_+1,y+1,y)}}}let u=new wt;return u.setAttribute("position",new Qe(l,3)),u.setAttribute("normal",new Qe(c,3)),u.setIndex(h),To(u,s,r)}var fr=(n,e,t,i)=>{let s=nn(n),r=new di,o=[],a=(s()-.5)*3,l=(s()-.5)*2,c=N(a,e,l);o.push(Bt([N(0,-1,0),N(a*.1,e*.25,0),N(a*.8,e*.6,l*.5),c],f=>.2+.42*(1-f)+.55*tn(-f*16),9,8,"#8c7c68",.55));for(let f=0;f<4;f++){let d=f*1.7+s();o.push(Bt([N(Ee(d)*1.5,-.4,O(d)*1.5),N(Ee(d)*.7,.5,O(d)*.7),N(Ee(d)*.2,2.3,O(d)*.2)],p=>.2-.1*p,4,5,"#7d6c58",.8))}let h=N(a,e*.93,l),u=9;for(let f=0;f<u;f++){let d=f*2.4+s()*.6,p=f?i*(.55+s()*.55):0,x=N(a+Ee(d)*p,e+(f?-1.6+s()*3.4:2.2),l+O(d)*p);f&&o.push(Bt([N(a*.9,e*.74+s()*1.5,l*.8),N((a+x.x)/2,(e*.8+x.y)/2+.6,(l+x.z)/2),x],g=>.17-.12*g,3,4,"#7a6a56",.4));for(let g=0;g<5;g++){let m=2+s()*1.15,v=s()*Z,_=(s()-.5)*1.4;r.card(x.clone().add(N((s()-.5)*2.2,(s()-.5)*1.5,(s()-.5)*2.2)),N(Ee(v)*m,O(_)*m*.25,O(v)*m),N(-O(v)*O(_)*m*.8,Ee(_)*m*.8,Ee(v)*O(_)*m*.8),t,h,.78+s()*.4)}}if(t===0||t===7)for(let f=0;f<5;f++){let d=s()*6.3,p=i*s()*.8,x=2+s()*2.5;r.card(N(a+Ee(d)*p,e*.93-x,l+O(d)*p),N(Ee(d+1.2)*1.1,0,O(d+1.2)*1.1),N(0,x,0),3,N(0,e*.4,0),.75)}return[ti(o),r.geo()]},qp=n=>{let e=nn(n),t=new di,i=1.6+e()*1.5,s=7+e()*2;for(let r=0;r<15;r++)t.frond(N(i,s,0),r*2.4+e()*.4,3.9+e()*1.2,2.1,2.3-r/15*2.4,3.2+e()*1.1,1,5,.8+e()*.35);return[Bt([N(0,-1,0),N(i*.2,s*.4,0),N(i,s,0)],r=>.27-.1*r+.18*tn(-r*14),9,7,"#9a8463",.25),t.geo()]},Yp=(n,e,t,i,s)=>{let r=nn(n),o=new di;for(let a=0;a<t;a++)o.frond(N((r()-.5)*.7,-.1,(r()-.5)*.7),a*2.4+r()*.5,i*(.7+r()*.5),s*(.8+r()*.4),i*(.85+r()*.7),i*(.6+r()*.55),e,4,.75+r()*.45);return[null,o.geo()]},n2=n=>{let e=nn(n),t=new di,i=N(0,.4,0);for(let s=0;s<9;s++){let r=e()*6.3,o=1.05+e()*.7,a=e()*Z;t.card(N(Ee(r)*e()*1.3,.8+e()*1.1,O(r)*e()*1.3),N(Ee(a)*o,0,O(a)*o),N(-O(a)*.3*o,o*.85,Ee(a)*.3*o),s%2?0:7,i,.8+e()*.35)}return[null,t.geo()]},vf=(n=5,e=1)=>{let t=new di;for(let i=0;i<3;i++){let s=i*1.05;t.card(N(0,.42*e,0),N(Ee(s)*.6*e,0,O(s)*.6*e),N(0,.5*e,0),n,N(0,-.6,0),1)}return[null,t.geo()]},$p=n=>{let e=nn(n),t=new di,i=12+e()*4;for(let s=0;s<15;s++){let r=s/15,o=1.8+r*(i-1.6),a=4.1*(1-r)**.85+.5;for(let l=0;l<6;l++)t.frond(N(0,o,0),l*1.047+s*.6+e()*.3,a*(.85+e()*.3),a*.8,.15,a*.36,4,3,.65+r*.5)}return[Bt([N(0,-1,0),N(.1,i*.5,0),N(0,i+.4,0)],s=>.34*(1-s)+.04,6,7,"#6d5444",.2),t.geo()]},gs=(n,e,t,i)=>{let s=new ro(1,4),r=s.attributes.position,o=nn(n),a=[o()*9,o()*9,o()*9];for(let u=0;u<r.count;u++){let f=r.getX(u),d=r.getY(u),p=r.getZ(u),x=1+.2*O(f*2.3+a[0])*O(p*2.1+a[1])+.12*O(d*4+a[2]+f*3)+.05*O(f*9+p*7);r.setXYZ(u,f*x,d*x*e,p*x)}s.computeVertexNormals();let l=new Map,c=s.attributes.normal,h=u=>[r.getX(u),r.getY(u),r.getZ(u)].map(f=>f.toFixed(3)).join();for(let u=0;u<r.count;u++){let f=h(u),d=l.get(f)||N(0,0,0);d.add(N(c.getX(u),c.getY(u),c.getZ(u))),l.set(f,d)}for(let u=0;u<r.count;u++){let f=l.get(h(u)).clone().normalize();c.setXYZ(u,f.x,f.y,f.z)}return To(s,t,i)},Zp=n=>{let e=nn(n),t=[];for(let i=0;i<5;i++){let s=(e()-.5)*1.4,r=[N(s,1.45,-1.5)];for(let o=1;o<5;o++)s+=(e()-.5)*1.3,r.push(N(s,1.6-o*o*.13+e()*.2,-1.5+o*.8));t.push(Bt(r,o=>.15*(1-o)+.035,9,5,"#8a6a4c",.1))}return[ti(t),null]},ki={treeA:fr(3,17,0,5),treeB:fr(8,13,7,4.2),treeC:fr(21,23,0,6),palm:qp(4),palm2:qp(9),ban:Yp(2,2,9,3,1.25),fern:Yp(6,6,12,1.7,.75),shrub:n2(7),tuft:vf(),pine:$p(5),pine2:$p(12),root:Zp(3),root2:Zp(8),rock:[gs(4,.7,"#8b8479",.5),null],fall:fr(31,9,9,3.4),fall2:fr(37,11,9,4),saku:fr(41,6.5,8,3.5),saku2:fr(47,7.5,8,4),papy:vf(11,1.5),redrock:[gs(9,.8,"#b5602f",0),null]};ki.tuft=vf();{let n=(e,t,i,s,r,o,a)=>{let l=nn(e),c=new di,h=[Bt([N(0,-1,0),N(.3,t*.35,.1),N(-.2,t*.62,0)],u=>.34-.12*u+.5*tn(-u*14)*(a?2.2:1),8,8,o,a?.5:.05)];for(let u=0;u<6;u++){let f=u*1.05+l()*.4,d=i*(.5+l()*.5),p=N(Ee(f)*d,t*(r?.94+l()*.08:.78+l()*.3),O(f)*d);h.push(Bt([N(-.2,t*.55,0),N(p.x*.45,(t*.55+p.y)/2+.5,p.z*.45),p],x=>.15-.1*x,4,5,o,.05));for(let x=0;x<5;x++){let g=(r?1.7:1.5)+l()*.8,m=l()*Z,v=(l()-.5)*(r?.5:1.3);c.card(p.clone().add(N((l()-.5)*2.4,(l()-.5)*(r?.5:1.4),(l()-.5)*2.4)),N(Ee(m)*g,0,O(m)*g),r?N(-O(m)*g*.9,.35*g,Ee(m)*g*.9):N(-O(m)*O(v)*g*.7,Ee(v)*g*.75,Ee(m)*O(v)*g*.7),s,N(0,t*.8,0),.85+l()*.35)}if(a)for(let x=0;x<3;x++){let g=1.6+l()*2.4,m=l()*6;c.card(N(p.x+Ee(m)*1.2,p.y-g,p.z+O(m)*1.2),N(Ee(m)*.9,0,O(m)*.9),N(0,g,0),3,N(0,t*.4,0),.8)}}return[ti(h),c.geo()]};ki.aca=n(5,6.5,4.2,7,1,"#7d6248"),ki.aca2=n(15,8,5,7,1,"#6d5540"),ki.gum=n(25,10,3.4,7,0,"#d9cfc0"),ki.gum2=n(35,12,4,7,0,"#cfc2b0"),ki.cyp=n(45,11,3.6,0,0,"#6d6258",1),ki.cyp2=n(55,14,4.2,7,0,"#5d544c",1)}{let n=nn(77),e=new di,t=[];for(let i=0;i<9;i++){let s=i*2.4,r=.25+n()*.9,o=Ee(s)*r,a=O(s)*r,l=6.5+n()*3.5,c=o*1.6+(n()-.5),h=a*1.6;t.push(Bt([N(o,-.5,a),N(o*1.1,l*.55,a*1.1),N(c,l,h)],u=>.085+.012*(O(u*60)>.8?1:0)-.03*u,14,6,i%2?"#93a84c":"#7d9a45",0));for(let u=0;u<6;u++){let f=l*(.5+u*.1),d=n()*6.3,p=.95+n()*.5;e.card(N(ot(o,c,f/l)+Ee(d)*.7,f-.2,ot(a,h,f/l)+O(d)*.7),N(Ee(d+1.5)*p,0,O(d+1.5)*p),N(0,p,0),10,N(o,l*.6,a),1)}}ki.bam=[ti(t),e.geo()]}var Y=(n,e,t=[0,0,0],i=[0,0,0],s=[1,1,1])=>(n.applyMatrix4(new it().compose(N(...t),new Fn().setFromEuler(new Bn(...i)),N(...s))),To(n,e,0)),de=(n,e,t)=>new xn(n,e,t),Je=(n,e,t,i=12)=>new jt(n,e,t,i),ii=(n,e)=>Array.from({length:n},(t,i)=>e(i)).flat(),Ra=n=>(n.userData.keep=1,n),Ot=n=>Ra(ti(n)),Ao=(n,e,t,i,s,r=.5)=>{let o=Math.atan2(t,e/2),a=ic(t,e/2)+r;return[-1,1].map(l=>Y(de(n+r*2,.16,a),i,[0,s+t/2-r*.12,l*(e/4+r*.2)],[l*o,0,0]))},i2=(n,e)=>{let t=nn(n),i=7+t()*3,s=3+ft(t()*2),r=s*3.2+.8,o=[Y(de(i,r,6),e,[0,r/2-1,-3]),Y(de(i+.5,.4,6.5),"#e6dcc8",[0,r-.9,-3]),Y(de(i+.2,.9,.3),"#d5cbb8",[0,-.2,.05]),...Ao(i,6.4,1.6,"#b5613c",r-.8,.4).map(l=>l.translate(0,0,-3))],a=ft(i/1.75);for(let l=0;l<s;l++)for(let c=0;c<a;c++){let h=(c-(a-1)/2)*1.7,u=l*3.2+1.2,f=l===1&&Ie(h)<2;if(l===0&&c===ft(a/2)){o.push(Y(de(1.3,2.3,.14),"#4a2f1f",[h,.9,.03]),Y(Je(.65,.65,.14,18),"#4a2f1f",[h,2.05,.03],[Z/2,0,0]),Y(Je(.82,.82,.08,18),"#efe6d4",[h,2.05,.02],[Z/2,0,0]));continue}if(o.push(Y(de(1.02,1.75,.1),"#efe6d4",[h,u,.03]),Y(Je(.51,.51,.1,16),"#efe6d4",[h,u+.87,.03],[Z/2,0,0]),Y(de(.74,1.6,.12),"#25343f",[h,u,.05]),Y(Je(.37,.37,.12,16),"#25343f",[h,u+.8,.05],[Z/2,0,0]),Y(de(1.15,.12,.3),"#efe6d4",[h,u-.92,.12])),!f&&l)for(let d of[-1,1])o.push(Y(de(.4,1.55,.07),["#3f6b52","#4a6a7d","#7d4a3a"][n%3],[h+d*.76,u,.09]));f&&o.push(Y(de(1.7,.14,.85),"#e6dcc8",[h,u-1,.4]),...ii(5,d=>Y(Je(.045,.045,.7,6),"#efe6d4",[h-.7+d*.35,u-.62,.76])),Y(de(1.7,.09,.12),"#efe6d4",[h,u-.25,.76]))}return Ot(o)},Em=(n,e,t)=>{let i=[Y(Je(3,3.3,1,8),"#a69c8c",[0,0,0])];for(let s=0;s<n;s++){let r=2.3-s*.27,o=.5+s*2.5;i.push(Y(Je(r,r,1.9,8),e,[0,o+.95,0]),Y(Je(r*.75,r*1.75,.75,8),t,[0,o+2.2,0]),Y(Je(r*1.75,r*1.72,.1,8),"#d9b45a",[0,o+1.8,0]),...ii(8,a=>Y(de(.55,1.1,.1),"#2a1f1a",[O(a*Z/4+Z/8)*r*.93,o+.85,Ee(a*Z/4+Z/8)*r*.93],[0,a*Z/4+Z/8,0])))}return i.push(Y(Je(.05,.22,2.2,8),"#d9b45a",[0,n*2.5+1.7,0])),Ot(i)},Tm=(n,e)=>Ot([-1,1].flatMap(t=>[Y(Je(.34,.42,e+3,14),"#d23f22",[t*n,e/2-1.5,0],[0,0,t*.03]),Y(Je(.5,.55,.8,14),"#2a2522",[t*n*1.03,.15,0])]).concat([Y(de(n*2+1.6,.42,.44),"#d23f22",[0,e*.8,0]),Y(de(n*2+3.4,.5,.7),"#d23f22",[0,e,0]),Y(de(n*2+4,.26,.95),"#2a2522",[0,e+.36,0]),Y(de(.7,e*.17,.2),"#e0b84a",[0,e*.9,0])],[-1,1].map(t=>Y(de(1.7,.26,.95),"#2a2522",[t*(n+2.6),e+.55,0],[0,0,t*.24])))),Am=(n,e,t,i)=>{let s=[],r=[];for(let u=0;u<=26;u++){let f=u/26*2-1,d=e*(1-Ie(f)**3.2),p=Ie(f)**5*t*1.7;for(let x=0;x<=10;x++){let g=(x/10-.5)*Z;s.push(f*n,p+t*.55-Ee(g)**.7*t,O(g)*d)}if(u<26)for(let x=0;x<10;x++){let g=u*11+x,m=g+10+1;r.push(g,m,g+1,g+1,m,m+1)}}let l=s.length/3;for(let u=0;u<=26;u++){let f=u/26*2-1,d=e*(1-Ie(f)**3.2)*.93,p=Ie(f)**5*t*1.7;if(s.push(f*n,p+t*.35,-d,f*n,p+t*.35,d),u<26){let x=l+u*2;r.push(x,x+1,x+2,x+1,x+3,x+2)}}let c=new wt;c.setAttribute("position",new Qe(s,3)),c.setIndex(r.concat(r.slice().reverse()));let h=new wt;return h.setAttribute("position",c.attributes.position),h.setIndex(r),h.computeVertexNormals(),To(h,i,0)},s2=Ot([Am(1,.27,.5,"#15161c"),Y(de(.22,.2,.4),"#a32630",[-.05,.3,0]),Y(de(.06,.5,.4),"#a32630",[.07,.45,0]),Y(de(.02,.75,.07),"#cfd4dc",[-.985,.95,0],[0,0,.12]),Y(de(.05,.1,.3),"#d9b45a",[-.4,.33,0]),Y(de(.05,.1,.3),"#d9b45a",[.5,.33,0])]),r2=Ot([Y(de(5,2.8,4),"#a8322a",[0,1.2,0]),...Ao(5,4,1.8,"#3d4248",2.55,.5),...[-1.4,1.4].flatMap(n=>[Y(de(1,1,.1),"#f4f1ea",[n,1.5,2.02]),Y(de(.78,.78,.12),"#ffd27a",[n,1.5,2.03])]),Y(de(.95,1.9,.1),"#f4f1ea",[0,.8,2.02]),Y(de(.75,1.7,.12),"#3c2a22",[0,.75,2.03]),...[-1,1].flatMap(n=>[-1,1].map(e=>Y(de(.16,2.8,.16),"#f4f1ea",[n*2.5,1.2,e*2]))),Y(de(.6,1.6,.6),"#6d6a66",[1.4,4.1,-.6]),...[-2,0,2].map(n=>Y(Je(.14,.14,2.4,7),"#5a4634",[n,-1,2.4])),Y(de(5.4,.14,1.4),"#7d6448",[0,-.1,2.6])]),o2=Ot(ii(6,n=>[Y(de(.16,1.5,.16),"#f6f4ee",[n*2-5,.7,0])]).concat([.45,.85,1.25].map(n=>Y(de(10.2,.16,.06),"#f6f4ee",[0,n,.08])))),a2=Ot([Y(Je(.75,1.1,11,4),"#d6a86c",[0,5.3,0],[0,Z/4,0]),Y(Je(0,.75,1.5,4),"#f0cc72",[0,11.5,0],[0,Z/4,0]),Y(de(2.6,1,2.6),"#c4965c",[0,.1,0]),...ii(9,n=>Y(de(.5-n%3*.12,.22,.06),"#8a6238",[(n%2-.5)*.35,2+n*.9,.98-n*.035]))]),l2=Ot([...ii(6,n=>[Y(Je(.62,.72,6.2,16),"#d8b07a",[n*2.4-6,3.1,0]),Y(Je(1.05,.6,.9,16),"#c99a5c",[n*2.4-6,6.5,0]),Y(de(1.9,.35,1.9),"#d8b07a",[n*2.4-6,7.1,0])]),Y(de(14.6,1.1,2.1),"#d2a870",[0,7.8,0]),Y(de(15.4,.35,2.5),"#e2bd86",[0,8.5,0]),Y(de(15.4,.7,5),"#c4965c",[0,-.1,0]),...ii(14,n=>Y(de(.45,.55,.08),n%2?"#4f7f9a":"#b5502e",[n-6.5,7.8,1.07]))]),c2=Ot([Y(Je(.42,.5,.3,6),"#8d8a80",[0,.05,0]),Y(Je(.17,.2,1.1,8),"#8d8a80",[0,.7,0]),Y(Je(.45,.3,.22,6),"#8d8a80",[0,1.32,0]),Y(Je(.28,.28,.42,6),"#ffd890",[0,1.62,0]),Y(Je(.08,.62,.4,6),"#77746a",[0,2,0])]),u2=(()=>{let n=[];for(let i=0;i<22;i++){let s=(i+.5)/22*2-1,r=s*17,o=1.2+6.4*(1-s*s),a=Math.atan(-12.8*s/17);n.push(Y(de(34/22+.25,.75,4.6),"#d9cdb8",[r,o,0],[0,0,a]));for(let c of[-1,1]){n.push(Y(de(34/22+.25,.16,.3),"#efe6d4",[r,o+1.45,c*2.15],[0,0,a]));for(let h of[-.4,.05])n.push(Y(Je(.09,.12,.95,7),"#efe6d4",[r+h,o+.88-12.8*s/17/17*h*17,c*2.15]))}let l=o+2;Ie(s)>.8&&n.push(Y(de(34/22+.05,l,4.4),"#c9bba4",[r,o-l/2,0]))}return Ot(n)})(),h2=Ot([Y(de(3.6,24,3.6),"#b5684a",[0,11,0]),Y(de(4.2,.6,4.2),"#efe6d4",[0,23.2,0]),Y(de(3.8,3.6,3.8),"#e6dcc8",[0,25.2,0]),...[0,1,2,3].flatMap(n=>[-1,0,1].map(e=>Y(de(.6,2.2,.1),"#3a332d",[n%2?(n-2)*1.92:e,25.2,n%2?e:(n-1)*1.92],[0,n%2?Z/2:0,0]))),Y(Je(0,2.8,6,4),"#6f9a86",[0,30,0],[0,Z/4,0]),Y(Je(.06,.06,1.6,6),"#e0b84a",[0,33.5,0])]),f2=["#d9a066","#c9705a","#e6cfa0","#b85a4a","#e0b884","#cfd0bd"].map((n,e)=>i2(e+3,n)),d2=Em(5,"#b8432f","#3f4a4a"),p2=Em(7,"#a8583a","#3f5a4a"),m2=Tm(2.2,4.6),g2=Tm(15,10.5),x2=(n,e)=>{let t=nn(n),i=8.6,s=3,r=10.4,o=[Y(de(i,r,6),e,[0,r/2-1,-3]),Y(de(i+.2,.5,6.2),"#e9e2d2",[0,2.5,-3]),Y(de(i+.4,.4,6.4),"#e9e2d2",[0,r-.95,-3]),...Ao(i,6,1.9,"#4a4a52",r-.8,.2).map(a=>a.translate(0,0,-3))];for(let a of[-3,3])o.push(Y(de(.9,2.4,1.1),e,[a,r+1,-3]),...[-.2,.2].map(l=>Y(Je(.12,.15,.6,8),"#b5653c",[a+l,r+2.4,-3])));for(let a=0;a<s;a++)for(let l=0;l<4;l++){let c=(l-1.5)*2.05,h=a*3.1+1.15;if(!a&&l===n%4){o.push(Y(de(1.25,2.5,.12),"#efe9dc",[c,.9,.03]),Y(de(1,2.3,.14),["#1f3f6d","#7d1f26","#1f4a34","#17181d"][n%4],[c,.85,.05]));continue}o.push(Y(de(1.15,1.9,.1),"#f3eee2",[c,h,.03]),Y(de(.92,1.68,.12),t()<.35?"#ffd98a":"#2b3844",[c,h,.05]),Y(de(.06,1.68,.15),"#f3eee2",[c,h,.05]),Y(de(.92,.06,.15),"#f3eee2",[c,h,.05]))}return Ot(o)},v2=["#9a4a3a","#b5653f","#d9c9a4","#8a3f38","#c9a478"].map((n,e)=>x2(e+2,n)),y2=Ot([Y(de(4.4,26,4.4),"#d9b880",[0,12,0]),...[-1,1].flatMap(n=>[-1,1].map(e=>Y(de(.6,27,.6),"#c9a468",[n*2.1,12.5,e*2.1]))),...ii(9,n=>[Y(de(4.7,.18,4.7),"#c9a468",[0,1+n*2.4,0])]),Y(de(5.2,5,5.2),"#e0c48e",[0,27,0]),...[0,1,2,3].flatMap(n=>{let e=Ee(n*Z/2),t=O(n*Z/2),i=(r,o,a)=>(o.rotateX(Z/2),o.rotateY(n*Z/2),Y(o,a,[t*r,27,e*r])),s=(r,o)=>{let a=de(.16,r,.06);return a.translate(0,r/2,0),a.rotateZ(o),a.rotateY(n*Z/2),Y(a,"#1b1b20",[t*2.78,27,e*2.78])};return[i(2.62,Je(2.15,2.15,.1,30),"#2f3a4a"),i(2.68,Je(1.9,1.9,.1,30),"#fbf6e4"),s(1.5,-.5),s(1.05,1.7)]}),Y(Je(.2,3.6,5,4),"#4f6a5c",[0,32,0],[0,Z/4,0]),Y(Je(.05,.2,2.4,6),"#e0b84a",[0,35.6,0])]),_2=Ot([...[-1,1].flatMap(n=>[Y(de(3.6,20,5),"#cbbf9f",[n*15.6,8,0]),...[-1,1].flatMap(e=>[-1,1].map(t=>Y(Je(.5,.55,21,8),"#d9cdb0",[n*15.6+e*1.8,8.6,t*2.5]))),...[-1,1].flatMap(e=>[-1,1].map(t=>Y(Je(0,.7,2.6,8),"#5d7088",[n*15.6+e*1.8,20.3,t*2.5]))),Y(Je(0,2.7,5,4),"#5d7088",[n*15.6,20.4,0],[0,Z/4,0]),...[7,11,15].map(e=>Y(de(1.3,2,5.2),"#3a4552",[n*15.6,e,0]))]),Y(de(29,.9,4.4),"#6f9dc4",[0,8.6,0]),Y(de(29,.25,4.7),"#f3f0e6",[0,9.2,0]),...[-1,1].flatMap(n=>[Y(de(28,.5,.4),"#4f86b8",[0,15.6,n*1.4]),Y(de(28,.5,.4),"#4f86b8",[0,17.2,n*1.4]),...ii(14,e=>Y(de(.16,2.1,.2),"#f3f0e6",[e*2-13,16.4,n*1.4],[0,0,e%2?.7:-.7]))])]),b2=Ot([Y(de(1.1,2.5,1.1),"#c8202a",[0,1.2,0]),Y(de(1.25,.3,1.25),"#a8161f",[0,2.6,0]),...[0,1,2,3].map(n=>Y(de(.78,1.75,.06),"#dfeaf0",[O(n*Z/2)*.56,1.25,Ee(n*Z/2)*.56],[0,n*Z/2,0])),...[0,1,2,3].flatMap(n=>[-.4,0,.4].map(e=>Y(de(.8,.06,.08),"#c8202a",[O(n*Z/2)*.57,1.25+e,Ee(n*Z/2)*.57],[0,n*Z/2,0])))]),M2=(()=>{let n=[],e="#b9b09c",t="#5a6f8f",i=(s,r,o,a)=>{n.push(Y(Je(o,o*1.06,a,14),e,[s,a/2-1,r]),Y(Je(o*1.18,o,.7,14),"#a89f8a",[s,a-1,r]),Y(Je(0,o*1.35,o*2.6,14),t,[s,a+o*1.3-.6,r]),Y(Je(.05,.05,1.8,5),"#6d5a3c",[s,a+o*2.6,r]),Y(de(1.1,.55,.05),"#d8322e",[s+.55,a+o*2.6+.6,r]));for(let l=0;l<4;l++)n.push(Y(de(.4,1,.2),"#2f3036",[s+O(l*1.57)*o*1.02,a*.6,r+Ee(l*1.57)*o*1.02],[0,l*1.57,0]))};n.push(Y(de(11,8,8),e,[0,3,0]),...Ao(11,8,3.4,t,7,.4)),i(-6,3.6,1.7,12),i(6,3.6,1.7,12),i(-6,-3.6,1.7,14),i(6,-3.6,2.1,18),i(0,0,2.2,16);for(let s of[-3,-1,1,3])for(let r of[2,5])n.push(Y(de(.7,1.3,.12),"#ffd98a",[s,r,4.05]));return n.push(Y(de(2,3,.2),"#5a3a24",[0,.6,4.1])),Ot(n)})(),w2=Ot([Y(de(5.4,3.2,4.4),"#f3ead6",[0,1.2,0]),Y(de(5.8,2.6,4.8),"#f3ead6",[0,4.1,0]),...Ao(5.8,4.8,3,"#a34b34",5.3,.5),...[-2.8,-.95,.95,2.8].map(n=>Y(de(.22,5.8,.1),"#5a3a26",[n,2.6,2.42])),...[-.3,2.75,5.3].map(n=>Y(de(5.9,.24,.1),"#5a3a26",[0,n,2.44])),...[-1.9,1.9].flatMap(n=>[Y(de(.2,3,.08),"#5a3a26",[n,4.05,2.43],[0,0,.55]),Y(de(1,1.1,.12),"#2b3844",[n,1.5,2.24]),Y(de(1.2,.3,.4),"#d8405a",[n,.75,2.4])]),Y(de(1.1,2.2,.14),"#6d3f24",[0,.8,2.24]),Y(de(.9,1,.14),"#ffd98a",[0,4.1,2.46])]),S2=Ot([Y(Je(3.4,3.8,.9,4),"#f2f0ea",[0,.2,0],[0,Z/4,0]),Y(new Ke(2.4,24,14,0,6.3,0,1.6),"#f7f5ef",[0,.6,0]),Y(de(1.5,1.3,1.5),"#e8b43a",[0,3.4,0]),...ii(9,n=>Y(Je(.62-n*.055,.68-n*.055,.24,14),"#e8b43a",[0,4.2+n*.26,0])),Y(Je(0,.3,.8,8),"#e8b43a",[0,6.9,0]),...[-1,1].map(n=>Y(de(.34,.14,.05),"#23304a",[n*.32,3.5,.77]))]),E2=(()=>{let n=[],e=["#2f6fd0","#f4f4f0","#d8322e","#2f9a4a","#f2c22e"];for(let t of[-1,1])n.push(Y(Je(.13,.17,12,7),"#6d5540",[t*15.5,3,0]));for(let t=0;t<2;t++)for(let i=0;i<34;i++){let s=(i+.5)/34*2-1,r=s*15.5,o=(t?7.4:8.9)-(1-s*s)*(t?1.7:1.4);n.push(Y(de(.7,.72,.04),e[i%5],[r,o-.4,t*.7],[.2*O(i*2),0,-s*.18]),Y(de(.95,.03,.03),"#efe9dc",[r,o,t*.7],[0,0,s*.16]))}return Ot(n)})(),T2=Ot([Y(de(4.6,2.8,3.6),"#5d5046",[0,2,0]),...Ao(4.6,3.6,1.8,"#3a3634",3.4,.5),...[-1,1].flatMap(n=>[Y(de(.9,1.1,.1),"#ffb03a",[n*1.4,2.2,1.82]),Y(de(.08,1.1,.13),"#3a3028",[n*1.4,2.2,1.83])]),Y(de(.95,2,.1),"#33291f",[0,1.6,1.82]),...[-2,2].flatMap(n=>[-1.5,1.5].map(e=>Y(Je(.14,.14,3.4,7),"#4a3d32",[n,-.6,e]))),Y(de(5.6,.16,1.6),"#5a4c3e",[0,.55,2.4])]),A2=Ot([...ii(8,n=>{let e=new Ke(.42,12,10);return e.scale(.62,1,1),Y(e,"#ff7a1a",[O(n*Z/4)*.2,.38,Ee(n*Z/4)*.2],[0,n*Z/4,0])}),Y(Je(.05,.09,.3,6),"#4a6a2a",[0,.86,0],[0,0,.2]),...[-1,1].map(n=>Y(Je(.11,.11,.06,3),"#ffe36a",[n*.19,.48,.58],[Z/2,0,Z])),Y(de(.42,.1,.06),"#ffe36a",[0,.24,.58])]),R2=(()=>{let n=new Ns([[0,2.1],[.3,2.05],[.56,1.8],[.66,1.4],[.68,.8],[.78,.2],[.86,0]].map(t=>new fe(...t)).reverse(),28),e=n.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)<.3&&e.setY(t,e.getY(t)+.2*O(Math.atan2(e.getX(t),e.getZ(t))*6));return n.computeVertexNormals(),Ot([Y(n,"#eef2ff"),...[-1,1].map(t=>{let i=new Ke(.1,12,10);return i.scale(1,1.5,.5),Y(i,"#1b1b2a",[t*.22,1.62,.53])}),Y(new Ke(.1,12,10),"#1b1b2a",[0,1.28,.62])])})(),C2=Ot([Y(Je(4,4.3,1,28),"#cfd6de",[0,.2,0]),Y(new Ke(3.7,28,14,0,6.3,0,1.57),"#8fd8ea",[0,.6,0]),...ii(6,n=>{let e=new vn(3.74,.09,6,22,Z);return e.rotateY(n*Z/6),Y(e,"#eef2f6",[0,.6,0])}),Y(Je(1.3,1.3,2.4,16),"#cfd6de",[0,.7,4.2],[Z/2,0,0]),Y(Je(1,1,.1,16),"#ffb45e",[0,.7,5.45],[Z/2,0,0]),Y(Je(.08,.08,3,6),"#eef2f6",[0,5.6,0]),Y(new Ke(.22,10,8),"#ff4a3a",[0,7.1,0])]),P2=Ot(ii(6,n=>Y(new Qn(.45-n*.03,2.8-n*.25,6),n%2?"#b48cff":"#6fe0ff",[O(n*1.1)*.75,1-n*.06,Ee(n*1.1)*.75],[Ee(n*1.1)*.45,0,-O(n*1.1)*.45]))),I2=Ot([Am(1,.27,.12,"#1f4a34"),Y(de(1.25,.5,.36),"#c8202a",[.05,.55,0]),Y(de(1.32,.06,.42),"#f3eee2",[.05,.82,0]),...[-1,1].flatMap(n=>[-.4,-.13,.14,.41].map(e=>Y(de(.13,.22,.02),"#ffd98a",[.05+e,.58,n*.185]))),Y(Je(.03,.035,.36,8),"#1b1c22",[-.35,.98,0])]),L2=Ot([Y(Je(.75,.6,.7,18),"#d8322e",[0,.1,0]),Y(Je(.5,.68,.9,18),"#f3f0e6",[0,.9,0]),Y(Je(.2,.45,.9,18),"#d8322e",[0,1.75,0]),Y(new Ke(.2,12,10),"#ffd23f",[0,2.35,0])]),si=n=>{let e=window.MODELS[n],t=(o,a)=>new a(Uint8Array.from(atob(o),l=>l.charCodeAt(0)).buffer),i=new wt,s=t(e.c,Uint8Array),r=new Float32Array(s.length);for(let o=0;o<s.length;o+=3)$l.setRGB(s[o]/255,s[o+1]/255,s[o+2]/255,bn),r.set([$l.r*1.25,$l.g*1.25,$l.b*1.25],o);return i.setAttribute("position",new yt(Float32Array.from(t(e.p,Int16Array),o=>o/32767*e.s),3)),i.setAttribute("normal",new yt(t(e.r,Int8Array),3,!0)),i.setAttribute("color",new yt(r,3)),i.setAttribute("ms",new yt(new Float32Array(e.n),1)),i.setIndex(new yt(t(e.i,Uint16Array),1)),Ra(i)},$l=new Xe,D2=si("sauro"),U2=si("horse"),N2=si("panda"),F2=si("elephant"),B2=si("roo"),Un=n=>(n.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),n),kn=(()=>{let n=new pt,e=(t,i,s)=>{let r=new Se(si(t),t==="rexBody"?Q_:Ri);return r.position.set(...i),s.add(r),r};return n.b=new pt,n.add(n.b),e("rexBody",[0,0,0],n.b),n.head=e("rexHead",[0,5.15,-3],n.b),n.jaw=e("rexJaw",[0,-.25,-.05],n.head),n.legs=[1,-1].map(t=>{let i=new pt;i.scale.x=t,n.b.add(i);let s=e("rexThigh",[.65,3.2,.6],i),r=e("rexShin",[.07,-1.35,-.95],s),o=e("rexFoot",[0,-1,.9],r);return{t:s,k:r,f:o}}),n.visible=!1,St.add(Un(n)),n})();function O2(n,e,t,i){let s=n*8.5;kn.legs.forEach((r,o)=>{let a=s+o*Z,l=O(a)*.75*e;r.t.rotation.x=l-.05,r.k.rotation.x=(-.35+.6*Ee(a))*e*.9,r.f.rotation.x=-r.t.rotation.x*.6-r.k.rotation.x*.7}),kn.b.position.y=Ie(O(s))*.22*e,kn.b.rotation.x=-.08*e-t*.42+i*.12,kn.b.rotation.z=O(s)*.03*e,kn.head.rotation.x=t*-.25+i*.4+O(s*2)*.04*e,kn.head.rotation.y=O(n*2)*.12*(1-t),kn.jaw.rotation.x=-Ye(i*.75,t>.5?.7:t*.2,.1+.06*O(n*9))}var Pn=(()=>{let n=new pt;return n.b=new pt,n.add(n.b),n.b.add(new Se(si("yeti"),Ri)),n.a=[1,-1].map(e=>{let t=new pt;return t.position.set(e*1.05,3.5,-.05),t.scale.x=e,t.add(new Se(si("yetiArm"),Ri)),n.b.add(t),t}),n.ball=new Se(Ra(To(new ro(.85,3),"#f4f8ff",0)),Ri),St.add(n.ball),n.ball.castShadow=!0,n.ball.visible=!1,n.visible=!1,St.add(Un(n)),n})(),qn=(()=>{let n=new pt,e=new wi({color:"#aab4c4",metalness:.85,roughness:.22}),t=new Fs({color:"#7dffd0",roughness:.08,transparent:!0,opacity:.55,emissive:"#1f9a70",emissiveIntensity:.5});n.add(new Se(new Ns([[0,-.7],[1.4,-.6],[3.1,0],[3.2,.12],[1.6,.62],[0,.7]].map(r=>new fe(...r)),40),e));let i=new Se(new Ke(1.35,28,16,0,6.3,0,1.6),t);i.position.y=.5,n.add(i);let s=new Se(new Ke(.55,18,14),new wi({color:"#6fd84a",roughness:.5}));s.position.y=.9,s.scale.set(1,1.2,1),n.add(s);for(let r of[-1,1]){let o=new Se(new Ke(.17,12,10),new wi({color:"#101018",roughness:.1}));o.position.set(r*.22,1,.42),o.scale.set(1,1.4,.7),n.add(o)}return n.li=Array.from({length:10},(r,o)=>{let a=new Se(new Ke(.17,10,8),new Wn({color:"#fff"}));return a.position.set(O(o*.628)*2.75,-.12,Ee(o*.628)*2.75),n.add(a),a}),n.beam=new Se(new jt(.7,2.3,1,28,1,!0),new Wn({color:"#7dffb0",transparent:!0,opacity:.45,side:$t,depthWrite:!1,blending:Is})),n.beam.layers.set(1),St.add(n.beam),n.beam.visible=!1,n.visible=!1,St.add(Un(n)),n})(),Jp=z2("#7a2f6a"),k2=(()=>{let n=Bt([N(0,-3,0),N(0,1,0),N(0,5,0),N(0,9.4,0)],i=>.95-.86*i,34,14,"#8a3a78",0),e=n.attributes.position,t=n.attributes.color;for(let i=0;i<e.count;i++)if(e.getZ(i)>.1*(1-e.getY(i)/10)){let s=Ie(O(e.getY(i)*3.4))>.55?1:.72;t.setXYZ(i,.86*s,.52*s,.66*s)}return Ra(n)})();function z2(){return Vi({bump:".2",p:{roughness:.35}})}var Kp=[0,1,2].map(n=>{let e=Jp.clone();e.onBeforeCompile=i=>{Jp.onBeforeCompile(i),i.uniforms.cu=e.cu,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 cu;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float h=max(0.,position.y);float a=cu.x*h*.115+sin(uT*2.2+h*.45+cu.z)*.05*h*.4;float r=h;transformed.y=position.y<0.?position.y:sin(min(1.5,1.5708-min(a,1.45)))*r+position.z*sin(a)*.0;transformed.z=position.z*cos(a)+ (position.y<0.?0.:sin(a)*r)*cu.y;}`)},e.customProgramCacheKey=()=>"kr",e.cu={value:N(0,1,n*2)};let t=new Se(k2,e);return t.frustumCulled=!1,t.visible=!1,St.add(Un(t)),t}),ci=30,dr=[-6,-3.5,-1.6,-.6,-.15,.25,.7,1.2,1.9,3,3.8,4.7,6.2,7.4,8.6,10,12,13.8,15.6,17.4,19.5,23,28,35,46,62],zs=new Map,Sa=new it,Rm=new Fn,Cm=new Bn,$h=N(0,0,0),yf=N(1,1,1),pr=new Xe,Zh=(n,e)=>N(nt(n)+e,ca(n,e)+Ql(n),-n);function H2(n,e,t,i){if(!t.length)return;let[s,r]=ki[e];for(let[o,a]of[[s,e==="rock"?Bf:wr],[r,yo]])if(o){let l=new Us(o,a,t.length);t.forEach((c,h)=>{l.setMatrixAt(h,Sa.compose(c.p,Rm.setFromEuler(Cm.set(c.tx||0,c.r,c.tz||0)),typeof c.s=="number"?yf.setScalar(c.s):c.s)),a===yo&&l.setColorAt(h,c.c)}),l.computeBoundingSphere(),i||(l.castShadow=!0,l.receiveShadow=a!==yo),i&&l.layers.set(1),n.add(l)}}function G2(n){let e=n*ci,t=nn(n*9973+7),i=new pt,s=Aa(e+ci/2);for(let p of[-1,1]){let x=[],g=[],m=[],v=[],_=mf(e+15,20,20)?60:24,y=dr.length;for(let C=0;C<=_;C++){let w=e+C*ci/_,b=Tn(w),[P,V,B]=Ma(w),k=la(w,p);for(let J=0;J<y;J++){let U=p*(b-k+dr[J]),X=Zh(w,U);x.push(X.x,X.y,X.z),pr.copy(P.mud).lerp(V.mud,B);let q=P.band&&B<.5?1:0;if(q){let re=(X.y-Ql(w))*.55+O(w*.05)*.6,ce=O(re*2.1)*.5+O(re*5.3+1)*.3;pr.offsetHSL(ce*.018,ce*.1,ce*.09)}if(dr[J]>3&&!q&&!["desert","venice","autumn","london","savanna","outback","himalaya","mars"].includes(P.set)&&pr.multiplyScalar(.72),g.push(pr.r,pr.g,pr.b),m.push(dr[J]<.9?.02:(dr[J]<2?.55:1.3)*(P.set==="desert"?dr[J]<4?1:0:["canyon","venice","london","mars"].includes(P.set)?0:P.set==="outback"?.4:1)),C<_&&J<y-1){let re=C*y+J,ce=re+y;p>0?v.push(re,re+1,ce,ce,re+1,ce+1):v.push(re,ce,re+1,ce,ce+1,re+1)}}}let L=new wt;L.setAttribute("position",new Qe(x,3)),L.setAttribute("color",new Qe(g,3)),L.setAttribute("ms",new Qe(m,1)),L.setIndex(v),L.computeVertexNormals();let R=L.attributes.normal;for(let C of[0,_])for(let w=0;w<y;w++){let b=e+C*ci/_,P=p*(Tn(b)-la(b,p)+dr[w]),V=.2,B=-(ca(b,P+V)-ca(b,P-V))/(2*V),k=(ca(b+V,P)+Ql(b+V)-ca(b-V,P)-Ql(b-V))/(2*V),J=ic(B,1,k);R.setXYZ(C*y+w,B/J,1/J,k/J)}let I=new Se(L,Bf);I.receiveShadow=!0,i.add(I)}let r=(p,x,g,m,v,_,y={})=>{let L=[];x=ft(x)+(t()<x%1?1:0);for(let R=0;R<x;R++){let I=e+t()*ci,C=t()<.5?-1:1,w=C*(Tn(I)-la(I,C)+ot(g,m,t()**(y.pw||1.4))),[b,P,V]=Ma(I),B=Zh(I,w);B.y+=y.dy||0;let k=t();L.push({p:B,r:y.face?(C>0?-Z/2:Z/2)+(t()-.5)*.8:t()*6.28,s:ot(v,_,t()),tx:y.tilt?(t()-.5)*.14:0,tz:y.lean?C*y.lean*t():y.tilt?(t()-.5)*.14:0,c:pr.copy(b.leaf[0]).lerp(b.leaf[1],k).lerp(Eo.tc.copy(P.leaf[0]).lerp(P.leaf[1],k),V).multiplyScalar(1.45+t()*.75).clone()})}H2(i,p,L,y.lay)},o=ba?.75:1,a=xt[s],l=a.set,c=!mf(e+15,34,30),h=(p,x,g,m,v,_=1,y=0,L)=>{let R=new Se(p,x),I=Zh(g,m);return R.position.set(I.x,I.y+y,I.z),R.rotation.y=v,R.scale.setScalar(_),R.castShadow=R.receiveShadow=!0,L&&(R.userData.sway=[v,L]),i.add(R),R},u=p=>p[ft(t()*p.length)],f=n%2?-1:1,d=(p,x,g)=>x*(Tn(p)-la(p,x)+g);if(l==="himalaya")r("pine",4*o,4,22,.6,1,{tilt:1}),r("pine2",4*o,4,26,.6,1.1,{tilt:1}),r("rock",14,-1,14,.4,2.4),r("shrub",5*o,2,12,.5,.9),r("tuft",22*o,.9,8,.5,1,{lay:1});else if(a.snow>.5)r("pine",9*o,4,30,.7,1.25,{tilt:1}),r("pine2",9*o,3.5,34,.75,1.3,{tilt:1}),r("rock",9,-1,8,.4,1.8),r("tuft",26*o,.9,8,.6,1.2,{lay:1}),r("shrub",5*o,3,14,.6,1);else if(l==="desert")r("palm",4.5*o,2,13,.9,1.5,{lean:.15}),r("palm2",4.5*o,2,15,.9,1.4,{lean:.15}),r("papy",34*o,-.3,2.4,.8,1.5,{lay:1,pw:1}),r("tuft",30*o,.8,4,.5,1.1,{lay:1}),r("fern",5*o,1.5,6,.6,1),r("redrock",3,1,20,.3,1.2);else if(l==="autumn")r("fall",6*o,2.5,7.5,.75,1.1,{tilt:1}),r("fall2",9*o,24,44,.9,1.4,{tilt:1}),r("fall",5*o,13,17,.6,.9,{tilt:1}),r("shrub",9*o,1.6,8,.6,1.1),r("tuft",58*o,.75,8,.6,1.3,{lay:1}),r("rock",7,-.8,9,.3,1.3);else if(l==="canyon")r("shrub",5*o,1,7,.35,.75),r("papy",12*o,.6,3,.5,.9,{lay:1}),r("tuft",16*o,.7,6,.5,.9,{lay:1}),r("redrock",9,-1,8,.4,1.9);else if(l==="sakura")r("saku",9*o,2.2,14,.85,1.4,{tilt:1,lean:.14}),r("saku2",7*o,3,26,.9,1.5,{tilt:1}),r("pine2",3*o,16,40,.8,1.2),r("shrub",8*o,1.6,14,.6,1.1),r("tuft",56*o,.75,9,.6,1.2,{lay:1}),r("rock",5,-.8,5,.3,1.2);else if(l==="karst")r("bam",12*o,1.8,18,.8,1.4,{lean:.12}),r("treeB",4*o,8,34,.6,1),r("ban",5*o,1.6,9,.6,1.1),r("fern",14*o,1.1,9,.6,1.1),r("tuft",54*o,.75,9,.6,1.3,{lay:1}),r("rock",5,-.8,6,.4,1.5);else if(l==="savanna")r("aca",5*o,2.5,22,.8,1.4,{tilt:1}),r("aca2",4*o,8,40,.8,1.3,{tilt:1}),r("shrub",6*o,1.6,20,.5,1),r("tuft",90*o,.6,9,.7,1.6,{lay:1}),r("papy",16*o,-.3,1.8,.8,1.4,{lay:1,pw:1}),r("redrock",5,-.6,12,.4,1.5);else if(l==="outback")r("gum",5*o,2,18,.7,1.2,{tilt:1,lean:.1}),r("gum2",3*o,22,42,.8,1.3,{tilt:1}),r("shrub",8*o,1.4,7,.4,.85),r("papy",34*o,.6,7,.5,1,{lay:1}),r("tuft",36*o,.7,7,.5,1.1,{lay:1}),r("redrock",9,-.8,12,.4,2);else if(l==="rhine")r("treeB",5*o,5,34,.55,.9,{tilt:1}),r("pine2",5*o,8,40,.6,1),r("gum",3*o,3,20,.6,.9,{tilt:1}),r("shrub",11*o,1.6,16,.6,1.1),r("tuft",60*o,.75,9,.6,1.2,{lay:1}),r("rock",5,-.8,6,.3,1.3);else if(l==="volcano")r("palm",7*o,2,14,.8,1.4,{lean:.26}),r("palm2",6*o,1.8,18,.75,1.3,{lean:.28}),r("ban",9*o,1.6,10,.6,1.2),r("fern",22*o,1.1,12,.6,1.3),r("tuft",36*o,.75,8,.6,1.2,{lay:1}),r("rock",12,-1,9,.4,2);else if(l==="bayou")r("cyp",8*o,2.2,16,.8,1.25,{tilt:1}),r("cyp2",6*o,6,34,.8,1.3,{tilt:1}),r("fern",12*o,1.1,10,.6,1.2),r("shrub",9*o,1.8,20,.7,1.3),r("papy",34*o,-.6,3,.7,1.4,{lay:1,pw:1}),r("tuft",40*o,.7,8,.6,1.3,{lay:1});else if(l==="mars")r("redrock",15,-1,18,.4,2.4);else if(l!=="venice"&&l!=="london"){let p=l==="dino"?.72:1;r("treeA",5.2*p*o,4,30,.8,1.2,{tilt:1,lean:.12}),r("treeB",6*p*o,3,24,.75,1.25,{tilt:1,lean:.18}),r("treeC",4*p*o,9,40,.85,1.25,{tilt:1}),r("palm",(p<1?6:3.4)*o,2,16,.8,1.35,{lean:.2}),r("palm2",(p<1?6:3.4)*o,1.8,18,.75,1.3,{lean:.24}),r("ban",9*o,1.6,12,.7,1.35),r("fern",24*o,1.1,12,.6,1.3),r("shrub",15*o,1.8,22,.75,1.7),r("tuft",64*o,.75,9,.6,1.35,{lay:1}),r("rock",4,-.8,5,.3,1.1)}if(["jungle","dino","karst","bayou"].includes(l)&&(r("root",4,.2,.6,.8,1.3,{face:1,dy:-1.45}),r("root2",4,.2,.6,.8,1.4,{face:1,dy:-1.45})),l==="venice"){for(let p of[-1,1]){let x=e;for(;x<e+ci-3;){let m=x+4.7,v=(nt(m+4)-nt(m-4))/8;h(u(f2),Gt,m,d(m,p,2.6+t()*.8),(p>0?-Z/2:Z/2)-Math.atan(v),1,.2,0),x+=9.4+.3}}n%4===2&&h(u2,Gt,e+15,0,-Math.atan((nt(e+16)-nt(e+14))/2),1,2.4),n%5===1&&h(h2,Gt,e+12,d(e+12,f,13),.2,1.1)}if(l==="desert"&&c&&(n%4===1&&h(l2,Gt,e+14,d(e+14,f,9),f>0?-Z/2+.25:Z/2-.25,1.15,-.2),n%4===3))for(let p of[0,9])h(a2,Gt,e+8+p,d(e+8+p,f,4.5),f*-1.2,1,-.3);if(l==="autumn"&&c&&n%2){for(let p of[0,10,20])h(o2,Gt,e+5+p,d(e+5+p,f,4.2),Z/2-Math.atan((nt(e+6+p)-nt(e+4+p))/2),1,-.1);for(let p=0;p<2;p++){let x=e+4+t()*22;h(U2,Ri,x,d(x,f,5.6+t()*1.6),t()*6.3,1.25,-.05,.05)}}if((l==="fjord"||l==="aurora")&&c&&n%3===1)for(let p of[0,9]){let x=e+8+p;h(r2,Gt,x,d(x,f,3.4),f>0?-Z/2:Z/2,.95,.35)}if(l==="sakura"&&c){n%4===1&&h(g2,Gt,e+15,0,-Math.atan((nt(e+16)-nt(e+14))/2),1,2.4),n%4===3&&h(d2,Gt,e+15,d(e+15,f,10),.3,1.15,-.3),n%2===0&&h(m2,Gt,e+6,d(e+6,f,2.6),f*-1.1,.95,-.2);for(let p=0;p<3;p++){let x=e+t()*ci;h(c2,Gt,x,d(x,p%2?1:-1,1.9),t(),1.05,-.1)}}if(l==="karst"&&c&&(n%5===2&&h(p2,Gt,e+15,d(e+15,f,12),.3,1.1,-.3),n%2)){let p=e+6+t()*16;h(N2,Ri,p,d(p,f,2.4),f>0?-Z/2+.7:Z/2-.7,1.25,-.12,.08)}if(l==="dino"&&c&&n%4===2&&h(D2,Ri,e+15,d(e+15,f,3.8),f>0?Z/2+.6:-Z/2-.6,1.1,.2,.07),l==="london"){for(let p of[-1,1]){let x=e;for(;x<e+ci-3;){let m=x+4.35;h(u(v2),Gt,m,d(m,p,3+t()*.4),(p>0?-Z/2:Z/2)-Math.atan((nt(m+4)-nt(m-4))/8),1,.2),x+=8.7+.15}}n%6===2&&h(_2,Gt,e+15,0,-Math.atan((nt(e+16)-nt(e+14))/2),1,2.4),n%5===4&&h(y2,Gt,e+12,d(e+12,f,11),f>0?-Z/2:Z/2,1.05),n%2&&h(b2,Gt,e+20,d(e+20,-f,1.5),f>0?Z/2:-Z/2,1,.05)}if(l==="savanna"&&c&&n%2)for(let p=0;p<2;p++){let x=e+5+p*13+t()*5;h(F2,Ri,x,d(x,f,5+p*2.5),f>0?-Z/2+t():Z/2-t(),p?.62:1.05,-.1,.05)}if(l==="outback"&&c)for(let p=0;p<2;p++){let x=e+3+p*14+t()*8,g=p?f:-f;h(B2,Ri,x,d(x,g,2.4+t()*3),g>0?-Z/2+t()*1.6-.8:Z/2+t()*1.6-.8,1.05,0,.1)}if(l==="rhine"&&c&&(n%4===1&&h(M2,Gt,e+15,d(e+15,f,25),f>0?-Z/2:Z/2,1.15,-.6),n%2===0))for(let p of[0,10]){let x=e+8+p;h(w2,Gt,x,d(x,f,5),f>0?-Z/2:Z/2,.95,-.1)}if(l==="himalaya"&&c&&(n%3===1&&h(E2,Gt,e+15,0,-Math.atan((nt(e+16)-nt(e+14))/2),1,2.4),n%4===3&&h(S2,Gt,e+14,d(e+14,f,5.4),f>0?-Z/2:Z/2,1.1,-.2)),l==="bayou"){n%3===1&&h(T2,Gt,e+14,d(e+14,f,2.6),f>0?-Z/2:Z/2,1.1,.2);for(let p=0;p<2;p++){let x=e+t()*ci,g=t()<.5?-1:1;h(A2,ga,x,d(x,g,1.6),g>0?-Z/2:Z/2,1.1,.05)}if(n%2){let p=e+4+t()*20,x=h(R2,e2,p,d(p,-f,2.4),f>0?Z/2:-Z/2,1.2,.6,.12);x.castShadow=!1,x.userData.bob=x.position.y}}if(l==="mars"){n%3===1&&c&&h(C2,Gt,e+15,d(e+15,f,5.5),f>0?-Z/2:Z/2,1,-.1);for(let p=0;p<5;p++){let x=e+t()*ci,g=t()<.5?-1:1;h(P2,ga,x,d(x,g,1.4+t()*7),t()*6,.5+t()*.9,-.1)}}if(["jungle","dino","karst","autumn","fjord"].includes(l)&&c&&n>1&&(n===3||t()<.17)){let p=e+12,x=t()<.5?-1:1,g=Tn(p),m=en(p),v=N(nt(p-5)-x*(g+7),10.5+m,-p+5),_=N(nt(p+7)+x*(g+4),3.1+m,-p-7),y=v.clone().lerp(_,.5).add(N(0,.5,0)),L=new io([v,y,_]),R=Bt([v,y,_],I=>.62-.16*I+.05*O(I*40),30,10,"#5f4c39",a.snow?.2:1);{let I=new Se(R,wr);I.castShadow=!0,i.add(I)}if(!a.snow&&l!=="autumn"){let I=new di,C=nn(n+50);for(let b=0;b<54;b++){let P=L.getPoint(C()),V=.5+C()*1.35;I.card(P.clone().add(N(0,-V-.2,(C()-.5)*.7)),N(.55+C()*.5,0,(C()-.5)*.5),N(0,V,0),3,P.clone().add(N(0,-3,0)),.95)}for(let b=0;b<26;b++){let P=L.getPoint(C());for(let V=0;V<5;V++)I.frond(P.clone().add(N(0,.45,0)),V*1.26+C(),.75+C()*.5,.32,.6,.55,6,3,1)}let w=new Us(I.geo(),yo,1);w.setMatrixAt(0,Sa.identity()),w.setColorAt(0,xt[s].leaf[1].clone().multiplyScalar(1.15)),i.add(w);for(let b=0;b<2;b++){let P=new di,V=L.getPoint(.55+b*.28);for(let k=0;k<13;k++)P.frond(N(0,0,0),k*2.4,.95,.26,1.05,.8,6,3,1.2);let B=new Us(P.geo(),yo,1);B.setMatrixAt(0,Sa.makeTranslation(V.x,V.y+.5,V.z)),B.setColorAt(0,Ze("#ff5a1f").multiplyScalar(2.6)),i.add(B)}}}return St.add(i),i}Eo.tc=new Xe;function Pm(n){St.remove(n),n.traverse(e=>{e.isInstancedMesh?(e.dispose(),Object.values(ki).some(t=>t.includes(e.geometry))||e.geometry.dispose()):e.isMesh&&!e.geometry.userData.keep&&e.geometry.dispose()})}var V2=n=>{n.updateMatrixWorld(!0);for(let e of n.children)e.userData.sway||(e.matrixAutoUpdate=!1);return n},jp=Wt?7:8;function Im(n){let e=ft(pe.d/ci);for(let t=-1;t<=jp&&!(!zs.has(e+t)&&(zs.set(e+t,V2(G2(e+t))),!n));t++);for(let[t,i]of zs)(t<e-1||t>e+jp+1)&&(Pm(i),zs.delete(t))}function W2(){for(let n of zs.values())Pm(n);zs.clear()}var X2=new it,Lm,Dm,Dn=new sa(new jn(260,420),{textureWidth:Wt?320:640,textureHeight:Wt?448:640,clipBias:.02,multisample:0,shader:{name:"river",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:Lm="uniform mat4 textureMatrix;varying vec4 vU;varying vec3 w;void main(){vU=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Dm="uniform sampler2D tDiffuse,N;uniform vec2 clip;uniform float t,fd,snow,glow,aur;uniform vec3 deep,shal,sun,sd,fc,hor;varying vec4 vU;varying vec3 w;"+G_+`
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
 float f=1.-exp(-fd*fd*D*D);gl_FragColor=vec4(mix(col,fc,f),1.);}`}});Dn.rotation.x=-Z/2;Dn.frustumCulled=!1;St.add(Dn);var Hs=Dn.material.uniforms;if(Wt){let n=Dn.onBeforeRender,e=new it,t=[],i=0;Dn.onBeforeRender=(...s)=>{let r=Nf[ps],o=Dn.material.uniforms.textureMatrix.value;if(!r.every)return;if(i++%r.every){o.copy(e).multiply(Dn.matrixWorld);return}let a=ft(pe.d/ci);t.length=0;for(let[l,c]of zs)c.visible&&(l<a||l>a+r.far)&&(c.visible=!1,t.push(c));n(...s);for(let l of t)l.visible=!0;e.copy(o).multiply(X2.copy(Dn.matrixWorld).invert())}}Object.assign(Hs,{N:Me.N,t:Me.t,fd:Me.fd,snow:Me.snow,glow:Me.glow,sun:Me.sun,sd:Me.sd,fc:Me.fc,deep:{value:Ze(0)},shal:{value:Ze(0)},hor:Me.hor,aur:Me.aur,clip:{value:new fe(-1e6,1e6)}});var Um=()=>{let n=new At({defines:{NOREF:1},uniforms:{...Hs,textureMatrix:{value:new it},tDiffuse:{value:Ff},clip:{value:new fe(0,0)}},vertexShader:Lm,fragmentShader:Dm}),e=new Se(new jn(260,420),n);return e.rotation.x=-Z/2,e.frustumCulled=!1,e.layers.set(1),St.add(e),e},Jh=Um(),Kh=Um(),Qp=[0,1].map(()=>{let t=new wt,i=[];for(let r=0;r<24;r++)for(let o=0;o<20;o++){let a=r*21+o,l=a+20+1;i.push(a,l,a+1,l,l+1,a+1)}t.setIndex(i),t.setAttribute("position",new yt(new Float32Array(525*3),3)),t.setAttribute("uv",new yt(new Float32Array(525*2),2));let s=new Se(t,new At({side:$t,transparent:!0,uniforms:{N:Me.N,t:Me.t,fc:Me.fc,fd:Me.fd,sun:Me.sun,shal:Hs.shal,glow:Me.glow},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 w;uniform sampler2D N;uniform float t,fd,glow;uniform vec3 fc,sun,shal;void main(){float a=texture2D(N,vec2(u.x*.09,u.y*.055-t*.42)).r,b=texture2D(N,vec2(u.x*.31,u.y*.1-t*.8)).g;float f=smoothstep(.34,.72,a*.55+b*.5+u.y*.16);vec3 c=mix(shal*.9+vec3(.02,.1,.1),fc*.75+sun*.18+.12,f);c+=glow*vec3(0.,.25,.3)*f;float D=length(cameraPosition-w);gl_FragColor=vec4(mix(c,fc,1.-exp(-fd*fd*D*D)),mix(.94,.8,u.y));}"}));return s.frustumCulled=!1,s.set=r=>{if(s.f===r||(s.f=r,s.visible=r!==void 0,r===void 0))return;let o=t.attributes.position,a=t.attributes.uv,l=en(r-1);for(let c=0;c<=24;c++)for(let h=0;h<=20;h++){let u=h/20,f=r-.6+3.1*u**.65,d=(c/24*2-1)*(Tn(r)+.9),p=c*21+h;o.setXYZ(p,nt(f)+d,l+.03-(Ci+.2)*u*u,-f),a.setXY(p,d,u*Ci)}o.needsUpdate=a.needsUpdate=!0},St.add(s),s}),_o=150,Mo=new wt,Nm=new Float32Array(_o*5*3),Fm=new Float32Array(_o*5*3);{let n=[];for(let e=0;e<_o-1;e++)for(let t=0;t<4;t++){let i=e*5+t;n.push(i,i+1,i+5,i+1,i+6,i+5)}Mo.setIndex(n)}Mo.setAttribute("position",new yt(Nm,3));Mo.setAttribute("q",new yt(Fm,3));var Of=new At({transparent:!0,depthWrite:!1,side:$t,uniforms:{N:Me.N,t:Me.t,fc:Me.fc,fd:Me.fd,sun:Me.sun,glow:Me.glow,shal:Hs.shal,wc:{value:Ze("#fff")},wk:{value:0},rb:{value:0}},vertexShader:"attribute vec3 q;varying vec3 Q;varying vec3 w;void main(){Q=q;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 Q,w;uniform sampler2D N;uniform float t,fd,glow,wk,rb;uniform vec3 fc,sun,shal,wc;void main(){float x=abs(Q.x),s=Q.y;vec2 p=w.xz;
 float n1=texture2D(N,p*.16+vec2(0.,s*.05)).r,n2=texture2D(N,p*.55+vec2(t*.05,0.)).g,n3=texture2D(N,p*1.7).r;float n4=texture2D(N,p*vec2(.93,.37)+.3).g;float n=clamp((n1*.24+n2*.3+n4*.3+n3*.24-.33)*2.3,0.,1.);
 x+=(n1-.5)*.7+(n4-.5)*.45;float core=smoothstep(.72,.0,x),edge=exp(-pow((x-.62)/.2,2.));float den=(core*.95+edge*.45)*(1.-s*.72)*Q.z;
 float f=smoothstep(.98-den*.95,1.3-den*.72,n)*smoothstep(1.,.86,abs(Q.x));float air=smoothstep(.95,.1,x)*(1.-s)*Q.z;
 vec3 L=fc*.72+sun*.2+.12;vec3 c=mix(shal*1.6+vec3(.05,.16,.16),L*(.62+.55*n3),f);c=mix(c,vec3(.15,1.1,1.05)*(.5+n),glow*.75*(1.-wk));vec3 kc=rb>.5?clamp(.55+.6*cos(6.283*(Q.x*.55+s*2.-t*.25+vec3(0.,.33,.67))),0.,1.3):wc;c=mix(c,kc*(.45+.9*n)*(.55+L*.7),wk*.9);float D=length(cameraPosition-w);float fg=1.-exp(-fd*fd*D*D);
 gl_FragColor=vec4(mix(c,fc,fg),clamp(f*.95+air*.42,0.,1.));}`}),Ca=new Se(Mo,Of);Ca.frustumCulled=!1;Ca.layers.set(1);Ca.renderOrder=2;St.add(Ca);var Ei=[];function q2(n,e,t,i){(!Ei.length||ic(Ei[0].x-n,Ei[0].z-e)>.42)&&(Ei.unshift({x:n,z:e,f:t,y:i}),Ei.length>_o&&Ei.pop());let s=Ei.length;for(let r=0;r<_o;r++){let o=Ei[rt(r,s-1)]||{x:n,z:e,f:0,y:i},a=r?Ei[rt(r-1,s-1)]:{x:n,z:e},l=Ei[rt(r+1,s-1)]||o,c=r/_o,h=l.x-a.x,u=l.z-a.z,f=ic(h,u)||1;h/=f,u/=f;let d=r>=s-1?0:.42+3*c**.7,p=o.f*rt(1,pe.v/9),x=r?o.x:n,g=r?o.z:e;for(let m=0;m<5;m++){let v=(m-2)/2;Nm.set([x-u*v*d,(r?o.y:i)+.03+.05*tn(-c*9)*(Ie(v)<.9?1:0),g+h*v*d],(r*5+m)*3),Fm.set([v,c,p],(r*5+m)*3)}}Mo.attributes.position.needsUpdate=Mo.attributes.q.needsUpdate=!0}var Bm=n=>new At({transparent:!0,depthWrite:!1,uniforms:Of.uniforms,vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 w;uniform sampler2D N;uniform float t,fd,glow;uniform vec3 fc,sun;void main(){float n=texture2D(N,w.xz*.5+vec2(0.,t*.25)).g*.6+texture2D(N,w.xz*1.4).r*.45;vec3 L=fc*.72+sun*.2+.14;float a;
 ${n?"float e=smoothstep(1.,.72,abs(u.x))*smoothstep(1.,.8,abs(u.y));float ch=fract(u.y*1.5-abs(u.x)*.75-t*1.7);float v=smoothstep(.0,.1,ch)*smoothstep(.52,.36,ch);a=e*(v*(.55+.6*n)+.16);vec3 c=mix(vec3(.25,.95,.85),vec3(1.),v*n);c*=1.1;":"float r=length(u);a=smoothstep(1.,.55,r)*smoothstep(.42,.72,n+.25*smoothstep(.95,.5,r));a*=.85;vec3 c=L;"}
 float D=length(cameraPosition-w);gl_FragColor=vec4(mix(c,fc,1.-exp(-fd*fd*D*D)),clamp(a,0.,1.));}`}),Ro=Bm(0),Y2=Bm(1),os=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new or(i);return s.colorSpace=bn,s.anisotropy=4,s},jh=["crocBody","crocHead","crocJaw"].map(si),pi=(n,e)=>Array.from({length:n},()=>{let t=e();return t.visible=!1,St.add(t),t}),_s=(n,e,t)=>{let i=new Se(new jn(n,e),t);return i.rotation.x=-Z/2,i.position.y=.045,i.layers.set(1),i.renderOrder=1,i},$2=[gs(11,.95,"#7f786d",.7),gs(17,1.05,"#8a8174",.7),gs(29,.85,"#756f66",.8)],Om=gs(33,.62,"#dff2fb",0),km=new Fs({vertexColors:!0,roughness:.16,clearcoat:.6,color:"#d4effc",emissive:"#2a6f8c",emissiveIntensity:.22}),Z2=Ot([[-.45,.2,.1],[.5,-.1,-.08],[.05,-.5,.04]].flatMap(([n,e,t])=>[...ii(9,i=>Y(Je(.17,.17,.36,10),i%2?"#f4efe4":"#2f62a8",[n+t*i*.12,-.4+i*.36,e])),Y(new Ke(.22,12,10),"#e0b84a",[n+t*1.1,2.95,e])])),J2=pi(14,()=>{let n=new pt;return n.r=new Se($2[ft(oe()*3)],Bf),n.i=new Se(Om,km),n.p=new Se(Z2,Gt),n.q=new Se(L2,Gt),n.f=_s(4.4,5.4,Ro),Un(n.add(n.r,n.i,n.p,n.q)),n.add(n.f),n}),kf=Bt([N(-1,0,0),N(-.3,.03,0),N(.4,-.02,0),N(1,.02,0)],n=>n<.02||n>.98?.02:.36,24,10,"#7a5a3e",.75);{let n=kf.attributes.position;for(let e=0;e<n.count;e++)n.setX(e,n.getX(e)*3.2)}kf.computeVertexNormals();var K2=pi(10,()=>{let n=new pt;return n.l=new Se(kf,wr),n.b=new Se(s2,Gt),n.b.scale.set(3.6,1.25,3),n.q=new Se(I2,Gt),n.q.scale.set(3.6,1.25,3),n.i=new Se(Om,km),n.i.scale.set(3.2,.75,1.1),Un(n.add(n.l,n.b,n.i,n.q)),n.add(_s(8.6,3,Ro)),n}),j2=ti(Array.from({length:7},(n,e)=>Bt([N(-1.8+e*.6,-.55,3.1),N(-1.8+e*.6,.55,0),N(-1.8+e*.6,1.62,-3.1)],()=>.3,8,8,e%2?"#a07a4c":"#8e6a42",.12)).concat([-1.6,1.4].map(n=>Bt([N(-2.2,.88-n*.36+.06,n),N(0,.96-n*.36,n),N(2.2,.88-n*.36+.06,n)],()=>.11,8,6,"#d9c08a",0))).concat([-2,2].map(n=>Bt([N(n,-1.5,-2.7),N(n,1.4,-2.8)],()=>.2,3,7,"#6e5236",.4)))),Q2=pi(4,()=>{let n=new pt;return n.add(Un(new Se(j2,wr)),_s(6.4,8.4,Ro)),n}),eb=pi(5,()=>{let n=new pt;return n.k=new pt,n.add(n.k),n.k.add(new Se(jh[0],ms)),n.h=new Se(jh[1],ms),n.h.position.set(0,.05,-1.25),n.j=new Se(jh[2],ms),n.j.position.set(0,-.05,-1.25),n.k.add(n.h,n.j),n.k.rotation.y=Z,n.k.scale.setScalar(1.25),Un(n),n.add(_s(3.4,9.5,Ro)),n}),tb=(()=>{let n=new ar;n.moveTo(0,-.55),n.bezierCurveTo(-.95,.1,-.6,.75,0,.32),n.bezierCurveTo(.6,.75,.95,.1,0,-.55);let e=new so(n,{depth:.2,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:4,curveSegments:16});return e.center(),e})(),nb=pi(3,()=>new Se(tb,new Fs({color:"#ff2f4f",roughness:.15,clearcoat:1,emissive:"#ff1030",emissiveIntensity:.55}))),zm=n=>{let e=new wt;return e.setAttribute("position",new Qe([0,0,-.24,0,0,.2,n*.62,.04,-.1,n*.62,.04,.16,n*1.35,0,.14,n*1.05,0,-.03],3)),e.setIndex([0,1,2,1,3,2,2,3,4,2,4,5]),e.computeVertexNormals(),e},Hm=zm(-1),Gm=zm(1),zf=new Ke(.15,10,8);zf.scale(.8,.75,2.7);var Vm="varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Wm="varying vec2 u;uniform float k,t;void main(){float r=length(u);float a=smoothstep(.96,.9,r)*smoothstep(.78,.84,r)+smoothstep(.05,.0,abs(r-(1.-k)*.9))*.9+smoothstep(.85,.0,r)*.28;gl_FragColor=vec4(1.6,.22,.1,a*(.7+.3*sin(t*22.)));}",Qh=["hippoBody","hippoHead","hippoJaw"].map(si),ib=pi(5,()=>{let n=new pt;return n.k=new pt,n.add(n.k),n.k.add(new Se(Qh[0],ms)),n.h=new Se(Qh[1],ms),n.h.position.set(0,.2,-.95),n.j=new Se(Qh[2],ms),n.j.position.set(0,-.1,-1.05),n.k.add(n.h,n.j),Un(n),n.add(_s(5.4,8,Ro)),n}),sb=si("fish"),rb=pi(5,()=>{let n=new pt;return n.f=[0,1,2].map(()=>{let e=new Se(sb,ms);return e.scale.setScalar(1.15),n.add(e),e}),Un(n)}),ob=si("shark"),ab=pi(4,()=>{let n=new pt;return n.m=new Se(ob,ms),Un(n.add(n.m)),n.add(_s(2.6,6.5,Ro)),n}),lb=pi(4,()=>{let n=new pt,e=new ns({color:"#6d5a48",side:$t});return n.mt=e,n.l=new Se(Hm,e),n.r=new Se(Gm,e),n.bd=new Se(zf,e),n.c=new Se(new Qn(.12,1,6).rotateX(-Z/2).translate(0,.08,-.8),e),n.ey=[-1,1].map(t=>{let i=new Se(new Ke(.05,8,6),new Wn({color:"#ffe04a"}));return i.position.set(t*.09,.07,-.36),i}),n.add(n.l,n.r,n.bd,n.c,...n.ey),n.scale.setScalar(1.7),Un(n)}),Xm=[gs(51,1,"#4a3a38",0),gs(52,1,"#ffffff",0),gs(53,1,"#b5602f",0)].map(Ra),cb=Vi({p:{emissive:"#ff4a10",emissiveIntensity:.75}}),ub=pi(6,()=>{let n=new pt;return n.m=new Se(Xm[0],Ri),Un(n.add(n.m)),n.w=_s(5,5,new At({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:Me.t},vertexShader:Vm,fragmentShader:Wm})),n.w.renderOrder=3,n.w.position.y=.1,n.add(n.w),n}),em=pi(2,()=>Un(new Se(si("whale"),ms))),ef=(()=>{let n=_s(6,6,new At({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:Me.t},vertexShader:Vm,fragmentShader:Wm}));return n.renderOrder=3,n.visible=!1,St.add(n),n})(),Zl=(()=>{let n=new pt,e=os(1024,160,i=>{i.fillStyle="#e2502e",i.fillRect(0,0,1024,160);for(let s=0;s<64;s++)i.fillStyle=s%2?"#fff":"#1d130c",i.fillRect(s*16,0,16,16),i.fillStyle=s%2?"#1d130c":"#fff",i.fillRect(s*16,144,16,16);i.fillStyle="#fff",i.font="900 100px Nunito,sans-serif",i.textAlign="center",i.fillText("FINISH",512,116)});for(let i of[-1,1])n.add(new Se(Bt([N(i*11.5,-3,0),N(i*11.2,4,0),N(i*10.6,9.5,0)],s=>.5-.15*s,10,10,"#8a6a45",.4),wr));n.add(new Se(Bt([N(-12,8.4,0),N(0,9.4,0),N(12,8.4,0)],()=>.26,16,8,"#8a6a45",.4),wr));let t=new Se(new jn(17,2.65,24,1),new ns({map:e,side:$t}));return t.position.y=7.4,n.fl=t,n.add(t),Un(n),n.visible=!1,St.add(n),n})(),hb=pi(7,()=>_s(4,5.6,Y2)),qm=new ta(.42,0);qm.scale(.8,1.15,.8);var fb=new Fs({color:"#ff9a12",roughness:.08,metalness:.1,emissive:"#ff7a00",emissiveIntensity:.9,flatShading:!0,clearcoat:1}),xa=new Us(qm,fb,90);xa.frustumCulled=!1;St.add(xa);var Hf=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.4,"#fff9"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,64),new or(n)})(),bo=new Us(new jn(2.1,2.1),new Wn({map:Hf,color:"#ff9a20",transparent:!0,opacity:Wt?.11:.2,depthWrite:!1,blending:Is}),90);bo.frustumCulled=!1;bo.layers.set(1);St.add(bo);var Ai=new pt;{let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d");e.fillStyle="#e2502e",e.fillRect(0,0,256,128),e.fillStyle="#fff",e.font="900 74px sans-serif",e.textAlign="center",e.fillText("BEST",128,90);let t=new or(n);t.colorSpace=bn,Ai.add(new Se(Bt([N(0,-2,0),N(.1,3,0),N(0,6,0)],()=>.13,5,7,"#9a7a55",.2),wr)),Ai.fl=new Se(new jn(2.6,1.3,10,1),new ns({map:t,side:$t})),Ai.fl.position.set(1.35,5.2,0),Ai.add(Ai.fl),St.add(Ai)}function db(n){let e=Array(14).fill(0),t=Me.t.value,i=0,s=[0,J2,K2,Q2,hb,eb,nb,0,em,ib,rb,ab,lb,ub];for(let l of rn){let c=l.d-n;if(c<-14&&l.k!==8)continue;if(c>210)break;if(l.x&&(l.k===0||l.k===4||l.k===6))continue;let h=nt(l.d)+l.u,u=en(l.d),f=xt[Aa(l.d)];if(l.k===0){i<90&&($h.set(h,u+l.y+O(t*2.6+l.d)*.12+.1,-l.d),xa.setMatrixAt(i,Sa.compose($h,Rm.setFromEuler(Cm.set(.15,t*2.4+l.d,0)),yf.setScalar(1))),bo.setMatrixAt(i++,Sa.compose($h,sn.quaternion,yf.setScalar(1))));continue}if(l.k===8){let x=l.go===void 0?-1:(pe.t-l.go)/2.6;if(x<0||x>1.05)continue;let g=em[e[8]];if(!g)continue;e[8]++,g.visible=!0;let m=x*Z,v=l.s;if(g.position.set(nt(l.d)+v*ot(15,-15,x),u-3.4+O(m)*12.5,-l.d),g.rotation.set(0,0,0),g.rotation.order="YXZ",g.rotation.y=v*Z/2,g.rotation.x=Ee(m)*1.05,g.scale.setScalar(1.15),(x<.2||x>.82)&&oe()<.8)for(let _=0;_<5;_++)Yn(g.position.x+oe()*5-2.5,u+.3,-l.d+oe()*4-2,oe()*6-3,4+oe()*8,oe()*4-2,.9,.6+oe()*.7,.8);continue}let d=s[l.k][e[l.k]++];if(!d){e[l.k]--;continue}d.visible=!0,d.position.set(h,u+(l.k===4?.05:0),-l.d);let p=-Math.atan2(nt(l.d+1)-nt(l.d-1),2);if(l.k===1){let x=f.ice?1:f.boats===2?3:f.boats?2:0;d.q.visible=x===3,d.r.visible=!x,d.i.visible=x===1,d.p.visible=x===2,d.r.scale.set(l.r*1.05,l.r*1.1,l.r*1.05),d.i.scale.set(l.r*1.15,l.r*1.25,l.r*1.1),d.p.scale.setScalar(.75+l.r*.3),d.r.rotation.y=d.i.rotation.y=l.s,d.r.position.y=l.r*.12,d.i.position.y=l.r*.15+O(t+l.s)*.06,d.f.scale.setScalar(l.r*.72)}else if(l.k===2){let x=f.ice?1:f.boats===2?3:f.boats?2:0;d.q.visible=x===3,d.l.visible=!x,d.i.visible=x===1,d.b.visible=x===2,d.rotation.set(0,-l.a,O(t+l.d)*.03),d.scale.set(l.l/3.2,1,1),d.position.y=u+.08+O(t*1.4+l.d)*.05}else if(l.k===3)d.rotation.y=p;else if(l.k===4)d.rotation.set(-Z/2,0,p);else if(l.k===5){let x=Et(1-(c-3)/15,0,1)*(.55+.45*O(t*9));d.h.rotation.x=x*.62,d.j.rotation.x=-x*.12,d.k.position.y=.16+O(t*2+l.d)*.05,d.k.rotation.set(0,Z+(l.u0>0?-.8:.8)+Ee(pe.t*.75+l.ph)*.25,0)}else if(l.k===6)d.position.y=u+l.y+.2+O(t*3)*.15,d.rotation.y=t*2,d.scale.setScalar(1.1);else if(l.k===9){let x=hn(34,20,c),g=Et(1-(c-3)/13,0,1)*(.6+.4*O(t*7+l.ph));d.k.position.y=ot(-.95,-.05,x)+O(t*1.5+l.ph)*.05,d.k.rotation.y=Z+l.s*.2,d.h.rotation.x=g*.62,d.j.rotation.x=-g*.3}else if(l.k===10)d.position.set(nt(l.d),u,-l.d),d.f.forEach((x,g)=>{let m=l.x?null:xf(l,g),v=xf(l,g);if(x.visible=!!v,v){x.position.set(v[0],v[1],0);let _=(pe.t*.4+l.ph+g*.17)%1.35;x.rotation.set(0,l.s*-Z/2,0),x.rotateX(Ee(_*Z)*.95),(_<.06||_>.94)&&oe()<.5&&c<90&&Yn(nt(l.d)+v[0],u+.1,-l.d,oe()*3-1.5,2+oe()*3,oe()*2-1,.5,oe()<.4?.5:.12,.7)}});else if(l.k===11)d.m.position.y=c<10&&!l.x?-.2+.12*O(t*6):-.5+.05*O(t*3),d.m.rotation.set(c<10?.1:0,Z+O(t*5+l.ph)*.12+Et((pe.u-l.u)*.12,-.5,.5),0),d.m.scale.setScalar(1.05);else if(l.k===12){let x=f.set,g=1.35+Ye(0,c-5)*.32,m=O(t*(c<20?9:13)+l.ph)*.6;d.position.y=u+(l.go?g:1.35+Ye(0,c-5)*.32)+(l.x?4:0),d.rotation.set(.32,Z,0),d.l.rotation.z=-m,d.r.rotation.z=m;let v=x==="bayou",_=x==="dino";d.mt.color.set(v?"#2f2440":_?"#8a6a45":x==="venice"||x==="london"?"#e6e6e2":"#5a4030"),d.c.visible=_,d.scale.setScalar(_?2.3:v?1.5:1.6),d.ey.forEach(y=>y.visible=v||_)}else if(l.k===13){let g=l.go?(pe.t-l.go)/1.45:0,m=f.snow>.5||f.ice,v=f.set==="volcano"||f.set==="mars"||f.set==="dino";d.visible=!!l.go&&(!l.land||pe.t-l.land<.25),d.m.geometry=Xm[m?1:v?0:2],d.m.material=v?cb:Ri,d.m.position.set((1-g)*-l.s*7,Ye(-1,(1-g*g)*26),(1-g)*-6),d.m.rotation.set(t*4,t*3,0),d.m.scale.setScalar(1.15),d.m.visible=!l.land,d.w.visible=!l.land,d.w.material.uniforms.k.value=Et(g,0,1),v&&l.go&&!l.land&&oe()<.7&&Yn(h+d.m.position.x,u+d.m.position.y,-l.d+d.m.position.z,oe()-.5,2,oe()-.5,.6,.9,.5)}}s.forEach((l,c)=>{if(l)for(let h=e[c];h<l.length;h++)l[h].visible=!1}),xa.count=bo.count=i,xa.instanceMatrix.needsUpdate=bo.instanceMatrix.needsUpdate=!0;let r=pe.rex,o=l=>!!r&&r.k===l;if(kn.visible=o("rex"),Pn.visible=o("yeti"),qn.visible=o("ufo"),qn.beam.visible=Pn.ball.visible=!1,Kp.forEach(l=>l.visible=o("kraken")),ef.visible=!!(r&&r.tt>0),r){let l=n+r.dd,c=r.m==="wait",h=c?0:1,u=en(l),f=r.bite>0?O(r.bite/.55*Z):r.tt>0&&r.tt<.35?.3:0,d=n+5,p=xs().warn,x=r.tt>0?1-r.tt/p:0,g=en(d),m=nt(d)+r.tu;if(r.k==="rex"){if(kn.position.set(nt(l)+r.u,-.55+u,-l),kn.ry=ot(kn.ry||0,c?r.s*2.2:r.tt>0||r.bite>0?r.s*.5:r.s*.1,.12),kn.rotation.y=kn.ry,kn.scale.setScalar(.95),O2(t,h,f,c?.5+.5*O(t*3):r.m==="leave"?.8:0),h)for(let v=0;v<3;v++)Yn(kn.position.x+oe()*2.4-1.2,u+.1,-l+oe()*2,oe()*5-2.5,2+oe()*5,-pe.v*.7,.5,oe()<.5?.6:.14,.75)}else if(r.k==="yeti"){let v=l+(c?0:9),_=r.s*(Tn(v)-(c?-.5:2)),y=h?Ie(O(t*7)):0;Pn.position.set(nt(v)+_,en(v)-.5+y*.6,-v),Pn.rotation.y=r.s*(c?2.4:r.tt>0?1.9:.5)+(r.s<0,0),Pn.scale.setScalar(.95),Pn.b.rotation.z=h?O(t*7)*.09:0;let L=r.tt>0?x<.55?-2.7*hn(0,.4,x):-2.7+3.6*hn(.55,.75,x):c?-2.6+O(t*9)*.4:0;if(Pn.a[0].rotation.x=Pn.a[1].rotation.x=-L*-1,!r.tt&&h&&(Pn.a[0].rotation.x=O(t*7)*.8,Pn.a[1].rotation.x=-O(t*7)*.8),r.tt>0){Pn.ball.visible=!0;let R=hn(0,1,Et((x-.6)/.4,0,1)),I=Pn.position.x,C=Pn.position.y+6.2,w=Pn.position.z;Pn.ball.position.set(ot(I,m,R),ot(C,g+.5,R)+O(R*Z)*3,ot(w,-d,R)),Pn.ball.rotation.set(t*5,t*4,0)}}else if(r.k==="ufo"){let v=r.tt>0||r.bite>0?m:nt(d)+r.s*5*O(t*1.3);if(qn.px=c?nt(l):ot(qn.px??v,v,.1),qn.position.set(qn.px,u+(c?11+O(t*2):r.m==="leave"?9+r.t%99*0+Ye(0,-r.dd)*1.2:8+O(t*2.4)*.5),c?-l:-d-1),qn.rotation.set(O(t*1.7)*.08,t*1.2,O(t*2.1)*.1),qn.li.forEach((_,y)=>_.material.color.set((ft(t*8)+y)%3?"#ff5ac0":"#8fffe0").multiplyScalar(2)),r.tt>0||r.bite>0){qn.beam.visible=!0;let _=qn.position.y-g,y=r.bite>0?1:.25+.2*x;qn.beam.position.set(qn.px,g+_/2,-d-.5),qn.beam.scale.set(r.bite>0?1.1:.55+.4*x,_,r.bite>0?1.1:.55+.4*x),qn.beam.material.opacity=r.bite>0?.85:.18+.3*x}}else Kp.forEach((v,_)=>{let y=_===0&&(r.tt>0||r.bite>0),L=y?d+5.2:l+7+_*5,R=y?r.tu:(_===1?1:-1)*(Tn(L)-1.6),I=y?hn(0,.4,x||1):c?hn(60,30,r.dd):r.m==="leave"?hn(-20,-4,r.dd):1;v.visible=I>.02,v.position.set(nt(L)+R,en(L)-9.5*(1-I),-L);let C=y?r.bite>0?1:hn(.8,1,x):.25+.12*O(t*1.6+_*2);v.material.cu.value.set(C*1.5,1,_*2),v.rotation.y=y?0:(_===1?-1:1)*1.1,v.scale.setScalar(y?1.05:.85),oe()<.4&&Yn(v.position.x+oe()*2-1,en(L)+.1,-L,oe()*4-2,2+oe()*3,-pe.v*.4,.6,.5,.6)});r.tt>0&&(ef.position.set(m,g+.12,-d),ef.material.uniforms.k.value=x)}let a=fi();if(Zl.visible=a<1e8&&a-n<260,Zl.visible){Zl.position.set(nt(a),en(a),-a);let l=Zl.fl.geometry.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,O(t*4+l.getX(c)*.9)*.2);l.needsUpdate=!0}if(Ai.visible=bt<0&&!$e&&Q.best>60,Ai.visible){let l=Q.best%2<1?-1:1;Ai.position.set(nt(Q.best)+l*(Tn(Q.best)-1.2),en(Q.best),-Q.best),Ai.fl.position.x=-l*1.35;let c=Ai.fl.geometry.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,O(t*6+c.getX(h)*2.4)*.16);c.needsUpdate=!0}}var Ym=new ns({vertexColors:!0,fog:!1}),$m={value:.4};Ym.onBeforeCompile=n=>{Object.assign(n.uniforms,{uFc:Me.fc,uHz:$m,N:Me.N}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform vec3 uFc;uniform float uHz;uniform sampler2D N;`).replace("#include <color_fragment>",`#include <color_fragment>
float fn=texture2D(N,vP.xz*.006+vP.y*.004).r*.6+texture2D(N,vP.xz*.03+vP.yx*.02).g*.5;diffuseColor.rgb*=.45+fn;`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,uFc,clamp(uHz+.45*exp(-max(vP.y,0.)*.022),0.,1.));
#include <opaque_fragment>`)};var Jt=(n,e,t,i,s,r,o,a=.16,l=1)=>{let u=[],f=[],d=[],p=nn(s),x=[p()*9,p()*9,p()*9];for(let m=0;m<=30;m++){let v=m/30;for(let _=0;_<=64;_++){let y=_/64*2*Z,L=1+a*(O(y*3+x[0])*.6+O(y*7+x[1]+v*3)*.4+O(y*13+x[2]+v*5)*.28)*(1-v*.55),R=t(v)*n*L,I=v*e*(1+a*.5*O(y*5+x[1])*(v>.75?(1-v)*4:1)*v);u.push(r+Ee(y)*R*l,I-4,o+O(y)*R);let C=i(v+a*.45*(O(y*9+x[0]+v*6)*.5+O(y*21+x[2])*.35),y);if(f.push(C.r,C.g,C.b),_<64&&m<30){let w=m*65+_,b=w+64+1;d.push(w,b,w+1,w+1,b,b+1)}}}let g=new wt;return g.setAttribute("position",new Qe(u,3)),g.setAttribute("color",new Qe(f,3)),g.setIndex(d),g.computeVertexNormals(),g},_f=(n,e)=>t=>t>e?Ze("#f4f8ff"):Ze(n).lerp(Ze("#8d95a0"),t),ac=n=>(1-n)**1.7*.97+.03*(1-n),pb=n=>ni(Ye(0,1-n**2.6))*(.86+.14*O(n*5)),Zm=n=>n<.25?1-n*1.4:n<.3?.62:n<.92?.58-(n-.3)*.1:.5*Ye(0,(1-n)/.08),ui=n=>1-n,Jm=(n,e,t)=>i=>Ze([n,e,t][ft((i*9%3+3)%3)]),bf={desert:()=>[[-62,-330,95,62],[38,-420,120,78],[104,-330,60,38]].map(([n,e,t,i])=>{let s=new Qn(t*.72,i,4,24).toNonIndexed();return s.rotateY(Z/4+.25),s.translate(n,i/2-4,e),s.computeVertexNormals(),To(s,"#dcae6c",0)}),autumn:()=>[[-150,-420],[-40,-500],[90,-460],[190,-420]].map(([n,e],t)=>Jt(150,46+t*5,i=>ni(1-i),(i,s)=>Ze(["#b5652e","#c98f3a","#8a7a35","#a8452a"][ft(Ie(O(s*40+i*60))*4)%4]),t+2,n,e,.1)),dino:()=>[Jt(190,150,n=>n>.97?.1:ac(n)*.95+.09,(n,e)=>n>.86||Ie(O(e*4+n*3))<.05+n*.09&&n>.3?Ze("#ff5a1a").multiplyScalar(3.2):Ze("#4a3d38"),5,30,-480,.1),Jt(120,60,ui,()=>Ze("#55603a"),6,-150,-400),Jt(120,52,ui,()=>Ze("#5d6640"),8,190,-420)],fjord:()=>[[-130,-330,130,150],[120,-340,125,165],[10,-560,190,200],[-250,-420,150,170],[250,-420,150,150]].map(([n,e,t,i],s)=>Jt(t,i,ui,_f("#4a5a5a",.42),s+3,n,e,.3)),aurora:()=>[[-140,-350,130,105],[130,-360,130,120],[0,-600,200,140]].map(([n,e,t,i],s)=>Jt(t,i,ui,_f("#38424c",.3),s+13,n,e,.3)),canyon:()=>[[-95,-300,62,105],[85,-330,70,120],[0,-470,95,130],[-210,-380,90,140],[215,-390,95,125]].map(([n,e,t,i],s)=>Jt(t,i,Zm,Jm("#c9683a","#e0986a","#a34e2c"),s+3,n,e,.14,1.4)),sakura:()=>[Jt(330,190,ac,n=>n>.56?Ze("#fbfcff"):Ze("#4f6d94").lerp(Ze("#6d86a8"),n),4,18,-620,.05),...[[-190,-420],[210,-430]].map(([n,e],t)=>Jt(130,40,ui,()=>Ze("#5f8a5a"),t+8,n,e,.15))],karst:()=>[[-60,-210,34,92],[48,-260,38,120],[-12,-360,44,105],[-120,-280,46,135],[112,-230,36,88],[80,-400,56,150],[-90,-430,55,120],[20,-520,64,165],[165,-320,46,125],[-185,-340,48,110]].map(([n,e,t,i],s)=>Jt(t,i,pb,(r,o)=>Ze(O(o*9+r*13)+r*.6>.55?"#a3a394":"#557a48"),s+3,n,e,.2))};Object.assign(bf,{savanna:()=>[Jt(330,120,n=>ac(n)*.8+.2*(1-n),n=>n>.62?Ze("#f6f8ff"):Ze("#6d7f9a").lerp(Ze("#8a93a8"),n),6,40,-620,.05),Jt(150,26,ui,()=>Ze("#a89a58"),8,-190,-380,.1),Jt(150,24,ui,()=>Ze("#b0a060"),9,210,-400,.1)],outback:()=>[Jt(150,52,n=>n<.75?1-n*.12:ni(Ye(0,(1-n)/.25))*.91,(n,e)=>Ze(O(e*30)>.5?"#b5462a":"#cf5f38"),4,20,-430,.08,1.7),Jt(90,30,n=>n<.7?1-n*.15:ni(Ye(0,(1-n)/.3))*.9,()=>Ze("#c4583a"),7,-240,-460,.1,1.4)],rhine:()=>[[-130,-300,120,66],[120,-320,130,74],[0,-520,180,90],[-240,-420,140,80],[250,-420,150,84]].map(([n,e,t,i],s)=>Jt(t,i,r=>ni(1-r),(r,o)=>Ze(O(o*24+r*20)>.3?"#5f8a4a":"#7fa658"),s+3,n,e,.12)),volcano:()=>[Jt(230,150,n=>n>.96?.12:ac(n)*.92+.1,(n,e)=>n>.88||Ie(O(e*5+n*4))<.06+n*.1&&n>.25?Ze("#ff4a14").multiplyScalar(3.6):Ze("#3a3036"),5,-20,-500,.12),Jt(130,60,ui,()=>Ze("#3f5a3c"),6,-190,-420),Jt(130,64,ui,()=>Ze("#465f3c"),8,200,-430)],himalaya:()=>[[-150,-380,130,150],[150,-400,135,175],[-10,-600,220,270],[-290,-460,160,190],[300,-470,170,200]].map(([n,e,t,i],s)=>Jt(t,i,ui,_f("#3f4a5c",.4),s+3,n,e,.3)),mars:()=>[[-110,-320,70,95],[100,-340,80,120],[0,-520,120,150],[-230,-400,95,120],[230,-400,95,110]].map(([n,e,t,i],s)=>Jt(t,i,Zm,Jm("#a8472a","#c9683c","#8a3a2a"),s+13,n,e,.18,1.3)),bayou:()=>[Jt(260,30,ui,()=>Ze("#2a2f3c"),6,-120,-420,.2),Jt(260,28,ui,()=>Ze("#262b38"),7,170,-420,.2)]});var Oi={},tm=null;function mb(n,e){let[t,i,s]=Ma(n),r=s<.5?t:i,o=r.set;if(tm!==o){for(let l in Oi)Oi[l].visible=!1;if(tm=o,bf[o]&&!Oi[o]){let l=bf[o]();Oi[o]=new Se(l.length>1?ti(l.map(c=>(c=c.index?c.toNonIndexed():c,c.attributes.ms&&c.deleteAttribute("ms"),c))):l[0],Ym),Oi[o].frustumCulled=!1,Oi[o].renderOrder=-5,St.add(Oi[o])}Oi[o]&&(Oi[o].visible=!0)}let a=Oi[o];a&&(a.position.set(e*.92,en(n)-130*(s<.5?hn(0,.5,s):1-hn(.5,1,s)),-n),$m.value={desert:.16,karst:.24,sakura:.24,canyon:.16,fjord:.14,aurora:.3,dino:.14,savanna:.3,outback:.14,rhine:.26,volcano:.1,himalaya:.12,mars:.16,bayou:.5}[o]??.22)}var gb=Array.from({length:11},(n,e)=>{let t=new pt,i=e>8,s=new ns({color:i?"#6d5a48":e%3?"#f3f3ee":"#3a332d",side:$t});if(t.l=new Se(Hm,s),t.r=new Se(Gm,s),t.add(t.l,t.r,new Se(zf,s)),i){let r=new Qn(.12,1.1,6);r.rotateX(-Z/2),r.translate(0,.08,-.85),t.add(new Se(r,s))}return t.scale.setScalar(i?2.6:.75),t.o={u:oe()*36-18,y:i?17+oe()*7:3+oe()*9,d:30+oe()*150,v:i?7:5+oe()*4,x:oe()*3-1.5,p:oe()*9,f:i?4:11},St.add(t),t});function xb(n,e){for(let t of gb){let i=t.o;i.d+=i.v*n,i.u+=i.x*n,(i.d<e-8||i.d>e+230||Ie(i.u)>32)&&(i.d=e+90+oe()*130,i.u=oe()*36-18,i.x=oe()*4-2);let s=Me.t.value,r=O(s*i.f+i.p)*(.55+.35*O(s*.7+i.p));t.position.set(nt(i.d)+i.u,en(e)+i.y+O(s*.8+i.p)*.8,-i.d),t.rotation.y=-i.x*.14,t.l.rotation.z=-r,t.r.rotation.z=r}}var Pa=700,mo=new Float32Array(Pa*3).fill(-99),ec=new Float32Array(Pa*2),Km=Array.from({length:Pa},()=>({l:0})),nm=0,Ea=new wt;Ea.setAttribute("position",new yt(mo,3));Ea.setAttribute("q",new yt(ec,2));var jm={value:1},pc=new Zo(Ea,new At({transparent:!0,depthWrite:!1,uniforms:{m:{value:Hf},N:Me.N,fc:Me.fc,sun:Me.sun,glow:Me.glow,pr:jm},vertexShader:"attribute vec2 q;varying float a;varying float s;uniform float pr;void main(){a=q.x;s=q.y;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(90.,q.y*pr*620./-m.z);}",fragmentShader:"uniform sampler2D m,N;uniform vec3 fc,sun;uniform float glow;varying float a,s;void main(){float d=texture2D(m,gl_PointCoord).a;float n=s>.2?texture2D(N,gl_PointCoord*.12+a).r*1.5:1.;vec3 c=fc*.72+sun*.22+.18;c=mix(c,vec3(.25,1.2,1.15),glow*.5);gl_FragColor=vec4(c,d*n*a);}"}));pc.frustumCulled=!1;pc.layers.set(1);pc.renderOrder=6;St.add(pc);function Yn(n,e,t,i,s,r,o,a,l=.7){let c=nm=(nm+1)%Pa;mo.set([n,e,t],c*3),Object.assign(Km[c],{x:i,y:s,z:r,l:o,m:o,s:a,a:l})}var go=n=>{let e=nt(pe.d)+pe.u,t=-pe.d;for(let i=0;i<70*n+14;i++){let s=oe()*6.28,r=(1+oe()*4.5)*(.5+n);Yn(e+Ee(s)*.4,.1+en(pe.d),t+O(s)*.5,Ee(s)*r,1.5+oe()*6.5*n,O(s)*r-pe.v*.55,.45+oe()*.6,oe()<.3?.55:.08+oe()*.1,.75)}};function vb(n){let e=en(pe.d)-Ci+.03;for(let t=0;t<Pa;t++){let i=Km[t];if(i.l>0){i.l-=n,i.y-=(i.s>.2?6:10)*n,mo[t*3]+=i.x*n,mo[t*3+1]=Ye(e,mo[t*3+1]+i.y*n),mo[t*3+2]+=i.z*n;let s=Ye(0,i.l/i.m);ec[t*2]=s*i.a*(i.s>.2?.38:1),ec[t*2+1]=i.s*(i.s>.2?1.9-s:1)}else ec[t*2]=0}Ea.attributes.position.needsUpdate=Ea.attributes.q.needsUpdate=!0}var yb=ba?140:240,Qm=new wt;Qm.setAttribute("position",new yt(Float32Array.from({length:yb*3},()=>oe()),3));var ua={t:Me.t,c:{value:N(0,0,0)},col:{value:Ze("#fff")},f:{value:0},sz:{value:1},m:{value:Hf}},mc=new Zo(Qm,new At({transparent:!0,depthWrite:!1,blending:Is,uniforms:ua,vertexShader:"uniform float t,f,sz;uniform vec3 c;varying float a;void main(){vec3 s=vec3(40.,16.,60.);vec3 p=position*s;p.x+=sin(t*.5+position.z*40.)*1.4;p.y+=f*t*(.6+position.x*.8);p=mod(p-c,s)+c-vec3(20.,2.,55.);a=.25+.75*pow(.5+.5*sin(t*1.7+position.x*90.),3.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(26.,sz*(.5+position.y)*60./-m.z);}",fragmentShader:"uniform vec3 col;uniform sampler2D m;varying float a;void main(){gl_FragColor=vec4(col,texture2D(m,gl_PointCoord).a*a);}"}));mc.frustumCulled=!1;mc.layers.set(1);mc.renderOrder=7;St.add(mc);var Pe=(n,e=.7,t)=>new wi({color:n,roughness:e,...t}),Sn=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#999",e.fillRect(0,0,256,256);for(let i=0;i<900;i++){e.strokeStyle=oe()<.5?"#fff5":"#0005",e.lineWidth=.6+oe()*2;let s=oe()*256,r=oe()*256;e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(s+oe()*14-7,r+20,s+oe()*16-8,r+46),e.stroke()}let t=new or(n);return t.wrapS=t.wrapT=sr,t})(),Gf=N(0,1,0),tf=N(0,0,0),zi=null,_r=new pt;St.add(_r);var e0=[{n:"Rocky",how:{},skin:"#d98f62",hair:"#7a3416",st:"wild"},{n:"Fern",how:{},skin:"#efb48c",hair:"#d2601f",st:"braid"},{n:"Zuri",how:{a:120},skin:"#7d4a2c",hair:"#2b1a14",st:"afro"},{n:"Kai",how:{a:180},skin:"#c08552",hair:"#1f1a18",st:"knot"},{n:"Luna",how:{a:300},skin:"#f0c3a0",hair:"#8f5bea",st:"buns"},{n:"Grandpa Flint",how:{s:6},skin:"#d9a07c",hair:"#eceae4",st:"beard"},{n:"Bao",how:{r:7},skin:"#f3efe6",hair:"#1c1b1e",st:"panda"},{n:"Bolt",how:{s:18},skin:"#aeb9c6",hair:"#3a4250",st:"robot"},{n:"Dallas",how:{a:250},skin:"#e0a478",hair:"#c98a3a",st:"cowboy"},{n:"Rosa",how:{a:450},skin:"#b87850",hair:"#2f1d17",st:"crown"},{n:"Mochi",how:{a:600},skin:"#f2a65a",hair:"#d97f33",st:"cat"},{n:"Hopper",how:{c:0},skin:"#6fc044",hair:"#4f9a34",st:"frog"},{n:"Freya",how:{r:12},skin:"#f2c9a8",hair:"#f0c85a",st:"twins"},{n:"Waddles",how:{r:9},skin:"#23262f",hair:"#f6f4ee",st:"penguin"},{n:"Frost",how:{r:15},skin:"#e6eef6",hair:"#7f97b5",st:"yeti"},{n:"Bones",how:{r:16},skin:"#f4f0e2",hair:"#1b1b22",st:"skull"},{n:"Zib",how:{r:17},skin:"#7fe05a",hair:"#4fae3a",st:"alien"},{n:"Little Rex",how:{c:7},skin:"#8a9a4a",hair:"#5d6a30",st:"rex"}],t0=[{n:"Cave furs",how:{e:0},c:"#c79a5c",d:"#4b3322",sk:1,gl:["#5f9a37","#8cc24f"]},{n:"Hunter",how:{e:1},c:"#8f7560",d:"#4a3527",sk:1,boot:1,hat:1,gl:["#a37a55","#7d5a3d"]},{n:"Raider",how:{e:2},c:"#4a5a6b",d:"#6b3f25",sk:1,boot:1,hat:1,gl:["#f0e6cf","#b8432f"]},{n:"Wetsuit",how:{e:3},c:"#1f7fae",d:"#12202e",leg:1,gl:["#17a2a8","#ffd23f"]},{n:"Space suit",how:{e:4},c:"#e9edf5",d:"#2b2f48",leg:1,arm:1,full:1,gl:["#5b6cff","#7df3ff"]},{n:"Explorer",how:{a:150},c:"#c2a468",d:"#5a3d26",leg:.5,arm:1,boot:1,hat:1,gl:["#c2a468","#7d6a3c"]},{n:"Jockey",how:{r:2},c:"#1fa35c",d:"#1b1b22",leg:1,arm:1,boot:1,hat:1,lc:"#f6f4ee",gl:["#1fa35c","#ffd23f"]},{n:"Pirate",how:{a:350},c:"#a3262f",d:"#1d1a1c",leg:1,arm:1,boot:1,hat:1,sk:1,lc:"#2b2a30",gl:["#1d1a1c","#e8e2d2"]},{n:"Superhero",how:{s:10},c:"#2f55d8",d:"#e23a34",leg:1,arm:1,boot:1,gl:["#e23a34","#ffd23f"]},{n:"Dino suit",how:{r:3},c:"#5fae3c",d:"#3f7a2a",leg:1,arm:1,full:1,gl:["#5fae3c","#ffb02e"]},{n:"Firefighter",how:{r:14},c:"#2b2f3a",d:"#1b1c22",leg:1,arm:1,boot:1,hat:1,gl:["#d8322e","#ffd23f"]},{n:"Knight",how:{c:5},c:"#aab4c0",d:"#6d7684",leg:1,arm:1,boot:1,hat:1,sk:1,gl:["#2f55d8","#e8b63a"]}],n0=[{n:"Tree slice",how:{e:0}},{n:"Log board",how:{e:1}},{n:"Shield",how:{e:2}},{n:"Surfboard",how:{e:3}},{n:"Hover board",how:{e:4},w:"#5ff5ff"},{n:"Pizza",how:{a:200},w:"#ffb84a"},{n:"Shark",how:{a:300},w:"#6fc4ff"},{n:"Flame",how:{a:400},w:"#ff7a1f"},{n:"Ice board",how:{r:4},w:"#a8ecff"},{n:"Magic carpet",how:{s:14},w:"#d58cff"},{n:"Rainbow",how:{s:24},w:"#ffffff",rb:1},{n:"Lava rock",how:{r:14},w:"#ff5a1a"},{n:"Turtle shell",how:{a:500},w:"#7dff9a"},{n:"Flying saucer",how:{r:17},w:"#ff7ae0"}],Sr={w:e0,f:t0,b:n0},i0=()=>Q.lv.reduce((n,e)=>n+(e||0),0),_b=n=>n.a===void 0&&(n.s===void 0||i0()>=n.s)&&(n.r===void 0||(Q.lv[n.r]||0)>0)&&(n.e===void 0||ds()>=n.e)&&(n.c===void 0||!!Q.ch[n.c]),Er=(n,e)=>e<0||!!Sr[n][e]&&_b(Sr[n][e].how)||Q.own[n].includes(e),nf=n=>Q.look[n]>=0&&Er(n,Q.look[n])?Q.look[n]:n==="w"?0:-1,Vf=(n={w:nf("w"),f:nf("f"),b:nf("b")})=>{let e=[n.w,n.f<0?ds():n.f,n.b<0?ds():n.b];if(zi?.k===e.join())return;zi&&(_r.remove(zi.root),Mf(zi.root)),zi=s0(...e),_r.add(zi.root);let t=n0[e[2]],i=Of.uniforms;i.wk.value=t.w?1:0,i.rb.value=t.rb||0,t.w&&i.wc.value.set(t.w)},Mf=n=>n.traverse(e=>{if(e.isMesh){e.geometry.userData.keep||e.geometry.dispose(),e.skeleton&&e.skeleton.dispose();let t=e.material;for(let i of Array.isArray(t)?t:[t])i.map&&i.map!==Sn&&!Object.values(Ia).includes(i.map)&&i.map.dispose(),i.dispose()}}),sf={},mr=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0));function im(n,e="",t){let i=n+e+(t||"");if(sf[i])return sf[i];let s=window.PEOPLE[n],r=new wt,o=new Int16Array(mr(s.p).buffer),a=o.length/3,l=new Float32Array(o.length),c=s.s/32767;for(let f=0;f<a;f++){let d=o[f*3]*c,p=o[f*3+1]*c,x=o[f*3+2]*c,g=Ie(d),m=(v,_)=>tn(-(((p-v)/_)**2));s.b&&g<.27&&(e==="f"&&(d*=1-.13*m(1.27,.1)+.05*m(1,.1),x<0&&(x-=.026*m(1.475,.055)*tn(-(((g-.072)/.05)**2)))),e==="o"&&(x-=x<0?.055*m(1.25,.13)*(1-g*3):0,d*=1+.1*m(1.23,.12))),l[f*3]=d,l[f*3+1]=p,l[f*3+2]=x}r.setAttribute("position",new yt(l,3)),r.setAttribute("normal",new yt(new Int8Array(mr(s.r).buffer),3,!0));let h=new Float32Array(a*3);if(s.c){let f=mr(s.c),d=!!s.e;for(let p=0;p<h.length;p++){let x=(f[p]/255)**2.2*1.3;h[p]=d?x**2.2:x}}else{let f=mr(s.a);for(let d=0;d<a;d++)h[d*3]=h[d*3+1]=h[d*3+2]=f[d]/255}if(r.setAttribute("color",new yt(h,3)),s.b){let f=mr(s.b),d=mr(s.w),p=new Uint8Array(a*4),x=new Uint8Array(a*4);for(let g=0;g<a;g++)p[g*4]=f[g*3],p[g*4+1]=f[g*3+1],p[g*4+2]=f[g*3+2],x[g*4+1]=d[g*2],x[g*4+2]=d[g*2+1],x[g*4]=255-d[g*2]-d[g*2+1];r.setAttribute("skinIndex",new yt(p,4)),r.setAttribute("skinWeight",new yt(x,4,!0))}let u=new Uint16Array(mr(s.i).buffer);if(t){let f=t.split(","),d=p=>{let x=Ie(l[p*3]),g=l[p*3+1];return f.some(m=>bb[m](x,g))};u=Uint16Array.from((function*(){for(let p=0;p<u.length;p+=3)d(u[p])&&d(u[p+1])&&d(u[p+2])||(yield u[p],yield u[p+1],yield u[p+2])})())}return r.setIndex(new yt(u,1)),r.userData.keep=1,sf[i]=r}var bb={tunic:(n,e)=>n<.16&&e>.92&&e<1.58,shirt:(n,e)=>e>1.05&&e<1.655&&n<.64,pants:(n,e)=>n<.3&&e>.15&&e<1.1,shorts:(n,e)=>n<.3&&e>.67&&e<1.1,boots:(n,e)=>n<.3&&e<.385,coat:(n,e)=>n>.2&&n<.64&&e>1.05,suit:(n,e)=>e<1.69,armor:(n,e)=>e<1.64},yn=(()=>{let n=new no,e=new At({side:Mn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=mix(vec3(.16,.17,.12),vec3(.85,.9,.95),smoothstep(-.12,.10,n.y));c=mix(c,vec3(.42,.6,.95),smoothstep(.1,.8,n.y));c+=vec3(9.,7.6,5.6)*smoothstep(.965,.99,dot(n,normalize(vec3(-.5,.65,-.5))));gl_FragColor=vec4(c,1.);}"});n.add(new Se(new Ke(10,24,16),e));let t=new to(Qt),i=t.fromScene(n,.03).texture;return t.dispose(),i})();function oa(n){let e=new wi({color:n.c||"#fff",vertexColors:!0,roughness:n.r??.6,metalness:n.m||0,envMap:yn,envMapIntensity:n.e??.55,side:n.ds?$t:Di}),t=n.wind;return e.onBeforeCompile=i=>{Object.assign(i.uniforms,{N:Me.N,uHor:Me.hor,uD:{value:Ze(n.d||"#222")},uE:{value:Ze(n.x||"#fff")},uWind:wf,uT:Me.t}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`+(t?"attribute float sw;uniform vec4 uWind;uniform float uT;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`+(t?"{float q=sw*sw;transformed+=uWind.xyz*q+vec3(sin(uT*9.+position.y*30.+position.x*22.),cos(uT*11.+position.x*31.)*.6,sin(uT*8.+position.y*24.))*uWind.w*q;}":"")),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D N;uniform vec3 uHor,uD,uE;float gR,gM,gH,gG;
float tx(vec2 q){return texture2D(N,q).r;}
float ln(float a,float w){return 1.-smoothstep(w*.5,w,abs(a));}`).replace("#include <color_fragment>",`#include <color_fragment>
 vec3 p=vP;float ax=abs(p.x);vec3 c=diffuseColor.rgb;gR=0.;gM=0.;gG=0.;vec2 q=vec2(p.x+p.z*.7,p.y+p.z*.3);gH=${n.h||"tx(q*9.)*.5+tx(q*23.)*.5"};
 ${n.pat||""}
 diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+gR"+(n.wet?"-.28*smoothstep(.55,.1,p.y)":"")+",.06,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=clamp(metalness+gM,0.,1.);").replace("#include <normal_fragment_maps>",`{vec2 dh=vec2(dFdx(gH),dFdy(gH))*${(n.b??.006).toFixed(4)};vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float nv=1.-max(dot(normalize(vViewPosition),normal),0.);totalEmissiveRadiance+=diffuseColor.rgb*(uHor*pow(nv,3.)*.55${n.sss?"+vec3(.045,.012,.007)+vec3(.07,.018,.010)*nv":""})+uE*gG;}`)},e.customProgramCacheKey=()=>"p"+JSON.stringify([n.pat,n.h,n.b,n.wet,n.sss,t]),e}var wf={value:new Dt(0,0,0,0)},un={hip:N(.1,1.07,0),kne:N(.105,.57,-.012),ank:N(.105,.09,.012),toe:N(.112,.03,-.17),sho:N(.185,1.605,.012),elb:N(.452,1.5,.022),wri:N(.7,1.4,.004),fin:N(.86,1.335,-.01)},sm=n=>N(-n.x,n.y,n.z),Jl={u:un.sho.distanceTo(un.elb),f:un.elb.distanceTo(un.wri),t:un.hip.distanceTo(un.kne),s:un.kne.distanceTo(un.ank)},rm=N(0,0,0),gr=N(0,0,0),fo=N(0,0,0),rf=N(0,0,1),om=N(0,0,-1);function hi(n,e,t,i){return gr.subVectors(t,e).normalize(),fo.copy(i).addScaledVector(gr,-i.dot(gr)),fo.lengthSq()<1e-5&&fo.set(.01,.02,1).addScaledVector(gr,-gr.z),fo.normalize(),rm.crossVectors(gr,fo),n.makeBasis(rm,gr,fo).setPosition(e)}var lc=(()=>{let n=()=>new it,e=[n().makeTranslation(0,1.07,0),n().makeTranslation(0,1.25,0),n().makeTranslation(0,1.7,.012)];for(let t of[1,-1]){let i=s=>t>0?s:sm(s);e.push(hi(n(),i(un.sho),i(un.elb),rf),hi(n(),i(un.elb),i(un.wri),rf),hi(n(),i(un.wri),i(un.fin),rf))}for(let t of[1,-1]){let i=s=>t>0?s:sm(s);e.push(hi(n(),i(un.hip),i(un.kne),om),hi(n(),i(un.kne),i(un.ank),om),hi(n(),i(un.ank),i(un.toe),Gf))}return e.map(t=>t.clone().invert())})(),In=N(0,.0385,.0085),Ln=N(.079,.084,.103),Mb=N(0,-.36,.01),wb=N(.135,.205,.088);function gc(n){let e=nn(n.seed||7),t=[],i=[],s=[],r=[],o=[],a=[],l=n.seg||6,c=N(0,0,0),h=N(0,0,0),u=N(0,0,0),f=N(0,0,0),d=N(0,0,0),p=(g,m,v)=>{f.set((c.x-g.x)/m.x,(c.y-g.y)/m.y,(c.z-g.z)/m.z);let _=f.length();if(_<v&&_>1e-4){let y=v/_;return c.set(g.x+f.x*y*m.x,g.y+f.y*y*m.y,g.z+f.z*y*m.z),1}return 0};for(let g=0,m=0;g<n.n*6&&m<n.n;g++){if(n.root){if(!n.root(c,u,e))continue}else{let C=e()*2*Z,w=1-e()*(n.low||1.5);if(u.set(ni(Ye(0,1-w*w))*Ee(C),w,ni(Ye(0,1-w*w))*O(C)),u.z<-.18-.34*u.x*u.x&&u.y<(n.line??.5)-.3*Ie(u.x)||u.z<.22&&u.y<-.05&&Ie(u.x)>.5||n.hat&&u.y>.22)continue;c.set(In.x+u.x*Ln.x,In.y+u.y*Ln.y,In.z+u.z*Ln.z)}m++;let v=n.to&&n.to(u),_=v?c.distanceTo(v)*(1+e()*.12):n.len*(.72+e()*.5)*(n.len2?n.len2(u):1),y=n.w*(.7+e()*.6),L=.62+e()*.5,R=e()*6;if(h.copy(u).multiplyScalar(n.lift),n.comb){let C=n.comb(u,c,e);h.add(C)}h.x+=(e()-.5)*n.mess,h.y+=(e()-.5)*n.mess,h.z+=(e()-.5)*n.mess,h.normalize(),v&&h.subVectors(v,c).normalize();let I=t.length/3;for(let C=0;C<=l;C++){let w=C/l;f.set((c.x-In.x)/Ln.x,(c.y-In.y)/Ln.y,(c.z-In.z)/Ln.z).normalize(),d.crossVectors(h,f).normalize();let b=y*(1-w*w*.88)*(C?1:.8),P=n.curl?O(w*n.turns*6.28+R)*n.curl*w:0,V=n.curl?Ee(w*n.turns*6.28+R)*n.curl*w:0,B=c.x+d.x*P+f.x*V,k=c.y+d.y*P+f.y*V,J=c.z+d.z*P+f.z*V;for(let U of[-1,0,1]){t.push(B+d.x*b*U+f.x*(U?0:b*.55),k+d.y*b*U+f.y*(U?0:b*.55),J+d.z*b*U+f.z*(U?0:b*.55)),i.push(f.x+d.x*U*.75,f.y+d.y*U*.75,f.z+d.z*U*.75);let X=L*(.45+.65*w)*(U?.82:1.08);s.push(X,X,X),r.push((U+1)*.18+R,w*_*7+R),o.push(w*(n.sway??1)*_*2.4)}if(C<l){let U=I+C*3;a.push(U,U+3,U+1,U+1,U+3,U+4,U+1,U+4,U+2,U+2,U+4,U+5)}if(v){h.subVectors(v,c).normalize(),c.addScaledVector(h,rt(_/l,c.distanceTo(v))),f.set((c.x-In.x)/Ln.x,(c.y-In.y)/Ln.y,(c.z-In.z)/Ln.z).normalize();let U=1.035+.05*L+.06*O(w*Z);w<.75&&c.set(In.x+f.x*U*Ln.x,In.y+f.y*U*Ln.y,In.z+f.z*U*Ln.z);continue}n.part&&(h.x*=.8,h.z*=.86),h.y-=n.g/l,h.normalize(),c.addScaledVector(h,_/l),n.part&&c.z<.004&&c.y<.055&&(c.z=Ye(c.z,-.03),Ie(c.x)<.083&&(c.x=c.x<0?-.083:.083)),p(In,Ln,1.05+.05*L+(n.vol||0)*(1-w*.5))&&h.addScaledVector(f.normalize(),.12),c.y<-.12&&p(Mb,wb,1.04+.05*L)}}let x=new wt;return x.setAttribute("position",new Qe(t,3)),x.setAttribute("normal",new Qe(i,3)),x.setAttribute("color",new Qe(s,3)),x.setAttribute("uv",new Qe(r,2)),x.setAttribute("sw",new Qe(o,1)),x.setIndex(a),x.normalizeNormals(),x}function am(n,e){let t=[];for(let i=0;i<3;i++){let s=i*2.094,r=[];for(let h=0;h<=30;h++){let u=h/30,f=1-u*.55;r.push(N(O(u*n*62+s)*e*.72*f,-u*n,O((u*n*62+s)*2)*e*.42*f))}let o=Bt(r,h=>e*.66*(1-h*.5),44,7,"#fff",0),a=o.attributes.color,l=o.attributes.position,c=[];for(let h=0;h<a.count;h++){let u=.7+.4*Ie(O(l.getY(h)*190+s));a.setXYZ(h,u,u,u),c.push(0)}o.setAttribute("sw",new Qe(c,1)),o.deleteAttribute("ms"),t.push(o)}return ti(t)}var Sb={};var Sf={wild:{n:640,len:.088,w:.0068,lift:.34,g:.75,mess:.42,comb:n=>N(n.x*.55,.1+n.y*.2,.62),line:.44,sway:.7,vol:.1},braid:{n:560,len:.1,w:.0058,lift:.1,g:0,mess:.1,to:n=>N(0,-.012,.114),line:.44,sway:.05,seg:8},afro:{n:900,len:.078,w:.0055,lift:1.5,g:-.05,mess:.7,curl:.011,turns:2.6,line:.38,sway:.25,seg:7,low:1.7},knot:{n:560,len:.1,w:.0058,lift:.1,g:0,mess:.1,to:n=>N(0,.112,.052),line:.44,sway:.05,seg:8},buns:{n:560,len:.1,w:.0058,lift:.1,g:0,mess:.1,to:n=>N(n.x>0?.066:-.066,.106,.022),line:.44,sway:.05,seg:8},beard:{n:330,len:.055,w:.0075,lift:.2,g:.6,mess:.4,comb:n=>N(n.x*.3,-.2,.9),line:.86,sway:.4,low:1.6},cowboy:{n:620,len:.27,w:.0078,lift:.12,g:1.9,mess:.16,part:1,comb:n=>N((n.x<0?-1:1)*(n.z<.1?1:.25+Ie(n.x)*.5),-.25,.3+n.z*.6),line:.44,seg:12,curl:.005,turns:1.3,sway:.36,low:1.62},crown:{n:680,len:.33,w:.0078,lift:.14,g:1.9,mess:.16,part:1,comb:n=>N((n.x<0?-1:1)*(n.z<.1?1:.25+Ie(n.x)*.5),-.25,.3+n.z*.6),line:.44,seg:15,curl:.009,turns:2.6,sway:.33,vol:.05,low:1.62},twins:{n:560,len:.1,w:.0058,lift:.1,g:0,mess:.1,to:n=>N(n.x>0?.079:-.079,-.026,.03),line:.44,sway:.05,seg:8}},Eb=(n,e)=>Sb[n+e]??=(()=>{let t=gc({...Sf[n],hat:e});return t.userData.keep=1,t})();function s0(n,e,t){let i=e0[n],s=t0[e],r=new pt,o={root:r,k:[n,e,t].join()},a=(D,A,W,S,ae=r)=>{let ee=new Se(D,A);return W&&ee.position.set(...W),S&&ee.scale.set(...S),ae.add(ee),ee},l=i.st,c=l==="robot",h=["braid","afro","buns","cowboy","crown","twins"].includes(l),u=l==="beard",f={panda:"panda",cat:"cat",frog:"frog",penguin:"penguin",yeti:"yeti",skull:"skull",alien:"alien",rex:"rex"}[l],d=h?"f":u?"o":"",p=D=>{let A=Ze(D),W={};return A.getHSL(W),A.setHSL(W.h,W.s*.74,W.l*.94)},x=new Wn({color:Ze("#5ff5ff").multiplyScalar(2.2)}),g=Pe("#d9a83a",.28,{metalness:.9,envMap:yn}),m=Pe(s.d,.7,{bumpMap:Sn,bumpScale:.6}),v=Pe("#f6f2e8",.55),_=Pe(s.c,.8,{bumpMap:Sn,bumpScale:.8}),y=oa({c:i.hair,r:.46,e:.35,wind:1,ds:1,b:.003,h:"tx(vec2(p.x*42.+p.z*37.,p.y*3.))"}),L=["panda","cat","yeti","penguin"].includes(l);o.bn=lc.map(()=>{let D=new Yo;return D.matrixAutoUpdate=!1,r.add(D),D}),o.sk=new Cl(o.bn,lc);let R=(D,A,W)=>{let S=new Rl(im(D,d,W),A);return S.frustumCulled=!1,S.bind(o.sk,new it),r.add(S),S},I="c*=1.-.35*ln(ax-.17,.006)*step(1.1,p.y);",C={3:"{float a=smoothstep(.1,.2,ax);float on=step(.70,p.y)*step(p.y,1.68)*step(ax,.665);float leg=step(.16,p.y)*step(p.y,.72);on=max(on,leg);vec3 s=uD;float side=step(.07,abs(ax-.0))*step(ax,.125)*step(1.12,p.y)*step(p.y,1.6);s=mix(s,uE,step(1.42+ax*.5,p.y)*step(ax,.2)+step(.2,ax)*step(ax,.44));s=mix(s,vec3(.95,.72,.08),max(ln(p.y-1.42-ax*.5,.011)*step(ax,.2),ln(ax-.44,.011)*step(1.,p.y)));s*=1.-.5*max(ln(ax-.105,.004)*step(p.y,1.4)*step(1.1,p.y),ln(p.y-1.08,.004)*step(ax,.2));c=mix(c,s*vAO,on);gR=on*-.05;gH=mix(gH,tx(q*8.)*.3,on);}",7:"{float on=step(1.02,p.y)*step(p.y,1.66)*step(ax,.24);c=mix(c,vec3(.86,.82,.72)*(.75+.35*tx(vec2(p.x*7.,p.y*1.5)))*vAO,on);gR=on*.25;gH=mix(gH,tx(q*8.)*.4,on);}",8:"{float on=step(p.y,1.67)*step(ax,.68);vec3 s=uD;float tr=step(p.y,1.10+ax*.25)*step(.86-ax*1.1,p.y-.10+ax*.6)*step(ax,.2);s=mix(s,uE,step(.96,p.y)*step(p.y,1.115)*step(ax,.2));vec2 e=vec2(ax,p.y-1.50);float sh=step(e.y,.055)*step(ax*1.35-.085,e.y);if(p.z<0.){s=mix(s,vec3(.95,.74,.1),sh);vec2 k=vec2(ax*1.35,e.y);s=mix(s,uE,step(k.y,.042)*step(k.x-.062,k.y)*step(ax,.055));}s=mix(s,vec3(.95,.74,.1),ln(p.y-1.115,.016)*step(ax,.2));c=mix(c,s*vAO,on);gR=-.12*on;gH=mix(gH,tx(q*8.)*.3,on);}"},w=c?i.skin:{panda:"#1d1b1d",cat:"#cf7a34",frog:"#5f9a35",penguin:"#1a1d25",yeti:"#dfe7ef",skull:"#d8ccae",alien:"#7fb65c",rex:"#75753f"}[l]||p(i.skin),b=[[["tunic",{pat:"{float n=tx(q*1.7)*.6+tx(q*3.9+.3)*.4;c=mix(c,c*vec3(.30,.24,.2),smoothstep(.56,.60,n));float r=smoothstep(.60,.64,n);c=mix(c,uD,r*.45);c*=.75+.5*tx(vec2(q.x*34.,q.y*7.));gH=tx(vec2(q.x*40.,q.y*8.));}",r:.95,b:.009}]],[["tunic",{pat:"c*=.6+.7*tx(q*2.2);c*=1.-.45*ln(fract(p.x*7.+.5)-.5,.05)*ln(p.x,.03);gH=tx(q*14.)*.6+tx(q*31.)*.4;",r:.85,b:.006}],["boots",{c:"#4a3527",r:.7,b:.005}]],[["tunic",{pat:"c*=.7+.55*tx(q*5.);float b=smoothstep(.012,.0,abs(p.y-1.02));gH=0.+tx(q*9.)*.4;",r:.9,b:.008}],["boots",{c:"#5b3520",r:.6,b:.005}]],[],[["suit",{pat:"{float a=step(.2,ax);c*=.93+.14*tx(q*4.);float gl=smoothstep(.692,.698,ax);c=mix(c,uD,max(gl,smoothstep(.07,.066,p.y)));float bd=max(ln(ax-.40,.012)*step(1.,p.y),ln(p.y-.73,.014)*step(ax,.3));c=mix(c,vec3(.12,.25,.75),bd);c=mix(c,vec3(.72,.75,.8),ln(p.y-1.085,.02)*step(ax,.24));gH=0.+tx(q*8.)*.35;}",r:.72,b:.008}]],[["shirt",{pat:"{c*=.82+.3*tx(q*7.);c*=1.-.4*ln(p.x,.005)*step(p.z,0.);float po=step(abs(ax-.075),.042)*step(abs(p.y-1.42),.045)*step(p.z,0.);float pe=max(ln(abs(ax-.075)-.042,.004),ln(abs(p.y-1.42)-.045,.004))*step(abs(ax-.075),.045)*step(abs(p.y-1.42),.048)*step(p.z,0.);c*=1.+.06*po;c*=1.-.45*pe;gH=0.+tx(q*12.)*.4;}",r:.92,b:.007}],["shorts",{c:"#8d7747",pat:"c*=.8+.3*tx(q*7.);c*=1.-.35*ln(ax-.19,.006);gH=0.+tx(q*12.)*.4;",r:.92,b:.007}],["boots",{c:"#5a3a22",r:.62,b:.005}]],[["shirt",{pat:"{vec2 e=vec2(p.x*7.+(p.z<0.?.0:.5),p.y*5.);vec2 k=abs(fract(e+vec2(0.,floor(e.x)*.5))-.5);float di=step(k.x+k.y,.40);if(ax<.2)c=mix(c,vec3(.95,.74,.12)*vAO,di);else c=mix(c,vec3(.95,.74,.12)*vAO,step(.5,fract(ax*6.)));gH=tx(q*10.)*.5;}",r:.38,b:.006}],["pants",{c:"#e9e6dc",r:.6,b:.006}],["boots",{c:"#15151a",r:.22,b:.004,pat:"c=mix(c,vec3(.36,.18,.08),smoothstep(.355,.36,p.y));"}]],[["coat",{pat:"{c*=.75+.4*tx(q*4.);float ed=max(ln(p.y-.625,.016),max(smoothstep(.575,.58,ax)*smoothstep(.655,.60,ax)*0.,ln(ax-.60,.012)*step(1.,p.y)));float fr=p.z<0.?ln(ax-(.02+.10*clamp((1.2-p.y)/.6,0.,1.)+.035*clamp((p.y-1.45)/.25,0.,1.))-.016,.012):0.;float g=max(ed,fr);c=mix(c,vec3(.83,.6,.2)*vAO,g);gM=g*.6;gR=-.45*g;gH=tx(q*16.)*.5+tx(q*37.)*.5;}",r:.88,b:.005}],["pants",{c:"#2b2a30",r:.85}],["boots",{c:"#17120f",r:.32,b:.004}]],[["boots",{c:"#d8302a",r:.35,b:.004}]],[["suit",{pat:"{float n=tx(q*5.);c*=.62+.7*n;float be=p.z<0.?smoothstep(.115,.10,ax)*step(.95,p.y)*step(p.y,1.66):0.;c=mix(c,vec3(.78,.72,.42)*(.8+.3*sin(p.y*170.)*.3),be);float s=smoothstep(.60,.64,tx(q*2.6+.4));c=mix(c,c*.5,s*(1.-be));vec2 v=q*62.;gH=length(fract(v+vec2(step(1.,mod(v.y,2.))*.5,0.))-.5)*-.9;}",r:.62,b:.0035}]],[["shirt",{c:"#3a3026",pat:"{float b=max(ln(p.y-1.16,.030)*step(ax,.24),max(ln(p.y-1.44,.026)*step(ax,.2),ln(ax-.60,.030)*step(1.2,p.y)));c=mix(c,vec3(.80,.92,.12),step(.02,b));c=mix(c,vec3(.86,.88,.9),step(.62,b));gG=step(.62,b)*.16;gR=-.4*step(.62,b);gH=0.+tx(q*10.)*.4;c*=.8+.3*tx(q*6.);}",r:.9,b:.008}],["pants",{c:"#3a3026",pat:"{float b=ln(p.y-.36,.030);c=mix(c,vec3(.80,.92,.12),step(.02,b));c=mix(c,vec3(.86,.88,.9),step(.62,b));gG=step(.62,b)*.16;}",r:.9}],["boots",{c:"#15151a",r:.4,b:.006,pat:"c=mix(c,vec3(.85,.65,.1),smoothstep(.40,.405,p.y));"}]],[["armor",{r:.24,m:.95,e:1.15,pat:"{c*=.62+.5*tx(q*3.)*tx(q*11.)*2.;float cl=step(ax,.10+.0*p.y)*step(.88,p.y)*step(p.y,1.60)*step(p.z,.02);vec3 s=mix(uE,vec3(.86,.66,.2),max(ln(ax-.095,.012),max(ln(p.x,.022)*step(1.26,p.y)*step(p.y,1.52),ln(p.y-1.42,.022)*step(ax,.07))));c=mix(c,s*vAO,cl);gM=-.95*cl;gR=.6*cl+.22*tx(q*2.);gH=tx(q*8.)*.3;}",b:.005}]]][e],P=b.map(D=>D[0]).join();for(let[D,A]of b)R(D,oa({c:D==="boots"||A.c?A.c||s.d:s.c,d:s.d,x:e===11?"#2f55d8":"#fff",wet:1,...A,pat:A.pat?.replaceAll("vAO","vColor.r")}));let V="c*=.55+.85*tx(vec2(q.x*26.,q.y*5.));gH=tx(vec2(q.x*30.,q.y*6.));",B=(c?"{float l=max(max(ln(fract(p.y*5.)-.5,.03),ln(ax-.105,.004)*step(1.,p.y)),ln(ax-.45,.012));c*=1.-.7*l;gR=.3*l;}":l==="skull"?"{c*=.8+.35*tx(q*6.);float r=step(1.18,p.y)*step(p.y,1.58)*step(ax,.17);c*=1.-.75*r*smoothstep(.1,.5,sin(p.y*150.+ax*20.));}":l==="panda"?"c=mix(c,vec3(.86,.83,.76),smoothstep(.98,1.03,p.y)*smoothstep(1.46,1.38,p.y)*step(ax,.2));"+V:L?(l==="penguin"?"c=mix(c,vec3(.9,.88,.83),p.z<0.?smoothstep(.125,.095,ax)*step(.6,p.y)*smoothstep(1.66,1.5,p.y):0.);":l==="cat"?"c*=1.-.5*smoothstep(.55,.9,sin(p.y*46.+ax*30.+3.*tx(q*2.)));":"")+V:l==="rex"||l==="frog"?`{c*=.7+.6*tx(q*4.);c=mix(c,vec3(.72,.68,.42),p.z<0.?smoothstep(.12,.06,ax)*step(.9,p.y)*smoothstep(1.66,1.5,p.y):0.);vec2 v=q*70.;gH=length(fract(v+vec2(step(1.,mod(v.y,2.))*.5,0.))-.5)*-${l==="rex"?".9":".15"};}`:"c*=.90+.18*tx(q*3.);c=mix(c,c*vec3(1.08,.86,.80),smoothstep(.62,.66,ax)*.5+smoothstep(.1,.04,p.y)*.4);")+(C[e]||"");R("body",oa({c:w,d:e===3?"#14202c":s.c,x:e===3?s.c:s.d,r:c?.3:L?.92:.52,m:c?.8:0,e:c?1.1:.5,sss:!c&&!L&&l!=="skull",wet:1,b:L?.004:l==="rex"?.0025:.0012,pat:B.replaceAll("vAO","vColor.r")}),P);for(let D of["pel","chest"])o[D]=new pt,o[D].matrixAutoUpdate=!1,r.add(o[D]);o.head=new pt,r.add(o.head);let k=o.head,J=1.32,U=new pt;U.scale.setScalar(J),k.add(U);let X=new pt;X.position.set(0,.036,.016),X.scale.setScalar(e===4?.43:e===9?.345:.315),k.add(X);let q=!!s.hat,re=e===4;if(c){let D=Pe(i.skin,.25,{metalness:.85,envMap:yn}),A=Pe("#2b3340",.4,{metalness:.6,envMap:yn});a(new Xn(.082,.03,10,28),D,[0,.015,0],[1,1,1.05],U),a(new xn(.125,.05,.03),A,[0,.02,-.078],null,U);for(let W of[-1,1])a(new Ke(.0145,16,12),x,[W*.032,.02,-.088],null,U),a(new jt(.024,.024,.02,20).rotateZ(Z/2),A,[W*.086,.01,0],null,U);for(let W=0;W<5;W++)a(new xn(.006,.022,.008),A,[(W-2)*.013,-.045,-.083],null,U);a(new jt(.04,.048,.12,20),A,[0,-.1,.02],null,U),!re&&!q&&(a(new jt(.004,.004,.07,8),A,[0,.14,0],null,U),a(new Ke(.012,12,10),x,[0,.18,0],null,U))}else{a(im(f||(u?"ho":h?"hf":"hm")),oa(f?{c:"#fff",r:L?.9:l==="alien"||l==="frog"?.3:.55,sss:!L&&l!=="skull",b:L?.0025:6e-4,h:L?"tx(vec2((p.x+p.z)*60.,p.y*13.))":"tx(q*40.)",pat:L?"c*=.62+.7*tx(vec2((p.x+p.z)*52.,p.y*11.));":"c*=.85+.3*tx(q*14.);"}:{c:p(i.skin),r:.47,sss:1,b:5e-4,h:"tx(q*34.)*.6+tx(q*70.)*.4",pat:"c*=.93+.13*tx(q*9.);"+(u||l==="wild"||l==="knot"?"c*=mix(vec3(1.),vec3(.80,.78,.80),smoothstep(-.02,-.05,p.y)*step(-.12,p.y)*smoothstep(.02,-.02,p.z)*.35);":"")}),null,null,U);let A=f?window.PEOPLE[f].e:[[.0305,.004,-.0705,.0122,6]];for(let[W,S,ae,ee,ge]of A)for(let he of[-1,1]){let ve=a(new Ke(ee,20,16),Pe("#fff",.06,{map:Rb(ge===6?{wild:"#6a4326",braid:"#4f7f4a",afro:"#4a2a18",knot:"#3c2415",buns:"#6a5fb0",beard:"#5a7fa0",cowboy:"#4a86b0",crown:"#3f2414",twins:"#4a8ac0"}[l]||"#5a3a22":["#3a1f10","#b8c43a","#e0a020","#4a8ad8","#050507","#e08a1a"][ge],ge),envMap:yn,envMapIntensity:1.1}),[W*he,S,ae],null,U);ve.rotation.set(0,Z+(ge===2||ge===5?-he*.8:ge===4?-he*.35:-he*.03),0),ge===4&&ve.scale.set(1.25,.8,1)}if(!f){let W=[];for(let ae of[-1,1])W.push(Bt([N(ae*.0125,.0262,-.0938),N(ae*.027,.0325,-.0915),N(ae*.041,.032,-.0842),N(ae*.0545,.024,-.0675)],ee=>(h?.0024:.0034)*(1-Ie(ee-.35)*.95),12,6,"#fff",0));let S=ti(W);if(S.deleteAttribute("ms"),a(S,Pe(Ze(i.hair).multiplyScalar(.7),.8,{bumpMap:Sn}),null,null,U),h){let ae=[];for(let ge of[-1,1])ae.push(Bt([N(ge*.0175,.0075,-.0805),N(ge*.0265,.0122,-.0838),N(ge*.0365,.0118,-.0818),N(ge*.0465,.0055,-.0725)],he=>.0011,8,5,"#fff",0));let ee=ti(ae);ee.deleteAttribute("ms"),a(ee,Pe("#120c0a",.6),null,null,U)}}if(Sf[l]&&!s.full){let W=new Ke(1,84,60),S=W.attributes.position,ae=W.index.array,ee=[],ge=Sf[l].line,he=ve=>{let xe=S.getX(ve),T=S.getY(ve),M=S.getZ(ve);return!(M<-.18-.34*xe*xe&&T<ge+.1+.03*O(xe*31+O(xe*13)*3)-.3*Ie(xe)||M<.22&&T<-.02&&Ie(xe)>.5||T<-.42||q&&T>.55)};for(let ve=0;ve<ae.length;ve+=3)he(ae[ve])&&he(ae[ve+1])&&he(ae[ve+2])&&ee.push(ae[ve],ae[ve+1],ae[ve+2]);W.setIndex(ee),l!=="beard"&&a(W,Pe(Ze(i.hair).multiplyScalar(.45),.95),[In.x,In.y,In.z],[Ln.x*1.012,Ln.y*1.012,Ln.z*1.012],U);{let ve=a(Eb(l,q||l==="cowboy"),y,null,null,U);Wt&&ve.layers.set(1)}if(l==="knot"&&!q&&a(of(.034),y,[0,.118,.05],null,U),l==="buns")for(let ve of[-1,1])q||a(of(.038),y,[ve*.068,.108,.02],null,U);if(l==="braid"&&(o.braid=new pt,o.braid.position.set(0,-.012,.112),U.add(o.braid),a(am(.36,.021),y,null,null,o.braid),a(new vn(.012,.0045,8,16).rotateX(Z/2),Pe("#2f9c92",.5),[0,-.345,0],null,o.braid)),l==="twins"&&(o.tw=[-1,1].map(ve=>{let xe=new pt;return xe.position.set(ve*.079,-.03,.03),U.add(xe),a(am(.3,.018),y,null,null,xe),a(new vn(.0105,.004,8,16).rotateX(Z/2),Pe("#c23a52",.5),[0,-.288,0],null,xe),xe})),l==="wild"&&e===0){let ve=Pe("#e9dcc0",.4,{envMap:yn});a(new Xn(.0055,.13,6,12),ve,[0,.112,.045],null,U).rotation.z=Z/2-.25;for(let xe of[-1,1])for(let T of[-1,1])a(new Ke(.0095,12,10),ve,[xe*.066,.112+xe*.017+T*.0075,.045],null,U);a(of(.03),y,[0,.118,.052],null,U)}if(l==="afro"&&!q&&a(new vn(.094,.0085,10,40).rotateX(Z/2-.3),Pe("#d9822a",.75,{bumpMap:Sn}),[0,.064,.004],[.9,1,1.12],U),l==="beard"&&a(Tb(),y,null,null,U),l==="cowboy"&&!q){let ve=Pe("#6f4526",.8,{bumpMap:Sn,bumpScale:.7}),xe=new Ns([[0,.62],[.2,.6],[.33,.5],[.375,.3],[.39,.17],[.42,.155],[.6,.17],[.735,.205],[.745,.19],[.6,.15],[.4,.13]].map(M=>new fe(...M)),44),T=xe.attributes.position;for(let M=0;M<T.count;M++){let $=T.getX(M),ie=T.getY(M),ue=T.getZ(M),se=Math.hypot($,ue);se>.42?T.setY(M,ie+($/.74)**2*.2-(ue<0?.05*(se-.42):0)):ie>.4&&T.setY(M,ie-.12*tn(-(($/.11)**2))*(ie-.3)*3)}xe.computeVertexNormals(),a(xe,ve,[0,-.02,.02],[1,.95,1.14],X),a(new jt(.386,.4,.06,40,1,!0),Pe("#2a1a12",.5),[0,.165,.02],[1,1,1.14],X)}if(l==="crown"&&!q){let ve=[];for(let T=0;T<9;T++){let M=T/9*6.283,$=new Qn(.018,.042,5);$.translate(O(M)*.074,.033,Ee(M)*.074),ve.push($)}let xe=new jt(.076,.072,.022,44,1,!0);ve.push(xe),a(ti(ve.map(T=>T.toNonIndexed())),Pe("#e0ad38",.2,{metalness:1,envMap:yn,side:$t}),[0,.112,.014],null,U);for(let T=0;T<9;T++){let M=T/9*6.283;a(new Ke(.0055,12,10),Pe(T%2?"#c2184a":"#2a7fd0",.05,{envMap:yn,envMapIntensity:1.6}),[O(M)*.0765,.112,Ee(M)*.0765+.014],null,U)}}}}let ce=(D,A,W=.013,S=.178,ae=.13)=>a(new vn(1,.09,10,48).rotateX(Z/2),A,[0,D,-.002],[S,W*11,ae],o.pel),we=Pe("#4b3120",.55,{bumpMap:Sn,bumpScale:.8,envMap:yn,envMapIntensity:.4});if(e<3&&ce(1.185,we,.012,.166,.122),(e===2||e===7)&&(ce(1.13,we,.016,.186,.138),a(new xn(.055,.045,.012),g,[0,1.13,-.152],null,o.pel)),e===5&&(ce(1.055,we,.012,.19,.14),a(new xn(.04,.034,.01),g,[0,1.055,-.148],null,o.pel)),(e===1||e===2)&&a(Ab(),oa({c:e===1?"#6b4a32":"#8d857a",r:.95,b:.004,ds:1,h:"tx(vec2(p.x*42.,p.y*3.))"}),null,null,o.chest),e===4){let D=Pe("#dfe4ec",.45,{envMap:yn});a(new xn(.3,.42,.14,4,4,4),D,[0,1.42,.215],null,o.chest),a(new jt(.045,.045,.34,20),Pe("#9aa4b2",.3,{metalness:.8,envMap:yn}),[-.08,1.42,.3],null,o.chest),a(new jt(.045,.045,.34,20),Pe("#9aa4b2",.3,{metalness:.8,envMap:yn}),[.08,1.42,.3],null,o.chest),a(new xn(.15,.1,.05),Pe("#2b2f48",.4),[0,1.4,-.165],null,o.chest);for(let A=0;A<3;A++)a(new Ke(.009,10,8),A?Pe(A>1?"#d8322e":"#e8b63a",.2):x,[(A-1)*.04,1.415,-.192],null,o.chest);a(new vn(.115,.017,10,36).rotateX(Z/2),Pe("#9aa4b2",.25,{metalness:.9,envMap:yn}),[0,1.715,0],null,o.chest)}if(e===5){let D=Pe("#6d5a34",.9,{bumpMap:Sn,bumpScale:.7});a(new Xn(.095,.16,8,20),D,[0,1.39,.185],[1.25,1,.85],o.chest),a(new Xn(.038,.21,8,16),Pe("#8a3f2a",.9,{bumpMap:Sn}),[0,1.6,.18],null,o.chest).rotation.z=Z/2;for(let A of[-1,1])a(Bt([N(A*.09,1.3,.12),N(A*.115,1.5,.115),N(A*.1,1.655,.03),N(A*.105,1.55,-.105),N(A*.12,1.36,-.1),N(A*.1,1.29,.09)],()=>.0085,20,6,"#fff",0),we,null,null,o.chest)}if(e===8){let D=new jn(.4,1.1,8,14);o.cape=a(D,Pe("#c22822",.62,{side:$t,bumpMap:Sn,bumpScale:.3}),[0,1.645,.075],null,o.chest);for(let A of[-1,1])a(new Ke(.017,12,10),g,[A*.13,1.64,-.055],null,o.chest)}if(e===9){let D=Bt([N(0,1.08,.08),N(0,.98,.28),N(0,.96,.5),N(0,1.04,.72),N(0,1.16,.88)],A=>.115*(1-A)**1.1+.008,20,16,s.c,0);a(D,Pe(s.c,.7,{bumpMap:Sn}),null,null,o.pel);for(let A=0;A<9;A++)a(new Qn(.028-.001*A,.075,4),Pe("#d9812a",.6),A<5?[0,1.62-A*.095,.135+.012*O(A)]:[0,1.17-(A-5)*.02,.2+(A-5)*.13],[.4,1,1],A<5?o.chest:o.pel).rotation.x=A<5?1.35:.35}if(e===10){a(new Xn(.062,.3,8,20),Pe("#d9b51e",.3,{metalness:.3,envMap:yn}),[0,1.38,.19],null,o.chest),a(new jt(.022,.022,.05,12),Pe("#8a929c",.3,{metalness:.9,envMap:yn}),[0,1.62,.19],null,o.chest);for(let D of[-1,1])a(Bt([N(D*.08,1.28,.13),N(D*.115,1.5,.12),N(D*.1,1.66,.03),N(D*.105,1.55,-.112),N(D*.1,1.32,-.1)],()=>.0095,18,6,"#fff",0),Pe("#15151a",.7),null,null,o.chest)}if(e===1){a(new Ke(.47,24,16,0,6.3,0,1.9),Pe("#7c5a40",1,{bumpMap:Sn,bumpScale:7}),[0,.06,.1],null,X);for(let D of[-1,1])a(new vn(.22,.045,8,14,2),Pe("#f1e6cf",.4),[D*.4,.24,0],null,X).rotation.set(0,D>0?0:Z,.2)}if(e===2){let D=Pe("#a9b3bd",.28,{metalness:.85});a(new Ke(.44,28,16,0,6.3,0,1.45),D,[0,.09,.04],[1,1.05,1],X),a(new vn(.435,.045,8,30).rotateX(Z/2),Pe("#c08a3a",.35,{metalness:.8}),[0,.13,.04],null,X),a(new Qn(.06,.16,10),D,[0,.6,.04],null,X)}if(e===4){let D=Pe("#eef1f6",.3,{envMap:yn}),A=Pe("#8a6420",.06,{metalness:1,envMap:yn,envMapIntensity:1.7});a(new Ke(.46,40,28),D,[0,-.02,.03],[.98,1.02,1.04],X),a(new Ke(.47,40,28,Z*1.13,Z*.74,.92,1.12),A,[0,-.02,.015],[1,1.02,1.06],X);for(let W of[-1,1])a(new jt(.1,.1,.07,24).rotateZ(Z/2),D,[W*.455,-.03,.04],null,X),a(new Ke(.03,12,10),x,[W*.36,.3,-.18],null,X)}if(e===5){let D=Pe("#cdb27a",.9,{bumpMap:Sn,bumpScale:2});a(new Ke(.42,28,14,0,6.3,0,1.5),D,[0,.17,.03],[1,.95,1.05],X),a(new jt(.66,.72,.045,34),D,[0,.19,.03],[1,1,1.1],X),a(new jt(.432,.435,.09,30),m,[0,.25,.03],[1,1,1.05],X)}if(e===6){a(new Ke(.435,28,16,0,6.3,0,1.5),_,[0,.09,.04],[1,1.02,1.05],X);let D=a(new jt(.3,.3,.035,24,1,!1,Z/2,Z),m,[0,.12,-.32],[1.1,1,1],X);D.rotation.x=.12,a(new Ke(.05,10,8),Pe("#ffe04a"),[0,.54,.04],null,X),a(new vn(.42,.035,8,30).rotateX(Z/2-.2),m,[0,.2,-.02],null,X)}if(e===7){let D=new jt(.47,.42,.34,48,4,!0),A=D.attributes.position;for(let S=0;S<A.count;S++){let ae=Math.atan2(A.getX(S),A.getZ(S)),ee=A.getY(S)/.34+.5,ge=1+.5*ee*(.35+.65*Ie(Ee(ae*1.5)));A.setX(S,A.getX(S)*ge),A.setZ(S,A.getZ(S)*ge*.85),A.setY(S,A.getY(S)+.16*ee*Ie(O(ae*1.5)))}D.computeVertexNormals();let W=Pe("#1d1a1c",.85,{side:$t});a(D,W,[0,.3,.03],null,X),a(new Ke(.41,24,12,0,6.3,0,1.6),W,[0,.18,.03],null,X),a(new Ke(.085,14,12),v,[0,.36,-.52],[1,.95,.45],X);for(let S of[-1,1])a(new Xn(.018,.24,4,8),v,[0,.33,-.5],null,X).rotation.z=S*.9,a(new Ke(.02,8,6),W,[S*.03,.37,-.56],null,X);a(new Ke(.085,14,10),W,[.13,.05,-.335],[1.1,1,.5],X),a(new vn(.365,.014,6,30),W,[0,.06,0],null,X).rotation.set(Z/2,.18,0)}if(e===8&&a(new vn(.345,.085,10,36,Z).rotateX(Z/2),Pe("#e23a34",.6),[0,.05,-.02],[1.02,.85,1],X),e===9){a(new Ke(.47,30,22,0,6.3,0,2.25).rotateX(.62),_,[0,.05,.06],null,X);for(let D of[-1,1])a(new Ke(.11,14,12),_,[D*.2,.47,-.1],null,X),a(new Ke(.082,14,12),v,[D*.2,.49,-.16],null,X),a(new Ke(.042,10,8),Pe("#17110d",.2),[D*.2,.5,-.228],null,X);for(let D=0;D<7;D++){let A=-2.1+D*.52;a(new Qn(.035,.09,6),v,[(D-3)*.095,.3-Ie(D-3)*.03,-.4+Ie(D-3)*.04],null,X).rotation.x=Z}for(let D=0;D<4;D++){let A=.15+D*.5;a(new Qn(.09,.2,4),Pe("#ff9a2e",.7),[0,.05+Ee(A)*.52,.06+O(A)*.52],[.45,1,1],X).rotation.x=A}}if(e===10){let D=Pe("#d8322e",.45);a(new Ke(.43,28,16,0,6.3,0,1.5),D,[0,.1,.04],[1,1.05,1.05],X),a(new jt(.52,.56,.04,32),D,[0,.13,.07],[1,1,1.2],X),a(new xn(.2,.24,.04),g,[0,.3,-.37],null,X).rotation.x=-.3;for(let A=0;A<5;A++)a(new xn(.03,.02,.7),D,[0,.52,.04],null,X)}if(e===11){let D=Pe("#b4bec9",.22,{metalness:.9});a(new Ke(.435,28,18,0,6.3,0,1.75),D,[0,.07,.04],[1,1.06,1],X),a(new vn(.43,.03,8,32).rotateX(Z/2),g,[0,.05,.04],null,X);for(let A=0;A<7;A++)a(new Ke(.09,12,10),Pe("#d8322e",.8),[0,.55-.03*A*A*.35,0+A*.075],[.6,1,1],X)}o.board=new pt,r.add(o.board);let Ne=o.board,mt=Pe("#5b3d28",1,{bumpMap:Sn,bumpScale:6}),ne=(D,A,W=.82,S=.15)=>a(new jt(W,W*.94,S,44),[A,Pe("#fff",.55,{map:D}),A],null,[1,1,1.13],Ne),me=(D,A=1,W=.5)=>{let S=new ar;S.moveTo(0,1.35),S.bezierCurveTo(.52*A,.9,.52*A,-.7,.24*A,-1.15),S.lineTo(-.24*A,-1.15),S.bezierCurveTo(-.52*A,-.7,-.52*A,.9,0,1.35);let ae=new so(S,{depth:.07,bevelEnabled:!0,bevelSize:.05,bevelThickness:.04,bevelSegments:4,curveSegments:20,steps:1});ae.rotateX(-Z/2);let ee=ae.attributes.position,ge=ae.attributes.uv;for(let he=0;he<ee.count;he++){let ve=ee.getZ(he);ee.setY(he,ee.getY(he)+(ve<-.7?(ve+.7)**2*W:0)),ge.setXY(he,ee.getX(he)/1.1+.5,.5-ve/2.7)}return ae.computeVertexNormals(),a(ae,D,null,null,Ne)};if(t===0&&ne(os(512,512,D=>{D.fillStyle="#d8a263",D.fillRect(0,0,512,512);for(let A=250;A>6;A-=9+oe()*7){D.strokeStyle=`rgba(120,68,30,${.3+oe()*.4})`,D.lineWidth=2+oe()*3,D.beginPath();for(let W=0;W<=60;W++){let S=W/60*6.283,ae=A+O(S*3+1)*5+O(S*7)*2;D.lineTo(256+Ee(S)*ae,256+O(S)*ae)}D.stroke()}D.strokeStyle="#6b3e1e",D.lineWidth=4,D.beginPath(),D.moveTo(256,256),D.lineTo(420,190),D.stroke()}),mt),t===1){me(Pe("#8a5f3b",.9,{bumpMap:Sn,bumpScale:6}));for(let D of[-.6,.5])a(new vn(.4,.05,8,20),Pe("#d9c08a",.9),[0,.03,D],[1.05,.22,1],Ne)}if(t===2&&ne(os(512,512,D=>{D.fillStyle="#b8432f",D.fillRect(0,0,512,512),D.fillStyle="#efe0bb";for(let A=0;A<4;A++)D.beginPath(),D.moveTo(256,256),D.arc(256,256,256,A*Z/2,A*Z/2+Z/4),D.fill();D.fillStyle="#b9bec5",D.beginPath(),D.arc(256,256,60,0,7),D.fill()}),Pe("#9aa2ab",.3,{metalness:.8}),.85,.1),t===3){me(Pe("#ffe9b8",.18)),a(new xn(.12,.02,2.2),Pe("#ff5d3a",.25),[0,.115,.03],null,Ne);for(let D of[-.2,.2])a(new xn(.05,.02,1.7),Pe("#17a2a8",.25),[D,.115,.1],null,Ne)}if(t===4){me(Pe("#dfe6f2",.2,{metalness:.4}));for(let D of[-.3,.3])a(new xn(.05,.05,1.6),x,[D,.1,0],null,Ne)}if(t===5&&(ne(os(512,512,D=>{D.fillStyle="#c98338",D.fillRect(0,0,512,512),D.fillStyle="#c43a1d",D.beginPath(),D.arc(256,256,226,0,7),D.fill(),D.fillStyle="#ffcf55",D.beginPath();for(let A=0;A<=80;A++){let W=A/80*6.283,S=212+O(W*9)*8+O(W*5)*7;D.lineTo(256+Ee(W)*S,256+O(W)*S)}D.fill();for(let A=0;A<80;A++)D.fillStyle=oe()<.5?"#ffe28a":"#f2a93a",D.beginPath(),D.ellipse(70+oe()*370,70+oe()*370,10+oe()*16,7+oe()*9,oe()*3,0,7),D.fill();for(let[A,W]of[[.3,140],[1.35,150],[2.4,135],[3.4,150],[4.5,140],[5.5,150],[.9,55],[3.6,50]])D.fillStyle="#a8281a",D.beginPath(),D.arc(256+Ee(A)*W,256+O(A)*W,36,0,7),D.fill(),D.fillStyle="#d2492f",D.beginPath(),D.arc(253+Ee(A)*W,253+O(A)*W,29,0,7),D.fill();D.fillStyle="#3f8f35";for(let A=0;A<12;A++)D.beginPath(),D.ellipse(110+oe()*290,110+oe()*290,15,7,oe()*3,0,7),D.fill()}),Pe("#c98338",.8),.84,.12),a(new vn(.8,.09,12,40).rotateX(Z/2),Pe("#d08d42",.8,{bumpMap:Sn,bumpScale:1.5}),[0,.05,0],[1,1,1.13],Ne)),t===6){let D=Pe("#5f7f99",.35);me(D,1.15,.35);let A=(S,ae,ee,ge,he,ve,xe)=>{let T=new so(S,{depth:.05,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});T.translate(0,0,-.025),a(T,D,[ae,ee,ge],null,Ne).rotation.set(he,ve,xe)},W=new ar;W.moveTo(-.25,0),W.quadraticCurveTo(0,.28,.3,.5),W.quadraticCurveTo(.16,.2,.25,0),A(W,0,.05,1.12,0,-Z/2,0);for(let S of[-1,1])A(W,S*.42,.03,.1,Z/2,S>0?.5:Z-.5,0),a(new Ke(.055,12,10),v,[S*.2,.24,-1],null,Ne),a(new Ke(.03,10,8),Pe("#111",.2),[S*.225,.255,-1.035],null,Ne);for(let S=0;S<9;S++)a(new Qn(.032,.1,5),v,[(S-4)*.055,.1,-1.2+Ie(S-4)*.035],null,Ne).rotation.x=Z}if(t===7&&me(Pe("#fff",.22,{map:os(256,512,D=>{let A=D.createLinearGradient(0,512,0,0);A.addColorStop(0,"#17131a"),A.addColorStop(1,"#2b1a20"),D.fillStyle=A,D.fillRect(0,0,256,512);for(let[W,S]of[["#d92a12",430],["#ff7a14",330],["#ffd23a",215]]){D.fillStyle=W,D.beginPath(),D.moveTo(0,0);for(let ae=0;ae<=8;ae++){let ee=ae*32;D.quadraticCurveTo(ee-8,S*(.45+.2*(ae%2)),ee,S*(ae%2?1:.55)),D.quadraticCurveTo(ee+8,S*.5,ee+16,S*.42)}D.lineTo(256,0),D.fill()}})})),t===8){let D=new Fs({color:"#bfeaff",roughness:.08,clearcoat:1,emissive:"#2f8fbb",emissiveIntensity:.35,transparent:!0,opacity:.9});me(D,1.1);for(let A=0;A<9;A++)a(new ta(.11),D,[(A%2?1:-1)*(.3-.02*A),.03,-.95+A*.24],[.7,1.5,.8],Ne).rotation.z=(A%2?-1:1)*.7}if(t===9){let D=new jn(1.15,2.3,10,26).rotateX(-Z/2);o.carpet=a(D,Pe("#fff",.9,{side:$t,map:os(256,512,A=>{A.fillStyle="#6a1f7a",A.fillRect(0,0,256,512),A.strokeStyle="#ffce54",A.lineWidth=9,A.strokeRect(14,14,228,484),A.lineWidth=4,A.strokeRect(32,32,192,448);for(let W=0;W<4;W++){let S=92+W*110;for(let[ae,ee]of[["#ffce54",48],["#d8364f",35],["#38b3b0",20]])A.fillStyle=ae,A.beginPath(),A.moveTo(128,S-ee),A.lineTo(128+ee*1.3,S),A.lineTo(128,S+ee),A.lineTo(128-ee*1.3,S),A.fill()}})}),[0,.1,0],null,Ne);for(let A=0;A<9;A++)for(let W of[-1,1])a(new Xn(.018,.12,4,6),g,[(A-4)*.135,.1,W*1.22],null,Ne).rotation.x=Z/2}if(t===10&&me(Pe("#fff",.16,{map:os(256,512,D=>{["#ff3b4e","#ff9a2e","#ffe14a","#43d266","#2fa8ff","#8a5bff"].forEach((A,W)=>{D.fillStyle=A,D.fillRect(W*43,0,44,512)}),D.fillStyle="#fff";for(let A of[110,256,402]){D.beginPath();for(let W=0;W<10;W++){let S=W*Z/5-Z/2,ae=W%2?17:40;D.lineTo(128+Ee(S)*ae,A+O(S)*ae)}D.fill()}})})),t===11){let D=new ro(.85,4),A=D.attributes.position,W=[];for(let S=0;S<A.count;S++){let ae=A.getX(S),ee=A.getY(S),ge=A.getZ(S),he=1+.09*O(ae*7+ge*4)*O(ge*8);A.setXYZ(S,ae*he,ee*.15+(ee>0?.02:0),ge*he*1.18);let ve=Ie(O(ae*5.5+O(ge*6)*1.4)*O(ge*5+O(ae*5)*1.3))<.13?1:0;W.push(ve?5:.1,ve?1.1:.08,ve?.15:.08)}D.setAttribute("color",new Qe(W,3)),D.computeVertexNormals(),a(D,new Wn({vertexColors:!0}),null,null,Ne)}if(t===12){let D=new Ke(.86,32,14,0,6.3,0,1.45);a(D,Pe("#3f8a4a",.45),[0,-.03,0],[1,.2,1.15],Ne);for(let A=0;A<7;A++){let W=A*1.047,S=A<6?.46:0;a(new jt(.19,.24,.05,6),Pe(A%2?"#5fae5a":"#79c46a",.5),[O(W)*S,.115+(A<6?0:.02),Ee(W)*S*1.12],null,Ne)}a(new vn(.83,.06,10,40).rotateX(Z/2),Pe("#d9c47a",.6),[0,-0,0],[1,1,1.15],Ne),a(new Ke(.17,14,12),Pe("#8fc46a",.6),[0,.05,-1.08],[1,.8,1.2],Ne)}if(t===13){a(new Ns([[0,-.09],[.5,-.08],[.92,.02],[.94,.05],[.6,.11],[0,.12]].map(D=>new fe(...D)),40),Pe("#b4bed0",.18,{metalness:.9}),null,[1,1,1.12],Ne);for(let D=0;D<10;D++){let A=D*.628;a(new Ke(.05,10,8),new Wn({color:Ze(D%2?"#ff5ac0":"#6fffe0").multiplyScalar(1.8)}),[O(A)*.8,.07,Ee(A)*.9],null,Ne)}}o.gl=new pt,r.add(o.gl);let Fe=new wt,_e=12,qe=[],tt=[],je=[];for(let D=0;D<=_e;D++){let A=D/_e*2-1,W=A*2.7;qe.push(W,.16-.34*A*A+.06*Ie(O(A*9)),-1.15+Ie(A)*1.35,W,.02-.3*A*A,.95+.2*Ee(A*Z*3)-Ie(A)*.1),je.push(D/_e,0,D/_e,1),D<_e&&tt.push(D*2,D*2+1,D*2+2,D*2+1,D*2+3,D*2+2)}Fe.setAttribute("position",new Qe(qe,3)),Fe.setAttribute("uv",new Qe(je,2)),Fe.setIndex(tt),Fe.computeVertexNormals(),a(Fe,Pe("#fff",.7,{side:$t,map:os(256,64,D=>{for(let A=0;A<8;A++)D.fillStyle=s.gl[A%2],D.fillRect(A*32,0,32,64);D.strokeStyle="#0004";for(let A=0;A<9;A++)D.lineWidth=3,D.beginPath(),D.moveTo(A*32,0),D.lineTo(A*32,64),D.stroke()})}),[0,1.15,0],null,o.gl);for(let D of[-1,1])Ef(a(new Xn(.03,1,4,8),m,null,null,o.gl),N(0,1.27,-1.05),N(D*2.6,.95,.15)),Ef(a(new Xn(.024,1,4,8),m,null,null,o.gl),N(0,1.2,-.1),N(D*.5,.12,-.15));return a(new Xn(.032,1.05,4,8),m,[0,.12,-.15],null,o.gl).rotation.z=Z/2,o.gl.position.y=1.62,o.gl.visible=!1,r.traverse(D=>{let A=D.material;D.isMesh&&!A.isShaderMaterial&&A.metalness>.25&&!A.envMap&&(A.envMap=yn)}),Un(r),o}var Ia={},of=n=>Ia["b"+n]??=(()=>{let e=gc({n:170,len:n*3.1,w:n*.2,lift:.1,g:0,mess:.5,seg:6,sway:0,root:(i,s,r)=>{let o=r()*6.283,a=r()*2-1,l=ni(1-a*a);return s.set(l*Ee(o),a,l*O(o)),i.copy(s).multiplyScalar(n),1},comb:i=>N(-i.z*2,.35,i.x*2)}),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=Math.hypot(t.getX(i),t.getY(i),t.getZ(i))||1,r=n*(1+.12*((i>>2)%3)*.5)/s;t.setXYZ(i,t.getX(i)*r,t.getY(i)*r,t.getZ(i)*r)}for(let i=0;i<t.count;i++)e.attributes.normal.setXYZ(i,t.getX(i)/n,t.getY(i)/n,t.getZ(i)/n);return e.userData.keep=1,e})(),Tb=()=>Ia.beard??=(()=>{let n=gc({n:340,len:.095,w:.0062,lift:.35,g:1.1,mess:.35,seg:6,sway:.35,root:(e,t,i)=>{let s=(i()*2-1)*1.25,r=i();if(i()<.22){let a=i()<.5?-1:1,l=i();return e.set(a*(.003+.026*l),-.0455-.006*l,-.0955+.016*l),t.set(a*.7,-.35,-.6),1}return e.set(O(s)*(.056-.016*r),-.045-.055*r,-Ee(s)*(.066+.006*r)+.006),t.set(O(s),-.25-.5*r,-Ee(s)).normalize(),e.z<.02&&!(Ie(e.x)<.026&&e.y>-.072)},comb:()=>N(0,-.6,0)});return n.userData.keep=1,n})(),Ab=()=>Ia.fur??=(()=>{let n=gc({n:520,len:.085,w:.0085,lift:.9,g:.9,mess:.8,seg:4,sway:0,root:(e,t,i)=>{let s=i()*6.283,r=i();return e.set(O(s)*(.1+.095*r),1.69-.075*r,Ee(s)*(.072+.05*r)+.005),t.set(O(s)*.8,.55-.4*r,Ee(s)*.8),1}});return n.deleteAttribute("sw"),n.userData.keep=1,n})(),Rb=(n,e)=>Ia["i"+n+e]??=os(256,128,t=>{let i=e===4;t.fillStyle=e===6?"#efe9e2":i?"#050507":n,t.fillRect(0,0,256,128);let s=e===6?19:e===0?26:34,r=64,o=64;if(e===6){for(let l=0;l<26;l++){t.strokeStyle="#c2504022",t.lineWidth=.8,t.beginPath();let c=oe()*6.28;t.moveTo(r+Ee(c)*52,o+O(c)*52),t.lineTo(r+Ee(c)*24,o+O(c)*24),t.stroke()}let a=t.createRadialGradient(r,o,4,r,o,s);a.addColorStop(0,n),a.addColorStop(.7,n),a.addColorStop(.86,"#1a120c"),a.addColorStop(1,"#1a120c00"),t.fillStyle=a,t.beginPath(),t.arc(r,o,s,0,7),t.fill();for(let l=0;l<70;l++){let c=l/70*6.28;t.strokeStyle=l%2?"#ffffff30":"#00000040",t.lineWidth=.8,t.beginPath(),t.moveTo(r+Ee(c)*8,o+O(c)*8),t.lineTo(r+Ee(c)*16,o+O(c)*16),t.stroke()}}i||(t.fillStyle="#060404",t.beginPath(),e===1||e===5?t.ellipse(r,o,e===1?8:5,20,0,0,7):e===2?t.ellipse(r,o,19,9,0,0,7):t.arc(r,o,e===6?8:15,0,7),t.fill())});function Ef(n,e,t){tf.subVectors(t,e);let i=tf.length();n.position.addVectors(e,t).multiplyScalar(.5),n.quaternion.setFromUnitVectors(Gf,tf.normalize()),n.scale.set(1,i,1)}var lm=new Fn,af=new Fn,lf=new Fn,cm=new Fn,cf=new Bn,um=N(0,0,0),uf=N(1,1,1),hm=N(0,0,0),fm=N(0,0,0),Ti=N(0,0,0),dm=N(0,0,0);function pm(n,e,t,i,s){Ti.subVectors(e,n);let r=Ti.length(),o=(t+i)*.992;r>o&&(e.copy(n).addScaledVector(Ti,o/r),r=o,Ti.subVectors(e,n)),Ti.divideScalar(r||1);let a=(t*t-i*i+r*r)/(2*r),l=ni(Ye(0,t*t-a*a));return dm.copy(s).addScaledVector(Ti,-s.dot(Ti)).normalize(),n.clone().addScaledVector(Ti,a).addScaledVector(dm,l)}var gt={air:0,gl:0,cr:0,ln:0,pit:0};function r0(n,e,t,i,s){let r=pe,o=1-tn(-n*9),a=Me.t.value,l=zi;gt.air=ot(gt.air,r.air?1:0,o),gt.gl=ot(gt.gl,r.open?1:0,1-tn(-n*14)),gt.cr=ot(gt.cr,r.mode==="aim"?r.pow*.8:r.boost>0?.9:r.air?.1:.42,o),gt.ln=ot(gt.ln,r.lean,o),gt.pit=ot(gt.pit,r.air?Et(r.vy*.05,-.35,.4):r.y>0?.28:0,o),_r.visible=!(r.inv>0&&r.mode==="ride"&&O(a*34)>.55);let c=r.wob*O(a*22)*.35;_r.position.set(e,t+.1+(r.air||r.mode==="aim"?0:O(a*9)*.025),i),_r.rotation.set(gt.pit+(r.boost>0?.1:0),s-r.uv*.022,-gt.ln*.55-c,"YXZ"),_r.scale.setScalar(1.15),l.board.rotation.set(0,0,-gt.ln*.18);let h=gt.cr,u=gt.gl,f=r.mode==="aim"&&!r.show,d=gt.aim=ot(gt.aim||0,f?1:0,o),p=gt.sh=ot(gt.sh||0,r.show?1:0,o),x=O(a*9)*.012*(1-gt.air),g=1-Ye(u*.75,d*.8,p*.9);lm.setFromEuler(cf.set(-.1-h*.3,-1.15*g,gt.ln*.3+c*.35,"YXZ")),um.set(gt.ln*.14+.02,1.075-h*.27+x,.02+h*.05);let m=l.bn[0].matrix.compose(um,lm,uf),v=(X,q,re,ce)=>N(q,re,ce).applyMatrix4(X);af.setFromEuler(cf.set(-.12-h*.34+d*.18+p*.1,-.62*g,gt.ln*.42+c*.5+O(a*2.1)*.012,"YXZ"));let _=l.bn[1].matrix.compose(v(m,0,.18,0),af,uf);lf.setFromEuler(cf.set(.02+O(a*9)*.012,-r.uv*.03-gt.ln*.12,gt.ln*.2,"YXZ"));let y=v(_,0,.45,.012);cm.copy(af).slerp(lf,.75);let L=l.bn[2].matrix.compose(y,cm,uf);l.head.position.copy(v(L,0,.162,-.012)),l.head.quaternion.copy(lf),l.pel.matrix.copy(m).multiply(lc[0]),l.chest.matrix.copy(_).multiply(lc[1]);let R=.176,I=N(-.02,R,-.37+p*.24).lerp(N(-.11,R,-.02),p*.85),C=N(.02,R,.36-p*.2).lerp(N(.11,R,.05),p*.85),w=N(O(1.05*g+.15),0,-Ee(1.05*g+.15)),b=N(O(1.45*g-.2),0,-Ee(1.45*g-.2));for(let[X,q,re,ce]of[[9,v(m,.1,0,0),C,b],[12,v(m,-.1,0,0),I,w]]){let we=pm(q,re,Jl.t,Jl.s,hm.copy(ce).multiplyScalar(1).add(N(0,.25,0)));hi(l.bn[X].matrix,q,we,fm.copy(ce)),hi(l.bn[X+1].matrix,we,re,ce),hi(l.bn[X+2].matrix,re,N(re.x+ce.x*.18,re.y-.06,re.z+ce.z*.18),Gf)}let P=O(a*2.6)*.035+O(a*5.2)*.02,V=v(_,.185,.355,.012),B=v(_,-.185,.355,.012),k=N(.62,1.24-h*.22-P+gt.ln*.3+gt.air*.34,.3).lerp(N(.3,1.24,-.52),d).lerp(N(.34,1.76,-.17),u).lerp(N(.4,1.1,-.08),p*(1-u)),J=N(-.56,1.3-h*.22+P-gt.ln*.3+gt.air*.3,-.46).lerp(N(-.3,1.24,-.52),d).lerp(N(-.34,1.76,-.17),u).lerp(N(-.4,1.12,-.1),p*(1-u));for(let[X,q,re,ce]of[[3,V,k,1],[6,B,J,-1]]){let we=pm(q,re,Jl.u,Jl.f,hm.set(ce*.35,-1+u*.7,.55)),Ne=fm.subVectors(we,q).cross(Ti.subVectors(re,we));Ne.lengthSq()<1e-6&&Ne.set(0,0,1);let mt=N(0,0,0).crossVectors(Ti.subVectors(re,q),N(ce,0,0)).normalize();mt.set(ce*.1,-.25,1),hi(l.bn[X].matrix,q,we,mt),hi(l.bn[X+1].matrix,we,re,mt);let ne=Ti.subVectors(re,we).normalize();hi(l.bn[X+2].matrix,re,N(re.x+ne.x*.17,re.y+ne.y*.17+.035*(1-u)*(1-d),re.z+ne.z*.17),mt)}l.gl.visible=u>.03,l.gl.scale.setScalar(Ye(.01,u)),l.gl.rotation.z=-gt.ln*.25;let U=rt(1,.25+r.v/26);if(wf.value.set(-gt.ln*.05,.1*U*U,.2*U,.01+.012*U),r.show&&wf.value.set(0,0,.01,.003),l.cape){let X=l.cape.geometry.attributes.position,q=r.show?.12:U;for(let re=0;re<X.count;re++){let ce=(re/9|0)/14,we=re%9/8-.5;X.setXYZ(re,we*(.3+ce*.42)+O(ce*7+a*5)*.012*ce,-ce*1.02*(1-.36*q),.02+ce*.74*q+O(a*9-ce*7+we*3)*.06*ce*(.3+q)+.05*Ee(we*15)*ce)}X.needsUpdate=!0,l.cape.geometry.computeVertexNormals()}if(l.braid&&l.braid.rotation.set((r.show?.02:-.95*U)+O(a*8)*.07,0,-gt.ln*.6+O(a*5)*.05),l.tw&&l.tw.forEach((X,q)=>X.rotation.set((r.show?-.05:-.9*U)+O(a*8+q)*.07,0,(q?.1:-.1)-gt.ln*.4)),l.carpet){let X=l.carpet.geometry.attributes.position;for(let q=0;q<X.count;q++)X.setY(q,O(a*7+X.getZ(q)*3.4)*.045*(1+Ie(X.getZ(q))));X.needsUpdate=!0}}var va=new no,ks=new gn(30,1,.1,50),mm=new ln(176,176,{samples:4}),hf={};va.background=Ze("#4a3a2c");ks.layers.enable(1);{let n=new na(16777215,10126440,2.1),e=new ao(16773852,2.6);e.position.set(-3,5,-5),va.add(n,e)}function Cb(n,e){let t=n+e;if(hf[t])return hf[t];let i=zi,s=[n==="w"?e:0,n==="f"?e:n==="w"?0:3,n==="b"?e:0],r=s0(...s),o={...gt},a=pe.show;zi=r,pe.show=1,r0(.5,0,0,0,0),Object.assign(gt,o),pe.show=a,zi=i;let l=n==="b"?r.board:r.root;n==="b"?(l.rotation.set(-.95,.5,0),ks.position.set(0,.2,-5.6),ks.lookAt(0,0,0)):(l.rotation.y=.35,n==="w"?(r.board.visible=!1,ks.position.set(-.35,1.98,-1.75),ks.lookAt(0,1.7,0)):(ks.position.set(-.3,1.5,-4.6),ks.lookAt(0,.98,0))),va.add(l);let c=Qt.getRenderTarget(),h=Qt.shadowMap.autoUpdate;Qt.shadowMap.autoUpdate=!1,Qt.setRenderTarget(mm),Qt.clear(),Qt.render(va,ks);let u=176,f=new Uint8Array(u*u*4);Qt.readRenderTargetPixels(mm,0,0,u,u,f),Qt.setRenderTarget(c),Qt.shadowMap.autoUpdate=h,va.remove(l),Mf(r.root),n==="b"&&Mf(l);let d=document.createElement("canvas");d.width=d.height=u;let p=d.getContext("2d"),x=p.createImageData(u,u);for(let g=0;g<u;g++)for(let m=0;m<u;m++){let v=((u-1-g)*u+m)*4,_=(g*u+m)*4;for(let y=0;y<3;y++)x.data[_+y]=255*rt(1,(f[v+y]/255*1.05)**.4545);x.data[_+3]=255}return p.putImageData(x,0,0),hf[t]=d.toDataURL("image/jpeg",.86)}var wo=new pt,Pb=Vi({bark:1,bump:".3"}),Ib=[0,1].map(()=>{let n=new Se(new Xn(.07,1,4,8),Pe("#6f8f3a",.8,{bumpMap:Sn,bumpScale:4}));return wo.add(n),n});{let n=[];for(let e of[-1,1])n.push(Bt([N(e*3.3,-2,0),N(e*3.1,1.5,0),N(e*2.9,3.6,.1)],t=>.32-.1*t,8,9,"#7e6046",1)),n.push(Bt([N(e*3,3.2,0),N(e*2.6,3.9,0),N(e*2.5,4.5,0)],t=>.17-.05*t,4,7,"#7e6046",.6)),n.push(Bt([N(e*3,3.2,0),N(e*3.4,3.9,0),N(e*3.7,4.4,0)],t=>.16-.05*t,4,7,"#7e6046",.6));wo.add(new Se(ti(n),Pb))}wo.position.z=-4.2;St.add(wo);var as=Wt?null:new Xl(Qt,new ln(4,4,{type:On,samples:4})),o0=Wt?null:new ho(new fe(4,4),.2,.6,.95),Tf=new uo({uniforms:{tDiffuse:{value:null},t:Me.t,sp:{value:0},hit:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,sp,hit;void main(){vec2 q=u-vec2(.5,.52);float r=dot(q,q);vec3 c=texture2D(tDiffuse,u).rgb;if(sp>.01){vec3 b=c;for(int i=1;i<5;i++)b+=texture2D(tDiffuse,u-q*r*sp*float(i)*.075).rgb;c=mix(c,b*.2,smoothstep(.04,.2,r));}
 c=mix(c,c*c*(3.-2.*c),.24);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.03);c*=1.-r*.62;c+=hit*vec3(.18,.02,0.)*r*3.;c+=(fract(sin(dot(u*900.+t,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}`});as&&(as.addPass(new ql(St,sn)),as.addPass(o0),as.addPass(new Yl),as.addPass(Tf));var Lb=Wt&&[["radial-gradient(farthest-corner at 50% 48%,#0000 30%,#00000014 50%,#0000002b 75%,#0000004f)",1],["radial-gradient(farthest-corner at 50% 48%,#ff200000 35%,#ff2000a0)",0]].map(([n,e])=>{let t=document.createElement("div");return t.style.cssText=`position:fixed;inset:0;pointer-events:none;background:${n};opacity:${e}`,Ce("c").after(t),t})[1],ff=0,Gi=rt(devicePixelRatio||1,1.75);function Ta(){let n=innerWidth,e=innerHeight;Wt&&(Gi=rt(devicePixelRatio||1,Nf[ps].pr,ni(125e4/(n*e)))),Qt.setPixelRatio(Gi),Qt.setSize(n,e,!1),as&&(as.setPixelRatio(Gi),as.setSize(n,e),o0.resolution.set(n/2,e/2)),sn.aspect=n/e,sn.updateProjectionMatrix(),jm.value=Gi*e/900}addEventListener("resize",Ta);var ha=0,po=0,fa=0,Hi=0,ya=0,Kl=0,gm=N(0,0,0);function xm(n,e=1){let t=pe,i=ot(t.pd,t.d,e),s=ot(t.pu,t.u,e),r=ot(t.py,t.y,e),o=ot(t.pw,t.w,e),a=en(t.d),l=nt(i)+s,c=t.mode==="aim"?t.pow*3.2:0,h=-i+c;Me.t.value+=n;let[u,f,d]=Ma(i),p=(B,k)=>k.copy(u[B]).lerp(f[B],d),x=B=>ot(u[B],f[B],d);p("top",Me.top.value),p("hor",Me.hor.value),p("sun",Me.sun.value),p("fc",Me.fc.value),p("moss",Me.moss.value),p("deep",Hs.deep.value),p("shal",Hs.shal.value),Me.cl.value=x("cloud"),Me.snow.value=x("snow"),Me.glow.value=x("glow"),Me.aur.value=x("aur"),Me.base.value=a,Me.fd.value=St.fog.density=x("fog"),Me.sd.value.copy(u.sd).lerp(f.sd,d).normalize(),St.fog.color.copy(Me.fc.value),_n.color.copy(Me.sun.value),_n.intensity=x("si"),_n.target.position.set(Math.round(l),a,Math.round(h)-14),_n.position.copy(Me.sd.value),_n.position.y=Ye(.42,_n.position.y),_n.position.z+=.25,_n.position.normalize().multiplyScalar(95).add(_n.target.position),vo.position.set(l-6,a+9,h+14),vo.target.position.set(l,a+1,h),vo.color.copy(Me.hor.value),ma.color.copy(Me.top.value).lerp(Me.hor.value,.6),ma.groundColor.copy(Me.moss.value).lerp(Hs.deep.value,.6).multiplyScalar(1.1),ma.intensity=x("hi");let g=innerWidth<innerHeight,m=Et(t.v/60,0,1),v=Ye(n,0),_=1-tn(-v*8),y=t.mode==="aim";fa=ot(fa,m,1-tn(-v*2.5)),ha=ot(ha,s*.92,_),po=ot(po,a+r*.82,1-tn(-v*6.5)),Kl=ot(Kl,t.pow*(y?1:0),_),Hi*=tn(-v*8),sn.fov=(g?62:47)+fa*15;let L=(g?9.3:7.9)+fa*1.5+Kl*1.2,R=i-L,I=Ye((g?4.9:3.7)+po+Kl*.5,en(R)+2.7);sn.position.set(ot(nt(R),nt(i),.25)+ha+(oe()-.5)*Hi,I+(oe()-.5)*Hi,-R);let C=i+(g?15:14);gm.set(nt(C)*.75+nt(i)*.25+ha*.8,(g?1.4:1.3)+po,-C),sn.up.set(O(gt.ln*.07),1,0),sn.lookAt(gm),Ft==="locker"&&(sn.fov=g?46:40,sn.up.set(0,1,0),g?(sn.position.set(l,a+2.7,h+8.6),sn.lookAt(l,a+.12,h)):(sn.position.set(l+1.7,a+2.3,h+6.6),sn.lookAt(l+1.7,a+1,h))),sn.updateProjectionMatrix(),Eo.position.copy(sn.position),Dn.position.set(l,a,-i-150);{let B=-1e6,k=1e6,J=1e6;for(let U of fs)if(U<=t.d)B=U;else if(k>9e5)k=U;else{J=U;break}if(Hs.clip.value.set(B,k),Jh.visible=k-i<270,Jh.position.set(l,a-Ci,-i-150),Jh.material.uniforms.clip.value.set(k,J),Kh.visible=i-B<60,Kh.position.set(l,a+Ci,-i-150),Kh.material.uniforms.clip.value.set(-1e6,B),Qp[0].set(k-i<270?k:void 0),Qp[1].set(i-B<40?B:void 0),v&&k-i<120)for(let U=0;U<3;U++)Yn(nt(k)+(oe()*2-1)*Tn(k),a-Ci+.5,-k-3-oe()*4,oe()*3-1.5,2.5+oe()*6,-2-oe()*3,1.3,1.6+oe()*2,.5);if(v&&i-B<25)for(let U=0;U<3;U++)Yn(nt(B)+(oe()*2-1)*Tn(B),a+.4,-B-2-oe()*3,oe()*3-1.5,2+oe()*4,-2,1,1.2+oe()*1.4,.45)}mb(i,sn.position.x),ua.c.value.set(l,po*.5+a*.5,h);let w=-Math.atan2(nt(i+1)-nt(i-1),2);r0(v||.016,l,o+(y?.02:0),h,t.show?w+Z*.86+Me.t.value*.55:w);let b=!t.air&&t.mode==="ride"&&r<.2;if(v&&q2(l,h+.7,b?1:0,a),Ca.visible=t.mode!=="aim",b&&v&&t.v>4){let B=rt(9,2+ft(t.v/6)),k=rt(1.35,t.v/26);for(let J=0;J<B;J++){let U=oe()<.5-gt.ln*.6?-1:1;Yn(l+U*(.35+oe()*.25),a+.08,h-.35+oe()*.7,U*(1.4+oe()*3.4)*k,(1.2+oe()*3)*k,-t.v*(.55+oe()*.25),.3+oe()*.5,oe()<.4?.45+oe()*.4:.07+oe()*.13,.85)}t.scr&&Yn(l,a+.4,h,oe()*4-2,3,-t.v*.4,.5,.4)}vb(v),xb(v,i),db(i);for(let B of zs.values())for(let k of B.children)if(k.userData.sway){let[J,U]=k.userData.sway;k.rotation.y=J+O(Me.t.value*.5+J)*U,k.rotation.z=O(Me.t.value*.9+J)*U*.3,k.userData.bob&&(k.position.y=k.userData.bob+O(Me.t.value*1.4+J)*.35)}if(wo.visible=i<40&&!t.show,wo.visible)for(let B of[0,1]){let k=B?1:-1,J=y?N(k*.4,1.5,h-.85+4.2):N(k*.3,2.6+O(Me.t.value*24)*.25*tn(-t.t*2),-.5*tn(-t.t*3));Ef(Ib[B],N(k*2.9,3.5,.1),J)}let P=B=>B.aur?Ze("#cfe8ff").multiplyScalar(.5):B.snow?Ze("#ffffff").multiplyScalar(.8):B.set==="sakura"?Ze("#ff9fc0").multiplyScalar(1.1):B.set==="autumn"?Ze("#ff9a3c").multiplyScalar(.9):Ze("#fff2b0").multiplyScalar(.5);ua.col.value.copy(P(u)).lerp(P(f),d);let V=u.snow||u.set==="sakura"||u.set==="autumn";if(ua.f.value=V?-1.5:.12,ua.sz.value=Gi*(V?2.1:1.2),ya*=tn(-v*4),Tf.uniforms.hit.value=ya,Tf.uniforms.sp.value=vr?0:Et((t.v-20)/45,0,1),Im(!1),Wt){let B=vr?0:rt(1,ya*.8);(Ie(B-ff)>.02||!B&&ff)&&(ff=B,Lb.style.opacity=B),Qt.render(St,sn)}else as.render()}var Nt,ls,xo,br,ss=0,aa=0,Xs=()=>{if(Nt){Nt.resume();return}try{Nt=new(window.AudioContext||webkitAudioContext),ls=Nt.createGain(),ls.gain.value=Q.mute?0:.6,ls.connect(Nt.destination);let n=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate),e=n.getChannelData(0),t=0;for(let r=0;r<e.length;r++)t=t*.97+(oe()*2-1)*.03,e[r]=t*4+(oe()*2-1)*.12;let i=Nt.createBufferSource();i.buffer=n,i.loop=!0;let s=Nt.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=.4,xo=Nt.createGain(),xo.gain.value=.12,xo.f=s,i.connect(s).connect(xo).connect(ls),i.start(),br=Nt.createGain(),br.gain.value=.55,br.connect(ls),ss=Nt.currentTime+.1}catch{}},Vt=(n,e,t,i,s="sine",r,o)=>{let a=Nt.createOscillator(),l=Nt.createGain();a.type=s,a.frequency.setValueAtTime(n,e),r&&a.frequency.exponentialRampToValueAtTime(r,e+t),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.008),l.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(l).connect(o||ls),a.start(e),a.stop(e+t+.05)},Os=(n,e,t)=>{let i=Nt.createBufferSource(),s=Nt.createBuffer(1,Nt.sampleRate*n,Nt.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(oe()*2-1)*(1-l/r.length)**2;i.buffer=s;let o=Nt.createBiquadFilter(),a=Nt.createGain();o.type="lowpass",o.frequency.value=t,a.gain.value=e,i.connect(o).connect(a).connect(ls),i.start()},xr=n=>196*2**(n/12),a0=[0,3,5,7,10,12,15,17],Db={desert:[0,1,4,5,7,8,11,12],autumn:[0,2,4,7,9,12,14,16],canyon:[0,2,4,7,9,12,14,16],sakura:[0,1,5,7,8,12,13,17],karst:[0,2,4,7,9,12,14,16],venice:[0,4,5,7,11,12,16,17],fjord:[0,2,3,7,9,12,14,15],aurora:[0,2,3,7,9,12,14,15]},Ub=0;function Nb(){if(!Nt||Q.mute||Nt.state!=="running")return;let n=pe,e=Nt.currentTime,t=Ft==="play"&&!n.air;if(xo.gain.setTargetAtTime(Ft==="play"?t?.12+rt(.5,n.v*.011):.07:.1,e,.08),xo.f.frequency.setTargetAtTime(500+n.v*38,e,.1),oe()<.008){let s=1900+oe()*1700;for(let r=0;r<2+oe()*3;r++)Vt(s*(1+oe()*.1),e+r*.11,.08,.018,"sine",s*1.3)}ss<e-.3&&(ss=e+.05);let i=Ft==="play";for(;ss<e+.13;){let s=aa%16,r=[0,0,-4,-2][(aa>>4)%4];if((i||s%4===0)&&(s%8===0&&Vt(84,ss,.24,.34,"sine",44,br),(s===6||s===11||s===14)&&Vt(150,ss,.13,.2,"sine",95,br),[0,3,6,8,11,14].includes(s))){let o=xr(r+(Db[xt[Aa(n.d)].set]||a0)[(aa*5+(aa>>4)*3)%8]);Vt(o,ss,.32,.1,"sine",0,br),Vt(o*4,ss,.07,.025,"sine",0,br)}ss+=i?.125:.16,aa++}}var Vs=(n,e)=>{if(!Nt||Q.mute)return;let t=Nt.currentTime;n==="gem"&&Vt(xr(24+a0[Ub++%6]),t,.18,.09,"triangle"),n==="splash"&&Os(.6,.5*e+.1,2600),n==="launch"&&(Vt(130,t,.4,.3,"triangle",520),Os(.4,.3,1800)),n==="heart"&&[0,4,7,12].forEach((i,s)=>Vt(xr(19+i),t+s*.06,.3,.1,"triangle")),(n==="rex"||n==="rexlose")&&(Vt(150,t,1.1,.5,"sawtooth",45),Vt(98,t+.05,1.2,.4,"square",38),Os(1.1,.5,700)),n==="screech"&&Vt(1500,t,.35,.09,"sawtooth",820),n==="drop"&&Vt(1250,t,1.35,.07,"sine",240),n==="bomb"&&(Os(.5,.55,900),Vt(95,t,.4,.4,"sine",38)),n==="mission"&&[0,4,7,12].forEach((i,s)=>Vt(xr(24+i),t+s*.08,.35,.08,"triangle")),n==="bite"&&(Os(.3,.7,1600),Vt(90,t,.25,.5,"square",40)),n==="warn"&&(Vt(880,t,.09,.12,"square"),Vt(880,t+.16,.09,.12,"square")),n==="whale"&&(Vt(210,t,1.5,.16,"sine",420),Vt(330,t+.5,1.3,.1,"sine",190)),n==="fall"&&(Os(1.6,.6,1500),Vt(700,t,1.1,.07,"sine",180)),n==="win"&&[0,4,7,12,16,19,24].forEach((i,s)=>Vt(xr(12+i),t+s*.1,.6,.1,"triangle")),n==="jump"&&Vt(260,t,.3,.13,"triangle",620),n==="boost"&&(Os(.7,.35,4200),Vt(300,t,.4,.1,"sawtooth",900)),n==="hit"&&(Vt(150,t,.25,.4,"square",55),Os(.25,.5,900)),(n==="buy"||n==="place")&&[0,5,7,12].forEach((i,s)=>Vt(xr(12+i),t+s*.07,.4,.09,"triangle")),n==="evolve"&&[0,3,7,12,15,19].forEach((i,s)=>Vt(xr(7+i),t+s*.09,.7,.1,"triangle"))},Ft="home",So=null,Af=0,La=0,xc=!1;var Rf=0,vs=!1,us=new Set,Fb=Ce("c");Fb.addEventListener("pointerdown",n=>{n.preventDefault(),So===null&&(So=n.pointerId,Af=n.clientX,La=0,xc=!0,Xs(),Ft==="home"&&d0())});addEventListener("pointermove",n=>{if(n.pointerId!==So||Ft!=="play")return;let e=rt(64,innerWidth*.15),t=n.clientX-Af;La=Et(t/e,-1,1),Ie(t)>e&&(Af=n.clientX-Math.sign(t)*e)});var l0=n=>{n.pointerId===So&&(So=null,xc=!1,La=0,vs&&p0())};addEventListener("pointerup",l0);addEventListener("pointercancel",l0);addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",n=>{if(!(n.target.tagName==="BUTTON"&&(n.code==="Space"||n.code==="Enter"))&&(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault(),!n.repeat)){if(n.code==="Escape"||n.code==="KeyP"){Ft!=="over"&&RR.back();return}n.code==="Space"&&(Xs(),Ft==="home"?d0():Ft==="over"&&Ce("next").click()),us.add(n.code)}});addEventListener("keyup",n=>{us.delete(n.code),n.code==="Space"&&vs&&p0()});var c0=()=>{us.clear(),So=null,xc=!1,La=0,vs&&(vs=!1,pe.pow=0,Ce("meter").hidden=!0,Ce("pull").hidden=Ce("nav").hidden=!1),Ft==="play"&&qf()};addEventListener("blur",c0);document.addEventListener("visibilitychange",()=>{document.hidden?(c0(),Nt?.suspend()):Nt&&Ft!=="paused"&&Nt.resume()});var Bb=()=>La||(us.has("ArrowRight")||us.has("KeyD")?1:0)-(us.has("ArrowLeft")||us.has("KeyA")?1:0),on=n=>ft(n).toLocaleString(),Rt=(n,e)=>{Ce(n).hidden=!e},Ob=['<path d="M7 5v8a9 9 0 0 0 18 0V5M16 22v7" fill="none" stroke="#e0a86a" stroke-width="5" stroke-linecap="round"/><path d="M7 6q9 8 18 0" fill="none" stroke="#8cc24f" stroke-width="3"/>','<ellipse cx="16" cy="16" rx="13" ry="10" fill="#7a5232"/><ellipse cx="16" cy="14" rx="13" ry="9" fill="#e0aa6b"/><ellipse cx="16" cy="14" rx="7" ry="4.6" fill="none" stroke="#a8713d" stroke-width="2"/>','<path d="M2 18L16 5l14 13q-7-4-14-1Q9 14 2 18z" fill="#7ed04b"/><path d="M16 17v11M10 28h12" stroke="#e6d3bb" stroke-width="3" stroke-linecap="round"/>','<path d="M16 2l11 10-11 18L5 12z" fill="#ffb52e"/><path d="M16 2l5 10-5 18z" fill="#ffe09a"/>'],kb=["Launch","Board","Glider","Amber"],_a=Ce("toast"),cc=0;function rs(n,e,t=1.6){if(_a.textContent=n,e){let i=document.createElement("small");i.textContent=e,_a.append(i)}_a.classList.add("on"),cc=t}function Wf(){Ce("bank").textContent=on(Q.amber),Ce("ups").innerHTML=kb.map((e,t)=>`<button data-i="${t}" ${Q.up[t]>=gf||Q.amber<rc(t)?"disabled":""}><svg viewBox="0 0 32 32">${Ob[t]}</svg><span>${e}</span><small>Level ${Q.up[t]+1}</small><em>${Q.up[t]>=gf?"Max":on(rc(t))}</em></button>`).join("");let n=Q.up.reduce((e,t)=>e+t);Ce("sub").textContent=ds()<4?`${sc[ds()]}: evolves in ${6-n%6} upgrade${6-n%6>1?"s":""}`:sc[4]}Ce("ups").onclick=n=>{let e=n.target.closest("button");if(!e||e.disabled)return;let t=+e.dataset.i,i=ds();Xs(),Q.amber-=rc(t),Q.up[t]++,ys(),pe.gl=yr(),ds()>i?(Vf(),Vs("evolve"),rs(sc[ds()],"You evolved. New outfit and board in your Locker.",2.6),go(.8)):Vs("buy"),Wf()};var u0=()=>{Ce("snd").innerHTML=`<svg width="24" height="22" viewBox="0 0 24 22"><path d="M2 7h5l6-5v18l-6-5H2z" fill="#fff"/>${Q.mute?'<path d="M16 8l6 6M22 8l-6 6" stroke="#fff" stroke-width="2.4"/>':'<path d="M16 7q3 4 0 8M19 4q6 7 0 14" fill="none" stroke="#fff" stroke-width="2.4"/>'}</svg>`};Ce("snd").onclick=()=>{Q.mute=!Q.mute,ys(),Xs(),ls&&(ls.gain.value=Q.mute?0:.6),u0()};var tc=n=>n<3||Q.diff===0&&n<5||(Q.lv[n-1]||0)>0||(Q.lv[n]||0)>0,h0=n=>"\u2605".repeat(n)+"\u2606".repeat(3-n),Xf=()=>Q.dy.d===fc();function f0(){Ce("wn").textContent=$e?$e.daily?"Daily ride":$e.n:bt<0?"Whole world":xt[bt].n,Ce("upb").classList.toggle("new",Q.up.some((n,e)=>n<gf&&Q.amber>=rc(e))),Ce("lock").classList.toggle("new",Q.news>0),Ce("where").classList.toggle("new",!Xf()&&Q.runs>2),Rt("goal",!!$e),$e&&(Ce("goal").textContent=$e.y(pa()))}var zb=n=>n.c!==void 0?`Win the ${hc[n.c].n} challenge`:n.a!==void 0?`${on(n.a)} amber`:n.s!==void 0?`${n.s} stars (you have ${i0()})`:n.r!==void 0?`Finish ${xt[n.r].n}`:n.e?`Evolve to ${sc[n.e]}`:"Yours from the start",vm=()=>Object.keys(Sr).flatMap(n=>Sr[n].map((e,t)=>Er(n,t)?n+t:0).filter(Boolean)),En="w",hs=null;function Hb(){Ft="locker",Xs(),Q.news=0,ys(),pe.show=1,hs={...Q.look};for(let n in hs)Er(n,hs[n])||(hs[n]=n==="w"?0:-1);Rt("home",!1),Rt("locker",!0),vc(!0)}function vc(n){let e=Sr[En];Ce("lb").textContent=on(Q.amber);for(let c of document.querySelectorAll("#locker .tabs button"))c.setAttribute("aria-selected",c.dataset.k===En);let t=n?0:Ce("cards").scrollLeft,i=n?0:Ce("cards").scrollTop,s=[...En==="w"?[]:[-1],...e.keys()];Ce("cards").innerHTML=s.map(c=>{let h=c<0?{n:"Evolving"}:e[c],u=Er(En,c);return`<button data-i="${c}" class="${hs[En]===c?"on":""} ${u?"":"no"}"><img alt="" src="${Cb(En,c<0?ds():c)}"><span>${h.n}</span><small>${u?Q.look[En]===c?"Wearing":"":h.how.a?on(h.how.a):h.how.s?`\u2605 ${h.how.s}`:"Locked"}</small></button>`}).join(""),Ce("cards").scrollLeft=t,Ce("cards").scrollTop=i;let r=hs[En],o=r<0?{n:"Evolving",how:{}}:e[r],a=Er(En,r),l=Q.look[En]===r;Ce("ln").innerHTML=`${o.n}<small>${r<0?"Changes every time you evolve":a?o.w?"Leaves a colored wake":"Yours":zb(o.how)}</small>`,Ce("get").textContent=l&&a?"Wearing":a?"Wear it":o.how.a?"Buy":"Locked",Ce("get").disabled=l&&a||!a&&(!o.how.a||Q.amber<o.how.a),Vf(hs)}Ce("cards").onclick=n=>{let e=n.target.closest("button");e&&(hs[En]=+e.dataset.i,Vs("gem"),vc())};for(let n of document.querySelectorAll("#locker .tabs button"))n.onclick=()=>{En=n.dataset.k,vc(!0)};Ce("get").onclick=()=>{let n=hs[En];if(Er(En,n))Vs("buy");else{let e=Sr[En][n].how.a;if(!e||Q.amber<e)return;Q.amber-=e,Q.own[En].push(n),Vs("evolve"),go(.8)}Q.look[En]=n,ys(),vc()};Ce("lx").onclick=()=>Ws();function Gb(n){$e=null,bt=Q.at=n,ys(),Ws()}function Ws(){Ft="home",vs=!1;for(let n in Q.look)Er(n,Q.look[n])||(Q.look[n]=n==="w"?0:-1);(Q.at>=xt.length||Q.at>=0&&!tc(Q.at))&&(Q.at=0),bt=$e?$e.r:Q.at,f0(),Rt("world",!1),Rt("shop",!1),Rt("locker",!1),V_(),Ei=[],ya=Hi=0,cc=0,_a.classList.remove("on"),ha=po=fa=0,W2(),Im(!0),Vf(),Wf(),u0(),Rt("home",!0),Rt("hud",!1),Rt("over",!1),Rt("paused",!1),Rt("meter",!1),Rt("pull",!0),Rt("nav",!0)}function d0(){vs=!0,Rf=0,Rt("meter",!0),Rt("pull",!1),Rt("nav",!1)}function p0(){vs=!1;let n=pe.pow;Y_(Ye(.08,n)),Ft="play",Q.runs++,ys(),Rt("home",!1),Rt("hud",!0)}function qf(){Ft="paused",Rt("paused",!0)}function m0(){Xs(),Ft="play",Rt("paused",!1)}var Gs="r",Vb=()=>{Ce("dl").innerHTML=dc.map((n,e)=>`<button data-i="${e}" aria-selected="${e===Q.diff}">${n.n}</button>`).join("")};function Yf(n){Ft="menu",Vb(),Rt("world",!0);for(let i of document.querySelectorAll("#wt button"))i.setAttribute("aria-selected",i.dataset.k===Gs);let e=Ce("wl"),t=n?0:e.scrollTop;if(Ce("wt").classList.toggle("three",Pf()),Ce("wt").lastElementChild.hidden=!Pf(),Rt("dl",Gs!=="l"),Gs==="l"){Yb(e),e.scrollTop=0;return}if(Gs==="r")e.innerHTML=`<button class="all" data-i="-1">Ride the whole world<small>Endless, all ${xt.length} rivers. Best ${on(Q.best)} m</small></button>`+xt.map((i,s)=>`<button data-i="${s}" ${tc(s)?"":"disabled"} style="background:linear-gradient(120deg,#${i.top.getHexString()},#${i.shal.getHexString()})">${i.n}<small>${tc(s)?i.y:"Finish the river before it"}</small><span class="st">${tc(s)?h0(Q.lv[s]||0):""}</span></button>`).join("");else{let i=Mm(),s=Xf();e.innerHTML=`<button class="all" data-c="d">Daily ride: ${i.kind}<small>${xt[i.r].n}. ${i.y(i.x[Q.diff])}. ${s?`Done today, ${Q.dy.s} day${Q.dy.s>1?"s":""} in a row`:`Win ${i.p+rt(5,Cf())*20} amber`}</small><span class="st">${s?"\u2713":""}</span></button>`+hc.map((r,o)=>`<button data-c="${o}" style="background:linear-gradient(120deg,#${xt[r.r].top.getHexString()},#${xt[r.r].shal.getHexString()})">${r.n}<small>${r.y(r.x[Q.diff])}. ${Q.ch[o]?"Won":`Win ${r.p} amber`}</small><span class="st">${Q.ch[o]?"\u2713":""}</span></button>`).join("")+"<h3>Missions</h3>"+Q.ms.map(r=>{let o=cs[r.i];return`<div class="ms">${o[2]}<small>${o[3]} amber</small><i><b style="transform:scaleX(${rt(1,r.p/o[1])})"></b></i></div>`}).join("")}e.scrollTop=t}var Cf=()=>Q.dy.d===fc()||Q.dy.d===bm(Date.now()-864e5)?Q.dy.s:0;Ce("where").onclick=()=>{Xs(),Gs=$e?"c":"r",Yf(!0)};for(let n of document.querySelectorAll("#wt button"))n.onclick=()=>{Gs=n.dataset.k,Yf(!0)};Ce("wl").onclick=n=>{let e=n.target.closest("button");!e||e.disabled||(e.dataset.c!==void 0?($e=e.dataset.c==="d"?Mm():{...hc[+e.dataset.c],i:+e.dataset.c},Ws()):Gb(+e.dataset.i))};Ce("wx").onclick=Ws;Ce("dl").onclick=n=>{let e=n.target.closest("button");e&&(Q.diff=+e.dataset.i,ys(),Yf())};Ce("lock").onclick=Hb;Ce("upb").onclick=()=>{Xs(),Ft="menu",Wf(),Rt("home",!1),Rt("shop",!0)};Ce("sx").onclick=()=>{Rt("shop",!1),Rt("home",!0),f0(),Ft="home"};Ce("redo").onclick=Ws;Ce("pause").onclick=qf;Ce("resume").onclick=m0;Ce("quit").onclick=()=>{Rt("paused",!1),x0()};Ce("next").onclick=()=>{$e?pe.ok&&($e=null):pe.win&&(Q.at=bt<xt.length-1?bt+1:-1),ys(),Ws()};var Pf=()=>!!window.BP&&!!BP.submit,Wb=[1,1.5,2],Xb=(n,e)=>Math.round((e+n.gems*5+($e&&n.ok?500:0))*Wb[Q.diff]),uc={world:"rockyrapids",daily:"rockyrapidsday"},If=n=>BP.load().then(e=>n?e.rpc("leaderboard_today",{g:uc.daily,lim:10}):e.rpc("leaderboard",{g:uc.world,lim:10})).then(e=>{if(e.error)throw e.error;return e.data}),qb=n=>String(n).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),g0=()=>BP.hasSession()?BP.load().then(n=>n.auth.getSession()).then(n=>n.data?.session?.user?.user_metadata?.username||""):Promise.resolve(""),ym=(n,e)=>n.length?`<ol class="lb">${n.map(t=>`<li${e&&t.username.toLowerCase()===e.toLowerCase()?' class="me"':""}><span>${+t.rank}</span><b>${qb(t.username)}</b><i>${on(+t.score)}</i></li>`).join("")}</ol>`:"<p>No scores yet. Be the first!</p>";function Yb(n){n.innerHTML="<p>Loading the leaderboards</p>",Promise.all([If(1),If(0),g0()]).then(([e,t,i])=>{Gs==="l"&&(n.innerHTML=`<h3>Today's daily ride</h3>${ym(e,i)}<h3>Ride the whole world</h3>${ym(t,i)}<p>1 point a metre and 5 for each amber. Normal scores 1.5 times as much and Wild scores double. The daily board starts fresh at midnight Eastern.${i?"":' <a href="/#games">Sign in on the home page</a> to get on the board.'}</p>`)}).catch(()=>{Gs==="l"&&(n.innerHTML="<p>The leaderboards did not load. Check your connection and try again.</p>")})}function $b(n,e){let t=!!($e&&$e.daily);if(!Pf()||!t&&($e||bt>=0)||e<50)return;let i=Xb(n,e),s=Ce("olb");s.hidden=!1,s.textContent=`${on(i)} points. Saving your score`,BP.submit(t?uc.daily:uc.world,i).then(async r=>{if(pe!==n)return;if(r==="guest"){s.innerHTML=`${on(i)} points. <a href="/#games">Sign in on the home page</a> to get on the leaderboard.`;return}if(r!=="saved"){s.textContent=`${on(i)} points. This score could not be saved.`;return}let o="";try{let[a,l]=await Promise.all([If(t),g0()]),c=a.find(h=>h.username.toLowerCase()===l.toLowerCase());c&&(o=` You're number ${+c.rank} ${t?"today":"in the world ride"}!`)}catch{}pe===n&&(s.textContent=`${on(i)} points saved.${o}`)})}function x0(){Ft="over",Ce("olb").hidden=!0;let n=pe,e=rt(ft(n.d),fi()),t=1+Q.up[3]*.25,i=vm(),s=n.st,r=(e*.04+n.gems*1.5+n.bonus+(n.win?25:0))*t,o=!1;n.ok=!!(n.win&&(!$e||$e.goal(n,pa()))),s.gem=n.gems,s.m=e,s.win=n.win&&!$e?1:0,s.clean=n.win&&!n.lost?1:0,s.chal=$e&&n.ok?1:0;let a=n.gems/Ye(1,n.tot),l=a>=.35,c=n.lost<=1,h=1+l+c;s.star3=n.win&&!$e&&h===3?1:0,Rt("hud",!1),Rt("over",!0);let u=(p,x,g,m,v,_,y)=>{Ce("ot").textContent=p,Ce("stars").textContent=x,Ce("od").textContent=g,Ce("op").innerHTML=m,Ce("on").textContent=v,Ce("next").textContent=_,Rt("redo",y)},f="";if($e&&n.ok){let p=0;$e.daily?Xf()||(p=$e.p+rt(5,Cf())*20,Q.dy={d:fc(),s:Cf()+1}):Q.ch[$e.i]||(p=$e.p,Q.ch[$e.i]=1),r+=p,u($e.daily?"Daily ride won!":`${$e.n} won!`,"",`+${on(r)} amber`,p?`<p>That includes a ${on(p)} amber prize</p>`:"<p>You already have this prize</p>","","Keep going",!0)}else if($e)u(n.win?"So close!":"Try that again","",`+${on(r)} amber`,`<p>${$e.y(pa())}${$e.now&&n.win?`. You got ${$e===null?"":$e.tw.time?n.t.toFixed(1)+" s":$e.now(n,pa())}`:""}</p>`,"","Try again",!1);else if(n.win)Q.lv[bt]=Ye(Q.lv[bt]||0,h),u(`${xt[bt].n} complete!`,h0(h),`+${on(r)} amber`,`<ul><li>\u2605 Reached the finish</li><li>${l?"\u2605":"\u2606"} Grab 35% of the amber (${ft(a*100)}%)</li><li>${c?"\u2605":"\u2606"} Lose 1 heart or fewer (lost ${n.lost})</li></ul>`,"",bt<xt.length-1?"Next river":"Ride the world",!0);else{bt<0&&(o=e>Q.best,o&&(Q.best=e));let p=fi()-e;u(o?"New best!":{croc:"Chomp!",hippo:"Chomp!",shark:"Chomp!",fish:"Fish slap!",swoop:"Swooped!",bomb:"Splash down!",rex:"The T-rex got you!",yeti:"Snowballed!",ufo:"Beamed up!",kraken:"The kraken got you!",rock:"Bonk!",log:"Bonk!"}[n.why]||"Run over","",`${on(e)} m`,`+${on(r)} amber`,bt<0?o?"":`Best ${on(Q.best)} m`:`${on(p)} m from the finish.${p<fi()*.2?" So close!":""}`,"Try again",!1)}Q.amber+=Math.round(r),Q.ms=Q.ms.map(p=>{let x=cs[p.i];if(p.p+=s[x[0]]||0,p.p<x[1])return p;Q.amber+=x[3],Q.md++,f+=`${x[2]}: done! +${x[3]} amber. `;let g=Q.ms.map(v=>v.i),m=Q.mn;for(;g.includes(m%cs.length);)m++;return Q.mn=(m+1)%cs.length,{i:m%cs.length,p:0}}),f&&Vs("mission");let d=vm().filter(p=>!i.includes(p)).map(p=>Sr[p[0]][+p.slice(1)].n);d.length&&(Q.news+=d.length,f+=`Unlocked in your Locker: ${d.join(", ")}!`),f&&(Ce("on").textContent=f),$b(n,e),n.ok&&(Vs("win"),Zb()),ys()}var Zb=()=>{for(let n=0;n<150;n++){let e=nt(pe.d)+oe()*18-9;Yn(e,en(pe.d)+7+oe()*3,-pe.d-oe()*14,oe()*6-3,oe()*7,oe()*4-2,1.8,.12+oe()*.16,1)}},Jb='<path d="M12 21C-6 9 4-3 12 4c8-7 18 5 0 17z" fill="F" stroke="#fff" stroke-width="1.6"/>',_m="",df=0;function Kb(n){if(df-=n,df>0)return;df=.06;let e=pe;Ce("hd").textContent=`${on(fi()>1e8?e.d:Ye(0,fi()-e.d))} m`;{let t=wa().one?1:xs().hp,i=e.hp+"/"+t;i!==_m&&(_m=i,Ce("hp").innerHTML=Array.from({length:Ye(e.hp,t)},(s,r)=>`<svg viewBox="0 0 24 22">${Jb.replace("F",r<e.hp?"#ff2f4f":"#0006")}</svg>`).join("")),Rt("prog",fi()<1e8),Ce("pb").style.transform=`scaleX(${rt(1,e.d/fi())})`}Ce("hs").textContent=$e&&$e.now?$e.now(e,pa()):"",Ce("hg").textContent=on(e.gems),Ce("gb").style.transform=`scaleX(${e.gl/yr()})`;{let t=Q.runs<4&&e.t<9;Rt("glide",e.air&&e.at>.15&&e.t>1||t),Ce("gl").textContent=Q.runs<4?e.air&&e.t>1?"Hold to glide":"Drag to steer":"",Ce("gb").parentNode.hidden=!e.air}}function jb(){for(let[n,e,t]of cn){if(Vs(n==="big"?"":n,e),n==="launch"&&(vr||(Hi=.5),go(.8),e&&rs("Perfect!","",.8)),n==="splash"&&(go(e),vr||(Hi=e*.5)),n==="big"&&rs(`${e.toFixed(1)} s in the air`,"",1.2),n==="hit"&&(ya=1,vr||(Hi=.9),go(.7)),n==="hit"&&window.NATIVE?.buzz("Heavy"),(n==="bite"||n==="jump"||n==="heart")&&window.NATIVE?.buzz("Medium"),n==="boost"&&go(.35),n==="rex"&&rs({rex:"T-rex!",yeti:"Yeti!",ufo:"UFO!",kraken:"Kraken!"}[e],"Get out of the red rings",2.4),n==="rexlose"&&rs("You got away!","+25 amber",1.8),n==="bomb"){let i=nt(e.d)+e.u;vr||(Hi=Ye(Hi,.45));for(let s=0;s<34;s++)Yn(i+oe()*2-1,en(e.d)+.2,-e.d+oe()*2-1,oe()*7-3.5,3+oe()*8,oe()*4-2-pe.v*.4,.8,oe()<.4?.8:.15,.8)}if(n==="bite"){vr||(Hi=.8);for(let i=0;i<50;i++)Yn(nt(pe.d+5)+e+oe()*3-1.5,en(pe.d)+.2,-pe.d-5+oe()*3-1.5,oe()*8-4,3+oe()*8,-pe.v*.7,.8,oe()<.4?.8:.16,.8)}if(n==="fall"&&rs("Waterfall!","Hold to glide",1.3),n==="whale"&&rs("Whale!","",1.2),n==="heart"&&rs("+1 heart","",.9),n==="place"&&rs(xt[e].n,xt[e].y,2.6),n==="gem"){let i=nt(e.d)+e.u;for(let s=0;s<5;s++)Yn(i,e.y,-e.d,oe()*4-2,oe()*4,-pe.v*.8,.35,.07,1)}}cn=[]}var Lf=0,jl=0;function Qb(n,e,t){for(let i=0;i<n;i++)if(J_(e??Bb(),t??(xc||us.has("Space")||us.has("ArrowUp"))),jb(),pe.mode==="over"&&Ft==="play"){x0();return}}function v0(n){window.HALT||requestAnimationFrame(v0);let e=(n-Lf)/1e3;Lf=n;let t=rt(e||.016,.05);if(!document.hidden){if(vs?(Rf+=t,pe.pow=.5-.5*Ee(Rf*2.5),Ce("nd").style.left=`calc(${pe.pow*100}% - 4px)`):Ft==="home"&&(pe.pow=ot(pe.pow,0,.1)),Ft==="play"){jl+=t;let i=ft(jl/Ct);jl-=i*Ct,i&&Qb(i),xm(t,jl/Ct),Kb(t)}else{if(Ft==="over"&&pe.win){pe.v*=tn(-t*.7);let i=en(pe.d);pe.d+=pe.v*t,pe.y=Ye(0,pe.y-6*t),pe.w=en(pe.d)+pe.y}pe.pd=pe.d,pe.pu=pe.u,pe.py=pe.y,pe.pw=pe.w,xm(Ft==="paused"?0:t,1)}cc-=t,cc<0&&_a.classList.remove("on"),Nb(),eM(e*1e3)}}var da=[],nc=50,pf=!1,y0=0;function Df(n){ps=n;let e=Nf[n];e.w&&Dn.getRenderTarget().setSize(e.w,e.h),!e.every!=!!Dn.material.defines.NOREF&&(e.every?delete Dn.material.defines.NOREF:Dn.material.defines.NOREF=1,Dn.material.needsUpdate=!0),Ta(),nc=20,da=[]}function eM(n){if(pf||n>300||n<=0||nc-- >0||(da.push(n),da.length<45))return;let e=da.sort((t,i)=>t-i)[22];y0=Math.round(1e3/e),da=[],!(e<=20)&&(Wt?ps<3?(Df(ps+1),Yh({lite:oc.lite,l:ps})):(pf=!0,e>31&&e<35.5&&(Df(1),Yh({lite:oc.lite,l:1}))):Gi>1?(Gi=Ye(1,Gi*.8),Ta(),nc=20):(Yh({lite:!0,l:0}),Gi>.75?(Gi=.75,Ta(),nc=20):pf=!0))}if(Wt){let n=new Set;St.traverse(e=>{let t=e.material;if(t&&t.isShaderMaterial&&!n.has(t)){n.add(t);let i=t.fragmentShader,s=i.lastIndexOf("}");t.fragmentShader=i.slice(0,s)+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}})}try{Ta(),Ws(),Wt&&(ps&&Df(ps),Qt.compile(St,sn),Qt.setRenderTarget(Dn.getRenderTarget()),Qt.compile(St,sn),Qt.setRenderTarget(null)),window.READY=!0,Ce("lbar").classList.add("full"),Ce("lt").textContent="Let\u2019s surf!",setTimeout(()=>{Ce("load").classList.add("out"),setTimeout(()=>Ce("load").remove(),650)},Ye(350,2200-performance.now())),Ce("c").addEventListener("webglcontextrestored",()=>location.reload()),window.RR={back(){return Ft==="play"?(vs||qf(),!1):Ft==="paused"?(m0(),!1):Ft==="home"?!0:(Ws(),!1)}},requestAnimationFrame(n=>{Lf=n,v0(n)})}catch(n){console.error(n),Ce("lt").textContent="This game needs 3D graphics, which are turned off or unavailable in this browser."}window.bpBugGame=()=>`Rocky Rapids (${$e?$e.n:bt<0?"whole world":xt[bt].n}, ${dc[Q.diff].n}, ${ft(pe.d)} m, ${y0||"?"} fps, picture ${Wt?ps+1:"full"})`;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
