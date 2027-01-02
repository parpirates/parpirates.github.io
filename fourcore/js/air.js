// The helicopter: shared by the killstreak and the enemy gunship
import { S, THREE } from './engine.js'; import * as LT from './lite.js'; import * as A from './audio.js';
let disc; export function heli(foe) {
  const g = new THREE.Group, b = LT.lod(S.kit.heli, null, [[0, 1], [70, .3]]); g.add(b); const r = LT.lod(S.kit.rotor, null, [[0, 1]], { far: false }); r.position.set(0, 1.85, .15); g.add(r); const t = LT.lod(S.kit.trotor, null, [[0, 1]], { far: false }); t.position.set(.28, 1.62, 7.35); g.add(t);
  disc ||= new THREE.MeshBasicMaterial({ color: 0x0a0c0e, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }); const d = new THREE.Mesh(new THREE.CircleGeometry(5.6, 40).rotateX(-Math.PI / 2), disc); d.position.copy(r.position); g.add(d);
  const l = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(...(foe ? [6, .3, .15] : [.3, 2.4, 6])) })); l.position.set(0, -.92, .6); g.add(l); g.rotation.order = 'YXZ'; g.userData = { r, t, l, c: 0 }; return g;
}
export function spin(g, dt, p) { const u = g.userData; u.r.rotation.y += dt * 27; u.t.rotation.x += dt * 41; u.c -= dt; u.l.visible = (performance.now() / 350 | 0) % 2 === 0; if (u.c <= 0) { u.c = .09; A.play('chop', p, 2.1); } }
