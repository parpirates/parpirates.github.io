// Rendering: assets, materials, sky, sun shadows, reflections, post-processing
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { SunLight } from 'three/addons/lights/SunLight.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { N8AOPass } from './lib/n8ao.js'; import * as LT from './lite.js';
export { THREE };
const V3 = THREE.Vector3;
export const SUN = new V3(-.55, .33, -.77).normalize();
export const S = {
  scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(75, 1, .03, 2600), tex: {}, kit: {}, arms: {}, mats: {}, q: 'high', world: null,
  uTime: { value: 0 }, uWet: { value: 0 }, uLit: { value: .1 }, uRefl: { value: null }, uReflOn: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uSunC: { value: new THREE.Color() }
};
/* ---- distance haze that glows toward the sun ---- */
const SV = `vec3(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)})`;
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFogDepth; varying vec3 vFogW;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogDepth = - mvPosition.z; vFogW = transpose(mat3(viewMatrix)) * mvPosition.xyz;\n#endif';
THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\n uniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogW; \n#ifdef FOG_EXP2\n uniform float fogDensity;\n#else\n uniform float fogNear; uniform float fogFar;\n#endif\n#endif';
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
 #ifdef FOG_EXP2
  float fL = length(vFogW); float fogFactor = 1.0 - exp( - fogDensity * fL * (0.35 + 0.65 * exp(-max(0.0, cameraPosition.y + vFogW.y * .5) * .012)) );
 #else
  float fL = length(vFogW); float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
 #endif
  float fS = pow(max(dot(vFogW / max(fL, .001), ${SV}), 0.0), 6.0);
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * (vec3(1.0) + fS * vec3(1.0, .6, .25)), fogFactor );
#endif`;
/* smooth noise comes from a small texture: one lookup instead of four hashes */
export const uNz = { value: (() => { const n = 256, v = new Float32Array(n * n), d = new Uint16Array(n * n * 2), h = THREE.DataUtils.toHalfFloat; let s = 7; for (let i = 0; i < v.length; i++) { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9E3779B9 | 0; let t = s ^ s >>> 13; t = Math.imul(t, 3266489917); v[i] = ((t ^ t >>> 16) >>> 0) / 4294967296; } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { d[(y * n + x) * 2] = h(v[y * n + x]); d[(y * n + x) * 2 + 1] = h(v[(y + 17 & 255) * n + (x + 37 & 255)]); } const t = new THREE.DataTexture(d, n, n, THREE.RGFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })() };
const NOISE = `uniform sampler2D uNz; float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(uNz,(i+f+.5)/256.,0.).r;}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}`;

const GORGE = `st = mix(vec3(.50, .40, .28), vec3(.66, .55, .40), smoothstep(.3, .7, b1)); st = mix(st, vec3(.60, .34, .16), smoothstep(.55, .85, b2) * .6); st = mix(st, vec3(.30, .27, .22), smoothstep(.6, .85, b3) * .4);
      float stk = vn(vec2((vWP.x + vWP.z) * .9, vWP.y * .05)); st *= mix(1., .36, smoothstep(.55, .85, stk) * .8); st = mix(st, vec3(.20, .26, .10), smoothstep(.58, .80, fbm(vWP.xz * .5 + vWP.y * .4)) * smoothstep(.15, .7, vWN.y + .25) * .7);
      sd = texture2D(uSand, vWP.xz / 4.0).rgb * mix(.7, 1.25, fbm(vWP.xz * .11)); sd = mix(sd, sd * vec3(1.5, .92, .55), smoothstep(.4, .7, vn(vWP.xz * .23)) * .55); flatK = smoothstep(.62, .84, normalize(vWN).y + (vn(vWP.xz * .7) - .5) * .2);`;
/* ---- material library: texture set, metres per tile, roughness, metalness, normal strength ---- */
export const TILE = { asphalt: 4, walk: 3, stone: 2.4, plaster: 4, brick: 2.1, ground: 4, sand: 5, rock: 7, concrete: 4, corr: 3, rust: 2, paint: 2, plate: 2, bark: 1.2, gun: 1, fabric: 1 };
const matCache = {};
export function wm(name, o = {}) { // world material
  const key = name + JSON.stringify(o); if (matCache[key]) return matCache[key];
  const t = (o.tex || name).split('#')[0], T = S.tex;
  const m = new THREE.MeshStandardMaterial({ map: T[t + '_a'], normalMap: T[t + '_n'], roughnessMap: T[t + '_r'], metalnessMap: T[t + '_r'], aoMap: null, roughness: o.rough ?? 1, metalness: o.metal ?? (/(rust|corr|plate|gun)/.test(t) ? .9 : 0), color: o.color ?? 0xffffff, vertexColors: true });
  if (!m.metalness) m.metalnessMap = null;
  if (o.inside) { m.envMapIntensity = .42; m.color.multiplyScalar(.82); }
  m.normalScale.set(o.ns ?? 1, -(o.ns ?? 1)); if (o.side) m.side = o.side; if (o.offset) { m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = o.offset; }
  m.name = name; const ground = /asphalt|walk/.test(t), tri = o.tri;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uNz, uWet: S.uWet, uRefl: S.uRefl, uReflOn: S.uReflOn, uRes: S.uRes, uSand: { value: tri === 'gorge' ? T.ground_a : T.sand_a }, uSandN: { value: T.sand_n || T.ground_n } });
    sh.vertexShader = 'varying vec3 vWP, vWN;\n' + sh.vertexShader.replace('#include <fog_vertex>', `#include <fog_vertex>
      { vec4 q = vec4(transformed, 1.0); vec3 nn = objectNormal;
      #ifdef USE_INSTANCING
        q = instanceMatrix * q; nn = mat3(instanceMatrix) * nn;
      #endif
      vWP = (modelMatrix * q).xyz; vWN = normalize(mat3(modelMatrix) * nn); }`);
    let f = 'varying vec3 vWP, vWN; uniform float uWet, uReflOn; uniform sampler2D uRefl, uSand, uSandN; uniform vec2 uRes; float gPud = 0.0;\n' + NOISE + '\n' + sh.fragmentShader;
    if (tri) f = f.replace('#include <map_fragment>', `
      vec3 bw = pow(abs(normalize(vWN)), vec3(5.0)); bw /= bw.x + bw.y + bw.z; vec3 P = vWP / 9.0, P2 = vWP / 41.0;
      vec3 rk = texture2D(map, P.zy).rgb * bw.x + texture2D(map, P.xy).rgb * bw.z + texture2D(map, P.xz).rgb * bw.y; vec3 rk2 = texture2D(map, P2.zy).rgb * bw.x + texture2D(map, P2.xy).rgb * bw.z + texture2D(map, P2.xz).rgb * bw.y;
      float g = dot(rk, vec3(.33)) * 1.05 + (dot(rk2, vec3(.33)) - .42) * .9; float yy = vWP.y + (vn(vWP.xz * .018) - .5) * 9.0 + (vn(vWP.xz * .11) - .5) * 1.6;
      float b1 = vn(vec2(yy * .16, 3.0)), b2 = vn(vec2(yy * .62, 9.0)), b3 = vn(vec2(yy * 2.1, 5.0));
      vec3 st = mix(vec3(.62, .255, .125), vec3(.80, .50, .31), smoothstep(.3, .7, b1)); st = mix(st, vec3(.86, .69, .50), smoothstep(.62, .8, b2) * .65); st = mix(st, vec3(.42, .15, .085), smoothstep(.66, .85, b3) * .45);
      vec3 sd = mix(texture2D(uSand, vWP.xz / 5.0).rgb, texture2D(uSand, vWP.zx / 23.0).rgb, .35) * mix(.62, 1.25, fbm(vWP.xz * .06)) * mix(vec3(1.), vec3(.86, .92, .86), smoothstep(.5, .75, vn(vWP.xz * .021))) * vec3(1.0, .82, .68); float flatK = smoothstep(.80, .93, normalize(vWN).y + (vn(vWP.xz * .7) - .5) * .16);
      ${tri === 'gorge' ? GORGE : ''} diffuseColor.rgb *= mix(st * g * 2.0, sd, flatK); `).replace('#include <normal_fragment_maps>', `
      { vec3 nx = texture2D(normalMap, P.zy).xyz * 2. - 1., ny = texture2D(normalMap, P.xz).xyz * 2. - 1., nz = texture2D(normalMap, P.xy).xyz * 2. - 1.; vec3 sn = texture2D(uSandN, vWP.xz / 5.0).xyz * 2. - 1.; ny = mix(ny, sn, flatK);
        vec3 n0 = normalize(vWN); vec3 w = normalize(n0 + 1.1 * (vec3(0., nx.y, nx.x) * bw.x + vec3(ny.x, 0., -ny.y) * bw.y + vec3(nz.x, nz.y, 0.) * bw.z)); normal = normalize((viewMatrix * vec4(w, 0.)).xyz); }`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = .93;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = 0.;');
    else f = f.replace('#include <map_fragment>', `#include <map_fragment>
      { float mac = fbm(vWP.xz * .09 + vWP.y * .13); diffuseColor.rgb *= mix(${t === 'stone' || t === 'plaster' ? '.86, 1.10' : '.74, 1.22'}, mac);
      ${t === 'asphalt' && name === 'asphalt' ? `float lum = dot(diffuseColor.rgb, vec3(.33)); diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, .6) * 1.55; vec2 ap = vWP.xz; float pt = step(.80, h21(floor(ap / vec2(7.3, 5.1)) + 3.)) * step(.08, fract(ap.x / 7.3)) * step(fract(ap.x / 7.3), .62) * step(.1, fract(ap.y / 5.1)) * step(fract(ap.y / 5.1), .7); diffuseColor.rgb *= mix(1., .62, pt); float ck = abs(fbm(ap * .55) - .5); ck = min(ck, abs(fbm(ap * .9 + 17.) - .52) * 1.3); diffuseColor.rgb *= mix(.42, 1., smoothstep(.0, .012, ck)); float oil = smoothstep(.66, .80, vn(ap * .9 + 40.)) * vn(ap * 3.1); diffuseColor.rgb *= 1. - .35 * oil;` : ''}
      ${/^(brick|stone|plaster|concrete)$/.test(t) && !/#/.test(name) ? `if (abs(vWN.y) < .5) { float hz = dot(vWP.xz, vec2(-vWN.z, vWN.x)); float dr = vn(vec2(hz * 2.3, vWP.y * .16)) * vn(vec2(hz * 7.1, vWP.y * .07 + 9.)); diffuseColor.rgb *= 1. - .34 * smoothstep(.28, .62, dr); float gr = exp(-max(vWP.y, 0.) * 1.15) * (.55 + .6 * vn(vec2(hz * 1.4, vWP.y * 2.))); diffuseColor.rgb *= mix(vec3(1.), vec3(.52, .49, .45), clamp(gr, 0., .85)); }` : ''}
      ${name === 'walk' ? 'float gm = smoothstep(.74, .80, vn(vWP.xz * 6.3)) * step(.5, vn(vWP.xz * .4)); diffuseColor.rgb *= 1. - .38 * gm;' : ''} }`);
    if (ground || t === 'stone') f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      if (uWet > 0.) { float up = smoothstep(.6, .95, normalize(vWN).y); gPud = smoothstep(.50, .60, fbm(vWP.xz * .23 + 3.)) * up * uWet; diffuseColor.rgb *= mix(1., mix(.60, .36, gPud), uWet * up); roughnessFactor = mix(roughnessFactor, mix(.30, .035, gPud), uWet * up); }`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(mix(normal, nonPerturbedNormal, gPud * .97));')
      .replace('#include <opaque_fragment>', !ground ? '#include <opaque_fragment>' : `if (uReflOn > 0. && uWet > 0. && vWN.y > .9) { vec3 vd = normalize(cameraPosition - vWP); float fr = .025 + .975 * pow(1. - max(vd.y, 0.), 5.); vec3 wn = (vec4(normal, 0.) * viewMatrix).xyz; vec2 uv = gl_FragCoord.xy / uRes; uv.y = 1. - uv.y; float rg = 1. - gPud; uv += wn.xz * mix(.05, .02, gPud); 
        vec3 rc = texture2D(uRefl, uv, rg * 3.4).rgb * .5 + texture2D(uRefl, uv + vec2(0., .012 + rg * .05), rg * 4.).rgb * .3 + texture2D(uRefl, uv - vec2(0., .012 + rg * .04), rg * 4.).rgb * .2; float k = fr * mix(.42, 1., gPud); outgoingLight = mix(outgoingLight, rc, clamp(k * 1.7, 0., .92)); }
      #include <opaque_fragment>`);
    if (o.inside) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n { float up = normalize(vWN).y; totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .93, .82) * (.20 + .13 * max(up, 0.) - .06 * max(-up, 0.)) * (.7 + .5 * vn(vWP.xz * .33 + 5.)); }');
    sh.fragmentShader = f;
  };
  m.customProgramCacheKey = () => (o.inside ? 'I' : '') + (name === 'asphalt' ? 'A' : name === 'walk' ? 'K' : '') + (/^(brick|stone|plaster|concrete)$/.test(name) ? 'D' : '') + 'w' + (tri || '') + (ground ? 'g' : t === 'stone' ? 'h' : '') + (t === 'stone' || t === 'plaster' ? 's' : ''); m.userData.shared = 1; return matCache[key] = m;
}
/* windows with fake rooms behind the glass */
export function glassMat(kind) {
  const key = 'glass' + kind; if (matCache[key]) return matCache[key];
  const m = new THREE.MeshStandardMaterial({ color: kind === 'tower' ? 0x1a1e24 : 0x05070a, roughness: .05, metalness: kind === 'tower' ? .55 : .1, vertexColors: false, envMapIntensity: 1.25 });
  m.onBeforeCompile = sh => {
    sh.uniforms.uLit = S.uLit; sh.uniforms.uNz = uNz;
    sh.vertexShader = 'attribute vec3 color; varying vec3 vC, vWP, vWN; varying vec2 vU;\n' + sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n vC = color; vU = uv; vWP = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    const room = `vec3 N = normalize(vWN), T = normalize(cross(vec3(0,1,0), N)), D = normalize(vWP - cameraPosition); vec3 d = vec3(dot(D, T), D.y, -dot(D, N)); vec2 sz = max(vC.rg * 10., vec2(.5)); vec2 c = floor(vU), q = fract(vU); vec2 sd = c + floor(vC.b * 97.) * 7.13;
      float r1 = h21(sd), r2 = h21(sd + 31.7), r3 = h21(sd + 11.3), dep = 3.5 + r2 * 3.; vec3 o = vec3(q * sz, 0.); vec3 id = 1. / (abs(d) + 1e-4) * sign(d + 1e-6); vec3 t3 = vec3(((d.x > 0. ? sz.x : 0.) - o.x) * id.x, ((d.y > 0. ? sz.y : 0.) - o.y) * id.y, dep / max(d.z, .02)); float tt = min(t3.x, min(t3.y, t3.z)); vec3 h = o + d * tt;
      float lit = step(1. - uLit, r1); vec3 lampC = mix(vec3(1., .66, .34), vec3(.85, .93, 1.), step(.62, r3)); vec3 wall = mix(vec3(.55, .48, .40), vec3(.42, .46, .50), r2) * (.6 + .4 * r3); vec3 col;
      if (tt == t3.z) { col = wall; vec2 b = h.xy / sz; float f = step(.12 + .2 * r1, b.x) * step(b.x, .5 + .4 * r2) * step(b.y, .38 + .2 * r3); col *= mix(1., .35, f); float pic = step(abs(b.x - .72), .10) * step(abs(b.y - .62), .11); col = mix(col, vec3(r2, r3, r1) * .6, pic); }
      else if (tt == t3.y) col = d.y > 0. ? vec3(.8) + 5. * lit * step(abs(h.x / sz.x - .5), .28) * step(abs(h.z / dep - .5), .12) : vec3(.20, .15, .11); else col = wall * .8;
      vec3 lp = vec3(sz.x * .5, sz.y * .92, dep * .5); float ld = length(h - lp); col *= lit * lampC * 2.4 / (.6 + ld * ld * .35) + .05; float cur = step(.55, r2) * step(q.y, 1.) * (step(q.x, .16 + .14 * r3) + step(.84 - .14 * r3, q.x)); col = mix(col, vec3(.55, .5, .44) * (lit * lampC * .55 + .10), clamp(cur, 0., 1.)); float bl = step(.72, r3) * step(1. - .55 * r1, q.y); col = mix(col, vec3(.62, .6, .55) * (lit * lampC * .5 + .12), bl);`;
    const tower = `vec2 c = floor(vU), q = fract(vU); float bs = floor(vC.b * 97.); vec2 sd = c + bs * 3.7; float cw = step(.42, fract(vC.b * 7.31)); vec2 mg = mix(vec2(.16, .22), vec2(.035, .07), cw); float w = smoothstep(mg.x, mg.x + .015, q.x) * smoothstep(mg.x, mg.x + .015, 1. - q.x) * smoothstep(mg.y, mg.y + .015, q.y) * smoothstep(.0, .015, mix(.80, .97, cw) - q.y); float r1 = h21(sd), r2 = h21(sd + 5.7), fl = step(.86, h21(vec2(c.y, bs))); float lit = step(1. - uLit * .85, r1) + fl * step(.25, r2); vec3 lampC = mix(vec3(1., .70, .40), vec3(.82, .92, 1.), step(.55, r2)); vec3 col = w * min(lit, 1.) * lampC * (.10 + 1.0 * r2 * r2) * (.45 + .55 * q.y);`;
    sh.fragmentShader = 'varying vec3 vC, vWP, vWN; varying vec2 vU; uniform float uLit;\n' + NOISE + '\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { ${kind === 'tower' ? tower + ' totalEmissiveRadiance += col * .9; roughnessFactor = mix(.75, .08, w); metalnessFactor *= w; diffuseColor.rgb = mix(mix(vec3(.34,.31,.28), vec3(.10,.11,.12), cw) * (.5 + 1.0 * vC.r), mix(vec3(.10,.115,.13), mix(vec3(.24,.34,.42), vec3(.30,.36,.36), fract(vC.b * 3.7)), cw) * (.85 + .3 * r2), w); metalnessFactor = mix(metalnessFactor, .92 * w, cw); roughnessFactor = mix(roughnessFactor, mix(.5, .07 + .05 * r1, w), cw);' : room + ' totalEmissiveRadiance += col * .85;'} }`);
  };
  m.customProgramCacheKey = () => key; return matCache[key] = m;
}
export function leafMat(tex, o = {}) {
  const key = 'leaf' + tex + JSON.stringify(o); if (matCache[key]) return matCache[key];
  const m = new THREE.MeshStandardMaterial({ map: S.tex[tex], alphaTest: .42, side: THREE.DoubleSide, roughness: .85, metalness: 0, color: o.color ?? 0xffffff }); if (o.boost) m.color.multiplyScalar(o.boost);
  const sway = 'uniform float uTime;\n', body = `#include <begin_vertex>
    { vec3 wp = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz; float a = ${(o.amp ?? .06).toFixed(3)} * ${o.grass ? '(1. - uv.y)' : '1.'}; transformed += a * vec3(sin(uTime * 1.7 + wp.x * .6 + wp.z * .4), .4 * sin(uTime * 2.3 + wp.x), cos(uTime * 1.4 + wp.z * .5 + wp.x * .3)); }`;
  m.onBeforeCompile = sh => { sh.uniforms.uTime = S.uTime; sh.uniforms.uSunC = S.uSunC; sh.vertexShader = sway + sh.vertexShader.replace('#include <begin_vertex>', body);
    sh.fragmentShader = 'uniform vec3 uSunC;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { vec3 vd = normalize((vec4(-vViewPosition, 0.) * viewMatrix).xyz); totalEmissiveRadiance += diffuseColor.rgb * uSunC * (.035 + .16 * pow(max(dot(vd, ${SV}), 0.), 3.)); }`).replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n #ifdef DOUBLE_SIDED\n normal *= faceDirection;\n #endif'); };
  m.customProgramCacheKey = () => key; return matCache[key] = m;
}
export function waterMat(c = 0x1c241a) {
  const m = new THREE.MeshStandardMaterial({ color: c, roughness: .12, metalness: .0, normalMap: S.tex.water_n }); m.normalScale.setScalar(.22);
  m.onBeforeCompile = sh => { sh.uniforms.uTime = S.uTime; sh.fragmentShader = 'uniform float uTime;\n' + sh.fragmentShader.replace('#include <normal_fragment_maps>', `vec3 mapN = (texture2D(normalMap, vNormalMapUv + uTime * vec2(.012, .02)).xyz + texture2D(normalMap, vNormalMapUv * 2.3 - uTime * vec2(.02, .013)).xyz) - 1.; mapN.xy *= normalScale; normal = normalize(tbn * mapN);`); }; return m;
}
/* ---- model materials ---- */
const PM = {
  gun: ['gun', .62, .75, 0x9a9da2], black: ['gun', .95, .05, 0x6e6e70], tan: [0, .62, 0, 0x8a7352], steel: [0, .32, 1, 0xa8acb0], olive: ['paint2', .58, .15, 0x565b41], yellow: [0, .5, 0, 0xc98d12], rubber: [0, .92, 0, 0x17171a], rim: [0, .42, .8, 0x5a5c5e], dark: [0, .85, 0, 0x0b0b0c],
  white: [0, .5, 0, 0xc9c7c0], concreteP: ['plaster', 1, 0, 0x9c988e], rust: ['rust', 1, .6, 0xffffff], paint: ['paint', 1, 0, 0xffffff], glove: ['fabric', .95, 0, 0x5b5a55], sleeve: ['fabric', 1, 0, 0x7d8468], brass: [0, .3, 1, 0xd6a04a]
};
const EM = { em_red: [1, .05, .02, 5], em_green: [.1, 1, .35, 3], em_white: [1, .95, .85, 4], em_taxi: [1, .72, .25, 3.2], em_cool: [.5, .85, 1, 4], em_amber: [1, .32, .04, 5], em_warm: [1, .7, .4, 5] };
export function pm(n) {
  if (S.mats[n]) return S.mats[n]; let m;
  if (EM[n]) { const e = EM[n]; m = new THREE.MeshBasicMaterial({ color: new THREE.Color(e[0] * e[3], e[1] * e[3], e[2] * e[3]) }); }
  else if (n === 'sight') m = new THREE.MeshStandardMaterial({ color: 0x9fc4d8, transparent: true, opacity: .10, roughness: .05, depthWrite: false });
  else if (/^glass/.test(n)) m = new THREE.MeshPhysicalMaterial({ color: 0x0a0e10, roughness: .04, metalness: .2, clearcoat: 1, envMapIntensity: 1.3 });
  else if (n === 'lens') m = new THREE.MeshPhysicalMaterial({ color: 0x101a30, roughness: .03, metalness: .4, clearcoat: 1, iridescence: 1 });
  else if (/^(body|orange|red)$/.test(n)) m = new THREE.MeshPhysicalMaterial({ color: { body: 0xffffff, orange: 0xc2400a, red: 0x9c1410 }[n], roughness: .38, metalness: .25, clearcoat: 1, clearcoatRoughness: .06, vertexColors: true });
  else { const d = PM[n] || PM.gun, T = S.tex; m = new THREE.MeshStandardMaterial({ color: d[3], roughness: d[1], metalness: d[2], vertexColors: true }); const t = d[0]; if (t && T[t + '_a']) { m.map = T[t + '_a']; m.normalMap = T[t + '_n']; m.roughnessMap = T[t + '_r']; if (t === 'gun') { m.map = null; m.normalMap = T.gun_n; m.normalScale.set(.6, -.6); m.color.multiplyScalar(n === 'black' ? .16 : .24); } } if (n === 'olive') { m.normalMap = T.plaster_n; m.normalScale.set(.35, -.35); m.roughnessMap = T.plaster_r; m.roughness = .75; } if (/glove|sleeve/.test(n)) { m.map = null; m.color.multiplyScalar(.42); } }
  m.name = n; return S.mats[n] = m;
}
/* ---- loading ---- */
export async function load(progress) {
  let done = 0, total = 0; const jobs = [], tr = (w, p) => { total += w; jobs.push(p.then(r => { done += w; progress(done / total); return r; })); };
  const img = async (url, sm) => { const r = await fetch(url); if (!r.ok) throw new Error('Could not load ' + url); const b = await r.blob(); try { return await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none', ...(sm ? { resizeWidth: 512, resizeHeight: 512, resizeQuality: 'high' } : {}) }); } catch { return await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(b); }); } };
  const tex = (n, srgb) => img(`assets/${n}.webp`, S.q === 'low' && !/sky|leaf|grass|mech/.test(n)).then(b => { const t = new THREE.Texture(b); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = S.q === 'low' ? 2 : 8; t.needsUpdate = true; S.tex[n] = t; });
  for (const n of ['asphalt', 'walk', 'stone', 'plaster', 'brick', 'ground', 'rock', 'concrete', 'corr', 'rust', 'paint', 'plate', 'gun', 'fabric']) for (const k of 'anr') tr(1, tex(`${n}_${k}`, k === 'a'));
  for (const n of ['bark_a', 'leaf_a', 'grass_a', 'sand_a', 'mech_a', 'mech_e', 'sky_dawn', 'sky_desert', 'sky_night']) tr(1, tex(n, !n.startsWith('sky'))); for (const n of ['bark_n', 'water_n', 'mech_n', 'mech_r']) tr(1, tex(n));
  const sky = {}; for (const n of ['dawn', 'desert', 'night']) tr(1, fetch(`assets/sky_${n}.json`).then(r => r.json()).then(j => sky[n] = j)); S.sky = sky;
  const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder); L.register(p => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return { name: 'imgtag' }; });
  const G = {}; const glb = n => fetch(`assets/${n}.json`).then(r => { if (!r.ok) throw new Error('Could not load ' + n); return r.json(); }).then(j => { const t = atob(j[0]), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return L.parseAsync(b.buffer, ''); }).then(g => G[n] = g);
  for (const [n, w] of [['kit', 6], ['air', 3], ['boat', 2], ['arms', 3], ['guns', 4], ['gear', 3], ['gearlo', 1], ['soldier', 4], ['car', 6], ['mech', 5]]) tr(w, glb(n)); await Promise.all(jobs);
  S.tex.sand_n = S.tex.ground_n; S.tex.sand_r = S.tex.ground_r; S.tex.bark_r = S.tex.walk_r;
  // flatten kit models to one geometry per material
  for (const o of [...G.kit.scene.children, ...G.air.scene.children, ...G.boat.scene.children]) S.kit[o.name] = flat(o, m => pm(m.name));
  for (const o of [...G.arms.scene.children]) { o.position.set(0, 0, 0); o.traverse(q => { if (q.isMesh) { const n = q.name.split('__')[1]?.replace(/[._]?\d+$/, '') || q.material.name; q.material = pm(n === 'glass' ? 'sight' : n); } }); S.arms[o.name] = o; }
  S.kit.wasp = flat(S.arms.wasp, m => m); S.kit.medkit = flat(S.arms.medkit, m => m); S.kit.ammo = flat(S.arms.ammo, m => m); S.kit.casing = flat(S.arms.casing, m => m); S.gunRoot = G.guns.scene; S.gearRoot = G.gear.scene; S.gearLo = G.gearlo.scene;
  buildCar(G.car.scene); S.soldier = G.soldier; S.mech = G.mech;
  G.soldier.scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.material = new THREE.MeshStandardMaterial({ map: o.material.map, normalMap: o.material.normalMap, color: 0xffffff, roughness: /isor/.test(o.material.name) ? .12 : .82, metalness: /isor/.test(o.material.name) ? .6 : .05 }); if (/isor/.test(o.name)) { o.material.color.set(0x140604); o.material.emissive.set(0xff2a08); o.material.emissiveIntensity = .55; } } });
  const T = S.tex, mm = new THREE.MeshStandardMaterial({ map: T.mech_a, normalMap: T.mech_n, roughnessMap: T.mech_r, metalnessMap: T.mech_r, emissiveMap: T.mech_e, emissive: 0xffffff, emissiveIntensity: 6, roughness: 1, metalness: 1, normalScale: new THREE.Vector2(1, -1) });
  G.mech.scene.traverse(o => { if (o.isMesh) { o.material = /Shadeless/.test(o.material.name) ? new THREE.MeshBasicMaterial({ color: 0x020202 }) : mm; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } });
}
export function flat(root, matf, inv) { // merge every mesh under root by material, in root space
  root.updateMatrixWorld(true); const by = new Map; const iw = (inv || new THREE.Matrix4());
  root.traverse(o => { if (!o.isMesh) return; const g = floatGeo(o.geometry); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(iw, o.matrixWorld)); const m = matf(o.material, o); if (!m) return; (by.get(m) || by.set(m, []).get(m)).push(g); });
  return [...by].map(([mat, gs]) => ({ mat, geo: gs.length > 1 ? mergeGeometries(gs) : gs[0] }));
}
function floatGeo(g) {
  const n = g.attributes.position.count, out = new THREE.BufferGeometry(); const cp = (a, k, d) => { const r = new Float32Array(n * k); if (a) for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) r[i * k + j] = a.getComponent(i, j); else r.fill(d); return new THREE.BufferAttribute(r, k); };
  out.setAttribute('position', cp(g.attributes.position, 3)); out.setAttribute('normal', cp(g.attributes.normal, 3, 0)); out.setAttribute('uv', cp(g.attributes.uv, 2, 0)); out.setAttribute('color', cp(g.attributes.color, 3, 1)); out.setIndex(g.index ? Array.from(g.index.array) : [...Array(n).keys()]); return out;
}
function buildCar(root) {
  root.updateMatrixWorld(true); const W = {}, box = new THREE.Box3().setFromObject(root); const kill = []; root.traverse(o => { if (/License|Emblem/.test(o.name)) kill.push(o); if (/^Wheel(Front|Rear)[LR]$/.test(o.name)) W[o.name] = o; }); kill.forEach(o => o.parent.remove(o));
  const mm = new Map, mf = m => { if (mm.has(m)) return mm.get(m); const c = m.clone(); c.aoMap = null; if (/Glass/.test(m.name)) { c.transparent = false; c.opacity = 1; c.color.set(0x080b0d); c.roughness = .04; c.metalness = .3; } if (/Brakelight/.test(m.name)) { c.emissive.set(0xff1505); c.emissiveIntensity = 3; } if (/Headlight/.test(m.name)) { c.emissive.set(0xffffff); c.emissiveIntensity = 3; } mm.set(m, c); return c; };
  const wheels = {}; for (const n in W) { const w = W[n], b = new THREE.Box3().setFromObject(w), c = b.getCenter(new V3); wheels[n] = { at: c.clone(), r: (b.max.y - b.min.y) / 2, parts: flat(w, mf, new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)) }; } for (const n in W) W[n].parent.remove(W[n]);
  S.car = { parts: flat(root, mf), wheels, box };
}
export function obj(parts, shadow = true) { const g = new THREE.Group; for (const p of parts) { const m = new THREE.Mesh(p.geo, p.mat); m.castShadow = shadow; m.receiveShadow = true; g.add(m); } return g; }
export const model = n => obj(S.kit[n]);

/* ---- renderer ---- */
let smaa, tier = 0, fr = 0, R, comp, bloom, fin, ray, ao, pmrem, envRT, sun, dome, scale = 1, refRT, refCam, passR; export const renderer = () => R;
export function initRenderer(cv) {
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); R.toneMapping = THREE.AgXToneMapping; R.shadowMap.enabled = S.q !== 'low'; R.shadowMap.type = THREE.PCFShadowMap; R.info.autoReset = false; pmrem = new THREE.PMREMGenerator(R);
  sun = new SunLight(0xffffff, 1); sun.position.copy(SUN); sun.castShadow = S.q !== 'low'; sun.shadow.mapSize.setScalar({ low: 512, medium: 1536, high: 2048 }[S.q]); sun.shadow.camera.far = S.q === 'high' ? 170 : 110; sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; sun.shadow.radius = 1.6; LT.stagger(sun, R.shadowMap); S.scene.add(sun, S.camera); S.sun = sun;
  dome = new THREE.Mesh(new THREE.SphereGeometry(2300, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { m: { value: null }, off: { value: 0 }, k: { value: 1 }, sc: { value: new THREE.Color }, fc: { value: new THREE.Color }, fk: { value: .5 }, mx: { value: 24 } },
    vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 d; uniform sampler2D m; uniform float off,k,fk,mx; uniform vec3 sc,fc; void main(){ vec3 n=normalize(d); vec2 uv=vec2(atan(n.z,n.x)/6.2831853+.5-off,.5-asin(clamp(n.y,-1.,1.))/3.1415927); vec3 c=pow(textureLod(m,vec2(fract(uv.x),clamp(uv.y,.001,.999)),0.).rgb,vec3(2.2)); c=min(c/(1.002-c),vec3(24.))*k; c=c/(1.+c/mx); float s=max(dot(n,${SV}),0.); c+=sc*(smoothstep(.99965,.9999,s)*60.+pow(s,900.)*3.+pow(s,60.)*.35+pow(s,9.)*.10); vec3 hz=fc*(1.+pow(s,6.)*vec3(1.,.6,.25)); c=mix(c,hz,fk*exp(-max(n.y,0.)*11.)); gl_FragColor=vec4(c,1.); }` }));
  dome.frustumCulled = false; dome.renderOrder = -10; dome.userData.keep = 1; S.scene.add(dome);
}
export function setSky(name, o) { // o: k, sunColor, sunI, env, fog, density, haze, exposure
  const j = S.sky[name], raw = atob(j.rgbe), W = j.w, H = j.h, off = Math.atan2(SUN.z, SUN.x) / 6.2831853 + .5 - j.sun[0], d = new Uint16Array(W * H * 4), th = THREE.DataUtils.toHalfFloat, sh = Math.round(off * W);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = ((H - 1 - y) * W + ((x - sh) % W + W) % W) * 4, e = Math.pow(2, raw.charCodeAt(s + 3) - 128) / 255 * o.k, i = (y * W + x) * 4; d[i] = th(raw.charCodeAt(s) * e); d[i + 1] = th(raw.charCodeAt(s + 1) * e); d[i + 2] = th(raw.charCodeAt(s + 2) * e); d[i + 3] = th(1); }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true;
  envRT?.dispose(); envRT = pmrem.fromEquirectangular(t); S.scene.environment = envRT.texture; S.scene.environmentIntensity = o.env; t.dispose();
  const u = dome.material.uniforms; u.m.value = S.tex['sky_' + name]; u.off.value = off; u.k.value = o.k; u.sc.value.set(o.sunColor).multiplyScalar(o.disk ?? 1); u.fc.value.set(o.fog); u.fk.value = o.haze ?? .5; u.mx.value = o.mx ?? 24; sun.color.set(o.sunColor); sun.intensity = o.sunI; S.uSunC.value.set(o.sunColor).multiplyScalar(o.sunI);
  S.scene.fog = new THREE.FogExp2(new THREE.Color(o.fog), o.density); R.toneMappingExposure = o.exposure; S.look = o; if (ray) ray.uniforms.k.value = o.rays ?? 0;
}
export function captureEnv(at, k = 1) { // use the finished street itself as the reflection source
  const rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), c = new THREE.CubeCamera(.3, 2500, rt); c.position.copy(at); const en = R.shadowMap.enabled; S.uReflOn.value = 0; sun.shadow.all(); c.update(R, S.scene); const old = envRT; envRT = pmrem.fromCubemap(rt.texture); S.scene.environment = envRT.texture; S.scene.environmentIntensity = k; old.dispose(); rt.dispose(); R.shadowMap.enabled = en;
}
const QV = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function setupPost() {
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); comp = new EffectComposer(R, rt);
  if (S.q === 'low') comp.addPass(passR = new RenderPass(S.scene, S.camera)); else { ao = new N8AOPass(S.scene, S.camera, 4, 4); Object.assign(ao.configuration, { aoRadius: 2.2, distanceFalloff: 1, intensity: 2.6, halfRes: true, gammaCorrection: false, color: new THREE.Color(0, 0, 0) }); ao.setQualityMode(S.q === 'high' ? 'Medium' : 'Performance'); comp.addPass(ao); comp.addPass(passR = new RenderPass(S.scene, S.camera)); passR.enabled = false; }
  bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .16, .7, 1.4); comp.addPass(bloom);
  ray = new ShaderPass({ uniforms: { tDiffuse: { value: null }, s: { value: new THREE.Vector3 }, k: { value: S.look?.rays ?? 0 }, t: { value: 0 } }, vertexShader: QV, fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform vec3 s; uniform float k,t; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2))+t)*43758.5);} void main(){ vec4 c=texture2D(tDiffuse,vUv); if(k>0.&&s.z>0.){ vec2 d=(s.xy-vUv)*.055; vec2 p=vUv+d*h(gl_FragCoord.xy); vec3 a=vec3(0.); float w=1.; for(int i=0;i<16;i++){ vec3 q=min(texture2D(tDiffuse,p).rgb,vec3(6.)); a+=max(q-1.1,0.)*w; w*=.93; p+=d; } float f=1.-smoothstep(.1,.95,distance(s.xy,vUv)); c.rgb+=a*k*.028*f*s.z; } gl_FragColor=c; }` }); comp.addPass(ray); if (S.q === 'low') ray.enabled = false;
  comp.addPass(new OutputPass());
  fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2 }, t: { value: 0 }, hurt: { value: 0 }, low: { value: 0 }, flash: { value: 0 }, slow: { value: 0 }, speed: { value: 0 }, scope: { value: 0 }, asp: { value: 1 }, warm: { value: new THREE.Vector3(1, 1, 1) } }, vertexShader: QV, fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 px; uniform float t,hurt,low,flash,slow,speed,scope,asp; uniform vec3 warm; varying vec2 vUv;
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){ vec2 c=vUv-.5; float r=dot(c,c); vec2 o=c*r*(.006+.03*hurt+.035*slow); vec3 a=vec3(texture2D(tDiffuse,vUv-o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+o).b);
     vec3 b=(texture2D(tDiffuse,vUv+vec2(px.x,0.)).rgb+texture2D(tDiffuse,vUv-vec2(px.x,0.)).rgb+texture2D(tDiffuse,vUv+vec2(0.,px.y)).rgb+texture2D(tDiffuse,vUv-vec2(0.,px.y)).rgb)*.25; a=clamp(a+(a-b)*.18,0.,1.);
     if(speed>.01){ vec3 s=a; for(int i=1;i<7;i++) s+=texture2D(tDiffuse,vUv-c*float(i)*.012*speed*smoothstep(.02,.25,r)).rgb; a=s/7.; }
     float l=dot(a,vec3(.3,.6,.1)); a=mix(vec3(l),a,1.24); a=mix(a,a*a*(3.-2.*a),.44); a*=mix(vec3(.95,1.,1.06),warm,smoothstep(.12,.7,l)); a=mix(a,vec3(l)*vec3(.62,.86,1.15),slow*.55); a=mix(a,vec3(l)*vec3(1.05,.95,.92),low*.6);
     a*=1.-smoothstep(.16,.8,r*1.35)*.24; a=mix(a,vec3(.36,.012,.008),smoothstep(.10,.5,r)*clamp(hurt+low*.35,0.,.85)); a+=flash;
     if(scope>.5){ vec2 q=vec2(c.x*asp,c.y); float d=length(q); float in_=1.-smoothstep(.40,.408,d); float x=max(step(abs(q.x),.0008)*step(.02,abs(q.y)),step(abs(q.y),.0008)*step(.02,abs(q.x))); x=max(x,max(step(abs(q.x),.003)*step(.16,abs(q.y)),step(abs(q.y),.003)*step(.16,abs(q.x)))); a=mix(a*(1.-.85*x),vec3(0.),1.-in_); a+=vec3(1.,.08,.03)*smoothstep(.0035,.0015,d); }
     a+=(h(gl_FragCoord.xy+fract(t)*517.)-.5)*.030*(1.1-l); gl_FragColor=vec4(a,1.); }` }); comp.addPass(fin); S.post = fin.uniforms;
  if (S.q !== 'low') comp.addPass(smaa = new SMAAPass());
  refRT = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); refCam = new THREE.PerspectiveCamera; S.uRefl.value = refRT.texture; resize();
}
export function resize() { const w = innerWidth, h = innerHeight, mx = { low: .8, medium: 1, high: 1.5 }[S.q], pr = Math.min(devicePixelRatio || 1, mx) * scale; R.setPixelRatio(pr); R.setSize(w, h, false); S.camera.aspect = w / h; S.camera.updateProjectionMatrix(); if (comp) { comp.setPixelRatio(pr); comp.setSize(w, h); fin.uniforms.px.value.set(1 / (w * pr), 1 / (h * pr)); fin.uniforms.asp.value = w / h; S.uRes.value.set(w * pr, h * pr); const k = S.q === 'high' ? .5 : .33; refRT.setSize(Math.max(8, w * pr * k | 0), Math.max(8, h * pr * k | 0)); } }
export const getScale = () => scale; export const setScale = s => { if (Math.abs(s - scale) > .03) { scale = s; resize(); } };
/* detail tiers: 0 everything, 1 no ambient shading or sun shafts, 2 no street mirror or edge smoothing, 3 and 4 shorter view of small things, slower shadows */
export function setTier(t) { tier = t; LT.K.view = [1, .85, .7, .55, .45][t]; if (!comp) return; if (ao) { ao.enabled = t < 1; passR.enabled = !ao.enabled; } if (smaa) smaa.enabled = t < 2; bloom.enabled = t < 4; }
export async function warm() { // upload pictures and build every shader while the loading screen is up
  for (const n in S.tex) if (S.tex[n].image) R.initTexture(S.tex[n]); R.setRenderTarget(comp.renderTarget1); try { await Promise.race([R.compileAsync(S.scene, S.camera), new Promise(r => setTimeout(r, 9000))]); } catch (e) { console.warn(e); } R.setRenderTarget(null); sun.shadow.all(); render(0); }
const _p = new V3, _d = new V3;
export function render(t) {
  R.info.reset(); const cam = S.camera; cam.updateMatrixWorld(); dome.position.copy(cam.position); fin.uniforms.t.value = ray.uniforms.t.value = t % 10;
  _p.copy(cam.position).addScaledVector(SUN, 1000).project(cam); cam.getWorldDirection(_d); const f = _d.dot(SUN); ray.uniforms.s.value.set(_p.x * .5 + .5, _p.y * .5 + .5, THREE.MathUtils.smoothstep(f, .15, .7));
  ray.enabled = S.q !== 'low' && tier < 1 && ray.uniforms.k.value > 0 && ray.uniforms.s.value.z > 0; fr++; const far = sun.castShadow ? sun.shadow.pick(cam, [3, 4, 5, 6, 8][tier], tier > 2 ? 1 : 0) : []; const lost = []; if (far[0] === 1) for (const o of S.world.small) if (o.castShadow) { o.castShadow = false; lost.push(o); }
  if (S.uWet.value > 0 && S.q !== 'low' && tier < 2 && cam.position.y < 60) { if (tier && fr & 1) S.uReflOn.value = 1; else { // mirrored view for wet streets
    refCam.copy(cam, false); refCam.matrixAutoUpdate = false; refCam.projectionMatrix.copy(cam.projectionMatrix); refCam.projectionMatrixInverse.copy(cam.projectionMatrixInverse); const M = new THREE.Matrix4().makeScale(1, -1, 1); refCam.matrixWorld.multiplyMatrices(M, cam.matrixWorld).multiply(new THREE.Matrix4().makeScale(1, -1, 1)); refCam.matrixWorldInverse.copy(refCam.matrixWorld).invert(); refCam.matrixWorldAutoUpdate = false;
    const hide = []; for (const o of S.world.noReflect) if (o.visible) { o.visible = false; hide.push(o); } const vm = S.vm?.visible; if (S.vm) S.vm.visible = false; S.uReflOn.value = 0; const au = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; const tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping;
    R.setRenderTarget(refRT); R.clear(); R.render(S.scene, refCam); R.setRenderTarget(null); R.toneMapping = tm; R.shadowMap.autoUpdate = au; hide.forEach(o => o.visible = true); if (S.vm) S.vm.visible = vm; S.uReflOn.value = 1; }
  } else S.uReflOn.value = 0;
  comp.render(); for (const o of lost) o.castShadow = true;
}
