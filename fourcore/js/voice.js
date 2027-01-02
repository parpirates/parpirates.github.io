// Recorded voices and the soundtrack
import * as A from './audio.js';
const buf = new Map; let bus = {}, opt = { vo: .9, mus: .5 }, cur = null, mus = {}, want = '', duck = 1, barkT = 0, lk = -9;
const LEN = { theme: 50.5263158, calm: 36.9230769, fight: 36.9230769, boss: 41.7391304, ending: 54.8571429 };
export function setup(o) { opt = o; } const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function load(u) { if (!buf.has(u)) buf.set(u, fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.arrayBuffer(); }).then(b => A.context().decodeAudioData(b)).catch(e => { console.warn('sound', u, e?.message); return null; })); return buf.get(u); }
/* voices come packed: one file per chapter, one for shouts and killstreak calls */
const packs = new Map; function pack(n) { if (!packs.has(n)) packs.set(n, fetch(`assets/vo/${n}.json`).then(r => { if (!r.ok) throw new Error(n); return r.json(); }).then(a => new Map(a)).catch(e => { console.warn('voices', n, e?.message); packs.delete(n); return new Map; })); return packs.get(n); }
function voice(k) { const u = 'vo:' + k; if (!buf.has(u)) buf.set(u, pack(k[0] === 'c' ? k.split('_')[0] : k[0] === 'k' ? 'cut' : k[0] === 'o' ? 'ops' : 'misc').then(m => { const s = m.get(k); if (!s) throw new Error(k); const t = atob(s), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return A.context().decodeAudioData(b.buffer); }).catch(e => { console.warn('voice', k, e?.message); buf.delete(u); return null; })); return buf.get(u); }
function gain(n, v) { const { ac, out } = A.graph(); return bus[n] ||= (() => { const g = ac.createGain(); g.gain.value = v; g.connect(out); return g; })(); }
export function volume() { if (!A.context()) return; gain('mus', opt.mus).gain.setTargetAtTime(opt.mus * .62 * duck, A.context().currentTime, .25); gain('vo', opt.vo).gain.value = opt.vo * 1.35; }
/* ---- speech: one radio line at a time ---- */
export function hush() { if (cur) { const c = cur; cur = null; try { c.s?.stop(); } catch { } duck = 1; volume(); } }
export async function speak(key, onLen) { if (!A.context() || opt.vo <= 0 || !key) return; hush(); const me = cur = { key }, b = await voice(key); if (cur !== me) return; if (!b) { cur = null; return; } const s = A.context().createBufferSource(); s.buffer = b; s.connect(gain('vo', opt.vo)); me.s = s; duck = .42; volume(); s.onended = () => { if (cur === me) { cur = null; duck = 1; volume(); } }; s.start(); onLen?.(b.duration); }
export const talking = () => !!cur;
export async function bark(key, p, vol = 1) { const t = performance.now(); if (!A.context() || opt.vo <= 0 || t < barkT) return; barkT = t + 2200; const b = await voice(key); if (!b) return; const s = A.context().createBufferSource(); s.buffer = b; s.playbackRate.value = .95 + Math.random() * .1; s.connect(A.dest(p, 1.5 * vol * opt.vo, .5)); s.start(); }
export const fetchAll = keys => { if (A.context()) for (const k of [...keys, 's_back']) voice(k); };
/* ---- music: loops that start together, so the calm and fight layers fade into each other in time ---- */
async function layer(n) { if (mus[n]) return mus[n]; const { ac } = A.graph(), L = mus[n] = { g: ac.createGain() }; L.g.gain.value = 0; L.g.connect(gain('mus', opt.mus)); L.b = await load(`assets/mus/${n}.mp3`); return L; }
function play(L, n, t0) { if (!L.b || L.s) return; const { ac } = A.graph(), s = L.s = ac.createBufferSource(), p = .2; s.buffer = L.b; s.loop = true; s.loopStart = p; s.loopEnd = p + LEN[n]; s.connect(L.g); s.start(t0 ?? ac.currentTime + .05, p); }
const fade = (n, v, t = 1.2) => { const L = mus[n]; if (L) L.g.gain.setTargetAtTime(v, A.context().currentTime, t); };
export function music(n, k = 0) { // n: theme, battle, boss, ending or ''; k: how hot the fight is
  if (!A.context()) return; if (opt.mus <= 0) n = ''; if (n !== want) { want = n; volume(); const go = n === 'battle' ? ['calm', 'fight'] : n ? [n] : []; Promise.all(go.map(layer)).then(Ls => { if (want !== n || !Ls.length) return; const t = A.context().currentTime + .06; if (Ls.every(l => !l.s)) Ls.forEach((l, i) => play(l, go[i], t)); }); for (const m in mus) if (!go.includes(m)) { const L = mus[m]; fade(m, 0, .7); setTimeout(() => { if (L.s && !(want === 'battle' ? ['calm', 'fight'] : [want]).includes(m)) { try { L.s.stop(); } catch { } L.s = null; } }, 3600); } }
  if (n === 'battle' && Math.abs(k - lk) < .04 && mus.calm?.s) return; lk = n === 'battle' ? k : -9;
  if (n === 'battle') { if (!mus.calm?.s || !mus.fight?.s) lk = -9; fade('calm', .8 * (1 - .55 * clamp(k, 0, 1))); fade('fight', clamp(k * 1.15 - .1, 0, 1) * .85, 1.5); } else if (n) fade(n, n === 'boss' ? .85 : .9, .5); }
